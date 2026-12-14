import { ArrowRight } from 'lucide-react';
import { CLIENTELE_LOGOS } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';
import { useLanguage } from '@/lib/useLanguage';

interface ClienteleSectionProps {
  onNavigate?: (to: RoutePath, query?: string) => void;
}

export function ClienteleSection({ onNavigate }: ClienteleSectionProps) {
  const isMr = useLanguage() === 'mr';

  return (
    <section
      id="clientele"
      className="relative overflow-x-clip bg-[#faf9f5] pb-4 pt-10 sm:pb-6 sm:pt-12"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div translate={isMr ? 'no' : undefined} className={isMr ? 'notranslate min-w-0' : 'min-w-0'}>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5f7d3a]">
              {isMr ? 'महाराष्ट्रभरात विश्वासू' : 'Trusted Across Maharashtra'}
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-[2.15rem]">
              {isMr ? 'आमचे सहकारी व संस्था' : 'Our Clientele'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4e5d52] sm:text-[15px]">
              {isMr
                ? 'स्वच्छ, हिरव्यागार आणि लोकाभिमुख शहरांसाठी नगरपरिषदा व नगरपंचायतींसोबत मिळून काम.'
                : 'Working alongside municipal councils, nagar panchayats, and urban missions for clean, green, and citizen-led governance.'}
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('/partners')}
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#dcd6c4] bg-white px-5 py-2.5 text-[13px] font-bold tracking-tight text-[#142218] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0d2316] hover:text-[#4e7a25] active:scale-[0.98] sm:self-auto"
            >
              View All Partners
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          )}
        </div>
      </div>

      <div className="relative mt-6 w-full overflow-hidden py-3">
        {/* Soft edge fades matching #faf9f5 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#faf9f5] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#faf9f5] to-transparent sm:w-20"
        />

        <div className="group flex overflow-hidden">
          {[0, 1].map((dup) => (
            <div
              key={`clientele-track-${dup}`}
              aria-hidden={dup === 1}
              className="animate-marquee-left flex shrink-0 items-center gap-8 pr-8 group-hover:[animation-play-state:paused] sm:gap-12 sm:pr-12"
            >
              {CLIENTELE_LOGOS.map((item, idx) => (
                <div
                  key={`${item.id}-${dup}-${idx}`}
                  className="flex h-20 w-36 shrink-0 items-center justify-center sm:h-24 sm:w-44 md:h-[104px] md:w-48"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    title={item.alt}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="max-h-full max-w-full object-contain transition-transform duration-200 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
