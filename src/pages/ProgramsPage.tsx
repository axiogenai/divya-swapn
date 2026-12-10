import { useState } from 'react';
import { SubpageHero } from '@/components/SubpageHero';
import {
  ALL_PROGRAMS,
  SERVICES_CATALOG,
  type ProgramCategory,
  type ProgramItem,
} from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface ProgramsPageProps {
  onSelectProgram: (program: ProgramItem) => void;
  onNavigate: (to: RoutePath, query?: string) => void;
}

const CATEGORIES: ('All' | ProgramCategory)[] = [
  'All',
  'Education',
  'Healthcare',
  'Environment',
  'Community',
];

export function ProgramsPage({ onSelectProgram, onNavigate }: ProgramsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProgramCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? ALL_PROGRAMS
      : ALL_PROGRAMS.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <SubpageHero
        title="Our Programs"
        subtitle="Focused efforts for a stronger and healthier society."
        image="/images/project-workshops.jpg"
        imageAlt="Students participating in a rural learning workshop"
      />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
              6 CORE INITIATIVES
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#142218]">
              Explore Program Areas
            </h2>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap border-b border-[#e5e2d5] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 border-b-2 pb-1 text-[11.5px] font-bold transition-all duration-200 active:scale-[0.97] sm:text-sm ${
                    active
                      ? 'border-[#0d2316] text-[#142218]'
                      : 'border-transparent text-[#5b6c5f] hover:text-[#4e7a25]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Staggered Magazine Spread — Zero Stacked List & Zero Box Cards */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-12">
          {filtered.map((program, idx) => {
            const spanClasses = [
              'md:col-span-7',
              'md:col-span-5',
              'md:col-span-5',
              'md:col-span-7',
              'md:col-span-6',
              'md:col-span-6',
            ];
            const colSpan =
              filtered.length === 1
                ? 'md:col-span-8'
                : spanClasses[idx % spanClasses.length];
            const isWide = colSpan.includes('col-span-7') || colSpan.includes('col-span-8');

            return (
              <div
                key={program.id}
                onClick={() => onSelectProgram(program)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProgram(program);
                  }
                }}
                role="button"
                tabIndex={0}
                className={`group flex min-w-0 cursor-pointer flex-col text-left ${colSpan}`}
              >
                <div className="overflow-hidden rounded-[26px] bg-[#ebe7da]">
                  <img
                    src={program.image}
                    alt={program.title}
                    className={`w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] ${
                      isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  />
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
                        {program.category} &middot; {program.locations}
                      </span>
                      <span className="text-xs font-semibold text-[#536257]">
                        {program.beneficiaries}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#142218] transition-colors group-hover:text-[#4e7a25] sm:text-2xl">
                      {program.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#4f5d53]">
                      {program.shortDesc}
                    </p>
                  </div>

                  <span className="mt-3 inline-flex items-center text-xs font-bold text-[#4e7a25] transition-transform duration-200 group-hover:translate-x-1">
                    Explore Program &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Open 3-Column Typographic Field Capabilities Index (Zero Box Cards & Zero Stacked List) */}
        <div className="mt-16 pt-8">
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
                OUR SERVICES &amp; FIELD CAPABILITIES
              </p>
              <h2 className="mt-1 break-words text-[clamp(1.35rem,4.5vw,2rem)] font-extrabold text-[#142218]">
                Sanitation Consultancy, IEC &amp; Municipal Delivery
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/partners')}
              className="self-start text-xs font-bold text-[#4e7a25] hover:text-[#142218] sm:self-end"
            >
              View 11 Municipal Clients &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_CATALOG.map((service) => (
              <div
                key={service.id}
                className="border-t border-[#d8d1be] pt-5 text-left"
              >
                <h3 className="text-base font-extrabold leading-snug text-[#142218] sm:text-lg">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4f5d53]">
                  {service.summary}
                </p>
                {service.deliverables && (
                  <p className="mt-3 text-xs font-medium leading-relaxed text-[#394a3e]">
                    <span className="font-bold text-[#5f7d3a]">Activities: </span>
                    {service.deliverables.join(' · ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Dark Forest CTA Banner */}
      <section className="relative overflow-clip bg-[#0d2316] py-16 text-center text-white">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -mt-px overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-14"
          >
            <path d="M0 0H1440V26C1060 66 400 10 0 46V0Z" fill="#faf9f5" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-2xl px-6 pt-4">
          <h2 className="break-words text-[clamp(1.35rem,4.5vw,1.875rem)] font-extrabold text-white">
            Together for a Better Tomorrow
          </h2>
          <p className="mt-2 text-sm text-white/85">
            Every contribution funds textbooks, diagnostic camps, and green campuses.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/get-involved', 'tab=donate')}
            className="mt-5 rounded-full border border-white/20 bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
          >
            Support Our Programs &rarr;
          </button>
        </div>
      </section>
    </div>
  );
}
