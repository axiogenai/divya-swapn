import type { ReactNode } from 'react';
import { BotanicalLeafCorner } from './BrandMark';
import { TextAnimation } from '@/components/ui/text-animation';

interface SubpageHeroProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  action?: ReactNode;
}

/** Shared curved dark-forest hero shell matching the subpage headers in reference */
export function SubpageHero({
  title,
  subtitle,
  image,
  imageAlt,
  action,
}: SubpageHeroProps) {
  return (
    <section className="relative overflow-clip bg-[#0d2316] text-white">
      {/* Right-side blended photography */}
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
              'linear-gradient(90deg, #0d2316 0%, rgba(13,35,22,0.88) 26%, rgba(13,35,22,0.28) 65%, rgba(13,35,22,0.12) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,35,22,0.32) 0%, rgba(13,35,22,0.06) 55%, rgba(13,35,22,0.45) 100%)',
          }}
        />
      </div>

      {/* Foreground Copy */}
      <div className="relative z-20 mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-14 lg:px-10 lg:pb-26 lg:pt-16">
        <div className="max-w-lg">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
            <TextAnimation key={`title-${title}`} delay={0.04} divideBy="word">
              {title}
            </TextAnimation>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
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
            fillOpacity="0.4"
          />
          <path
            d="M0 64C340 16 1020 22 1440 66V96H0V64Z"
            fill="#faf9f5"
          />
        </svg>
      </div>

      <BotanicalLeafCorner className="absolute bottom-0 -left-3 z-20 h-28 w-28 opacity-85 sm:h-36 sm:w-36" />
      <BotanicalLeafCorner
        flip
        className="absolute bottom-0 -right-3 z-20 h-28 w-28 opacity-85 sm:h-36 sm:w-36"
      />
    </section>
  );
}
