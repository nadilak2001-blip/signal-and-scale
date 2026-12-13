import {useEffect} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {ArrowRight, Briefcase, Calculator, Server} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {trackAuditRequestClick, trackDiscoveryCallClick} from '../lib/analytics';

const SECTOR_PROFILES = [
  {
    icon: Server,
    anchor: 'it-support',
    shortName: 'IT Support Providers',
    name: 'IT Support Providers & Managed Service Providers (MSPs)',
    keywordContext: 'SEO for IT support companies',
    summary: 'Help business customers find your managed IT, cloud and cybersecurity services.',
    challenges: [
      'Grouping managed IT, cloud migration and cybersecurity on one page can make specific services difficult to find.',
      'Technical acronyms can obscure the business benefits that office managers and directors look for.',
      'Unclear enquiry forms may attract residential repair requests instead of business customers.',
    ],
    approach: [
      'Create focused pages for managed IT support, Microsoft 365 administration and cybersecurity readiness.',
      'Use clear headings and Australian service-area information that reflect what business customers search for.',
      'Suggest optional business-size and service-fit questions for future enquiry forms.',
    ],
    services: [{label: 'Website & SEO Audit', href: '/services#audit'}, {label: '90-Day Content & Conversion Roadmap', href: '/services#roadmap'}],
    intent: 'audit',
  },
  {
    icon: Calculator,
    anchor: 'bookkeeping',
    shortName: 'Bookkeeping Firms',
    name: 'Bookkeeping & Accounting Support Firms',
    keywordContext: 'Marketing for bookkeeping firms',
    summary: 'Explain your services clearly and attract suitable ongoing business clients.',
    challenges: [
      'Potential clients may struggle to distinguish basic data entry from ongoing bookkeeping support.',
      'Heavy reliance on accountant referrals can leave the website underused as a source of enquiries.',
      'Outdated pages may not answer questions about software compatibility or switching providers.',
    ],
    approach: [
      'Explain ongoing service packages, supported accounting software and the types of businesses served.',
      'Publish short guides explaining the onboarding process without exposing sensitive client information.',
      'Use Google Analytics 4 (GA4) to measure interest through enquiry-related clicks and, on a future working website, successful submissions.',
    ],
    services: [{label: '90-Day Content & Conversion Roadmap', href: '/services#roadmap'}],
    intent: 'discovery',
  },
  {
    icon: Briefcase,
    anchor: 'professional-advisers',
    shortName: 'Professional Advisers',
    name: 'Professional Advisers & Specialist B2B Consultants',
    keywordContext: 'B2B digital marketing consultant Australia',
    summary: 'Make specialist expertise easier to discover and turn visitor interest into relevant enquiries.',
    challenges: [
      'Specialist expertise may remain in internal documents rather than searchable website pages.',
      'Potential clients may visit several times before enquiring but find few clear next steps.',
      'Website reports may not distinguish prospective clients from casual readers.',
    ],
    approach: [
      'Link useful advisory articles directly to relevant service pages.',
      'Explain specific business problems and expected outcomes in plain English for Australian small businesses.',
      'Measure important reading and enquiry interactions using GA4 without sending personally identifiable information.',
    ],
    services: [{label: 'Website & SEO Audit', href: '/services#audit'}, {label: 'Measurement & Performance Reporting', href: '/services#reporting'}],
    intent: 'audit',
  },
] as const;

