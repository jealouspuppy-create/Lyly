import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Download,
  Home,
  Table2,
  X,
} from 'lucide-react';

interface LoanScheduleViewProps {
  onBackHome: () => void;
}

type RepaymentCycle = 'monthly' | 'quarterly' | 'semiannual' | 'annual';
type RoundingUnit = 1 | 1000;

interface CycleConfig {
  label: string;
  periodsPerYear: number;
  monthsPerPeriod: number;
  rateFormulaText: string;
}

const CYCLE_CONFIG: Record<RepaymentCycle, CycleConfig> = {
  monthly: {
    label: 'Hằng tháng',
    periodsPerYear: 12,
    monthsPerPeriod: 1,
    rateFormulaText: 'Lãi suất năm / 12',
  },
  quarterly: {
    label: 'Hằng quý (3 tháng)',
    periodsPerYear: 4,
    monthsPerPeriod: 3,
    rateFormulaText: 'Lãi suất năm / 4',
  },
  semiannual: {
    label: '6 tháng',
    periodsPerYear: 2,
    monthsPerPeriod: 6,
    rateFormulaText: 'Lãi suất năm / 2',
  },
  annual: {
    label: 'Hằng năm',
    periodsPerYear: 1,
    monthsPerPeriod: 12,
    rateFormulaText: 'Lãi suất năm',
  },
};

interface ScheduleRow {
  period: number;
  dueDateDisplay: string;
  remainingPrincipal: number;
  principalPayment: number;
  interestPayment: number;
  totalPayment: number;
}

function formatVnd(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(Math.round(value));
}

function formatInputDigits(digits: string): string {
  if (!digits) return '';
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function roundByUnit(value: number, unit: RoundingUnit): number {
  return Math.round(value / unit) * unit;
}

function formatDateDdMmYyyy(year: number, monthIndex0: number, day: number): string {
  const dd = String(day).padStart(2, '0');
  const mm = String(monthIndex0 + 1).padStart(2, '0');
  return `${dd}/${mm}/${year}`;
}

function computeDueDate(
  disbursementDateStr: string,
  periodIndex: number,
  monthsPerPeriod: number,
  targetDay: number
): string {
  const parts = disbursementDateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return '-';
  }
  const [startYear, startMonth1, startDay] = parts;
  if (periodIndex === 0) {
    return formatDateDdMmYyyy(startYear, startMonth1 - 1, startDay);
  }
  const totalMonthsFromEpoch = startYear * 12 + (startMonth1 - 1) + periodIndex * monthsPerPeriod;
  const targetYear = Math.floor(totalMonthsFromEpoch / 12);
  const targetMonth0 = totalMonthsFromEpoch % 12;
  const maxDaysInMonth = new Date(targetYear, targetMonth0 + 1, 0).getDate();
  const clampedDay = Math.min(targetDay, maxDaysInMonth);
  return formatDateDdMmYyyy(targetYear, targetMonth0, clampedDay);
}

