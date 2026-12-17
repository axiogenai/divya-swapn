import { useEffect, useState } from 'react';

export type StaticRoutePath =
  | '/'
  | '/about'
  | '/programs'
  | '/impact'
  | '/projects'
  | '/stories'
  | '/gallery'
  | '/events'
  | '/awards'
  | '/our-reach'
  | '/get-involved'
  | '/partners'
  | '/contact';

export type RoutePath =
  | StaticRoutePath
  | `/programs/${string}`
  | `/projects/${string}`
  | `/gallery/${string}`;

export type InvolvedTab = 'volunteer' | 'donate' | 'partner';

const STATIC_ROUTES: StaticRoutePath[] = [
  '/',
  '/about',
  '/programs',
  '/impact',
  '/projects',
  '/stories',
  '/gallery',
  '/events',
  '/awards',
  '/our-reach',
  '/get-involved',
  '/partners',
  '/contact',
];

export function normalizeRoute(pathname: string): RoutePath {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (clean === '/map') {
    return '/our-reach';
  }
  if (STATIC_ROUTES.includes(clean as StaticRoutePath)) {
    return clean as StaticRoutePath;
  }
  if (clean.startsWith('/programs/') && clean.length > '/programs/'.length) {
    return clean as `/programs/${string}`;
  }
  if (clean.startsWith('/projects/') && clean.length > '/projects/'.length) {
    return clean as `/projects/${string}`;
  }
  if (clean.startsWith('/gallery/') && clean.length > '/gallery/'.length) {
    return clean as `/gallery/${string}`;
  }
  return '/';
}

export function getInvolvedTabFromSearch(search: string): InvolvedTab {
  const params = new URLSearchParams(search);
  const tab = params.get('tab');
  if (tab === 'volunteer' || tab === 'donate' || tab === 'partner') {
    return tab;
  }
  return 'volunteer';
}

export function useRouter() {
  const [route, setRoute] = useState<RoutePath>(() =>
    normalizeRoute(window.location.pathname),
  );
  const [search, setSearch] = useState<string>(() => window.location.search);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      setSearch(window.location.search);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: RoutePath, query?: string) => {
    const targetUrl = query ? `${to}?${query}` : to;
    if (
      window.location.pathname !== to ||
      window.location.search !== (query ? `?${query}` : '')
    ) {
      window.history.pushState({}, '', targetUrl);
      setRoute(to);
      setSearch(query ? `?${query}` : '');
    }
    window.scrollTo(0, 0);
  };

  return { route, search, navigate };
}
