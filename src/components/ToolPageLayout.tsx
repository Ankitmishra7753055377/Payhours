import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TOOLS } from '../config/pages';
import { Link } from '../router';
import { getAccentCardClass, getToolAccent, ToolIcon } from './ToolIcon';

export interface FaqItem {
  question: string;
  answer: string;
}

interface ToolPageLayoutProps {
  currentPath: string;
  h1: string;
  intro: string;
  children: React.ReactNode;
  howToUse: string[];
  formulaContent: React.ReactNode;
  exampleContent: React.ReactNode;
  faqs: [FaqItem, FaqItem, FaqItem, FaqItem];
  bottomSection?: React.ReactNode;
}

export function ToolPageLayout({
  currentPath,
  h1,
  intro,
  children,
  howToUse,
  formulaContent,
  exampleContent,
  faqs,
  bottomSection,
}: ToolPageLayoutProps) {
  const otherTools = TOOLS.filter((tool) => tool.path !== currentPath);
  const currentAccent = getToolAccent(currentPath);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 print:max-w-none print:p-0">
      <header className={`ph-box ${getAccentCardClass(currentAccent)} p-6 sm:p-8 mb-8 print:hidden`}>
        <div className="flex items-start gap-4 sm:gap-5">
          <ToolIcon path={currentPath} size="lg" />
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {h1}
            </h1>
            <p className="mt-2.5 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed max-w-[68ch]">
              {intro}
            </p>
          </div>
        </div>
      </header>

      <section aria-label={`${h1} calculator`} className="mb-10 print:mb-0">
        {children}
      </section>

      <div className="space-y-6 print:hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="ph-box ph-accent-blue p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">How to use</h2>
            <ol className="mt-4 space-y-3 list-decimal list-inside text-slate-700 dark:text-zinc-300 leading-relaxed text-[15px] sm:text-base max-w-[65ch]">
              {howToUse.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="ph-box ph-accent-teal p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Formula</h2>
            <div className="mt-4 text-slate-700 dark:text-zinc-300 leading-relaxed space-y-3 text-[15px] sm:text-base max-w-[65ch]">
              {formulaContent}
            </div>
          </section>
        </div>

        <section className="ph-box ph-accent-amber p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Worked Example</h2>
          <div className="mt-4 ph-subbox p-5 text-slate-700 dark:text-zinc-300 leading-relaxed space-y-2 text-[15px] sm:text-base max-w-[70ch]">
            {exampleContent}
          </div>
        </section>

        <section className="ph-box ph-accent-blue p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <dl className="mt-5 divide-y divide-slate-200 dark:divide-white/[0.08] max-w-[72ch]">
            {faqs.map((item, index) => (
              <div key={index} className="py-5 first:pt-0 last:pb-0">
                <dt className="text-base font-semibold text-slate-900 dark:text-white">
                  {item.question}
                </dt>
                <dd className="mt-2 text-[15px] sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {bottomSection && (
          <section className="ph-box ph-accent-teal p-6 sm:p-8">{bottomSection}</section>
        )}

        <section className="pt-4">
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white mb-6">
            Other Calculators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherTools.map((tool) => {
              const accent = getToolAccent(tool.path);
              return (
                <Link
                  key={tool.path}
                  to={tool.path}
                  className={`ph-box ph-box-interactive ${getAccentCardClass(accent)} group block p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3080FF]`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <ToolIcon path={tool.path} size="md" />
                    <ArrowUpRight
                      className="w-5 h-5 text-slate-400 dark:text-zinc-500 group-hover:text-[#3080FF] dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#3080FF] dark:group-hover:text-[#66A3FF] transition-colors duration-250">
                    {tool.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tool.oneLine}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
