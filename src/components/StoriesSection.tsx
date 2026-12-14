import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMMUNITY_STORIES } from '@/data/foundationData';
import { useLanguage } from '@/lib/useLanguage';

interface StoriesSectionProps {
  onViewAllStories: () => void;
}

const STORY_INTERVAL_MS = 4800;

export function StoriesSection({ onViewAllStories }: StoriesSectionProps) {
  const isMr = useLanguage() === 'mr';
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const currentStory = COMMUNITY_STORIES[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % COMMUNITY_STORIES.length);
    }, STORY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  return (
    <section
      id="stories"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="bg-[#faf9f5] pb-12 pt-8 sm:pb-16 sm:pt-12"
    >
      {/* Top Open Header */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-4 px-4 pb-6 sm:flex-row sm:items-end sm:px-6 lg:px-8">
        <div translate={isMr ? 'no' : undefined} className={isMr ? 'notranslate min-w-0' : 'min-w-0'}>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
            {isMr ? 'लोकांचे अनुभव' : 'Community Stories'}
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#142218] sm:text-[2.35rem]">
            {isMr ? 'नागरिकांचे अनुभव' : 'Voices from Our Communities'}
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAllStories}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#dcd6c4] bg-white px-5 py-2.5 text-xs font-bold text-[#142218] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0d2316] hover:text-[#4e7a25] active:scale-[0.98] sm:self-end sm:text-sm"
        >
          Read All Stories
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      {/* Unboxed Full-Bleed Portrait Stage — Smooth Left-to-Right Fade Directly into #faf9f5 */}
      <div className="relative overflow-clip py-6 lg:min-h-[430px] lg:py-12">
        {/* Desktop Full-Bleed Left Portrait with Smooth Left-to-Right & Vertical Feathering */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[56%] lg:block">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentStory.id}
              src={currentStory.image}
              alt={currentStory.name}
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.35 }}
              className="h-full w-full object-cover object-[center_20%]"
            />
          </AnimatePresence>
          {/* Left-to-Right Seamless Fade into #faf9f5 (100% clear on the left edge) */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(250,249,245,0) 0%, rgba(250,249,245,0) 48%, rgba(250,249,245,0.48) 70%, rgba(250,249,245,0.92) 88%, #faf9f5 99%)',
            }}
          />
          {/* Top & Bottom Vertical Feathering into #faf9f5 */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #faf9f5 0%, rgba(250,249,245,0) 18%, rgba(250,249,245,0) 82%, #faf9f5 100%)',
            }}
          />
        </div>

        {/* Mobile/Tablet Edge-to-Edge Softly Feathered Portrait */}
        <div className="relative mb-6 h-64 w-full overflow-hidden sm:h-72 lg:hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={`mob-${currentStory.id}`}
              src={currentStory.image}
              alt={currentStory.name}
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.35 }}
              className="h-full w-full object-cover object-top"
            />
          </AnimatePresence>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(250,249,245,0) 0%, rgba(250,249,245,0) 68%, rgba(250,249,245,0.75) 90%, #faf9f5 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #faf9f5 0%, rgba(250,249,245,0) 20%, rgba(250,249,245,0) 78%, #faf9f5 100%)',
            }}
          />
        </div>

        {/* Foreground Right-Aligned Warm Editorial Quote Spread */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center lg:grid-cols-12">
            <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />

            <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
          <span
            aria-hidden="true"
            className="font-editorial text-6xl font-semibold leading-none text-[#6e9e4a] select-none sm:text-7xl"
          >
            &ldquo;
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStory.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="-mt-3"
            >
              <blockquote className="break-words font-editorial text-[clamp(1.3rem,4.2vw,2.25rem)] font-semibold italic leading-[1.35] text-[#142218]">
                {currentStory.quote}
              </blockquote>

              <div className="mt-6">
                <p className="text-base font-extrabold text-[#142218]">
                  {currentStory.name}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#5a695d] sm:text-sm">
                  {currentStory.role} &mdash; {currentStory.location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Subtle Animated Loop Progress + Inline Circular Portrait Switcher */}
          <div className="mt-8 border-t border-[#e5dfd0] pt-5 relative">
            {!isPaused && (
              <motion.span
                key={`progress-${activeIndex}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: STORY_INTERVAL_MS / 1000, ease: 'linear' }}
                style={{ transformOrigin: '0% 50%' }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#5f7d3a]"
              />
            )}
            <div className="grid grid-cols-2 gap-x-3 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6">
              {COMMUNITY_STORIES.map((story, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group inline-flex min-w-0 items-center gap-2 text-left transition-all active:scale-[0.97] sm:gap-2.5"
                >
                  <img
                    src={story.image}
                    alt={story.name}
                    className={`h-8 w-8 shrink-0 rounded-full object-cover transition-all duration-200 group-hover:scale-105 ${
                      active
                        ? 'ring-2 ring-[#4e7a25] ring-offset-2 ring-offset-[#faf9f5]'
                        : 'opacity-65 grayscale group-hover:opacity-100 group-hover:grayscale-0'
                    }`}
                  />
                  <span
                    className={`min-w-0 truncate text-xs font-bold transition-colors ${
                      active
                        ? 'text-[#142218] underline decoration-[#5f7d3a] decoration-2 underline-offset-4'
                        : 'text-[#6c7b70] group-hover:text-[#142218]'
                    }`}
                  >
                    {story.name}
                  </span>
                </button>
              );
            })}
            </div>
          </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
