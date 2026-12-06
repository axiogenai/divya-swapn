import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NumberTicker } from '@/components/motion/number-ticker';
import { SubpageHero } from '@/components/SubpageHero';
import { IMPACT_PAGE_KPI, JOURNEY_MILESTONES } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

const ACTION_GALLERY = [
  { src: '/images/impact-planting.jpg', caption: 'School Sapling Drive, Kolhapur', district: 'Kolhapur' },
  { src: '/images/program-education.jpg', caption: 'Rural Learning & Skilling Sessions', district: 'Vita Municipal Hub' },
  { src: '/images/project-health.jpg', caption: 'Preventive Health & Hygiene Outreach', district: 'Sangli Cluster' },
  { src: '/images/project-waste.jpg', caption: 'Swachh Bharat Segregation Drives', district: 'Nanded & Buldhana' },
];

export function ImpactPage({
  onNavigate,
}: {
  onNavigate?: (to: RoutePath, query?: string) => void;
}) {
  const [selectedYear, setSelectedYear] = useState(JOURNEY_MILESTONES[3].year);
  const activeMilestone =
    JOURNEY_MILESTONES.find((m) => m.year === selectedYear) ?? JOURNEY_MILESTONES[0];

  const stepOffsets = ['md:mt-20', 'md:mt-12', 'md:mt-5', 'md:mt-0'];

  return (
    <div className="bg-[#faf9f5]">
      <SubpageHero
        title="Our Impact"
        subtitle="Small Steps. Big Difference across urban and rural Maharashtra."
        image="/images/impact-planting.jpg"
        imageAlt="Children planting trees together"
      />

      {/* Open Monumental Reach Sweep (Zero Card Boxes) */}
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8 sm:pt-12 lg:px-10">
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 border-b border-[#e5dfd0] pb-10 sm:grid-cols-4">
          {IMPACT_PAGE_KPI.map((item) => (
            <div key={item.id} className="text-left">
              <div className="text-3xl font-extrabold tracking-tight text-[#142218] sm:text-4xl">
                <NumberTicker value={item.value} suffix={item.suffix} startOnView={false} />
              </div>
              <p className="mt-1.5 text-xs font-medium text-[#536257] sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Open Rising Trajectory Canvas — Zero Enclosing White Card */}
        <div className="py-12 sm:py-16">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
                2019 &ndash; 2025 Trajectory
              </p>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#142218]">
                Growing Field Footprint
              </h2>
            </div>
            <p className="text-xs font-semibold text-[#5b6c5f]">
              Select any year node along the curve
            </p>
          </div>

          <div className="relative mt-10 pt-2">
            {/* Rising botanical trail SVG */}
            <svg
              viewBox="0 0 1000 120"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-10 top-6 hidden h-24 w-[calc(100%-5rem)] md:block"
              aria-hidden="true"
            >
              <path
                d="M20 104L340 66L660 36L975 10"
                stroke="#6b9937"
                strokeWidth="2.4"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
              <path
                d="M962 4L978 10L966 22"
                stroke="#6b9937"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-2 gap-6 md:grid-cols-4">
              {JOURNEY_MILESTONES.map((milestone, idx) => {
                const active = milestone.year === selectedYear;
                return (
                  <button
                    key={milestone.year}
                    type="button"
                    onClick={() => setSelectedYear(milestone.year)}
                    className={`group flex flex-col items-start text-left transition-all ${stepOffsets[idx]}`}
                  >
                    <span
                      className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 text-xs font-extrabold transition-colors ${
                        active
                          ? 'bg-[#0d2316] text-[#b2dc52]'
                          : 'bg-[#ebe6d7] text-[#142218] group-hover:bg-[#d8e1c8]'
                      }`}
                    >
                      {milestone.year}
                    </span>
                    <span
                      className={`mt-3 text-base font-extrabold transition-colors ${
                        active ? 'text-[#4e7a25]' : 'text-[#394a3e] group-hover:text-[#142218]'
                      }`}
                    >
                      {milestone.title}
                    </span>
                    <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#64746a]">
                      {milestone.metric}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Editorial Narrative Underneath */}
          <div className="mt-10 border-t border-[#e5dfd0] pt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMilestone.year}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="grid items-baseline gap-4 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
                    Milestone {activeMilestone.year}
                  </p>
                  <p className="mt-1 font-hero-display text-3xl text-[#142218]">
                    {activeMilestone.metric}
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <p className="font-editorial text-xl font-semibold italic leading-relaxed text-[#2b3a30] sm:text-2xl">
                    &ldquo;{activeMilestone.summary}&rdquo;
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Asymmetric Mosaic Gallery — Zero White Card Wrappers */}
        <div className="border-t border-[#e5dfd0] pt-12">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
                Field Visuals
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#142218] sm:text-3xl">
                Impact in Action
              </h2>
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="self-start text-xs font-bold text-[#4e7a25] hover:text-[#142218] sm:self-end"
              >
                Open Full Archive &rarr;
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Tall left featured visual */}
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-[26px] bg-[#ebe7da]">
                <img
                  src={ACTION_GALLERY[0].src}
                  alt={ACTION_GALLERY[0].caption}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                {ACTION_GALLERY[0].district}
              </p>
              <p className="mt-0.5 text-base font-extrabold text-[#142218]">
                {ACTION_GALLERY[0].caption}
              </p>
            </div>

            {/* Right asymmetric 3-photo composition */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:col-span-7">
              {ACTION_GALLERY.slice(1).map((item, idx) => (
                <div
                  key={item.caption}
                  className={idx === 2 ? 'sm:col-span-2' : ''}
                >
                  <div className="overflow-hidden rounded-2xl bg-[#ebe7da]">
                    <img
                      src={item.src}
                      alt={item.caption}
                      className={`w-full object-cover transition-transform duration-500 hover:scale-[1.03] ${
                        idx === 2 ? 'aspect-[21/9]' : 'aspect-[4/3]'
                      }`}
                    />
                  </div>
                  <p className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                    {item.district}
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#142218]">
                    {item.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Open Inline Navigation Trail at Bottom — Zero Boxed Link Cards */}
          {onNavigate && (
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5dfd0] pt-8">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5b6c5f]">
                Continue Exploring
              </span>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/map')}
                  className="text-sm font-bold text-[#142218] transition-colors hover:text-[#4e7a25]"
                >
                  Maharashtra ULB Map &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/gallery')}
                  className="text-sm font-bold text-[#142218] transition-colors hover:text-[#4e7a25]"
                >
                  Impact Gallery &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/events')}
                  className="text-sm font-bold text-[#142218] transition-colors hover:text-[#4e7a25]"
                >
                  Events &amp; Drives &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/awards')}
                  className="text-sm font-bold text-[#142218] transition-colors hover:text-[#4e7a25]"
                >
                  Awards &amp; Citations &rarr;
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
