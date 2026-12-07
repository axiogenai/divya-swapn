import { useMemo, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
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
            className="rounded-full bg-[#b2dc52] px-5 py-2.5 text-sm font-bold text-[#102417] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a3ce42] active:scale-[0.98]"
          >
            CSR &amp; Institutional Partners
          </button>
        )}
      </SubpageGradientHero>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Verification Metrics Row */}
        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#e6e0cf] bg-[#f5f2e8] p-5 text-center">
            <div className="text-2xl font-extrabold text-[#142218] sm:text-3xl">
              <NumberTicker value={6} suffix="+" startOnView={false} />
            </div>
            <p className="mt-1 text-xs font-semibold text-[#4f5d53]">
              State &amp; Civic Distinctions
            </p>
          </div>
          <div className="rounded-2xl border border-[#e6e0cf] bg-[#f5f2e8] p-5 text-center">
            <div className="text-2xl font-extrabold text-[#142218] sm:text-3xl">
              80G &amp; 12A
            </div>
            <p className="mt-1 text-xs font-semibold text-[#4f5d53]">
              Approved Tax Exemption
            </p>
          </div>
          <div className="rounded-2xl border border-[#e6e0cf] bg-[#f5f2e8] p-5 text-center">
            <div className="text-2xl font-extrabold text-[#142218] sm:text-3xl">
              <NumberTicker value={96} suffix="%" startOnView={false} />
            </div>
            <p className="mt-1 text-xs font-semibold text-[#4f5d53]">
              Girl Scholar Retention Audited
            </p>
          </div>
          <div className="rounded-2xl border border-[#e6e0cf] bg-[#f5f2e8] p-5 text-center">
            <div className="text-2xl font-extrabold text-[#142218] sm:text-3xl">
              <NumberTicker value={9} startOnView={false} /> Districts
            </div>
            <p className="mt-1 text-xs font-semibold text-[#4f5d53]">
              GPS-Logged Field Presence
            </p>
          </div>
        </div>

        {/* Clean Editorial Tab Strip */}
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#e6e0cf] pb-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex flex-wrap gap-x-4 gap-y-2 sm:gap-5">
            {AWARD_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`border-b-2 pb-1 text-xs font-bold transition-all duration-200 active:scale-[0.97] sm:text-sm ${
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

        {/* Gradient Award Cards (Typographic Index Plaques — Zero Icon Clutter) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredAwards.map((award, idx) => {
            const isLightGradient = award.id === 'aw-tax-exempt';
            const ordinal = String(idx + 1).padStart(2, '0');

            return (
              <article
                key={award.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e4ddca] bg-white"
              >
                <div
                  style={{ background: award.gradientStyle }}
                  className="relative flex min-h-[188px] flex-col justify-between p-6"
                >
                  <GradientPatternOverlay
                    pattern="orbit"
                    tone={isLightGradient ? 'light' : 'dark'}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <span
                      className={`font-mono text-xs font-bold tracking-widest ${
                        isLightGradient ? 'text-[#446d23]' : 'text-[#b2dc52]'
                      }`}
                    >
                      {ordinal} &middot; {award.year}
                    </span>

                    <span
                      className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                        isLightGradient
                          ? 'bg-[#142218]/10 text-[#142218]'
                          : 'border border-white/20 bg-black/25 text-white'
                      }`}
                    >
                      {award.category}
                    </span>
                  </div>

                  <div className="relative z-10 mt-6">
                    <p
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isLightGradient ? 'text-[#446d23]' : 'text-[#b2dc52]'
                      }`}
                    >
                      {award.issuer}
                    </p>
                    <h2
                      className={`mt-1 text-lg font-extrabold leading-snug tracking-tight ${
                        isLightGradient ? 'text-[#142218]' : 'text-white'
                      }`}
                    >
                      {award.title}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[#58675c]">
                      <span className="font-medium">{award.location}</span>
                      <span className="rounded bg-[#f3f0e4] px-2 py-0.5 font-mono text-[10px] font-bold text-[#142218]">
                        {award.citationNo}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#2d3d32]">
                      {award.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-l border-[#d8e0c7] pl-3.5">
                      {award.highlights.map((h) => (
                        <li key={h} className="text-xs leading-relaxed text-[#3b4b40]">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#efeadd] pt-4">
                    <button
                      type="button"
                      onClick={() => handleCopyCitation(award)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#55645a] hover:text-[#142218]"
                    >
                      {copiedId === award.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#4e7a25]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy ID
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveAward(award)}
                      className="rounded-full bg-[#0d2316] px-4 py-1.5 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#193b27] active:scale-[0.98]"
                    >
                      Inspect Citation &rarr;
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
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
                  className="rounded-full bg-[#0d2316] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#193b27]"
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
