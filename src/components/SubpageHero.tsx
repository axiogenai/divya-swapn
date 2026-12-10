import type { ReactNode } from 'react';
import { TextAnimation } from '@/components/ui/text-animation';

interface SubpageHeroProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  action?: ReactNode;
}

/** Shared vibrant sunlit botanical hero shell for photo-led subpages */
export function SubpageHero({
  title,
  subtitle,
  image,
  imageAlt,
  action,
}: SubpageHeroProps) {
  return (
    <section
      className="relative overflow-clip bg-[#0d2316] text-white"
    >
      {/* Right-side photography smoothly blended into the sunlit azure-emerald gradient */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[56%]">
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0d2316 0%, rgba(13,35,22,0.92) 26%, rgba(13,35,22,0.36) 65%, rgba(13,35,22,0.18) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,35,22,0.45) 0%, rgba(13,35,22,0.08) 55%, rgba(13,35,22,0.6) 100%)',
          }}
        />
      </div>

      {/* Foreground Copy */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8 lg:pb-26 lg:pt-16">
        <div className="min-w-0 max-w-xl">
          <h1 className="break-words text-[clamp(1.65rem,5vw,2.65rem)] font-extrabold tracking-tight text-white">
            <TextAnimation key={`title-${title}`} delay={0.04} divideBy="word">
              {title}
            </TextAnimation>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
            <TextAnimation key={`sub-${subtitle}`} delay={0.18} divideBy="word">
              {subtitle}
            </TextAnimation>
          </p>
          {action && <div className="mt-6">{action}</div>}
        </div>
      </div>

      {/* Asymmetric Botanical Wave into #faf9f5 */}
      <div
        className="pointer-events-none relative z-10 -mt-12 w-full overflow-hidden leading-none sm:-mt-16"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16 md:h-20"
        >
          <path
            d="M0 54C320 4 980 20 1440 60V96H0V54Z"
            fill="#477a32"
            fillOpacity="0.45"
          />
          <path
            d="M0 64C340 16 1020 22 1440 66V96H0V64Z"
            fill="#faf9f5"
          />
        </svg>
      </div>
    </section>
  );
}
