import { PROJECTS, type ProjectItem } from '@/data/foundationData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onViewAllProjects: () => void;
}

export function ProjectsSection({
  onSelectProject,
  onViewAllProjects,
}: ProjectsSectionProps) {
  const [featuredProject, ...secondaryProjects] = PROJECTS;

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10"
    >
      {/* Editorial Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
            On the Ground
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#142218] sm:text-[2.35rem]">
            Featured Field Initiatives
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAllProjects}
          className="inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#142218] transition-colors hover:text-[#4e7a25] sm:self-end"
        >
          Explore All Projects &rarr;
        </button>
      </div>

      {/* Lead Featured Initiative: Wide Open Asymmetrical Split (Zero Border Card Wrapper) */}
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
          className="group mt-9 grid cursor-pointer items-center gap-7 lg:grid-cols-12 lg:gap-12"
        >
          <div className="overflow-hidden rounded-[28px] bg-[#ebe7da] lg:col-span-7">
            <img
              src={featuredProject.image}
              alt={featuredProject.title}
              className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          <div className="text-left lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4e7a25]">
              {featuredProject.location}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#142218] sm:text-3xl">
              {featuredProject.titleLine1} {featuredProject.titleLine2}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4f5d53] sm:text-[15px]">
              {featuredProject.summary}
            </p>
            <p className="mt-4 text-xs font-bold text-[#142218]">
              {featuredProject.impactMetric}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#4e7a25] transition-transform duration-200 group-hover:translate-x-1">
              Read Field Story &rarr;
            </span>
          </div>
        </div>
      )}

      {/* Two Secondary Stories Flowing Directly on Open Canvas */}
      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
        {secondaryProjects.map((project) => (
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
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                  {project.location}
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
