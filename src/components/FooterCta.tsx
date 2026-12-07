import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { OrganicWave } from './BrandMark';
import RidgelineDitherFooter from '@/components/ui/ridgeline-dither-footer';
import { FlipText } from '@/components/ui/flip-text';
import { DisplayTextReveal } from '@/components/ui/display-text-reveal';
import { CylinderCarousel } from '@/components/ui/cylinder-carousel';
import { CLIENTELE_LOGOS } from '@/data/foundationData';
import { normalizeRoute, type RoutePath } from '@/lib/router';

const FOOTER_DISPLAY_WORD = ['Divyaswapn'];

interface FooterCtaProps {
  showClientele?: boolean;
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
  showClientele = false,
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
      {/* Our Clientele — Home Page 3D Cylindrical Showcase */}
      {showClientele && (
        <section
          id="clientele"
          className="relative overflow-x-clip bg-[#faf9f5] pb-8 pt-10 sm:pb-12 sm:pt-14"
        >
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5f7d3a]">
                  Trusted Across Maharashtra
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-[2.15rem]">
                  Our Clientele
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#4e5d52] sm:text-[15px]">
                  Working alongside municipal councils, nagar panchayats, and urban missions for clean, green, and citizen-led governance.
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

          <div className="mt-2 w-full">
            <CylinderCarousel images={CLIENTELE_LOGOS} fadeColor="#faf9f5" />
          </div>
        </section>
      )}

      {/* Deep Forest Heritage CTA Band (Under Clientele) */}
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
            fillOpacity="0.48"
          />
          <path
            d="M980 200C1150 155 1300 105 1440 65V200H980Z"
            fill="#26592d"
            fillOpacity="0.45"
          />
        </svg>

        <OrganicWave fill="#faf9f5" flip withAccent className="relative z-10 -mt-px" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-10 lg:px-8">
          <div className="flex flex-col justify-between gap-5 text-center sm:text-left lg:flex-row lg:items-center lg:gap-6">
            <div>
              <h2 className="text-[1.65rem] font-extrabold leading-tight tracking-tight text-white sm:text-[2rem]">
                Be a Part of the Change
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-white/85 sm:mx-0 sm:max-w-none sm:text-[15px]">
                Volunteer. Donate. Partner with us for a better tomorrow.
              </p>
            </div>

            <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={onOpenDonate}
                className="group col-span-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#b2dc52] px-6 py-3 text-sm font-bold text-[#102417] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a3ce42] active:scale-[0.98] sm:w-auto sm:py-2.5"
              >
                Donate
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onOpenVolunteer}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2.5 text-sm font-bold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 active:scale-[0.98] sm:w-auto sm:px-5"
              >
                Volunteer
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onOpenPartner}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2.5 text-sm font-bold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 active:scale-[0.98] sm:w-auto sm:px-5"
              >
                Partner
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        <OrganicWave fill="#faf9f5" withAccent className="relative z-10 -mb-px" />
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
