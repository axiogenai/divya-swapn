import { ArrowRight, HandHeart, Sprout, Users } from 'lucide-react';
import { NumberTicker } from '@/components/motion/number-ticker';
import { IMPACT_METRICS } from '@/data/foundationData';
import { BotanicalLeafCorner } from './BrandMark';

interface ImpactSectionProps {
  onOpenImpactReport: () => void;
}

function ImpactMetricIcon({
  icon,
}: {
  icon: (typeof IMPACT_METRICS)[number]['icon'];
}) {
  switch (icon) {
    case 'handHeart':
      return <HandHeart className="h-7 w-7 text-[#9fc74c]" />;
    case 'trees':
      return <Sprout className="h-7 w-7 text-[#9fc74c]" />;
    case 'users':
      return <Users className="h-7 w-7 text-[#9fc74c]" />;
  }
}

export function ImpactSection({ onOpenImpactReport }: ImpactSectionProps) {
  return (
    <section
      id="impact"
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

      {/* Subtle Corner Botanical Leaves */}
      <BotanicalLeafCorner className="absolute bottom-8 left-0 z-20 h-40 w-40 opacity-85" />
      <BotanicalLeafCorner
        flip
        className="absolute right-0 top-10 z-20 h-40 w-40 opacity-85"
      />

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:flex lg:min-h-[430px] lg:items-center lg:px-10 lg:py-20">
        <div className="grid w-full items-center gap-8 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9fc74c]">
              OUR IMPACT
            </p>
            <h2 className="mt-2 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-[2.4rem]">
              Real Change.
              <span className="block">
                Lasting <span className="text-[#b2dc52]">Impact.</span>
              </span>
            </h2>
            <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-white/85 sm:text-[15px]">
              From Swachh Bharat Mission IEC drives to Majhi Vasundhara &amp; rural skilling for{' '}
              <strong className="font-semibold text-white">
                Clean, Green &amp; Atmanirbhar communities.
              </strong>
            </p>

            <button
              type="button"
              onClick={onOpenImpactReport}
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#b2dc52] px-6 py-3 text-sm font-bold text-[#102417] transition-colors hover:bg-[#a3ce42]"
            >
              See Our Impact
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile/Tablet photo fallback */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 lg:hidden">
              <img
                src="/images/impact-planting.jpg"
                alt="Schoolchildren planting a sapling together"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Right Stacked Borderless Metrics */}
          <div className="flex flex-col gap-6 lg:col-span-3 lg:ml-auto lg:w-fit">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.id} className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center">
                  <ImpactMetricIcon icon={metric.icon} />
                </div>
                <div>
                  <div className="text-2xl font-extrabold tracking-tight text-white sm:text-[1.85rem]">
                    <NumberTicker
                      value={metric.value}
                      suffix={metric.suffix}
                      duration={0.85}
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
    </section>
  );
}
