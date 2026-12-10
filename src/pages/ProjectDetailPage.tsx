import { useState, type FormEvent } from 'react';
import { SubpageHero } from '@/components/SubpageHero';
import { SimpleSelect } from '@/components/ui/simple-select';
import { ALL_PROJECTS, type ProjectItem } from '@/data/foundationData';
import { saveVolunteer } from '@/lib/foundationStore';
import type { RoutePath } from '@/lib/router';

interface ProjectDetailPageProps {
  projectId: string;
  onNavigate: (to: RoutePath, query?: string) => void;
}

export function ProjectDetailPage({
  projectId,
  onNavigate,
}: ProjectDetailPageProps) {
  const project: ProjectItem =
    ALL_PROJECTS.find((p) => p.id === projectId) ?? ALL_PROJECTS[0];
  const relatedProjects = ALL_PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);

  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volCity, setVolCity] = useState('Kolhapur');
  const [volAvail, setVolAvail] = useState('Weekends (Sat–Sun)');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: FormEvent) => {
    e.preventDefault();
    saveVolunteer({
      name: volName.trim(),
      email: volEmail.trim(),
      city: volCity.trim(),
      interest: project.title,
      availability: volAvail,
    });
    setJoined(true);
    setVolName('');
    setVolEmail('');
  };

  return (
    <div>
      <SubpageHero
        title={project.title}
        subtitle={`${project.category} · ${project.location}`}
        image={project.image}
        imageAlt={project.title}
        action={
          <button
            type="button"
            onClick={() => onNavigate('/projects')}
            className="rounded-full border border-white/40 bg-white/15 px-4 py-2 text-xs font-bold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/25 active:scale-[0.98]"
          >
            &larr; All Projects
          </button>
        }
      />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Field Overview & Objectives */}
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#e6e0cf] bg-white">
              <img
                src={project.image}
                alt={project.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d6e2bd] bg-[#eef3e3] px-6 py-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#4e7a25]">
                  Measured Field Outcome
                </p>
                <p className="mt-0.5 text-lg font-extrabold text-[#142218]">
                  {project.impactMetric}
                </p>
              </div>
              <span className="rounded-full bg-[#0d2316] px-4 py-1 text-xs font-bold text-white">
                {project.status}
              </span>
            </div>

            <div>
              <h2 className="break-words text-[clamp(1.25rem,4vw,1.5rem)] font-extrabold text-[#142218]">
                Initiative Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#46554b] sm:text-base">
                {project.summary}
              </p>
              <p className="mt-4 text-xs font-semibold text-[#4e7a25]">
                Active Cluster: {project.location}
              </p>
            </div>

            <div className="rounded-3xl border border-[#e6e0cf] bg-white p-6 sm:p-7">
              <h3 className="text-base font-extrabold text-[#142218]">
                Core Objectives
              </h3>
              <ul className="mt-4 space-y-2.5 border-l border-[#d8e0c7] pl-4">
                {project.objectives.map((obj) => (
                  <li key={obj} className="text-sm text-[#2c3b31]">
                    {obj}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Interactive Volunteer Join Form */}
          <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-3xl border border-[#e6e0cf] bg-white p-6 shadow-xs sm:p-7">
              <h3 className="text-lg font-extrabold text-[#142218]">
                Volunteer for This Initiative
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#55645a]">
                Join our on-ground field team for {project.title} in {project.location}.
              </p>

              {joined ? (
                <div className="mt-5 rounded-2xl border border-[#cde0aa] bg-[#f3f7ea] p-5">
                  <p className="text-sm font-extrabold text-[#4e7a25]">
                    Registration Saved!
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#2b3a30]">
                    You have joined the volunteer roster for{' '}
                    <strong>{project.title}</strong>. Our field lead will reach out with camp dates.
                  </p>
                  <button
                    type="button"
                    onClick={() => setJoined(false)}
                    className="mt-4 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-4 py-2 text-xs font-bold text-white transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25]"
                  >
                    Register Another Volunteer
                  </button>
                </div>
              ) : (
                <form onSubmit={handleJoin} className="mt-5 space-y-3.5">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={volName}
                    onChange={(e) => setVolName(e.target.value)}
                    className="w-full rounded-xl border border-[#dfd8c5] bg-[#faf9f5] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                  />

                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={volEmail}
                    onChange={(e) => setVolEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#dfd8c5] bg-[#faf9f5] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                  />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="City / District"
                      value={volCity}
                      onChange={(e) => setVolCity(e.target.value)}
                      className="rounded-xl border border-[#dfd8c5] bg-[#faf9f5] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                    />
                    <SimpleSelect
                      value={volAvail}
                      onChange={setVolAvail}
                      ariaLabel="Volunteer availability"
                      options={[
                        'Weekends (Sat–Sun)',
                        'Weekdays Flexible',
                        'Monthly Camps',
                      ]}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
                  >
                    Join Initiative Roster &rarr;
                  </button>
                </form>
              )}

              <div className="mt-5 border-t border-[#efeadd] pt-4 text-center">
                <button
                  type="button"
                  onClick={() => onNavigate('/get-involved', 'tab=donate')}
                  className="text-xs font-bold text-[#4e7a25] hover:underline"
                >
                  Sponsor field supplies for this project &rarr;
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Projects Row */}
        <div className="mt-16 border-t border-[#e6e0cf] pt-10">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-extrabold text-[#142218]">
              More Projects &amp; Initiatives
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="text-xs font-bold text-[#4e7a25] hover:underline"
            >
              View All 6 Projects &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {relatedProjects.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(`/projects/${item.id}`)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#e6e0cf] bg-[#f5f2e8] text-left transition-transform hover:-translate-y-1"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-36 w-full object-cover"
                />
                <div className="flex flex-1 items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-sm font-extrabold text-[#142218]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#55645a]">
                      {item.location}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-[#4e7a25]">
                    &rarr;
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
