import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NumberTicker } from '@/components/motion/number-ticker';
import { SubpageHero } from '@/components/SubpageHero';
import { ALL_PROGRAMS, ALL_PROJECTS, IMPACT_PAGE_KPI } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

const ACTION_GALLERY = [
  { src: '/images/impact-planting.jpg', caption: 'School Sapling Drive, Kolhapur', district: 'Kolhapur' },
  { src: '/images/program-education.jpg', caption: 'Rural Learning & Skilling Sessions', district: 'Vita Municipal Hub' },
  { src: '/images/project-health.jpg', caption: 'Preventive Health & Hygiene Outreach', district: 'Sangli Cluster' },
  { src: '/images/project-waste.jpg', caption: 'Swachh Bharat Segregation Drives', district: 'Nanded & Buldhana' },
];

const SECTOR_FILTERS = [
  { id: 'All', label: 'All' },
  { id: 'Education', label: 'Education' },
  { id: 'Healthcare', label: 'Health & Sanitation' },
  { id: 'Environment', label: 'Environment' },
  { id: 'Community', label: 'Community' },
] as const;

type SectorFilter = (typeof SECTOR_FILTERS)[number]['id'];

const COMBINED_OUTCOMES = [
  ...ALL_PROJECTS.map((p) => ({
    id: `proj-${p.id}`,
    title: p.title,
    category: p.category,
    displayCategory: p.category === 'Healthcare' ? 'Health & Sanitation' : p.category,
    location: p.location,
    summary: p.summary,
    metric: p.impactMetric,
    href: `/projects/${p.id}` as RoutePath,
  })),
  ...ALL_PROGRAMS.map((prog) => ({
    id: `prog-${prog.id}`,
    title: prog.title,
    category: prog.category,
    displayCategory: prog.category === 'Healthcare' ? 'Health & Sanitation' : prog.category,
    location: prog.locations,
    summary: prog.shortDesc,
    metric: prog.beneficiaries,
    href: `/programs/${prog.id}` as RoutePath,
  })),
];

