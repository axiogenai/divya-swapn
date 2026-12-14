import { ArrowRight } from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import { Navbar } from './Navbar';
import { CloudShader } from '@/components/ui/cloud-shader';
import { TextAnimation } from '@/components/ui/text-animation';
import type { ProgramItem } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';
import { useLanguage } from '@/lib/useLanguage';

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
  const isMr = useLanguage() === 'mr';

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-clip bg-[#3f7ec0] text-[#0b1d12]"
    >
      {/* Clear Blue Sky & Realistic Slow-Drifting Cumulus Clouds (8:30 look) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <CloudShader
          speed={0.42}
          count={6}
          cloudColor="#fbf9f4"
          skyTopColor="#4280be"
          skyBottomColor="#95c8ec"
          className="h-full w-full"
        />
      </div>

      {/* Transparent Floating Navbar Inside Hero */}
      <Navbar
        onOpenDonate={onOpenDonate}
        onNavigate={onNavigate}
        onSelectProgram={onSelectProgram}
      />

      {/* Centered Editorial Hero Content in Crisp Dark Heritage Forest */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-30 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pb-28 pt-14 text-center sm:px-8 sm:pb-24 sm:pt-12"
      >
        <h1
          translate={isMr ? 'no' : undefined}
          className={`font-hero-display text-[clamp(2.25rem,8vw,4.65rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#0b1d12] [text-shadow:0_1px_18px_rgba(250,249,245,0.52)] ${
            isMr ? 'notranslate' : ''
          }`}
        >
          <span className="inline-block sm:inline">
            <TextAnimation key={`h1a-${isMr}`} delay={0.05} divideBy="word">
              {isMr ? 'आमचा विश्वास आहे,' : 'We Believe,'}
            </TextAnimation>
          </span>{' '}
          <br className="sm:hidden" />
          <span className="inline-block whitespace-nowrap sm:inline">
            <TextAnimation key={`h1b-${isMr}`} delay={0.14} divideBy="word">
              {isMr ? 'आम्ही हे करू शकतो' : 'We Can'}
            </TextAnimation>
          </span>
        </h1>

        <p
          translate={isMr ? 'no' : undefined}
          className={`mx-auto mt-4 max-w-2xl text-[15px] font-semibold leading-relaxed text-[#0d2316] [text-shadow:0_1px_14px_rgba(250,249,245,0.68)] sm:text-[17px] ${
            isMr ? 'notranslate' : ''
          }`}
        >
          <TextAnimation key={`sub-${isMr}`} delay={0.22} divideBy="word">
            {isMr
              ? 'महाराष्ट्रभरात शिक्षण, पर्यावरण, गाव-शहर विकास आणि आरोग्य व स्वच्छतेचे काम.'
              : 'Education, environment, community development, and health & sanitation across Maharashtra.'}
          </TextAnimation>
        </p>

        <motion.div
          variants={fadeUpVariants}
          className="mt-7 flex items-center justify-center"
        >
          <button
            type="button"
            translate={isMr ? 'no' : undefined}
            onClick={() => onNavigate('/programs')}
            className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-7 py-3.5 text-sm font-bold text-[#faf9f5] shadow-sm transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98] ${
              isMr ? 'notranslate' : ''
            }`}
          >
            {isMr ? 'आमचे काम पहा' : 'Explore Programs'}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </motion.div>
      </motion.div>

      {/* Real Upscaled Transparent Botanical Foliage Framing Both Bottom Corners */}
      <img
        src="/images/hero-leaves-left.png"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        style={{
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0.6) 86%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0.6) 86%, rgba(0,0,0,0) 100%)',
        }}
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-auto w-44 select-none object-contain sm:w-56 lg:w-80 xl:w-[360px]"
      />
      <img
        src="/images/hero-leaves-right.png"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        style={{
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0.6) 86%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0.6) 86%, rgba(0,0,0,0) 100%)',
        }}
        className="pointer-events-none absolute bottom-0 right-0 z-10 h-auto w-36 select-none object-contain sm:w-48 lg:w-68 xl:w-[300px]"
      />

      {/* Seamless Horizon Mist Blend OVER Both Sky & Foliage Roots into #faf9f5 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 sm:h-24"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(250,249,245,0.45) 50%, rgba(250,249,245,0.90) 84%, #faf9f5 100%)',
        }}
      />
    </section>
  );
}
