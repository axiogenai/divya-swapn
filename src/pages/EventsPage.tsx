import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import { SubpageGradientHero } from '@/components/SubpageGradientHero';
import { SimpleSelect } from '@/components/ui/simple-select';
import { NumberTicker } from '@/components/motion/number-ticker';
import { EVENTS_LIST, type FoundationEvent } from '@/data/foundationData';
import {
  loadEventRsvps,
  saveEventRsvp,
  type EventRsvpRecord,
} from '@/lib/foundationStore';
import type { RoutePath } from '@/lib/router';

interface EventsPageProps {
  onNavigate?: (to: RoutePath, query?: string) => void;
}

type EventFilter =
  | 'All'
  | 'Registration Open'
  | 'Upcoming'
  | 'Completed'
  | 'My Passes';

const EVENT_FILTERS: EventFilter[] = [
  'All',
  'Registration Open',
  'Upcoming',
  'Completed',
  'My Passes',
];

const EVENT_IMAGES: Record<string, string> = {
  'evt-kolhapur-stem': '/images/project-workshops.jpg',
  'evt-sangli-health': '/images/project-health.jpg',
  'evt-pune-zerowaste': '/images/project-waste.jpg',
  'evt-satara-canopy': '/images/impact-planting.jpg',
  'evt-marathwada-shg': '/images/program-community.jpg',
  'evt-archive-conclave': '/images/about-community.jpg',
};

function getEventImage(id: string): string {
  return EVENT_IMAGES[id] ?? '/images/about-community.jpg';
}

function getStatusClasses(status: FoundationEvent['status']): string {
  if (status === 'Registration Open') {
    return 'border-[#C5A059]/45 bg-[#142218]/85 text-[#F6E8C6]';
  }
  if (status === 'Upcoming') {
    return 'border-white/25 bg-black/55 text-white';
  }
  return 'border-white/20 bg-black/65 text-white/75';
}

