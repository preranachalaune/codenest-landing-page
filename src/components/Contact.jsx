import { useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS_LIST, SERVICES_LIST } from '../data/codenest';
import { SectionHeader } from './SectionHeader';

export const Contact = ({
  selectedTopic,
  onTopicChange,
  submitted,
  onSubmittedChange,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const interest = selectedTopic || SERVICES_LIST[0].title;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, business email, and project brief.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    onSubmittedChange(true);
  };

  const mailtoHref =
    'mailto:' +
    COMPANY_INFO.email +
    '?subject=' +
    encodeURIComponent('Project Inquiry: ' + interest) +
    '&body=' +
    encodeURIComponent(
      'Name: ' +
        (name || '—') +
        '\nOrganization: ' +
        (organization || '—') +
        '\nInterest: ' +
        interest +
        '\n\nBrief:\n' +
        (message || 'Hello Code Nest Nepal team, I would like to discuss a project.'),
    );

  const topicOptions = [
    ...SERVICES_LIST.map((s) => s.title),
    ...PRODUCTS_LIST.map((p) => p.name + ' Demo'),
    'General Partnership Inquiry',
  ];

  return (
    <section id="contact" className="relative border-t border-slate-200 bg-white py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Direct Contact Channels */}
          <div className="min-w-0 lg:col-span-5">
            <SectionHeader
              eyebrow="Contact CodeNest Nepal"
              title="Let’s Architect Your Next Digital Product"
              description="Share your goals, timeline, or product demo request. Our engineering team responds within one business day."
            />

            <div className="mt-8 space-y-4">
              {/* Official Email Card */}
              <div className="surface-card rounded-2xl p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                        Official Business Email
                      </div>
                      <a
                        href={'mailto:' + COMPANY_INFO.email}
                        className="mt-0.5 block break-all text-base font-semibold text-slate-950 hover:text-emerald-800"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy business email"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-cyan-600 hover:text-emerald-900"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      Direct Consultation Line
                    </div>
                    <a
                      href="tel:+9779716102126"
                      className="mt-0.5 block text-base font-semibold text-slate-950 hover:text-emerald-800"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                    <div className="mt-1 text-xs text-slate-500">
                      Sunday – Friday · 9:30 AM – 6:00 PM NPT
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Location */}
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-emerald-900 ring-1 ring-slate-200">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      Office Location
                    </div>
                    {COMPANY_INFO.offices.map((office) => (
                      <div key={office.city}>
                        <div className="text-sm font-semibold text-slate-950">{office.city}</div>
                        <div className="text-xs text-slate-600">{office.address}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="min-w-0 lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="border-b border-slate-200 pb-5">
                <h3 className="font-display text-xl font-bold text-slate-950">Start an Inquiry</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Tell us what you’re building for{' '}
                  <span className="font-mono font-semibold text-emerald-800">
                    codenestnep.com.np
                  </span>{' '}
                  or your organization.
                </p>
              </div>

              {submitted ? (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                    <div>
                      <h4 className="font-display text-lg font-bold text-slate-950">
                        Inquiry Prepared for Code Nest Nepal
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        Thank you, <span className="font-semibold text-slate-950">{name}</span>.
                        Your inquiry regarding{' '}
                        <span className="font-semibold text-emerald-900">{interest}</span> is
                        validated and ready. You can send it directly via your email client below.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                        >
                          <Send className="h-4 w-4 text-cyan-300" />
                          Send via Email Client
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            onSubmittedChange(false);
                            setMessage('');
                          }}
                          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-cyan-600"
                        >
                          New Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Shrestha"
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-cyan-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                      >
                        Business Email *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com.np"
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-cyan-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-org"
                        className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                      >
                        Organization / Company
                      </label>
                      <input
                        id="inquiry-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Your organization name"
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-cyan-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-topic"
                        className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                      >
                        Service or Product
                      </label>
                      <select
                        id="inquiry-topic"
                        value={interest}
                        onChange={(e) => onTopicChange(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors focus:border-cyan-600 focus:outline-none"
                      >
                        {topicOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                    >
                      Project Scope &amp; Goals *
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your website, SaaS product, ERP requirements, or timeline..."
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-cyan-600 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-500">
                      Direct mail:{' '}
                      <a
                        href={mailtoHref}
                        className="font-medium text-cyan-700 underline-offset-2 hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
                    >
                      <Send className="h-4 w-4 text-cyan-300" />
                      Submit Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};