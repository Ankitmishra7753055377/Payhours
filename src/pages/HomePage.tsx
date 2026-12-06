import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { ToolIcon } from '../components/ToolIcon';
import { STATIC_PAGES, TOOLS } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link } from '../router';

const HOME_FAQS = [
  {
    question: 'Are all PayHours calculators completely free to use?',
    answer:
      'Yes. Every calculator on PayHours is 100% free with no account, subscription, or usage limit.',
  },
  {
    question: 'Is my pay or time card data saved or sent to a server?',
    answer:
      'No. All calculations run locally in your web browser using JavaScript. Nothing you type is uploaded, stored, or shared.',
  },
  {
    question: 'Do the calculators use US pay standards and currency?',
    answer:
      'Yes. All tools use US dollars ($), 12-hour AM/PM time formatting, US number formatting, and standard US payroll conventions such as the 40-hour FLSA overtime threshold and the IRS mileage rate.',
  },
  {
    question: 'Can I rely on these calculators for official tax filing or payroll?',
    answer:
      'These calculators provide fast estimates for planning and double-checking your hours and pay. Always confirm official paycheck deductions, overtime rules, and tax filings with your employer or a qualified professional.',
  },
];

export function HomePage() {
  usePageMeta({
    title: STATIC_PAGES.home.titleTag,
    description: STATIC_PAGES.home.metaDescription,
    path: STATIC_PAGES.home.path,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-12">
      <section className="max-w-3xl">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
          Free Work Hours &amp; Pay Calculators
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
          Fast, accurate calculators built for US workers to track time cards, figure overtime,
          convert salary to hourly pay, estimate take-home paychecks, convert minutes to decimal
          hours, and calculate mileage reimbursement.
        </p>
      </section>

      <section aria-label="Calculators">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOOLS.map((tool) => (
            <Link
              key={tool.path}
              to={tool.path}
              className="ph-box ph-box-interactive group block p-6 sm:p-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <ToolIcon path={tool.path} size="lg" />
              <h2 className="mt-5 text-lg sm:text-xl font-semibold text-slate-900 dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-colors duration-150">
                {tool.name}
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {tool.oneLine}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="pt-4">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">Why PayHours</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="ph-box p-6 sm:p-7">
            <div className="w-10 h-10 rounded-lg inline-flex items-center justify-center bg-emerald-50 text-[#059669] border border-emerald-200/70 dark:bg-emerald-500/12 dark:text-emerald-400 dark:border-emerald-400/20">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              Always free
            </h3>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Every work hours and pay calculator is free to use whenever you need it, with no
              paywalls or limits.
            </p>
          </div>

          <div className="ph-box p-6 sm:p-7">
            <div className="w-10 h-10 rounded-lg inline-flex items-center justify-center bg-[#EFF6FF] text-[#1D4ED8] border border-blue-200/70 dark:bg-blue-500/12 dark:text-blue-400 dark:border-blue-400/20">
              <Zap className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              No sign-up
            </h3>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Open any calculator and start typing immediately without creating an account or
              entering an email address.
            </p>
          </div>

          <div className="ph-box p-6 sm:p-7">
            <div className="w-10 h-10 rounded-lg inline-flex items-center justify-center bg-emerald-50 text-[#059669] border border-emerald-200/70 dark:bg-emerald-500/12 dark:text-emerald-400 dark:border-emerald-400/20">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              Private — calculations never leave your browser
            </h3>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
              All math runs locally on your device in JavaScript. Your wages, hours, and mileage
              numbers are never stored or transmitted.
            </p>
          </div>
        </div>
      </section>

      <section className="ph-box p-6 sm:p-8">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <dl className="mt-6 divide-y divide-slate-200 dark:divide-slate-800 max-w-[72ch]">
          {HOME_FAQS.map((faq, index) => (
            <div key={index} className="py-5 first:pt-0 last:pb-0">
              <dt className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {faq.question}
              </dt>
              <dd className="mt-2 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
