import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Pencil,
  Send,
  User,
} from 'lucide-react';
import { CONTACT_INFO } from '@/data/foundationData';
import { validateGmailAddress } from '@/lib/emailValidation';
import { loadContacts, saveContact } from '@/lib/foundationStore';

interface ContactPageProps {
  embedded?: boolean;
}

export function ContactPage({ embedded = false }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState(() => loadContacts());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const error = validateGmailAddress(email);
    if (error) {
      setEmailError(error);
      return;
    }
    setEmailError(null);
    saveContact({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
    });
    setHistory(loadContacts());
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const HeadingTag = embedded ? 'h2' : 'h1';

  return (
    <div className="bg-[#faf9f5]">
      <section
        className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${
          embedded ? 'max-w-[1440px] py-12 sm:py-16' : 'max-w-6xl pb-8 pt-8 sm:pt-10'
        }`}
      >
        <div className="grid items-start gap-7 lg:grid-cols-12">
          {/* Left: Get In Touch, 3 Contact Cards, Kolhapur Map */}
          <div className="min-w-0 lg:col-span-5 lg:pt-2">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4e7a25]">
                Get In Touch
              </span>
              <span className="h-px w-16 bg-gradient-to-r from-[#cfc7b2] to-transparent" />
            </div>

            <HeadingTag className="mt-1.5 break-words font-serif text-[clamp(1.65rem,4.5vw,2.25rem)] font-semibold tracking-tight text-[#142218]">
              Contact Us
            </HeadingTag>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4f5d53] sm:text-sm">
              Let&apos;s create a positive impact, being a part of our journey.
            </p>

            {/* 3 Contact Cards */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-[#e7e1d1] bg-white px-3 py-2.5 shadow-[0_6px_18px_-12px_rgba(20,34,24,0.12)] transition-all hover:-translate-y-0.5 hover:border-[#4e7a25]/45"
              >
                <div className="flex items-center gap-2">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 shrink-0 text-[#1b4328]" aria-hidden="true">
                    <path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 0 0 6.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 18 15.352V16.5a1.5 1.5 0 0 1-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 0 1 2.43 8.326 13.019 13.019 0 0 1 2 5V3.5Z" />
                  </svg>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#55645a]">Call Us</span>
                </div>
                <p className="mt-2 break-words text-[11px] font-bold text-[#142218]">
                  {CONTACT_INFO.phone}
                </p>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                title={CONTACT_INFO.email}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-[#e7e1d1] bg-white px-2.5 py-2.5 shadow-[0_6px_18px_-12px_rgba(20,34,24,0.12)] transition-all hover:-translate-y-0.5 hover:border-[#4e7a25]/45"
              >
                <div className="flex items-center gap-2">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 shrink-0 text-[#1b4328]" aria-hidden="true">
                    <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" />
                    <path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" />
                  </svg>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#55645a]">Email Us</span>
                </div>
                <p className="mt-2 truncate text-[10.5px] font-bold text-[#142218]">
                  {CONTACT_INFO.email}
                </p>
              </a>

              <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#e7e1d1] bg-white px-3 py-2.5 shadow-[0_6px_18px_-12px_rgba(20,34,24,0.12)]">
                <div className="flex items-center gap-2">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 shrink-0 text-[#1b4328]" aria-hidden="true">
                    <path fillRule="evenodd" d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#55645a]">Location</span>
                </div>
                <p className="mt-2 text-[10.5px] font-bold leading-snug text-[#142218]">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>

            {/* Regional Operations Map Card */}
            <div className="mt-3.5 overflow-hidden rounded-xl border border-[#e7e1d1] bg-white p-3.5 shadow-[0_10px_24px_-14px_rgba(20,34,24,0.12)]">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#163622]" />
                <div>
                  <p className="text-[10px] text-[#5d6b60]">
                    Our Field Operations Hub
                  </p>
                  <p className="text-xs font-bold leading-tight text-[#142218]">
                    Kolhapur
                  </p>
                </div>
              </div>

              <div className="relative mt-3 h-32 w-full overflow-hidden rounded-lg border border-[#e6e1d3] bg-[#f2f1e8]">
                <svg
                  viewBox="0 0 480 180"
                  fill="none"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  aria-label="Kolhapur, Maharashtra service region map"
                >
                  <rect width="480" height="180" fill="#f2f1e8" />
                  <path
                    d="M0 110C95 92 150 138 250 105C340 75 405 90 480 62V180H0V110Z"
                    fill="#e7ecd8"
                  />
                  <path
                    d="M0 70C110 88 180 42 290 56C365 65 425 48 480 34"
                    stroke="#d7e4ec"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M35 165L165 92L310 125L450 38"
                    stroke="#ffffff"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M115 15L210 168"
                    stroke="#ffffff"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M270 12L355 168"
                    stroke="#e5e0cf"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M20 45L455 140"
                    stroke="#e5e0cf"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />
                </svg>

                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  title="Kolhapur HQ, Maharashtra, India"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-8 w-8 text-[#163622] drop-shadow-[0_4px_8px_rgba(20,34,24,0.3)]"
                    aria-label="Kolhapur HQ, Maharashtra, India"
                  >
                    <path
                      fillRule="evenodd"
                      d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Elevated Send a Message Card */}
          <div className="min-w-0 rounded-2xl bg-[#163622] pl-[5px] shadow-[0_16px_40px_-22px_rgba(20,34,24,0.18)] lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#e5dfd0] bg-white p-5 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-32 w-36 select-none overflow-hidden"
              >
                <img
                  src="/images/hero-leaves-right.png"
                  alt=""
                  className="h-full w-full object-cover object-top-right opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-white/45 to-white" />
              </div>

            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4e7a25]">
                  Send a Message
                </span>
                <span className="h-px w-16 bg-gradient-to-r from-[#cfc7b2] to-transparent" />
              </div>

              <h2 className="mt-1 font-serif text-xl font-semibold tracking-tight text-[#142218] sm:text-2xl">
                We&apos;d Love to Hear From You
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#55645a]">
                Have a question, suggestion, or want to get involved? Fill out the form below.
              </p>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#cde0aa] bg-[#f3f7ea] p-6">
                <div className="flex items-center gap-2 text-[#4e7a25]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-sm font-bold">
                    Message Received &mdash; Thank You!
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#2b3a30]">
                  Our Kolhapur coordinator team has logged your inquiry and will reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2 text-xs font-bold text-white transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#142218]">
                      Your Name <span className="text-[#b74134]">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c877f]" />
                      <input
                        type="text"
                        required
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-[#dfd8c5] bg-[#faf9f5] py-2.5 pl-10 pr-3.5 text-sm text-[#142218] outline-none transition-colors focus:border-[#4e7a25] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#142218]">
                      Your Gmail <span className="text-[#b74134]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c877f]" />
                      <input
                        type="email"
                        required
                        placeholder="yourname@gmail.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) setEmailError(null);
                        }}
                        aria-invalid={Boolean(emailError)}
                        className={`w-full rounded-xl border bg-[#faf9f5] py-2.5 pl-10 pr-3.5 text-sm text-[#142218] outline-none transition-colors focus:bg-white ${
                          emailError
                            ? 'border-[#b74134] focus:border-[#b74134]'
                            : 'border-[#dfd8c5] focus:border-[#4e7a25]'
                        }`}
                      />
                    </div>
                    {emailError && (
                      <p className="mt-1 text-[11px] font-medium text-[#b74134]">
                        {emailError}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#142218]">
                    Your Message <span className="text-[#b74134]">*</span>
                  </label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      required
                      placeholder="Tell us how you'd like to collaborate, volunteer, or nominate a community..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-[#dfd8c5] bg-[#faf9f5] py-2.5 pl-4 pr-10 text-sm text-[#142218] outline-none transition-colors focus:border-[#4e7a25] focus:bg-white"
                    />
                    <Pencil className="pointer-events-none absolute right-3.5 top-3 h-3.5 w-3.5 text-[#8c968e]" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(46,90,32,0.55)] transition-all duration-150 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.99]"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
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

      {/* Bottom Dark Forest Banner: Together for a Better Maharashtra */}
      <section className="relative w-full overflow-hidden bg-[#163622] text-white">
        {/* Gentle top organic wave matching reference */}
        <svg
          viewBox="0 0 1440 28"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none relative z-10 -mt-px block h-5 w-full sm:h-6"
        >
          <path
            d="M0 4C340 22 920 24 1440 2V0H0V4Z"
            fill="#faf9f5"
          />
        </svg>

        {/* Right curved photo cutout (same on mobile & PC, scaled smoothly) */}
        <div className="absolute inset-y-0 right-0 h-full w-[36%] overflow-hidden sm:w-[33%] lg:w-[32%]">
          <img
            src="/images/contact-tree-banner.jpg"
            alt="Small growing sapling tree symbolizing sustainable community impact"
            className="h-full w-full object-cover object-[64%_center] lg:object-center"
          />
          <svg
            viewBox="0 0 120 200"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-px block h-full w-7 sm:w-14 lg:w-24"
          >
            <path
              d="M0 0H112C58 58 28 128 0 200V0Z"
              fill="#163622"
            />
            <path
              d="M112 0C58 58 28 128 0 200"
              stroke="#c7d9a7"
              strokeOpacity="0.35"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-3.5 pb-6 pt-3 sm:px-6 sm:pb-8 sm:pt-4 lg:grid lg:grid-cols-12 lg:items-center lg:px-8 lg:pb-10 lg:pt-5">
          <div className="min-w-0 w-[64%] sm:w-[67%] lg:col-span-4 lg:w-auto">
            <h2 className="font-serif text-[clamp(1rem,3.6vw,1.7rem)] font-medium italic leading-tight text-white lg:leading-snug">
              Together for a
              <br />
              <span className="text-[#d7e5be]">Better Maharashtra</span>
            </h2>
          </div>

          <div className="mt-3 grid min-w-0 w-[64%] grid-cols-4 gap-1 border-t border-white/15 pt-2.5 sm:mt-4 sm:w-[67%] sm:gap-3 sm:pt-3.5 lg:col-span-5 lg:mt-0 lg:w-auto lg:gap-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            {[
              {
                src: '/images/impact-icon-community.jpg',
                alt: 'Community Development',
                line1: 'Community',
                line2: 'Development',
              },
              {
                src: '/images/impact-icon-trees.jpg',
                alt: 'Health and Sanitation',
                line1: 'Health &',
                line2: 'Sanitation',
              },
              {
                src: '/images/contact-icon-education.jpg',
                alt: 'Education Support',
                line1: 'Education',
                line2: 'Support',
              },
              {
                src: '/images/impact-icon-care.jpg',
                alt: 'Social Welfare',
                line1: 'Social Welfare',
                line2: null,
              },
            ].map((pillar) => (
              <div key={pillar.alt} className="flex min-w-0 flex-col items-center text-center">
                <img
                  src={pillar.src}
                  alt={pillar.alt}
                  className="h-6 w-6 rounded-md border border-white/15 object-cover shadow-xs sm:h-8 sm:w-8 lg:h-9 lg:w-9 lg:rounded-lg"
                />
                <span className="mt-1.5 text-[7.5px] leading-tight text-white/85 sm:text-[9px] lg:mt-2 lg:text-[10px]">
                  {pillar.line1}
                  {pillar.line2 ? (
                    <>
                      <br />
                      {pillar.line2}
                    </>
                  ) : null}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
