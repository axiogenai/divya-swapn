import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '@/data/foundationData';
import { useLanguage } from '@/lib/useLanguage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onViewAllProjects: () => void;
}

export function ProjectsSection({
  onSelectProject,
  onViewAllProjects,
}: ProjectsSectionProps) {
  const isMr = useLanguage() === 'mr';
  const [featuredProject, ...secondaryProjects] = PROJECTS;

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-[1440px] px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8"
    >
      {/* Editorial Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div translate={isMr ? 'no' : undefined} className={isMr ? 'notranslate min-w-0' : 'min-w-0'}>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
            {isMr ? 'प्रत्यक्ष जमिनीवरचे काम' : 'On the Ground'}
          </p>
          <h2 className="mt-1.5 break-words text-[clamp(1.5rem,4.5vw,2.35rem)] font-extrabold tracking-tight text-[#142218]">
            {isMr ? 'आमचे प्रमुख उपक्रम' : 'Featured Field Initiatives'}
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAllProjects}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#dcd6c4] bg-white px-5 py-2.5 text-xs font-bold text-[#142218] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0d2316] hover:text-[#4e7a25] active:scale-[0.98] sm:self-end sm:text-sm"
        >
          Explore All Projects
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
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
          className="group mt-7 grid cursor-pointer items-center gap-6 lg:grid-cols-12 lg:gap-10"
        >
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#e6e0cf] bg-[#efebe0] lg:col-span-6">
            <img
              src={featuredProject.image}
              alt={featuredProject.title}
              loading="lazy"
              decoding="async"
              className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-[250px] lg:h-[270px]"
            />
          </div>

          <div className="min-w-0 text-left lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5f7d3a]">
              {featuredProject.location}
            </p>
            <h3 className="mt-2 break-words text-[clamp(1.35rem,4.5vw,1.875rem)] font-extrabold leading-tight tracking-tight text-[#142218] transition-colors group-hover:text-[#4e7a25]">
              {featuredProject.titleLine1} {featuredProject.titleLine2}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4e5d52] sm:text-[15px]">
              {featuredProject.summary}
            </p>
            <p className="mt-4 text-xs font-bold text-[#142218]">
              {featuredProject.impactMetric}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#4e7a25] transition-transform duration-200 group-hover:translate-x-1">
              Read Field Story
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      )}

      {/* Two Secondary Stories Flowing Directly on Open Canvas */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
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
            className="group cursor-pointer text-left transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <div className="overflow-hidden rounded-2xl border border-[#e6e0cf] bg-[#efebe0]">
              <img
                src={project.image}
                alt={project.title}
                className="h-[190px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-[210px] lg:h-[220px]"
              />
            </div>

            <div className="mt-3.5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                  {project.location}
                </span>
                <span className="text-xs font-semibold text-[#5b695e]">
                  {project.impactMetric}
                </span>
              </div>
              <h3 className="mt-1 text-lg font-extrabold tracking-tight text-[#142218] transition-colors group-hover:text-[#4e7a25] sm:text-xl">
                {project.titleLine1} {project.titleLine2}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#4e5d52]">
                {project.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
