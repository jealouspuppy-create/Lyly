import {
  ArrowRight,
  Calculator,
  CalendarClock,
  Gamepad2,
  Gift,
  HelpCircle,
  MapPin,
  Phone,
  Smartphone,
  Star,
} from 'lucide-react';
import { CONSULTANT_INFO, FeatureId } from '../data/vietinbankData';

interface CounterHubProps {
  onSelectFeature: (id: FeatureId) => void;
}

interface HubItem {
  id: Exclude<FeatureId, 'home'>;
  indexLabel: string;
  categoryLabel: string;
  title: string;
  description: string;
  ctaLabel: string;
  icon: typeof HelpCircle;
  isFeatured?: boolean;
}

const HUB_ITEMS: HubItem[] = [
  {
    id: 'faq',
    indexLabel: '01',
    categoryLabel: 'Hướng dẫn tự phục vụ',
    title: 'Giải đáp thắc mắc khách hàng',
    description:
      'Hướng dẫn từng bước kèm hình ảnh & video: quên mật khẩu iPay, đóng thẻ, xác thực CCCD gắn chip và sinh trắc học.',
    ctaLabel: 'Xem hướng dẫn',
    icon: HelpCircle,
  },
  {
    id: 'ipay',
    indexLabel: '02',
    categoryLabel: 'Ngân hàng số',
    title: 'Tải App VietinBank iPay',
    description:
      'Quét mã QR hoặc mở nhanh App Store (iPhone) và Google Play (Android) để cài đặt ứng dụng chính thức.',
    ctaLabel: 'Tải ứng dụng',
    icon: Smartphone,
  },
  {
    id: 'game',
    indexLabel: '03',
    categoryLabel: 'Giải trí tại quầy',
    title: 'Thử thách Game',
    description:
      'Chơi mini game “Chờ vui – Chơi hay – Nhận quà liền tay”, vượt 20 thử thách nhận ngay mã voucher quà tặng.',
    ctaLabel: 'Chơi ngay',
    icon: Gamepad2,
  },
  {
    id: 'deposit',
    indexLabel: '04',
    categoryLabel: 'Công cụ tài chính',
    title: 'Tính lãi tiền gửi',
    description:
      'Ước tính nhanh tiền lãi và tổng số tiền nhận được cho sản phẩm tiền gửi thông thường trả lãi sau.',
    ctaLabel: 'Tính lãi ngay',
    icon: Calculator,
  },
  {
    id: 'loan',
    indexLabel: '05',
    categoryLabel: 'Công cụ tài chính',
    title: 'Lịch trả nợ khoản vay',
    description:
      'Lập bảng tính gốc, lãi và ngày trả nợ chi tiết theo phương thức trả gốc đều, lãi tính trên dư nợ giảm dần.',
    ctaLabel: 'Xem bảng tính',
    icon: CalendarClock,
  },
  {
    id: 'products',
    indexLabel: '06',
    categoryLabel: 'Nổi bật',
    title: 'Sản phẩm dịch vụ nổi bật',
    description:
      'Khám phá các sản phẩm, ưu đãi và tiện ích VietinBank đang được giới thiệu tại chi nhánh.',
    ctaLabel: 'Xem ngay',
    icon: Gift,
    isFeatured: true,
  },
  {
    id: 'branches',
    indexLabel: '07',
    categoryLabel: 'Mạng lưới chi nhánh',
    title: 'Điểm giao dịch',
    description:
      'Tra cứu Trụ sở & các Phòng giao dịch VietinBank Thái Nguyên kèm giờ làm việc và chỉ đường Google Maps.',
    ctaLabel: 'Tìm điểm giao dịch',
    icon: MapPin,
  },
];

export function CounterHub({ onSelectFeature }: CounterHubProps) {
  return (
    <div className="space-y-10">
      {/* Hero section */}
      <section className="relative overflow-hidden rounded-2xl border border-[#004B8D]/15 bg-gradient-to-br from-[#003E78] via-[#00529C] to-[#0064B7] p-6 sm:p-10 text-white">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs sm:text-sm font-medium text-blue-100 tracking-wide">
              VietinBank Chi nhánh Thái Nguyên · Hỗ trợ khách hàng tại quầy
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-balance">
              Trợ lý giao dịch số VietinBank nhanh chóng, thân thiện ngay tại quầy
            </h1>
            <p className="text-sm sm:text-base text-blue-100/95 max-w-2xl leading-relaxed">
              Quý khách có thể chủ động tra cứu hướng dẫn thao tác iPay, tính toán lãi tiền gửi,
              xem lịch trả nợ khoản vay, tìm phòng giao dịch hoặc tham gia thử thách nhận quà trong
              lúc chờ giao dịch.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSelectFeature('faq')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#004B8D] transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <span>Giải đáp thắc mắc ngay</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectFeature('game')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <Gamepad2 className="h-4 w-4" />
                <span>Chơi game nhận voucher</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm space-y-3">
            <p className="text-xs font-semibold text-blue-100">
              Hỗ trợ trực tiếp tại quầy
            </p>
            <div className="space-y-1">
              <p className="text-base font-bold text-white">{CONSULTANT_INFO.name}</p>
              <p className="text-xs text-blue-100/90">{CONSULTANT_INFO.role} · Chi nhánh Thái Nguyên</p>
            </div>
            <div className="pt-1 flex flex-col gap-2">
              <a
                href={CONSULTANT_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D71920] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#b8141a]"
              >
                <Phone className="h-4 w-4" />
                <span>Gọi {CONSULTANT_INFO.phoneDisplay}</span>
              </a>
              <p className="text-xs text-blue-100/90 text-center">
                Giờ giao dịch: T2 – T6 (07:30–11:30 · 13:00–17:00)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Interactive Feature Grid */}
      <section aria-labelledby="hub-services-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="hub-services-heading"
              className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
            >
              Chọn dịch vụ Quý khách quan tâm
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              7 tiện ích tương tác sẵn sàng phục vụ trên điện thoại, máy tính bảng và màn hình quầy.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {HUB_ITEMS.map((item) => {
            const Icon = item.icon;
            if (item.isFeatured) {
              return (
                <article
                  key={item.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#D71920]/45 bg-gradient-to-br from-[#F2F7FF] via-white to-[#FFF7F7] p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#D71920]">
                        <Star className="h-4 w-4 fill-[#D71920] text-[#D71920]" />
                        <span>Nổi bật · {item.indexLabel}</span>
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D71920]/10 text-[#D71920]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>

                  <div className="pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectFeature(item.id)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D71920] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b8141a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D71920] cursor-pointer"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#004B8D]/35"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500">
                      {item.indexLabel} · {item.categoryLabel}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FB] text-[#004B8D]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectFeature(item.id)}
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-[#004B8D] transition-colors group-hover:bg-[#004B8D] group-hover:text-white group-hover:border-[#004B8D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004B8D] cursor-pointer"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
