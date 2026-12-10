import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, X } from 'lucide-react';
import { SubpageGradientHero } from '@/components/SubpageGradientHero';
import { GradientPatternOverlay } from '@/components/GradientPatternOverlay';
import { GALLERY_ITEMS, type GalleryItem, type ProgramCategory } from '@/data/foundationData';
import { loadSavedGalleryIds, toggleSavedGalleryId } from '@/lib/foundationStore';
import type { RoutePath } from '@/lib/router';

interface GalleryPageProps {
  categorySlug?: string;
  onNavigate?: (to: RoutePath, query?: string) => void;
}

interface CategoryPhoto {
  src: string;
  caption: string;
  location: string;
}

const CATEGORY_SECTIONS: Array<{
  slug: string;
  category: ProgramCategory;
  num: string;
  title: string;
  subtitle: string;
  photos: CategoryPhoto[];
}> = [
  {
    slug: 'education',
    category: 'Education',
    num: '01',
    title: 'Education & Youth Skilling',
    subtitle:
      'After-school STEM labs, scholarships, and skill workshops helping first-generation learners thrive.',
    photos: [
      {
        src: '/images/program-education.jpg',
        caption: 'Evening Digital & STEM Learning Classrooms',
        location: 'Kolhapur District',
      },
      {
        src: '/images/project-workshops.jpg',
        caption: 'Vocational Skilling & Youth Mentorship Workshops',
        location: 'Satara & Sangli',
      },
      {
        src: '/images/hero-girl.jpg',
        caption: 'Girl Scholars & Foundational Literacy Support',
        location: 'Western Maharashtra',
      },
    ],
  },
  {
    slug: 'healthcare',
    category: 'Healthcare',
    num: '02',
    title: 'Healthcare & Preventive Care',
    subtitle:
      'Mobile checkup vans, vision screenings, and maternal nutrition support across rural villages.',
    photos: [
      {
        src: '/images/program-health.jpg',
        caption: 'Primary Health & Pediatric Diagnostic Camps',
        location: 'Sangli Cluster',
      },
      {
        src: '/images/project-health.jpg',
        caption: 'Rural Vision Screening & Free Eyewear Distribution',
        location: 'Kolhapur & Ratnagiri',
      },
      {
        src: '/images/story-mother-daughter.jpg',
        caption: 'Maternal Nutrition & Family Wellness Outreach',
        location: 'Rural Gram Panchayats',
      },
    ],
  },
  {
    slug: 'environment',
    category: 'Environment',
    num: '03',
    title: 'Environment & Green Cities',
    subtitle:
      'Native tree plantations, clean ward drives, and rainwater harvesting with local municipalities.',
    photos: [
      {
        src: '/images/program-environment.jpg',
        caption: 'Community Cleanliness & Urban Greening Drives',
        location: 'Pune & Satara Wards',
      },
      {
        src: '/images/impact-planting.jpg',
        caption: 'School Eco-Club Native Sapling Plantations',
        location: 'Sahyadri Foothills',
      },
      {
        src: '/images/project-waste.jpg',
        caption: 'Municipal Wet & Dry Waste Segregation Units',
        location: 'Partner ULBs',
      },
    ],
  },
  {
    slug: 'community',
    category: 'Community',
    num: '04',
    title: 'Community & Women Empowerment',
    subtitle:
      'Women self-help collectives, livelihood training, and local civic leadership programs.',
    photos: [
      {
        src: '/images/program-community.jpg',
        caption: 'Women Self-Help Group Micro-Enterprise Cohorts',
        location: 'Chhatrapati Sambhajinagar',
      },
      {
        src: '/images/about-community.jpg',
        caption: 'Grassroots Civic Engagement & Heritage Ward Drives',
        location: 'Kolhapur Municipal Area',
      },
      {
        src: '/images/partners-handshake.jpg',
        caption: 'Municipal & Institutional Field Partnerships',
        location: 'Across Maharashtra',
      },
    ],
  },
];

