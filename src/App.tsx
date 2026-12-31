import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Phone } from 'lucide-react';
import {
  AWARDS,
  HERO_IMAGE,
  INDUSTRIES,
  KEY_METRICS,
  MANUFACTURERS,
  NATIONAL_METROS,
  OFFICES,
  PROJECTS,
  SAFETY_CREW_IMAGE,
  SERVICES,
  type ProjectItem,
  type ServiceItem,
} from './data/siteData';
import { Header } from './components/Header';
import { BrandLogo } from './components/BrandLogo';
import { ResilientImage } from './components/ResilientImage';
import { RoofAssemblyExplorer } from './components/RoofAssemblyExplorer';
import { LifecyclePlanner } from './components/LifecyclePlanner';
import { CoverageMap } from './components/CoverageMap';
import { FaqSection } from './components/FaqSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialScroller } from './components/CredentialScroller';
import { SectionScrollRail } from './components/SectionScrollRail';
import { Reveal } from './components/Reveal';
import { GlassCard } from './components/GlassCard';
import { ServiceModal } from './components/ServiceModal';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection, type InquiryMode } from './components/ContactSection';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { BrandLoader } from './components/BrandLoader';

const SCROLL_SPY_IDS = [
  'services',
  'systems',
  'industries',
  'projects',
  'safety',
  'locations',
  'contact',
];

