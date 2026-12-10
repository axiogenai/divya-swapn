import { useState, type FormEvent } from 'react';
import { SubpageHero } from '@/components/SubpageHero';
import { SimpleSelect } from '@/components/ui/simple-select';
import { type ProgramCategory } from '@/data/foundationData';
import { loadAllStories, saveCustomStory } from '@/lib/foundationStore';

const CATEGORIES: ('All' | ProgramCategory)[] = [
  'All',
  'Education',
  'Healthcare',
  'Environment',
  'Community',
];

const COMMUNITY_MOMENTS = [
  '/images/program-education.jpg',
  '/images/impact-planting.jpg',
  '/images/program-community.jpg',
  '/images/project-health.jpg',
];

export function StoriesPage() {
  const [stories, setStories] = useState(() => loadAllStories());
  const [filter, setFilter] = useState<'All' | ProgramCategory>('All');
  const [composerOpen, setComposerOpen] = useState(false);

  const [name, setName] = useState('');
  const [role, setRole] = useState('Community Member');
  const [location, setLocation] = useState('Kolhapur District');
  const [category, setCategory] = useState<ProgramCategory>('Education');
  const [quote, setQuote] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const visibleStories =
    filter === 'All' ? stories : stories.filter((s) => s.category === filter);

  const handleAddStory = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;
    const updated = saveCustomStory({
      name: name.trim(),
      role: role.trim() || 'Community Member',
      location: location.trim() || 'Maharashtra',
      category,
      quote: quote.trim(),
    });
    setStories(updated);
    setName('');
    setQuote('');
    setComposerOpen(false);
    setSubmittedNotice(true);
  };

  return (
    <div>
      <SubpageHero
        title="Our Stories"
        subtitle="Real People. Real Change."
        image="/images/story-mother-daughter.jpg"
        imageAlt="Smiling mother and daughters supported by education programs"
      />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        {/* Controls Row */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 overflow-x-auto whitespace-nowrap border-b border-[#e5e2d5] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative shrink-0 pb-1.5 text-[11.5px] font-bold transition-colors sm:text-sm ${
                    active ? 'text-[#142218]' : 'text-[#5b6c5f] hover:text-[#4e7a25]'
                  }`}
                >
                  {cat}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-2 h-[2px] bg-[#0d2316]" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setComposerOpen((p) => !p);
              setSubmittedNotice(false);
            }}
            className="rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
          >
            + Share Your Story
          </button>
        </div>

        {submittedNotice && (
          <div className="mb-6 rounded-2xl border border-[#cde0aa] bg-[#eef4e0] px-4 py-3 text-xs font-semibold text-[#142218]">
            Thank you! Your story has been published to this community board.
          </div>
        )}

        {composerOpen && (
          <form
            onSubmit={handleAddStory}
            className="mb-8 rounded-2xl border border-[#e2dbc8] bg-white p-6 shadow-xs"
          >
            <h3 className="text-base font-extrabold text-[#142218]">
              Add a Community Voice
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-xs outline-none focus:border-[#4e7a25]"
              />
              <input
                type="text"
                placeholder="Role (e.g. Student, Parent)"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-xs outline-none focus:border-[#4e7a25]"
              />
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-xs outline-none focus:border-[#4e7a25]"
              />
              <SimpleSelect
                value={category}
                onChange={(val) => setCategory(val as ProgramCategory)}
                size="sm"
                ariaLabel="Story category"
                options={['Education', 'Healthcare', 'Environment', 'Community']}
              />
            </div>
            <textarea
              rows={3}
              required
              placeholder="Share how Divyaswapn Foundation impacted your family or neighborhood..."
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="mt-3 w-full rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-xs outline-none focus:border-[#4e7a25]"
            />
            <div className="mt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="rounded-full border border-[#dcd6c4] px-4 py-2 text-xs font-semibold text-[#455449]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2 text-xs font-bold text-white transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25]"
              >
                Publish Story
              </button>
            </div>
          </form>
        )}

        {/* Stories 2-Column Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleStories.map((story) => (
            <article
              key={story.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e7e2d3] bg-[#f4f1e6] p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-serif text-4xl font-bold leading-none text-[#5f8e2e]"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#4e7a25]">
                    {story.category}
                  </span>
                </div>
                <blockquote className="mt-4 text-sm font-semibold leading-relaxed text-[#142218] sm:text-[15px]">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-[#e3decb] pt-4">
                <img
                  src={story.image}
                  alt={story.name}
                  className="h-12 w-12 rounded-full border border-[#dcd6c4] object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-[#142218]">{story.name}</p>
                  <p className="text-xs text-[#55645a]">
                    {story.role} &middot; {story.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Community Moments Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {COMMUNITY_MOMENTS.map((img, i) => (
            <div
              key={img}
              className="overflow-hidden rounded-2xl border border-[#e7e2d3] bg-white"
            >
              <img
                src={img}
                alt={`Community moment ${i + 1}`}
                className="h-36 w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
