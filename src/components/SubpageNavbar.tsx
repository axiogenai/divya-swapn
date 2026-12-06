import { useState, useRef, useEffect } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { ALL_PROGRAMS } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface SubpageNavbarProps {
  currentRoute: RoutePath;
  onNavigate: (to: RoutePath, query?: string) => void;
}

function SubpageDarkLogoMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="9" r="3.4" fill="#df8218" />
      <path
        d="M24 12.5C21.6 15.8 21.4 19.8 24 23.2C26.6 19.8 26.4 15.8 24 12.5Z"
        fill="#58832b"
      />
      <path
        d="M23.5 23.5C18.5 22.8 14.8 19.8 13.2 15.5C17.8 15.3 21.6 18.1 23.5 23.5Z"
        fill="#154026"
      />
      <path
        d="M24.5 23.5C29.5 22.8 33.2 19.8 34.8 15.5C30.2 15.3 26.4 18.1 24.5 23.5Z"
        fill="#154026"
      />
      <path
        d="M8.5 23C8.5 31 14 38 22.8 40.5V35.5C17.2 33.2 13.8 28.4 13.5 23H8.5Z"
        fill="#154026"
      />
      <path
        d="M39.5 23C39.5 31 34 38 25.2 40.5V35.5C30.8 33.2 34.2 28.4 34.5 23H39.5Z"
        fill="#154026"
      />
    </svg>
  );
}

export function SubpageNavbar({
  currentRoute,
  onNavigate,
}: SubpageNavbarProps) {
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

  const linkClass = (path: RoutePath) =>
    `relative py-1 text-[13px] font-medium transition-colors xl:text-sm ${
      currentRoute === path
        ? 'font-bold text-[#142218]'
        : 'text-[#455449] hover:text-[#142218]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6e0cf] bg-[#faf9f5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-8 sm:py-3.5 lg:px-10">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex min-w-0 items-center gap-2 text-left transition-opacity hover:opacity-90 sm:gap-2.5"
        >
          <SubpageDarkLogoMark className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
          <div className="flex min-w-0 flex-col leading-[1.08]">
            <span className="truncate text-[15px] font-extrabold tracking-tight text-[#142218] sm:text-[17px]">
              Divyaswapn
            </span>
            <span className="truncate text-[11.5px] font-semibold text-[#3c4b40] sm:text-[13px]">
              Foundation
            </span>
          </div>
        </button>

        {/* Clean Subpage Nav */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Subpage navigation">
          <button type="button" onClick={() => onNavigate('/')} className={linkClass('/')}>
            Home
          </button>

          <button type="button" onClick={() => onNavigate('/about')} className={linkClass('/about')}>
            About
            {currentRoute === '/about' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#4e7a25]" />
            )}
          </button>

          <div className="relative" ref={programRef}>
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => onNavigate('/programs')}
                className={linkClass('/programs')}
              >
                Programs
                {(currentRoute.startsWith('/programs') || currentRoute.startsWith('/projects')) && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#4e7a25]" />
                )}
              </button>
              <button
                type="button"
                aria-label="Toggle programs menu"
                aria-expanded={programsOpen}
                onClick={() => setProgramsOpen((p) => !p)}
                className="p-0.5 text-[#455449] hover:text-[#142218]"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    programsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {programsOpen && (
              <div className="absolute left-0 top-full mt-2.5 w-76 rounded-2xl border border-[#e2dbc8] bg-white p-2 shadow-xl">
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
            Impact
            {currentRoute === '/impact' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#4e7a25]" />
            )}
          </button>

          <button type="button" onClick={() => onNavigate('/map')} className={linkClass('/map')}>
            Map
            {currentRoute === '/map' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#4e7a25]" />
            )}
          </button>

          <button type="button" onClick={() => onNavigate('/gallery')} className={linkClass('/gallery')}>
            Gallery
            {currentRoute === '/gallery' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#4e7a25]" />
            )}
          </button>

          <button type="button" onClick={() => onNavigate('/events')} className={linkClass('/events')}>
            Events
            {currentRoute === '/events' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#4e7a25]" />
            )}
          </button>

          <button type="button" onClick={() => onNavigate('/awards')} className={linkClass('/awards')}>
            Awards
            {currentRoute === '/awards' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#4e7a25]" />
            )}
          </button>

          <button type="button" onClick={() => onNavigate('/contact')} className={linkClass('/contact')}>
            Contact
            {currentRoute === '/contact' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#4e7a25]" />
            )}
          </button>
        </nav>

        {/* Right Action Pill + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('/get-involved', 'tab=donate')}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0d2316] px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#193b27] sm:px-5 sm:py-2 sm:text-sm"
          >
            Donate Now
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#dcd6c4] bg-white text-[#142218] sm:h-9 sm:w-9 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-[#e5dfd0] bg-[#faf9f5] px-4 py-4 sm:px-5 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['Home', '/'],
                ['About Us', '/about'],
                ['Programs', '/programs'],
                ['Our Impact', '/impact'],
                ['Satellite Map', '/map'],
                ['Impact Gallery', '/gallery'],
                ['Events & Drives', '/events'],
                ['Awards', '/awards'],
                ['Projects', '/projects'],
                ['Stories', '/stories'],
                ['Partners', '/partners'],
                ['Get Involved', '/get-involved'],
                ['Contact Us', '/contact'],
              ] as const
            ).map(([label, path]) => (
              <button
                key={path}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate(path);
                }}
                className={`rounded-xl px-3 py-2 text-left text-sm font-semibold ${
                  currentRoute === path
                    ? 'bg-[#0d2316] text-white'
                    : 'border border-[#e7e2d3] bg-white text-[#142218]'
                }`}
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