export function ImpactPage({
  onNavigate,
}: {
  onNavigate?: (to: RoutePath, query?: string) => void;
}) {
  const [sector, setSector] = useState<SectorFilter>('All');

  const filteredOutcomes =
    sector === 'All'
      ? COMBINED_OUTCOMES.slice(0, 6)
      : COMBINED_OUTCOMES.filter((item) => item.category === sector);

  return (
    <div className="bg-[#faf9f5]">
      <SubpageHero
        title="Our Impact"
        subtitle="Verified field outcomes across urban local bodies, rural schools, and community clusters in Maharashtra."
        image="/images/impact-planting.jpg"
        imageAlt="Children planting trees together"
      />

      {/* 1. Architectural Reach Ledger */}
      <section className="border-b border-[#e5dfd0] bg-[#fcfbf8]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
                VERIFIED OUTCOMES &bull; 2019 &ndash; 2025
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-3xl">
                Statewide Field Footprint
              </h2>
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/our-reach')}
                className="group inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#4e7a25] transition-colors hover:text-[#142218] sm:self-end"
              >
                Explore Our Reach
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 divide-y divide-[#e5dfd0] border-y border-[#e5dfd0] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {IMPACT_PAGE_KPI.map((item, idx) => (
              <div
                key={item.id}
                className={`py-7 text-left ${
                  idx === 0 ? 'sm:pr-6' : idx === 3 ? 'sm:pl-6' : 'sm:px-6'
                } ${idx % 2 === 1 ? 'pl-6 sm:pl-6' : 'pr-4'}`}
              >
                <div className="font-hero-display text-[clamp(1.75rem,7vw,3.1rem)] leading-none tracking-tight text-[#142218]">
                  <NumberTicker value={item.value} suffix={item.suffix} startOnView={false} />
                </div>
                <p className="mt-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Sector Outcomes Ledger */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e5dfd0] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
              PROGRAM OUTCOMES
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-3xl">
              Measurable Change by Sector
            </h2>
          </div>

          {/* Minimalist Sliding Underline Filter */}
          <div
            role="tablist"
            aria-label="Filter impact by sector"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {SECTOR_FILTERS.map((tab) => {
              const isActive = sector === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSector(tab.id)}
                  className={`relative pb-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'text-[#142218]'
                      : 'text-[#6e7a70] hover:text-[#142218]'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="impact-sector-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#4e7a25]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={sector}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="divide-y divide-[#e5dfd0] border-b border-[#e5dfd0]"
          >
            {filteredOutcomes.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => onNavigate?.(item.href)}
                role={onNavigate ? 'button' : undefined}
                tabIndex={onNavigate ? 0 : undefined}
                onKeyDown={(e) => {
                  if (onNavigate && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onNavigate(item.href);
                  }
                }}
                className={`group grid grid-cols-1 items-baseline gap-3 py-6 transition-colors md:grid-cols-12 md:gap-6 ${
                  onNavigate ? 'cursor-pointer hover:bg-[#fcfbf8]' : ''
                }`}
              >
                <div className="flex min-w-0 items-baseline gap-3 md:col-span-4">
                  <span className="font-mono text-[11px] font-bold text-[#8c968e]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="break-words text-base font-extrabold tracking-tight text-[#142218] transition-colors group-hover:text-[#4e7a25] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 break-words font-mono text-[10px] uppercase tracking-[0.12em] text-[#6d7a70]">
                      {item.displayCategory} &bull; {item.location}
                    </p>
                  </div>
                </div>

                <p className="min-w-0 break-words text-sm leading-relaxed text-[#4f5d53] md:col-span-5">
                  {item.summary}
                </p>

                <div className="flex min-w-0 items-center justify-between gap-3 md:col-span-3 md:justify-end">
                  <span className="font-mono text-xs font-bold text-[#4e7a25]">
                    {item.metric}
                  </span>
                  {onNavigate && (
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8c968e] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#142218]" />
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* 3. Field Visuals — Clean Editorial Mosaic */}
        <div className="pt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
                FIELD VISUALS
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-3xl">
                Impact in Action
              </h2>
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="group inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#4e7a25] transition-colors hover:text-[#142218] sm:self-end"
              >
                Open Full Archive
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Tall left featured visual */}
            <div className="group min-w-0 md:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#e5dfd0] bg-[#ebe7da]">
                <img
                  src={ACTION_GALLERY[0].src}
                  alt={ACTION_GALLERY[0].caption}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0d2316]/80 via-[#0d2316]/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#b2dc52]">
                    {ACTION_GALLERY[0].district}
                  </p>
                  <p className="mt-0.5 text-base font-extrabold">
                    {ACTION_GALLERY[0].caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Right asymmetric 3-photo composition */}
            <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-7">
              {ACTION_GALLERY.slice(1).map((item, idx) => (
                <div
                  key={item.caption}
                  className={`group ${idx === 2 ? 'sm:col-span-2' : ''}`}
                >
                  <div className="relative overflow-hidden rounded-2xl border border-[#e5dfd0] bg-[#ebe7da]">
                    <img
                      src={item.src}
                      alt={item.caption}
                      className={`w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                        idx === 2 ? 'aspect-[21/9]' : 'aspect-[4/3]'
                      }`}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d2316]/80 via-[#0d2316]/25 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#b2dc52]">
                        {item.district}
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Continue Exploring Trail */}
          {onNavigate && (
            <div className="mt-14 flex flex-col gap-4 border-t border-[#e5dfd0] pt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#5b6c5f]">
                Continue Exploring
              </span>
              <div className="grid w-full grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:w-auto sm:flex-wrap sm:gap-x-8">
                <button
                  type="button"
                  onClick={() => onNavigate('/our-reach')}
                  className="truncate text-left text-[13px] font-bold text-[#142218] transition-colors hover:text-[#4e7a25] sm:text-sm"
                >
                  Explore Our Reach &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/gallery')}
                  className="truncate text-left text-[13px] font-bold text-[#142218] transition-colors hover:text-[#4e7a25] sm:text-sm"
                >
                  Impact Gallery &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/events')}
                  className="truncate text-left text-[13px] font-bold text-[#142218] transition-colors hover:text-[#4e7a25] sm:text-sm"
                >
                  Events &amp; Drives &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/awards')}
                  className="truncate text-left text-[13px] font-bold text-[#142218] transition-colors hover:text-[#4e7a25] sm:text-sm"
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
