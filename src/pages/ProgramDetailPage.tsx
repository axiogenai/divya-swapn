import { useState, type FormEvent } from 'react';
import { SubpageHero } from '@/components/SubpageHero';
import { ALL_PROGRAMS, type ProgramItem } from '@/data/foundationData';
import { saveDonation, type DonationRecord } from '@/lib/foundationStore';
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

  const [amount, setAmount] = useState<number>(1500);
  const [freq, setFreq] = useState<'once' | 'monthly'>('once');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [receipt, setReceipt] = useState<DonationRecord | null>(null);

  const handleDonate = (e: FormEvent) => {
    e.preventDefault();
    const saved = saveDonation({
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim(),
      amount,
      frequency: freq,
      programFocus: program.title,
    });
    setReceipt(saved);
    setDonorName('');
    setDonorEmail('');
  };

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
          <div className="space-y-8 lg:col-span-7">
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
              <h2 className="text-2xl font-extrabold text-[#142218]">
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

          {/* Right Support / Donate Panel */}
          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-3xl border border-[#e6e0cf] bg-white p-6 shadow-xs sm:p-7">
              <h3 className="text-lg font-extrabold text-[#142218]">
                Support {program.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#55645a]">
                Direct your 80G tax-exempt contribution specifically to this program.
              </p>

              {receipt ? (
                <div className="mt-5 rounded-2xl border border-[#cde0aa] bg-[#f3f7ea] p-5">
                  <p className="text-sm font-extrabold text-[#4e7a25]">
                    Pledge Confirmed &middot; {receipt.receiptNo}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#2b3a30]">
                    Thank you, <strong>{receipt.donorName}</strong>! Your gift of{' '}
                    <strong>₹{receipt.amount.toLocaleString('en-IN')}</strong> toward{' '}
                    <strong>{receipt.programFocus}</strong> is saved.
                  </p>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-4 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-4 py-2 text-xs font-bold text-white transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25]"
                  >
                    Make Another Pledge
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDonate} className="mt-5 space-y-4">
                  <div className="grid grid-cols-2 gap-2 rounded-full border border-[#e6e0cf] bg-[#faf9f5] p-1">
                    {(['once', 'monthly'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setFreq(mode)}
                        className={`rounded-full py-1.5 text-xs font-bold transition-colors ${
                          freq === mode
                            ? 'bg-gradient-to-r from-[#2e5a20] to-[#4e7a25] text-white'
                            : 'text-[#455449] hover:text-[#142218]'
                        }`}
                      >
                        {mode === 'once' ? 'One-Time' : 'Monthly'}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[500, 1500, 3000, 5000].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAmount(val)}
                        className={`rounded-xl border py-2.5 text-xs font-bold ${
                          amount === val
                            ? 'border-[#4e7a25] bg-[#eef3e3] text-[#142218]'
                            : 'border-[#e2dbc8] bg-[#faf9f5] text-[#455449]'
                        }`}
                      >
                        ₹{val.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full rounded-xl border border-[#dfd8c5] bg-[#faf9f5] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                  />

                  <input
                    type="email"
                    required
                    placeholder="Email for 80G Receipt"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#dfd8c5] bg-[#faf9f5] px-3.5 py-2.5 text-sm outline-none focus:border-[#4e7a25]"
                  />

                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
                  >
                    Contribute &middot; ₹{amount.toLocaleString('en-IN')} &rarr;
                  </button>
                </form>
              )}

              <div className="mt-5 border-t border-[#efeadd] pt-4 text-center">
                <button
                  type="button"
                  onClick={() => onNavigate('/get-involved', 'tab=volunteer')}
                  className="text-xs font-bold text-[#4e7a25] hover:underline"
                >
                  Prefer to volunteer your time? Register here &rarr;
                </button>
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
