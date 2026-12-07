import { useMemo, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { SubpageGradientHero } from '@/components/SubpageGradientHero';
import { GradientPatternOverlay } from '@/components/GradientPatternOverlay';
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

type EventFilter = 'All' | 'Registration Open' | 'Upcoming' | 'Completed' | 'My Passes';

const EVENT_FILTERS: EventFilter[] = [
  'All',
  'Registration Open',
  'Upcoming',
  'Completed',
  'My Passes',
];

export function EventsPage({ onNavigate }: EventsPageProps) {
  const [filter, setFilter] = useState<EventFilter>('All');
  const [monthFilter, setMonthFilter] = useState<string>('ALL');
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

  return (
    <div>
      <SubpageGradientHero
        eyebrow="Field Calendar"
        title="Events & Field Drives"
        subtitle="Join Divyaswapn Foundation across Kolhapur, Pune, Satara, Sangli, and Chhatrapati Sambhajinagar for upcoming health camps, workshops, and volunteer drives."
        badge="2026–27 Maharashtra Schedule"
      >
        <div className="rounded-2xl border border-white/15 bg-white/8 px-5 py-3.5 text-left backdrop-blur-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#b2dc52]">
            Registered Passes
          </p>
          <p className="mt-1 text-2xl font-extrabold text-white">
            {rsvps.length} Active {rsvps.length === 1 ? 'RSVP' : 'RSVPs'}
          </p>
        </div>
      </SubpageGradientHero>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Status Tabs + Month Selector */}
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#e5e2d5] pb-3 lg:flex-row lg:items-center lg:gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-5">
            {EVENT_FILTERS.map((status) => {
              const active = filter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`border-b-2 pb-1 text-xs font-bold transition-all duration-200 active:scale-[0.97] sm:text-sm ${
                    active
                      ? 'border-[#0d2316] text-[#142218]'
                      : 'border-transparent text-[#5b6c5f] hover:text-[#4e7a25]'
                  }`}
                >
                  {status}
                  {status === 'My Passes' && rsvps.length > 0 ? ` (${rsvps.length})` : ''}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#728277]">
              Month:
            </span>
            {months.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMonthFilter(m)}
                className={`font-mono text-xs font-bold tracking-wider transition-colors ${
                  monthFilter === m
                    ? 'text-[#142218] underline decoration-[#4e7a25] decoration-2 underline-offset-4'
                    : 'text-[#6c7d71] hover:text-[#142218]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Event Grid */}
        {filteredEvents.length === 0 ? (
          <div className="rounded-3xl border border-[#e6e0cf] bg-white p-12 text-center">
            <h2 className="text-lg font-extrabold text-[#142218]">
              No matching events found
            </h2>
            <p className="mt-1 text-sm text-[#55645a]">
              {filter === 'My Passes'
                ? 'Register for any upcoming drive or camp to generate your volunteer pass.'
                : 'Clear the month or status filter to see all upcoming drives.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('All');
                setMonthFilter('ALL');
              }}
              className="mt-5 rounded-full bg-[#0d2316] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#193b27]"
            >
              Show All Events
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredEvents.map((evt) => {
              const userPassesForEvent = rsvps.filter((r) => r.eventId === evt.id);
              const currentFilled = Math.min(evt.seatsTotal, evt.seatsFilled + userPassesForEvent.length);
              const pct = Math.round((currentFilled / evt.seatsTotal) * 100);
              const isCompleted = evt.status === 'Completed';

              return (
                <article
                  key={evt.id}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e4ddca] bg-white"
                >
                  {/* Gradient Date Header */}
                  <div
                    style={{ background: evt.gradientStyle }}
                    className="relative flex flex-col justify-between p-6 text-white"
                  >
                    <GradientPatternOverlay pattern="contours" tone="dark" />

                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-center">
                          <span className="text-[10px] font-bold tracking-widest text-[#b2dc52]">
                            {evt.monthTag}
                          </span>
                          <span className="text-xl font-extrabold leading-none text-white">
                            {evt.dayNum}
                          </span>
                        </div>
                        <div>
                          <span className="inline-block rounded-full border border-white/15 bg-black/20 px-2.5 py-0.5 text-[11px] font-bold text-[#d8e8bd]">
                            {evt.type} &middot; {evt.category}
                          </span>
                          <p className="mt-1 text-xs font-medium text-white/75">
                            {evt.dateLabel}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          evt.status === 'Registration Open'
                            ? 'bg-[#b2dc52] text-[#102417]'
                            : evt.status === 'Upcoming'
                              ? 'border border-white/25 bg-white/12 text-white'
                              : 'border border-white/20 bg-black/25 text-white/75'
                        }`}
                      >
                        {evt.status}
                      </span>
                    </div>

                    <h2 className="relative z-10 mt-5 text-xl font-extrabold tracking-tight text-white">
                      {evt.title}
                    </h2>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="grid grid-cols-1 gap-2 text-xs text-[#4e5d53] sm:grid-cols-2">
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#728277]">
                            Venue
                          </span>
                          <span className="font-semibold text-[#142218]">{evt.venue}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#728277]">
                            Timing
                          </span>
                          <span className="font-semibold text-[#142218]">{evt.time}</span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#2d3d32]">
                        {evt.summary}
                      </p>

                      <div className="mt-4 rounded-2xl border border-[#ece6d7] bg-[#faf9f5] p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                          Schedule Breakdown
                        </p>
                        <ul className="mt-2.5 space-y-2 border-l border-[#d5dec4] pl-3.5">
                          {evt.agenda.map((step) => (
                            <li
                              key={step}
                              className="relative text-xs leading-relaxed text-[#2b3a30]"
                            >
                              <span
                                className="absolute -left-[18px] top-1.5 h-1.5 w-1.5 rounded-full bg-[#4e7a25]"
                                aria-hidden="true"
                              />
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-[#efeadd] pt-4">
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-xs font-semibold text-[#47584c]">
                          <span>
                            {currentFilled} of {evt.seatsTotal} Volunteer Slots Reserved
                          </span>
                          <span className="font-mono">{pct}%</span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#efebe0]">
                          <div
                            className="h-full rounded-full bg-[#4e7a25] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {!isCompleted ? (
                            <button
                              type="button"
                              onClick={() => handleOpenRsvp(evt)}
                              className="rounded-full bg-[#0d2316] px-5 py-2 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#193b27] active:scale-[0.98]"
                            >
                              {userPassesForEvent.length > 0
                                ? `Registered · ${userPassesForEvent[0].passCode}`
                                : 'Register for Event'}
                            </button>
                          ) : (
                            <span className="rounded-full border border-[#e3decb] bg-[#faf9f5] px-4 py-2 text-xs font-bold text-[#55645a]">
                              Drive Completed
                            </span>
                          )}

                          {evt.relatedProjectId && onNavigate && (
                            <button
                              type="button"
                              onClick={() =>
                                onNavigate(`/projects/${evt.relatedProjectId}`)
                              }
                              className="rounded-full border border-[#dcd6c4] bg-white px-4 py-2 text-xs font-bold text-[#142218] transition-colors hover:bg-[#f4f1e6]"
                            >
                              Project Brief &rarr;
                            </button>
                          )}
                        </div>

                        {onNavigate && (
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate(
                                '/our-reach',
                                `district=${encodeURIComponent(evt.district.split(' ')[0])}`,
                              )
                            }
                            className="text-xs font-bold text-[#4e7a25] hover:underline"
                          >
                            Locate {evt.district.split(' ')[0]}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Registration Modal */}
      {activeEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Register for ${activeEvent.title}`}
          onClick={() => setActiveEvent(null)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-3xl border border-[#dcd6c4] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{ background: activeEvent.gradientStyle }}
              className="relative p-6 text-white"
            >
              <GradientPatternOverlay pattern="grid" tone="dark" />
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#b2dc52]">
                    {activeEvent.dateLabel} &middot; {activeEvent.district}
                  </span>
                  <h3 className="mt-1 text-lg font-extrabold leading-snug">
                    {activeEvent.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveEvent(null)}
                  aria-label="Close registration"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {latestPass ? (
                <div className="rounded-2xl border border-[#b9cfa0] bg-[#eef5e3] p-5 text-center">
                  <h4 className="text-base font-extrabold text-[#142218]">
                    Volunteer Spot Confirmed
                  </h4>
                  <p className="mt-1 text-xs text-[#3b4d3e]">
                    Registered {latestPass.name} ({latestPass.role})
                  </p>
                  <div className="mt-3 rounded-xl border border-[#d6e0c2] bg-white px-4 py-2 font-mono text-sm font-bold text-[#142218]">
                    PASS ID: {latestPass.passCode}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveEvent(null)}
                    className="mt-4 w-full rounded-full bg-[#0d2316] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#193b27]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitRsvp} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#142218]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={rsvpName}
                      onChange={(e) => setRsvpName(e.target.value)}
                      placeholder="e.g. Aarav Deshmukh"
                      className="w-full rounded-xl border border-[#dcd6c4] bg-[#faf9f5] px-3.5 py-2.5 text-sm text-[#142218] outline-none focus:border-[#4e7a25]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#142218]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={rsvpEmail}
                      onChange={(e) => setRsvpEmail(e.target.value)}
                      placeholder="aarav@example.org"
                      className="w-full rounded-xl border border-[#dcd6c4] bg-[#faf9f5] px-3.5 py-2.5 text-sm text-[#142218] outline-none focus:border-[#4e7a25]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#142218]">
                      Participation Role
                    </label>
                    <select
                      value={rsvpRole}
                      onChange={(e) => setRsvpRole(e.target.value)}
                      className="w-full rounded-xl border border-[#dcd6c4] bg-[#faf9f5] px-3.5 py-2.5 text-sm text-[#142218] outline-none focus:border-[#4e7a25]"
                    >
                      <option value="Field Volunteer">Field Volunteer</option>
                      <option value="Student Coordinator">Student Coordinator</option>
                      <option value="Medical / Technical Lead">Medical / Technical Lead</option>
                      <option value="Observer & Donor Guest">Observer & Donor Guest</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0d2316] py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#193b27] active:scale-[0.98]"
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
