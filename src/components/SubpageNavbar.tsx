import { useState, useRef, useEffect } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { MobileMenuSheet } from './MobileMenuSheet';
import { ALL_PROGRAMS } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface SubpageNavbarProps {
  currentRoute: RoutePath;
  onNavigate: (to: RoutePath, query?: string) => void;
}

export function SubpageNavbar({
  currentRoute,
  onNavigate,
}: SubpageNavbarProps) {
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const programRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (programRef.current && !programRef.current.contains(e.target as Node)) {
        setProgramsOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProgramsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const linkClass = (path: RoutePath) =>
    `relative whitespace-nowrap px-2.5 py-1.5 text-[12.5px] transition-all duration-200 active:scale-[0.97] xl:px-3.5 xl:text-[13.5px] ${
      currentRoute === path
        ? 'font-bold text-[#0d2316]'
        : 'font-semibold text-[#142218]/78 hover:text-[#0d2316]'
    }`;

  return (
    <header
      ref={mobileMenuRef}
      className="sticky top-0 z-50 w-full px-3 pb-1.5 pt-2.5 sm:px-6 sm:pb-2 sm:pt-3.5 lg:px-8"
    >
      <div className="relative z-50 mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-2 rounded-full border border-[#142218]/12 bg-[#faf9f5]/78 px-3 shadow-[0_8px_30px_rgba(13,35,22,0.08)] backdrop-blur-xl sm:h-[64px] sm:px-5 lg:px-6">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="group inline-flex shrink-0 items-center gap-1.5 text-left transition-all duration-200 hover:opacity-90 active:scale-[0.98] sm:gap-2.5"
        >
          <img
            src="/images/logo-emblem.png"
            alt="Divyaswapn Foundation"
            className="h-8 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-10"
          />
          <div className="flex flex-col leading-[1.06]">
            <span className="whitespace-nowrap text-[13.5px] font-bold tracking-tight text-[#0d2316] sm:text-[16px]">
              Divyaswapn
            </span>
            <span className="whitespace-nowrap text-[10.5px] font-semibold tracking-tight text-[#1c3525] sm:text-[12.5px]">
              Foundation
            </span>
          </div>
        </button>

        {/* Center Divided Frosted-Glass Nav Notch */}
        <nav
          className="hidden items-center divide-x divide-[#142218]/12 rounded-full border border-[#142218]/10 bg-white/55 px-1.5 py-1 backdrop-blur-md lg:flex"
          aria-label="Subpage navigation"
        >
          <button type="button" onClick={() => onNavigate('/')} className={linkClass('/')}>
            Home
          </button>

          <button type="button" onClick={() => onNavigate('/about')} className={linkClass('/about')}>
            <span
              className={
                currentRoute === '/about'
                  ? 'rounded-full bg-[#0d2316]/10 px-2.5 py-0.5 text-[#0d2316]'
                  : ''
              }
            >
              About
            </span>
          </button>

          <div className="relative flex items-center" ref={programRef}>
            <div className="inline-flex items-center gap-0.5 px-2.5 py-1.5 xl:px-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/programs')}
                className={`whitespace-nowrap text-[12.5px] transition-colors xl:text-[13.5px] ${
                  currentRoute.startsWith('/programs') || currentRoute.startsWith('/projects')
                    ? 'rounded-full bg-[#0d2316]/10 px-2.5 py-0.5 font-bold text-[#0d2316]'
                    : 'font-semibold text-[#142218]/78 hover:text-[#0d2316]'
                }`}
              >
                Programs
              </button>
              <button
                type="button"
                aria-label="Toggle programs menu"
                aria-expanded={programsOpen}
                onClick={() => setProgramsOpen((p) => !p)}
                className="p-0.5 text-[#142218]/75 hover:text-[#0d2316]"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    programsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {programsOpen && (
              <div className="absolute left-0 top-full mt-3 w-76 rounded-2xl border border-[#e2dbc8] bg-white/95 p-2 shadow-xl backdrop-blur-xl">
                {ALL_PROGRAMS.map((prog) => (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => {
                      setProgramsOpen(false);
                      onNavigate(`/programs/${prog.id}`);
                    }}
                    className="flex w-full flex-col rounded-xl px-3.5 py-2 text-left transition-colors hover:bg-[#f2efe4]"
                  >
                    <span className="text-[13px] font-bold text-[#142218]">
                      {prog.title}
                    </span>
                    <span className="text-[11px] text-[#58675c]">
                      {prog.beneficiaries}
                    </span>
                  </button>
                ))}
                <div className="mt-1 grid grid-cols-2 gap-1.5 border-t border-[#efeadd] pt-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setProgramsOpen(false);
                      onNavigate('/programs');
                    }}
                    className="rounded-xl px-3 py-2 text-left text-xs font-bold text-[#4e7a25] hover:bg-[#f2efe4]"
                  >
                    All Programs &rarr;
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProgramsOpen(false);
                      onNavigate('/projects');
                    }}
                    className="rounded-xl px-3 py-2 text-left text-xs font-bold text-[#142218] hover:bg-[#f2efe4]"
                  >
                    Projects (6) &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>

          <button type="button" onClick={() => onNavigate('/impact')} className={linkClass('/impact')}>
            <span
              className={
                currentRoute === '/impact'
                  ? 'rounded-full bg-[#0d2316]/10 px-2.5 py-0.5 text-[#0d2316]'
                  : ''
              }
            >
              Impact
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/our-reach')}
            className={linkClass('/our-reach')}
          >
            <span
              className={
                currentRoute === '/our-reach'
                  ? 'rounded-full bg-[#0d2316]/10 px-2.5 py-0.5 text-[#0d2316]'
                  : ''
              }
            >
              Our Reach
            </span>
          </button>

          <button type="button" onClick={() => onNavigate('/gallery')} className={linkClass('/gallery')}>
            <span
              className={
                currentRoute === '/gallery'
                  ? 'rounded-full bg-[#0d2316]/10 px-2.5 py-0.5 text-[#0d2316]'
                  : ''
              }
            >
              Gallery
            </span>
          </button>

          <button type="button" onClick={() => onNavigate('/events')} className={linkClass('/events')}>
            <span
              className={
                currentRoute === '/events'
                  ? 'rounded-full bg-[#0d2316]/10 px-2.5 py-0.5 text-[#0d2316]'
                  : ''
              }
            >
              Events
            </span>
          </button>

          <button type="button" onClick={() => onNavigate('/awards')} className={linkClass('/awards')}>
            <span
              className={
                currentRoute === '/awards'
                  ? 'rounded-full bg-[#0d2316]/10 px-2.5 py-0.5 text-[#0d2316]'
                  : ''
              }
            >
              Awards
            </span>
          </button>

          <button type="button" onClick={() => onNavigate('/contact')} className={linkClass('/contact')}>
            <span
              className={
                currentRoute === '/contact'
                  ? 'rounded-full bg-[#0d2316]/10 px-2.5 py-0.5 text-[#0d2316]'
                  : ''
              }
            >
              Contact
            </span>
          </button>
        </nav>

        {/* Right Action Pill + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('/get-involved', 'tab=donate');
            }}
            className="group inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#0d2316] px-3 py-1.5 text-[11px] font-bold text-[#faf9f5] shadow-sm transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#193b27] active:scale-[0.97] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-[13px]"
          >
            Donate Now
            <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-3.5 sm:w-3.5" />
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((p) => !p)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#142218]/20 bg-white/80 text-[#0d2316] backdrop-blur-xs transition-all hover:bg-white active:scale-[0.96] sm:h-9 sm:w-9 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <MobileMenuSheet
        open={mobileOpen}
        currentRoute={currentRoute}
        onClose={() => setMobileOpen(false)}
        onNavigate={onNavigate}
        onDonate={() => onNavigate('/get-involved', 'tab=donate')}
      />
    </header>
  );
}
