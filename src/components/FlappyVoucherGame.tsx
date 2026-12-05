import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Gift,
  Home,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';

// ============================================================================
// CẤU HÌNH GAME (Có thể điều chỉnh dễ dàng tại đầu file)
// ============================================================================
const WIN_SCORE = 20;
const GRAVITY = 0.34;
const JUMP_FORCE = -6.4;
const PIPE_SPEED = 2.35;
const PIPE_GAP = 172;
const PIPE_WIDTH = 58;
const PIPE_SPAWN_DISTANCE = 265;
const VIRTUAL_WIDTH = 720;
const VIRTUAL_HEIGHT = 460;
const VOUCHER_TEXT = 'Voucher 2 lít xăng';
const BRAND_NAME = 'VietinBank';
const GAME_TITLE = 'Chờ vui – Chơi hay – Nhận quà liền tay';

const STORAGE_BEST_KEY = 'vtb_flappy_best_score_v1';
const STORAGE_VOUCHER_KEY = 'vtb_flappy_last_voucher_v1';

interface SavedVoucher {
  code: string;
  reward: string;
  timestamp: string;
}

interface FlappyWinPayload {
  score: number;
  voucherCode: string;
  reward: string;
  timestamp: string;
}

interface FlappyLosePayload {
  score: number;
  timestamp: string;
}

declare global {
  interface Window {
    onFlappyVoucherWin?: (payload: FlappyWinPayload) => void;
    onFlappyVoucherLose?: (payload: FlappyLosePayload) => void;
  }
}

type ScreenState = 'start' | 'playing' | 'lost' | 'won';

interface PipePair {
  x: number;
  topHeight: number;
  passed: boolean;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
}

interface FlappyVoucherGameProps {
  onBackHome: () => void;
}

function getMotivationMessage(score: number): string {
  if (score >= WIN_SCORE) return 'Xuất sắc!';
  if (score >= 15) return 'Sắp nhận quà rồi!';
  if (score >= 10) return 'Một nửa chặng đường rồi!';
  if (score >= 5) return 'Tốt lắm, tiếp tục nào!';
  return 'Khởi động nhẹ nhàng!';
}

