import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { HERO_STATS } from '@/data/foundationData';

interface AnimatedCountProps {
  value: number;
  suffix?: string;
  delay?: number;
}

function AnimatedCount({ value, suffix = '', delay = 0 }: AnimatedCountProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    const controls = animate(0, value, {
      duration: 1.55,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [inView, value, delay, prefersReducedMotion]);

  const shownValue = prefersReducedMotion ? value : displayValue;

  return (
    <span ref={ref} className="inline-flex items-baseline tabular-nums">
      <span>{shownValue}</span>
      {suffix ? (
        <span className="ml-0.5 text-[0.72em] font-semibold text-[#4e7a25]">
          {suffix}
        </span>
      ) : null}
    </span>
  );
}

export function StatsRibbon() {
  return (
    <section
      aria-label="Impact highlights"
      className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-[#142218]/12 py-8 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-[#142218]/10">
        {HERO_STATS.map((stat, idx) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`group min-w-0 text-left ${
              idx > 0 ? 'sm:pl-8 lg:pl-10' : ''
            } ${idx < HERO_STATS.length - 1 ? 'sm:pr-6 lg:pr-8' : ''}`}
          >
            <span className="block font-mono text-[10px] tracking-[0.2em] text-[#8a826f]">
              0{idx + 1}
            </span>

            <div
              style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
              className="mt-2 text-[clamp(2.35rem,3.3vw,3.15rem)] font-bold leading-none tracking-[-0.03em] text-[#142218] transition-colors duration-200 group-hover:text-[#1f3b26]"
            >
              <AnimatedCount
                value={stat.value}
                suffix={stat.suffix}
                delay={idx * 0.08}
              />
            </div>

            <div className="mt-3.5 h-px w-6 bg-[#4e7a25]/40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-12 group-hover:bg-[#4e7a25]" />

            <p className="mt-2.5 text-xs font-medium leading-snug text-[#4e5d52] sm:text-[13px]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
