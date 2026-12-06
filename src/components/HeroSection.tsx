import { ArrowRight } from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import { Navbar } from './Navbar';
import { BotanicalLeafCorner } from './BrandMark';
import { TextAnimation } from '@/components/ui/text-animation';
import type { ProgramItem } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface HeroSectionProps {
  onOpenDonate: (presetAmount?: number) => void;
  onNavigate: (to: RoutePath, query?: string) => void;
  onSelectProgram: (program: ProgramItem) => void;
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export function HeroSection({
  onOpenDonate,
  onNavigate,
  onSelectProgram,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-clip bg-[#0d2316] text-white"
    >
      {/* Background photo anchored right with bright sunlit clarity + smooth left blend */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-girl.jpg"
          alt="Smiling schoolgirl looking toward a brighter tomorrow"
          className="h-full w-full object-cover object-[76%_20%] sm:object-[68%_18%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0d2316 0%, #0d2316 36%, rgba(13,35,22,0.72) 50%, rgba(13,35,22,0.18) 68%, rgba(13,35,22,0.04) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,35,22,0.62) 0%, rgba(13,35,22,0.02) 34%, rgba(13,35,22,0.38) 100%)',
          }}
        />
      </div>

      {/* Transparent Top Navbar Inside Hero */}
      <Navbar
        onOpenDonate={onOpenDonate}
        onNavigate={onNavigate}
        onSelectProgram={onSelectProgram}
      />

      {/* Hero Foreground Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-10 lg:pb-28 lg:pt-16"
      >
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-hero-display text-[2.85rem] font-normal leading-[1.04] tracking-[-0.015em] text-white sm:text-[3.5rem] lg:text-[4.25rem]">
              <TextAnimation delay={0.05} divideBy="word">
                Together for a
              </TextAnimation>
              <span className="mt-1 block text-[#b2dc52]">
                <TextAnimation delay={0.2} divideBy="word">
                  Brighter Tomorrow
                </TextAnimation>
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/85 sm:text-[17px]">
              <TextAnimation delay={0.34} divideBy="word">
                Building Atmanirbhar communities across Maharashtra through Health &amp; Sanitation, Education, Environment, and Urban &amp; Rural Development.
              </TextAnimation>
            </p>

            <motion.div
              variants={fadeUpVariants}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => onOpenDonate()}
                className="group inline-flex items-center gap-2 rounded-full bg-[#b2dc52] px-6 py-3 text-sm font-bold text-[#102417] transition-colors hover:bg-[#a3ce42]"
              >
                Donate Now
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/programs')}
                className="inline-flex items-center rounded-full border border-white/45 bg-[#0d2316]/35 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-white/75 hover:bg-white/10"
              >
                Explore Our Work
              </button>
            </motion.div>
          </div>

          {/* Handwritten right annotation matching reference */}
          <motion.div
            variants={fadeUpVariants}
            className="hidden justify-end pb-4 pr-2 lg:col-span-5 lg:flex"
          >
            <div className="-rotate-6 text-center select-none">
              <p className="font-script text-[2.25rem] font-bold leading-[0.95] text-[#f8f5ea]">
                Hope
                <span className="block">In Every</span>
                <span className="block">Smile</span>
              </p>
              <svg
                viewBox="0 0 110 24"
                fill="none"
                className="mx-auto mt-1 h-4 w-24 text-[#d8e5bd]"
                aria-hidden="true"
              >
                <path
                  d="M6 12C34 4 72 4 104 11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M16 19C42 13 68 13 94 18"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeOpacity="0.8"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Hero Symmetrical Arch Bottom Wave + Olive Leaf Accent Ribbon */}
      <div
        className="pointer-events-none relative z-10 -mt-12 w-full overflow-hidden leading-none sm:-mt-16"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 108"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20 md:h-24"
        >
          <path
            d="M0 64C360 2 1080 2 1440 64V108H0V64Z"
            fill="#568731"
            fillOpacity="0.45"
          />
          <path
            d="M0 74C360 16 1080 16 1440 74V108H0V74Z"
            fill="#faf9f5"
          />
        </svg>
      </div>

      {/* Subtle corner botanical leaves overlapping wave corners */}
      <BotanicalLeafCorner className="absolute bottom-0 -left-3 z-20 h-32 w-32 opacity-90 sm:h-44 sm:w-44" />
      <BotanicalLeafCorner
        flip
        className="absolute bottom-0 -right-3 z-20 h-32 w-32 opacity-90 sm:h-44 sm:w-44"
      />
    </section>
  );
}
