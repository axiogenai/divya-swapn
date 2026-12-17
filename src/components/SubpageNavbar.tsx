import { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MobileMenuSheet } from './MobileMenuSheet';
import { ALL_PROGRAMS } from '@/data/foundationData';
import type { RoutePath } from '@/lib/router';

interface SubpageNavbarProps {
  currentRoute: RoutePath;
  onNavigate: (to: RoutePath, query?: string) => void;
}

const SUBPAGE_LINKS_RIGHT: Array<{ label: string; path: RoutePath }> = [
  { label: 'Our Reach', path: '/our-reach' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export function SubpageNavbar({
  currentRoute,
  onNavigate,
}: SubpageNavbarProps) {
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const programRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    `group relative whitespace-nowrap px-2.5 py-1.5 text-[13px] transition-colors duration-200 active:scale-[0.985] xl:px-3 ${
      currentRoute === path
        ? 'font-semibold text-[#142218]'
        : 'font-medium text-[#142218]/78 hover:text-[#142218]'
    }`;

  const renderUnderline = (active: boolean) => (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-2.5 bottom-0.5 h-[1.5px] origin-left rounded-full bg-[#142218] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] xl:inset-x-3 ${
        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
      }`}
    />
  );

  const isProgramsActive =
    currentRoute.startsWith('/programs') || currentRoute.startsWith('/projects');

  return (
    <header
      ref={mobileMenuRef}
      translate="no"
      className="notranslate sticky top-0 z-50 w-full px-3 pb-1.5 pt-2.5 sm:px-6 sm:pb-2 sm:pt-3.5 lg:px-8"
    >
      <div
        className={`relative z-50 mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-[62px] sm:gap-3 ${
          scrolled
            ? 'rounded-full border border-[#142218]/12 bg-[#faf9f5]/95 px-3 shadow-[0_12px_36px_-8px_rgba(13,35,22,0.14),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-sm sm:px-5 lg:px-6'
            : 'rounded-full border border-transparent bg-transparent px-2 shadow-none backdrop-blur-none sm:px-3'
        }`}
      >
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="group inline-flex min-w-0 shrink-0 items-center gap-2 text-left transition-opacity duration-150 hover:opacity-85 active:scale-[0.985] sm:gap-2.5"
        >
          <img
            src="/images/logo-emblem.png"
            alt="Divyaswapn Foundation"
            className="h-7 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-9"
          />
          <div className="flex flex-col leading-[1.08]">
            <span className="whitespace-nowrap text-[13px] font-bold tracking-tight text-[#0d2316] sm:text-[15.5px]">
              Divyaswapn
            </span>
            <span className="whitespace-nowrap text-[10px] font-medium tracking-tight text-[#3b5242] sm:text-[11.5px]">
              Foundation
            </span>
          </div>
        </button>

        {/* Center Unified Navigation */}
        <nav
          className="hidden items-center gap-1 lg:flex xl:gap-1.5"
          aria-label="Subpage navigation"
        >
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className={linkClass('/')}
          >
            Home
            {renderUnderline(currentRoute === '/')}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className={linkClass('/about')}
          >
            About
            {renderUnderline(currentRoute === '/about')}
          </button>

          <div className="relative flex items-center" ref={programRef}>
            <div
              className={`group relative inline-flex items-center transition-colors ${
                isProgramsActive
                  ? 'text-[#142218]'
                  : 'text-[#142218]/78 hover:text-[#142218]'
              }`}
            >
              <button
                type="button"
                onClick={() => onNavigate('/programs')}
                className={`whitespace-nowrap py-1.5 pl-2.5 pr-1 text-[13px] xl:pl-3 ${
                  isProgramsActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                Programs
              </button>
              <button
                type="button"
                aria-label="Toggle programs menu"
                aria-expanded={programsOpen}
                onClick={() => setProgramsOpen((p) => !p)}
                className="py-1.5 pl-0.5 pr-2.5 text-[#142218]/65 transition-colors hover:text-[#142218]"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    programsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {renderUnderline(isProgramsActive || programsOpen)}
            </div>

            <AnimatePresence>
              {programsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full z-50 mt-3 w-72 rounded-2xl border border-[#142218]/12 bg-white/95 p-1.5 shadow-[0_20px_48px_-12px_rgba(13,35,22,0.18)] backdrop-blur-xl"
                >
                  {ALL_PROGRAMS.map((prog) => (
                    <button
                      key={prog.id}
                      type="button"
                      onClick={() => {
                        setProgramsOpen(false);
                        onNavigate(`/programs/${prog.id}`);
                      }}
                      className="flex w-full flex-col rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#faf8f3]"
                    >
                      <span className="text-[13px] font-semibold text-[#142218]">
                        {prog.title}
                      </span>
                      <span className="mt-0.5 line-clamp-1 text-[11px] text-[#5d6b60]">
                        {prog.beneficiaries}
                      </span>
                    </button>
                  ))}
                  <div className="mt-1 grid grid-cols-2 gap-1 border-t border-[#efeadd] pt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setProgramsOpen(false);
                        onNavigate('/programs');
                      }}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-bold text-[#4e7a25] transition-colors hover:bg-[#f4f1e6]"
                    >
                      <span>All Programs</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProgramsOpen(false);
                        onNavigate('/projects');
                      }}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-bold text-[#142218] transition-colors hover:bg-[#faf8f3]"
                    >
                      <span>Projects (6)</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {SUBPAGE_LINKS_RIGHT.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => onNavigate(item.path)}
              className={linkClass(item.path)}
            >
              {item.label}
              {renderUnderline(currentRoute === item.path)}
            </button>
          ))}
        </nav>

        {/* Right Action Pill + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('/get-involved', 'tab=donate');
            }}
            className="group hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-4.5 py-2 text-[13px] font-semibold text-[#faf9f5] shadow-sm transition-all duration-150 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.985] lg:inline-flex"
          >
            Donate Now
            <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-3.5 sm:w-3.5" />
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((p) => !p)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#142218]/18 bg-white/85 text-[#0d2316] backdrop-blur-xs transition-all hover:bg-white active:scale-[0.96] sm:h-9 sm:w-9 lg:hidden"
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
