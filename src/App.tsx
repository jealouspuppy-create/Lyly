import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { BranchesDirectoryView } from './components/BranchesDirectoryView';
import { CounterHub } from './components/CounterHub';
import { DepositCalculatorView } from './components/DepositCalculatorView';
import { FaqGuideView } from './components/FaqGuideView';
import { FlappyVoucherGame } from './components/FlappyVoucherGame';
import { IpayDownloadView } from './components/IpayDownloadView';
import { LoanScheduleView } from './components/LoanScheduleView';
import { ProductsShowcaseView } from './components/ProductsShowcaseView';
import { SafeImage } from './components/SafeImage';
import {
  BRANCH_HOURS,
  CONSULTANT_INFO,
  FeatureId,
  VIETINBANK_LOGO_URL,
} from './data/vietinbankData';

const QUICK_NAV_ITEMS: { id: FeatureId; label: string }[] = [
  { id: 'faq', label: 'Giải đáp' },
  { id: 'ipay', label: 'Tải iPay' },
  { id: 'deposit', label: 'Tính lãi' },
  { id: 'loan', label: 'Lịch trả nợ' },
  { id: 'game', label: 'Mini Game' },
];

const ALL_SERVICE_TABS: { id: FeatureId; label: string }[] = [
  { id: 'home', label: 'Menu chính' },
  { id: 'faq', label: '1. Giải đáp thắc mắc' },
  { id: 'ipay', label: '2. Tải App iPay' },
  { id: 'game', label: '3. Thử thách Game' },
  { id: 'deposit', label: '4. Tính lãi tiền gửi' },
  { id: 'loan', label: '5. Lịch trả nợ vay' },
  { id: 'products', label: '6. Sản phẩm nổi bật' },
  { id: 'branches', label: '7. Điểm giao dịch' },
];

export default function App() {
  const [activeFeature, setActiveFeature] = useState<FeatureId>('home');

  const navigateTo = (id: FeatureId) => {
    setActiveFeature(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    // Register default webapp callbacks for Flappy Voucher Game integration if not already set
    if (!window.onFlappyVoucherWin) {
      window.onFlappyVoucherWin = () => {
        // Integration hook available for host CRM / counter logging
      };
    }
    if (!window.onFlappyVoucherLose) {
      window.onFlappyVoucherLose = () => {
        // Integration hook available for host CRM / counter logging
      };
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB] text-slate-900">
      {/* Top Bar: Clean 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Logo Left */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004B8D] rounded-lg cursor-pointer"
            aria-label="VietinBank - Quay về trang chủ"
          >
            <SafeImage
              src={VIETINBANK_LOGO_URL}
              alt="Logo VietinBank"
              variant="logo"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Điều hướng nhanh"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {QUICK_NAV_ITEMS.map((item) => {
              const isActive = activeFeature === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#D71920] text-[#004B8D] font-semibold'
                      : 'border-transparent hover:text-[#004B8D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <a
              href={CONSULTANT_INFO.phoneHref}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#004B8D] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#003a6e] whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums">{CONSULTANT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Secondary Feature Bar when viewing any of the 7 modules */}
      {activeFeature !== 'home' && (
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1.5 overflow-x-auto py-2.5 vtb-scroll-thin">
              {ALL_SERVICE_TABS.map((tab) => {
                const isActive = activeFeature === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigateTo(tab.id)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#004B8D] text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Viewport */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {activeFeature === 'home' && <CounterHub onSelectFeature={navigateTo} />}
        {activeFeature === 'faq' && <FaqGuideView onBackHome={() => navigateTo('home')} />}
        {activeFeature === 'ipay' && <IpayDownloadView onBackHome={() => navigateTo('home')} />}
        {activeFeature === 'game' && <FlappyVoucherGame onBackHome={() => navigateTo('home')} />}
        {activeFeature === 'deposit' && (
          <DepositCalculatorView onBackHome={() => navigateTo('home')} />
        )}
        {activeFeature === 'loan' && <LoanScheduleView onBackHome={() => navigateTo('home')} />}
        {activeFeature === 'products' && (
          <ProductsShowcaseView onBackHome={() => navigateTo('home')} />
        )}
        {activeFeature === 'branches' && (
          <BranchesDirectoryView onBackHome={() => navigateTo('home')} />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="space-y-1">
            <p className="font-semibold text-slate-800">
              VietinBank Chi nhánh Thái Nguyên · Trợ lý Tương tác Tại Quầy
            </p>
            <p>{BRANCH_HOURS.weekdays} · {BRANCH_HOURS.weekend}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={CONSULTANT_INFO.phoneHref}
              className="font-semibold text-[#004B8D] hover:underline tabular-nums"
            >
              Tư vấn trực tiếp: {CONSULTANT_INFO.name} ({CONSULTANT_INFO.phoneDisplay})
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={CONSULTANT_INFO.hotlineHref}
              className="font-semibold text-slate-700 hover:underline tabular-nums"
            >
              Tổng đài CSKH: {CONSULTANT_INFO.hotlineDisplay}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
