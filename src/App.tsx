import { HeroSection } from '@/components/HeroSection';
import { StatsRibbon } from '@/components/StatsRibbon';
import { ProgramsSection } from '@/components/ProgramsSection';
import { ImpactSection } from '@/components/ImpactSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { StoriesSection } from '@/components/StoriesSection';
import { FooterCta } from '@/components/FooterCta';
import { SubpageNavbar } from '@/components/SubpageNavbar';
import { AboutPage } from '@/pages/AboutPage';
import { ProgramsPage } from '@/pages/ProgramsPage';
import { ProgramDetailPage } from '@/pages/ProgramDetailPage';
import { ImpactPage } from '@/pages/ImpactPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { StoriesPage } from '@/pages/StoriesPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { EventsPage } from '@/pages/EventsPage';
import { AwardsPage } from '@/pages/AwardsPage';
import { MaharashtraMapPage } from '@/pages/MaharashtraMapPage';
import { GetInvolvedPage } from '@/pages/GetInvolvedPage';
import { PartnersPage } from '@/pages/PartnersPage';
import { ContactPage } from '@/pages/ContactPage';
import { getInvolvedTabFromSearch, useRouter } from '@/lib/router';

export function App() {
  const { route, search, navigate } = useRouter();
  const initialMapDistrict = new URLSearchParams(search).get('district') ?? undefined;

  const programDetailId = route.startsWith('/programs/')
    ? route.slice('/programs/'.length)
    : null;
  const projectDetailId = route.startsWith('/projects/')
    ? route.slice('/projects/'.length)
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

            <StatsRibbon />

            <ProgramsSection
              onSelectProgram={(program) => navigate(`/programs/${program.id}`)}
              onViewAllPrograms={() => navigate('/programs')}
            />

            <ImpactSection onOpenImpactReport={() => navigate('/impact')} />

            <ProjectsSection
              onSelectProject={(project) => navigate(`/projects/${project.id}`)}
              onViewAllProjects={() => navigate('/projects')}
            />

            <StoriesSection onViewAllStories={() => navigate('/stories')} />
          </>
        )}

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

        {route === '/gallery' && <GalleryPage onNavigate={navigate} />}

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
      </main>

      <FooterCta
        showClientele={route === '/'}
        onOpenVolunteer={() => navigate('/get-involved', 'tab=volunteer')}
        onOpenDonate={() => navigate('/get-involved', 'tab=donate')}
        onOpenPartner={() => navigate('/get-involved', 'tab=partner')}
        onNavigate={navigate}
      />
    </div>
  );
}

export default App;
