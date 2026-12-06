import { CONTACT_EMAIL, STATIC_PAGES } from '../config/pages';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  usePageMeta({
    title: STATIC_PAGES.contact.titleTag,
    description: STATIC_PAGES.contact.metaDescription,
    path: STATIC_PAGES.contact.path,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
      <div className="ph-box p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Contact
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
          Email us directly at{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[#1D4ED8] dark:text-blue-400 font-medium hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
          >
            {CONTACT_EMAIL}
          </a>{' '}
          or send a message using the form below.
        </p>
      </div>

      <form
        action={`https://formsubmit.co/${CONTACT_EMAIL}`}
        method="POST"
        className="ph-box p-6 sm:p-8 space-y-5"
      >
        <input type="hidden" name="_subject" value="PayHours Contact Form Message" />

        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="ph-input px-3.5"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="ph-input px-3.5"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="Write your message here"
            className="ph-input p-3.5"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center min-h-11 px-6 rounded-lg bg-[#1D4ED8] dark:bg-blue-600 text-white text-sm font-semibold hover:bg-[#1E40AF] dark:hover:bg-blue-500 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] transition-all duration-150 cursor-pointer"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
