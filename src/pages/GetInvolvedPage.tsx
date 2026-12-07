import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SubpageHero } from '@/components/SubpageHero';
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

export function GetInvolvedPage({ initialTab }: GetInvolvedPageProps) {
  const [activeTab, setActiveTab] = useState<InvolvedTab>(initialTab);
  const [donations, setDonations] = useState(() => loadDonations());
  const [volunteers, setVolunteers] = useState(() => loadVolunteers());

  // Donate state
  const [amount, setAmount] = useState<number>(1500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [freq, setFreq] = useState<'once' | 'monthly'>('once');
  const [programFocus, setProgramFocus] = useState('Education & Skill Development');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [latestReceipt, setLatestReceipt] = useState<DonationRecord | null>(null);

  // Volunteer state
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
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
    const saved = saveDonation({
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim(),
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
    saveVolunteer({
      name: volName.trim(),
      email: volEmail.trim(),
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

  return (
    <div>
      <SubpageHero
        title="Get Involved"
        subtitle="Be the reason for someone's smile."
        image="/images/program-community.jpg"
        imageAlt="Community volunteers working together outdoors"
      />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        {/* 3 Pillar Switcher Cards matching Get Involved page mockup */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {(
            [
              {
                num: '01',
                id: 'volunteer' as const,
                title: 'Volunteer',
                desc: 'Share your time and skills.',
              },
              {
                num: '02',
                id: 'donate' as const,
                title: 'Donate',
                desc: 'Support our initiatives.',
              },
              {
                num: '03',
                id: 'partner' as const,
                title: 'Partner',
                desc: 'Grow our impact together.',
              },
            ] as const
          ).map((card) => {
            const selected = activeTab === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  setActiveTab(card.id);
                  setLatestReceipt(null);
                  setVolConfirmed(false);
                  setPartnerConfirmed(false);
                }}
                className={`flex flex-col items-start rounded-2xl border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
                  selected
                    ? 'border-[#0d2316] bg-[#eef3e3]'
                    : 'border-[#e5e2d5] bg-[#f7f6f0] hover:border-[#4e7a25]/50 hover:bg-white'
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold tracking-widest ${
                    selected ? 'text-[#4e7a25]' : 'text-[#6c7d71]'
                  }`}
                >
                  {card.num}
                </span>
                <h2 className="mt-2 text-base font-extrabold text-[#142218]">
                  {card.title}
                </h2>
                <p className="mt-1 text-xs text-[#4f5d53]">{card.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Active Interactive Form Workspace */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#e7e2d3] bg-white p-6 sm:p-8 lg:col-span-7">
            {activeTab === 'donate' && (
              <>
                <h3 className="text-xl font-extrabold text-[#142218]">
                  Make an Impact Contribution
                </h3>
                <p className="mt-1 text-xs text-[#55645a]">
                  All donations qualify for 80G tax deduction and receive an instant pledge receipt.
                </p>

                {latestReceipt ? (
                  <div className="mt-5 rounded-2xl border border-[#cde0aa] bg-[#f3f7ea] p-6">
                    <div className="flex items-center gap-2 text-[#4e7a25]">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="text-sm font-extrabold">
                        Pledge Confirmed &mdash; {latestReceipt.receiptNo}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#2b3a30]">
                      Thank you, <strong>{latestReceipt.donorName}</strong>! Your{' '}
                      {latestReceipt.frequency === 'monthly' ? 'monthly' : 'one-time'} gift of{' '}
                      <strong>₹{latestReceipt.amount.toLocaleString('en-IN')}</strong> toward{' '}
                      <strong>{latestReceipt.programFocus}</strong> has been logged.
                    </p>
                    <button
                      type="button"
                      onClick={() => setLatestReceipt(null)}
                      className="mt-4 rounded-full bg-[#0d2316] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#193b27]"
                    >
                      Make Another Contribution
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleDonateSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-2 gap-2 rounded-full border border-[#e7e2d3] bg-[#f8f6ef] p-1">
                      {(['once', 'monthly'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setFreq(mode)}
                          className={`rounded-full py-2 text-xs font-bold transition-colors ${
                            freq === mode
                              ? 'bg-[#0d2316] text-white'
                              : 'text-[#455449] hover:text-[#142218]'
                          }`}
                        >
                          {mode === 'once' ? 'One-Time Gift' : 'Monthly Support'}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {[500, 1500, 3000, 5000].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => {
                            setAmount(val);
                            setCustomAmount('');
                          }}
                          className={`rounded-xl border py-2.5 text-xs font-bold ${
                            amount === val && !customAmount
                              ? 'border-[#4e7a25] bg-[#eef3e3] text-[#142218]'
                              : 'border-[#e2dbc8] bg-[#faf8f3] text-[#455449]'
                          }`}
                        >
                          ₹{val.toLocaleString('en-IN')}
                        </button>
                      ))}
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="number"
                        min={100}
                        placeholder="Custom Amount (₹)"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      />
                      <select
                        value={programFocus}
                        onChange={(e) => setProgramFocus(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      >
                        <option>Education &amp; Skill Development</option>
                        <option>Health &amp; Wellness</option>
                        <option>Environment &amp; Cleanliness</option>
                        <option>Community Women Empowerment</option>
                        <option>Disaster Relief</option>
                      </select>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email for 80G Receipt"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#0d2316] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#193b27] active:scale-[0.98]"
                    >
                      Complete Pledge &middot; ₹{effectiveAmount.toLocaleString('en-IN')} &rarr;
                    </button>
                  </form>
                )}
              </>
            )}

            {activeTab === 'volunteer' && (
              <>
                <h3 className="text-xl font-extrabold text-[#142218]">
                  Volunteer Registration
                </h3>
                <p className="mt-1 text-xs text-[#55645a]">
                  Join local weekend drives in Kolhapur, Satara, Sangli, or Pune.
                </p>

                {volConfirmed ? (
                  <div className="mt-5 rounded-2xl border border-[#cde0aa] bg-[#f3f7ea] p-6">
                    <div className="flex items-center gap-2 text-[#4e7a25]">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="text-sm font-extrabold">
                        Volunteer Profile Registered!
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#2b3a30]">
                      Our volunteer coordinator will send upcoming field schedules for{' '}
                      <strong>{volInterest}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setVolConfirmed(false)}
                      className="mt-4 rounded-full bg-[#0d2316] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#193b27]"
                    >
                      Register Another Volunteer
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleVolunteerSubmit} className="mt-5 space-y-3.5">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={volName}
                        onChange={(e) => setVolName(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={volEmail}
                        onChange={(e) => setVolEmail(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        required
                        placeholder="City / District"
                        value={volCity}
                        onChange={(e) => setVolCity(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      />
                      <select
                        value={volInterest}
                        onChange={(e) => setVolInterest(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      >
                        <option>Teaching &amp; Mentorship</option>
                        <option>Health Camp Logistics</option>
                        <option>Tree Plantation &amp; Eco Drives</option>
                        <option>Community Outreach</option>
                      </select>
                      <select
                        value={volAvail}
                        onChange={(e) => setVolAvail(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      >
                        <option>Weekends (Sat–Sun)</option>
                        <option>Weekdays Flexible</option>
                        <option>Monthly Field Camps</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#0d2316] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#193b27] active:scale-[0.98]"
                    >
                      Register as Volunteer &rarr;
                    </button>
                  </form>
                )}
              </>
            )}

            {activeTab === 'partner' && (
              <>
                <h3 className="text-xl font-extrabold text-[#142218]">
                  Institutional &amp; CSR Partnership Desk
                </h3>
                <p className="mt-1 text-xs text-[#55645a]">
                  Collaborate with our field team on measurable regional development programs.
                </p>

                {partnerConfirmed ? (
                  <div className="mt-5 rounded-2xl border border-[#cde0aa] bg-[#f3f7ea] p-6">
                    <div className="flex items-center gap-2 text-[#4e7a25]">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="text-sm font-extrabold">
                        CSR Proposal Logged!
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#2b3a30]">
                      Our partnerships lead will share our annual audit &amp; Form-1 dossier within 1 business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setPartnerConfirmed(false)}
                      className="mt-4 rounded-full bg-[#0d2316] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#193b27]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePartnerSubmit} className="mt-5 space-y-3.5">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        placeholder="Organization / Institution Name"
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Contact Person"
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="email"
                        required
                        placeholder="Official Email"
                        value={orgEmail}
                        onChange={(e) => setOrgEmail(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      />
                      <select
                        value={partnerType}
                        onChange={(e) => setPartnerType(e.target.value)}
                        className="rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                      >
                        <option>CSR Grant Partnership</option>
                        <option>Municipal / Civic Collaboration</option>
                        <option>In-Kind Medical or School Supplies</option>
                        <option>Employee Volunteering Program</option>
                      </select>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Brief overview of partnership objectives..."
                      value={partnerNotes}
                      onChange={(e) => setPartnerNotes(e.target.value)}
                      className="w-full rounded-xl border border-[#dfd8c5] bg-[#faf8f3] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#0d2316] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#193b27] active:scale-[0.98]"
                    >
                      Submit Partnership Request &rarr;
                    </button>
                  </form>
                )}
              </>
            )}
          </div>

          {/* Right Live Community Activity Sidebar */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-[#e7e2d3] bg-[#f4f1e6] p-6">
              <h4 className="text-base font-extrabold text-[#142218]">
                Recent Community Activity
              </h4>
              <p className="mt-1 text-xs text-[#55645a]">
                Live pledges and volunteer sign-ups saved in your browser session.
              </p>

              <div className="mt-4 space-y-2.5">
                {donations.slice(0, 3).map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between rounded-xl border border-[#e6e1d3] bg-white px-4 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#142218]">{d.donorName}</p>
                      <p className="text-[11px] text-[#55645a]">
                        {d.programFocus} &middot; {d.receiptNo}
                      </p>
                    </div>
                    <span className="font-extrabold text-[#4e7a25]">
                      ₹{d.amount.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}

                {volunteers.slice(0, 2).map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between rounded-xl border border-[#e6e1d3] bg-white px-4 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#142218]">{v.name}</p>
                      <p className="text-[11px] text-[#55645a]">
                        {v.interest} &middot; {v.city}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#eef3e3] px-2.5 py-0.5 text-[10px] font-bold text-[#4e7a25]">
                      Volunteer
                    </span>
                  </div>
                ))}

                {donations.length === 0 && volunteers.length === 0 && (
                  <p className="rounded-xl border border-dashed border-[#d8d1be] bg-white/70 px-4 py-5 text-center text-xs text-[#647267]">
                    Submit a pledge or volunteer registration to see live confirmation receipts appear here.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Dark Forest CTA */}
      <section className="relative overflow-clip bg-[#0d2316] py-14 text-center text-white">
        <div className="relative z-10 mx-auto max-w-2xl px-6">
          <h2 className="text-2xl font-extrabold text-white">
            Together, we can create a greater impact.
          </h2>
          <button
            type="button"
            onClick={() => setActiveTab('donate')}
            className="mt-4 rounded-full bg-[#b2dc52] px-6 py-2.5 text-xs font-bold text-[#102417] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a3ce42] active:scale-[0.98] sm:text-sm"
          >
            Get Involved &rarr;
          </button>
        </div>
      </section>
    </div>
  );
}
