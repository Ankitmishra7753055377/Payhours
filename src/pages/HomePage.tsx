import { ArrowUpRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { getAccentCardClass, getToolAccent, ToolIcon } from '../components/ToolIcon';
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <section className="max-w-4xl">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
          Free{' '}
          <span className="bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
            Work Hours &amp; Pay
          </span>{' '}
          Calculators
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed max-w-[66ch]">
          Fast, accurate calculators built for US workers to track time cards, figure overtime,
          convert salary to hourly pay, estimate take-home paychecks, convert minutes to decimal
          hours, and calculate mileage reimbursement.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-[#F99C00]/12 text-[#B45309] dark:text-[#F99C00] border border-[#F99C00]/35 dark:shadow-[0_0_16px_-4px_rgba(249,156,0,0.35)]">
            100% Free
          </span>
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-[#00D4A1]/12 text-[#047857] dark:text-[#00D4A1] border border-[#00D4A1]/35 dark:shadow-[0_0_16px_-4px_rgba(0,212,161,0.32)]">
            No Sign-Up
          </span>
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-[#00D4A1]/12 text-[#047857] dark:text-[#00D4A1] border border-[#00D4A1]/35 dark:shadow-[0_0_16px_-4px_rgba(0,212,161,0.32)]">
            Private — nothing leaves your browser
          </span>
        </div>
      </section>

      <section aria-label="Calculators">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOOLS.map((tool) => {
            const accent = getToolAccent(tool.path);
            const arrowHoverClass =
              accent === 'teal'
                ? 'group-hover:text-[#00D4A1]'
                : accent === 'amber'
                ? 'group-hover:text-[#F99C00]'
                : 'group-hover:text-[#3080FF]';
            const titleHoverClass =
              accent === 'teal'
                ? 'group-hover:text-[#00A37E] dark:group-hover:text-[#00D4A1]'
                : accent === 'amber'
                ? 'group-hover:text-[#D97706] dark:group-hover:text-[#F99C00]'
                : 'group-hover:text-[#3080FF] dark:group-hover:text-[#66A3FF]';

            return (
              <Link
                key={tool.path}
                to={tool.path}
                className={`ph-box ph-box-interactive ${getAccentCardClass(accent)} group block p-6 sm:p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3080FF]`}
              >
                <div className="flex items-start justify-between gap-3">
                  <ToolIcon path={tool.path} size="lg" />
                  <span
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] text-slate-400 dark:text-zinc-400 ${arrowHoverClass} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250 shrink-0`}
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <h2
                  className={`mt-5 text-xl font-bold text-slate-900 dark:text-white ${titleHoverClass} transition-colors duration-250`}
                >
                  {tool.name}
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tool.oneLine}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="pt-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Why PayHours</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="ph-box ph-accent-amber p-6 sm:p-7">
            <div className="w-11 h-11 rounded-xl inline-flex items-center justify-center bg-gradient-to-br from-[#F99C00] to-[#D97706] text-[#1A1002] border-t border-white/40 shadow-[0_10px_24px_-4px_rgba(249,156,0,0.5)]">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">Always free</h3>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-400 leading-relaxed">
              Every work hours and pay calculator is free to use whenever you need it, with no
              paywalls or limits.
            </p>
          </div>

          <div className="ph-box ph-accent-blue p-6 sm:p-7">
            <div className="w-11 h-11 rounded-xl inline-flex items-center justify-center bg-gradient-to-br from-[#3080FF] to-[#1A5CD8] text-white border-t border-white/35 shadow-[0_10px_24px_-4px_rgba(48,128,255,0.55)]">
              <Zap className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">No sign-up</h3>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-400 leading-relaxed">
              Open any calculator and start typing immediately without creating an account or
              entering an email address.
            </p>
          </div>

          <div className="ph-box ph-accent-teal p-6 sm:p-7">
            <div className="w-11 h-11 rounded-xl inline-flex items-center justify-center bg-gradient-to-br from-[#00D4A1] to-[#009978] text-[#041A15] border-t border-white/40 shadow-[0_10px_24px_-4px_rgba(0,212,161,0.52)]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
              Private — calculations never leave your browser
            </h3>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-400 leading-relaxed">
              All math runs locally on your device in JavaScript. Your wages, hours, and mileage
              numbers are never stored or transmitted.
            </p>
          </div>
        </div>
      </section>

      <section className="ph-box ph-accent-blue p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <dl className="mt-6 divide-y divide-slate-200 dark:divide-white/[0.08] max-w-[72ch]">
          {HOME_FAQS.map((faq, index) => (
            <div key={index} className="py-5 first:pt-0 last:pb-0">
              <dt className="text-base font-semibold text-slate-900 dark:text-white">
                {faq.question}
              </dt>
              <dd className="mt-2 text-[15px] sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
