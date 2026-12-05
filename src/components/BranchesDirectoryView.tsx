import { useMemo, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Home,
  Map as MapIcon,
  MapPin,
  Phone,
  Search,
} from 'lucide-react';
import {
  BRANCH_HOURS,
  CONSULTANT_INFO,
  THAI_NGUYEN_BRANCHES,
} from '../data/vietinbankData';
import { SafeImage } from './SafeImage';

interface BranchesDirectoryViewProps {
  onBackHome: () => void;
}

export function BranchesDirectoryView({ onBackHome }: BranchesDirectoryViewProps) {
  const [query, setQuery] = useState('');

  const filteredBranches = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return THAI_NGUYEN_BRANCHES;
    return THAI_NGUYEN_BRANCHES.filter(
      (b) =>
        b.officeName.toLowerCase().includes(normalized) ||
        b.address.toLowerCase().includes(normalized)
    );
  }, [query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#004B8D]">
            07 · Mạng lưới Chi nhánh Thái Nguyên
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Danh sách điểm giao dịch VietinBank Thái Nguyên
          </h2>
          <p className="text-sm text-slate-600">
            Bấm biểu tượng bản đồ Google Maps bên cạnh địa chỉ để mở chỉ đường, hoặc chạm số
            hotline để gọi ngay.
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

      {/* Operating Hours + Clickable Hotlines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FB] text-[#004B8D]">
            <Clock className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-slate-900">Thời gian giao dịch</h3>
            <p className="text-sm text-slate-700 font-medium tabular-nums">
              {BRANCH_HOURS.weekdays}
            </p>
            <p className="text-sm text-slate-500">{BRANCH_HOURS.weekend}</p>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">Hotline hỗ trợ khách hàng</h3>
            <p className="text-sm text-slate-600">
              {CONSULTANT_INFO.role}: {CONSULTANT_INFO.name}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={CONSULTANT_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D71920] px-4 py-2 text-sm font-bold text-white hover:bg-[#b8141a] whitespace-nowrap"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums">{CONSULTANT_INFO.phoneDisplay}</span>
            </a>
            <a
              href={CONSULTANT_INFO.hotlineHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-[#004B8D] hover:bg-blue-50 whitespace-nowrap"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums">CSKH: {CONSULTANT_INFO.hotlineDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Search Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên phòng giao dịch, tên đường, phường..."
            className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#004B8D] focus:outline-none"
          />
        </div>
        <p className="text-xs font-medium text-slate-500 tabular-nums">
          Hiển thị {filteredBranches.length} / {THAI_NGUYEN_BRANCHES.length} điểm giao dịch
        </p>
      </div>

      {/* Branches Grid */}
      {filteredBranches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredBranches.map((branch) => (
            <article
              key={branch.id}
              className="flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="sm:w-44 md:w-48 shrink-0 bg-slate-100">
                <SafeImage
                  src={branch.imageUrl}
                  alt={branch.officeName}
                  fallbackTitle={branch.officeName}
                  variant="branch"
                  className="h-44 sm:h-full w-full object-cover"
                />
              </div>

              <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#004B8D]">
                    {branch.isHeadOffice ? 'Trụ sở chính' : 'Phòng giao dịch'} ·{' '}
                    {branch.branchName}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {branch.officeName}
                  </h3>

                  <div className="flex items-start justify-between gap-2 pt-1">
                    <p className="flex items-start gap-1.5 text-sm text-slate-600 leading-relaxed">
                      <MapPin className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
                      <span>{branch.address}</span>
                    </p>
                    <a
                      href={branch.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Mở vị trí trên Google Maps"
                      aria-label={`Chỉ đường Google Maps đến ${branch.officeName}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-[#EEF4FB] text-[#004B8D] transition-colors hover:bg-[#004B8D] hover:text-white"
                    >
                      <MapIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#004B8D] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#003a6e] whitespace-nowrap"
                  >
                    <MapIcon className="h-3.5 w-3.5" />
                    <span>Chỉ đường Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={CONSULTANT_INFO.phoneHref}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D71920]" />
                    <span className="tabular-nums">{CONSULTANT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">
            Không tìm thấy điểm giao dịch phù hợp với từ khóa “{query}”
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="inline-flex min-h-[42px] items-center rounded-xl bg-[#004B8D] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
          >
            Xem toàn bộ 10 điểm giao dịch
          </button>
        </div>
      )}
    </div>
  );
}
