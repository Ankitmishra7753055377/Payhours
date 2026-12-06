import { useState } from 'react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { TOOLS } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatMoney, parseNonNegative } from '../utils/format';

const toolMeta = TOOLS[2];

const SALARY_TABLE_ROWS = Array.from({ length: 25 }, (_, index) => {
  const annual = 30000 + index * 5000;
  return {
    annual,
    hourly: annual / 2080,
  };
});

const SALARY_TABLE_LEFT = SALARY_TABLE_ROWS.slice(0, 13);
const SALARY_TABLE_RIGHT = SALARY_TABLE_ROWS.slice(13);

const wholeDollarFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function SalaryToHourlyPage() {
  usePageMeta({
    title: toolMeta.titleTag,
    description: toolMeta.metaDescription,
    path: toolMeta.path,
  });

  // Block A: Salary -> Hourly
  const [annualSalaryInput, setAnnualSalaryInput] = useState('');
  const [salaryHoursPerWeekInput, setSalaryHoursPerWeekInput] = useState('40');
  const [salaryWeeksPerYearInput, setSalaryWeeksPerYearInput] = useState('52');

  const annualSalary = parseNonNegative(annualSalaryInput);
  const salaryHoursPerWeek = parseNonNegative(salaryHoursPerWeekInput);
  const salaryWeeksPerYear = parseNonNegative(salaryWeeksPerYearInput);

  const totalSalaryHours = salaryHoursPerWeek * salaryWeeksPerYear;
  const computedHourlyRate = totalSalaryHours > 0 ? annualSalary / totalSalaryHours : 0;
  const salaryWeeklyPay = salaryWeeksPerYear > 0 ? annualSalary / salaryWeeksPerYear : 0;
  const salaryBiweeklyPay = salaryWeeklyPay * 2;
  const salaryMonthlyPay = annualSalary / 12;

  // Block B: Hourly -> Salary
  const [hourlyRateInput, setHourlyRateInput] = useState('');
  const [hourlyHoursPerWeekInput, setHourlyHoursPerWeekInput] = useState('40');
  const [hourlyWeeksPerYearInput, setHourlyWeeksPerYearInput] = useState('52');

  const hourlyRate = parseNonNegative(hourlyRateInput);
  const hourlyHoursPerWeek = parseNonNegative(hourlyHoursPerWeekInput);
  const hourlyWeeksPerYear = parseNonNegative(hourlyWeeksPerYearInput);

  const hourlyWeeklyPay = hourlyRate * hourlyHoursPerWeek;
  const hourlyBiweeklyPay = hourlyWeeklyPay * 2;
  const hourlyAnnualPay = hourlyWeeklyPay * hourlyWeeksPerYear;
  const hourlyMonthlyPay = hourlyAnnualPay / 12;

  return (
    <ToolPageLayout
      currentPath={toolMeta.path}
      h1="Salary to Hourly Converter"
      intro="Convert an annual salary into hourly, weekly, biweekly, and monthly pay, or convert an hourly wage into yearly salary."
      howToUse={[
        'Use the Salary to Hourly block to enter your annual salary, weekly hours (default 40), and weeks worked per year (default 52).',
        'Review your equivalent hourly rate along with weekly, biweekly, and monthly gross pay.',
        'Use the Hourly to Salary block to enter an hourly rate, weekly hours, and weeks per year.',
        'Check your estimated weekly, biweekly, monthly, and annual gross salary instantly.',
      ]}
      formulaContent={
        <>
          <p className="font-semibold text-slate-900 dark:text-white">Salary to Hourly</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Hourly rate = Annual salary ÷ (Hours per week × Weeks per year)</li>
            <li>Weekly pay = Annual salary ÷ Weeks per year</li>
            <li>Biweekly pay = Weekly pay × 2</li>
            <li>Monthly pay = Annual salary ÷ 12</li>
          </ul>
          <p className="font-semibold text-slate-900 dark:text-white pt-2">Hourly to Salary</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Weekly pay = Hourly rate × Hours per week</li>
            <li>Biweekly pay = Weekly pay × 2</li>
            <li>Annual pay = Hourly rate × Hours per week × Weeks per year</li>
            <li>Monthly pay = Annual pay ÷ 12</li>
          </ul>
        </>
      }
      exampleContent={
        <>
          <p>
            An annual salary of <strong>$52,000</strong> at <strong>40 hours/week</strong> and{' '}
            <strong>52 weeks/year</strong> (2,080 hours total):
          </p>
          <p>
            Hourly rate = $52,000 ÷ (40 × 52) = $52,000 ÷ 2,080 = <strong>$25.00/hour</strong>.
          </p>
          <p>
            Weekly pay = <strong>$1,000.00</strong>, Biweekly pay = <strong>$2,000.00</strong>,
            and Monthly pay = <strong>$4,333.33</strong>.
          </p>
        </>
      }
      faqs={[
        {
          question: 'How many work hours are in a standard US work year?',
          answer:
            'A standard full-time US schedule of 40 hours per week for 52 weeks equals 2,080 work hours per year.',
        },
        {
          question: 'How should I adjust for unpaid time off?',
          answer:
            'Reduce the Weeks per year field to match the number of paid weeks you work. For example, if you take 2 weeks of unpaid vacation, enter 50 weeks per year.',
        },
        {
          question: 'Why is biweekly pay different from half of monthly pay?',
          answer:
            'Biweekly pay equals 2 weeks of wages (26 paychecks per year), while monthly pay divides annual pay by 12. Half of a monthly paycheck corresponds to a semi-monthly schedule (24 paychecks per year).',
        },
        {
          question: 'Are these figures before or after taxes?',
          answer:
            'All results in this converter represent gross pay before taxes, health insurance, or retirement deductions.',
        },
      ]}
      bottomSection={
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Salary to Hourly Conversion Table ($30,000 – $150,000)
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Hourly rates calculated using a standard 2,080-hour work year (40 hours/week × 52
            weeks/year).
          </p>
          <div className="mt-5 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
              {[SALARY_TABLE_LEFT, SALARY_TABLE_RIGHT].map((columnRows, colIdx) => (
                <div key={colIdx} className="overflow-x-auto max-h-[520px] overflow-y-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1320] text-xs font-semibold text-slate-600 dark:text-slate-300">
                        <th className="py-3 px-4 whitespace-nowrap">Annual Salary</th>
                        <th className="py-3 px-4 text-right whitespace-nowrap">
                          Hourly Rate (2,080 hrs)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                      {columnRows.map((row) => (
                        <tr
                          key={row.annual}
                          className="odd:bg-white even:bg-slate-50/70 dark:odd:bg-[#111827] dark:even:bg-slate-800/30 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 transition-colors duration-150"
                        >
                          <td className="py-2.5 px-4 font-mono tabular-nums text-slate-800 dark:text-slate-200 whitespace-nowrap">
                            {wholeDollarFormatter.format(row.annual)}
                          </td>
                          <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                            {formatMoney(row.hourly)}/hr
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
      }
    >
      <div className="space-y-6">
        {/* Block A: Salary -> Hourly */}
        <div className="ph-box overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0D1320]">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Salary → Hourly
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
            {/* Inputs */}
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-5">
              <div>
                <label
                  htmlFor="s2h-annual"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                >
                  Annual salary ($)
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 dark:text-slate-400 text-sm font-medium">
                    $
                  </span>
                  <input
                    id="s2h-annual"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={annualSalaryInput}
                    onChange={(e) => setAnnualSalaryInput(e.target.value)}
                    className="ph-input pl-8 pr-3 font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="s2h-hours"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                  >
                    Hours per week
                  </label>
                  <input
                    id="s2h-hours"
                    type="text"
                    inputMode="decimal"
                    placeholder="40"
                    value={salaryHoursPerWeekInput}
                    onChange={(e) => setSalaryHoursPerWeekInput(e.target.value)}
                    className="ph-input px-3 font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="s2h-weeks"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                  >
                    Weeks per year
                  </label>
                  <input
                    id="s2h-weeks"
                    type="text"
                    inputMode="decimal"
                    placeholder="52"
                    value={salaryWeeksPerYearInput}
                    onChange={(e) => setSalaryWeeksPerYearInput(e.target.value)}
                    className="ph-input px-3 font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-6 p-6 sm:p-8 bg-slate-50/70 dark:bg-[#0D1320]/70 space-y-4">
              <div className="p-5 rounded-xl bg-[#1D4ED8] dark:bg-blue-600 text-white">
                <div className="text-xs font-medium text-blue-100">Hourly rate</div>
                <div className="mt-1 text-3xl font-bold font-mono tabular-nums tracking-tight">
                  {formatMoney(computedHourlyRate)}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="ph-subbox p-3.5">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Weekly pay
                  </div>
                  <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {formatMoney(salaryWeeklyPay)}
                  </div>
                </div>

                <div className="ph-subbox p-3.5">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Biweekly pay
                  </div>
                  <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {formatMoney(salaryBiweeklyPay)}
                  </div>
                </div>

                <div className="ph-subbox p-3.5">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Monthly pay
                  </div>
                  <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {formatMoney(salaryMonthlyPay)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Block B: Hourly -> Salary */}
        <div className="ph-box overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0D1320]">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Hourly → Salary
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
            {/* Inputs */}
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-5">
              <div>
                <label
                  htmlFor="h2s-hourly"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                >
                  Hourly rate ($)
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 dark:text-slate-400 text-sm font-medium">
                    $
                  </span>
                  <input
                    id="h2s-hourly"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={hourlyRateInput}
                    onChange={(e) => setHourlyRateInput(e.target.value)}
                    className="ph-input pl-8 pr-3 font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="h2s-hours"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                  >
                    Hours per week
                  </label>
                  <input
                    id="h2s-hours"
                    type="text"
                    inputMode="decimal"
                    placeholder="40"
                    value={hourlyHoursPerWeekInput}
                    onChange={(e) => setHourlyHoursPerWeekInput(e.target.value)}
                    className="ph-input px-3 font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="h2s-weeks"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                  >
                    Weeks per year
                  </label>
                  <input
                    id="h2s-weeks"
                    type="text"
                    inputMode="decimal"
                    placeholder="52"
                    value={hourlyWeeksPerYearInput}
                    onChange={(e) => setHourlyWeeksPerYearInput(e.target.value)}
                    className="ph-input px-3 font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-6 p-6 sm:p-8 bg-slate-50/70 dark:bg-[#0D1320]/70 space-y-4">
              <div className="p-5 rounded-xl bg-[#1D4ED8] dark:bg-blue-600 text-white">
                <div className="text-xs font-medium text-blue-100">Annual pay</div>
                <div className="mt-1 text-3xl font-bold font-mono tabular-nums tracking-tight">
                  {formatMoney(hourlyAnnualPay)}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="ph-subbox p-3.5">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Weekly pay
                  </div>
                  <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {formatMoney(hourlyWeeklyPay)}
                  </div>
                </div>

                <div className="ph-subbox p-3.5">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Biweekly pay
                  </div>
                  <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {formatMoney(hourlyBiweeklyPay)}
                  </div>
                </div>

                <div className="ph-subbox p-3.5">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Monthly pay
                  </div>
                  <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {formatMoney(hourlyMonthlyPay)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
