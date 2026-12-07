import { motion } from 'motion/react';
import { NumberTicker } from '@/components/motion/number-ticker';
import { HERO_STATS } from '@/data/foundationData';

export function StatsRibbon() {
  return (
    <section
      aria-label="Impact highlights"
      className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-[#e5e2d5] pb-10 sm:grid-cols-4 sm:gap-x-10 lg:gap-x-12">
        {HERO_STATS.map((stat, idx) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group rounded-2xl px-3 py-2 text-left transition-colors duration-200 hover:bg-[#f3f1e7]"
          >
            <div className="text-[2.25rem] font-extrabold leading-tight tracking-tight text-[#142218] transition-colors duration-200 group-hover:text-[#4e7a25] sm:text-[2.75rem]">
              <NumberTicker
                value={stat.value}
                suffix={stat.suffix}
                duration={1.15}
                stagger={0.07}
                blur
                startOnView
              />
            </div>
            <p className="mt-2 text-xs font-medium leading-snug text-[#536257] sm:text-sm">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
