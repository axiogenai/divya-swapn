import { Suspense, lazy, useEffect, useRef, useState, type ReactNode } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { ClienteleSection } from '@/components/ClienteleSection';
import { ProgramsSection } from '@/components/ProgramsSection';
import { ImpactSection } from '@/components/ImpactSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { StoriesSection } from '@/components/StoriesSection';
import { FaqSection } from '@/components/FaqSection';
import { FooterCta } from '@/components/FooterCta';
import { LanguagePrompt } from '@/components/LanguagePrompt';
import { SubpageNavbar } from '@/components/SubpageNavbar';
import { getInvolvedTabFromSearch, useRouter } from '@/lib/router';

const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ProgramsPage = lazy(() =>
  import('@/pages/ProgramsPage').then((m) => ({ default: m.ProgramsPage })),
);
const ProgramDetailPage = lazy(() =>
  import('@/pages/ProgramDetailPage').then((m) => ({
    default: m.ProgramDetailPage,
  })),
);
const ImpactPage = lazy(() =>
  import('@/pages/ImpactPage').then((m) => ({ default: m.ImpactPage })),
);
const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((m) => ({
    default: m.ProjectDetailPage,
  })),
);
const StoriesPage = lazy(() =>
  import('@/pages/StoriesPage').then((m) => ({ default: m.StoriesPage })),
);
const GalleryPage = lazy(() =>
  import('@/pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
);
const EventsPage = lazy(() =>
  import('@/pages/EventsPage').then((m) => ({ default: m.EventsPage })),
);
const AwardsPage = lazy(() =>
  import('@/pages/AwardsPage').then((m) => ({ default: m.AwardsPage })),
);
const MaharashtraMapPage = lazy(() =>
  import('@/pages/MaharashtraMapPage').then((m) => ({
    default: m.MaharashtraMapPage,
  })),
);
const GetInvolvedPage = lazy(() =>
  import('@/pages/GetInvolvedPage').then((m) => ({
    default: m.GetInvolvedPage,
  })),
);
const PartnersPage = lazy(() =>
  import('@/pages/PartnersPage').then((m) => ({ default: m.PartnersPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);

function DeferredSection({
  children,
  minHeight = 420,
}: {
  children: ReactNode;
  minHeight?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={ref} style={visible ? undefined : { minHeight }}>
      {visible ? (
        <Suspense fallback={<div style={{ minHeight }} className="bg-[#faf9f5]" />}>
          {children}
        </Suspense>
      ) : null}
    </div>
  );
}

export function App() {
  const { route, search, navigate } = useRouter();
  const initialMapDistrict = new URLSearchParams(search).get('district') ?? undefined;

  const programDetailId = route.startsWith('/programs/')
    ? route.slice('/programs/'.length)
    : null;
  const projectDetailId = route.startsWith('/projects/')
    ? route.slice('/projects/'.length)
    : null;
  const galleryCategorySlug = route.startsWith('/gallery/')
    ? route.slice('/gallery/'.length)
    : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f5] text-[#142218]">
      {route !== '/' && (
        <SubpageNavbar currentRoute={route} onNavigate={navigate} />
      )}

      <main className="flex-1">
        {route === '/' && (
          <>
            <HeroSection
              onOpenDonate={() => navigate('/get-involved', 'tab=donate')}
              onNavigate={navigate}
              onSelectProgram={(program) => navigate(`/programs/${program.id}`)}
            />

            <ClienteleSection onNavigate={navigate} />

            <ProgramsSection
              onSelectProgram={(program) => navigate(`/programs/${program.id}`)}
              onViewAllPrograms={() => navigate('/programs')}
            />

            <ImpactSection onOpenImpactReport={() => navigate('/impact')} />

            <ProjectsSection
              onSelectProject={(project) => navigate(`/projects/${project.id}`)}
              onViewAllProjects={() => navigate('/projects')}
            />

            <DeferredSection minHeight={520}>
              <MaharashtraMapPage embedded onNavigate={navigate} />
            </DeferredSection>

            <StoriesSection onViewAllStories={() => navigate('/stories')} />

            <DeferredSection minHeight={480}>
              <ContactPage embedded />
            </DeferredSection>

            <FaqSection onNavigate={navigate} />
          </>
        )}

        <Suspense fallback={<div className="min-h-[80vh] bg-[#faf9f5]" />}>
        {route === '/about' && <AboutPage onNavigate={navigate} />}

        {route === '/programs' && (
          <ProgramsPage
            onSelectProgram={(program) => navigate(`/programs/${program.id}`)}
            onNavigate={navigate}
          />
        )}

        {programDetailId && (
          <ProgramDetailPage
            key={programDetailId}
            programId={programDetailId}
            onNavigate={navigate}
          />
        )}

        {route === '/impact' && <ImpactPage onNavigate={navigate} />}

        {route === '/projects' && (
          <ProjectsPage
            onSelectProject={(project) => navigate(`/projects/${project.id}`)}
          />
        )}

        {projectDetailId && (
          <ProjectDetailPage
            key={projectDetailId}
            projectId={projectDetailId}
            onNavigate={navigate}
          />
        )}

        {route === '/stories' && <StoriesPage />}

        {(route === '/gallery' || galleryCategorySlug) && (
          <GalleryPage
            key={galleryCategorySlug ?? 'all'}
            categorySlug={galleryCategorySlug ?? undefined}
            onNavigate={navigate}
          />
        )}

        {route === '/events' && <EventsPage onNavigate={navigate} />}

        {route === '/awards' && <AwardsPage onNavigate={navigate} />}

        {route === '/our-reach' && (
          <MaharashtraMapPage
            key={initialMapDistrict ?? 'all'}
            initialDistrict={initialMapDistrict}
            onNavigate={navigate}
          />
        )}

        {route === '/get-involved' && (
          <GetInvolvedPage
            key={getInvolvedTabFromSearch(search)}
            initialTab={getInvolvedTabFromSearch(search)}
          />
        )}

        {route === '/partners' && <PartnersPage onNavigate={navigate} />}

        {route === '/contact' && <ContactPage />}
        </Suspense>
      </main>

      <FooterCta onNavigate={navigate} />
      <LanguagePrompt />
    </div>
  );
}

export default App;
