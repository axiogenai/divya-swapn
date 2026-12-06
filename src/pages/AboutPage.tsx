import { useState } from 'react';
import { SubpageHero } from '@/components/SubpageHero';
import { BotanicalLeafCorner } from '@/components/BrandMark';
import {
  CORE_AREAS,
  ESTEEMED_CLIENTS,
  FOUNDATION_PROFILE,
} from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface AboutPageProps {
  onNavigate: (to: RoutePath, query?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [expandedStory, setExpandedStory] = useState(false);

  return (
    <div>
      <SubpageHero
        title="About Us"
        subtitle="Social enterprise working across Health & Sanitation, Education, Environment, and Urban & Rural Development."
        image="/images/program-education.jpg"
        imageAlt="Students learning together in a community classroom"
      />

      {/* Full-Bleed Who We Are Section with Left-to-Right Background Fade */}
      <section className="relative overflow-clip bg-[#faf9f5] py-14 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/about-community.jpg"
            alt="Community outreach and municipal initiatives across Maharashtra"
            className="h-full w-full object-cover object-[72%_center]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #faf9f5 0%, #faf9f5 36%, rgba(250,249,245,0.94) 52%, rgba(250,249,245,0.45) 70%, rgba(250,249,245,0.06) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #faf9f5 0%, rgba(250,249,245,0) 18%, rgba(250,249,245,0) 82%, #faf9f5 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
              WHO WE ARE
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-3xl lg:text-[2.1rem]">
              Divyaswapn Foundation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3a493e] sm:text-[15px]">
              {FOUNDATION_PROFILE.whoWeAre}
            </p>

            {expandedStory && (
              <div className="mt-4 space-y-2.5 rounded-2xl border border-[#e7e2d3] bg-white/95 p-4 text-xs leading-relaxed text-[#3e4d42] backdrop-blur-xs">
                <p>{FOUNDATION_PROFILE.whatWeDo}</p>
                <p>{FOUNDATION_PROFILE.knowOurWork}</p>
                <div className="flex flex-wrap gap-4 pt-1 font-semibold text-[#4e7a25]">
                  <span>&bull; Swachh Bharat Mission &amp; Swachh Survekshan</span>
                  <span>&bull; Majhi Vasundhara Abhiyan</span>
                  <span>&bull; ULBs &amp; Panchayat Raj Bodies</span>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setExpandedStory((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full bg-[#4c7c28] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#3d651f] sm:text-sm"
              >
                {expandedStory ? 'Show Less' : 'What We Do →'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/partners')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d9d2bf] bg-white/90 px-5 py-2.5 text-xs font-bold text-[#142218] hover:bg-[#f2efe4] sm:text-sm"
              >
                View {ESTEEMED_CLIENTS.length} Municipal Clients
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do, Vision & Mission 3-Card Row */}
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              num: '01',
              title: 'What We Do',
              desc: FOUNDATION_PROFILE.whatWeDo,
            },
            {
              num: '02',
              title: 'Our Vision',
              desc: FOUNDATION_PROFILE.vision,
            },
            {
              num: '03',
              title: 'Our Mission',
              desc: FOUNDATION_PROFILE.mission,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex flex-col rounded-2xl border border-[#e7e2d3] bg-[#f4f1e6] p-7 text-left"
            >
              <span className="font-mono text-xs font-bold tracking-widest text-[#4e7a25]">
                {item.num}
              </span>
              <h3 className="mt-2 text-lg font-extrabold text-[#142218]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4f5d53] sm:text-[13px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Four Core Areas Grid */}
        <div className="mt-10 border-t border-[#e5dfd0] pt-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
            FOUR CORE AREAS
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#142218]">
            Focus Pillars Across Urban &amp; Rural Maharashtra
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_AREAS.map((area, idx) => (
              <div
                key={area.id}
                className="flex flex-col justify-between rounded-2xl border border-[#e6e0cf] bg-white p-5"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold tracking-widest text-[#4e7a25]">
                    0{idx + 1} / CORE AREA
                  </span>
                  <h3 className="mt-2 text-base font-extrabold text-[#142218]">
                    {area.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#55645a]">
                    {area.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/programs')}
                  className="mt-4 self-start text-xs font-bold text-[#4e7a25] hover:text-[#142218]"
                >
                  Explore Services &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Curved Quote Banner */}
      <section className="relative overflow-clip bg-[#0d2316] py-16 text-center text-white">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -mt-px overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-14"
          >
            <path d="M0 0H1440V26C1060 66 400 10 0 46V0Z" fill="#faf9f5" />
          </svg>
        </div>

        <BotanicalLeafCorner className="absolute bottom-0 left-0 h-32 w-32 opacity-75" />
        <BotanicalLeafCorner flip className="absolute bottom-0 right-0 h-32 w-32 opacity-75" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 pt-4">
          <p className="text-xl font-bold leading-snug text-white sm:text-2xl">
            &ldquo;Together, we can build a kinder and more equal world.&rdquo;
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/get-involved', 'tab=volunteer')}
            className="mt-5 rounded-full bg-[#b2dc52] px-6 py-2.5 text-xs font-bold text-[#102417] hover:bg-[#a3ce42] sm:text-sm"
          >
            Join Our Mission &rarr;
          </button>
        </div>
      </section>
    </div>
  );
}
