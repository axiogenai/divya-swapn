import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Heart, HeartHandshake, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SubpageHero } from '@/components/SubpageHero';
import { SimpleSelect } from '@/components/ui/simple-select';
import { validateGmailAddress } from '@/lib/emailValidation';
import {
  loadDonations,
  loadVolunteers,
  saveDonation,
  savePartnerInquiry,
  saveVolunteer,
  type DonationRecord,
} from '@/lib/foundationStore';
import type { InvolvedTab } from '@/lib/router';

interface GetInvolvedPageProps {
  initialTab: InvolvedTab;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-[#d7d1bf] bg-white px-3.5 py-2.5 text-sm text-[#142218] placeholder:text-[#8c968e] transition-colors outline-none focus:border-[#4e7a25]';

const PRIMARY_BTN_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] text-white shadow-[0_10px_24px_-10px_rgba(46,90,32,0.55)] transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.99]';

const LABEL_CLASS = 'mb-1.5 block text-xs font-medium text-[#3c4a40]';

const PILLAR_ITEMS = [
  {
    id: 'volunteer' as const,
    title: 'Volunteer',
    desc: 'Share your time and skills.',
    icon: Heart,
    iconClass: 'text-[#c85a48]',
    activeCardClass:
      'border-[#c85a48] bg-[#fdf5f3] shadow-[0_8px_22px_-12px_rgba(200,90,72,0.22)]',
    activeArrowClass: 'border-[#c85a48] bg-[#c85a48] text-white',
    hoverArrowClass:
      'border-[#e6e0cf] bg-[#faf9f5] text-[#3c4a40] group-hover:border-[#c85a48] group-hover:text-[#c85a48]',
  },
  {
    id: 'donate' as const,
    title: 'Donate',
    desc: 'Support our initiatives.',
    icon: HeartHandshake,
    iconClass: 'text-[#b7791f]',
    activeCardClass:
      'border-[#b7791f] bg-[#fdf8ed] shadow-[0_8px_22px_-12px_rgba(183,121,31,0.22)]',
    activeArrowClass: 'border-[#b7791f] bg-[#b7791f] text-white',
    hoverArrowClass:
      'border-[#e6e0cf] bg-[#faf9f5] text-[#3c4a40] group-hover:border-[#b7791f] group-hover:text-[#b7791f]',
  },
  {
    id: 'partner' as const,
    title: 'Partner',
    desc: 'Grow our impact together.',
    icon: Users,
    iconClass: 'text-[#25637a]',
    activeCardClass:
      'border-[#25637a] bg-[#f2f7f9] shadow-[0_8px_22px_-12px_rgba(37,99,122,0.22)]',
    activeArrowClass: 'border-[#25637a] bg-[#25637a] text-white',
    hoverArrowClass:
      'border-[#e6e0cf] bg-[#faf9f5] text-[#3c4a40] group-hover:border-[#25637a] group-hover:text-[#25637a]',
  },
] as const;

const TAB_EDITORIAL: Record<
  InvolvedTab,
  {
    headline: string;
    copy: string;
  }
> = {
  volunteer: {
    headline: 'Lend your time to grassroots change.',
    copy: 'Work alongside local coordinators on weekend education drives, health camps, and plantation initiatives across Western Maharashtra.',
  },
  donate: {
    headline: 'Invest directly in lasting community work.',
    copy: 'Every contribution supports verified school kits, rural medical camps, and clean environment drives with an instant 80G pledge receipt.',
  },
  partner: {
    headline: 'Build long-term regional impact together.',
    copy: 'Partner through CSR grants, civic collaborations, or employee volunteering with transparent utilization dossiers and annual audits.',
  },
};

