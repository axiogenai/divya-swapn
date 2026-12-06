import { NumberTicker } from '@/components/motion/number-ticker';
import { HERO_STATS } from '@/data/foundationData';

export function StatsRibbon() {
  return (
    <section
      aria-label="Impact highlights"
      className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10"
    >
      <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4 sm:gap-x-10">
        {HERO_STATS.map((stat) => (
          <div key={stat.id} className="text-left">
            <div className="text-[2.25rem] font-extrabold leading-tight tracking-tight text-[#142218] sm:text-[2.75rem]">
              <NumberTicker
                value={stat.value}
                suffix={stat.suffix}
                duration={0.8}
                startOnView={false}
              />
            </div>
            <p className="mt-2 text-xs font-medium leading-snug text-[#536257] sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
