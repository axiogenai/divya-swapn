import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { OrganicWave } from './BrandMark';
import RidgelineDitherFooter from '@/components/ui/ridgeline-dither-footer';
import { FlipText } from '@/components/ui/flip-text';
import { DisplayTextReveal } from '@/components/ui/display-text-reveal';
import { normalizeRoute, type RoutePath } from '@/lib/router';

const FOOTER_DISPLAY_WORD = ['Divyaswapn'];

interface FooterCtaProps {
  onOpenVolunteer: () => void;
  onOpenDonate: () => void;
  onOpenPartner: () => void;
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
  onOpenVolunteer,
  onOpenDonate,
  onOpenPartner,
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
      {/* Curved Dark Forest CTA Band */}
      <section className="relative overflow-clip bg-[#0d2316] text-white">
        <svg
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full select-none"
          aria-hidden="true"
        >
          <path
            d="M0 135C260 95 490 155 790 185V200H0V135Z"
            fill="#1b4623"
            fillOpacity="0.6"
          />
          <path
            d="M980 200C1150 155 1300 105 1440 65V200H980Z"
            fill="#26592d"
            fillOpacity="0.55"
          />
        </svg>

        <OrganicWave fill="#faf9f5" flip withAccent className="relative z-10 -mt-px" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-8 sm:pt-10 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-[2rem]">
                Be a Part of the Change
              </h2>
              <p className="mt-1.5 text-sm text-white/75 sm:text-[15px]">
                Volunteer. Donate. Partner with us for a better tomorrow.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenVolunteer}
                className="group inline-flex items-center gap-2 rounded-full bg-[#b2dc52] px-5 py-2.5 text-sm font-bold text-[#102417] transition-colors hover:bg-[#a3ce42]"
              >
                Volunteer
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenDonate}
                className="group inline-flex items-center gap-2 rounded-full bg-[#b2dc52] px-5 py-2.5 text-sm font-bold text-[#102417] transition-colors hover:bg-[#a3ce42]"
              >
                Donate
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenPartner}
                className="group inline-flex items-center gap-2 rounded-full bg-[#b2dc52] px-5 py-2.5 text-sm font-bold text-[#102417] transition-colors hover:bg-[#a3ce42]"
              >
                Partner
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Ridgeline Dither Footer */}
      <div onClickCapture={handleInternalLink}>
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
                { label: 'Maharashtra Work Map', href: '/map', badge: 'Satellite' },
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
          maxWidth="1220px"
          height="650px"
          sceneMinHeight="270px"
          sceneOverlay={
            <DisplayTextReveal
              headingLines={FOOTER_DISPLAY_WORD}
              fadeBottom
              className="absolute inset-x-0 bottom-[14%] z-[2] px-6 sm:bottom-[16%]"
              headingClassName="text-[#132a19]/90"
              fontSize="clamp(2.4rem, 10cqw, 8.25rem)"
            />
          }
        />
      </div>
    </div>
  );
}
