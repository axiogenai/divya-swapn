import { useState } from 'react';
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
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Mobile navigation"
          className="fixed inset-x-3 top-16 z-50 mx-auto flex max-h-[78dvh] max-w-[360px] flex-col overflow-y-auto rounded-2xl border border-[#e6e0cf] bg-[#faf9f5]/98 p-4 text-[#142218] shadow-[0_24px_56px_-14px_rgba(13,35,22,0.28)] backdrop-blur-xl sm:left-auto sm:right-6 sm:w-[340px] lg:hidden"
        >
          <div>
            {/* Top Brand + Close Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#e8e3d5] pb-3">
              <button
                type="button"
                onClick={() => navigateAndClose('/')}
                className="flex items-center gap-2 text-left"
              >
                <img
                  src="/images/logo-emblem.png"
                  alt="Divyaswapn Foundation"
                  className="h-7 w-auto shrink-0 object-contain"
                />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#142218]">
                  Divyaswapn Foundation
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#dfd8c5] bg-white text-[#142218] transition-colors hover:bg-[#f2efe4] active:scale-[0.96]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Clean Hairline-Divided Navigation List */}
            <div className="mt-1 divide-y divide-[#e8e3d5]">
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

            {/* Compact Quick Action Links */}
            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => navigateAndClose('/our-reach')}
                className="flex items-center gap-2 rounded-xl border border-[#dce4ca] bg-[#eef3e3]/65 px-3 py-2 text-left text-xs font-semibold text-[#142218] transition-colors hover:bg-[#eef3e3]"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#4e7a25]" />
                <span className="truncate">Our Reach</span>
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/partners')}
                className="flex items-center gap-2 rounded-xl border border-[#dce4ca] bg-[#eef3e3]/65 px-3 py-2 text-left text-xs font-semibold text-[#142218] transition-colors hover:bg-[#eef3e3]"
              >
                <Users className="h-3.5 w-3.5 shrink-0 text-[#4e7a25]" />
                <span className="truncate">Partners</span>
              </button>
            </div>
          </div>

          {/* Bottom Action Button */}
          <div className="mt-3.5 border-t border-[#e8e3d5] pt-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onDonate();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-sm transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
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
