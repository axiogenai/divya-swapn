import { useState } from 'react';
import { Award, Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { AwardItem } from '@/data/foundationData';

interface AwardMorphCardProps {
  award: AwardItem;
  copied: boolean;
  onCopyCitation: (award: AwardItem) => void;
  onInspect: (award: AwardItem) => void;
}

const CATEGORY_IMAGES: Record<AwardItem['category'], string> = {
  Government: '/images/program-education.jpg',
  Accreditation: '/images/partners-handshake.jpg',
  Environment: '/images/program-environment.jpg',
  'CSR & Civic': '/images/about-community.jpg',
};

export function AwardMorphCard({
  award,
  copied,
  onCopyCitation,
  onInspect,
}: AwardMorphCardProps) {
  const [isMorphed, setIsMorphed] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);

  const slides = [
    { label: 'Overview', text: award.summary },
    ...award.highlights.map((h, i) => ({ label: `Highlight 0${i + 1}`, text: h })),
  ];
  const currentSlide = slides[slideIdx % slides.length];
  const bgImage = CATEGORY_IMAGES[award.category] ?? '/images/program-community.jpg';
  const shortLocation = award.location.split(',')[0].split('/')[0].trim();

  return (
    <article
      onMouseEnter={() => setIsMorphed(true)}
      onMouseLeave={() => {
        setIsMorphed(false);
        setSlideIdx(0);
      }}
      className="relative h-[348px] w-full overflow-hidden rounded-3xl"
    >
      <AnimatePresence mode="wait" initial={false}>
        {!isMorphed ? (
          /* Resting State: Atmospheric Full-Bleed Certificate Plaque (Image 1) */
          <motion.div
            key="plaque"
            initial={{ opacity: 0.85, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.85, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIsMorphed(true)}
            className="relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl bg-[#142218] p-5 text-white shadow-[0_20px_48px_-22px_rgba(13,35,22,0.4)]"
          >
            <img
              src={bgImage}
              alt={award.title}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/88 via-black/45 to-transparent"
            />

            {/* Top-Right Modern Prestige Seal */}
            <div className="relative z-10 flex justify-end">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onInspect(award);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e5d8b8] bg-[#f7f2e4]/95 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5c4416] shadow-[0_6px_16px_-6px_rgba(20,34,24,0.2)] backdrop-blur-md transition-all hover:bg-[#fbf7ec]"
              >
                <Award className="h-3.5 w-3.5 text-[#b58025]" strokeWidth={2} />
                Verified Honor
              </button>
            </div>

            {/* Bottom Side: Name, Date & Location Only */}
            <div className="relative z-10">
              <h2 className="line-clamp-2 font-serif text-lg font-semibold leading-snug tracking-tight text-white">
                {award.title}
              </h2>

              <div className="mt-3 grid grid-cols-3 divide-x divide-white/25 border-t border-white/20 pt-2.5">
                <div className="pr-2.5">
                  <p className="font-mono text-xs font-bold tabular-nums text-white">
                    {award.year}
                  </p>
                  <p className="mt-0.5 text-[10px] text-white/75">Date</p>
                </div>
                <div className="px-2.5">
                  <p className="truncate text-xs font-bold text-white">
                    {shortLocation}
                  </p>
                  <p className="mt-0.5 text-[10px] text-white/75">Location</p>
                </div>
                <div className="pl-2.5">
                  <p className="truncate text-xs font-bold text-white">
                    {award.category}
                  </p>
                  <p className="mt-0.5 text-[10px] text-white/75">Category</p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Hover / Morphed State: Expanded White Reading Card (Image 2) */
          <motion.div
            key="morphed"
            initial={{ opacity: 0.88, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.88, y: 4 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-full w-full flex-col justify-between rounded-3xl border border-[#dfd8c5] bg-white p-3.5 shadow-[0_22px_50px_-20px_rgba(20,34,24,0.2)]"
          >
            {/* Top Shrunk Banner with Slide Navigation */}
            <div>
              <div className="relative h-24 w-full overflow-hidden rounded-2xl bg-[#142218]">
                <img
                  src={bgImage}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                />
                <div className="absolute inset-0 flex items-center justify-between px-2.5">
                  <button
                    type="button"
                    aria-label="Previous award highlight"
                    onClick={() =>
                      setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-xs transition-colors hover:bg-black/50"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>

                  <span className="rounded-full border border-white/25 bg-black/35 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
                    {currentSlide.label}
                  </span>

                  <button
                    type="button"
                    aria-label="Next award highlight"
                    onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-xs transition-colors hover:bg-black/50"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Pagination Dots */}
                <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
                  {slides.map((s, idx) => (
                    <span
                      key={s.label}
                      className={`h-1.5 w-1.5 rounded-full transition-all ${
                        idx === slideIdx % slides.length
                          ? 'bg-white'
                          : 'bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Morphed Award Details */}
              <div className="px-1.5 pt-3">
                <h2 className="line-clamp-2 font-serif text-base font-semibold leading-snug text-[#142218]">
                  {award.title}
                </h2>
                <p className="mt-0.5 truncate text-[11px] font-medium text-[#5d6b60]">
                  {award.issuer}
                </p>
                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#455449]">
                  {currentSlide.text}
                </p>
              </div>
            </div>

            {/* Bottom Metrics + Action Pill */}
            <div className="flex items-center justify-between gap-2 border-t border-[#efeadd] px-1.5 pt-2.5">
              <div className="flex items-center gap-3">
                <div>
                  <p className="font-mono text-xs font-bold tabular-nums text-[#142218]">
                    {award.year}
                  </p>
                  <p className="text-[10px] text-[#6a766d]">Date</p>
                </div>
                <div className="h-5 w-px bg-[#e6e0cf]" />
                <button
                  type="button"
                  onClick={() => onCopyCitation(award)}
                  className="text-left transition-colors hover:text-[#4e7a25]"
                  title="Copy citation ID"
                >
                  <p className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#142218]">
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#4e7a25]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#6a766d]" />
                        ID
                      </>
                    )}
                  </p>
                  <p className="block max-w-[76px] truncate text-[10px] text-[#6a766d]">
                    {shortLocation}
                  </p>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onInspect(award)}
                className="shrink-0 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
              >
                Inspect Citation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
