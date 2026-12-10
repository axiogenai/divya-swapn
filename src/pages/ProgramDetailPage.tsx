import { ArrowRight, CheckCircle2, HeartHandshake, MapPin, Users } from 'lucide-react';
import { SubpageHero } from '@/components/SubpageHero';
import { ALL_PROGRAMS, type ProgramItem } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface ProgramDetailPageProps {
  programId: string;
  onNavigate: (to: RoutePath, query?: string) => void;
}

export function ProgramDetailPage({
  programId,
  onNavigate,
}: ProgramDetailPageProps) {
  const program: ProgramItem =
    ALL_PROGRAMS.find((p) => p.id === programId) ?? ALL_PROGRAMS[0];
  const otherPrograms = ALL_PROGRAMS.filter((p) => p.id !== program.id).slice(0, 3);

  return (
    <div>
      <SubpageHero
        title={program.title}
        subtitle={program.shortDesc}
        image={program.image}
        imageAlt={program.title}
        action={
          <button
            type="button"
            onClick={() => onNavigate('/programs')}
            className="rounded-full border border-white/40 bg-white/15 px-4 py-2 text-xs font-bold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/25 active:scale-[0.98]"
          >
            &larr; All Programs
          </button>
        }
      />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Narrative & Highlights */}
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#e6e0cf] bg-white">
              <img
                src={program.image}
                alt={program.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e6e0cf] bg-[#f5f2e8] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5f7d3a]">
                  Direct Reach
                </p>
                <p className="mt-2 text-xl font-extrabold text-[#142218]">
                  {program.beneficiaries}
                </p>
              </div>

              <div className="rounded-2xl border border-[#e6e0cf] bg-[#f5f2e8] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5f7d3a]">
                  Field Footprint
                </p>
                <p className="mt-2 text-xl font-extrabold text-[#142218]">
                  {program.locations}
                </p>
              </div>
            </div>

            <div>
              <h2 className="break-words text-[clamp(1.25rem,4vw,1.5rem)] font-extrabold text-[#142218]">
                Program Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#46554b] sm:text-base">
                {program.fullDesc}
              </p>
            </div>

            <div className="rounded-3xl border border-[#e6e0cf] bg-white p-6 sm:p-7">
              <h3 className="text-base font-extrabold text-[#142218]">
                Key Field Interventions
              </h3>
              <ul className="mt-4 space-y-2.5 border-l border-[#d8e0c7] pl-4">
                {program.highlights.map((item) => (
                  <li key={item} className="text-sm text-[#2c3b31]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Program Purpose & Field Help Guide */}
          <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-3xl border border-[#dcd4c0] bg-white p-6 shadow-[0_18px_44px_-24px_rgba(20,34,24,0.14)] sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5f7d3a]">
                Why We Work &middot; {program.category}
              </p>
              <h3 className="mt-1.5 font-serif text-xl font-medium leading-snug text-[#142218]">
                How This Program Helps Communities
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#46554b]">
                {program.shortDesc}
              </p>

              {/* Key Coverage Snapshot */}
              <div className="mt-5 space-y-3 rounded-2xl border border-[#ece6d7] bg-[#faf8f2] p-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <Users
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4e7a25]"
                    strokeWidth={1.8}
                  />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6d786b]">
                      Who We Serve
                    </span>
                    <span className="font-semibold text-[#142218]">
                      {program.beneficiaries}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 border-t border-[#e8e1cf] pt-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4e7a25]"
                    strokeWidth={1.8}
                  />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6d786b]">
                      Active Regions
                    </span>
                    <span className="font-semibold text-[#142218]">
                      {program.locations}
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Ground Support Provided */}
              <div className="mt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5f7d3a]">
                  Direct Support Provided
                </p>
                <ul className="mt-3 space-y-2.5">
                  {program.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#2c3b31]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4e7a25]"
                        strokeWidth={2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ways a Helper or Partner Can Join */}
              <div className="mt-6 space-y-2.5 border-t border-[#efeadd] pt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('/get-involved', 'tab=volunteer')}
                  className="group flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#142218] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#faf9f5] transition-all duration-150 hover:bg-[#233b29] active:scale-[0.985]"
                >
                  <HeartHandshake className="h-4 w-4" />
                  <span>Join as a Field Helper</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="flex min-h-[42px] w-full items-center justify-center rounded-full border border-[#dcd4c0] bg-[#faf8f2] px-5 py-2.5 text-xs font-semibold text-[#142218] transition-colors hover:bg-[#f0ece0] active:scale-[0.985]"
                >
                  Partner or Request Community Support
                </button>

                <div className="pt-1 text-center">
                  <button
                    type="button"
                    onClick={() => onNavigate('/events')}
                    className="text-xs font-semibold text-[#4e7a25] underline decoration-[#4e7a25]/35 underline-offset-4 hover:text-[#142218]"
                  >
                    See Upcoming Field Drives &rarr;
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* More Programs Row */}
        <div className="mt-16 border-t border-[#e6e0cf] pt-10">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-extrabold text-[#142218]">
              Explore Other Programs
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('/programs')}
              className="text-xs font-bold text-[#4e7a25] hover:underline"
            >
              View All 6 Programs &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {otherPrograms.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(`/programs/${item.id}`)}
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
                      {item.beneficiaries}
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