export function FlappyVoucherGame({ onBackHome }: FlappyVoucherGameProps) {
  const [screen, setScreen] = useState<ScreenState>('start');
  const [score, setScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BEST_KEY);
      return saved ? Math.max(0, Number(saved) || 0) : 0;
    } catch {
      return 0;
    }
  });
  const [voucherCode, setVoucherCode] = useState<string>('');
  const [lastVoucher, setLastVoucher] = useState<SavedVoucher | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_VOUCHER_KEY);
      return raw ? (JSON.parse(raw) as SavedVoucher) : null;
    } catch {
      return null;
    }
  });
  const [copied, setCopied] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [isShaking, setIsShaking] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimestampRef = useRef<number>(0);
  const screenRef = useRef<ScreenState>('start');
  const soundEnabledRef = useRef<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Mutable physics & anti-cheat refs inside game loop
  const birdRef = useRef({ x: 140, y: VIRTUAL_HEIGHT / 2, vy: 0, radius: 20 });
  const pipesRef = useRef<PipePair[]>([]);
  const scoreRef = useRef<number>(0);
  const hasEndedRef = useRef<boolean>(false);
  const hasWonRef = useRef<boolean>(false);
  const confettiRef = useRef<ConfettiPiece[]>([]);
  const cloudsRef = useRef([
    { x: 110, y: 74, w: 72 },
    { x: 330, y: 54, w: 90 },
    { x: 560, y: 88, w: 68 },
  ]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    screenRef.current = screen;
  }, [screen]);

  const playTone = useCallback((freq: number, durationSec: number, type: OscillatorType = 'sine') => {
    if (!soundEnabledRef.current) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + durationSec);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }, []);

  // Sinh mã voucher VB-XXXXXX (6 chữ số ngẫu nhiên)
  const generateVoucherCode = useCallback((): string => {
    const num = Math.floor(100000 + Math.random() * 900000);
    return `VB-${num}`;
  }, []);

  // Sao chép mã voucher không dùng window.alert
  const copyVoucherCode = useCallback(
    async (codeToCopy?: string) => {
      const target = codeToCopy || voucherCode || lastVoucher?.code;
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        setCopied(false);
      }
    },
    [voucherCode, lastVoucher]
  );

  // Reset trạng thái va chạm, điểm số và vật lý cho lượt chơi mới
  const resetGame = useCallback(() => {
    birdRef.current = { x: 140, y: VIRTUAL_HEIGHT / 2, vy: 0, radius: 20 };
    pipesRef.current = [];
    scoreRef.current = 0;
    hasEndedRef.current = false;
    hasWonRef.current = false;
    confettiRef.current = [];
    lastTimestampRef.current = 0;
    setScore(0);
    setVoucherCode('');
    setCopied(false);
    setIsShaking(false);
  }, []);

  const spawnConfetti = useCallback(() => {
    const colors = ['#D71920', '#004B8D', '#F59E0B', '#10B981', '#FFFFFF'];
    const pieces: ConfettiPiece[] = [];
    for (let i = 0; i < 65; i++) {
      pieces.push({
        x: Math.random() * VIRTUAL_WIDTH,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 3.2,
        vy: 1.8 + Math.random() * 2.8,
        size: 6 + Math.random() * 6,
        color: colors[i % colors.length],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.16,
      });
    }
    confettiRef.current = pieces;
  }, []);

  // Xử lý chiến thắng khi đủ 20 điểm
  const winGame = useCallback(() => {
    if (hasWonRef.current || hasEndedRef.current) return;
    hasWonRef.current = true;
    hasEndedRef.current = true;

    const code = generateVoucherCode();
    const timestamp = new Date().toISOString();
    const savedRecord: SavedVoucher = {
      code,
      reward: VOUCHER_TEXT,
      timestamp,
    };

    setScore(WIN_SCORE);
    setVoucherCode(code);
    setBestScore((prev) => {
      const nextBest = Math.max(prev, WIN_SCORE);
      try {
        localStorage.setItem(STORAGE_BEST_KEY, String(nextBest));
      } catch {
        // ignore storage error
      }
      return nextBest;
    });

    try {
      localStorage.setItem(STORAGE_VOUCHER_KEY, JSON.stringify(savedRecord));
    } catch {
      // ignore storage error
    }
    setLastVoucher(savedRecord);

    spawnConfetti();
    playTone(660, 0.16, 'triangle');
    setTimeout(() => playTone(880, 0.25, 'triangle'), 110);

    screenRef.current = 'won';
    setScreen('won');

    // Callback tích hợp webapp
    if (typeof window.onFlappyVoucherWin === 'function') {
      window.onFlappyVoucherWin({
        score: WIN_SCORE,
        voucherCode: code,
        reward: VOUCHER_TEXT,
        timestamp,
      });
    }
  }, [generateVoucherCode, playTone, spawnConfetti]);

  // Xử lý thua khi va chạm trước 20 điểm
  const endGame = useCallback(() => {
    if (hasEndedRef.current || hasWonRef.current) return;
    hasEndedRef.current = true;

    const finalScore = scoreRef.current;
    const timestamp = new Date().toISOString();

    setBestScore((prev) => {
      const nextBest = Math.max(prev, finalScore);
      try {
        localStorage.setItem(STORAGE_BEST_KEY, String(nextBest));
      } catch {
        // ignore storage error
      }
      return nextBest;
    });

    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 380);
    playTone(210, 0.2, 'sawtooth');

    screenRef.current = 'lost';
    setScreen('lost');

    // Callback tích hợp webapp
    if (typeof window.onFlappyVoucherLose === 'function') {
      window.onFlappyVoucherLose({
        score: finalScore,
        timestamp,
      });
    }
  }, [playTone]);

  // Bắt đầu lượt chơi mới
  const startGame = useCallback(() => {
    resetGame();
    // Spawn initial pipe ahead so player has comfortable reaction time
    const minTop = 64;
    const maxTop = VIRTUAL_HEIGHT - PIPE_GAP - 84;
    const initialTop = minTop + Math.random() * (maxTop - minTop);
    pipesRef.current = [{ x: VIRTUAL_WIDTH + 90, topHeight: initialTop, passed: false }];
    birdRef.current.vy = JUMP_FORCE * 0.72;
    screenRef.current = 'playing';
    setScreen('playing');
    playTone(440, 0.08, 'sine');
  }, [playTone, resetGame]);

  const jump = useCallback(() => {
    if (screenRef.current !== 'playing' || hasEndedRef.current || hasWonRef.current) return;
    birdRef.current.vy = JUMP_FORCE;
    playTone(520, 0.08, 'sine');
  }, [playTone]);

  // Keyboard support (Space / ArrowUp)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        if (screenRef.current === 'playing') {
          e.preventDefault();
          jump();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [jump]);

  // Canvas drawing helper
  const drawScene = useCallback((ctx: CanvasRenderingContext2D) => {
    // 1. Sky gradient (modern friendly VietinBank blue-white-warm horizon)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
    skyGrad.addColorStop(0, '#EBF4FF');
    skyGrad.addColorStop(0.75, '#F8FBFF');
    skyGrad.addColorStop(1, '#FFF7E6');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

    // Subtle clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    for (const cloud of cloudsRef.current) {
      ctx.beginPath();
      ctx.arc(cloud.x, cloud.y, cloud.w * 0.28, 0, Math.PI * 2);
      ctx.arc(cloud.x + cloud.w * 0.25, cloud.y - 8, cloud.w * 0.34, 0, Math.PI * 2);
      ctx.arc(cloud.x + cloud.w * 0.55, cloud.y, cloud.w * 0.26, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Pipes (VietinBank Navy with crisp gold/red cap trim)
    for (const pipe of pipesRef.current) {
      const bottomY = pipe.topHeight + PIPE_GAP;
      const bottomHeight = VIRTUAL_HEIGHT - 28 - bottomY;

      const pipeGrad = ctx.createLinearGradient(pipe.x, 0, pipe.x + PIPE_WIDTH, 0);
      pipeGrad.addColorStop(0, '#003E78');
      pipeGrad.addColorStop(0.5, '#005AA7');
      pipeGrad.addColorStop(1, '#003668');

      // Top pipe body
      ctx.fillStyle = pipeGrad;
      ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
      // Top pipe lip
      ctx.fillStyle = '#D71920';
      ctx.fillRect(pipe.x - 4, pipe.topHeight - 14, PIPE_WIDTH + 8, 14);

      // Bottom pipe body
      ctx.fillStyle = pipeGrad;
      ctx.fillRect(pipe.x, bottomY, PIPE_WIDTH, Math.max(0, bottomHeight));
      // Bottom pipe lip
      ctx.fillStyle = '#D71920';
      ctx.fillRect(pipe.x - 4, bottomY, PIPE_WIDTH + 8, 14);
    }

    // 3. Ground strip
    ctx.fillStyle = '#004B8D';
    ctx.fillRect(0, VIRTUAL_HEIGHT - 28, VIRTUAL_WIDTH, 28);
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(0, VIRTUAL_HEIGHT - 28, VIRTUAL_WIDTH, 4);

    // 4. Flying VietinBank Card-Mascot Character
    const bird = birdRef.current;
    ctx.save();
    ctx.translate(bird.x, bird.y);
    const tilt = Math.max(-0.4, Math.min(0.45, bird.vy * 0.055));
    ctx.rotate(tilt);

    // Mascot shadow glow
    ctx.fillStyle = 'rgba(0, 75, 141, 0.16)';
    ctx.beginPath();
    ctx.arc(0, 4, bird.radius + 3, 0, Math.PI * 2);
    ctx.fill();

    // Friendly winged banking badge
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 0, bird.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#004B8D';
    ctx.stroke();

    // Red/gold wing accent
    ctx.fillStyle = '#D71920';
    ctx.beginPath();
    ctx.ellipse(-8, 2, 9, 5.5, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Cute eye & smile
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.arc(7, -5, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(bird.radius - 2, -2);
    ctx.lineTo(bird.radius + 9, 2);
    ctx.lineTo(bird.radius - 2, 6);
    ctx.closePath();
    ctx.fill();

    ctx.restore();

    // 5. Confetti on win
    if (confettiRef.current.length > 0) {
      for (const p of confettiRef.current) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    }
  }, []);

  // Main Game Loop (60fps-normalized delta time)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = VIRTUAL_WIDTH * dpr;
    canvas.height = VIRTUAL_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const step = (timestamp: number) => {
      if (!lastTimestampRef.current) {
        lastTimestampRef.current = timestamp;
      }
      const rawDt = (timestamp - lastTimestampRef.current) / 16.6667;
      const dt = Math.min(2.2, Math.max(0.4, rawDt));
      lastTimestampRef.current = timestamp;

      // Gentle ambient clouds
      for (const cloud of cloudsRef.current) {
        cloud.x -= 0.35 * dt;
        if (cloud.x + cloud.w < 0) {
          cloud.x = VIRTUAL_WIDTH + 40;
        }
      }

      if (screenRef.current === 'playing' && !hasEndedRef.current && !hasWonRef.current) {
        const bird = birdRef.current;
        bird.vy += GRAVITY * dt;
        bird.y += bird.vy * dt;

        // Top ceiling soft clamp, ground collision check
        if (bird.y - bird.radius < 0) {
          bird.y = bird.radius;
          bird.vy = 0;
        }
        if (bird.y + bird.radius >= VIRTUAL_HEIGHT - 28) {
          bird.y = VIRTUAL_HEIGHT - 28 - bird.radius;
          endGame();
        }

        // Spawn pipes smoothly
        const pipes = pipesRef.current;
        const lastPipe = pipes[pipes.length - 1];
        if (!lastPipe || VIRTUAL_WIDTH - lastPipe.x >= PIPE_SPAWN_DISTANCE) {
          const minTop = 58;
          const maxTop = VIRTUAL_HEIGHT - 28 - PIPE_GAP - 58;
          const topHeight = minTop + Math.random() * (maxTop - minTop);
          pipes.push({
            x: VIRTUAL_WIDTH + 20,
            topHeight,
            passed: false,
          });
        }

        // Move pipes, check scoring & collisions
        const hitPadding = 4; // Fair forgiving hitbox for banking customers
        for (let i = pipes.length - 1; i >= 0; i--) {
          const p = pipes[i];
          p.x -= PIPE_SPEED * dt;

          // Score check (stop counting once WIN_SCORE reached)
          if (!p.passed && p.x + PIPE_WIDTH < bird.x && !hasWonRef.current) {
            p.passed = true;
            const nextScore = Math.min(WIN_SCORE, scoreRef.current + 1);
            scoreRef.current = nextScore;
            setScore(nextScore);
            playTone(740, 0.09, 'triangle');

            if (nextScore >= WIN_SCORE) {
              winGame();
              break;
            }
          }

          // Collision check
          const withinPipeX =
            bird.x + bird.radius - hitPadding > p.x &&
            bird.x - bird.radius + hitPadding < p.x + PIPE_WIDTH;
          if (withinPipeX) {
            const hitTop = bird.y - bird.radius + hitPadding < p.topHeight;
            const hitBottom = bird.y + bird.radius - hitPadding > p.topHeight + PIPE_GAP;
            if (hitTop || hitBottom) {
              endGame();
              break;
            }
          }

          if (p.x + PIPE_WIDTH < -20) {
            pipes.splice(i, 1);
          }
        }
      }

      // Animate confetti if won
      if (screenRef.current === 'won' && confettiRef.current.length > 0) {
        for (const c of confettiRef.current) {
          c.x += c.vx * dt;
          c.y += c.vy * dt;
          c.rotation += c.vr * dt;
          if (c.y > VIRTUAL_HEIGHT + 20) {
            c.y = -15;
            c.x = Math.random() * VIRTUAL_WIDTH;
          }
        }
      }

      drawScene(ctx);
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [drawScene, endGame, playTone, winGame]);

  const progressPercent = Math.min(100, (score / WIN_SCORE) * 100);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#004B8D]">
            03 · Thử thách Game · {BRAND_NAME}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {GAME_TITLE}
          </h2>
          <p className="text-sm text-slate-600">
            Vượt qua 20 thử thách trong lúc chờ giao dịch để nhận ngay {VOUCHER_TEXT}.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#004B8D] transition-colors hover:bg-blue-50 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Home className="h-4 w-4" />
          <span>Quay lại menu chính</span>
        </button>
      </div>

      {/* Contained Flappy Voucher Game Container */}
      <div
        id="flappy-voucher-game"
        className={`mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4 select-none ${
          isShaking ? 'vtb-shake' : ''
        }`}
      >
        {/* Top Game HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div className="text-sm sm:text-base font-extrabold text-[#004B8D] tabular-nums">
              Điểm: {score}/{WIN_SCORE}
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#D71920]">
              {getMotivationMessage(score)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-600 tabular-nums">
              Kỷ lục: {bestScore}/{WIN_SCORE}
            </span>
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-[#004B8D]" />
                  <span>Âm thanh: Bật</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-slate-500" />
                  <span>Âm thanh: Tắt</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Progress Bar 0 -> 20 */}
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 border border-slate-200">
          <div
            className="h-full bg-gradient-to-r from-[#004B8D] to-[#D71920] transition-all duration-150"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Responsive Canvas Stage */}
        <div
          className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-[#EBF4FF] touch-none"
          style={{ aspectRatio: `${VIRTUAL_WIDTH} / ${VIRTUAL_HEIGHT}`, touchAction: 'none' }}
          onPointerDown={(e) => {
            if (screen === 'playing') {
              e.preventDefault();
              jump();
            }
          }}
        >
          <canvas
            ref={canvasRef}
            className="block h-full w-full touch-none"
            style={{ touchAction: 'none' }}
          />

          {/* 1. Start Overlay */}
          {screen === 'start' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/45 p-5 text-center backdrop-blur-[2px]">
              <div className="max-w-md w-full rounded-2xl bg-white p-6 sm:p-7 space-y-4 shadow-lg">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF5F5] text-[#D71920]">
                  <Gift className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {GAME_TITLE}
                  </h3>
                  <p className="text-sm font-medium text-[#004B8D]">
                    Vượt qua 20 thử thách để nhận voucher 2 lít xăng
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D71920] px-6 py-3 text-base font-bold text-white transition-colors hover:bg-[#b8141a] cursor-pointer"
                >
                  <Play className="h-5 w-5 fill-current" />
                  <span>Bắt đầu chơi</span>
                </button>
                <p className="text-xs font-medium text-slate-500">
                  Chạm màn hình hoặc nhấn Space để bay
                </p>
              </div>
            </div>
          )}

          {/* 2. Lose Overlay */}
          {screen === 'lost' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/55 p-5 text-center backdrop-blur-[2px]">
              <div className="max-w-md w-full rounded-2xl bg-white p-6 sm:p-7 space-y-4 shadow-lg">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Rất tiếc, bạn đã vượt qua {score}/{WIN_SCORE} thử thách
                </h3>
                <p className="text-sm text-slate-600">
                  Chỉ còn một chút nữa thôi, hãy thử lại nhé!
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={startGame}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#D71920] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#b8141a] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Chơi lại</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetGame();
                      setScreen('start');
                    }}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Về màn hình chính
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 3. Win Overlay */}
          {screen === 'won' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/45 p-4 text-center">
              <div className="max-w-md w-full rounded-2xl bg-white p-5 sm:p-7 space-y-4 shadow-xl border border-amber-200">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                  <Trophy className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-extrabold text-[#D71920]">Chúc mừng!</h3>
                  <p className="text-sm text-slate-700">
                    Bạn đã vượt qua 20 thử thách và đủ điều kiện nhận voucher 2 lít xăng.
                  </p>
                </div>

                <div className="rounded-xl border-2 border-dashed border-[#004B8D]/40 bg-[#F4F8FD] p-3.5 space-y-1">
                  <span className="text-xs font-semibold text-slate-500 block">
                    Mã nhận quà của bạn
                  </span>
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold tracking-wider text-[#004B8D] tabular-nums">
                    {voucherCode}
                  </span>
                </div>

                <p className="text-xs font-medium text-slate-600">
                  Vui lòng chụp màn hình hoặc đưa mã này cho nhân viên để nhận quà.
                </p>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => copyVoucherCode(voucherCode)}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#004B8D] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#003a6e] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Đã sao chép mã</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Sao chép mã</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={startGame}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Chơi lại</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mã gần nhất (persisted across page reloads via localStorage) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-slate-500 block">Mã gần nhất</span>
            {lastVoucher ? (
              <p className="text-sm font-bold text-slate-900">
                <span className="font-mono text-[#004B8D]">{lastVoucher.code}</span>
                <span className="text-slate-400 mx-2">·</span>
                <span>{lastVoucher.reward}</span>
              </p>
            ) : (
              <p className="text-sm text-slate-600">
                Chưa có mã nhận quà — hoàn thành 20 thử thách để nhận mã!
              </p>
            )}
          </div>
          {lastVoucher && (
            <button
              type="button"
              onClick={() => copyVoucherCode(lastVoucher.code)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer self-start sm:self-center"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{copied ? 'Đã sao chép' : 'Sao chép mã'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
