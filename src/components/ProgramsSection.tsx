import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { PROGRAMS, type ProgramItem } from '@/data/foundationData';
import { useLanguage } from '@/lib/useLanguage';

interface ProgramsSectionProps {
  onSelectProgram: (program: ProgramItem) => void;
  onViewAllPrograms: () => void;
}

export function ProgramsSection({
  onSelectProgram,
  onViewAllPrograms,
}: ProgramsSectionProps) {
  const isMr = useLanguage() === 'mr';
  const [activeIndex, setActiveIndex] = useState(0);
  const [pausedUntil, setPausedUntil] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });

  useEffect(() => {
    if (!isInView) return;
    const isTouchViewport =
      typeof window !== 'undefined' && window.innerWidth < 1024;
    if (!isTouchViewport) return;

    const timer = window.setInterval(() => {
      if (Date.now() < pausedUntil) return;
      setActiveIndex((prev) => (prev + 1) % PROGRAMS.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isInView, pausedUntil]);

  return (
    <motion.section
      ref={sectionRef}
      id="programs"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-6 sm:px-6 sm:pb-24 sm:pt-10 lg:px-8"
    >
      {/* Editorial Section Intro */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div translate={isMr ? 'no' : undefined} className={isMr ? 'notranslate min-w-0' : 'min-w-0'}>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
            {isMr ? 'आमचे काम' : 'What We Do'}
          </p>
          <h2 className="mt-1.5 break-words text-[clamp(1.5rem,4.5vw,2.45rem)] font-extrabold tracking-tight text-[#142218]">
            {isMr ? 'आमच्या कामाचे चार मुख्य भाग' : 'Four Core Pillars of Action'}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4f5d53] sm:text-[15px]">
            {isMr
              ? 'महाराष्ट्रातील आरोग्य व स्वच्छता, शिक्षण, पर्यावरण आणि शहर-गाव विकासासाठी आमचे काम.'
              : 'Rooted in Health & Sanitation, Education, Environment, and Urban & Rural Development across Maharashtra.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAllPrograms}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#dcd6c4] bg-white px-5 py-2.5 text-xs font-bold text-[#142218] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4e7a25] hover:text-[#4e7a25] active:scale-[0.98] sm:self-end sm:text-sm"
        >
          View All Programs &amp; Services
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      {/* Expanding Photographic Showcase Panels (Desktop) + Rich Full-Bleed Banners (Mobile) */}
      <div className="mt-8 flex flex-col gap-4 lg:h-[500px] lg:flex-row lg:gap-4">
        {PROGRAMS.map((program, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={program.id}
              onMouseEnter={() => {
                setPausedUntil(Date.now() + 6000);
                setActiveIndex(idx);
              }}
              onFocus={() => {
                setPausedUntil(Date.now() + 6000);
                setActiveIndex(idx);
              }}
              onClick={() => {
                if (!isActive && window.innerWidth < 1024) {
                  setPausedUntil(Date.now() + 6000);
                  setActiveIndex(idx);
                  return;
                }
                onSelectProgram(program);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProgram(program);
                }
              }}
              role="button"
              tabIndex={0}
              className={`group relative cursor-pointer overflow-hidden rounded-[24px] bg-[#0d2316] text-left transition-[height,flex] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99] ${
                isActive
                  ? 'h-[350px] sm:h-[370px] lg:h-full lg:flex-[2.4]'
                  : 'h-[190px] sm:h-[220px] lg:h-full lg:flex-1'
              }`}
            >
              {/* Crisp Unobstructed Field Photography */}
              <img
                src={program.image}
                alt={program.title}
                loading="lazy"
                decoding="async"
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

              {/* Bottom Narrative Overlay — Maximum Contrast */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-white sm:p-6">
                <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#b2dc52]">
                  {program.category}
                </span>

                <h3
                  className={`break-words font-extrabold leading-tight tracking-tight transition-all duration-300 ${
                    isActive
                      ? 'text-[clamp(1.25rem,4.2vw,1.7rem)]'
                      : 'text-[clamp(1.05rem,3.5vw,1.25rem)]'
                  }`}
                >
                  {program.title}
                </h3>

                <AnimatePresence mode="wait">
                  {isActive ? (
                    <motion.div
                      key={`${program.id}-active`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-2 space-y-2.5 sm:mt-2.5 sm:space-y-3"
                    >
                      <p className="max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
                        {program.shortDesc}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1 sm:gap-3">
                        <span className="text-[11px] font-semibold text-[#d7ebb0]">
                          {program.beneficiaries} &middot; {program.locations}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProgram(program);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-4 py-1.5 text-xs font-bold text-white transition-all duration-200 group-hover:translate-x-0.5 group-hover:from-[#264b1a] group-hover:via-[#42691e] group-hover:to-[#507b25]"
                        >
                          Explore Pillar
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.p
                      key={`${program.id}-idle`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-1.5 text-xs font-semibold text-white/75 lg:hidden"
                    >
                      {program.beneficiaries} &middot; Tap to expand
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
