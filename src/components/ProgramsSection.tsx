import { useState } from 'react';
import { PROGRAMS, type ProgramItem } from '@/data/foundationData';

interface ProgramsSectionProps {
  onSelectProgram: (program: ProgramItem) => void;
  onViewAllPrograms: () => void;
}

export function ProgramsSection({
  onSelectProgram,
  onViewAllPrograms,
}: ProgramsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="programs"
      className="mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8 sm:pb-24 sm:pt-10 lg:px-10"
    >
      {/* Editorial Section Intro */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
            What We Do
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#142218] sm:text-[2.45rem]">
            Four Core Pillars of Action
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4f5d53] sm:text-[15px]">
            Rooted in Health &amp; Sanitation, Education, Environment, and Urban
            &amp; Rural Development across Maharashtra.
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAllPrograms}
          className="inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#142218] transition-colors hover:text-[#4e7a25] sm:self-end"
        >
          View All Programs &amp; Services &rarr;
        </button>
      </div>

      {/* Expanding Photographic Showcase Panels (Desktop) + Rich Full-Bleed Banners (Mobile) */}
      <div className="mt-9 flex flex-col gap-4 lg:h-[470px] lg:flex-row lg:gap-3.5">
        {PROGRAMS.map((program, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={program.id}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => onSelectProgram(program)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProgram(program);
                }
              }}
              role="button"
              tabIndex={0}
              className={`group relative cursor-pointer overflow-hidden rounded-[24px] bg-[#0d2316] text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? 'h-[300px] sm:h-[340px] lg:h-full lg:flex-[2.4]'
                  : 'h-[210px] sm:h-[240px] lg:h-full lg:flex-1'
              }`}
            >
              {/* Crisp Unobstructed Field Photography */}
              <img
                src={program.image}
                alt={program.title}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out ${
                  isActive
                    ? 'scale-100 brightness-95'
                    : 'scale-[1.03] brightness-75 saturate-90 group-hover:scale-[1.05] group-hover:brightness-90'
                }`}
              />

              {/* Rich Deep Botanical Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: isActive
                    ? 'linear-gradient(180deg, rgba(13,35,22,0.06) 0%, rgba(13,35,22,0.28) 42%, rgba(13,35,22,0.94) 100%)'
                    : 'linear-gradient(180deg, rgba(13,35,22,0.12) 0%, rgba(13,35,22,0.48) 55%, rgba(13,35,22,0.94) 100%)',
                }}
              />

              {/* Bottom Narrative Overlay — Maximum Contrast, Unobstructed Upper Photo */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-white sm:p-6">
                <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#b2dc52]">
                  {program.category}
                </span>

                <h3
                  className={`font-extrabold leading-tight tracking-tight transition-all duration-300 ${
                    isActive
                      ? 'text-2xl sm:text-[1.7rem]'
                      : 'text-lg sm:text-xl'
                  }`}
                >
                  {program.title}
                </h3>

                {isActive ? (
                  <div className="mt-2.5 space-y-3">
                    <p className="max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
                      {program.shortDesc}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <span className="text-[11px] font-semibold text-[#d7ebb0]">
                        {program.beneficiaries} &middot; {program.locations}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-[#b2dc52] px-4 py-1.5 text-xs font-bold text-[#102417] transition-transform duration-200 group-hover:translate-x-0.5">
                        Explore Pillar &rarr;
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="mt-1.5 text-xs font-semibold text-white/75 lg:hidden">
                    {program.beneficiaries}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
