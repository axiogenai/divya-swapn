import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { NumberTicker } from '@/components/motion/number-ticker';
import { IMPACT_METRICS } from '@/data/foundationData';
import { useLanguage } from '@/lib/useLanguage';

interface ImpactSectionProps {
  onOpenImpactReport: () => void;
}

const IMPACT_ICON_IMAGES: Record<(typeof IMPACT_METRICS)[number]['icon'], { src: string; alt: string }> = {
  handHeart: {
    src: '/images/impact-icon-care.jpg',
    alt: 'Community care icon',
  },
  trees: {
    src: '/images/impact-icon-trees.jpg',
    alt: 'Native trees planted icon',
  },
  users: {
    src: '/images/impact-icon-community.jpg',
    alt: 'Active volunteers and communities icon',
  },
};

function ImpactMetricIcon({
  icon,
}: {
  icon: (typeof IMPACT_METRICS)[number]['icon'];
}) {
  const asset = IMPACT_ICON_IMAGES[icon];
  return (
    <img
      src={asset.src}
      alt={asset.alt}
      className="h-12 w-12 rounded-xl border border-white/12 object-cover shadow-[0_6px_16px_rgba(0,0,0,0.28)]"
    />
  );
}

export function ImpactSection({ onOpenImpactReport }: ImpactSectionProps) {
  const isMr = useLanguage() === 'mr';
  return (
    <motion.section
      id="impact"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-clip bg-[#0d2316] text-white"
    >
      {/* Full-height wide center-right photo with smooth horizontal feathering into #0d2316 */}
      <div className="pointer-events-none absolute inset-y-0 left-[28%] right-[19%] hidden lg:block">
        <img
          src="/images/impact-planting.jpg"
          alt="Schoolchildren planting a sapling together"
          className="h-full w-full object-cover object-[center_44%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0d2316 0%, rgba(13,35,22,0.82) 14%, rgba(13,35,22,0.12) 32%, rgba(13,35,22,0) 50%, rgba(13,35,22,0.12) 68%, rgba(13,35,22,0.86) 86%, #0d2316 100%)',
          }}
        />
      </div>

      {/* Subtle botanical wave accents & gentle top/bottom #faf9f5 framing waves */}
      <svg
        viewBox="0 0 1440 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block"
        aria-hidden="true"
      >
        <path
          d="M1040 0H1440V128C1305 60 1175 24 1040 0Z"
          fill="#24532c"
          fillOpacity="0.6"
        />
        <path
          d="M1085 460H1440V342C1320 404 1200 436 1085 460Z"
          fill="#1b4523"
          fillOpacity="0.6"
        />
        {/* Top Ivory Wave */}
        <path
          d="M0 0H1440V42C1310 64 1140 16 880 18C620 20 340 74 0 54V0Z"
          fill="#faf9f5"
        />
        {/* Soft trailing sage-ivory accent ribbon */}
        <path
          d="M0 416C240 444 520 384 800 394C1050 404 1265 446 1440 410V460H0V416Z"
          fill="#ebe8dc"
          fillOpacity="0.65"
        />
        {/* Bottom Ivory Wave */}
        <path
          d="M0 430C250 452 540 392 815 402C1070 412 1275 452 1440 418V460H0V430Z"
          fill="#faf9f5"
        />
      </svg>

      {/* Mobile/Tablet top wave fallback */}
      <div
        className="pointer-events-none relative z-10 -mt-px w-full overflow-hidden leading-none lg:hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-12"
        >
          <path d="M0 0H1440V32C1040 74 420 12 0 54V0Z" fill="#faf9f5" />
        </svg>
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:flex lg:min-h-[430px] lg:items-center lg:px-8 lg:py-20">
        <div className="grid w-full items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div translate={isMr ? 'no' : undefined} className={isMr ? 'notranslate min-w-0 lg:col-span-4' : 'min-w-0 lg:col-span-4'}>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9fc74c]">
              {isMr ? 'आमचा प्रभाव' : 'OUR IMPACT'}
            </p>
            <h2 className="mt-2 break-words text-[clamp(1.6rem,5vw,2.4rem)] font-extrabold leading-[1.12] tracking-tight text-white">
              {isMr ? (
                <>
                  खरा बदल.
                  <span className="block">
                    दीर्घकालीन <span className="text-[#b2dc52]">प्रभाव.</span>
                  </span>
                </>
              ) : (
                <>
                  Real Change.
                  <span className="block">
                    Lasting <span className="text-[#b2dc52]">Impact.</span>
                  </span>
                </>
              )}
            </h2>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-white/85 sm:text-[15px]">
              {isMr ? (
                <>
                  स्वच्छ भारत अभियान जनजागृतीपासून माझी वसुंधरा आणि गावातील कौशल्य प्रशिक्षणापर्यंत &mdash;{' '}
                  <strong className="font-semibold text-white">
                    स्वच्छ, हिरवेगार आणि स्वावलंबी गाव-शहर घडवण्यासाठी.
                  </strong>
                </>
              ) : (
                <>
                  From Swachh Bharat Mission IEC drives to Majhi Vasundhara &amp; rural skilling for{' '}
                  <strong className="font-semibold text-white">
                    Clean, Green &amp; Atmanirbhar communities.
                  </strong>
                </>
              )}
            </p>

            <button
              type="button"
              onClick={onOpenImpactReport}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
            >
              {isMr ? 'आमचा प्रभाव पहा' : 'See Our Impact'}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile/Tablet seamless unboxed photo blended directly into #0d2316 */}
          <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />
          <div className="relative -mx-4 overflow-hidden sm:-mx-6 lg:hidden">
            <img
              src="/images/impact-planting.jpg"
              alt="Schoolchildren planting a sapling together"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover object-[center_42%]"
            />
            {/* Vertical feathering into #0d2316 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #0d2316 0%, rgba(13,35,22,0) 24%, rgba(13,35,22,0) 74%, #0d2316 100%)',
              }}
            />
            {/* Horizontal edge vignette into #0d2316 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #0d2316 0%, rgba(13,35,22,0) 14%, rgba(13,35,22,0) 86%, #0d2316 100%)',
              }}
            />
          </div>

          {/* Right Stacked Metrics */}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 lg:col-span-4 lg:ml-auto lg:flex lg:w-fit lg:flex-col lg:gap-6">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="group flex items-center gap-4 rounded-2xl px-0 py-1.5 transition-colors duration-200 hover:bg-white/6 lg:px-3 lg:py-2"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <ImpactMetricIcon icon={metric.icon} />
                </div>
                <div>
                  <div className="text-2xl font-extrabold tracking-tight text-white sm:text-[1.85rem]">
                    <NumberTicker
                      value={metric.value}
                      suffix={metric.suffix}
                      duration={1.0}
                      stagger={0.06}
                    />
                  </div>
                  <p className="text-xs font-medium text-white/80 sm:text-[13px]">
                    {metric.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile/Tablet bottom wave fallback */}
      <div
        className="pointer-events-none relative z-10 -mb-px w-full overflow-hidden leading-none lg:hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-12"
        >
          <path d="M0 50C440 10 1020 72 1440 28V80H0V50Z" fill="#faf9f5" />
        </svg>
      </div>
    </motion.section>
  );
}
