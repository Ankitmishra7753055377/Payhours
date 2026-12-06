import { Fragment, useState } from 'react';
import { Download, Printer } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { TOOLS } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  formatDecimal,
  formatDecimalHoursAsHMM,
  formatMinutesAsHMM,
  formatMoney,
  parseNonNegative,
} from '../utils/format';

type Period = 'AM' | 'PM';
type PayPeriodMode = 'weekly' | 'biweekly';
type RoundingOption = 0 | 5 | 10 | 15 | 30;

interface TimeInputValue {
  hour: string;
  minute: string;
  period: Period;
}

interface DayRow {
  week: 1 | 2;
  day: string;
  start: TimeInputValue;
  end: TimeInputValue;
  breakMinutes: string;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const ROUNDING_OPTIONS: { value: RoundingOption; label: string }[] = [
  { value: 0, label: 'No rounding' },
  { value: 5, label: 'Nearest 5 min' },
  { value: 10, label: 'Nearest 10 min' },
  { value: 15, label: 'Nearest 15 min' },
  { value: 30, label: 'Nearest 30 min' },
];

function createInitialRows(): DayRow[] {
  const week1: DayRow[] = DAYS.map((day) => ({
    week: 1,
    day,
    start: { hour: '', minute: '', period: 'AM' },
    end: { hour: '', minute: '', period: 'PM' },
    breakMinutes: '',
  }));
  const week2: DayRow[] = DAYS.map((day) => ({
    week: 2,
    day,
    start: { hour: '', minute: '', period: 'AM' },
    end: { hour: '', minute: '', period: 'PM' },
    breakMinutes: '',
  }));
  return [...week1, ...week2];
}

function toMinutesOfDay(time: TimeInputValue): number | null {
  const hTrim = time.hour.trim();
  if (hTrim === '') return null;
  const h = Number(hTrim);
  if (!Number.isInteger(h) || h < 1 || h > 12) return null;

  const mTrim = time.minute.trim();
  const m = mTrim === '' ? 0 : Number(mTrim);
  if (!Number.isInteger(m) || m < 0 || m > 59) return null;

  const hours24 = (h % 12) + (time.period === 'PM' ? 12 : 0);
  return hours24 * 60 + m;
}

function formatTimeDisplay(time: TimeInputValue): string {
  const mins = toMinutesOfDay(time);
  if (mins === null) return '—';
  const h = Number(time.hour.trim());
  const m = time.minute.trim() === '' ? 0 : Number(time.minute.trim());
  return `${h}:${String(m).padStart(2, '0')} ${time.period}`;
}

function calculateDayMinutes(row: DayRow, rounding: RoundingOption): number {
  const startMin = toMinutesOfDay(row.start);
  const endMin = toMinutesOfDay(row.end);
  if (startMin === null || endMin === null) return 0;

  const adjustedEnd = endMin < startMin ? endMin + 1440 : endMin;
  const breakMin = parseNonNegative(row.breakMinutes);
  const rawMinutes = Math.max(0, adjustedEnd - startMin - breakMin);

  if (rounding > 0) {
    return Math.round(rawMinutes / rounding) * rounding;
  }
  return rawMinutes;
}

function csvEscape(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

const toolMeta = TOOLS[0];

export function TimeCardPage() {
  usePageMeta({
    title: toolMeta.titleTag,
    description: toolMeta.metaDescription,
    path: toolMeta.path,
  });

  const [mode, setMode] = useState<PayPeriodMode>('weekly');
  const [rounding, setRounding] = useState<RoundingOption>(0);
  const [rows, setRows] = useState<DayRow[]>(createInitialRows);
  const [hourlyRateInput, setHourlyRateInput] = useState('');
  const [overtimeEnabled, setOvertimeEnabled] = useState(true);

  const updateTime = (
    rowIndex: number,
    field: 'start' | 'end',
    part: keyof TimeInputValue,
    value: string
  ) => {
    setRows((prev) =>
      prev.map((row, idx) =>
        idx === rowIndex
          ? {
              ...row,
              [field]: {
                ...row[field],
                [part]: value,
              },
            }
          : row
      )
    );
  };

  const updateBreak = (rowIndex: number, value: string) => {
    setRows((prev) =>
      prev.map((row, idx) => (idx === rowIndex ? { ...row, breakMinutes: value } : row))
    );
  };

  const activeRows = mode === 'biweekly' ? rows : rows.slice(0, 7);
  const activeDayMinutes = activeRows.map((row) => calculateDayMinutes(row, rounding));

  const week1Minutes = activeDayMinutes.slice(0, 7).reduce((sum, mins) => sum + mins, 0);
  const week1Hours = week1Minutes / 60;
  const week1RegularHours = overtimeEnabled ? Math.min(week1Hours, 40) : week1Hours;
  const week1OvertimeHours = overtimeEnabled ? Math.max(0, week1Hours - 40) : 0;

  const week2Minutes =
    mode === 'biweekly' ? activeDayMinutes.slice(7, 14).reduce((sum, mins) => sum + mins, 0) : 0;
  const week2Hours = week2Minutes / 60;
  const week2RegularHours =
    mode === 'biweekly' ? (overtimeEnabled ? Math.min(week2Hours, 40) : week2Hours) : 0;
  const week2OvertimeHours =
    mode === 'biweekly' ? (overtimeEnabled ? Math.max(0, week2Hours - 40) : 0) : 0;

  const totalMinutes = week1Minutes + week2Minutes;
  const totalHours = totalMinutes / 60;

  const hourlyRate = parseNonNegative(hourlyRateInput);
  const regularHours = week1RegularHours + week2RegularHours;
  const overtimeHours = week1OvertimeHours + week2OvertimeHours;
  const regularPay = regularHours * hourlyRate;
  const overtimePay = overtimeHours * hourlyRate * 1.5;
  const grossPay = regularPay + overtimePay;

  const roundingLabel =
    ROUNDING_OPTIONS.find((opt) => opt.value === rounding)?.label ?? 'No rounding';

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCsv = () => {
    const csvRows: string[][] = [];
    if (mode === 'biweekly') {
      csvRows.push([
        'Week',
        'Day',
        'Start Time',
        'End Time',
        'Break (min)',
        'Hours (H:MM)',
        'Decimal Hours',
      ]);
      activeRows.forEach((row, idx) => {
        const mins = activeDayMinutes[idx];
        csvRows.push([
          `Week ${row.week}`,
          row.day,
          formatTimeDisplay(row.start),
          formatTimeDisplay(row.end),
          String(parseNonNegative(row.breakMinutes)),
          formatMinutesAsHMM(mins),
          formatDecimal(mins / 60, 2),
        ]);
      });
    } else {
      csvRows.push([
        'Day',
        'Start Time',
        'End Time',
        'Break (min)',
        'Hours (H:MM)',
        'Decimal Hours',
      ]);
      activeRows.forEach((row, idx) => {
        const mins = activeDayMinutes[idx];
        csvRows.push([
          row.day,
          formatTimeDisplay(row.start),
          formatTimeDisplay(row.end),
          String(parseNonNegative(row.breakMinutes)),
          formatMinutesAsHMM(mins),
          formatDecimal(mins / 60, 2),
        ]);
      });
    }

    csvRows.push([]);
    csvRows.push(['Summary', 'Value']);
    csvRows.push(['Pay Period', mode === 'biweekly' ? 'Biweekly (14 days)' : 'Weekly (7 days)']);
    csvRows.push(['Hourly Rate', formatMoney(hourlyRate)]);
    csvRows.push(['Rounding', roundingLabel]);
    csvRows.push([
      'Overtime Rule',
      overtimeEnabled ? 'Overtime after 40 hours/week at 1.5x' : 'No overtime (all regular rate)',
    ]);
    if (mode === 'biweekly') {
      csvRows.push([
        'Week 1 Hours',
        `${formatMinutesAsHMM(week1Minutes)} (${formatDecimal(week1Hours, 2)} hrs; Reg ${formatDecimal(week1RegularHours, 2)}, OT ${formatDecimal(week1OvertimeHours, 2)})`,
      ]);
      csvRows.push([
        'Week 2 Hours',
        `${formatMinutesAsHMM(week2Minutes)} (${formatDecimal(week2Hours, 2)} hrs; Reg ${formatDecimal(week2RegularHours, 2)}, OT ${formatDecimal(week2OvertimeHours, 2)})`,
      ]);
    }
    csvRows.push([
      'Total Hours',
      `${formatMinutesAsHMM(totalMinutes)} (${formatDecimal(totalHours, 2)} hrs)`,
    ]);
    csvRows.push([
      'Regular Hours',
      `${formatDecimalHoursAsHMM(regularHours)} (${formatDecimal(regularHours, 2)} hrs)`,
    ]);
    csvRows.push([
      'Overtime Hours',
      `${formatDecimalHoursAsHMM(overtimeHours)} (${formatDecimal(overtimeHours, 2)} hrs)`,
    ]);
    csvRows.push(['Regular Pay', formatMoney(regularPay)]);
    csvRows.push(['Overtime Pay', formatMoney(overtimePay)]);
    csvRows.push(['Gross Pay', formatMoney(grossPay)]);

    const csvContent = csvRows.map((r) => r.map(csvEscape).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `payhours-time-card-${mode}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <ToolPageLayout
      currentPath={toolMeta.path}
      h1="Time Card Calculator"
      intro="Enter your daily clock-in, clock-out, and unpaid break times to calculate weekly or biweekly work hours, overtime, and gross pay instantly."
      howToUse={[
        'Choose Weekly (7 days) or Biweekly (14 days) and select your preferred time rounding option.',
        'Enter your start time and end time in 12-hour AM/PM format along with any unpaid break minutes for each day worked.',
        'Enter your hourly pay rate in US dollars and keep the overtime box checked to calculate hours over 40 per workweek at 1.5×.',
        'Review your totals instantly, or use Print / Save PDF or Download CSV below the results to save your time card.',
      ]}
      formulaContent={
        <>
          <p>
            <strong>Per-day work minutes</strong> = (End time − Start time) − Unpaid break minutes.
            If the end time is earlier than the start time, the shift is treated as an overnight
            shift ending the next day (+24 hours). When rounding is enabled, each day&apos;s total
            work minutes are rounded to the nearest selected increment.
          </p>
          <p>
            <strong>Total hours</strong> = Sum of daily work minutes ÷ 60.
          </p>
          <p>
            When overtime after 40 hours/week at 1.5× is enabled, overtime is calculated separately
            for each 7-day workweek:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Regular hours per week = min(Workweek hours, 40)</li>
            <li>Overtime hours per week = max(0, Workweek hours − 40)</li>
            <li>Regular pay = Total regular hours × Hourly rate</li>
            <li>Overtime pay = Total overtime hours × Hourly rate × 1.5</li>
            <li>Gross pay = Regular pay + Overtime pay</li>
          </ul>
          <p>When overtime is unchecked, Gross pay = Total hours × Hourly rate.</p>
        </>
      }
      exampleContent={
        <>
          <p>
            <strong>Daily shift:</strong> Start 9:00 AM, End 5:30 PM, Unpaid break 30 minutes.
          </p>
          <p>
            Elapsed time is 8 hours 30 minutes (510 minutes). Subtracting the 30-minute break leaves
            480 minutes, which equals <strong>8:00 (8.00 hours) per day</strong>.
          </p>
          <p>
            Working 5 days at 8 hours/day equals <strong>40:00 (40.00 hours)</strong> total. At an
            hourly rate of <strong>$20.00/hr</strong>, Gross pay = 40 × $20.00 ={' '}
            <strong>$800.00</strong>.
          </p>
        </>
      }
      faqs={[
        {
          question: 'How does the time card calculator handle overnight shifts?',
          answer:
            'If your end time is earlier than your start time (for example, 10:00 PM to 6:00 AM), the calculator automatically treats the end time as the following day and computes the full overnight shift.',
        },
        {
          question: 'Why is overtime calculated separately for each week in Biweekly mode?',
          answer:
            'Under federal FLSA rules, overtime applies to each individual 7-day workweek over 40 hours—employers cannot average two weeks together (such as 45 hours in Week 1 and 35 hours in Week 2) to avoid paying overtime.',
        },
        {
          question: 'Should I enter paid breaks in the break column?',
          answer:
            'No. Enter only unpaid breaks (such as an unpaid 30-minute lunch). Paid rest breaks remain part of your paid work hours and should not be subtracted.',
        },
        {
          question: 'Does this calculator subtract federal or state taxes?',
          answer:
            'No. This time card calculator shows gross pay before taxes and deductions. To estimate net take-home pay, use our Paycheck Estimator.',
        },
      ]}
    >
      <div className="space-y-6 print:space-y-4">
        {/* Clean print-only summary header */}
        <div className="hidden print:block pb-4 mb-4 border-b border-slate-300">
          <div className="flex items-baseline justify-between">
            <h1 className="text-xl font-bold text-slate-900">
              PayHours — {mode === 'biweekly' ? 'Biweekly' : 'Weekly'} Time Card
            </h1>
            <span className="text-sm font-mono tabular-nums text-slate-700">
              Hourly Rate: {formatMoney(hourlyRate)}/hr
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Rounding: {roundingLabel} ·{' '}
            {overtimeEnabled
              ? 'Overtime after 40 hours/week at 1.5×'
              : 'All hours at regular rate'}
          </p>
        </div>

        {/* Settings Card (hidden on print) */}
        <div className="ph-box p-6 space-y-6 print:hidden">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Pay period
              </span>
              <div
                role="group"
                aria-label="Pay period mode"
                className="inline-flex items-center p-1 bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setMode('weekly')}
                  aria-pressed={mode === 'weekly'}
                  className={`min-h-10 px-4 text-sm font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    mode === 'weekly'
                      ? 'bg-[#1D4ED8] dark:bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Weekly
                </button>
                <button
                  type="button"
                  onClick={() => setMode('biweekly')}
                  aria-pressed={mode === 'biweekly'}
                  className={`min-h-10 px-4 text-sm font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    mode === 'biweekly'
                      ? 'bg-[#1D4ED8] dark:bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Biweekly
                </button>
              </div>
            </div>

            <div className="w-full sm:w-56">
              <label
                htmlFor="tc-rounding"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
              >
                Time rounding
              </label>
              <select
                id="tc-rounding"
                value={rounding}
                onChange={(e) => setRounding(Number(e.target.value) as RoundingOption)}
                className="ph-input px-3"
              >
                {ROUNDING_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-5 border-t border-slate-200 dark:border-slate-800">
            <div className="w-full sm:w-56">
              <label
                htmlFor="tc-hourly-rate"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
              >
                Hourly rate ($)
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 dark:text-slate-400 text-sm font-medium">
                  $
                </span>
                <input
                  id="tc-hourly-rate"
                  type="text"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={hourlyRateInput}
                  onChange={(e) => setHourlyRateInput(e.target.value)}
                  className="ph-input pl-8 pr-3 font-mono tabular-nums"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-3 min-h-11 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-[#0B1220] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={overtimeEnabled}
                onChange={(e) => setOvertimeEnabled(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-[#1D4ED8] focus:ring-[#1D4ED8]"
              />
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Overtime after 40 hours/week at 1.5×
              </span>
            </label>
          </div>
        </div>

        {/* Split Layout: Time Card Inputs (Left) + Results & Export (Right) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start print:block">
          {/* Time Card Table Card */}
          <div className="xl:col-span-8 ph-box overflow-hidden print:border-0 print:rounded-none">
            <div className="overflow-x-auto print:overflow-visible">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1320] text-xs font-semibold text-slate-600 dark:text-slate-300 print:static print:bg-slate-100 print:text-slate-800 print:border-slate-300">
                    <th className="py-3.5 px-4 print:py-2">Day</th>
                    <th className="py-3.5 px-3 print:py-2">Start time</th>
                    <th className="py-3.5 px-3 print:py-2">End time</th>
                    <th className="py-3.5 px-3 print:py-2">Break (min)</th>
                    <th className="py-3.5 px-4 text-right print:py-2">Hours</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  {activeRows.map((row, idx) => {
                    const mins = activeDayMinutes[idx];
                    const dec = mins / 60;
                    const showWeekHeader = mode === 'biweekly' && (idx === 0 || idx === 7);
                    const breakNum = parseNonNegative(row.breakMinutes);
                    const isEvenRow = idx % 2 === 1;
                    return (
                      <Fragment key={`${row.week}-${row.day}`}>
                        {showWeekHeader && (
                          <tr className="bg-[#EFF6FF] dark:bg-blue-500/12 border-y border-slate-200 dark:border-slate-700 print:bg-slate-50">
                            <td
                              colSpan={5}
                              className="py-2 px-4 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 print:text-slate-900"
                            >
                              Week {row.week}
                            </td>
                          </tr>
                        )}
                        <tr
                          className={`${
                            isEvenRow
                              ? 'bg-slate-50/60 dark:bg-slate-800/25'
                              : 'bg-white dark:bg-[#111827]'
                          } hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors duration-150 print:bg-white`}
                        >
                          <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap print:py-1.5 print:text-slate-900">
                            {row.day}
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap print:py-1.5">
                            <div className="inline-flex items-center gap-1 print:hidden">
                              <input
                                type="text"
                                inputMode="numeric"
                                maxLength={2}
                                aria-label={`Week ${row.week} ${row.day} start hour`}
                                placeholder="HH"
                                value={row.start.hour}
                                onChange={(e) => updateTime(idx, 'start', 'hour', e.target.value)}
                                className="w-11 h-11 px-1.5 text-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 font-mono tabular-nums text-sm focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none transition-colors"
                              />
                              <span className="text-slate-400 dark:text-slate-500 font-mono">:</span>
                              <input
                                type="text"
                                inputMode="numeric"
                                maxLength={2}
                                aria-label={`Week ${row.week} ${row.day} start minute`}
                                placeholder="MM"
                                value={row.start.minute}
                                onChange={(e) => updateTime(idx, 'start', 'minute', e.target.value)}
                                className="w-11 h-11 px-1.5 text-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 font-mono tabular-nums text-sm focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none transition-colors"
                              />
                              <select
                                aria-label={`Week ${row.week} ${row.day} start AM or PM`}
                                value={row.start.period}
                                onChange={(e) =>
                                  updateTime(idx, 'start', 'period', e.target.value as Period)
                                }
                                className="h-11 px-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 text-sm focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none transition-colors"
                              >
                                <option value="AM">AM</option>
                                <option value="PM">PM</option>
                              </select>
                            </div>
                            <span className="hidden print:inline font-mono tabular-nums text-slate-800">
                              {formatTimeDisplay(row.start)}
                            </span>
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap print:py-1.5">
                            <div className="inline-flex items-center gap-1 print:hidden">
                              <input
                                type="text"
                                inputMode="numeric"
                                maxLength={2}
                                aria-label={`Week ${row.week} ${row.day} end hour`}
                                placeholder="HH"
                                value={row.end.hour}
                                onChange={(e) => updateTime(idx, 'end', 'hour', e.target.value)}
                                className="w-11 h-11 px-1.5 text-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 font-mono tabular-nums text-sm focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none transition-colors"
                              />
                              <span className="text-slate-400 dark:text-slate-500 font-mono">:</span>
                              <input
                                type="text"
                                inputMode="numeric"
                                maxLength={2}
                                aria-label={`Week ${row.week} ${row.day} end minute`}
                                placeholder="MM"
                                value={row.end.minute}
                                onChange={(e) => updateTime(idx, 'end', 'minute', e.target.value)}
                                className="w-11 h-11 px-1.5 text-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 font-mono tabular-nums text-sm focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none transition-colors"
                              />
                              <select
                                aria-label={`Week ${row.week} ${row.day} end AM or PM`}
                                value={row.end.period}
                                onChange={(e) =>
                                  updateTime(idx, 'end', 'period', e.target.value as Period)
                                }
                                className="h-11 px-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 text-sm focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none transition-colors"
                              >
                                <option value="AM">AM</option>
                                <option value="PM">PM</option>
                              </select>
                            </div>
                            <span className="hidden print:inline font-mono tabular-nums text-slate-800">
                              {formatTimeDisplay(row.end)}
                            </span>
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap print:py-1.5">
                            <input
                              type="text"
                              inputMode="numeric"
                              aria-label={`Week ${row.week} ${row.day} unpaid break minutes`}
                              placeholder="0"
                              value={row.breakMinutes}
                              onChange={(e) => updateBreak(idx, e.target.value)}
                              className="w-18 h-11 px-2.5 text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 font-mono tabular-nums text-sm focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none transition-colors print:hidden"
                            />
                            <span className="hidden print:inline font-mono tabular-nums text-slate-800">
                              {breakNum} min
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap print:py-1.5">
                            <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white print:text-slate-900">
                              {formatMinutesAsHMM(mins)}
                            </span>
                            <span className="ml-1.5 font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
                              ({formatDecimal(dec)} hrs)
                            </span>
                          </td>
                        </tr>
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Results & Export Side Panel */}
          <div className="xl:col-span-4 xl:sticky xl:top-24 ph-box p-6 space-y-5 print:border-0 print:px-0 print:pt-5 print:static">
            <div className="p-5 rounded-xl bg-[#1D4ED8] dark:bg-blue-600 text-white print:bg-slate-900 print:p-3">
              <div className="text-xs font-medium text-blue-100 print:text-slate-200">Gross pay</div>
              <div className="mt-1 text-3xl font-bold font-mono tabular-nums tracking-tight">
                {formatMoney(grossPay)}
              </div>
            </div>

            {mode === 'biweekly' && (
              <div className="space-y-2 text-xs">
                <div className="ph-subbox px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-700 dark:text-slate-200 print:text-slate-900">
                    Week 1
                  </span>
                  <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300 print:text-slate-900">
                    {formatMinutesAsHMM(week1Minutes)} ({formatDecimal(week1Hours)} hrs · Reg{' '}
                    {formatDecimal(week1RegularHours)} · OT {formatDecimal(week1OvertimeHours)})
                  </span>
                </div>
                <div className="ph-subbox px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-700 dark:text-slate-200 print:text-slate-900">
                    Week 2
                  </span>
                  <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300 print:text-slate-900">
                    {formatMinutesAsHMM(week2Minutes)} ({formatDecimal(week2Hours)} hrs · Reg{' '}
                    {formatDecimal(week2RegularHours)} · OT {formatDecimal(week2OvertimeHours)})
                  </span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-3 print:grid-cols-3">
              <div className="ph-subbox p-3.5 sm:col-span-2 print:col-span-1 print:p-3">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 print:text-slate-600">
                  Total hours
                </div>
                <div className="mt-1 text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-white print:text-slate-900">
                  {formatMinutesAsHMM(totalMinutes)}
                </div>
                <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400 mt-0.5 print:text-slate-600">
                  {formatDecimal(totalHours)} decimal hours
                </div>
              </div>

              <div className="ph-subbox p-3.5 print:p-3">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 print:text-slate-600">
                  Regular hours
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white print:text-slate-900">
                  {formatDecimalHoursAsHMM(regularHours)}
                </div>
                <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400 mt-0.5 print:text-slate-600">
                  {formatDecimal(regularHours)} decimal hours
                </div>
              </div>

              <div className="ph-subbox p-3.5 print:p-3">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 print:text-slate-600">
                  Overtime hours
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white print:text-slate-900">
                  {formatDecimalHoursAsHMM(overtimeHours)}
                </div>
                <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400 mt-0.5 print:text-slate-600">
                  {formatDecimal(overtimeHours)} decimal hours
                </div>
              </div>

              <div className="ph-subbox p-3.5 print:p-3">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 print:text-slate-600">
                  Regular pay
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white print:text-slate-900">
                  {formatMoney(regularPay)}
                </div>
              </div>

              <div className="ph-subbox p-3.5 print:p-3">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 print:text-slate-600">
                  Overtime pay
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white print:text-slate-900">
                  {formatMoney(overtimePay)}
                </div>
              </div>
            </div>

            {/* Grouped Secondary Export Actions */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3 print:hidden">
              <button
                type="button"
                onClick={handlePrint}
                className="flex-1 min-h-11 inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 active:scale-[0.98] dark:hover:bg-slate-800 dark:hover:border-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] transition-all duration-150 whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="flex-1 min-h-11 inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 active:scale-[0.98] dark:hover:bg-slate-800 dark:hover:border-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] transition-all duration-150 whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#059669] dark:text-emerald-400" aria-hidden="true" />
                Download CSV
              </button>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
