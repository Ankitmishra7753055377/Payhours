import { useState } from 'react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { TOOLS } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatDecimal, formatMoney, parseNonNegative } from '../utils/format';

type OvertimePreset = 'federal' | 'california' | 'custom';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const toolMeta = TOOLS[1];

export function OvertimePayPage() {
  usePageMeta({
    title: toolMeta.titleTag,
    description: toolMeta.metaDescription,
    path: toolMeta.path,
  });

  const [preset, setPreset] = useState<OvertimePreset>('federal');
  const [hourlyRateInput, setHourlyRateInput] = useState('');
  const [regularHoursInput, setRegularHoursInput] = useState('');
  const [overtimeHoursInput, setOvertimeHoursInput] = useState('');
  const [doubleTimeHoursInput, setDoubleTimeHoursInput] = useState('');
  const [multiplierInput, setMultiplierInput] = useState<'1.5' | '2'>('1.5');
  const [dailyHoursInputs, setDailyHoursInputs] = useState<string[]>(() =>
    Array.from({ length: 7 }, () => '')
  );

  const hourlyRate = parseNonNegative(hourlyRateInput);
  const manualDoubleTimeHours = parseNonNegative(doubleTimeHoursInput);

  let regularHours = 0;
  let overtimeHours = 0;
  let doubleTimeHours = 0;
  let otMultiplier = 1.5;

  if (preset === 'california') {
    otMultiplier = 1.5;
    let sumDailyRegular = 0;
    let sumDailyOT = 0;
    let sumDailyDT = 0;

    dailyHoursInputs.forEach((val) => {
      const h = parseNonNegative(val);
      const dayReg = Math.min(h, 8);
      const dayOT = Math.max(0, Math.min(h, 12) - 8);
      const dayDT = Math.max(0, h - 12);
      sumDailyRegular += dayReg;
      sumDailyOT += dayOT;
      sumDailyDT += dayDT;
    });

    regularHours = Math.min(sumDailyRegular, 40);
    const weeklyOTFromRegular = Math.max(0, sumDailyRegular - 40);
    overtimeHours = sumDailyOT + weeklyOTFromRegular;
    doubleTimeHours = sumDailyDT + manualDoubleTimeHours;
  } else if (preset === 'federal') {
    otMultiplier = 1.5;
    regularHours = parseNonNegative(regularHoursInput);
    overtimeHours = parseNonNegative(overtimeHoursInput);
    doubleTimeHours = manualDoubleTimeHours;
  } else {
    otMultiplier = multiplierInput === '2' ? 2 : 1.5;
    regularHours = parseNonNegative(regularHoursInput);
    overtimeHours = parseNonNegative(overtimeHoursInput);
    doubleTimeHours = manualDoubleTimeHours;
  }

  const overtimeRate = hourlyRate * otMultiplier;
  const doubleTimeRate = hourlyRate * 2;
  const regularPay = regularHours * hourlyRate;
  const overtimePay = overtimeHours * overtimeRate;
  const doubleTimePay = doubleTimeHours * doubleTimeRate;
  const totalGrossPay = regularPay + overtimePay + doubleTimePay;

  const updateDailyHour = (idx: number, value: string) => {
    setDailyHoursInputs((prev) => prev.map((item, i) => (i === idx ? value : item)));
  };

  return (
    <ToolPageLayout
      currentPath={toolMeta.path}
      h1="Overtime Pay Calculator"
      intro="Enter your hourly rate, regular hours, overtime hours, and double-time hours using Federal, California daily overtime, or Custom rules."
      howToUse={[
        'Choose an overtime preset: Federal (1.5× over 40 hrs/week), California (1.5× over 8 hrs/day or 40 hrs/week, 2× over 12 hrs/day), or Custom.',
        'Enter your regular hourly wage in US dollars.',
        'In Federal or Custom mode, enter your regular hours, overtime hours, and any double-time (2×) hours. In California mode, enter your hours worked each day (Mon–Sun) and any additional double-time hours.',
        'Review your overtime rate, double-time rate, regular pay, overtime pay, double-time pay, and total gross pay immediately.',
      ]}
      formulaContent={
        <>
          <p>
            Under the federal Fair Labor Standards Act (FLSA), non-exempt US workers are usually
            paid overtime at <strong>1.5× their regular hourly rate</strong> (time and a half) for
            hours worked over 40 in a single workweek. Under California daily overtime rules, hours
            over 8 up to 12 in a day and regular hours over 40 in a week are paid at 1.5×, while
            hours over 12 in a day are paid at 2× double time.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Overtime rate = Hourly rate × Overtime multiplier</li>
            <li>Double-time rate = Hourly rate × 2</li>
            <li>Regular pay = Regular hours × Hourly rate</li>
            <li>Overtime pay = Overtime hours × Overtime rate</li>
            <li>Double-time pay = Double-time hours × Double-time rate</li>
            <li>Total gross pay = Regular pay + Overtime pay + Double-time pay</li>
          </ul>
        </>
      }
      exampleContent={
        <>
          <p>
            Suppose you earn <strong>$20.00/hr</strong> and work <strong>40 regular hours</strong>{' '}
            plus <strong>6 overtime hours</strong> at <strong>1.5×</strong> (time and a half).
          </p>
          <p>
            Overtime rate = $20.00 × 1.5 = <strong>$30.00/hr</strong>.
          </p>
          <p>
            Regular pay = 40 × $20.00 = <strong>$800.00</strong>. Overtime pay = 6 × $30.00 ={' '}
            <strong>$180.00</strong>.
          </p>
          <p>
            Total gross pay = $800.00 + $180.00 = <strong>$980.00</strong>.
          </p>
        </>
      }
      faqs={[
        {
          question: 'When does federal FLSA overtime apply?',
          answer:
            'Under the FLSA, eligible non-exempt employees must receive at least 1.5× their regular pay rate for any hours worked beyond 40 in a workweek.',
        },
        {
          question: 'How does the California overtime preset calculate daily and weekly overtime?',
          answer:
            'Each day counts up to 8 hours as regular time, hours over 8 up to 12 at 1.5× overtime, and hours over 12 at 2× double time. If your weekly regular hours exceed 40, the excess hours above 40 are automatically shifted to 1.5× overtime.',
        },
        {
          question: 'Are overtime earnings taxed at a higher rate?',
          answer:
            'Overtime pay is taxed as ordinary income under the same federal and state tax brackets as regular wages, though payroll withholding on a larger paycheck can temporarily appear higher.',
        },
        {
          question: 'When should I use the Double-time (2×) hours field?',
          answer:
            'Use the Double-time (2×) field for any hours paid at twice your regular rate, such as California shifts over 12 hours, 7th consecutive workdays, or company holiday double-time policies.',
        },
      ]}
    >
      <div className="ph-box overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
          {/* Left: Inputs */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="ot-preset"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                >
                  Overtime rule preset
                </label>
                <select
                  id="ot-preset"
                  value={preset}
                  onChange={(e) => setPreset(e.target.value as OvertimePreset)}
                  className="ph-input px-3"
                >
                  <option value="federal">Federal (1.5× after 40 hrs/week)</option>
                  <option value="california">
                    California (1.5× &gt;8h/day or &gt;40h/wk, 2× &gt;12h/day)
                  </option>
                  <option value="custom">Custom</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="ot-hourly-rate"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                >
                  Hourly rate ($)
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 dark:text-slate-400 text-sm font-medium">
                    $
                  </span>
                  <input
                    id="ot-hourly-rate"
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={hourlyRateInput}
                    onChange={(e) => setHourlyRateInput(e.target.value)}
                    className="ph-input pl-8 pr-3 font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>

            {preset === 'california' ? (
              <div className="space-y-5">
                <div>
                  <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2.5">
                    Daily hours worked (California daily &amp; weekly overtime)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-7 gap-2.5">
                    {DAYS.map((day, idx) => (
                      <div key={day}>
                        <label
                          htmlFor={`ot-ca-day-${idx}`}
                          className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
                        >
                          {day}
                        </label>
                        <input
                          id={`ot-ca-day-${idx}`}
                          type="text"
                          inputMode="decimal"
                          placeholder="0"
                          value={dailyHoursInputs[idx]}
                          onChange={(e) => updateDailyHour(idx, e.target.value)}
                          className="ph-input px-2 text-center font-mono tabular-nums"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
                    Calculated split: Regular {formatDecimal(regularHours)} hrs · Overtime (1.5×){' '}
                    {formatDecimal(overtimeHours)} hrs · Double-time (2×){' '}
                    {formatDecimal(doubleTimeHours)} hrs
                  </p>
                </div>

                <div className="max-w-xs">
                  <label
                    htmlFor="ot-double-time-hours"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                  >
                    Additional double-time hours (2×)
                  </label>
                  <input
                    id="ot-double-time-hours"
                    type="text"
                    inputMode="decimal"
                    placeholder="0"
                    value={doubleTimeHoursInput}
                    onChange={(e) => setDoubleTimeHoursInput(e.target.value)}
                    className="ph-input px-3 font-mono tabular-nums"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="ot-regular-hours"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                  >
                    Regular hours
                  </label>
                  <input
                    id="ot-regular-hours"
                    type="text"
                    inputMode="decimal"
                    placeholder="0"
                    value={regularHoursInput}
                    onChange={(e) => setRegularHoursInput(e.target.value)}
                    className="ph-input px-3 font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ot-overtime-hours"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                  >
                    Overtime hours ({preset === 'federal' ? '1.5×' : `${otMultiplier}×`})
                  </label>
                  <input
                    id="ot-overtime-hours"
                    type="text"
                    inputMode="decimal"
                    placeholder="0"
                    value={overtimeHoursInput}
                    onChange={(e) => setOvertimeHoursInput(e.target.value)}
                    className="ph-input px-3 font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ot-double-time-hours"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                  >
                    Double-time hours (2×)
                  </label>
                  <input
                    id="ot-double-time-hours"
                    type="text"
                    inputMode="decimal"
                    placeholder="0"
                    value={doubleTimeHoursInput}
                    onChange={(e) => setDoubleTimeHoursInput(e.target.value)}
                    className="ph-input px-3 font-mono tabular-nums"
                  />
                </div>

                {preset === 'custom' && (
                  <div>
                    <label
                      htmlFor="ot-multiplier"
                      className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
                    >
                      Overtime multiplier
                    </label>
                    <select
                      id="ot-multiplier"
                      value={multiplierInput}
                      onChange={(e) => setMultiplierInput(e.target.value as '1.5' | '2')}
                      className="ph-input px-3"
                    >
                      <option value="1.5">1.5× time and a half</option>
                      <option value="2">2× double time</option>
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Emphasized Results */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-slate-50/70 dark:bg-[#0D1320]/70 space-y-4">
            <div className="p-5 rounded-xl bg-[#1D4ED8] dark:bg-blue-600 text-white">
              <div className="text-xs font-medium text-blue-100">Total gross pay</div>
              <div className="mt-1 text-3xl font-bold font-mono tabular-nums tracking-tight">
                {formatMoney(totalGrossPay)}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="ph-subbox p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Overtime rate ({otMultiplier}×)
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {formatMoney(overtimeRate)}
                </div>
              </div>

              <div className="ph-subbox p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Double-time rate (2×)
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {formatMoney(doubleTimeRate)}
                </div>
              </div>

              <div className="ph-subbox p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Regular pay
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {formatMoney(regularPay)}
                </div>
              </div>

              <div className="ph-subbox p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Overtime pay
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {formatMoney(overtimePay)}
                </div>
              </div>

              <div className="ph-subbox p-3.5 sm:col-span-2">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Double-time pay (2×)
                </div>
                <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {formatMoney(doubleTimePay)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
