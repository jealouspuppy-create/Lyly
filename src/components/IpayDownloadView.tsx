import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Check,
  Copy,
  ExternalLink,
  Home,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { IPAY_LINKS } from '../data/vietinbankData';

interface IpayDownloadViewProps {
  onBackHome: () => void;
}

export function IpayDownloadView({ onBackHome }: IpayDownloadViewProps) {
  const [copiedPlatform, setCopiedPlatform] = useState<'ios' | 'android' | null>(null);

  const handleCopy = async (platform: 'ios' | 'android', url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedPlatform(platform);
      setTimeout(() => setCopiedPlatform(null), 2000);
    } catch {
      setCopiedPlatform(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#004B8D]">02 · Ngân hàng số VietinBank</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Tải ứng dụng VietinBank iPay trên điện thoại di động
          </h2>
          <p className="text-sm text-slate-600">
            Quét mã QR bằng camera điện thoại hoặc bấm trực tiếp vào liên kết tải ứng dụng chính
            thức.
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

      {/* Store cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* iOS Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Hệ điều hành iOS</p>
              <h3 className="text-xl font-bold text-slate-900">VietinBank iPay trên iPhone</h3>
              <p className="text-sm text-slate-600">
                Dành cho iPhone, iPad thông qua kho ứng dụng Apple App Store.
              </p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Smartphone className="h-5 w-5" />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-3">
            <div className="rounded-xl bg-white p-3 border border-slate-200">
              <QRCodeSVG
                value={IPAY_LINKS.ios}
                size={168}
                level="M"
                fgColor="#003E78"
                bgColor="#FFFFFF"
              />
            </div>
            <p className="text-xs font-medium text-slate-600 text-center">
              Mở Camera trên iPhone để quét mã tải từ App Store
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={IPAY_LINKS.ios}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#004B8D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#003a6e]"
            >
              <span>Tải trên App Store (iPhone)</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => handleCopy('ios', IPAY_LINKS.ios)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {copiedPlatform === 'ios' ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-700">Đã sao chép liên kết App Store</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Sao chép link tải iPhone</span>
                </>
              )}
            </button>
          </div>
        </article>

        {/* Android Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Hệ điều hành Android</p>
              <h3 className="text-xl font-bold text-slate-900">
                VietinBank iPay trên điện thoại Android
              </h3>
              <p className="text-sm text-slate-600">
                Dành cho Samsung, OPPO, Xiaomi, Vivo… qua Google Play Store.
              </p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
              <Smartphone className="h-5 w-5" />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-3">
            <div className="rounded-xl bg-white p-3 border border-slate-200">
              <QRCodeSVG
                value={IPAY_LINKS.android}
                size={168}
                level="M"
                fgColor="#003E78"
                bgColor="#FFFFFF"
              />
            </div>
            <p className="text-xs font-medium text-slate-600 text-center">
              Quét mã QR để mở trực tiếp trang cài đặt trên Google Play
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={IPAY_LINKS.android}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#004B8D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#003a6e]"
            >
              <span>Tải trên Google Play (Android)</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => handleCopy('android', IPAY_LINKS.android)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {copiedPlatform === 'android' ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-700">Đã sao chép liên kết Google Play</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Sao chép link tải Android</span>
                </>
              )}
            </button>
          </div>
        </article>
      </div>

      {/* Helpful Counter Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FB] text-[#004B8D]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">Lưu ý an toàn khi cài đặt</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Chỉ tải ứng dụng VietinBank iPay từ App Store hoặc Google Play chính thức; không cài
              đặt qua file APK lạ.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FB] text-[#004B8D]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">Chuẩn bị CCCD gắn chip</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sau khi cài đặt thành công, Quý khách có thể cập nhật sinh trắc học ngay tại quầy với
              sự hỗ trợ của giao dịch viên.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
