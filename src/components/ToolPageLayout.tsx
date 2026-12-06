import React from 'react';
import { TOOLS } from '../config/pages';
import { Link } from '../router';
import { ToolIcon } from './ToolIcon';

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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 print:max-w-none print:p-0">
      <header className="mb-8 print:hidden">
        <div className="flex items-start gap-4">
          <ToolIcon path={currentPath} size="lg" />
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {h1}
            </h1>
            <p className="mt-2 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[68ch]">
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
          <section className="ph-box p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">How to use</h2>
            <ol className="mt-4 space-y-3 list-decimal list-inside text-slate-700 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base max-w-[65ch]">
              {howToUse.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="ph-box p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Formula</h2>
            <div className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed space-y-3 text-[15px] sm:text-base max-w-[65ch]">
              {formulaContent}
            </div>
          </section>
        </div>

        <section className="ph-box p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Worked Example</h2>
          <div className="mt-4 ph-subbox p-5 text-slate-700 dark:text-slate-300 leading-relaxed space-y-2 text-[15px] sm:text-base max-w-[70ch]">
            {exampleContent}
          </div>
        </section>

        <section className="ph-box p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <dl className="mt-5 divide-y divide-slate-200 dark:divide-slate-800 max-w-[72ch]">
            {faqs.map((item, index) => (
              <div key={index} className="py-5 first:pt-0 last:pb-0">
                <dt className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {item.question}
                </dt>
                <dd className="mt-2 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {bottomSection && <section className="ph-box p-6 sm:p-8">{bottomSection}</section>}

        <section className="pt-4">
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white mb-6">
            Other Calculators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherTools.map((tool) => (
              <Link
                key={tool.path}
                to={tool.path}
                className="ph-box ph-box-interactive group block p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <ToolIcon path={tool.path} size="md" />
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-colors duration-150">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {tool.oneLine}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
