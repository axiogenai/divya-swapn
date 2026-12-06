import type { ReactNode } from 'react';
import { BotanicalLeafCorner } from './BrandMark';
import { TextAnimation } from '@/components/ui/text-animation';

interface SubpageGradientHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge?: ReactNode;
  children?: ReactNode;
}

/** Architectural botanical-gradient hero for image-free pages matching site wave geometry */
export function SubpageGradientHero({
  eyebrow,
  title,
  subtitle,
  badge,
  children,
}: SubpageGradientHeroProps) {
  return (
    <section
      className="relative overflow-clip text-white"
      style={{
        background:
          'linear-gradient(125deg, #0b1f13 0%, #143620 54%, #244f2c 100%)',
      }}
    >
      {/* Subtle contour vectors matching Divyaswapn botanical tone */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M780 320C910 210 1070 120 1440 72V320H780Z"
          fill="#2d5f32"
          fillOpacity="0.28"
        />
        <path
          d="M960 320C1080 235 1230 165 1440 130V320H960Z"
          fill="#4a7b35"
          fillOpacity="0.22"
        />
        <path
          d="M0 245C310 185 560 265 920 205C1140 168 1295 110 1440 132"
          stroke="#b2dc52"
          strokeOpacity="0.16"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative z-20 mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 sm:pb-28 sm:pt-14 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#b2dc52]">
              <span>{eyebrow}</span>
              {badge && (
                <>
                  <span className="text-white/30" aria-hidden="true">
                    /
                  </span>
                  <span className="font-semibold tracking-[0.08em] text-white/75">
                    {badge}
                  </span>
                </>
              )}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              <TextAnimation key={`grad-title-${title}`} delay={0.04} divideBy="word">
                {title}
              </TextAnimation>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/82 sm:text-base">
              <TextAnimation key={`grad-sub-${subtitle}`} delay={0.16} divideBy="word">
                {subtitle}
              </TextAnimation>
            </p>
          </div>

          {children && <div className="shrink-0">{children}</div>}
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

      <BotanicalLeafCorner className="absolute bottom-0 -left-3 z-20 h-28 w-28 opacity-80 sm:h-36 sm:w-36" />
      <BotanicalLeafCorner
        flip
        className="absolute bottom-0 -right-3 z-20 h-28 w-28 opacity-80 sm:h-36 sm:w-36"
      />
    </section>
  );
}
