import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { BotanicalLeafCorner } from '@/components/BrandMark';
import { CONTACT_INFO } from '@/data/foundationData';
import { loadContacts, saveContact } from '@/lib/foundationStore';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState(() => loadContacts());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    saveContact({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    setHistory(loadContacts());
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="relative overflow-clip bg-[#faf9f5] pb-20 pt-12 sm:pt-16">
      {/* Subtle botanical wave accent along the bottom matching Contact Us mockup */}
      <svg
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full"
        aria-hidden="true"
      >
        <path
          d="M0 95C340 35 690 125 1040 85C1240 62 1365 30 1440 18V160H0V95Z"
          fill="#d9e7bd"
          fillOpacity="0.45"
        />
        <path
          d="M0 120C380 75 740 140 1100 105C1270 88 1380 60 1440 48V160H0V120Z"
          fill="#629332"
          fillOpacity="0.22"
        />
      </svg>

      <BotanicalLeafCorner className="absolute bottom-0 left-0 h-28 w-28 opacity-40" />
      <BotanicalLeafCorner flip className="absolute bottom-0 right-0 h-28 w-28 opacity-40" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Contact Details + Stylized Kolhapur Map */}
          <div className="lg:col-span-5">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#142218] sm:text-4xl">
              Contact Us
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#4f5d53] sm:text-[15px]">
              Let&apos;s create a positive impact, being a part of our journey.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-center gap-3.5 text-sm font-medium text-[#142218]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e3decb] bg-white">
                  <Phone className="h-4 w-4 text-[#4e7a25]" />
                </span>
                <span>{CONTACT_INFO.phone}</span>
              </div>

              <div className="flex items-center gap-3.5 text-sm font-medium text-[#142218]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e3decb] bg-white">
                  <Mail className="h-4 w-4 text-[#4e7a25]" />
                </span>
                <span>{CONTACT_INFO.email}</span>
              </div>

              <div className="flex items-center gap-3.5 text-sm font-medium text-[#142218]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e3decb] bg-white">
                  <MapPin className="h-4 w-4 text-[#4e7a25]" />
                </span>
                <span>{CONTACT_INFO.address}</span>
              </div>
            </div>

            {/* Clean Regional Map Illustration Card */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#e3decb] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs font-bold text-[#142218]">
                <span>Field Operations Hub &middot; Kolhapur</span>
                <span className="rounded-full border border-[#e5decb] bg-[#f5f2e8] px-2.5 py-0.5 text-[11px] text-[#4e7a25]">
                  {CONTACT_INFO.hours}
                </span>
              </div>

              <svg
                viewBox="0 0 360 150"
                fill="none"
                className="mt-4 w-full rounded-xl border border-[#e6e1d3] bg-[#faf9f5]"
                aria-label="Kolhapur, Maharashtra service region map"
              >
                <path
                  d="M15 95C85 72 135 125 215 88C275 60 315 80 350 55"
                  stroke="#d6dec5"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M40 30L165 78L295 36"
                  stroke="#e5e0cf"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                />
                <circle cx="165" cy="78" r="14" fill="#b2dc52" fillOpacity="0.45" />
                <circle cx="165" cy="78" r="6" fill="#0d2316" />
                <text x="180" y="75" fill="#142218" fontSize="11" fontWeight="700">
                  Kolhapur HQ
                </text>
                <text x="180" y="89" fill="#55645a" fontSize="9">
                  Maharashtra, India
                </text>
              </svg>
            </div>
          </div>

          {/* Right Interactive Contact Form */}
          <div className="rounded-3xl border border-[#e6e0cf] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-[#cde0aa] bg-[#f3f7ea] p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#4e7a25]" />
                <h2 className="mt-3 text-lg font-extrabold text-[#142218]">
                  Message Received!
                </h2>
                <p className="mt-1 text-xs text-[#4f5d53]">
                  Thank you for writing to Divyaswapn Foundation. Our Kolhapur office will respond within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 rounded-full bg-[#0d2316] px-5 py-2 text-xs font-bold text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#142218]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#dfd8c5] bg-[#faf9f5] px-4 py-3 text-sm outline-none focus:border-[#4e7a25]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#142218]">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#dfd8c5] bg-[#faf9f5] px-4 py-3 text-sm outline-none focus:border-[#4e7a25]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#142218]">
                    Your Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Tell us how you'd like to collaborate, volunteer, or nominate a community..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-[#dfd8c5] bg-[#faf9f5] px-4 py-3 text-sm outline-none focus:border-[#4e7a25]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0d2316] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1a3e28]"
                >
                  Send Message
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            {history.length > 0 && (
              <div className="mt-6 border-t border-[#efeadd] pt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                  Recent Sent Inquiries ({history.length})
                </p>
                <div className="mt-2 space-y-2">
                  {history.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#ebe6d8] bg-[#faf9f5] px-3.5 py-2 text-xs"
                    >
                      <span className="font-bold text-[#142218]">{item.name}</span>{' '}
                      <span className="text-[#647267]">&middot; {item.createdAt}</span>
                      <p className="mt-0.5 line-clamp-1 text-[#4f5d53]">{item.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
