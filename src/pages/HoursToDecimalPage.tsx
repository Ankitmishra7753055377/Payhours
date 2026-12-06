import { useState } from 'react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { TOOLS } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatDecimal, formatMinutesAsHMM, parseNonNegative } from '../utils/format';

const toolMeta = TOOLS[4];

const MINUTE_CHART_COLUMNS = [
  Array.from({ length: 15 }, (_, i) => i + 1),
  Array.from({ length: 15 }, (_, i) => i + 16),
  Array.from({ length: 15 }, (_, i) => i + 31),
  Array.from({ length: 15 }, (_, i) => i + 46),
];

export function HoursToDecimalPage() {
  usePageMeta({
    title: toolMeta.titleTag,
    description: toolMeta.metaDescription,
    path: toolMeta.path,
  });

  // Block A: Hours + Minutes -> Decimal hours
  const [hoursInput, setHoursInput] = useState('');
  const [minutesInput, setMinutesInput] = useState('');

  const hoursVal = parseNonNegative(hoursInput);
  const minutesVal = parseNonNegative(minutesInput);
  const decimalHoursResult = hoursVal + minutesVal / 60;
  const totalBlockAMinutes = hoursVal * 60 + minutesVal;

  // Block B: Decimal hours -> Hours and Minutes
  const [decimalInput, setDecimalInput] = useState('');

  const decimalVal = parseNonNegative(decimalInput);
  const roundedTotalMinutes = Math.round(decimalVal * 60);
  const convertedHours = Math.floor(roundedTotalMinutes / 60);
  const convertedMinutes = roundedTotalMinutes % 60;

  return (
    <ToolPageLayout
      currentPath={toolMeta.path}
      h1="Hours to Decimal Converter"
      intro="Convert hours and minutes into decimal hours for payroll timesheets, or convert decimal hours back into hours and minutes."
      howToUse={[
        'To convert time to decimal hours, enter your hours and minutes in Block A. The decimal value updates immediately.',
        'To convert decimal hours back to hours and minutes, enter a decimal value (such as 7.75) in Block B.',
        'Use the 1-to-60 minute conversion chart below the calculator to look up any minute value at a glance.',
        'Enter the resulting decimal hours directly into your payroll sheet or multiply by your hourly rate.',
      ]}
      formulaContent={
        <>
          <p>
            <strong>Hours &amp; Minutes to Decimal Hours:</strong> Decimal hours = Hours + (Minutes
            ÷ 60)
          </p>
          <p>
            <strong>Decimal Hours to Hours &amp; Minutes:</strong> Whole hours = floor(Decimal
            hours); Remaining minutes = round((Decimal hours − Whole hours) × 60)
          </p>
        </>
      }
      exampleContent={
        <>
          <p>
            Convert <strong>7 hours and 45 minutes</strong> to decimal hours:
          </p>
          <p>
            45 ÷ 60 = 0.75, so 7 + 0.75 = <strong>7.75 decimal hours</strong> (7:45).
          </p>
          <p>
            Going the other direction, <strong>8.50 decimal hours</strong> equals 8 hours and 0.50 ×
            60 = 30 minutes, or <strong>8 hours 30 minutes (8:30)</strong>.
          </p>
        </>
      }
      faqs={[
        {
          question: 'Why do payroll systems use decimal hours instead of hours and minutes?',
          answer:
            'Hourly pay rates are multiplied by a base-10 number. Converting 7 hours 30 minutes to 7.50 lets payroll multiply 7.50 × hourly rate accurately instead of mistakenly multiplying by 7.30.',
        },
        {
          question: 'What are the most common minute-to-decimal conversions?',
          answer:
            '15 minutes equals 0.25 hours, 30 minutes equals 0.50 hours, 45 minutes equals 0.75 hours, and 60 minutes equals 1.00 hour.',
        },
        {
          question: 'What happens if I enter more than 59 minutes?',
          answer:
            'The calculator still computes the exact total using Hours + Minutes ÷ 60. For example, 0 hours and 90 minutes converts to 1.50 decimal hours (1:30).',
        },
        {
          question: 'Why are some decimal values rounded to two decimal places?',
          answer:
            'Minutes that do not divide evenly into 60 (such as 10 minutes = 0.1666...) produce repeating decimals. Payroll timesheets commonly round to two decimal places (0.17).',
        },
      ]}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Block A: Hours + Minutes -> Decimal */}
          <div className="ph-box overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0D1320]">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Hours &amp; Minutes → Decimal Hours
              </h2>
            </div>

            <div className="p-6 grid grid-cols-2 gap-4 flex-1">
              <div>
                <label
                  htmlFor="h2d-hours"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                >
                  Hours
                </label>
                <input
                  id="h2d-hours"
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={hoursInput}
                  onChange={(e) => setHoursInput(e.target.value)}
                  className="ph-input px-3 font-mono tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="h2d-minutes"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                >
                  Minutes
                </label>
                <input
                  id="h2d-minutes"
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={minutesInput}
                  onChange={(e) => setMinutesInput(e.target.value)}
                  className="ph-input px-3 font-mono tabular-nums"
                />
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1320]/70">
              <div className="p-5 rounded-xl bg-[#1D4ED8] dark:bg-blue-600 text-white">
                <div className="text-xs font-medium text-blue-100">Decimal hours</div>
                <div className="mt-1 text-3xl font-bold font-mono tabular-nums tracking-tight">
                  {formatDecimal(decimalHoursResult, 2)} hrs
                </div>
                <div className="mt-1 text-xs font-mono tabular-nums text-blue-100">
                  {formatMinutesAsHMM(totalBlockAMinutes)} (exact:{' '}
                  {formatDecimal(decimalHoursResult, 4)})
                </div>
              </div>
            </div>
          </div>

          {/* Block B: Decimal -> Hours & Minutes */}
          <div className="ph-box overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0D1320]">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Decimal Hours → Hours &amp; Minutes
              </h2>
            </div>

            <div className="p-6 flex-1">
              <label
                htmlFor="d2h-decimal"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
              >
                Decimal hours
              </label>
              <input
                id="d2h-decimal"
                type="text"
                inputMode="decimal"
                placeholder="0.00"
                value={decimalInput}
                onChange={(e) => setDecimalInput(e.target.value)}
                className="ph-input px-3 font-mono tabular-nums"
              />
            </div>

            <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1320]/70">
              <div className="p-5 rounded-xl bg-[#1D4ED8] dark:bg-blue-600 text-white">
                <div className="text-xs font-medium text-blue-100">Hours and minutes</div>
                <div className="mt-1 text-3xl font-bold font-mono tabular-nums tracking-tight">
                  {convertedHours} hrs {convertedMinutes} min
                </div>
                <div className="mt-1 text-xs font-mono tabular-nums text-blue-100">
                  Time format: {formatMinutesAsHMM(roundedTotalMinutes)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Static 1 to 60 minutes conversion table */}
        <div className="ph-box overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0D1320]">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Minutes to Decimal Hours Conversion Chart (1–60 Minutes)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
            {MINUTE_CHART_COLUMNS.map((col, colIdx) => (
              <div key={colIdx} className="overflow-x-auto max-h-[540px] overflow-y-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1320] text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <th className="py-3 px-4 whitespace-nowrap">Minutes</th>
                      <th className="py-3 px-4 text-right whitespace-nowrap">Decimal Hours</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                    {col.map((min) => (
                      <tr
                        key={min}
                        className="odd:bg-white even:bg-slate-50/70 dark:odd:bg-[#111827] dark:even:bg-slate-800/30 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 transition-colors duration-150"
                      >
                        <td className="py-2 px-4 font-mono tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {min} min
                        </td>
                        <td className="py-2 px-4 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                          {(min / 60).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
