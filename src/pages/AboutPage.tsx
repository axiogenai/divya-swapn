import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Droplets,
  FileCheck2,
  GraduationCap,
  HandHeart,
  Landmark,
  ShieldCheck,
  Sprout,
  Users,
} from 'lucide-react';
import { SubpageHero } from '@/components/SubpageHero';
import { Timeline, type TimelineItem } from '@/components/ui/timeline';
import {
  AWARDS_LIST,
  CLIENTELE_LOGOS,
  CORE_AREAS,
  ESTEEMED_CLIENTS,
  FOUNDATION_PROFILE,
  JOURNEY_MILESTONES,
} from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

const MILESTONE_ICONS = [
  <Landmark key="landmark" className="h-7 w-7" strokeWidth={1.75} />,
  <HandHeart key="hand-heart" className="h-7 w-7" strokeWidth={1.75} />,
  <Users key="users" className="h-7 w-7" strokeWidth={1.75} />,
  <Award key="award" className="h-7 w-7" strokeWidth={1.75} />,
];

const MILESTONE_COLORS = [
  '#b2dc52', // 2019 — Heritage Meadow Lime
  '#f2a65a', // 2021 — Warm Terracotta Care
  '#d2f07d', // 2023 — Luminous Leaf
  '#f5cb5c', // 2025 — Brushed Gold
];

const JOURNEY_PHASE_BACKGROUNDS = [
  {
    year: '2019',
    phase: 'Phase 01',
    label: 'Kolhapur Classrooms & Weekend Centers',
    src: '/images/program-education.jpg',
  },
  {
    year: '2021',
    phase: 'Phase 02',
    label: 'Mobile Health Camps & Monsoon Relief',
    src: '/images/project-health.jpg',
  },
  {
    year: '2023',
    phase: 'Phase 03',
    label: 'Waste Segregation & Women SHG Collectives',
    src: '/images/project-waste.jpg',
  },
  {
    year: '2025',
    phase: 'Phase 04',
    label: '50K+ Citizens & Green Statewide Reach',
    src: '/images/impact-planting.jpg',
  },
];

const JOURNEY_TIMELINE_ITEMS: TimelineItem[] = JOURNEY_MILESTONES.map((milestone, idx) => ({
  id: milestone.year,
  title: milestone.title,
  description: milestone.summary,
  timestamp: milestone.year,
  status: idx === JOURNEY_MILESTONES.length - 1 ? 'active' : 'completed',
  icon: MILESTONE_ICONS[idx],
  color: MILESTONE_COLORS[idx],
  content: (
    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#b2dc52] [text-shadow:0_1px_6px_rgba(0,0,0,0.65)]">
      {milestone.metric}
    </span>
  ),
}));

const CORE_AREA_META = [
  { Icon: Building2, scope: 'ULBs & Panchayat Raj' },
  { Icon: Droplets, scope: 'Swachh Bharat & SLWM' },
  { Icon: Sprout, scope: 'Majhi Vasundhara' },
  { Icon: GraduationCap, scope: 'Skilling & Workshops' },
];

