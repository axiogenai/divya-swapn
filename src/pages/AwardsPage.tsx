import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { AwardMorphCard } from '@/components/ui/award-morph-card';
import { SubpageGradientHero } from '@/components/SubpageGradientHero';
import { GradientPatternOverlay } from '@/components/GradientPatternOverlay';
import { NumberTicker } from '@/components/motion/number-ticker';
import { AWARDS_LIST, type AwardItem } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface AwardsPageProps {
  onNavigate?: (to: RoutePath, query?: string) => void;
}

type AwardFilter = 'All' | AwardItem['category'];

const AWARD_FILTERS: AwardFilter[] = [
  'All',
  'Government',
  'CSR & Civic',
  'Environment',
  'Accreditation',
];

const RECOGNITION_LEDGER = [
  {
    index: '01',
    kicker: 'Distinctions',
    value: 6,
    suffix: '+',
    caption: 'State & civic honors conferred',
  },
  {
    index: '02',
    kicker: 'Compliance',
    staticValue: '80G & 12A',
    caption: 'Approved statutory tax exemption',
  },
  {
    index: '03',
    kicker: 'Audited Outcome',
    value: 96,
    suffix: '%',
    caption: 'Girl scholar retention rate',
  },
  {
    index: '04',
    kicker: 'Field Presence',
    value: 9,
    valueSuffixText: ' Districts',
    caption: 'GPS-logged operational reach',
  },
] as const;

export function AwardsPage({ onNavigate }: AwardsPageProps) {
  const [filter, setFilter] = useState<AwardFilter>('All');
  const [activeAward, setActiveAward] = useState<AwardItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredAwards = useMemo(() => {
    if (filter === 'All') return AWARDS_LIST;
    return AWARDS_LIST.filter((a) => a.category === filter);
  }, [filter]);

  const handleCopyCitation = (item: AwardItem) => {
    navigator.clipboard?.writeText(item.citationNo).catch(() => {});
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div>
      <SubpageGradientHero
        eyebrow="Honors & Governance"
        title="Awards & Recognition"
        subtitle="Verified state honors, environmental distinctions, and statutory compliance registrations reflecting six years of transparent community work."
        badge="NITI Aayog & 80G Compliant"
      >
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('/partners')}
            className="rounded-full border border-white/20 bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
          >
            CSR &amp; Institutional Partners
          </button>
        )}
      </SubpageGradientHero>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Editorial Recognition Ledger */}
        <div className="mb-10 grid grid-cols-1 gap-y-7 border-y border-[#142218]/15 py-6 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-0 lg:py-7">
          {RECOGNITION_LEDGER.map((item, idx) => (
            <div
              key={item.index}
              className={`group min-w-0 ${
                idx > 0
                  ? 'lg:border-l lg:border-[#142218]/12 lg:pl-8'
                  : ''
              } ${idx < RECOGNITION_LEDGER.length - 1 ? 'lg:pr-8' : ''}`}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#8a826f]">
                  {item.index}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5c6a5e]">
                  {item.kicker}
                </span>
              </div>

              <div className="mt-3 font-serif text-[clamp(1.85rem,2.6vw,2.5rem)] font-normal leading-none tracking-[-0.025em] tabular-nums text-[#142218]">
                {'staticValue' in item ? (
                  item.staticValue
                ) : (
                  <>
                    <NumberTicker
                      value={item.value}
                      suffix={'suffix' in item ? item.suffix : ''}
                      startOnView={false}
                    />
                    {'valueSuffixText' in item ? item.valueSuffixText : null}
                  </>
                )}
              </div>

              <div className="mt-3.5 h-px w-6 bg-[#4e7a25]/40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-12 group-hover:bg-[#4e7a25]" />

              <p className="mt-2.5 text-[13px] leading-snug text-[#4d5b50]">
                {item.caption}
              </p>
            </div>
          ))}
        </div>

        {/* Clean Editorial Tab Strip */}
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#e6e0cf] pb-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5">
            {AWARD_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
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

          <span className="text-xs font-semibold text-[#55645a]">
            {filteredAwards.length} verified records
          </span>
        </div>

        {/* Interactive Morph Award Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredAwards.map((award) => (
            <AwardMorphCard
              key={award.id}
              award={award}
              copied={copiedId === award.id}
              onCopyCitation={handleCopyCitation}
              onInspect={setActiveAward}
            />
          ))}
        </div>
      </section>

      {/* Citation Verification Modal */}
      {activeAward && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeAward.title}
          onClick={() => setActiveAward(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-[#dcd6c4] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{ background: activeAward.gradientStyle }}
              className="relative p-6"
            >
              <GradientPatternOverlay
                pattern="grid"
                tone={activeAward.id === 'aw-tax-exempt' ? 'light' : 'dark'}
              />
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      activeAward.id === 'aw-tax-exempt'
                        ? 'text-[#446d23]'
                        : 'text-[#b2dc52]'
                    }`}
                  >
                    Official Citation &middot; {activeAward.year}
                  </span>
                  <h3
                    className={`mt-1 text-xl font-extrabold ${
                      activeAward.id === 'aw-tax-exempt'
                        ? 'text-[#142218]'
                        : 'text-white'
                    }`}
                  >
                    {activeAward.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveAward(null)}
                  aria-label="Close citation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/15 bg-black/25 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 p-6">
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#e6e0cf] bg-[#faf9f5] p-4 text-xs">
                <div>
                  <p className="font-semibold text-[#64746a]">Issuing Body</p>
                  <p className="mt-0.5 font-bold text-[#142218]">{activeAward.issuer}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#64746a]">Registry / Citation No.</p>
                  <p className="mt-0.5 font-mono font-bold text-[#142218]">
                    {activeAward.citationNo}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#2d3d32]">
                {activeAward.summary}
              </p>

              <ul className="space-y-2 rounded-2xl border border-[#ece6d7] bg-white p-4">
                {activeAward.highlights.map((item) => (
                  <li key={item} className="text-xs leading-relaxed text-[#2b3a30]">
                    &bull; {item}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleCopyCitation(activeAward)}
                  className="rounded-full border border-[#dcd6c4] bg-[#faf9f5] px-4 py-2 text-xs font-bold text-[#142218]"
                >
                  {copiedId === activeAward.id ? 'Copied' : 'Copy Reference ID'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveAward(null)}
                  className="rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2 text-xs font-bold text-white transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
