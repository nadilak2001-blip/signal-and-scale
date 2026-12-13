import {useEffect, useState, type FormEvent} from 'react';
import {useSearchParams} from 'react-router-dom';
import {AlertCircle, Calendar, CheckCircle2, Info, Lock} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {trackDiscoveryCallClick} from '../lib/analytics';

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  sector: string;
  challenge: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  businessName?: string;
  email?: string;
  sector?: string;
  challenge?: string;
}

const SECTORS = [
  'IT Support / Managed Service Provider',
  'Bookkeeping / Accounting Support Firm',
  'Professional Advisory / Consulting',
  'Other Australian B2B Service Business',
];

const CHALLENGES = [
  'Low search visibility for core services',
  'Website gets traffic but few qualified enquiries',
  'Need a Website & SEO Audit before rebuilding',
  'Unclear GA4 tracking and lead measurement',
  'Over-reliance on referrals for new clients',
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialIntent = searchParams.get('intent');
  const initialService = searchParams.get('service');

  const resolveDefaultChallenge = (intent: string | null, service: string | null): string => {
    if (service === 'measurement-reporting') return 'Unclear GA4 tracking and lead measurement';
    if (service === 'content-conversion-roadmap')
      return 'Website gets traffic but few qualified enquiries';
    if (service === 'website-seo-audit' || intent === 'audit') {
      return 'Need a Website & SEO Audit before rebuilding';
    }
    return '';
  };

  const [form, setForm] = useState<FormState>({
    fullName: '',
    businessName: '',
    email: '',
    sector: '',
    challenge: resolveDefaultChallenge(initialIntent, initialService),
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<
    'idle' | 'demo_validated' | 'error'
  >('idle');
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [schedulingNoticeVisible, setSchedulingNoticeVisible] = useState(
    initialIntent === 'discovery',
  );

  // Academic prototype: never send enquiry data or open a booking service.
  const scrollToForm = () => {
    document.getElementById('enquiry-form-section')?.scrollIntoView({block: 'start'});
  };
  const fillSample = () => {
    setForm({fullName: 'Sample User', businessName: 'Example Business', email: 'demo@example.com', sector: SECTORS[0], challenge: resolveDefaultChallenge(initialIntent, initialService) || CHALLENGES[0], message: ''});
    setErrors({});
    setSubmitState('idle');
    setSubmitErrorMsg('');
  };

  useEffect(() => {
    const resolved = resolveDefaultChallenge(initialIntent, initialService);
    if (resolved) {
      setForm((prev) => ({
        ...prev,
        challenge: resolved,
      }));
    }
    if (initialIntent === 'discovery') {
      setSchedulingNoticeVisible(true);
    }
  }, [initialIntent, initialService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.businessName.trim()) {
      next.businessName = 'Please enter your business name.';
    }
    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      next.email = 'Please enter a valid work email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = 'Please enter an email address in a standard format (e.g. name@company.com.au).';
    }
    if (!form.sector) {
      next.sector = 'Please select your business sector.';
    }
    if (!form.challenge) {
      next.challenge = 'Please select your primary marketing challenge.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitErrorMsg('');
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      setSubmitState('error');
      setSubmitErrorMsg('Please review the highlighted fields before continuing.');
      const first = Object.keys(validationErrors)[0];
      const ids: Record<string, string> = {fullName: 'contact-full-name', businessName: 'contact-business-name', email: 'contact-email', sector: 'contact-sector', challenge: 'contact-challenge'};
      requestAnimationFrame(() => document.getElementById(ids[first])?.focus());
      return;
    }
    setSubmitState('demo_validated');
  };

  const handleDiscoveryCallAction = () => {
    trackDiscoveryCallClick('contact_page_primary_cta');
    setSchedulingNoticeVisible(true);
    scrollToForm();
  };

  return (
    <>
      <PageMeta
        title="Contact & Discovery Call | Signal & Scale Australia"
        description="Request a B2B SEO audit or discovery call with Signal & Scale to discuss practical search visibility and conversion improvements in Australia."
        path="/contact"
      />

      {/* Page Header */}
      <section className="bg-white border-b border-[#14243A]/10 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-wide text-[#087E83]">
              Contact &amp; Discovery
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#14243A] leading-tight">
              Let&apos;s Discuss Your Next Stage of Digital Growth.
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
              Explore how an SEO audit or discovery call could help a small business. This academic prototype does not accept real enquiries or bookings.
            </p>

            <div className="rounded-xl bg-[#F5F7FA] border border-[#14243A]/10 p-5 space-y-2">
              <h2 className="font-semibold text-[#14243A]">What a proposed 20-minute discovery call would cover</h2>
              <ul className="list-disc pl-5 text-sm text-[#4B5563] space-y-1">
                <li>Your website and marketing goals</li>
                <li>The customers and enquiries you want to attract</li>
                <li>Suitable services and possible next steps</li>
              </ul>
              <p className="text-sm text-[#4B5563]">Illustrative only. No appointment will be booked.</p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleDiscoveryCallAction}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#087E83] hover:bg-[#066367] rounded-lg transition-colors whitespace-normal"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Explore Discovery Call (Demo)</span>
              </button>
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center px-5 py-3.5 text-sm font-semibold text-[#14243A] bg-[#F5F7FA] hover:bg-[#E8EEF4] border border-[#14243A]/15 rounded-lg transition-colors whitespace-normal"
              >
                Test Enquiry Form
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Scheduling Configuration Section */}
      <section id="enquiry-form-section" className="scroll-mt-24 py-14 lg:py-18 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#14243A]/10 p-7 sm:p-10 space-y-6">
            <div className="space-y-2 pb-4 border-b border-[#14243A]/10">
              <h2 className="text-2xl font-bold text-[#14243A]">Test a Project Enquiry</h2>
              <p className="text-sm text-[#4B5563]">
                Fields marked with an asterisk (*) are required for this demonstration. Use fictional details only.
              </p>
            </div>

            <div role="note" className="p-4 rounded-xl bg-[#F5F7FA] border border-[#14243A]/15 space-y-3 text-sm text-[#374151]">
              <p className="font-semibold">Demonstration only</p>
              <p>No enquiry will be sent or stored by this form. Please do not enter real personal or business information.</p>
              <button type="button" onClick={fillSample} className="px-4 py-2 rounded-lg border border-[#087E83] text-[#087E83] font-semibold">Use fictional sample details</button>
            </div>

            {submitState === 'error' && submitErrorMsg && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-sm text-red-900"
              >
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{submitErrorMsg}</span>
              </div>
            )}

            {submitState === 'demo_validated' && (
              <div
                role="status"
                className="p-5 rounded-xl bg-[#FFFBEB] border border-[#E5A85B]/70 flex items-start gap-3 text-sm text-[#78350F]"
              >
                <Info className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2">
                  <p className="font-semibold text-[#78350F]">
                    Demonstration Mode Only — Enquiry Not Delivered
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    Your sample details passed validation. No enquiry was sent or saved by the form, and no successful enquiry event was recorded.
                  </p>
                  <p className="text-xs">
                    Prepared summary: <strong>{form.sector}</strong> &middot;{' '}
                    <strong>{form.challenge}</strong>
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate autoComplete="off" className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-full-name"
                    className="block text-sm font-medium text-[#14243A]"
                  >
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="off"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({...form, fullName: e.target.value});
                      if (errors.fullName) setErrors({...errors, fullName: undefined});
                    }}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#14243A]/20 bg-white text-[#14243A] focus:border-[#087E83]"
                  />
                  {errors.fullName && (
                    <p id="error-full-name" className="text-xs text-red-700 font-medium">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-business-name"
                    className="block text-sm font-medium text-[#14243A]"
                  >
                    Business name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-business-name"
                    name="businessName"
                    type="text"
                    autoComplete="off"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.businessName)}
                    aria-describedby={errors.businessName ? 'error-business-name' : undefined}
                    value={form.businessName}
                    onChange={(e) => {
                      setForm({...form, businessName: e.target.value});
                      if (errors.businessName) setErrors({...errors, businessName: undefined});
                    }}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#14243A]/20 bg-white text-[#14243A] focus:border-[#087E83]"
                  />
                  {errors.businessName && (
                    <p id="error-business-name" className="text-xs text-red-700 font-medium">
                      {errors.businessName}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#14243A]"
                >
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="off"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  value={form.email}
                  onChange={(e) => {
                    setForm({...form, email: e.target.value});
                    if (errors.email) setErrors({...errors, email: undefined});
                  }}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#14243A]/20 bg-white text-[#14243A] focus:border-[#087E83]"
                />
                {errors.email && (
                  <p id="error-email" className="text-xs text-red-700 font-medium">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-sector"
                    className="block text-sm font-medium text-[#14243A]"
                  >
                    Business sector <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-sector"
                    name="sector"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.sector)}
                    aria-describedby={errors.sector ? 'error-sector' : undefined}
                    value={form.sector}
                    onChange={(e) => {
                      setForm({...form, sector: e.target.value});
                      if (errors.sector) setErrors({...errors, sector: undefined});
                    }}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#14243A]/20 bg-white text-[#14243A] focus:border-[#087E83]"
                  >
                    <option value="">Select your sector</option>
                    {SECTORS.map((sector) => (
                      <option key={sector} value={sector}>
                        {sector}
                      </option>
                    ))}
                  </select>
                  {errors.sector && (
                    <p id="error-sector" className="text-xs text-red-700 font-medium">
                      {errors.sector}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-challenge"
                    className="block text-sm font-medium text-[#14243A]"
                  >
                    Primary marketing challenge <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-challenge"
                    name="challenge"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.challenge)}
                    aria-describedby={errors.challenge ? 'error-challenge' : undefined}
                    value={form.challenge}
                    onChange={(e) => {
                      setForm({...form, challenge: e.target.value});
                      if (errors.challenge) setErrors({...errors, challenge: undefined});
                    }}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#14243A]/20 bg-white text-[#14243A] focus:border-[#087E83]"
                  >
                    <option value="">Select primary challenge</option>
                    {CHALLENGES.map((challenge) => (
                      <option key={challenge} value={challenge}>
                        {challenge}
                      </option>
                    ))}
                  </select>
                  {errors.challenge && (
                    <p id="error-challenge" className="text-xs text-red-700 font-medium">
                      {errors.challenge}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#14243A]"
                >
                  Optional message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({...form, message: e.target.value})}
                  placeholder="Describe a fictional marketing challenge (optional)."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#14243A]/20 bg-white text-[#14243A] focus:border-[#087E83]"
                />
              </div>

              {/* Visible Privacy Notice */}
              <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#14243A]/10 flex items-start gap-3 text-xs text-[#4B5563]">
                <Lock className="w-4 h-4 text-[#087E83] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong className="text-[#14243A]">Privacy Notice:</strong> Use fictional details only. This form validates inputs locally and does not transmit them. Website interaction analytics may still operate according to your consent settings.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#14243A] hover:bg-[#0E1A2B] disabled:opacity-60 rounded-lg transition-colors whitespace-normal"
                >
                  Validate Sample Enquiry
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Discovery Call Placeholder & Expectations */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-[#14243A]/10 p-7 space-y-4">
              <h2 className="text-xl font-bold text-[#14243A]">
                20-Minute Discovery Call Scheduling
              </h2>
              <p className="text-sm leading-relaxed text-[#4B5563]">
                Discovery calls are intended for Australian B2B service businesses exploring a
                Website &amp; SEO Audit, 90-Day Roadmap, or GA4 Measurement review.
              </p>

              <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#14243A]/15 space-y-2">
                <p className="text-sm font-semibold text-[#14243A]">No live bookings</p>
                <p className="text-sm text-[#4B5563]">This is an academic demonstration of a proposed consultation process.</p>
                {schedulingNoticeVisible && <p role="status" className="text-sm text-[#087E83]">You can test the enquiry form using fictional sample details.</p>}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#14243A]/10 p-7 space-y-4">
              <h2 className="text-lg font-semibold text-[#14243A]">Operating Model</h2>
              <p className="text-sm leading-relaxed text-[#4B5563]">
                Signal &amp; Scale is structured as a remote-first Australian consultancy concept
                without a physical storefront or public telephone reception line. The proposed communication channels are structured enquiries and video calls; neither is available commercially through this prototype.
              </p>
              <div className="pt-3 border-t border-[#14243A]/10 space-y-2 text-xs text-[#4B5563]">
                <p>
                  <strong className="text-[#14243A]">What we cover first:</strong> Current website
                  goals, service priorities, and lead-quality bottlenecks.
                </p>
                <p>
                  <strong className="text-[#14243A]">No obligation:</strong> The proposed consultation would help identify whether an SEO audit is a suitable starting point.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
