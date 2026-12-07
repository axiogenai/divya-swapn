import { useMemo, useState } from 'react';
import { Bookmark, X } from 'lucide-react';
import { SubpageGradientHero } from '@/components/SubpageGradientHero';
import { GradientPatternOverlay } from '@/components/GradientPatternOverlay';
import { GALLERY_ITEMS, type GalleryItem, type ProgramCategory } from '@/data/foundationData';
import { loadSavedGalleryIds, toggleSavedGalleryId } from '@/lib/foundationStore';
import type { RoutePath } from '@/lib/router';

interface GalleryPageProps {
  onNavigate?: (to: RoutePath, query?: string) => void;
}

type GalleryFilter = 'All' | ProgramCategory | 'Saved';

const FILTERS: GalleryFilter[] = ['All', 'Education', 'Healthcare', 'Environment', 'Community', 'Saved'];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedGalleryIds());
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (filter === 'All') return GALLERY_ITEMS;
    if (filter === 'Saved') {
      return GALLERY_ITEMS.filter((item) => savedIds.includes(item.id));
    }
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter, savedIds]);

  const handleToggleSave = (id: string) => {
    setSavedIds(toggleSavedGalleryId(id));
  };

  return (
    <div>
      <SubpageGradientHero
        eyebrow="Field Archive"
        title="Impact Gallery"
        subtitle="Curated botanical gradient capsules capturing classrooms, health camps, native canopies, and self-help collectives across 9 Maharashtra districts."
        badge="9 District Highlights"
      >
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('/our-reach')}
            className="inline-flex items-center rounded-full border border-white/20 bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
          >
            Explore Our Reach
          </button>
        )}
      </SubpageGradientHero>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Clean Tab Bar */}
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#e6e0cf] pb-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-5" role="tablist" aria-label="Filter gallery items">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              const count =
                cat === 'All'
                  ? GALLERY_ITEMS.length
                  : cat === 'Saved'
                    ? savedIds.length
                    : GALLERY_ITEMS.filter((i) => i.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`border-b-2 pb-1 text-xs font-bold transition-all duration-200 active:scale-[0.97] sm:text-sm ${
                    active
                      ? 'border-[#0d2316] text-[#142218]'
                      : 'border-transparent text-[#5c6d60] hover:text-[#4e7a25]'
                  }`}
                >
                  {cat}{' '}
                  <span className="ml-0.5 font-mono text-[11px] font-medium text-[#728277]">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-[#58675c]">
            Select any card to inspect field metrics
          </p>
        </div>

        {/* Gradient Bento Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-[#e6e0cf] bg-white p-12 text-center">
            <h2 className="text-lg font-extrabold text-[#142218]">
              No saved gallery capsules yet
            </h2>
            <p className="mt-1 text-sm text-[#55645a]">
              Tap the bookmark icon on any gradient highlight card to build your collection.
            </p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="mt-5 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2 text-xs font-bold text-white transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25]"
            >
              Browse All Highlights
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const isFeatured = filter === 'All' && idx === 0;
              const isDark = item.accentTone === 'dark';
              const isSaved = savedIds.includes(item.id);
              const ordinal = String(idx + 1).padStart(2, '0');

              return (
                <article
                  key={item.id}
                  className={`group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e4ddca] bg-white transition-transform duration-200 hover:-translate-y-0.5 ${
                    isFeatured ? 'lg:col-span-2' : ''
                  }`}
                >
                  {/* Gradient Surface */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveItem(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveItem(item);
                      }
                    }}
                    style={{ background: item.gradientStyle }}
                    className={`relative flex cursor-pointer flex-col justify-between overflow-hidden p-6 ${
                      isFeatured ? 'min-h-[240px] sm:p-7' : 'min-h-[210px]'
                    }`}
                  >
                    <GradientPatternOverlay pattern={item.pattern} tone={item.accentTone} />

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <span
                        className={`font-mono text-[11px] font-bold uppercase tracking-widest ${
                          isDark ? 'text-white/85' : 'text-[#293b2e]'
                        }`}
                      >
                        {ordinal} / {item.category}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleSave(item.id);
                        }}
                        aria-label={isSaved ? 'Remove from saved' : 'Save highlight'}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                          isDark
                            ? 'border-white/20 bg-black/20 text-white hover:bg-black/35'
                            : 'border-[#142218]/15 bg-white/70 text-[#142218] hover:bg-white'
                        }`}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${
                            isSaved
                              ? isDark
                                ? 'fill-[#b2dc52] text-[#b2dc52]'
                                : 'fill-[#4e7a25] text-[#4e7a25]'
                              : ''
                          }`}
                        />
                      </button>
                    </div>

                    <div className="relative z-10 mt-8">
                      <p
                        className={`text-xs font-bold uppercase tracking-[0.12em] ${
                          isDark ? 'text-[#b2dc52]' : 'text-[#446d23]'
                        }`}
                      >
                        {item.district} &middot; {item.year}
                      </p>
                      <h2
                        className={`mt-1.5 text-xl font-extrabold tracking-tight sm:text-[1.35rem] ${
                          isDark ? 'text-white' : 'text-[#142218]'
                        }`}
                      >
                        {item.title}
                      </h2>
                      <p
                        className={`mt-2 inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold ${
                          isDark
                            ? 'bg-white/12 text-white'
                            : 'bg-[#142218]/8 text-[#142218]'
                        }`}
                      >
                        {item.metric}
                      </p>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="text-sm leading-relaxed text-[#394a3f]">
                        {item.summary}
                      </p>

                      <p className="mt-3.5 font-mono text-[11px] font-semibold text-[#5a6c5e]">
                        {item.tags.join('  ·  ')}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#efeadd] pt-3.5">
                      <span className="text-xs font-semibold text-[#55645a]">
                        {item.district}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveItem(item)}
                        className="text-xs font-bold text-[#142218] transition-colors hover:text-[#4e7a25]"
                      >
                        Inspect Capsule &rarr;
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#dcd6c4] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{ background: activeItem.gradientStyle }}
              className="relative flex min-h-[210px] flex-col justify-between p-6 sm:p-7"
            >
              <GradientPatternOverlay
                pattern={activeItem.pattern}
                tone={activeItem.accentTone}
              />
              <div className="relative z-10 flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    activeItem.accentTone === 'dark'
                      ? 'border border-white/20 bg-black/25 text-white'
                      : 'border border-[#142218]/15 bg-white/80 text-[#142218]'
                  }`}
                >
                  {activeItem.category} &middot; {activeItem.year}
                </span>

                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close highlight details"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white transition-colors hover:bg-black/45"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative z-10 mt-6">
                <p
                  className={`text-xs font-bold uppercase tracking-[0.14em] ${
                    activeItem.accentTone === 'dark' ? 'text-[#b2dc52]' : 'text-[#446d23]'
                  }`}
                >
                  {activeItem.district}
                </p>
                <h3
                  className={`mt-1 text-2xl font-extrabold tracking-tight ${
                    activeItem.accentTone === 'dark' ? 'text-white' : 'text-[#142218]'
                  }`}
                >
                  {activeItem.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <div className="mb-4 inline-flex items-center rounded-xl border border-[#e3decb] bg-[#faf9f5] px-3.5 py-2 text-xs font-bold text-[#142218]">
                Verified Impact: {activeItem.metric}
              </div>

              <p className="text-sm leading-relaxed text-[#2c3c31]">
                {activeItem.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {activeItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#e4ddca] bg-[#faf9f5] px-3 py-1 text-xs font-semibold text-[#47574c]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#efeadd] pt-5">
                <button
                  type="button"
                  onClick={() => handleToggleSave(activeItem.id)}
                  className="rounded-full border border-[#dcd6c4] bg-[#faf9f5] px-4 py-2 text-xs font-bold text-[#142218] transition-colors hover:bg-[#efebe0]"
                >
                  {savedIds.includes(activeItem.id) ? 'Saved in Collection' : 'Save Highlight'}
                </button>

                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetDistrict = activeItem.district.split(' ')[0];
                      setActiveItem(null);
                      onNavigate('/our-reach', `district=${encodeURIComponent(targetDistrict)}`);
                    }}
                    className="rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
                  >
                    View on Our Reach &rarr;
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