interface AboutPageProps {
  onNavigate: (to: RoutePath, query?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [expandedStory, setExpandedStory] = useState(false);
  const [activePillar, setActivePillar] = useState<number | null>(null);
  const [activeJourneyPhase, setActiveJourneyPhase] = useState(0);

  return (
    <div className="overflow-x-clip">
      <SubpageHero
        title="About Us"
        subtitle="Social enterprise working across Health & Sanitation, Education, Environment, and Urban & Rural Development."
        image="/images/program-education.jpg"
        imageAlt="Students learning together in a community classroom"
      />

      {/* Seamless Architectural Background — Who We Are (No Card) */}
      <section className="relative flex min-h-[440px] items-center overflow-clip bg-[#faf9f5] py-16 sm:py-20 lg:min-h-[500px] lg:py-24">
        {/* Right-anchored photo so the landmark is properly framed & uncropped */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[64%] lg:block">
          <img
            src="/images/about-community.jpg"
            alt="Kolhapur heritage civic landmark and municipal initiatives across Maharashtra"
            className="h-full w-full object-cover object-[center_22%]"
          />
          {/* Crisp left feather into #faf9f5 without washing out the landmark */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #faf9f5 0%, rgba(250,249,245,0.92) 12%, rgba(250,249,245,0.42) 28%, rgba(250,249,245,0) 48%)',
            }}
          />
          {/* Subtle top & bottom edge blend */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #faf9f5 0%, rgba(250,249,245,0) 14%, rgba(250,249,245,0) 86%, #faf9f5 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {/* Crisp mobile/tablet architectural image */}
          <div className="mb-8 overflow-hidden rounded-2xl border border-[#e5dfd0] lg:hidden">
            <img
              src="/images/about-community.jpg"
              alt="Kolhapur heritage civic landmark and municipal initiatives across Maharashtra"
              className="aspect-[16/10] w-full object-cover object-[center_22%]"
            />
          </div>

          <div className="min-w-0 max-w-lg">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
              WHO WE ARE
            </p>
            <h2 className="mt-1.5 break-words text-[clamp(1.5rem,5vw,2.25rem)] font-extrabold tracking-tight text-[#142218]">
              Divyaswapn Foundation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3a493e] sm:text-[15.5px]">
              {FOUNDATION_PROFILE.whoWeAre}
            </p>

            {expandedStory && (
              <div className="mt-5 space-y-2.5 border-l-2 border-[#4e7a25] pl-4 text-xs leading-relaxed text-[#3e4d42]">
                <p>{FOUNDATION_PROFILE.whatWeDo}</p>
                <p>{FOUNDATION_PROFILE.knowOurWork}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 font-semibold text-[#4e7a25]">
                  <span>&bull; Swachh Bharat Mission &amp; Swachh Survekshan</span>
                  <span>&bull; Majhi Vasundhara Abhiyan</span>
                  <span>&bull; ULBs &amp; Panchayat Raj Bodies</span>
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setExpandedStory((prev) => !prev)}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-4 py-2 text-[11px] font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98] sm:px-6 sm:py-2.5 sm:text-sm"
              >
                {expandedStory ? 'Show Less' : 'What We Do →'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/partners')}
                className="inline-flex min-w-0 items-center gap-1.5 truncate whitespace-nowrap rounded-full border border-[#dcd6c4] bg-white/95 px-3.5 py-2 text-[11px] font-bold text-[#142218] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0d2316] hover:text-[#4e7a25] active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <span className="truncate">View {ESTEEMED_CLIENTS.length} Municipal Clients</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do, Vision & Mission — Interactive Editorial Focus Strip */}
      <section className="relative z-10 mx-auto w-full max-w-[1440px] bg-[#faf9f5] px-4 pb-12 pt-10 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12"
          onMouseLeave={() => setActivePillar(null)}
        >
          {[
            {
              num: '01',
              eyebrow: 'OPERATIONS & IEC',
              title: 'What We Do',
              desc: FOUNDATION_PROFILE.whatWeDo,
            },
            {
              num: '02',
              eyebrow: 'LONG-TERM HORIZON',
              title: 'Our Vision',
              desc: FOUNDATION_PROFILE.vision,
            },
            {
              num: '03',
              eyebrow: 'ATMANIRBHAR ACTION',
              title: 'Our Mission',
              desc: FOUNDATION_PROFILE.mission,
            },
          ].map((item, idx) => {
            const isFocused = activePillar === idx;
            const isDimmed = activePillar !== null && !isFocused;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setActivePillar(idx)}
                className={`relative flex flex-col border-t border-[#d8d1be] pt-6 text-left transition-opacity duration-300 ${
                  isDimmed ? 'md:opacity-50' : 'opacity-100'
                }`}
              >
                {/* Sliding architectural accent bar */}
                {isFocused && (
                  <motion.span
                    layoutId="about-pillar-bar"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute -top-px left-0 h-[2px] w-full bg-[#4e7a25]"
                  />
                )}

                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#5f7d3a]">
                    {item.eyebrow}
                  </span>
                  <span
                    className={`font-hero-display text-2xl leading-none transition-colors duration-300 ${
                      isFocused ? 'text-[#4e7a25]' : 'text-[#c3bca8]'
                    }`}
                  >
                    {item.num}
                  </span>
                </div>

                <h3 className="mt-2.5 text-xl font-extrabold tracking-tight text-[#142218]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4f5d53]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Four Core Areas — Staggered Architectural Plaques (All 4 Always Visible) */}
        <div className="mt-12 border-t border-[#e5dfd0] pt-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
                FOUR CORE AREAS
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-3xl">
                Focus Pillars Across Urban &amp; Rural Maharashtra
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/programs')}
              className="group inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#4e7a25] transition-colors hover:text-[#142218] sm:self-end"
            >
              View All Programs
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-5 md:grid-cols-2 md:gap-6">
            {CORE_AREAS.map((area, idx) => {
              const meta = CORE_AREA_META[idx] ?? CORE_AREA_META[0];
              const Icon = meta.Icon;
              const isOffsetCol = idx % 2 === 1;

              return (
                <motion.div
                  key={area.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative flex flex-col justify-between border border-[#e2dccb] bg-white p-6 text-left transition-colors duration-300 hover:border-[#4e7a25]/60 sm:p-7 ${
                    isOffsetCol ? 'md:mt-7' : ''
                  }`}
                >
                  {/* Architectural corner registration ticks on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[#4e7a25] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#4e7a25] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Icon
                          className="h-5 w-5 text-[#4e7a25] transition-transform duration-300 group-hover:scale-110"
                          strokeWidth={1.75}
                        />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d7a70]">
                          {meta.scope}
                        </span>
                      </div>
                      <span className="font-hero-display text-2xl leading-none text-[#cfc7b2] transition-colors duration-300 group-hover:text-[#4e7a25]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[#142218] sm:text-xl">
                      {area.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#4f5d53]">
                      {area.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#f0ece1] pt-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8b968d]">
                      Core Pillar 0{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/programs')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#142218] transition-colors group-hover:text-[#4e7a25]"
                    >
                      Explore Services
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Journey — Scroll-Driven S-Curve Timeline with Phase-Synced Full-Bleed Background */}
      <section
        id="growing-footprint"
        className="relative w-full overflow-clip bg-[#0d2316] text-white"
      >
        {/* Sticky Cross-Fading Background Image for Each Active Scroll Phase */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <div className="sticky top-0 h-[86vh] w-full overflow-hidden">
            {JOURNEY_PHASE_BACKGROUNDS.map((phaseBg, idx) => {
              const isCurrent = activeJourneyPhase === idx;
              return (
                <motion.img
                  key={phaseBg.year}
                  src={phaseBg.src}
                  alt=""
                  initial={false}
                  animate={{
                    opacity: isCurrent ? 0.92 : 0,
                    scale: isCurrent ? 1 : 1.04,
                  }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              );
            })}
            {/* Clean forest vignette keeping phase photos vivid & sharp while keeping white typography crisp */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #0d2316 0%, rgba(13,35,22,0.46) 18%, rgba(13,35,22,0.34) 50%, rgba(13,35,22,0.52) 82%, #0d2316 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(13,35,22,0.18) 0%, rgba(13,35,22,0.58) 85%)',
              }}
            />
          </div>
        </div>

        {/* Top Ivory Wave framing into #0d2316 */}
        <div
          className="pointer-events-none relative z-20 -mt-px w-full overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-12"
          >
            <path d="M0 0H1440V28C1080 66 420 10 0 46V0Z" fill="#faf9f5" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b2dc52] [text-shadow:0_1px_6px_rgba(0,0,0,0.5)]">
              Our Journey &bull; 2019 &ndash; 2025
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.55)] sm:text-4xl">
              Growing Field Footprint
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]">
              Scroll to trace our journey from two weekend learning centers in Kolhapur to partnering with Urban Local Bodies and communities across Maharashtra.
            </p>

            {/* Interactive Active Phase Indicator Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {JOURNEY_PHASE_BACKGROUNDS.map((phaseBg, idx) => {
                const isActive = activeJourneyPhase === idx;
                return (
                  <button
                    key={`phase-pill-${phaseBg.year}`}
                    type="button"
                    onClick={() => setActiveJourneyPhase(idx)}
                    className={`rounded-full border px-3 py-1 text-[11px] font-bold tracking-wide transition-all duration-200 active:scale-[0.97] ${
                      isActive
                        ? 'border-white/25 bg-gradient-to-r from-[#2e5a20] to-[#4e7a25] text-white shadow-xs'
                        : 'border-white/25 bg-[#0d2316]/65 text-white/90 backdrop-blur-xs hover:border-[#b2dc52]/60 hover:bg-[#0d2316]/90'
                    }`}
                  >
                    {phaseBg.phase} &middot; {phaseBg.year}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#b2dc52] [text-shadow:0_1px_6px_rgba(0,0,0,0.65)]">
              {JOURNEY_PHASE_BACKGROUNDS[activeJourneyPhase]?.label}
            </p>
          </div>

          <div className="mt-12">
            <Timeline
              items={JOURNEY_TIMELINE_ITEMS}
              variant="spacious"
              orientation="vertical"
              timestampPosition="top"
              tone="dark"
              onActiveIndexChange={setActiveJourneyPhase}
            />
          </div>
        </div>

        {/* Bottom Ivory Wave transitioning back to #faf9f5 */}
        <div
          className="pointer-events-none relative z-20 -mb-px w-full overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-12"
          >
            <path d="M0 44C420 8 1060 66 1440 24V70H0V44Z" fill="#faf9f5" />
          </svg>
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-[1440px] bg-[#faf9f5] px-4 pb-12 pt-10 sm:px-6 lg:px-8">
        {/* Governance & Statutory Standing — Full-Width 3-Column Credentials Bar */}
        <div className="border-t border-[#e5dfd0] pt-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
                GOVERNANCE &amp; COMPLIANCE
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-3xl">
                Statutory Standing &amp; Transparency
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/awards')}
              className="group inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#4e7a25] transition-colors hover:text-[#142218] sm:self-end"
            >
              View All Citations &amp; Filings
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="mt-7 grid grid-cols-1 divide-y divide-[#dfd8c5] border border-[#dfd8c5] bg-[#fcfbf8] md:grid-cols-3 md:divide-x md:divide-y-0">
            {AWARDS_LIST.filter((a) => a.category === 'Accreditation').map((cred) => (
              <div key={cred.id} className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <ShieldCheck className="h-5 w-5 text-[#4e7a25]" strokeWidth={1.75} />
                    {cred.citationNo && (
                      <span className="font-mono text-[11px] font-bold text-[#4e7a25]">
                        {cred.citationNo}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-extrabold tracking-tight text-[#142218]">
                    {cred.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4f5d53]">
                    {cred.issuer}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#efeadd] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a867c]">
                  Verified Standing &bull; {cred.year}
                </p>
              </div>
            ))}

            <div className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <FileCheck2 className="h-5 w-5 text-[#4e7a25]" strokeWidth={1.75} />
                  <span className="font-mono text-[11px] font-bold text-[#4e7a25]">
                    AUDITED MIS
                  </span>
                </div>
                <h3 className="mt-4 text-base font-extrabold tracking-tight text-[#142218]">
                  Annual Audited Filings &amp; Documentation
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4f5d53]">
                  Swachh Survekshan &amp; Majhi Vasundhara statutory reporting and audited utilization.
                </p>
              </div>
              <p className="mt-4 border-t border-[#efeadd] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a867c]">
                Public-Grant &amp; CSR Ready
              </p>
            </div>
          </div>
        </div>

        {/* Institutional Footprint — Header aligned with page grid */}
        <div className="mt-14 border-t border-[#e5dfd0] pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
                INSTITUTIONAL FOOTPRINT
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-3xl">
                {CLIENTELE_LOGOS.length} Partnered ULBs &amp; Civic Bodies
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('/partners')}
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#142218] transition-colors hover:text-[#4e7a25]"
              >
                View All {ESTEEMED_CLIENTS.length} Clients
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/our-reach')}
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#4e7a25] transition-colors hover:text-[#142218]"
              >
                Explore Our Reach
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Dual-Track Interactive Marquee — Edge to Edge */}
      <section className="relative z-10 w-full overflow-hidden bg-[#faf9f5] pb-12 pt-4">
        <div className="space-y-4 py-2">
          {/* Track 1 — Leftward Infinite Loop */}
          <div className="group flex overflow-hidden py-0.5">
            {[0, 1].map((dup) => (
              <div
                key={`t1-track-${dup}`}
                aria-hidden={dup === 1}
                className="animate-marquee-left flex shrink-0 gap-4 pr-4 group-hover:[animation-play-state:paused]"
              >
                {[...CLIENTELE_LOGOS.slice(0, 10), ...CLIENTELE_LOGOS.slice(0, 10)].map(
                  (client, idx) => (
                    <button
                      key={`${client.id}-t1-${dup}-${idx}`}
                      type="button"
                      tabIndex={dup === 1 ? -1 : 0}
                      onClick={() =>
                        client.mapDistrictId
                          ? onNavigate('/our-reach', `district=${client.mapDistrictId}`)
                          : onNavigate('/partners')
                      }
                      className="flex shrink-0 items-center gap-3.5 rounded-2xl border border-[#dfd8c5] bg-white px-4 py-3 text-left transition-colors hover:border-[#4e7a25]"
                    >
                      <img
                        src={client.src}
                        alt={client.alt}
                        loading="eager"
                        decoding="async"
                        className="h-10 w-10 shrink-0 object-contain"
                      />
                      <div>
                        <p className="whitespace-nowrap text-sm font-bold text-[#142218]">
                          {client.alt}
                        </p>
                        <p className="mt-0.5 whitespace-nowrap text-xs font-medium text-[#5d6b60]">
                          {client.region} &middot; {client.type}
                        </p>
                      </div>
                    </button>
                  ),
                )}
              </div>
            ))}
          </div>

          {/* Track 2 — Rightward Infinite Loop */}
          <div className="group flex overflow-hidden py-0.5">
            {[0, 1].map((dup) => (
              <div
                key={`t2-track-${dup}`}
                aria-hidden={dup === 1}
                className="animate-marquee-right flex shrink-0 gap-4 pr-4 group-hover:[animation-play-state:paused]"
              >
                {[...CLIENTELE_LOGOS.slice(10), ...CLIENTELE_LOGOS.slice(10)].map(
                  (client, idx) => (
                    <button
                      key={`${client.id}-t2-${dup}-${idx}`}
                      type="button"
                      tabIndex={dup === 1 ? -1 : 0}
                      onClick={() =>
                        client.mapDistrictId
                          ? onNavigate('/our-reach', `district=${client.mapDistrictId}`)
                          : onNavigate('/partners')
                      }
                      className="flex shrink-0 items-center gap-3.5 rounded-2xl border border-[#dfd8c5] bg-[#fcfbf8] px-4 py-3 text-left transition-colors hover:border-[#4e7a25] hover:bg-white"
                    >
                      <img
                        src={client.src}
                        alt={client.alt}
                        loading="eager"
                        decoding="async"
                        className="h-10 w-10 shrink-0 object-contain"
                      />
                      <div>
                        <p className="whitespace-nowrap text-sm font-bold text-[#142218]">
                          {client.alt}
                        </p>
                        <p className="mt-0.5 whitespace-nowrap text-xs font-medium text-[#5d6b60]">
                          {client.region} &middot; {client.type}
                        </p>
                      </div>
                    </button>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
