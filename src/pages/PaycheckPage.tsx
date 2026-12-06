import { useState } from 'react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { TOOLS } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatMoney, parseNonNegative } from '../utils/format';

type PayFrequency = 'weekly' | 'biweekly' | 'semimonthly' | 'monthly';

const FREQUENCY_PERIODS: Record<PayFrequency, { label: string; periodsPerYear: number }> = {
  weekly: { label: 'Weekly (52 paychecks/year)', periodsPerYear: 52 },
  biweekly: { label: 'Biweekly (26 paychecks/year)', periodsPerYear: 26 },
  semimonthly: { label: 'Semi-monthly (24 paychecks/year)', periodsPerYear: 24 },
  monthly: { label: 'Monthly (12 paychecks/year)', periodsPerYear: 12 },
};

const toolMeta = TOOLS[3];

export function PaycheckPage() {
  usePageMeta({
    title: toolMeta.titleTag,
    description: toolMeta.metaDescription,
    path: toolMeta.path,
  });

  const [hourlyRateInput, setHourlyRateInput] = useState('');
  const [hoursPerPeriodInput, setHoursPerPeriodInput] = useState('');
  const [frequency, setFrequency] = useState<PayFrequency>('biweekly');
  const [deductionPctInput, setDeductionPctInput] = useState('20');

  const hourlyRate = parseNonNegative(hourlyRateInput);
  const hoursPerPeriod = parseNonNegative(hoursPerPeriodInput);
  const rawDeductionPct = parseNonNegative(deductionPctInput);
  const deductionPct = Math.min(rawDeductionPct, 100);
  const periodsPerYear = FREQUENCY_PERIODS[frequency].periodsPerYear;

  const grossPay = hourlyRate * hoursPerPeriod;
  const estimatedDeductions = grossPay * (deductionPct / 100);
  const netPay = grossPay - estimatedDeductions;
  const annualGross = grossPay * periodsPerYear;
  const annualNet = netPay * periodsPerYear;

  return (
    <ToolPageLayout
      currentPath={toolMeta.path}
      h1="Paycheck Estimator"
      intro="Estimate your gross pay, tax and benefit deductions, and take-home pay across weekly, biweekly, semi-monthly, or monthly pay schedules."
      howToUse={[
        'Enter your hourly pay rate in US dollars.',
        'Type the number of hours you work in one pay period (for example, 40 for weekly or 80 for biweekly).',
        'Choose your pay frequency: Weekly, Biweekly, Semi-monthly, or Monthly.',
        'Adjust the estimated tax and deductions percentage (default 20%) to see your estimated take-home paycheck and annual totals.',
      ]}
      formulaContent={
        <>
          <ul className="list-disc list-inside space-y-1">
            <li>Gross pay per paycheck = Hourly rate × Hours per pay period</li>
            <li>Estimated deductions = Gross pay × (Estimated tax &amp; deductions % ÷ 100)</li>
            <li>Estimated take-home (net) pay = Gross pay − Estimated deductions</li>
            <li>Estimated annual gross = Gross pay × Pay periods per year</li>
            <li>Estimated annual net = Take-home pay × Pay periods per year</li>
          </ul>
          <p>
            Pay periods per year: Weekly = 52, Biweekly = 26, Semi-monthly = 24, Monthly = 12.
          </p>
        </>
      }
      exampleContent={
        <>
          <p>
            Suppose you earn <strong>$25.00/hr</strong>, work <strong>80 hours</strong> per{' '}
            <strong>Biweekly</strong> pay period (26 paychecks/year), and estimate{' '}
            <strong>20%</strong> in total taxes and deductions:
          </p>
          <p>
            Gross pay per paycheck = $25.00 × 80 = <strong>$2,000.00</strong>.
          </p>
          <p>
            Estimated deductions = $2,000.00 × 20% = <strong>$400.00</strong>. Estimated take-home
            pay = $2,000.00 − $400.00 = <strong>$1,600.00</strong>.
          </p>
          <p>
            Estimated annual gross = $2,000.00 × 26 = <strong>$52,000.00</strong>; Estimated annual
            net = $1,600.00 × 26 = <strong>$41,600.00</strong>.
          </p>
        </>
      }
      faqs={[
        {
          question: 'What deductions are typically taken out of a US paycheck?',
          answer:
            'Common paycheck deductions include federal income tax withholding, Social Security (6.2%), Medicare (1.45%), state and local income taxes where applicable, health insurance premiums, and 401(k) contributions.',
        },
        {
          question: 'How do I pick a good percentage for estimated tax & deductions?',
          answer:
            'Check a recent pay stub and divide your total deductions by your gross pay to find your effective percentage. Many US workers fall between 15% and 30% depending on state taxes and benefits.',
        },
        {
          question: 'What is the difference between biweekly and semi-monthly pay?',
          answer:
            'Biweekly pay runs every two weeks for 26 paychecks per year. Semi-monthly pay runs twice per month (such as the 1st and 15th) for 24 paychecks per year.',
        },
        {
          question: 'Does this estimator account for my exact state tax bracket or W-4?',
          answer:
            'No. It uses the flat percentage you enter to give a quick take-home estimate. Your actual paycheck depends on your W-4 filing status, state and local tax rules, and pre-tax or post-tax benefits.',
        },
      ]}
    >
      <div className="ph-box overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
          {/* Left: Inputs */}
          <div className="lg:col-span-7 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5 content-start">
            <div>
              <label
                htmlFor="pc-hourly-rate"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
              >
                Hourly rate ($)
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 dark:text-slate-400 text-sm font-medium">
                  $
                </span>
                <input
                  id="pc-hourly-rate"
                  type="text"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={hourlyRateInput}
                  onChange={(e) => setHourlyRateInput(e.target.value)}
                  className="ph-input pl-8 pr-3 font-mono tabular-nums"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="pc-hours-period"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
              >
                Hours per pay period
              </label>
              <input
                id="pc-hours-period"
                type="text"
                inputMode="decimal"
                placeholder="0"
                value={hoursPerPeriodInput}
                onChange={(e) => setHoursPerPeriodInput(e.target.value)}
                className="ph-input px-3 font-mono tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="pc-frequency"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
              >
                Pay frequency
              </label>
              <select
                id="pc-frequency"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as PayFrequency)}
                className="ph-input px-3"
              >
                <option value="weekly">Weekly</option>
                <option value="biweekly">Biweekly</option>
                <option value="semimonthly">Semi-monthly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="pc-deductions"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
              >
                Estimated tax &amp; deductions (%)
              </label>
              <div className="relative">
                <input
                  id="pc-deductions"
                  type="text"
                  inputMode="decimal"
                  placeholder="20"
                  value={deductionPctInput}
                  onChange={(e) => setDeductionPctInput(e.target.value)}
                  className="ph-input pl-3 pr-8 font-mono tabular-nums"
                />
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-500 dark:text-slate-400 text-sm font-medium">
                  %
                </span>
              </div>
            </div>
          </div>

          {/* Right: Emphasized Results */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-slate-50/70 dark:bg-[#0D1320]/70 space-y-4">
            <div className="p-5 rounded-xl bg-[#1D4ED8] dark:bg-blue-600 text-white">
              <div className="text-xs font-medium text-blue-100">
                Estimated take-home (net) pay
              </div>
              <div className="mt-1 text-3xl font-bold font-mono tabular-nums tracking-tight">
                {formatMoney(netPay)}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="ph-subbox p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Gross pay per paycheck
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {formatMoney(grossPay)}
                </div>
              </div>

              <div className="ph-subbox p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Estimated deductions
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {formatMoney(estimatedDeductions)}
                </div>
              </div>

              <div className="ph-subbox p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Estimated annual gross ({periodsPerYear} paychecks)
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {formatMoney(annualGross)}
                </div>
              </div>

              <div className="ph-subbox p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Estimated annual net ({periodsPerYear} paychecks)
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {formatMoney(annualNet)}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
              This is an estimate only, not tax advice. Actual deductions vary by state, filing
              status and benefits.
            </p>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