function AnimatedMetricValue({ value }: { value: string }) {
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const match = value.match(/^([0-9,.]+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const rawNum = parseFloat(match[1].replace(/,/g, ''));
    const suffix = match[2];
    const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
    const hasCommas = match[1].includes(',');
    const duration = 850;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = rawNum * eased;
      const formatted = hasCommas
        ? Math.round(current).toLocaleString()
        : current.toFixed(decimals);
      setDisplay(`${formatted}${suffix}`);
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <>{display}</>;
}

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedBranchId, setSelectedBranchId] = useState<string>(OFFICES[0].id);
  const [contactServiceId, setContactServiceId] = useState<string>(SERVICES[0].id);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('assessment');
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [heroParallaxY, setHeroParallaxY] = useState<number>(0);
  const [prefill, setPrefill] = useState<{
    sqft?: string;
    notes?: string;
    version: number;
  }>({ version: 0 });

  // GPU hero scroll parallax
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 720);
        setHeroParallaxY(y * 0.22);
        rafId = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll spy for header nav + right-edge section rail
  useEffect(() => {
    const elements = SCROLL_SPY_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: [0.08, 0.3, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const featuredServices = SERVICES.filter((s) => s.featured);
  const additionalServices = SERVICES.filter((s) => !s.featured);
  const activeOffice = OFFICES.find((o) => o.id === selectedBranchId) ?? OFFICES[0];

  const scrollToContact = (opts?: {
    serviceId?: string;
    branchId?: string;
    mode?: InquiryMode;
    squareFootageValue?: string;
    summaryNote?: string;
  }) => {
    if (opts?.serviceId) setContactServiceId(opts.serviceId);
    if (opts?.branchId) setSelectedBranchId(opts.branchId);
    if (opts?.mode) setInquiryMode(opts.mode);
    if (opts?.squareFootageValue || opts?.summaryNote) {
      setPrefill((prev) => ({
        sqft: opts.squareFootageValue,
        notes: opts.summaryNote,
        version: prev.version + 1,
      }));
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200"
    >
      <BrandLoader />

      <Header
        activeSectionId={activeSectionId}
        onRequestAssessment={() =>
          scrollToContact({ mode: 'assessment', serviceId: 'new-construction-replacement' })
        }
      />

      <SectionScrollRail activeSectionId={activeSectionId} />

      <main>
        {/* 1. Hero Section — Parallax aerial backdrop + animated frosted glass callout */}
        <section className="relative bg-[#0c1b33] overflow-hidden">
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `translate3d(0, ${heroParallaxY}px, 0) scale(1.06)`,
            }}
          >
            <ResilientImage
              src={HERO_IMAGE}
              alt="Aerial view of a modern commercial airport terminal and corporate campus roof with roofing engineers reviewing plans"
              loading="eager"
              fallbackLabel="Supreme Roofing Commercial Projects"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#091529]/95 via-[#091529]/72 to-[#091529]/22"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#091529]/82 via-transparent to-[#091529]/30"
          />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8 pt-24 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              <div className="lg:col-span-8">
                <p className="text-sm font-medium tracking-wide text-slate-200">
                  <span>Founded 1987</span>
                  <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
                  <span>Dallas Headquarters</span>
                  <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
                  <span>Nationwide Commercial Coverage</span>
                </p>

                <h1 className="mt-5 font-display text-[clamp(2.7rem,5.5vw,4.7rem)] font-bold leading-[1.02] tracking-tight text-white text-balance">
                  Roofing. Done. Right.
                </h1>

                <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200">
                  Over 200 million square feet of commercial, aviation, cold storage, and
                  institutional roofing installed and maintained by experienced crews across
                  the United States.
                </p>

                <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <button
                    type="button"
                    onClick={() =>
                      scrollToContact({
                        mode: 'assessment',
                        serviceId: 'new-construction-replacement',
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[var(--accent-hover)] hover:-translate-y-0.5"
                  >
                    Request Roof Assessment
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      scrollToContact({
                        mode: 'emergency',
                        serviceId: 'emergency-response',
                      })
                    }
                    className="inline-flex items-center justify-center sm:justify-start gap-2 text-sm font-semibold text-white/95 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-[var(--accent)] transition-colors whitespace-nowrap shrink-0 py-2"
                  >
                    24/7 Emergency Dispatch: (214) 330-8913
                  </button>
                </div>
              </div>

              {/* Animated Frosted Glass Hero Quick-Jump Panel */}
              <div className="lg:col-span-4 animate-float-gentle">
                <div className="glass-dark rounded-sm p-6 text-white space-y-4">
                  <div className="relative z-10">
                    <p className="font-mono text-[11px] tracking-wide text-slate-300">
                      Direct Facility Tools
                    </p>
                    <p className="mt-1 font-display text-lg font-bold tracking-tight">
                      Start with what you need today
                    </p>
                    <div className="mt-4 divide-y divide-white/15 border-t border-white/15">
                      <a
                        href="#systems"
                        className="group flex items-center justify-between py-3 text-sm font-medium text-slate-100 hover:text-white transition-colors"
                      >
                        <span>Inspect Roof Assemblies</span>
                        <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                      </a>
                      <a
                        href="#industries"
                        className="group flex items-center justify-between py-3 text-sm font-medium text-slate-100 hover:text-white transition-colors"
                      >
                        <span>Run Action Planner</span>
                        <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                      </a>
                      <a
                        href="#locations"
                        className="group flex items-center justify-between py-3 text-sm font-medium text-slate-100 hover:text-white transition-colors"
                      >
                        <span>Locate Regional Branch</span>
                        <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Proof Strip */}
        <section
          aria-label="Key company safety and performance metrics"
          className="bg-[var(--bg-subtle)] blueprint-grid border-b border-[var(--border)] transition-colors duration-200"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
              {KEY_METRICS.map((metric, idx) => (
                <Reveal key={metric.label} delayMs={idx * 70}>
                  <div className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                    <dt className="text-xs font-semibold text-[var(--text-muted)]">
                      {metric.label}
                    </dt>
                    <dd className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-heading)] tabular-nums">
                      <AnimatedMetricValue value={metric.value} />
                    </dd>
                    <p className="mt-1 text-xs text-[var(--text-subtle)]">{metric.detail}</p>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* Continuous Horizontal Credential Scroller */}
        <CredentialScroller />

        {/* 2. Services with animated frosted glass cards & drifting ambient orbs */}
        <section
          id="services"
          className="relative overflow-hidden bg-[var(--bg)] py-20 lg:py-24 transition-colors duration-200"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-16 -right-24 h-[400px] w-[400px] rounded-full ambient-orb-a"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 -left-24 h-[360px] w-[360px] rounded-full ambient-orb-b"
          />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
                  Commercial Roofing Divisions
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)] text-balance">
                  Lifecycle envelope protection built for demanding facilities.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                  Started by Tim Rainey in 1987 with a single truck and the toughest service
                  calls in Dallas, Supreme Roofing now delivers turnkey installation,
                  specialized engineering, and rapid repair nationwide.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredServices.map((service, idx) => (
                <Reveal key={service.id} delayMs={idx * 90}>
                  <GlassCard sheen lift className="h-full p-8">
                    <article className="flex h-full flex-col justify-between">
                      <div>
                        <p className="font-mono text-xs text-[var(--text-subtle)] tabular-nums">
                          {service.index}. Primary Division
                        </p>
                        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-heading)]">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                          {service.shortDesc}
                        </p>
                        <p className="mt-5 text-xs text-[var(--text-subtle)]">
                          {service.assemblies.slice(0, 4).join(' · ')}
                        </p>
                      </div>

                      <div className="mt-8 pt-5 border-t border-[var(--border)] flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-heading)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
                        >
                          View Specifications
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            scrollToContact({
                              serviceId: service.id,
                              mode:
                                service.id === 'emergency-response'
                                  ? 'emergency'
                                  : 'assessment',
                            })
                          }
                          className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-heading)] underline decoration-[var(--border-strong)] underline-offset-4 whitespace-nowrap"
                        >
                          {service.id === 'emergency-response'
                            ? 'Dispatch Crew'
                            : 'Request Bid'}
                        </button>
                      </div>
                    </article>
                  </GlassCard>
                </Reveal>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 border-t border-[var(--border)]">
              {additionalServices.map((service, idx) => (
                <Reveal key={service.id} delayMs={idx * 65}>
                  <article
                    className={`flex h-full flex-col justify-between py-8 border-b border-[var(--border)] ${
                      idx % 2 === 0 ? 'md:pr-10 md:border-r' : 'md:pl-10'
                    }`}
                  >
                    <div>
                      <p className="font-mono text-xs text-[var(--text-subtle)] tabular-nums">
                        {service.index}. Specialized Capability
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--text-heading)]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-heading)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
                      >
                        Explore Scope & Warranties
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Interactive Commercial Roof Assembly Cross-Section Explorer */}
        <Reveal>
          <RoofAssemblyExplorer
            onSelectSystem={(serviceId) =>
              scrollToContact({ serviceId, mode: 'assessment' })
            }
          />
        </Reveal>

        {/* 4. Interactive Facility Roof Action Planner with drifting glass backdrop */}
        <section
          id="industries"
          className="relative overflow-hidden bg-[var(--bg-subtle)] blueprint-grid py-20 lg:py-24 border-y border-[var(--border)] transition-colors duration-200"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/3 h-[420px] w-[420px] rounded-full ambient-orb-a"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -right-20 h-[360px] w-[360px] rounded-full ambient-orb-b"
          />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
            <Reveal>
              <LifecyclePlanner onSendPlan={(opts) => scrollToContact(opts)} />
            </Reveal>

            <Reveal delayMs={100}>
              <div className="pt-4 border-t border-[var(--border-strong)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
                    Sectors Served
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-heading)] text-balance">
                    Trusted above operations that cannot shut down.
                  </h3>
                </div>
                <ul className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-sm font-medium text-[var(--text-heading)]">
                  {INDUSTRIES.map((sector) => (
                    <li key={sector} className="flex items-center gap-2.5">
                      <span className="h-1 w-1 bg-[var(--accent)] shrink-0" aria-hidden="true" />
                      <span>{sector}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. Case Studies — Horizontal Snap Scroller & Grid Toggle */}
        <ProjectsSection
          projects={PROJECTS}
          onOpenProject={setSelectedProject}
        />

        {/* 6. Safety, Awards & Manufacturer Alliances */}
        <section
          id="safety"
          className="relative overflow-hidden bg-[var(--band-bg)] text-white py-20 lg:py-24 transition-colors duration-200"
        >
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <Reveal className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-300">
                    Safety Culture & Recognition
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                    Engineered for zero incidents on active commercial roofs.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    Supreme Roofing invests more than 10,000 hours in safety training every
                    year. Weekly superintendent briefings, audited fall-protection protocols,
                    and ISNetworld compliance deliver an Experience Modification Rate of
                    0.79—far safer than the national roofing benchmark.
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/15 pt-8">
                  {AWARDS.map((award) => (
                    <div key={award.title}>
                      <h3 className="font-display text-base font-semibold text-white">
                        {award.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {award.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delayMs={110} className="lg:col-span-6 flex flex-col">
                <div className="relative overflow-hidden rounded-sm border border-white/15 bg-[var(--band-surface)] flex-1 min-h-[300px] group">
                  <ResilientImage
                    src={SAFETY_CREW_IMAGE}
                    alt="Three commercial roofing specialists wearing safety harnesses and hard hats inspecting heat-welded TPO membrane seams at sunrise"
                    fallbackLabel="Supreme Roofing Safety & Field Operations"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Reveal>
            </div>

            <Reveal delayMs={140}>
              <div className="mt-14 border-t border-white/15 pt-10">
                <p className="text-xs font-semibold tracking-wide text-slate-300">
                  Certified Commercial Manufacturer Alliances
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {MANUFACTURERS.map((mfr) => (
                    <div key={mfr.name} className="border-t border-white/20 pt-4">
                      <p className="font-display text-lg font-bold tracking-tight text-white">
                        {mfr.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-300">{mfr.tier}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. National Reach & Interactive Corridor Map */}
        <section
          id="locations"
          className="relative overflow-hidden bg-[var(--bg)] py-20 lg:py-24 transition-colors duration-200"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-24 right-0 h-[360px] w-[360px] rounded-full ambient-orb-a"
          />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
                  Regional Branches & National Footprint
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)] text-balance">
                  Local accountability backed by national mobilization.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                  Click any branch or metro hub on the map below to inspect coverage
                  territories, direct phone lines, and dispatch routing.
                </p>
              </div>
            </Reveal>

            <div
              className="mt-10 flex flex-wrap gap-2 border-b border-[var(--border)] pb-4"
              role="tablist"
              aria-label="Select regional office"
            >
              {OFFICES.map((office) => {
                const isSelected = office.id === selectedBranchId;
                return (
                  <button
                    key={office.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedBranchId(office.id)}
                    className={`rounded-sm px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-[var(--primary-solid)] text-[var(--primary-solid-text)]'
                        : 'bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                    }`}
                  >
                    {office.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <Reveal className="lg:col-span-7">
                <CoverageMap
                  selectedBranchId={selectedBranchId}
                  onSelectBranch={setSelectedBranchId}
                />
              </Reveal>

              <Reveal delayMs={90} className="lg:col-span-5">
                <GlassCard sheen className="h-full p-6 sm:p-8">
                  <div className="flex h-full flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <p className="text-xs font-semibold text-[var(--accent)]">
                        {activeOffice.regionLabel}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-heading)]">
                        {activeOffice.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                        {activeOffice.notes}
                      </p>

                      <div className="pt-2 space-y-2.5 text-sm text-[var(--text-heading)]">
                        <p className="flex items-start gap-2.5">
                          <MapPin
                            className="h-4 w-4 text-[var(--text-subtle)] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            {activeOffice.addressLine1}, {activeOffice.addressLine2}
                          </span>
                        </p>
                        <p className="flex items-center gap-2.5">
                          <Phone
                            className="h-4 w-4 text-[var(--accent)] shrink-0"
                            aria-hidden="true"
                          />
                          <a
                            href={activeOffice.phoneHref}
                            className="font-mono font-medium hover:text-[var(--accent)] transition-colors tabular-nums"
                          >
                            {activeOffice.phone}
                          </a>
                        </p>
                      </div>

                      <div className="border-t border-[var(--border-strong)] pt-4">
                        <p className="text-xs font-semibold text-[var(--text-subtle)]">
                          Primary Service Territories
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-[var(--text-heading)]">
                          {activeOffice.coverage.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          scrollToContact({ branchId: activeOffice.id, mode: 'assessment' })
                        }
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[var(--accent-hover)]"
                      >
                        Route Bid Here
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <a
                        href={activeOffice.phoneHref}
                        className="inline-flex items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-heading)] whitespace-nowrap transition-colors hover:bg-[var(--surface-muted)]"
                      >
                        Call Branch
                      </a>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            </div>

            <div className="mt-10 pt-6 border-t border-[var(--border)]">
              <p className="text-xs font-semibold text-[var(--text-subtle)]">
                Additional Major Commercial Metros Served Nationwide
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {NATIONAL_METROS.join(' · ')}
              </p>
            </div>
          </div>
        </section>

        {/* 8. Interactive FAQ Accordion */}
        <Reveal>
          <FaqSection />
        </Reveal>

        {/* 9. Lead Capture & Emergency Dispatch Form */}
        <ContactSection
          selectedBranchId={selectedBranchId}
          onBranchChange={setSelectedBranchId}
          selectedServiceId={contactServiceId}
          onServiceChange={setContactServiceId}
          mode={inquiryMode}
          onModeChange={setInquiryMode}
          prefilledSqFt={prefill.sqft}
          prefilledNotes={prefill.notes}
          prefillVersion={prefill.version}
        />
      </main>

      {/* Quiet Footer with mirrored Theme Selector */}
      <footer className="bg-[var(--band-bg)] text-slate-300 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <a href="#top" aria-label="Supreme Roofing home" className="inline-flex items-center">
                <BrandLogo variant="light" size="lg" />
              </a>
              <p className="mt-3 text-sm text-slate-300">
                Roofing. Done. Right. Since 1987.
              </p>
              <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
                Commercial roofing systems, custom sheet metal, cold storage envelopes, and
                24/7 emergency dispatch serving facilities nationwide from Dallas, Texas.
              </p>
              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-300 mb-2">Appearance Theme</p>
                <ThemeSwitcher inline />
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-white">Navigation</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#systems" className="hover:text-white transition-colors">
                    Roof Systems
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-white transition-colors">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#safety" className="hover:text-white transition-colors">
                    Safety & Awards
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-white transition-colors">
                    Locations
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-white">National Headquarters</h3>
              <address className="mt-4 not-italic text-sm leading-relaxed text-slate-300 space-y-1.5">
                <p>1355 N. Walton Walker Blvd.</p>
                <p>Dallas, TX 75211</p>
                <p className="pt-1">
                  <a
                    href="tel:+12143308913"
                    className="font-mono text-white hover:text-slate-200 tabular-nums"
                  >
                    (214) 330-8913
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:info@supremeroofing.com"
                    className="hover:text-white transition-colors"
                  >
                    info@supremeroofing.com
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} Supreme Roofing Systems Inc. All rights reserved.</p>
            <p>Dallas · Oklahoma City · Denver · New England</p>
          </div>
        </div>
      </footer>

      {/* Floating quick Theme Switcher */}
      <ThemeSwitcher />

      {/* Accessible Detail Modals */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestService={(serviceId) =>
          scrollToContact({
            serviceId,
            mode: serviceId === 'emergency-response' ? 'emergency' : 'assessment',
          })
        }
      />

      <ProjectModal
        project={selectedProject}
        allProjects={PROJECTS}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireSimilar={() =>
          scrollToContact({
            serviceId: 'new-construction-replacement',
            mode: 'assessment',
          })
        }
      />
    </div>
  );
}
