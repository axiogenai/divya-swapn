import { useEffect, useState } from 'react';
import {
  ChevronDown,
  HeartHandshake,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_PROGRAMS, type ProgramItem } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface MobileMenuSheetProps {
  open: boolean;
  currentRoute?: RoutePath;
  onClose: () => void;
  onNavigate: (to: RoutePath, query?: string) => void;
  onSelectProgram?: (program: ProgramItem) => void;
  onDonate: () => void;
}

export function MobileMenuSheet({
  open,
  currentRoute = '/',
  onClose,
  onNavigate,
  onSelectProgram,
  onDonate,
}: MobileMenuSheetProps) {
  const [programsExpanded, setProgramsExpanded] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [open]);

  const navigateAndClose = (to: RoutePath, query?: string) => {
    onClose();
    onNavigate(to, query);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-sheet-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] lg:hidden"
          aria-hidden="true"
        />
      )}
      {open && (
        <motion.nav
          key="mobile-sheet-panel"
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Mobile navigation"
          translate="no"
          style={{ paddingTop: 'env(safe-area-inset-top)' }}
          className="notranslate fixed inset-y-0 right-0 z-50 flex h-[100dvh] w-[84%] max-w-[330px] flex-col justify-between overflow-y-auto overscroll-contain rounded-l-3xl border-l border-[#e6e0cf] bg-[#faf9f5] text-[#142218] shadow-[-18px_0_48px_-14px_rgba(13,35,22,0.28)] lg:hidden"
        >
          <div className="px-5 pt-4 sm:px-8 sm:pt-6">
            {/* Top Brand + Close Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#e8e3d5] pb-4">
              <button
                type="button"
                onClick={() => navigateAndClose('/')}
                className="flex items-center gap-2.5 text-left"
              >
                <img
                  src="/images/logo-emblem.png"
                  alt="Divyaswapn Foundation"
                  className="h-8 w-auto shrink-0 object-contain"
                />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#142218]">
                  Divyaswapn Foundation
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dfd8c5] bg-white text-[#142218] transition-colors hover:bg-[#f2efe4] active:scale-[0.96]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Clean Hairline-Divided Navigation List */}
            <div className="mt-2 divide-y divide-[#e8e3d5]">
              {(
                [
                  ['Home', '/'],
                  ['About', '/about'],
                ] as const
              ).map(([label, path]) => {
                const active = currentRoute === path;
                return (
                  <button
                    key={path}
                    type="button"
                    onClick={() => navigateAndClose(path)}
                    className={`block w-full py-2.5 text-left text-[12px] uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? 'font-bold text-[#4e7a25]'
                        : 'font-semibold text-[#142218]/85 hover:text-[#0d2316]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}

              {/* Expandable Programs Row */}
              <div>
                <button
                  type="button"
                  aria-expanded={programsExpanded}
                  onClick={() => setProgramsExpanded((prev) => !prev)}
                  className={`flex w-full items-center justify-between py-2.5 text-left text-[12px] uppercase tracking-[0.16em] transition-colors ${
                    currentRoute.startsWith('/programs')
                      ? 'font-bold text-[#4e7a25]'
                      : 'font-semibold text-[#142218]/85 hover:text-[#0d2316]'
                  }`}
                >
                  <span>Programs</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#58675c] transition-transform duration-200 ${
                      programsExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {programsExpanded && (
                  <div className="mb-3 space-y-1 pl-3">
                    {ALL_PROGRAMS.map((prog) => (
                      <button
                        key={prog.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          if (onSelectProgram) {
                            onSelectProgram(prog);
                          } else {
                            onNavigate(`/programs/${prog.id}`);
                          }
                        }}
                        className="block w-full py-1.5 text-left text-xs font-semibold text-[#3c4b40] hover:text-[#0d2316]"
                      >
                        {prog.title}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => navigateAndClose('/programs')}
                      className="block w-full py-1.5 text-left text-xs font-bold text-[#4e7a25]"
                    >
                      View All 6 Programs &rarr;
                    </button>
                  </div>
                )}
              </div>

              {(
                [
                  ['Impact', '/impact'],
                  ['Gallery', '/gallery'],
                  ['Events', '/events'],
                  ['Awards', '/awards'],
                  ['Contact', '/contact'],
                ] as const
              ).map(([label, path]) => {
                const active = currentRoute === path;
                return (
                  <button
                    key={path}
                    type="button"
                    onClick={() => navigateAndClose(path)}
                    className={`block w-full py-2.5 text-left text-[12px] uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? 'font-bold text-[#4e7a25]'
                        : 'font-semibold text-[#142218]/85 hover:text-[#0d2316]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Bottom Actions (No Dark Background) */}
          <div
            className="mt-6 shrink-0 border-t border-[#e8e3d5] px-5 pb-6 pt-4 sm:px-8"
            style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => navigateAndClose('/our-reach')}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#dce4ca] bg-[#eef3e3]/65 px-2.5 py-2.5 text-[11.5px] font-semibold text-[#142218] transition-colors hover:bg-[#eef3e3] active:scale-[0.98]"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#4e7a25]" />
                <span className="whitespace-nowrap">Our Reach</span>
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/partners')}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#dce4ca] bg-[#eef3e3]/65 px-2.5 py-2.5 text-[11.5px] font-semibold text-[#142218] transition-colors hover:bg-[#eef3e3] active:scale-[0.98]"
              >
                <Users className="h-3.5 w-3.5 shrink-0 text-[#4e7a25]" />
                <span className="whitespace-nowrap">Partners</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onDonate();
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-sm transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
            >
              <HeartHandshake className="h-4 w-4 text-[#b2dc52]" />
              Donate Now
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
