import { CONTACT_EMAIL, STATIC_PAGES } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';

export function PrivacyPolicyPage() {
  usePageMeta({
    title: STATIC_PAGES.privacy.titleTag,
    description: STATIC_PAGES.privacy.metaDescription,
    path: STATIC_PAGES.privacy.path,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="ph-box ph-accent-teal p-6 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Privacy Policy
        </h1>

        <div className="mt-6 space-y-5 text-base text-slate-700 dark:text-zinc-300 leading-[1.7] max-w-[65ch]">
          <p>
            PayHours does not require user accounts or registration, and we do not collect or store
            personal information or calculator inputs.
          </p>
          <p>
            All calculations—including work hours, pay rates, salaries, deductions, and mileage—are
            performed locally in your web browser using JavaScript. None of the numbers you enter
            are sent to or saved on our servers.
          </p>
          <p>
            This website may display advertisements served by Google AdSense. Google and its
            third-party vendors may use cookies to serve ads based on a user&apos;s prior visits to
            this site or other websites. You can manage or opt out of personalized advertising
            through Google Ads Settings.
          </p>
          <p>
            If you have any questions about this privacy policy, please contact us at{' '}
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