export function EventsPage({ onNavigate }: EventsPageProps) {
  const [filter, setFilter] = useState<EventFilter>('All');
  const [monthFilter, setMonthFilter] = useState<string>('ALL');
  const [expandedAgendaIds, setExpandedAgendaIds] = useState<Record<string, boolean>>({});
  const [rsvps, setRsvps] = useState<EventRsvpRecord[]>(() => loadEventRsvps());
  const [activeEvent, setActiveEvent] = useState<FoundationEvent | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [rsvpRole, setRsvpRole] = useState('Field Volunteer');
  const [latestPass, setLatestPass] = useState<EventRsvpRecord | null>(null);

  const months = useMemo(
    () => ['ALL', ...Array.from(new Set(EVENTS_LIST.map((e) => e.monthTag)))],
    [],
  );

  const registeredEventIds = useMemo(
    () => new Set(rsvps.map((r) => r.eventId)),
    [rsvps],
  );

  const openDrivesCount = useMemo(
    () => EVENTS_LIST.filter((e) => e.status === 'Registration Open').length,
    [],
  );

  const upcomingDrivesCount = useMemo(
    () => EVENTS_LIST.filter((e) => e.status === 'Upcoming').length,
    [],
  );

  const uniqueDistrictsCount = useMemo(
    () => new Set(EVENTS_LIST.map((e) => e.district)).size,
    [],
  );

  const filteredEvents = useMemo(() => {
    return EVENTS_LIST.filter((evt) => {
      if (filter === 'My Passes') {
        if (!registeredEventIds.has(evt.id)) return false;
      } else if (filter !== 'All' && evt.status !== filter) {
        return false;
      }

      if (monthFilter !== 'ALL' && evt.monthTag !== monthFilter) {
        return false;
      }
      return true;
    });
  }, [filter, monthFilter, registeredEventIds]);

  const showSpotlight =
    filter === 'All' && monthFilter === 'ALL' && filteredEvents.length > 1;
  const featuredEvent = showSpotlight ? filteredEvents[0] : null;
  const gridEvents = showSpotlight ? filteredEvents.slice(1) : filteredEvents;

  const handleOpenRsvp = (evt: FoundationEvent) => {
    setLatestPass(null);
    setActiveEvent(evt);
  };

  const handleSubmitRsvp = (e: FormEvent) => {
    e.preventDefault();
    if (!activeEvent || !rsvpName.trim() || !rsvpEmail.trim()) return;
    const pass = saveEventRsvp({
      eventId: activeEvent.id,
      eventTitle: activeEvent.title,
      name: rsvpName.trim(),
      email: rsvpEmail.trim(),
      role: rsvpRole,
    });
    setRsvps(loadEventRsvps());
    setLatestPass(pass);
    setRsvpName('');
    setRsvpEmail('');
  };

  const toggleAgenda = (id: string) => {
    setExpandedAgendaIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <SubpageGradientHero
        eyebrow="Field Calendar"
        title="Events & Field Drives"
        subtitle="Join Divyaswapn Foundation across Kolhapur, Pune, Satara, Sangli, and Chhatrapati Sambhajinagar for upcoming health camps, workshops, and volunteer drives."
        badge="2026–27 Maharashtra Schedule"
      >
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl border border-white/15 bg-white/8 px-5 py-3 text-left backdrop-blur-xs">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#b2dc52]">
              Registered Passes
            </p>
            <p className="mt-0.5 font-serif text-2xl font-medium tabular-nums text-white">
              {rsvps.length} Active {rsvps.length === 1 ? 'RSVP' : 'RSVPs'}
            </p>
          </div>
          {rsvps.length > 0 && (
            <button
              type="button"
              onClick={() => setFilter('My Passes')}
              className="rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 active:scale-[0.985]"
            >
              View My Passes
            </button>
          )}
        </div>
      </SubpageGradientHero>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Editorial Schedule Ledger */}
        <div className="mb-10 grid grid-cols-2 gap-y-6 border-y border-[#142218]/15 py-6 sm:grid-cols-4 sm:gap-x-0">
          {[
            {
              index: '01',
              kicker: 'Open Now',
              value: openDrivesCount,
              caption: 'Drives accepting RSVPs',
            },
            {
              index: '02',
              kicker: 'Scheduled',
              value: upcomingDrivesCount,
              caption: 'Upcoming regional drives',
            },
            {
              index: '03',
              kicker: 'Coverage',
              value: uniqueDistrictsCount,
              caption: 'Maharashtra districts',
            },
            {
              index: '04',
              kicker: 'Your Passes',
              value: rsvps.length,
              caption: 'Confirmed volunteer spots',
            },
          ].map((stat, idx) => (
            <div
              key={stat.index}
              className={`min-w-0 pr-4 ${
                idx > 0 ? 'sm:border-l sm:border-[#142218]/12 sm:pl-6 lg:pl-8' : ''
              }`}
            >
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#8a826f]">
                  {stat.index}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5c6a5e]">
                  {stat.kicker}
                </span>
              </div>
              <div className="mt-2.5 font-serif text-[clamp(1.75rem,2.4vw,2.35rem)] font-normal leading-none tracking-[-0.025em] tabular-nums text-[#142218]">
                <NumberTicker value={stat.value} startOnView={false} />
              </div>
              <p className="mt-2 text-xs text-[#55645a]">{stat.caption}</p>
            </div>
          ))}
        </div>

        {/* Status Tabs + Month Index */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#e5e0d0] pb-3.5 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3.5 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5">
            {EVENT_FILTERS.map((status) => {
              const active = filter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`shrink-0 border-b-2 pb-1.5 text-[11.5px] font-semibold tracking-wide transition-colors duration-150 active:scale-[0.985] sm:text-sm ${
                    active
                      ? 'border-[#142218] text-[#142218]'
                      : 'border-transparent text-[#607064] hover:text-[#142218]'
                  }`}
                >
                  {status}
                  {status === 'My Passes' && rsvps.length > 0
                    ? ` (${rsvps.length})`
                    : ''}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#788479]">
              Month
            </span>
            {months.map((m) => {
              const active = monthFilter === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonthFilter(m)}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-wider transition-colors ${
                    active
                      ? 'bg-[#142218] text-white'
                      : 'border border-[#dcd4c0] bg-white text-[#526256] hover:border-[#142218]/40 hover:text-[#142218]'
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="rounded-3xl border border-[#e4ddca] bg-white p-12 text-center shadow-[0_16px_40px_-24px_rgba(20,34,24,0.12)]">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#788479]">
              Schedule Filter
            </p>
            <h2 className="mt-2 font-serif text-2xl font-normal text-[#142218]">
              No matching events found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#55645a]">
              {filter === 'My Passes'
                ? 'Register for any open drive or camp to generate your volunteer pass.'
                : 'Reset the month or status filter to view the full Maharashtra field schedule.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('All');
                setMonthFilter('ALL');
              }}
              className="mt-6 rounded-full bg-[#142218] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-all duration-150 hover:bg-[#243d2a] active:scale-[0.985]"
            >
              Show All Events
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Flagship Featured Drive Spotlight */}
            {featuredEvent &&
              (() => {
                const userPassesForEvent = rsvps.filter(
                  (r) => r.eventId === featuredEvent.id,
                );
                const currentFilled = Math.min(
                  featuredEvent.seatsTotal,
                  featuredEvent.seatsFilled + userPassesForEvent.length,
                );
                const pct = Math.round(
                  (currentFilled / featuredEvent.seatsTotal) * 100,
                );

                return (
                  <article className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-[#dcd4c0] bg-white shadow-[0_24px_56px_-26px_rgba(20,34,24,0.18)] lg:grid-cols-12">
                    {/* Left Photo Canvas */}
                    <div className="relative min-h-[260px] min-w-0 overflow-hidden sm:min-h-[320px] lg:col-span-5 lg:min-h-full">
                      <img
                        src={getEventImage(featuredEvent.id)}
                        alt={featuredEvent.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1911]/85 via-[#0d1911]/20 to-transparent"
                        aria-hidden="true"
                      />

                      <div className="absolute inset-x-5 top-5 flex items-start justify-between gap-3">
                        <div className="rounded-2xl border border-white/20 bg-[#142218]/80 px-3.5 py-2 text-center backdrop-blur-md">
                          <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] text-[#C5A059]">
                            {featuredEvent.monthTag}
                          </span>
                          <span className="mt-0.5 block font-serif text-2xl leading-none text-white">
                            {featuredEvent.dayNum}
                          </span>
                        </div>

                        <span
                          className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md ${getStatusClasses(
                            featuredEvent.status,
                          )}`}
                        >
                          {featuredEvent.status}
                        </span>
                      </div>

                      <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-between gap-2 text-xs text-white/90">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e5e2d5]">
                          Featured Drive &middot; {featuredEvent.district}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-white">
                          {featuredEvent.dateLabel}
                        </span>
                      </div>
                    </div>

                    {/* Right Editorial Details */}
                    <div className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-7">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5c6e60]">
                          {featuredEvent.type} &middot; {featuredEvent.category}
                        </p>
                        <h2 className="mt-2 font-serif text-[clamp(1.45rem,2.2vw,2rem)] font-medium leading-snug tracking-[-0.015em] text-[#142218]">
                          {featuredEvent.title}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#425146]">
                          {featuredEvent.summary}
                        </p>

                        <div className="mt-5 grid grid-cols-1 gap-3 border-y border-[#ece6d7] py-4 text-xs sm:grid-cols-2">
                          <div className="min-w-0">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-[#758277]">
                              Venue
                            </span>
                            <span className="mt-1 flex items-start gap-1.5 font-semibold text-[#142218]">
                              <MapPin
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4e7a25]"
                                strokeWidth={1.8}
                              />
                              <span>{featuredEvent.venue}</span>
                            </span>
                          </div>
                          <div>
                            <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-[#758277]">
                              Schedule Window
                            </span>
                            <span className="mt-1 flex items-center gap-1.5 font-semibold text-[#142218]">
                              <Clock
                                className="h-3.5 w-3.5 shrink-0 text-[#4e7a25]"
                                strokeWidth={1.8}
                              />
                              <span>{featuredEvent.time}</span>
                            </span>
                          </div>
                        </div>

                        <div className="mt-5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5f7d3a]">
                            Field Agenda
                          </p>
                          <ol className="mt-2.5 space-y-2">
                            {featuredEvent.agenda.map((step, idx) => (
                              <li
                                key={step}
                                className="flex items-baseline gap-3 text-xs leading-relaxed text-[#2c3b30]"
                              >
                                <span className="font-mono text-[10px] text-[#8a826f]">
                                  0{idx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[#ece6d7] pt-5">
                        <div className="mb-4 flex items-center justify-between text-xs">
                          <span className="font-medium text-[#4a5a4e]">
                            {currentFilled} of {featuredEvent.seatsTotal}{' '}
                            Volunteer Slots Reserved
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-[#142218]">
                            {pct}%
                          </span>
                        </div>
                        <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-[#efebe0]">
                          <div
                            className="h-full rounded-full bg-[#4e7a25] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => handleOpenRsvp(featuredEvent)}
                              className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#142218] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-all duration-150 hover:bg-[#233b29] active:scale-[0.985]"
                            >
                              {userPassesForEvent.length > 0
                                ? `Registered · ${userPassesForEvent[0].passCode}`
                                : 'Register for Event'}
                            </button>

                            {featuredEvent.relatedProjectId && onNavigate && (
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate(
                                    `/projects/${featuredEvent.relatedProjectId}`,
                                  )
                                }
                                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#dcd4c0] bg-[#faf8f2] px-4 py-2.5 text-xs font-semibold text-[#142218] transition-colors hover:bg-[#f0ece0] active:scale-[0.985]"
                              >
                                <span>Project Brief</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>

                          {onNavigate && (
                            <button
                              type="button"
                              onClick={() =>
                                onNavigate(
                                  '/our-reach',
                                  `district=${encodeURIComponent(
                                    featuredEvent.district.split(' ')[0],
                                  )}`,
                                )
                              }
                              className="text-xs font-semibold text-[#4e7a25] underline decoration-[#4e7a25]/35 underline-offset-4 hover:text-[#142218]"
                            >
                              Locate {featuredEvent.district.split(' ')[0]}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })()}

            {/* Luxury Photographic Event Cards Grid */}
            {gridEvents.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {gridEvents.map((evt) => {
                  const userPassesForEvent = rsvps.filter(
                    (r) => r.eventId === evt.id,
                  );
                  const currentFilled = Math.min(
                    evt.seatsTotal,
                    evt.seatsFilled + userPassesForEvent.length,
                  );
                  const pct = Math.round((currentFilled / evt.seatsTotal) * 100);
                  const isCompleted = evt.status === 'Completed';
                  const isAgendaOpen = Boolean(expandedAgendaIds[evt.id]);

                  return (
                    <article
                      key={evt.id}
                      className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#dfd8c5] bg-white shadow-[0_18px_42px_-26px_rgba(20,34,24,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_52px_-24px_rgba(20,34,24,0.22)]"
                    >
                      <div>
                        {/* Bright Photographic Header with Frosted Date Badge */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={getEventImage(evt.id)}
                            alt={evt.title}
                            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1911]/80 via-[#0d1911]/15 to-transparent"
                            aria-hidden="true"
                          />

                          <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
                            <div className="rounded-xl border border-white/20 bg-[#142218]/80 px-3 py-1.5 text-center backdrop-blur-md">
                              <span className="block font-mono text-[9px] font-semibold tracking-[0.2em] text-[#C5A059]">
                                {evt.monthTag}
                              </span>
                              <span className="block font-serif text-lg leading-none text-white">
                                {evt.dayNum}
                              </span>
                            </div>

                            <span
                              className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] backdrop-blur-md ${getStatusClasses(
                                evt.status,
                              )}`}
                            >
                              {evt.status}
                            </span>
                          </div>

                          <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2 text-[11px] text-white/95">
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                              {evt.district}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[10px]">
                              <Calendar className="h-3 w-3 text-[#C5A059]" />
                              {evt.dateLabel}
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-6">
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#607064]">
                            {evt.type} &middot; {evt.category}
                          </p>

                          <h2 className="mt-1.5 font-serif text-lg font-medium leading-snug tracking-[-0.01em] text-[#142218]">
                            {evt.title}
                          </h2>

                          <p className="mt-2 text-[13px] leading-relaxed text-[#46554a]">
                            {evt.summary}
                          </p>

                          <div className="mt-4 space-y-1.5 border-t border-[#efe9da] pt-3.5 text-xs text-[#3b4a3f]">
                            <div className="flex items-start gap-2">
                              <MapPin
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4e7a25]"
                                strokeWidth={1.75}
                              />
                              <span className="line-clamp-1 font-medium text-[#142218]">
                                {evt.venue}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock
                                className="h-3.5 w-3.5 shrink-0 text-[#4e7a25]"
                                strokeWidth={1.75}
                              />
                              <span>{evt.time}</span>
                            </div>
                          </div>

                          <div className="mt-4">
                            <button
                              type="button"
                              onClick={() => toggleAgenda(evt.id)}
                              aria-expanded={isAgendaOpen}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142218] transition-colors hover:text-[#4e7a25]"
                            >
                              <span>
                                {isAgendaOpen
                                  ? 'Hide Schedule'
                                  : `View Schedule (${evt.agenda.length})`}
                              </span>
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                  isAgendaOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            {isAgendaOpen && (
                              <ol className="mt-3 space-y-2 rounded-2xl border border-[#ece6d7] bg-[#faf8f2] p-3.5">
                                {evt.agenda.map((step, stepIdx) => (
                                  <li
                                    key={step}
                                    className="flex items-baseline gap-2.5 text-xs leading-relaxed text-[#2c3b30]"
                                  >
                                    <span className="font-mono text-[10px] text-[#8a826f]">
                                      0{stepIdx + 1}
                                    </span>
                                    <span>{step}</span>
                                  </li>
                                ))}
                              </ol>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Footer Capacity & Actions */}
                      <div className="border-t border-[#efe9da] px-6 pb-6 pt-4">
                        <div className="mb-3 flex items-center justify-between text-xs">
                          <span className="font-medium text-[#4a5a4e]">
                            {currentFilled} / {evt.seatsTotal} Slots
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-[#142218]">
                            {pct}%
                          </span>
                        </div>
                        <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-[#efebe0]">
                          <div
                            className="h-full rounded-full bg-[#4e7a25] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2.5">
                          <div className="flex flex-wrap items-center gap-2">
                            {!isCompleted ? (
                              <button
                                type="button"
                                onClick={() => handleOpenRsvp(evt)}
                                className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-[#142218] px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#243d2a] active:scale-[0.985]"
                              >
                                {userPassesForEvent.length > 0
                                  ? `Pass · ${userPassesForEvent[0].passCode}`
                                  : 'Register'}
                              </button>
                            ) : (
                              <span className="inline-flex min-h-[38px] items-center rounded-full border border-[#e3decb] bg-[#faf8f2] px-3.5 py-1.5 text-xs font-semibold text-[#55645a]">
                                Completed
                              </span>
                            )}

                            {evt.relatedProjectId && onNavigate && (
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate(`/projects/${evt.relatedProjectId}`)
                                }
                                className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#dcd4c0] bg-white px-3.5 py-2 text-xs font-semibold text-[#142218] transition-colors hover:bg-[#faf8f2] active:scale-[0.985]"
                              >
                                <span>Brief</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>

                          {onNavigate && (
                            <button
                              type="button"
                              onClick={() =>
                                onNavigate(
                                  '/our-reach',
                                  `district=${encodeURIComponent(
                                    evt.district.split(' ')[0],
                                  )}`,
                                )
                              }
                              className="text-xs font-semibold text-[#4e7a25] hover:underline"
                            >
                              Locate
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Luxury Registration Modal */}
      {activeEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Register for ${activeEvent.title}`}
          onClick={() => setActiveEvent(null)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-3xl border border-[#dcd4c0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-40 w-full overflow-hidden">
              <img
                src={getEventImage(activeEvent.id)}
                alt={activeEvent.title}
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1911]/90 via-[#0d1911]/45 to-[#0d1911]/25"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setActiveEvent(null)}
                aria-label="Close registration"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-black/60"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute inset-x-6 bottom-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C5A059]">
                  {activeEvent.dateLabel} &middot; {activeEvent.district}
                </span>
                <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-white">
                  {activeEvent.title}
                </h3>
              </div>
            </div>

            <div className="p-6">
              {latestPass ? (
                <div className="rounded-2xl border border-[#d6e0c2] bg-[#faf8f2] p-5 text-center">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#4e7a25]">
                    Confirmed
                  </p>
                  <h4 className="mt-1 font-serif text-xl font-medium text-[#142218]">
                    Volunteer Spot Reserved
                  </h4>
                  <p className="mt-1.5 text-xs text-[#4b5a4e]">
                    {latestPass.name} &middot; {latestPass.role}
                  </p>
                  <div className="mt-4 rounded-xl border border-[#dcd4c0] bg-white px-4 py-2.5 font-mono text-sm font-semibold tracking-wider text-[#142218]">
                    PASS ID: {latestPass.passCode}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveEvent(null)}
                    className="mt-5 w-full rounded-full bg-[#142218] py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#243d2a] active:scale-[0.985]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitRsvp} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#142218]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={rsvpName}
                      onChange={(e) => setRsvpName(e.target.value)}
                      placeholder="e.g. Aarav Deshmukh"
                      className="w-full rounded-xl border border-[#dcd4c0] bg-[#faf8f2] px-3.5 py-2.5 text-sm text-[#142218] outline-none transition-colors focus:border-[#142218]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#142218]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={rsvpEmail}
                      onChange={(e) => setRsvpEmail(e.target.value)}
                      placeholder="aarav@example.org"
                      className="w-full rounded-xl border border-[#dcd4c0] bg-[#faf8f2] px-3.5 py-2.5 text-sm text-[#142218] outline-none transition-colors focus:border-[#142218]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#142218]">
                      Participation Role
                    </label>
                    <SimpleSelect
                      value={rsvpRole}
                      onChange={setRsvpRole}
                      ariaLabel="Participation role"
                      options={[
                        'Field Volunteer',
                        'Student Coordinator',
                        'Medical / Technical Lead',
                        'Observer & Donor Guest',
                      ]}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#142218] py-3 text-xs font-semibold tracking-wide text-white transition-all duration-150 hover:bg-[#243d2a] active:scale-[0.985]"
                  >
                    Confirm Event Pass
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