export function GetInvolvedPage({ initialTab }: GetInvolvedPageProps) {
  const [activeTab, setActiveTab] = useState<InvolvedTab>(initialTab);
  const [donations, setDonations] = useState(() => loadDonations());
  const [volunteers, setVolunteers] = useState(() => loadVolunteers());
  const formSheetRef = useRef<HTMLDivElement>(null);

  // Donate state
  const [amount, setAmount] = useState<number>(1500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isCustomAmount, setIsCustomAmount] = useState(false);
  const customInputRef = useRef<HTMLInputElement>(null);
  const [freq, setFreq] = useState<'once' | 'monthly'>('once');
  const [programFocus, setProgramFocus] = useState('Education & Skill Development');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorEmailError, setDonorEmailError] = useState<string | null>(null);
  const [latestReceipt, setLatestReceipt] = useState<DonationRecord | null>(null);

  // Volunteer state
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volEmailError, setVolEmailError] = useState<string | null>(null);
  const [volCity, setVolCity] = useState('Kolhapur');
  const [volInterest, setVolInterest] = useState('Teaching & Mentorship');
  const [volAvail, setVolAvail] = useState('Weekends (Sat–Sun)');
  const [volConfirmed, setVolConfirmed] = useState(false);

  // Partner state
  const [orgName, setOrgName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [orgEmail, setOrgEmail] = useState('');
  const [partnerType, setPartnerType] = useState('CSR Grant Partnership');
  const [partnerNotes, setPartnerNotes] = useState('');
  const [partnerConfirmed, setPartnerConfirmed] = useState(false);

  const effectiveAmount =
    customAmount.trim() && Number(customAmount) > 0 ? Number(customAmount) : amount;

  const handleDonateSubmit = (e: FormEvent) => {
    e.preventDefault();
    const error = validateGmailAddress(donorEmail);
    if (error) {
      setDonorEmailError(error);
      return;
    }
    setDonorEmailError(null);
    const saved = saveDonation({
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim().toLowerCase(),
      amount: effectiveAmount,
      frequency: freq,
      programFocus,
    });
    setLatestReceipt(saved);
    setDonations(loadDonations());
    setDonorName('');
    setDonorEmail('');
    setCustomAmount('');
  };

  const handleVolunteerSubmit = (e: FormEvent) => {
    e.preventDefault();
    const error = validateGmailAddress(volEmail);
    if (error) {
      setVolEmailError(error);
      return;
    }
    setVolEmailError(null);
    saveVolunteer({
      name: volName.trim(),
      email: volEmail.trim().toLowerCase(),
      city: volCity.trim(),
      interest: volInterest,
      availability: volAvail,
    });
    setVolunteers(loadVolunteers());
    setVolConfirmed(true);
    setVolName('');
    setVolEmail('');
  };

  const handlePartnerSubmit = (e: FormEvent) => {
    e.preventDefault();
    savePartnerInquiry({
      organization: orgName.trim(),
      contactName: contactPerson.trim(),
      email: orgEmail.trim(),
      partnershipType: partnerType,
      message: partnerNotes.trim(),
    });
    setPartnerConfirmed(true);
    setOrgName('');
    setContactPerson('');
    setOrgEmail('');
    setPartnerNotes('');
  };

  const editorial = TAB_EDITORIAL[activeTab];
  const hasActivity = donations.length > 0 || volunteers.length > 0;

  return (
    <div>
      <SubpageHero
        title="Get Involved"
        subtitle="Be the reason for someone's smile."
        image="/images/program-community.jpg"
        imageAlt="Community volunteers working together outdoors"
      />

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Classic Editorial Split */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Story + Stacked Pillar Cards */}
          <div className="min-w-0 lg:col-span-5">
            <h2 className="break-words font-serif text-[clamp(1.5rem,4.5vw,1.875rem)] font-medium leading-tight tracking-tight text-[#142218]">
              {editorial.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4f5d53]">
              {editorial.copy}
            </p>

            <div
              role="tablist"
              aria-label="Ways to get involved"
              className="mt-7 space-y-3"
            >
              {PILLAR_ITEMS.map((item) => {
                const selected = activeTab === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveTab(item.id);
                      setLatestReceipt(null);
                      setVolConfirmed(false);
                      setPartnerConfirmed(false);
                      if (window.innerWidth < 1024) {
                        window.requestAnimationFrame(() => {
                          formSheetRef.current?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                        });
                      }
                    }}
                    className={`group flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-150 ${
                      selected
                        ? item.activeCardClass
                        : 'border-[#e6e0cf] bg-white shadow-[0_4px_14px_-8px_rgba(20,34,24,0.06)] hover:border-[#cfc7b2]'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <Icon
                        className={`h-6 w-6 shrink-0 ${item.iconClass}`}
                        strokeWidth={1.75}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#142218]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5d6b60]">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        selected ? item.activeArrowClass : item.hoverArrowClass
                      }`}
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>

            {hasActivity && (
              <div className="mt-6 border-t border-[#e6e0cf] pt-5">
                <h3 className="text-xs font-semibold text-[#142218]">
                  Recent Confirmations
                </h3>
                <div className="mt-3 divide-y divide-[#e6e0cf]">
                  {donations.slice(0, 3).map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center justify-between gap-3 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-[#142218]">{d.donorName}</p>
                        <p className="truncate text-[11px] text-[#6a766d]">{d.receiptNo}</p>
                      </div>
                      <span className="shrink-0 font-mono font-semibold tabular-nums text-[#0d2316]">
                        ₹{d.amount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                  {volunteers.slice(0, 2).map((v) => (
                    <div
                      key={v.id}
                      className="flex items-center justify-between gap-3 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-[#142218]">{v.name}</p>
                        <p className="truncate text-[11px] text-[#6a766d]">{v.city}</p>
                      </div>
                      <span className="shrink-0 text-[11px] font-medium text-[#4e7a25]">
                        Volunteer
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Crisp Classic Form Sheet */}
          <div
            ref={formSheetRef}
            className="min-w-0 scroll-mt-24 rounded-2xl border border-[#dfd8c5] bg-white p-5 shadow-[0_8px_30px_-18px_rgba(20,34,24,0.12)] sm:p-9 lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {activeTab === 'donate' && (
                <motion.div
                  key="donate"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="break-words font-serif text-[clamp(1.25rem,4vw,1.5rem)] font-medium text-[#142218]">
                    Make an Impact Contribution
                  </h3>
                  <p className="mt-1 text-xs text-[#5d6b60]">
                    All donations qualify for 80G tax deduction and receive an instant pledge receipt.
                  </p>

                  {latestReceipt ? (
                    <div className="mt-6 rounded-xl border border-[#cde0aa] bg-[#f4f8ec] p-6">
                      <div className="flex items-center gap-2 text-[#4e7a25]">
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <span className="text-sm font-semibold">
                          Pledge Confirmed &mdash; {latestReceipt.receiptNo}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#2b3a30]">
                        Thank you, <strong>{latestReceipt.donorName}</strong>. Your{' '}
                        {latestReceipt.frequency === 'monthly' ? 'monthly' : 'one-time'} gift of{' '}
                        <strong className="font-mono tabular-nums">
                          ₹{latestReceipt.amount.toLocaleString('en-IN')}
                        </strong>{' '}
                        toward <strong>{latestReceipt.programFocus}</strong> has been logged.
                      </p>
                      <button
                        type="button"
                        onClick={() => setLatestReceipt(null)}
                        className={`mt-4 px-4 py-2 text-xs font-semibold ${PRIMARY_BTN_CLASS}`}
                      >
                        Make Another Contribution
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleDonateSubmit} className="mt-6 space-y-5">
                      <div>
                        <span className={LABEL_CLASS}>Frequency</span>
                        <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#dfd8c5] bg-[#faf9f5] p-1">
                          {(['once', 'monthly'] as const).map((mode) => (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => setFreq(mode)}
                              className={`rounded-lg py-2.5 text-xs font-semibold transition-all ${
                                freq === mode
                                  ? 'bg-gradient-to-r from-[#2e5a20] to-[#4e7a25] text-white shadow-xs'
                                  : 'text-[#4f5d53] hover:text-[#142218]'
                              }`}
                            >
                              {mode === 'once' ? 'Give Once' : 'Support Every Month'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className={LABEL_CLASS}>Select Amount</span>
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                          {[500, 1500, 5000].map((val) => {
                            const active = !isCustomAmount && amount === val && !customAmount;
                            return (
                              <button
                                key={val}
                                type="button"
                                onClick={() => {
                                  setAmount(val);
                                  setCustomAmount('');
                                  setIsCustomAmount(false);
                                }}
                                className={`rounded-lg border py-2.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                                  active
                                    ? 'border-[#4e7a25] bg-gradient-to-br from-[#f4f8ec] to-[#eaf2dc] text-[#1d3f27] ring-1 ring-[#4e7a25]/30'
                                    : 'border-[#d7d1bf] bg-white text-[#3c4a40] hover:border-[#4e7a25]/50 hover:bg-[#faf9f5]'
                                }`}
                              >
                                ₹{val.toLocaleString('en-IN')}
                              </button>
                            );
                          })}
                          <button
                            type="button"
                            onClick={() => {
                              setIsCustomAmount(true);
                              setTimeout(() => customInputRef.current?.focus(), 0);
                            }}
                            className={`rounded-lg border py-2.5 text-xs font-semibold transition-colors ${
                              isCustomAmount || Boolean(customAmount)
                                ? 'border-[#4e7a25] bg-gradient-to-br from-[#f4f8ec] to-[#eaf2dc] text-[#1d3f27] ring-1 ring-[#4e7a25]/30'
                                : 'border-[#d7d1bf] bg-white text-[#3c4a40] hover:border-[#4e7a25]/50 hover:bg-[#faf9f5]'
                            }`}
                          >
                            Custom
                          </button>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="custom-amount" className={LABEL_CLASS}>
                            Custom Amount (₹)
                          </label>
                          <input
                            ref={customInputRef}
                            id="custom-amount"
                            type="number"
                            min={1}
                            required={isCustomAmount}
                            placeholder="Any amount (e.g. ₹10, ₹20)"
                            value={customAmount}
                            onFocus={() => setIsCustomAmount(true)}
                            onChange={(e) => {
                              setIsCustomAmount(true);
                              setCustomAmount(e.target.value);
                            }}
                            className={`${INPUT_CLASS} font-mono tabular-nums`}
                          />
                        </div>
                        <div>
                          <span className={LABEL_CLASS}>Program Focus</span>
                          <SimpleSelect
                            value={programFocus}
                            onChange={setProgramFocus}
                            ariaLabel="Program focus"
                            options={[
                              'Education & Skill Development',
                              'Health & Wellness',
                              'Environment & Cleanliness',
                              'Community Women Empowerment',
                              'Disaster Relief',
                            ]}
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="donor-name" className={LABEL_CLASS}>
                            Full Name
                          </label>
                          <input
                            id="donor-name"
                            type="text"
                            required
                            placeholder="Your full name"
                            value={donorName}
                            onChange={(e) => setDonorName(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label htmlFor="donor-email" className={LABEL_CLASS}>
                            Gmail for 80G Receipt
                          </label>
                          <input
                            id="donor-email"
                            type="email"
                            required
                            placeholder="yourname@gmail.com"
                            value={donorEmail}
                            onChange={(e) => {
                              setDonorEmail(e.target.value);
                              if (donorEmailError) setDonorEmailError(null);
                            }}
                            aria-invalid={Boolean(donorEmailError)}
                            className={`${INPUT_CLASS} ${
                              donorEmailError ? 'border-[#b74134] focus:border-[#b74134]' : ''
                            }`}
                          />
                          {donorEmailError && (
                            <p className="mt-1 text-[11px] font-medium text-[#b74134]">
                              {donorEmailError}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className={`w-full px-6 py-3 text-sm font-semibold ${PRIMARY_BTN_CLASS}`}
                      >
                        <Heart className="h-4 w-4 shrink-0" />
                        <span>
                          Share Hope &middot; ₹{effectiveAmount.toLocaleString('en-IN')}
                          {freq === 'monthly' ? ' / month' : ''}
                        </span>
                      </button>
                      <p className="text-center text-[11px] text-[#5d6b60]">
                        Every rupee helps bring education, healthcare, and dignity to families across Maharashtra.
                      </p>
                    </form>
                  )}
                </motion.div>
              )}

              {activeTab === 'volunteer' && (
                <motion.div
                  key="volunteer"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="break-words font-serif text-[clamp(1.25rem,4vw,1.5rem)] font-medium text-[#142218]">
                    Volunteer Registration
                  </h3>
                  <p className="mt-1 text-xs text-[#5d6b60]">
                    Join local weekend drives in Kolhapur, Satara, Sangli, or Pune.
                  </p>

                  {volConfirmed ? (
                    <div className="mt-6 rounded-xl border border-[#cde0aa] bg-[#f4f8ec] p-6">
                      <div className="flex items-center gap-2 text-[#4e7a25]">
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <span className="text-sm font-semibold">
                          Volunteer Profile Registered
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#2b3a30]">
                        Our volunteer coordinator will send upcoming field schedules for{' '}
                        <strong>{volInterest}</strong>.
                      </p>
                      <button
                        type="button"
                        onClick={() => setVolConfirmed(false)}
                        className={`mt-4 px-4 py-2 text-xs font-semibold ${PRIMARY_BTN_CLASS}`}
                      >
                        Register Another Volunteer
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleVolunteerSubmit} className="mt-6 space-y-5">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="vol-name" className={LABEL_CLASS}>
                            Full Name
                          </label>
                          <input
                            id="vol-name"
                            type="text"
                            required
                            placeholder="Your full name"
                            value={volName}
                            onChange={(e) => setVolName(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label htmlFor="vol-email" className={LABEL_CLASS}>
                            Gmail Address
                          </label>
                          <input
                            id="vol-email"
                            type="email"
                            required
                            placeholder="yourname@gmail.com"
                            value={volEmail}
                            onChange={(e) => {
                              setVolEmail(e.target.value);
                              if (volEmailError) setVolEmailError(null);
                            }}
                            aria-invalid={Boolean(volEmailError)}
                            className={`${INPUT_CLASS} ${
                              volEmailError ? 'border-[#b74134] focus:border-[#b74134]' : ''
                            }`}
                          />
                          {volEmailError && (
                            <p className="mt-1 text-[11px] font-medium text-[#b74134]">
                              {volEmailError}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label htmlFor="vol-city" className={LABEL_CLASS}>
                            City / District
                          </label>
                          <input
                            id="vol-city"
                            type="text"
                            required
                            placeholder="City / District"
                            value={volCity}
                            onChange={(e) => setVolCity(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <span className={LABEL_CLASS}>Area of Interest</span>
                          <SimpleSelect
                            value={volInterest}
                            onChange={setVolInterest}
                            ariaLabel="Volunteer interest"
                            options={[
                              'Teaching & Mentorship',
                              'Health Camp Logistics',
                              'Tree Plantation & Eco Drives',
                              'Community Outreach',
                            ]}
                          />
                        </div>
                        <div>
                          <span className={LABEL_CLASS}>Availability</span>
                          <SimpleSelect
                            value={volAvail}
                            onChange={setVolAvail}
                            ariaLabel="Volunteer availability"
                            options={[
                              'Weekends (Sat–Sun)',
                              'Weekdays Flexible',
                              'Monthly Field Camps',
                            ]}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className={`w-full px-6 py-3 text-sm font-semibold ${PRIMARY_BTN_CLASS}`}
                      >
                        <span>Register as Volunteer</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  )}
                </motion.div>
              )}

              {activeTab === 'partner' && (
                <motion.div
                  key="partner"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="break-words font-serif text-[clamp(1.25rem,4vw,1.5rem)] font-medium text-[#142218]">
                    Institutional &amp; CSR Partnership Desk
                  </h3>
                  <p className="mt-1 text-xs text-[#5d6b60]">
                    Collaborate with our field team on measurable regional development programs.
                  </p>

                  {partnerConfirmed ? (
                    <div className="mt-6 rounded-xl border border-[#cde0aa] bg-[#f4f8ec] p-6">
                      <div className="flex items-center gap-2 text-[#4e7a25]">
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <span className="text-sm font-semibold">
                          CSR Proposal Logged
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#2b3a30]">
                        Our partnerships lead will share our annual audit &amp; Form-1 dossier within 1 business day.
                      </p>
                      <button
                        type="button"
                        onClick={() => setPartnerConfirmed(false)}
                        className={`mt-4 px-4 py-2 text-xs font-semibold ${PRIMARY_BTN_CLASS}`}
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handlePartnerSubmit} className="mt-6 space-y-5">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="org-name" className={LABEL_CLASS}>
                            Organization / Institution
                          </label>
                          <input
                            id="org-name"
                            type="text"
                            required
                            placeholder="Organization name"
                            value={orgName}
                            onChange={(e) => setOrgName(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-person" className={LABEL_CLASS}>
                            Contact Person
                          </label>
                          <input
                            id="contact-person"
                            type="text"
                            required
                            placeholder="Representative name"
                            value={contactPerson}
                            onChange={(e) => setContactPerson(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="org-email" className={LABEL_CLASS}>
                            Official Email
                          </label>
                          <input
                            id="org-email"
                            type="email"
                            required
                            placeholder="partnerships@organization.org"
                            value={orgEmail}
                            onChange={(e) => setOrgEmail(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <span className={LABEL_CLASS}>Partnership Type</span>
                          <SimpleSelect
                            value={partnerType}
                            onChange={setPartnerType}
                            ariaLabel="Partnership type"
                            options={[
                              'CSR Grant Partnership',
                              'Municipal / Civic Collaboration',
                              'In-Kind Medical or School Supplies',
                              'Employee Volunteering Program',
                            ]}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="partner-notes" className={LABEL_CLASS}>
                          Partnership Objectives
                        </label>
                        <textarea
                          id="partner-notes"
                          rows={3}
                          placeholder="Brief overview of partnership objectives..."
                          value={partnerNotes}
                          onChange={(e) => setPartnerNotes(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </div>

                      <button
                        type="submit"
                        className={`w-full px-6 py-3 text-sm font-semibold ${PRIMARY_BTN_CLASS}`}
                      >
                        <span>Submit Partnership Request</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
