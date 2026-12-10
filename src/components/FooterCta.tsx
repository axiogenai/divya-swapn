import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import RidgelineDitherFooter from '@/components/ui/ridgeline-dither-footer';
import { FlipText } from '@/components/ui/flip-text';
import { DisplayTextReveal } from '@/components/ui/display-text-reveal';
import { normalizeRoute, type RoutePath } from '@/lib/router';

const FOOTER_DISPLAY_WORD = ['Divyaswapn'];

interface FooterCtaProps {
  onNavigate?: (to: RoutePath, query?: string) => void;
}

function DivyaswapnFooterLogo() {
  return (
    <img
      src="/images/logo-emblem.png"
      alt="Divyaswapn Foundation"
      className="-mt-1.5 h-12 w-auto shrink-0 object-contain"
    />
  );
}

function AnimatedAxiogenCredit() {
  const [showDomain, setShowDomain] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setShowDomain((prev) => !prev);
    }, 2560);
    return () => window.clearInterval(timer);
  }, []);

  const targetText = showDomain ? 'team.axiogen.in' : 'Team Axiogen';

  return (
    <span className="group inline-flex items-center gap-1.5 whitespace-nowrap">
      <span key={showDomain ? 'domain' : 'team'} className="inline-flex items-center">
        <FlipText
          duration={2.4}
          loop={false}
          className="text-[16px] font-normal leading-tight tracking-[-0.01em] text-[#142218] transition-colors duration-200 group-hover:text-[#416c23] sm:text-[18px]"
        >
          {targetText}
        </FlipText>
      </span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 text-[#55645a] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#142218]"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </span>
  );
}

export function FooterCta({
  onNavigate,
}: FooterCtaProps) {
  const handleInternalLink = (e: MouseEvent<HTMLDivElement>) => {
    if (!onNavigate) return;
    const anchor = (e.target as HTMLElement).closest('a');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || !href.startsWith('/')) return;

    e.preventDefault();
    const [pathname, query] = href.split('?');
    onNavigate(normalizeRoute(pathname), query);
  };

  return (
    <div className="w-full">
      {/* Interactive Ridgeline Dither Footer */}
      <div onClickCapture={handleInternalLink} className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-5 z-10 mx-auto flex max-w-[1440px] items-center px-4 sm:top-8 sm:px-6 lg:px-8"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d6ceb9] to-[#d6ceb9]" />
          <div className="mx-4 flex items-center gap-3.5 text-[#78705e]">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            <svg
              width="24"
              height="14"
              viewBox="0 0 24 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M2 11.5C6.2 5.2 9.8 2.5 12 2.5C14.2 2.5 17.8 5.2 22 11.5C18.4 8.6 15.1 7.1 12 7.1C8.9 7.1 5.6 8.6 2 11.5Z"
                fill="currentColor"
              />
            </svg>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
          </div>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d6ceb9] to-[#d6ceb9]" />
        </div>
        <RidgelineDitherFooter
          name="Divyaswapn Foundation"
          brandHref="/"
          logo={<DivyaswapnFooterLogo />}
          tagline="Empowering communities, creating opportunities and building a better, kinder society across Maharashtra."
          preset="evergreen"
          palette={{
            paper: '#faf9f5',
            ink: '#142218',
            muted: '#55645a',
            line: '#e4decd',
            heart: '#689331',
            tones: [
              '#faf9f5',
              '#dde8cc',
              '#b5cf94',
              '#7cab56',
              '#487933',
              '#1c4a26',
              '#0d2316',
            ],
          }}
          columns={[
            {
              title: 'Programs',
              links: [
                { label: 'Education & Skills', href: '/programs/education' },
                { label: 'Health & Wellness', href: '/programs/health' },
                { label: 'Environment & Cleanliness', href: '/programs/environment' },
                { label: 'All 6 Programs', href: '/programs', badge: 'Explore' },
              ],
            },
            {
              title: 'Explore',
              links: [
                { label: 'Our Reach', href: '/our-reach' },
                { label: 'Impact Gallery', href: '/gallery' },
                { label: 'Events & Drives', href: '/events' },
                { label: 'Awards & Honors', href: '/awards' },
              ],
            },
            {
              title: 'Foundation',
              links: [
                { label: 'About Us', href: '/about' },
                { label: 'Our Impact', href: '/impact' },
                { label: 'Projects & Initiatives', href: '/projects' },
                { label: 'Community Stories', href: '/stories' },
              ],
            },
            {
              title: 'Get Involved',
              links: [
                { label: 'Donate Now', href: '/get-involved?tab=donate', badge: '80G' },
                { label: 'Volunteer With Us', href: '/get-involved?tab=volunteer' },
                { label: 'Our Partners', href: '/partners' },
                { label: 'Contact Us', href: '/contact' },
              ],
            },
          ]}
          socials={[
            { icon: 'instagram', href: 'https://instagram.com' },
            { icon: 'linkedin', href: 'https://linkedin.com' },
            { icon: 'youtube', href: 'https://youtube.com' },
            { icon: 'x', href: 'https://x.com' },
          ]}
          copyright="© 2026 Divyaswapn Foundation. All Rights Reserved."
          credit={{
            label: 'Team Axiogen',
            href: 'https://team.axiogen.in',
            custom: <AnimatedAxiogenCredit />,
          }}
          fontFamily='"Plus Jakarta Sans", system-ui, sans-serif'
          maxWidth="1440px"
          height="650px"
          sceneMinHeight="270px"
          sceneOverlay={
            <DisplayTextReveal
              headingLines={FOOTER_DISPLAY_WORD}
              fadeBottom
              className="absolute inset-x-0 bottom-[14%] z-[2] px-4 md:bottom-[16%] md:px-6"
              headingClassName="text-[#142218] md:text-[#0d2316]/90"
              fontSize="clamp(2.85rem, 13.5cqw, 8.25rem)"
            />
          }
        />
      </div>
    </div>
  );
}
