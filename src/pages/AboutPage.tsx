import { CONTACT_EMAIL, STATIC_PAGES } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta({
    title: STATIC_PAGES.about.titleTag,
    description: STATIC_PAGES.about.metaDescription,
    path: STATIC_PAGES.about.path,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="ph-box ph-accent-blue p-6 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          About PayHours
        </h1>

        <div className="mt-6 space-y-5 text-base text-slate-700 dark:text-zinc-300 leading-[1.7] max-w-[65ch]">
          <p>
            PayHours provides free work-hours and pay calculators built specifically for US workers.
            Whether you are adding up a weekly time card, checking overtime pay, converting a salary
            to an hourly wage, estimating a paycheck, converting minutes to decimal hours, or
            totaling business mileage, every tool is designed to be simple, fast, and clear.
          </p>
          <p>
            Everything on PayHours runs directly in your web browser using JavaScript. There are no
            accounts, no sign-ups, no databases, and no files uploaded—your numbers stay private on
            your own device.
          </p>
          <p>
            For questions or feedback, you can reach us at{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[#3080FF] dark:text-[#00D4A1] font-medium hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3080FF] rounded"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