export function GalleryPage({ categorySlug, onNavigate }: GalleryPageProps) {
  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedGalleryIds());
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [activePhoto, setActivePhoto] = useState<CategoryPhoto | null>(null);

  const selectedCategorySection = useMemo(
    () =>
      categorySlug
        ? CATEGORY_SECTIONS.find(
            (s) => s.slug.toLowerCase() === categorySlug.toLowerCase(),
          ) ?? null
        : null,
    [categorySlug],
  );

  const groupedSections = useMemo(() => {
    const list = selectedCategorySection
      ? [selectedCategorySection]
      : CATEGORY_SECTIONS;

    return list
      .map((sec) => ({
        slug: sec.slug,
        key: sec.category,
        num: sec.num,
        eyebrow: sec.category.toUpperCase(),
        title: sec.title,
        subtitle: sec.subtitle,
        photos: sec.photos,
        items: GALLERY_ITEMS.filter((item) => item.category === sec.category),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [selectedCategorySection]);

  const handleToggleSave = (id: string) => {
    setSavedIds(toggleSavedGalleryId(id));
  };

  return (
    <div>
      <SubpageGradientHero
        eyebrow={
          selectedCategorySection
            ? `Field Archive · ${selectedCategorySection.category}`
            : 'Field Archive'
        }
        title={
          selectedCategorySection
            ? selectedCategorySection.title
            : 'Impact Gallery'
        }
        subtitle={
          selectedCategorySection
            ? selectedCategorySection.subtitle
            : 'Curated botanical gradient capsules capturing classrooms, health camps, native canopies, and self-help collectives across 9 Maharashtra districts.'
        }
        badge={
          selectedCategorySection
            ? `${selectedCategorySection.photos.length} Field Photos`
            : '9 District Highlights'
        }
      >
        {onNavigate && (
          <button
            type="button"
            onClick={() =>
              onNavigate(selectedCategorySection ? '/gallery' : '/our-reach')
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
          >
            {selectedCategorySection ? (
              <>
                <ArrowLeft className="h-4 w-4" />
                Back to All Gallery
              </>
            ) : (
              'Explore Our Reach'
            )}
          </button>
        )}
      </SubpageGradientHero>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Divided Sections One by One with Unique Clear Titles */}
        <div className="space-y-14">
            {groupedSections.map((section) => (
              <div key={section.key} className="space-y-6">
                <div className="flex flex-col justify-between gap-2 border-b border-[#e6e0cf] pb-4 sm:flex-row sm:items-end">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
                      {section.num} / {section.eyebrow}
                    </p>
                    <h2 className="mt-1 break-words text-[clamp(1.35rem,4vw,1.85rem)] font-extrabold tracking-tight text-[#142218]">
                      {section.title}
                    </h2>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#4f5d53]">
                      {section.subtitle}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6d7a70]">
                      {section.items.length}{' '}
                      {section.items.length === 1 ? 'Highlight' : 'Highlights'}
                    </span>
                    {!selectedCategorySection && onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate(`/gallery/${section.slug}`)}
                        className="group inline-flex items-center gap-1.5 rounded-full border border-[#d9d2be] bg-white px-4 py-1.5 text-xs font-bold text-[#142218] transition-all hover:border-[#4e7a25] hover:text-[#4e7a25] active:scale-[0.98]"
                      >
                        See More
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </button>
                    )}
                  </div>
                </div>

                {selectedCategorySection && (
                  <div className="space-y-3">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
                      Field Photographs &middot; {section.photos.length} Images
                    </p>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {section.photos.map((photo) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setActivePhoto(photo)}
                          className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e4ddca] bg-white text-left transition-transform duration-200 hover:-translate-y-0.5"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#ece8dc]">
                            <img
                              src={photo.src}
                              alt={photo.caption}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="p-4">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                              {photo.location}
                            </p>
                            <p className="mt-1 text-sm font-bold text-[#142218]">
                              {photo.caption}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((item, idx) => {
                    const isDark = item.accentTone === 'dark';
                    const isSaved = savedIds.includes(item.id);
                    const ordinal = String(idx + 1).padStart(2, '0');

                    return (
                      <article
                        key={item.id}
                        className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-[#e4ddca] bg-white transition-transform duration-200 hover:-translate-y-0.5"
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
                          className="relative flex min-h-[210px] cursor-pointer flex-col justify-between overflow-hidden p-6"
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
                            <h3
                              className={`mt-1.5 break-words text-xl font-extrabold tracking-tight sm:text-[1.35rem] ${
                                isDark ? 'text-white' : 'text-[#142218]'
                              }`}
                            >
                              {item.title}
                            </h3>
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
              </div>
            ))}
          </div>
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
      {/* Field Photo Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-3xl border border-[#e3decb] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-[#0d2316]">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                {activePhoto.location}
              </p>
              <p className="mt-1 text-base font-extrabold text-[#142218]">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
