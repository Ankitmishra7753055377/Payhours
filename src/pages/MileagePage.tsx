import { useState } from 'react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { TOOLS } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatDecimal, formatMoney, parseNonNegative } from '../utils/format';

type MileageRatePeriod =
  | 'business_jul_dec_2026'
  | 'business_jan_jun_2026'
  | 'medical_jan_jun_2026'
  | 'medical_jul_dec_2026'
  | 'charity_2026';

const IRS_2026_RATES: { id: MileageRatePeriod; label: string; rate: string }[] = [
  {
    id: 'business_jul_dec_2026',
    label: 'Business — Jul–Dec 2026 ($0.76/mile)',
    rate: '0.76',
  },
  {
    id: 'business_jan_jun_2026',
    label: 'Business — Jan–Jun 2026 ($0.725/mile)',
    rate: '0.725',
  },
  {
    id: 'medical_jan_jun_2026',
    label: 'Medical — Jan–Jun 2026 ($0.205/mile)',
    rate: '0.205',
  },
  {
    id: 'medical_jul_dec_2026',
    label: 'Medical — Jul–Dec 2026 ($0.235/mile)',
    rate: '0.235',
  },
  {
    id: 'charity_2026',
    label: 'Charity — 2026 ($0.14/mile)',
    rate: '0.14',
  },
];

const toolMeta = TOOLS[5];

export function MileagePage() {
  usePageMeta({
    title: toolMeta.titleTag,
    description: toolMeta.metaDescription,
    path: toolMeta.path,
  });

  const [milesInput, setMilesInput] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState<MileageRatePeriod>('business_jul_dec_2026');
  const [rateInput, setRateInput] = useState('0.76');
  const [tripsInput, setTripsInput] = useState('1');

  const handlePeriodChange = (periodId: MileageRatePeriod) => {
    setSelectedPeriod(periodId);
    const matched = IRS_2026_RATES.find((item) => item.id === periodId);
    if (matched) {
      setRateInput(matched.rate);
    }
  };

  const miles = parseNonNegative(milesInput);
  const rate = parseNonNegative(rateInput);
  const trips = parseNonNegative(tripsInput);

  const totalMiles = miles * trips;
  const totalAmount = miles * rate * trips;

  return (
    <ToolPageLayout
      currentPath={toolMeta.path}
      h1="Mileage Calculator"
      intro="Enter your miles driven, number of trips, and select from the IRS standard mileage rates 2026 to estimate your reimbursement or tax deduction."
      howToUse={[
        'Enter the miles driven per trip.',
        'Select your category and period from the IRS standard mileage rates 2026 selector (default: Business Jul–Dec 2026 at $0.76/mile), or edit the rate per mile manually.',
        'Enter the number of trips (default 1).',
        'Read your total miles and reimbursement or deduction amount instantly.',
      ]}
      formulaContent={
        <>
          <p>
            <strong>Total amount</strong> = Miles driven × Rate per mile × Number of trips
          </p>
          <p>
            <strong>IRS standard mileage rates 2026:</strong> Business Jan–Jun 2026 = $0.725/mile,
            Business Jul–Dec 2026 = $0.76/mile; Medical Jan–Jun 2026 = $0.205/mile, Medical Jul–Dec
            2026 = $0.235/mile; Charity = $0.14/mile.
          </p>
        </>
      }
      exampleContent={
        <>
          <p>
            Suppose you drive <strong>45 miles</strong> per trip for <strong>4 trips</strong> using
            the IRS standard mileage rates 2026 for Business (Jul–Dec 2026) at{' '}
            <strong>$0.76/mile</strong>:
          </p>
          <p>
            Total miles = 45 × 4 = <strong>180.00 miles</strong>.
          </p>
          <p>
            Total amount = 45 × $0.76 × 4 = <strong>$136.80</strong>.
          </p>
        </>
      }
      faqs={[
        {
          question: 'What are the IRS standard mileage rates 2026?',
          answer:
            'For 2026, Business mileage is $0.725/mile (Jan–Jun 2026) and $0.76/mile (Jul–Dec 2026); Medical mileage is $0.205/mile (Jan–Jun 2026) and $0.235/mile (Jul–Dec 2026); Charity mileage is $0.14/mile.',
        },
        {
          question: 'Can I change the rate per mile if my employer pays a different rate?',
          answer:
            'Yes. After choosing a period preset—or at any time—you can edit the Rate per mile ($) field to match your company reimbursement rate or verify current rates at irs.gov.',
        },
        {
          question: 'Does daily commuting from home to a regular workplace count as business mileage?',
          answer:
            'Under IRS rules, regular commuting between your home and primary workplace is generally not deductible business mileage. Travel between job sites or to client meetings typically qualifies.',
        },
        {
          question: 'What records should I keep for mileage reimbursement or deductions?',
          answer:
            'Keep a log showing the date, starting and ending locations, business purpose, and total miles driven for each trip. Check irs.gov or consult a tax professional for official requirements.',
        },
      ]}
    >
      <div className="ph-box overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
          {/* Left: Inputs */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="mc-miles"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                >
                  Miles driven
                </label>
                <input
                  id="mc-miles"
                  type="text"
                  inputMode="decimal"
                  placeholder="0"
                  value={milesInput}
                  onChange={(e) => setMilesInput(e.target.value)}
                  className="ph-input px-3 font-mono tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="mc-trips"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                >
                  Number of trips
                </label>
                <input
                  id="mc-trips"
                  type="text"
                  inputMode="decimal"
                  placeholder="1"
                  value={tripsInput}
                  onChange={(e) => setTripsInput(e.target.value)}
                  className="ph-input px-3 font-mono tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="mc-period"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                >
                  IRS standard mileage rates 2026 (period &amp; category)
                </label>
                <select
                  id="mc-period"
                  value={selectedPeriod}
                  onChange={(e) => handlePeriodChange(e.target.value as MileageRatePeriod)}
                  className="ph-input px-3"
                >
                  {IRS_2026_RATES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="mc-rate"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                >
                  Rate per mile ($) — editable
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 dark:text-slate-400 text-sm font-medium">
                    $
                  </span>
                  <input
                    id="mc-rate"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.76"
                    value={rateInput}
                    onChange={(e) => setRateInput(e.target.value)}
                    className="ph-input pl-8 pr-3 font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Emphasized Results */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-slate-50/70 dark:bg-[#0D1320]/70 flex flex-col justify-center space-y-4">
            <div className="p-5 rounded-xl bg-[#1D4ED8] dark:bg-blue-600 text-white">
              <div className="text-xs font-medium text-blue-100">Total amount</div>
              <div className="mt-1 text-3xl font-bold font-mono tabular-nums tracking-tight">
                {formatMoney(totalAmount)}
              </div>
            </div>

            <div className="ph-subbox p-4">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Total miles
              </div>
              <div className="mt-1 text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                {formatDecimal(totalMiles, 2)} mi
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
