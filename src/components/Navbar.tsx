import { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { MobileMenuSheet } from './MobileMenuSheet';
import { ALL_PROGRAMS, type ProgramItem } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface NavbarProps {
  onOpenDonate: (presetAmount?: number) => void;
  onNavigate: (to: RoutePath, query?: string) => void;
  onSelectProgram: (program: ProgramItem) => void;
}

export function Navbar({
  onOpenDonate,
  onNavigate,
  onSelectProgram,
}: NavbarProps) {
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

  const navItemClass =
    'relative whitespace-nowrap px-2.5 py-1.5 text-[12.5px] font-semibold text-[#142218]/85 transition-all duration-200 hover:text-[#0d2316] active:scale-[0.97] xl:px-3.5 xl:text-[13.5px]';

  return (
    <header ref={mobileMenuRef} className="relative z-50 w-full px-3 pt-2.5 sm:px-6 sm:pt-3.5 lg:px-8">
      <div className="relative z-50 mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-2 rounded-full border border-white/55 bg-[#faf9f5]/72 px-3 shadow-[0_8px_30px_rgba(13,35,22,0.08)] backdrop-blur-xl sm:h-[64px] sm:px-5 lg:px-6">
        {/* Brand Logo (Left) */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="group inline-flex shrink-0 items-center gap-1.5 text-left text-[#0d2316] transition-all duration-200 hover:opacity-85 active:scale-[0.98] sm:gap-2.5"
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
          className="hidden items-center divide-x divide-[#142218]/12 rounded-full border border-[#142218]/10 bg-white/45 px-1.5 py-1 backdrop-blur-md lg:flex"
          aria-label="Main navigation"
        >
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="relative whitespace-nowrap px-2.5 py-1 text-[12.5px] font-bold text-[#0d2316] transition-colors xl:px-3.5 xl:text-[13.5px]"
          >
            <span className="rounded-full bg-[#0d2316]/10 px-2.5 py-0.5 text-[#0d2316]">
              Home
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className={navItemClass}
          >
            About
          </button>

          {/* Programs Dropdown */}
          <div className="relative flex items-center" ref={programRef}>
            <div className="inline-flex items-center gap-0.5 px-2.5 py-1.5 xl:px-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/programs')}
                className="whitespace-nowrap text-[12.5px] font-semibold text-[#142218]/85 transition-colors hover:text-[#0d2316] xl:text-[13.5px]"
              >
                Programs
              </button>
              <button
                type="button"
                aria-label="Toggle programs menu"
                aria-expanded={programsOpen}
                onClick={() => setProgramsOpen((prev) => !prev)}
                className="p-0.5 text-[#142218]/75 transition-colors hover:text-[#0d2316]"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    programsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {programsOpen && (
              <div className="absolute left-0 top-full mt-3 w-72 rounded-2xl border border-[#244632] bg-[#0e2216]/96 p-2 shadow-xl backdrop-blur-xl">
                {ALL_PROGRAMS.map((prog) => (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => {
                      setProgramsOpen(false);
                      onSelectProgram(prog);
                    }}
                    className="group flex w-full flex-col rounded-xl px-3.5 py-2 text-left transition-all duration-150 hover:translate-x-0.5 hover:bg-[#193826]"
                  >
                    <span className="text-sm font-semibold text-white">
                      {prog.title}
                    </span>
                    <span className="mt-0.5 line-clamp-1 text-xs text-white/65">
                      {prog.beneficiaries}
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setProgramsOpen(false);
                    onNavigate('/programs');
                  }}
                  className="group mt-1 flex w-full items-center justify-between rounded-xl border-t border-white/10 px-3.5 py-2 text-xs font-bold text-[#b2dc52] transition-colors hover:bg-[#193826]"
                >
                  <span>View All 6 Programs</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProgramsOpen(false);
                    onNavigate('/projects');
                  }}
                  className="group flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-xs font-bold text-white/85 transition-colors hover:bg-[#193826]"
                >
                  <span>Projects &amp; Initiatives</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/impact')}
            className={navItemClass}
          >
            Impact
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/our-reach')}
            className={navItemClass}
          >
            Our Reach
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/gallery')}
            className={navItemClass}
          >
            Gallery
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/events')}
            className={navItemClass}
          >
            Events
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/awards')}
            className={navItemClass}
          >
            Awards
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className={navItemClass}
          >
            Contact
          </button>
        </nav>

        {/* Right CTA Pill + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenDonate();
            }}
            className="group inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#0d2316] px-3 py-1.5 text-[11px] font-bold text-[#faf9f5] shadow-sm transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#193826] active:scale-[0.97] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-[13px]"
          >
            Donate Now
            <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-3.5 sm:w-3.5" />
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#142218]/20 bg-white/80 text-[#0d2316] backdrop-blur-xs transition-all hover:bg-white active:scale-[0.96] sm:h-9 sm:w-9 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <MobileMenuSheet
        open={mobileOpen}
        currentRoute="/"
        onClose={() => setMobileOpen(false)}
        onNavigate={onNavigate}
        onSelectProgram={onSelectProgram}
        onDonate={() => onOpenDonate()}
      />
    </header>
  );
}
