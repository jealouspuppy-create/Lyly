import { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Home,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import { DEPOSIT_GUIDE_VIDEO_URL } from '../data/vietinbankData';

interface DepositCalculatorViewProps {
  onBackHome: () => void;
}

const VALID_TERMS = [1, 2, 3, 6, 9, 12, 18, 24, 36] as const;
const MIN_DEPOSIT_VND = 1_000_000;
const MAX_RATE_PERCENT = 20;

const SUGGESTED_RATES: Record<number, number> = {
  1: 2.0,
  2: 2.0,
  3: 2.3,
  6: 3.3,
  9: 3.3,
  12: 4.7,
  18: 4.8,
  24: 4.8,
  36: 4.8,
};

function formatVnd(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(Math.round(value));
}

function formatInputNumber(digits: string): string {
  if (!digits) return '';
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function DepositCalculatorView({ onBackHome }: DepositCalculatorViewProps) {
  const [amountDigits, setAmountDigits] = useState<string>('100000000');
  const [termMonths, setTermMonths] = useState<string>('12');
  const [rateInput, setRateInput] = useState<string>('4.7');
  const [touched, setTouched] = useState<{
    amount: boolean;
    term: boolean;
    rate: boolean;
  }>({
    amount: false,
    term: false,
    rate: false,
  });

  const amountValue = amountDigits ? Number(amountDigits) : NaN;
  const termValue = termMonths ? Number(termMonths) : NaN;
  const rateValue = rateInput !== '' ? Number(rateInput.replace(',', '.')) : NaN;

  const isAmountValid =
    amountDigits.length > 0 && Number.isFinite(amountValue) && amountValue > 0;
  const isBelowMinimum = isAmountValid && amountValue < MIN_DEPOSIT_VND;

  const isTermValid =
    termMonths !== '' &&
    VALID_TERMS.includes(termValue as (typeof VALID_TERMS)[number]);

  const isRateValid =
    rateInput.trim() !== '' &&
    Number.isFinite(rateValue) &&
    rateValue >= 0 &&
    rateValue <= MAX_RATE_PERCENT;

  const showAmountError = touched.amount && !isAmountValid;
  const showTermError = touched.term && !isTermValid;
  const showRateError = touched.rate && !isRateValid;

  const canCalculate = isAmountValid && isTermValid && isRateValid;
  const estimatedInterest = canCalculate
    ? Math.round(amountValue * (rateValue / 100) * (termValue / 12))
    : 0;
  const estimatedTotal = canCalculate ? amountValue + estimatedInterest : 0;

  const interestRatio =
    estimatedTotal > 0 ? Math.min(100, (estimatedInterest / estimatedTotal) * 100) : 0;

  const handleAmountChange = (raw: string) => {
    setTouched((prev) => ({ ...prev, amount: true }));
    const digitsOnly = raw.replace(/\D/g, '');
    setAmountDigits(digitsOnly);
  };

  const handleTermChange = (nextTerm: string) => {
    setTouched((prev) => ({ ...prev, term: true }));
    setTermMonths(nextTerm);
    const num = Number(nextTerm);
    if (SUGGESTED_RATES[num] !== undefined) {
      setRateInput(String(SUGGESTED_RATES[num]));
    }
  };

  const handleRateChange = (raw: string) => {
    setTouched((prev) => ({ ...prev, rate: true }));
    const sanitized = raw.replace(',', '.').replace(/[^0-9.]/g, '');
    const parts = sanitized.split('.');
    const normalized =
      parts.length > 2 ? `${parts[0]}.${parts.slice(1).join('')}` : sanitized;
    setRateInput(normalized);
  };

  const handleCalculateCheck = () => {
    setTouched({ amount: true, term: true, rate: true });
  };

  const handleReset = () => {
    setAmountDigits('');
    setTermMonths('');
    setRateInput('');
    setTouched({ amount: false, term: false, rate: false });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#004B8D]">04 · Công cụ tính lãi tiền gửi</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
            Công cụ tính lãi suất tiền gửi sản phẩm tiền gửi thông thường trả lãi sau
          </h2>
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

      {/* Main Two-Column Calculator matching PDF 2 */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Panel: Tiền gửi dự tính */}
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-bold text-[#004B8D]">Tiền gửi dự tính</h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Đặt lại</span>
              </button>
            </div>

            {/* Tổng tiền gửi */}
            <div className="space-y-2">
              <label
                htmlFor="deposit-amount"
                className="block text-xs font-semibold text-slate-600"
              >
                Tổng tiền gửi
              </label>
              <div
                className={`flex items-center rounded-xl border bg-white px-4 transition-colors ${
                  showAmountError
                    ? 'border-[#D71920] ring-1 ring-[#D71920]'
                    : 'border-slate-200 focus-within:border-[#004B8D] focus-within:ring-1 focus-within:ring-[#004B8D]'
                }`}
              >
                <input
                  id="deposit-amount"
                  type="text"
                  inputMode="numeric"
                  value={formatInputNumber(amountDigits)}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, amount: true }))}
                  placeholder="0"
                  className="w-full min-h-[48px] bg-transparent text-base font-semibold text-slate-900 tabular-nums focus:outline-none"
                />
                <span className="ml-3 shrink-0 text-sm font-semibold text-slate-500">VND</span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {[10_000_000, 50_000_000, 100_000_000, 500_000_000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmountDigits(String(preset));
                      setTouched((prev) => ({ ...prev, amount: true }));
                    }}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#004B8D] hover:text-[#004B8D] cursor-pointer tabular-nums"
                  >
                    {formatVnd(preset)} đ
                  </button>
                ))}
              </div>

              {showAmountError && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#D71920]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>Vui lòng nhập số tiền gửi hợp lệ.</span>
                </p>
              )}

              {!showAmountError && isBelowMinimum && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>
                    Cảnh báo: Số tiền nhỏ hơn mức gửi tối thiểu khuyến nghị (1.000.000 VND).
                  </span>
                </p>
              )}
            </div>

            {/* Kỳ hạn (Tháng) */}
            <div className="space-y-2">
              <label
                htmlFor="deposit-term"
                className="block text-xs font-semibold text-slate-600"
              >
                Kỳ hạn (Tháng)
              </label>
              <select
                id="deposit-term"
                value={termMonths}
                onChange={(e) => handleTermChange(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, term: true }))}
                className={`w-full min-h-[48px] rounded-xl border bg-white px-4 text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer ${
                  showTermError
                    ? 'border-[#D71920] ring-1 ring-[#D71920]'
                    : 'border-slate-200 focus:border-[#004B8D] focus:ring-1 focus:ring-[#004B8D]'
                }`}
              >
                <option value="">Chọn kỳ hạn</option>
                {VALID_TERMS.map((term) => (
                  <option key={term} value={String(term)}>
                    {term} tháng
                  </option>
                ))}
              </select>
              {showTermError && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#D71920]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>Vui lòng chọn kỳ hạn gửi.</span>
                </p>
              )}
            </div>

            {/* Lãi suất (%/năm) */}
            <div className="space-y-2">
              <label
                htmlFor="deposit-rate"
                className="block text-xs font-semibold text-slate-600"
              >
                Lãi suất
              </label>
              <div
                className={`flex items-center rounded-xl border bg-white px-4 transition-colors ${
                  showRateError
                    ? 'border-[#D71920] ring-1 ring-[#D71920]'
                    : 'border-slate-200 focus-within:border-[#004B8D] focus-within:ring-1 focus-within:ring-[#004B8D]'
                }`}
              >
                <input
                  id="deposit-rate"
                  type="text"
                  inputMode="decimal"
                  value={rateInput}
                  onChange={(e) => handleRateChange(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, rate: true }))}
                  placeholder="0"
                  className="w-full min-h-[48px] bg-transparent text-base font-semibold text-slate-900 tabular-nums focus:outline-none"
                />
                <span className="ml-3 shrink-0 text-sm font-semibold text-slate-500">%/năm</span>
              </div>
              {showRateError && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#D71920]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>
                    Vui lòng nhập lãi suất hợp lệ (từ 0% đến tối đa {MAX_RATE_PERCENT}%/năm).
                  </span>
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleCalculateCheck}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#004B8D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#003a6e] cursor-pointer"
            >
              Kiểm tra & Cập nhật tiền lãi dự tính
            </button>
          </div>

          {/* Right Panel: Tiền lãi dự tính */}
          <div className="lg:col-span-6 bg-[#EAF4FC] p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-slate-200">
            <div className="space-y-6">
              <h3 className="text-base font-bold text-[#004B8D]">Tiền lãi dự tính</h3>

              {/* Số tiền lãi */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-600">Số tiền lãi</span>
                <div className="flex items-center justify-between rounded-xl border border-blue-200/70 bg-white px-4 min-h-[54px]">
                  <span className="text-xl sm:text-2xl font-extrabold text-[#004B8D] tabular-nums">
                    {formatVnd(estimatedInterest)}
                  </span>
                  <span className="text-sm font-semibold text-slate-500">VND</span>
                </div>
              </div>

              {/* Tổng tiền */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-600">Tổng tiền</span>
                <div className="flex items-center justify-between rounded-xl border border-blue-200/70 bg-white px-4 min-h-[54px]">
                  <span className="text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums">
                    {formatVnd(estimatedTotal)}
                  </span>
                  <span className="text-sm font-semibold text-slate-500">VND</span>
                </div>
              </div>

              {/* Principal vs Interest visual breakdown */}
              <div className="rounded-xl bg-white/80 p-4 border border-blue-100 space-y-3">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>Cơ cấu số tiền nhận được cuối kỳ</span>
                  <span className="tabular-nums font-semibold text-[#004B8D]">
                    Lãi chiếm {interestRatio.toFixed(2)}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 flex">
                  <div
                    className="h-full bg-[#004B8D]"
                    style={{ width: `${Math.max(0, 100 - interestRatio)}%` }}
                  />
                  <div
                    className="h-full bg-[#D71920]"
                    style={{ width: `${interestRatio}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>
                    Tiền gốc:{' '}
                    <strong className="text-slate-900 tabular-nums">
                      {canCalculate ? formatVnd(amountValue) : '0'} VND
                    </strong>
                  </span>
                  <span>
                    Tiền lãi:{' '}
                    <strong className="text-[#D71920] tabular-nums">
                      +{formatVnd(estimatedInterest)} VND
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Công thức ước tính: Tiền lãi = Tiền gửi × (Lãi suất %/năm) × (Số tháng / 12). Lãi
              suất thực tế áp dụng theo biểu lãi suất niêm yết tại quầy VietinBank tại thời điểm
              giao dịch.
            </p>
          </div>
        </div>
      </div>

      {/* Video hướng dẫn gửi tiết kiệm (PDF 2 page 2) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#004B8D]">Video hướng dẫn</p>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Hướng dẫn gửi tiết kiệm trực tuyến trên điện thoại
          </h3>
          <p className="text-sm text-slate-600">
            Xem video minh họa thao tác gửi tiết kiệm nhanh chóng và an toàn.
          </p>
        </div>
        <a
          href={DEPOSIT_GUIDE_VIDEO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D71920] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b8141a] shrink-0 whitespace-nowrap"
        >
          <PlayCircle className="h-5 w-5" />
          <span>Xem video hướng dẫn gửi tiết kiệm</span>
        </a>
      </div>
    </div>
  );
}
