import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Fingerprint,
  Home,
  KeyRound,
  LogOut,
  Phone,
  PlayCircle,
  ScanFace,
  X,
  ZoomIn,
} from 'lucide-react';
import { CONSULTANT_INFO, FAQ_TOPICS, FaqTopic } from '../data/vietinbankData';
import { SafeImage } from './SafeImage';

interface FaqGuideViewProps {
  onBackHome: () => void;
}

const TOPIC_ICONS: Record<FaqTopic['id'], typeof KeyRound> = {
  'forgot-password': KeyRound,
  'close-card': CreditCard,
  'cccd-chip': Fingerprint,
  biometric: ScanFace,
};

export function FaqGuideView({ onBackHome }: FaqGuideViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<FaqTopic['id'] | null>(null);
  const [feedbackState, setFeedbackState] = useState<'none' | 'not-ok' | 'ended'>('none');
  const [zoomedImage, setZoomedImage] = useState<{ url: string; caption: string } | null>(null);

  const selectedTopic = FAQ_TOPICS.find((topic) => topic.id === selectedTopicId) ?? null;

  const handleSelectTopic = (id: FaqTopic['id']) => {
    setSelectedTopicId(id);
    setFeedbackState('none');
  };

  const handleResetToTopics = () => {
    setSelectedTopicId(null);
    setFeedbackState('none');
  };

  if (feedbackState === 'ended') {
    return (
      <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center space-y-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF4FB] text-[#004B8D]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">Đã kết thúc cuộc trò chuyện</h2>
          <p className="text-base text-slate-700 leading-relaxed">
            Cảm ơn Quý khách đã sử dụng dịch vụ của VietinBank. Chúc Quý khách một ngày tốt lành!
          </p>
        </div>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#004B8D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#003a6e] cursor-pointer"
          >
            <Home className="h-4 w-4" />
            <span>Quay lại menu chính</span>
          </button>
          <button
            type="button"
            onClick={handleResetToTopics}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
          >
            <span>Xem nội dung hướng dẫn khác</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header & Question */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#004B8D]">
            01 · Giải đáp thắc mắc khách hàng
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
            Anh/chị đang gặp khó khăn với nội dung nào?
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {selectedTopic && (
            <button
              type="button"
              onClick={handleResetToTopics}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Chọn chủ đề khác</span>
            </button>
          )}
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#004B8D] transition-colors hover:bg-blue-50 cursor-pointer whitespace-nowrap"
          >
            <Home className="h-4 w-4" />
            <span>Quay lại menu chính</span>
          </button>
          <button
            type="button"
            onClick={() => setFeedbackState('ended')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <LogOut className="h-4 w-4" />
            <span>Kết thúc cuộc trò chuyện</span>
          </button>
        </div>
      </div>

      {/* 4 FAQ Topic Cards */}
      {!selectedTopic ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FAQ_TOPICS.map((topic, index) => {
            const Icon = TOPIC_ICONS[topic.id];
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleSelectTopic(topic.id)}
                className="group text-left rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#004B8D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004B8D] cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-slate-500">
                      0{index + 1} · {topic.stepCountLabel}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#004B8D] transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{topic.summary}</p>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FB] text-[#004B8D] group-hover:bg-[#004B8D] group-hover:text-white transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="text-sm font-semibold text-[#004B8D]">
                  Xem hướng dẫn chi tiết →
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Selected Topic Header */}
          <div className="rounded-2xl border border-[#004B8D]/20 bg-[#EEF4FB]/70 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#004B8D]">{selectedTopic.stepCountLabel}</p>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {selectedTopic.title}
              </h3>
              <p className="text-sm text-slate-600">{selectedTopic.summary}</p>
            </div>
            <a
              href={selectedTopic.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D71920] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b8141a] shrink-0 whitespace-nowrap"
            >
              <PlayCircle className="h-5 w-5" />
              <span>Xem video hướng dẫn YouTube</span>
            </a>
          </div>

          {/* Step-by-step Instructions with Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedTopic.steps.map((step) => (
              <article
                key={step.stepNumber}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white overflow-hidden"
              >
                <div className="p-5 space-y-2">
                  <p className="text-xs font-bold text-[#004B8D]">
                    Bước {step.stepNumber} / {selectedTopic.steps.length}
                  </p>
                  <h4 className="text-base font-bold text-slate-900">{step.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImage({
                        url: step.imageUrl,
                        caption: `${selectedTopic.title} — Bước ${step.stepNumber}: ${step.description}`,
                      })
                    }
                    className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 cursor-pointer"
                    aria-label={`Phóng to minh họa Bước ${step.stepNumber}`}
                  >
                    <SafeImage
                      src={step.imageUrl}
                      alt={`Minh họa bước ${step.stepNumber}: ${step.title}`}
                      fallbackTitle={`Bước ${step.stepNumber}: ${step.title}`}
                      className="h-64 w-full object-contain bg-slate-50 transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg bg-slate-900/75 px-2.5 py-1 text-xs font-medium text-white">
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>Phóng to</span>
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* End of guide: YouTube Link + Check-in Question */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-900">
                  Video hướng dẫn trực quan trên YouTube
                </h4>
                <p className="text-sm text-slate-600">
                  Bấm biểu tượng video để mở ứng dụng YouTube và xem hướng dẫn chi tiết từng thao tác.
                </p>
              </div>
              <a
                href={selectedTopic.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-xl bg-[#D71920] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b8141a] shrink-0 whitespace-nowrap"
              >
                <PlayCircle className="h-5 w-5" />
                <span>Mở video trên YouTube</span>
              </a>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-bold text-slate-900">
                Quý khách đã thực hiện ổn chưa?
              </h4>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#004B8D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#003a6e] cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Đã ổn, quay lại menu chính</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFeedbackState('not-ok')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  <span>Chưa ổn, cần hỗ trợ thêm</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFeedbackState('ended')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Kết thúc cuộc trò chuyện</span>
                </button>
              </div>

              {feedbackState === 'not-ok' && (
                <div className="mt-4 rounded-xl border border-[#D71920]/30 bg-[#FFF5F5] p-5 space-y-3">
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    “Cảm ơn Quý khách đã phản hồi. Quý khách có thể liên hệ{' '}
                    <strong className="text-slate-900">
                      {CONSULTANT_INFO.role} {CONSULTANT_INFO.name}
                    </strong>{' '}
                    – số điện thoại:{' '}
                    <strong className="text-[#D71920] tabular-nums">
                      {CONSULTANT_INFO.phoneDisplay}
                    </strong>{' '}
                    để hỗ trợ trực tiếp. Em sẽ cố gắng cải thiện để phục vụ Quý khách tốt hơn!”
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={CONSULTANT_INFO.phoneHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D71920] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b8141a]"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Gọi ngay {CONSULTANT_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setFeedbackState('ended')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <span>Kết thúc cuộc trò chuyện</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Zoom Modal */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="relative max-w-xl w-full rounded-2xl bg-white p-4 sm:p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm font-semibold text-slate-800">{zoomedImage.caption}</p>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Đóng ảnh"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SafeImage
              src={zoomedImage.url}
              alt={zoomedImage.caption}
              className="max-h-[75vh] w-full rounded-xl object-contain bg-slate-50"
            />
          </div>
        </div>
      )}
    </div>
  );
}
