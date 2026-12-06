import { useState, useRef, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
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

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (programRef.current && !programRef.current.contains(e.target as Node)) {
        setProgramsOpen(false);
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

  return (
    <header className="relative z-40 w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-8 sm:py-5 lg:px-10">
        {/* Brand Logo (Left) */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex min-w-0 items-center gap-2 text-left text-white transition-opacity hover:opacity-90 sm:gap-2.5"
        >
          <img
            src="/images/logo-emblem.png"
            alt="Divyaswapn Foundation"
            className="-mt-1.5 h-12 w-auto shrink-0 object-contain drop-shadow-[0_1px_6px_rgba(255,255,255,0.22)] sm:h-14"
          />
          <div className="flex min-w-0 flex-col leading-[1.08]">
            <span className="truncate text-[16px] font-bold tracking-tight text-white sm:text-[18px]">
              Divyaswapn
            </span>
            <span className="truncate text-[12px] font-semibold tracking-tight text-white/95 sm:text-[15px]">
              Foundation
            </span>
          </div>
        </button>

        {/* Center Nav Links */}
        <nav
          className="hidden items-center gap-4 lg:flex xl:gap-6"
          aria-label="Main navigation"
        >
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="relative py-1 text-[13px] font-medium text-white xl:text-sm"
          >
            Home
            <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#b2dc52]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="py-1 text-[13px] font-medium text-white/80 transition-colors hover:text-white xl:text-sm"
          >
            About
          </button>

          {/* Programs Dropdown */}
          <div className="relative" ref={programRef}>
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => onNavigate('/programs')}
                className="py-1 text-[13px] font-medium text-white/85 transition-colors hover:text-white xl:text-sm"
              >
                Programs
              </button>
              <button
                type="button"
                aria-label="Toggle programs menu"
                aria-expanded={programsOpen}
                onClick={() => setProgramsOpen((prev) => !prev)}
                className="p-0.5 text-white/85 transition-colors hover:text-white"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    programsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {programsOpen && (
              <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-[#244632] bg-[#0e2216]/96 p-2 shadow-xl backdrop-blur-md">
                {ALL_PROGRAMS.map((prog) => (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => {
                      setProgramsOpen(false);
                      onSelectProgram(prog);
                    }}
                    className="flex w-full flex-col rounded-xl px-3.5 py-2 text-left transition-colors hover:bg-[#193826]"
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
                  className="mt-1 flex w-full items-center justify-between rounded-xl border-t border-white/10 px-3.5 py-2 text-xs font-bold text-[#b2dc52] hover:bg-[#193826]"
                >
                  <span>View All 6 Programs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProgramsOpen(false);
                    onNavigate('/projects');
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-xs font-bold text-white/85 hover:bg-[#193826]"
                >
                  <span>Projects &amp; Initiatives</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/impact')}
            className="py-1 text-[13px] font-medium text-white/80 transition-colors hover:text-white xl:text-sm"
          >
            Impact
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/map')}
            className="py-1 text-[13px] font-medium text-[#b2dc52] transition-colors hover:text-white xl:text-sm"
          >
            Map
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/gallery')}
            className="py-1 text-[13px] font-medium text-white/80 transition-colors hover:text-white xl:text-sm"
          >
            Gallery
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/events')}
            className="py-1 text-[13px] font-medium text-white/80 transition-colors hover:text-white xl:text-sm"
          >
            Events
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/awards')}
            className="py-1 text-[13px] font-medium text-white/80 transition-colors hover:text-white xl:text-sm"
          >
            Awards
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="py-1 text-[13px] font-medium text-white/80 transition-colors hover:text-white xl:text-sm"
          >
            Contact
          </button>
        </nav>

        {/* Right CTA Pill + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onOpenDonate()}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#b2dc52] px-3 py-1.5 text-[11px] font-bold text-[#102417] transition-colors hover:bg-[#a3ce42] sm:px-5 sm:py-2 sm:text-sm"
          >
            Donate Now
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 text-white sm:h-9 sm:w-9 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-4 mb-4 max-h-[75vh] overflow-y-auto rounded-2xl border border-[#254632] bg-[#102519] p-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['Home', '/'],
                ['About Us', '/about'],
                ['Programs', '/programs'],
                ['Impact', '/impact'],
                ['Satellite Map', '/map'],
                ['Gallery', '/gallery'],
                ['Events', '/events'],
                ['Awards', '/awards'],
                ['Projects', '/projects'],
                ['Stories', '/stories'],
                ['Partners', '/partners'],
                ['Get Involved', '/get-involved'],
                ['Contact', '/contact'],
              ] as const
            ).map(([label, path]) => (
              <button
                key={path}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate(path);
                }}
                className="rounded-xl px-3 py-2 text-left text-sm font-medium text-white/90 hover:bg-[#1a3927]"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