export function LoanScheduleView({ onBackHome }: LoanScheduleViewProps) {
  const [loanDigits, setLoanDigits] = useState<string>('1000000000');
  const [totalMonthsInput, setTotalMonthsInput] = useState<string>('60');
  const [annualRateInput, setAnnualRateInput] = useState<string>('8.5');
  const [cycle, setCycle] = useState<RepaymentCycle>('monthly');
  const [disbursementDate, setDisbursementDate] = useState<string>('2026-07-25');
  const [paymentDay, setPaymentDay] = useState<number>(25);
  const [roundingUnit, setRoundingUnit] = useState<RoundingUnit>(1);
  const [showDetailModal, setShowDetailModal] = useState<boolean>(false);

  const loanAmount = loanDigits ? Number(loanDigits) : 0;
  const totalMonths = totalMonthsInput ? Number(totalMonthsInput) : 0;
  const annualRate = annualRateInput !== '' ? Number(annualRateInput.replace(',', '.')) : NaN;
  const cycleInfo = CYCLE_CONFIG[cycle];

  const isLoanValid = Number.isFinite(loanAmount) && loanAmount > 0;
  const isDurationValid =
    Number.isFinite(totalMonths) &&
    totalMonths >= cycleInfo.monthsPerPeriod &&
    totalMonths <= 480;
  const isRateValid =
    annualRateInput.trim() !== '' &&
    Number.isFinite(annualRate) &&
    annualRate >= 0 &&
    annualRate <= 35;

  const totalPeriods = isDurationValid
    ? Math.max(1, Math.round(totalMonths / cycleInfo.monthsPerPeriod))
    : 0;

  const periodicRatePercent = isRateValid ? annualRate / cycleInfo.periodsPerYear : 0;

  const { rows, totalPrincipal, totalInterest, totalCombined, minPayment, maxPayment } =
    useMemo(() => {
      if (!isLoanValid || !isDurationValid || !isRateValid || totalPeriods <= 0) {
        return {
          rows: [] as ScheduleRow[],
          totalPrincipal: 0,
          totalInterest: 0,
          totalCombined: 0,
          minPayment: 0,
          maxPayment: 0,
        };
      }

      const schedule: ScheduleRow[] = [];
      const periodicRate = periodicRatePercent / 100;
      const basePrincipalPerPeriod = roundByUnit(loanAmount / totalPeriods, roundingUnit);

      // Period 0: Disbursement row
      schedule.push({
        period: 0,
        dueDateDisplay: computeDueDate(disbursementDate, 0, cycleInfo.monthsPerPeriod, paymentDay),
        remainingPrincipal: loanAmount,
        principalPayment: 0,
        interestPayment: 0,
        totalPayment: 0,
      });

      let remaining = loanAmount;
      let sumPrincipal = 0;
      let sumInterest = 0;
      let minPay = Number.POSITIVE_INFINITY;
      let maxPay = 0;

      for (let i = 1; i <= totalPeriods; i++) {
        const isLast = i === totalPeriods;
        // Adjust rounding discrepancy in the final repayment period (PDF 3 rule 2.3)
        const principalPay = isLast
          ? Math.max(0, remaining)
          : Math.min(remaining, basePrincipalPerPeriod);

        const interestPay = roundByUnit(remaining * periodicRate, roundingUnit);
        const totalPay = principalPay + interestPay;
        const nextRemaining = Math.max(0, remaining - principalPay);

        schedule.push({
          period: i,
          dueDateDisplay: computeDueDate(
            disbursementDate,
            i,
            cycleInfo.monthsPerPeriod,
            paymentDay
          ),
          remainingPrincipal: nextRemaining,
          principalPayment: principalPay,
          interestPayment: interestPay,
          totalPayment: totalPay,
        });

        sumPrincipal += principalPay;
        sumInterest += interestPay;
        if (totalPay < minPay) minPay = totalPay;
        if (totalPay > maxPay) maxPay = totalPay;

        remaining = nextRemaining;
      }

      return {
        rows: schedule,
        totalPrincipal: sumPrincipal,
        totalInterest: sumInterest,
        totalCombined: sumPrincipal + sumInterest,
        minPayment: Number.isFinite(minPay) ? minPay : 0,
        maxPayment: maxPay,
      };
    }, [
      isLoanValid,
      isDurationValid,
      isRateValid,
      totalPeriods,
      periodicRatePercent,
      loanAmount,
      roundingUnit,
      disbursementDate,
      cycleInfo.monthsPerPeriod,
      paymentDay,
    ]);

  const handleLoanInput = (raw: string) => {
    setLoanDigits(raw.replace(/\D/g, ''));
  };

  const handleMonthsInput = (raw: string) => {
    setTotalMonthsInput(raw.replace(/\D/g, ''));
  };

  const handleRateInput = (raw: string) => {
    const sanitized = raw.replace(',', '.').replace(/[^0-9.]/g, '');
    const parts = sanitized.split('.');
    setAnnualRateInput(
      parts.length > 2 ? `${parts[0]}.${parts.slice(1).join('')}` : sanitized
    );
  };

  const handleExportCsv = () => {
    if (rows.length === 0) return;
    const header = ['Stt', 'Ky tra no', 'So goc con lai', 'Goc', 'Lai', 'Tong goc + lai'];
    const lines = rows.map((r) => [
      r.period,
      r.dueDateDisplay,
      r.remainingPrincipal,
      r.period === 0 ? '' : r.principalPayment,
      r.period === 0 ? '' : r.interestPayment,
      r.period === 0 ? '' : r.totalPayment,
    ]);
    lines.push(['TONG', '', '', totalPrincipal, totalInterest, totalCombined]);

    const csvContent =
      '\uFEFF' + [header.join(','), ...lines.map((l) => l.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'lich-tra-no-vietinbank.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#004B8D]">05 · Bảng tính lãi suất vay</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Lịch trả nợ khoản vay (Dư nợ giảm dần)
          </h2>
          <p className="text-sm text-slate-600">
            Phương thức trả gốc đều, lãi tính trên dư nợ giảm dần — tự động quy đổi lãi suất và
            ngày trả nợ định kỳ.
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

      {/* Main Calculator Card (Step 1) */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            <h3 className="text-base font-bold text-slate-900">
              Bước 1 · Nhập thông tin khoản vay
            </h3>

            {/* Số tiền vay - dạng nhập trực tiếp (không kéo thả theo PDF 3) */}
            <div className="space-y-1.5">
              <label htmlFor="loan-amount" className="block text-xs font-semibold text-slate-700">
                Số tiền vay (nhập trực tiếp)
              </label>
              <div
                className={`flex items-center rounded-xl border bg-white px-4 ${
                  !isLoanValid
                    ? 'border-[#D71920]'
                    : 'border-slate-200 focus-within:border-[#004B8D] focus-within:ring-1 focus-within:ring-[#004B8D]'
                }`}
              >
                <input
                  id="loan-amount"
                  type="text"
                  inputMode="numeric"
                  value={formatInputDigits(loanDigits)}
                  onChange={(e) => handleLoanInput(e.target.value)}
                  placeholder="Nhập số tiền muốn vay"
                  className="w-full min-h-[46px] bg-transparent text-base font-semibold text-slate-900 tabular-nums focus:outline-none"
                />
                <span className="ml-3 shrink-0 text-sm font-semibold text-slate-500">VND</span>
              </div>
              {!isLoanValid && (
                <p className="flex items-center gap-1 text-xs text-[#D71920]">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Vui lòng nhập số tiền vay lớn hơn 0.</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Thời gian vay */}
              <div className="space-y-1.5">
                <label
                  htmlFor="loan-months"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Thời gian vay (Tháng)
                </label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-[#004B8D] focus-within:ring-1 focus-within:ring-[#004B8D]">
                  <input
                    id="loan-months"
                    type="text"
                    inputMode="numeric"
                    value={totalMonthsInput}
                    onChange={(e) => handleMonthsInput(e.target.value)}
                    placeholder="60"
                    className="w-full min-h-[46px] bg-transparent text-base font-semibold text-slate-900 tabular-nums focus:outline-none"
                  />
                  <span className="ml-2 shrink-0 text-sm font-medium text-slate-500">Tháng</span>
                </div>
                <p className="text-xs text-slate-500 tabular-nums">
                  {isDurationValid
                    ? `Tương đương ${totalPeriods} kỳ trả nợ (${cycleInfo.label.toLowerCase()})`
                    : `Tối thiểu ${cycleInfo.monthsPerPeriod} tháng, tối đa 480 tháng`}
                </p>
              </div>

              {/* Lãi suất năm */}
              <div className="space-y-1.5">
                <label htmlFor="loan-rate" className="block text-xs font-semibold text-slate-700">
                  Lãi suất (%/năm)
                </label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-[#004B8D] focus-within:ring-1 focus-within:ring-[#004B8D]">
                  <input
                    id="loan-rate"
                    type="text"
                    inputMode="decimal"
                    value={annualRateInput}
                    onChange={(e) => handleRateInput(e.target.value)}
                    placeholder="8.5"
                    className="w-full min-h-[46px] bg-transparent text-base font-semibold text-slate-900 tabular-nums focus:outline-none"
                  />
                  <span className="ml-2 shrink-0 text-sm font-medium text-slate-500">%/năm</span>
                </div>
                <p className="text-xs text-slate-500 tabular-nums">
                  Lãi suất kỳ: {periodicRatePercent.toFixed(3)}%/kỳ ({cycleInfo.rateFormulaText})
                </p>
              </div>
            </div>

            {/* Chu kỳ trả nợ & Ngày giải ngân & Ngày trả nợ */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="loan-cycle" className="block text-xs font-semibold text-slate-700">
                  Chu kỳ trả nợ
                </label>
                <select
                  id="loan-cycle"
                  value={cycle}
                  onChange={(e) => setCycle(e.target.value as RepaymentCycle)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 focus:border-[#004B8D] focus:outline-none cursor-pointer"
                >
                  <option value="monthly">Hằng tháng</option>
                  <option value="quarterly">Hằng quý</option>
                  <option value="semiannual">6 tháng</option>
                  <option value="annual">Hằng năm</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="disbursement-date"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Ngày giải ngân
                </label>
                <input
                  id="disbursement-date"
                  type="date"
                  value={disbursementDate}
                  onChange={(e) => setDisbursementDate(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#004B8D] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="payment-day"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Ngày trả nợ định kỳ
                </label>
                <select
                  id="payment-day"
                  value={paymentDay}
                  onChange={(e) => setPaymentDay(Number(e.target.value))}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#004B8D] focus:outline-none cursor-pointer"
                >
                  {Array.from({ length: 31 }, (_, idx) => idx + 1).map((day) => (
                    <option key={day} value={day}>
                      Ngày {day}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quy tắc làm tròn số */}
            <div className="space-y-2 pt-1">
              <span className="block text-xs font-semibold text-slate-700">Quy tắc làm tròn số</span>
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 gap-1">
                <button
                  type="button"
                  onClick={() => setRoundingUnit(1)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    roundingUnit === 1
                      ? 'bg-white text-[#004B8D] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Làm tròn đến 1 đồng
                </button>
                <button
                  type="button"
                  onClick={() => setRoundingUnit(1000)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    roundingUnit === 1000
                      ? 'bg-white text-[#004B8D] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Làm tròn đến 1.000 đồng
                </button>
              </div>
            </div>
          </div>

          {/* Right Summary Panel (matching dark slate accent panel in PDF 3) */}
          <div className="lg:col-span-5 bg-[#1E293B] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-300">
                  Kết quả dự tính theo dư nợ giảm dần
                </span>
                <Calendar className="h-5 w-5 text-amber-400" />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-300">
                  Số tiền trả mỗi kỳ ({cycleInfo.label.toLowerCase()})
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-slate-400 block">Từ (kỳ cuối)</span>
                    <span className="text-lg sm:text-xl font-bold tabular-nums">
                      {formatVnd(minPayment)} VND
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Đến (kỳ đầu)</span>
                    <span className="text-lg sm:text-xl font-bold tabular-nums text-amber-300">
                      {formatVnd(maxPayment)} VND
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-700 pt-5 space-y-4">
                <div>
                  <span className="text-xs text-slate-300 block">Tổng lãi phải trả</span>
                  <span className="text-2xl font-extrabold tabular-nums text-white">
                    {formatVnd(totalInterest)} VND
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-300 block">Tổng gốc + lãi phải trả</span>
                  <span className="text-xl font-bold tabular-nums text-blue-200">
                    {formatVnd(totalCombined)} VND
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                disabled={rows.length === 0}
                onClick={() => setShowDetailModal(true)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D71920] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b8141a] disabled:opacity-50 cursor-pointer"
              >
                <Table2 className="h-4 w-4" />
                <span>Xem chi tiết lịch trả nợ</span>
              </button>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sai lệch do làm tròn được tự động điều chỉnh vào kỳ trả nợ cuối cùng để tổng gốc
                bằng đúng số tiền vay.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Inline Preview of First 5 Rows + Full Table Trigger */}
      {rows.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 border-b border-slate-200">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Xem trước bảng tính lịch trả nợ với dư nợ giảm dần
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Hiển thị {Math.min(5, totalPeriods)}/{totalPeriods} kỳ đầu tiên · Bấm “Xem chi
                tiết” để mở toàn bộ bảng tính hoặc tải CSV
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Xuất CSV</span>
              </button>
              <button
                type="button"
                onClick={() => setShowDetailModal(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#004B8D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#003a6e] cursor-pointer whitespace-nowrap"
              >
                <span>Xem đầy đủ ({totalPeriods} kỳ)</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto vtb-scroll-thin">
            <table className="w-full text-sm border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-slate-600 text-white text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 text-left font-semibold">Stt</th>
                  <th className="py-3 px-4 text-left font-semibold">Kỳ trả nợ</th>
                  <th className="py-3 px-4 text-right font-semibold">Số gốc còn lại</th>
                  <th className="py-3 px-4 text-right font-semibold">Gốc</th>
                  <th className="py-3 px-4 text-right font-semibold">Lãi</th>
                  <th className="py-3 px-4 text-right font-semibold">Tổng gốc + lãi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 tabular-nums">
                {rows.slice(0, 6).map((row) => (
                  <tr key={row.period} className="hover:bg-slate-50">
                    <td className="py-3 px-4 text-slate-700 font-medium">{row.period}</td>
                    <td className="py-3 px-4 text-slate-700">{row.dueDateDisplay}</td>
                    <td className="py-3 px-4 text-right text-slate-900 font-medium">
                      {formatVnd(row.remainingPrincipal)}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-700">
                      {row.period === 0 ? '—' : formatVnd(row.principalPayment)}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-700">
                      {row.period === 0 ? '—' : formatVnd(row.interestPayment)}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-900">
                      {row.period === 0 ? '—' : formatVnd(row.totalPayment)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-700 text-white font-bold tabular-nums">
                  <td colSpan={3} className="py-3 px-4 text-left">
                    TỔNG
                  </td>
                  <td className="py-3 px-4 text-right">{formatVnd(totalPrincipal)}</td>
                  <td className="py-3 px-4 text-right">{formatVnd(totalInterest)}</td>
                  <td className="py-3 px-4 text-right">{formatVnd(totalCombined)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* Full Schedule Modal (Step 2) */}
      {showDetailModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowDetailModal(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Bảng tính lịch trả nợ với dư nợ giảm dần
                </h3>
                <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                  Số tiền vay: {formatVnd(loanAmount)} VND · {totalPeriods} kỳ · Lãi suất{' '}
                  {annualRate}%/năm ({cycleInfo.label.toLowerCase()})
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Xuất CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowDetailModal(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                  aria-label="Đóng bảng chi tiết"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="overflow-auto vtb-scroll-thin flex-1">
              <table className="w-full text-sm border-collapse min-w-[680px]">
                <thead className="sticky top-0 z-10">
                  <tr className="bg-slate-600 text-white text-xs uppercase tracking-wider">
                    <th className="py-3 px-4 text-left font-semibold">Stt</th>
                    <th className="py-3 px-4 text-left font-semibold">Kỳ trả nợ</th>
                    <th className="py-3 px-4 text-right font-semibold">Số gốc còn lại</th>
                    <th className="py-3 px-4 text-right font-semibold">Gốc</th>
                    <th className="py-3 px-4 text-right font-semibold">Lãi</th>
                    <th className="py-3 px-4 text-right font-semibold">Tổng gốc + lãi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 tabular-nums">
                  {rows.map((row) => (
                    <tr
                      key={row.period}
                      className={row.period === 0 ? 'bg-slate-50 font-medium' : 'hover:bg-slate-50'}
                    >
                      <td className="py-2.5 px-4 text-slate-700">{row.period}</td>
                      <td className="py-2.5 px-4 text-slate-700">{row.dueDateDisplay}</td>
                      <td className="py-2.5 px-4 text-right text-slate-900 font-medium">
                        {formatVnd(row.remainingPrincipal)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-slate-700">
                        {row.period === 0 ? '—' : formatVnd(row.principalPayment)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-slate-700">
                        {row.period === 0 ? '—' : formatVnd(row.interestPayment)}
                      </td>
                      <td className="py-2.5 px-4 text-right font-semibold text-slate-900">
                        {row.period === 0 ? '—' : formatVnd(row.totalPayment)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="sticky bottom-0 z-10">
                  <tr className="bg-slate-800 text-white font-bold tabular-nums">
                    <td colSpan={3} className="py-3 px-4 text-left">
                      TỔNG
                    </td>
                    <td className="py-3 px-4 text-right">{formatVnd(totalPrincipal)}</td>
                    <td className="py-3 px-4 text-right">{formatVnd(totalInterest)}</td>
                    <td className="py-3 px-4 text-right">{formatVnd(totalCombined)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
