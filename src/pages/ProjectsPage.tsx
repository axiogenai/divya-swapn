import { useState } from 'react';
import { SubpageHero } from '@/components/SubpageHero';
import {
  ALL_PROJECTS,
  type ProgramCategory,
  type ProjectItem,
} from '@/data/foundationData';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ('All' | ProgramCategory)[] = [
  'All',
  'Education',
  'Healthcare',
  'Environment',
  'Community',
];

export function ProjectsPage({ onSelectProject }: ProjectsPageProps) {
  const [category, setCategory] = useState<'All' | ProgramCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = ALL_PROJECTS.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    const matchesSearch =
      project.title.toLowerCase().includes(query.toLowerCase()) ||
      project.location.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const [featuredProject, ...remainingProjects] = filtered;

  return (
    <div>
      <SubpageHero
        title="Our Projects"
        subtitle="Fieldwork across schools, municipal wards, and rural clusters in Maharashtra."
        image="/images/project-waste.jpg"
        imageAlt="Community volunteers conducting a neighborhood cleanliness drive"
      />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        {/* Clean Editorial Filter + Search Strip */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#e5e2d5] pb-3 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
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

          <div className="flex items-center gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or cities..."
              aria-label="Search projects or cities"
              className="w-full border-b border-[#d9d2bf] bg-transparent py-1.5 text-xs text-[#142218] placeholder-[#738277] outline-none transition-colors focus:border-[#4e7a25] md:w-60"
            />

            {(category !== 'All' || query !== '') && (
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="shrink-0 text-xs font-bold text-[#4e7a25] hover:text-[#142218]"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Open Documentary Showcase — Zero Boxed Card Grids */}
        {filtered.length === 0 ? (
          <div className="py-12 text-left">
            <p className="text-lg font-extrabold text-[#142218]">
              No matching initiatives found.
            </p>
            <p className="mt-1 text-sm text-[#55645a]">
              Try clearing your search or switching project areas.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="mt-4 text-sm font-bold text-[#4e7a25] hover:text-[#142218]"
            >
              Show All Projects &rarr;
            </button>
          </div>
        ) : (
          <div>
            {/* Flagship Featured Project */}
            {featuredProject && (
              <div
                onClick={() => onSelectProject(featuredProject)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(featuredProject);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group grid cursor-pointer items-center gap-7 pb-12 lg:grid-cols-12 lg:gap-12"
              >
                <div className="min-w-0 overflow-hidden rounded-[28px] bg-[#ebe7da] lg:col-span-7">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="min-w-0 text-left lg:col-span-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
                    {featuredProject.category} &middot; {featuredProject.status}
                  </p>
                  <h2 className="mt-2 break-words text-[clamp(1.35rem,4.5vw,1.875rem)] font-extrabold leading-tight tracking-tight text-[#142218]">
                    {featuredProject.titleLine1} {featuredProject.titleLine2}
                  </h2>
                  <p className="mt-1.5 text-xs font-semibold text-[#536257]">
                    {featuredProject.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4f5d53] sm:text-[15px]">
                    {featuredProject.summary}
                  </p>
                  <p className="mt-4 text-xs font-bold text-[#142218]">
                    {featuredProject.impactMetric}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#4e7a25] transition-transform duration-200 group-hover:translate-x-1">
                    Read Field Case &rarr;
                  </span>
                </div>
              </div>
            )}

            {/* Open 2-Column Editorial Grid Directly on Canvas */}
            {remainingProjects.length > 0 && (
              <div className="grid grid-cols-1 gap-x-10 gap-y-12 border-t border-[#e5dfd0] pt-12 md:grid-cols-2 lg:gap-x-14">
                {remainingProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => onSelectProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="group cursor-pointer text-left"
                  >
                    <div className="overflow-hidden rounded-2xl bg-[#ebe7da]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="mt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                          {project.category} &middot; {project.location}
                        </span>
                        <span className="text-xs font-semibold text-[#536257]">
                          {project.impactMetric}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#142218] transition-colors group-hover:text-[#4e7a25]">
                        {project.titleLine1} {project.titleLine2}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-[#4f5d53]">
                        {project.summary}
                      </p>

                      <span className="mt-3 inline-flex items-center text-xs font-bold text-[#4e7a25] transition-transform duration-200 group-hover:translate-x-1">
                        Inspect Initiative &rarr;
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