export function IndustriesPage() {
  const location = useLocation();
  useEffect(() => {
    const anchor = location.hash.replace(/^#/, '');
    if (!SECTOR_PROFILES.some((sector) => sector.anchor === anchor)) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(anchor)?.scrollIntoView({block: 'start'});
    });
    return () => cancelAnimationFrame(frame);
  }, [location.hash]);

  return (
    <>
      <PageMeta
        title="B2B Industries | IT Support & Bookkeeping – Signal & Scale"
        description="Strategic SEO for IT support companies, marketing for bookkeeping firms, and conversion guidance for Australian professional B2B advisers."
        path="/industries"
      />
      <section className="bg-white border-b border-[#14243A]/10 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#087E83]">Industry Focus &amp; Strategic Observations</p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#14243A] leading-tight">Tailored B2B Strategy for Three Core Australian Service Sectors</h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
              The observations below reflect Signal &amp; Scale&apos;s strategic planning hypotheses for 1–20 person B2B firms—not published empirical industry studies or client case statistics. In a real engagement, priorities would be validated against actual website data.
            </p>
          </div>
          <nav aria-label="Choose your industry" className="space-y-4">
            <h2 className="text-xl font-bold text-[#14243A]">Find your industry</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SECTOR_PROFILES.map((sector) => {
                const Icon = sector.icon;
                return (
                  <Link key={sector.anchor} to={`/industries#${sector.anchor}`} onClick={() => { if (location.hash === `#${sector.anchor}`) document.getElementById(sector.anchor)?.scrollIntoView({block: 'start'}); }} className="rounded-xl border border-[#14243A]/15 bg-[#F5F7FA] hover:bg-[#E8EEF4] p-5 space-y-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E83]">
                    <Icon className="w-6 h-6 text-[#087E83]" aria-hidden="true" />
                    <h3 className="font-semibold text-[#14243A]">{sector.shortName}</h3>
                    <p className="text-sm leading-relaxed text-[#4B5563]">{sector.summary}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#087E83]">Explore industry <ArrowRight className="w-4 h-4" aria-hidden="true" /></span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      </section>
      <section className="py-14 lg:py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {SECTOR_PROFILES.map((sector) => {
            const Icon = sector.icon;
            return (
              <article key={sector.anchor} id={sector.anchor} className="scroll-mt-24 bg-white rounded-2xl border border-[#14243A]/10 p-7 sm:p-10 space-y-8">
                <div className="flex items-start gap-4 pb-6 border-b border-[#14243A]/10">
                  <div className="w-11 h-11 rounded-xl bg-[#14243A] text-white flex items-center justify-center shrink-0"><Icon className="w-5 h-5" aria-hidden="true" /></div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#6B7280]">Focus Area: {sector.keywordContext}</p>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#14243A]">{sector.name}</h2>
                    <p className="mt-2 text-sm text-[#4B5563]">{sector.summary}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <h3 className="text-base font-semibold text-[#14243A]">Potential Digital Marketing Challenges</h3>
                    <ul className="list-disc pl-5 space-y-3 text-sm leading-relaxed text-[#4B5563] marker:text-[#E5A85B]">{sector.challenges.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-base font-semibold text-[#14243A]">How Signal &amp; Scale Would Help</h3>
                    <ul className="list-disc pl-5 space-y-3 text-sm leading-relaxed text-[#374151] marker:text-[#087E83]">{sector.approach.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
                <div className="rounded-xl bg-[#F5F7FA] border border-[#14243A]/10 p-5 space-y-4">
                  <h3 className="font-semibold text-[#14243A]">Recommended services</h3>
                  <div className="flex flex-col items-start gap-3">
                    {sector.services.map((service) => <Link key={service.href} to={service.href} className="inline-flex items-center gap-2 text-sm font-semibold text-[#087E83] hover:underline"><span>{service.label}</span><ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" /></Link>)}
                  </div>
                  <Link to={`/contact?intent=${sector.intent}`} onClick={() => sector.intent === 'audit' ? trackAuditRequestClick(`industries_${sector.keywordContext}`) : trackDiscoveryCallClick(`industries_${sector.keywordContext}`)} className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#087E83] hover:bg-[#066367] rounded-lg transition-colors">
                    <span>{sector.intent === 'audit' ? 'Request an SEO Audit' : 'Discuss Your Content Roadmap'}</span><ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <p className="text-xs text-[#4B5563]">Academic prototype: services and enquiry options are illustrative only.</p>
                </div>
              </article>
            );
          })}
          <div className="rounded-xl bg-[#14243A] text-white p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold">Not sure where to start?</h2>
            <p className="text-sm leading-relaxed text-white/80">Compare the proposed services or explore sample deliverables before choosing an enquiry option.</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="inline-flex items-center gap-2 bg-white text-[#14243A] rounded-lg px-4 py-3 text-sm font-semibold">Compare services <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
              <Link to="/evidence" className="inline-flex items-center gap-2 border border-white/50 rounded-lg px-4 py-3 text-sm font-semibold">View sample deliverables <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
