import { ESTEEMED_CLIENTS, FOUNDATION_PROFILE } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface PartnersPageProps {
  onNavigate: (to: RoutePath, query?: string) => void;
}

export function PartnersPage({ onNavigate }: PartnersPageProps) {
  return (
    <div>
      {/* Full-Bleed Split Hero with Smooth Left-to-Right Fade into Handshake Photo */}
      <section className="relative overflow-clip border-b border-[#e6e0cf] bg-[#f4f1e6] py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/partners-handshake.jpg"
            alt="Partnership handshake between municipal and community stakeholders"
            className="h-full w-full object-cover object-[74%_center]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #f4f1e6 0%, #f4f1e6 36%, rgba(244,241,230,0.9) 50%, rgba(244,241,230,0.38) 70%, rgba(244,241,230,0.06) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
              MUNICIPAL BODIES &amp; INSTITUTIONS
            </p>
            <h1 className="mt-1.5 break-words text-[clamp(1.65rem,5vw,2.65rem)] font-extrabold tracking-tight text-[#142218]">
              Our Esteemed Clients
            </h1>
            <p className="mt-2 text-lg font-bold text-[#2b3a30]">
              Clean &amp; Green Cities Through ULB Partnerships.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#3f4e43]">
              {FOUNDATION_PROFILE.knowOurWork}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/get-involved', 'tab=partner')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-4 py-2 text-[11px] font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98] sm:px-6 sm:py-2.5 sm:text-sm"
              >
                Partner With Us &rarr;
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/our-reach')}
                className="inline-flex items-center whitespace-nowrap rounded-full border border-[#dcd6c4] bg-white px-4 py-2 text-[11px] font-bold text-[#142218] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0d2316] hover:text-[#4e7a25] active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm"
              >
                Explore Our Reach
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
              11 VERIFIED MUNICIPAL &amp; INSTITUTIONAL ENGAGEMENTS
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#142218]">
              Urban Local Bodies, Zilha Parishad &amp; National Institutes
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#58675c]">
            Select any partner city to view our work across Maharashtra
          </span>
        </div>

        {/* All 11 Esteemed Clients Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ESTEEMED_CLIENTS.map((client, idx) => {
            const ordinal = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={client.id}
                className="flex flex-col justify-between rounded-2xl border border-[#e6e0cf] bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                    <span className="font-mono">{ordinal}</span>
                    <span>{client.type}</span>
                  </div>
                  <h3 className="mt-2.5 text-base font-extrabold leading-snug text-[#142218]">
                    {client.name}
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold text-[#64746a]">
                    {client.region}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4f5d53]">
                    {client.scope}
                  </p>
                </div>

                {client.mapDistrictId && (
                  <button
                    type="button"
                    onClick={() => onNavigate('/our-reach')}
                    className="mt-4 self-start text-xs font-bold text-[#4e7a25] hover:text-[#142218]"
                  >
                    View on Our Reach &rarr;
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Know Our Work & Governance Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              num: '01',
              title: 'Swachh Bharat & Swachh Survekshan',
              desc: 'IEC, BCC, Door-to-Door Surveys, Swachh Survekshan Documentation & MIS reporting tailored for ULB rankings.',
            },
            {
              num: '02',
              title: 'Majhi Vasundhara Abhiyan',
              desc: 'Citywide Green City campaigns, native plantation tracking, MIS submissions, and behaviour-change outreach.',
            },
            {
              num: '03',
              title: 'Capacity Building & Panchayat Raj',
              desc: 'Structured workshops for sanitation workers, SHG women melawas, and rural village clusters with Zilha Parishads.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#e6e0cf] bg-[#f5f2e8] p-6"
            >
              <span className="font-mono text-xs font-bold tracking-widest text-[#4e7a25]">
                {item.num}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-[#142218]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4f5d53]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
