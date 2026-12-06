import { STATIC_PAGES } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';

export function DisclaimerPage() {
  usePageMeta({
    title: STATIC_PAGES.disclaimer.titleTag,
    description: STATIC_PAGES.disclaimer.metaDescription,
    path: STATIC_PAGES.disclaimer.path,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="ph-box ph-accent-amber p-6 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Disclaimer
        </h1>

        <div className="mt-6 space-y-5 text-base text-slate-700 dark:text-zinc-300 leading-[1.7] max-w-[65ch]">
          <p>
            All calculators on PayHours provide estimates only and do not constitute tax, legal,
            accounting, or financial advice.
          </p>
          <p>
            Actual wages, overtime eligibility, tax withholdings, deductions, and mileage
            reimbursement rates depend on federal, state, and local laws as well as your
            employer&apos;s policies and individual circumstances. Please verify all calculations
            with your employer, payroll department, or a qualified professional before making
            financial or tax decisions.
          </p>
        </div>
      </div>
    </div>
  );
}
