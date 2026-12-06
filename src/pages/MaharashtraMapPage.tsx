import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Map as MapLibreMap, NavigationControl } from 'maplibre-gl';
import { SubpageGradientHero } from '@/components/SubpageGradientHero';
import { NumberTicker } from '@/components/motion/number-ticker';
import {
  MAHARASHTRA_SITES,
  type MaharashtraWorkSite,
  type ProgramCategory,
} from '@/data/foundationData';
import { MAHARASHTRA_PROPER_BOUNDARY } from '@/data/maharashtraGeo';
import type { RoutePath } from '@/lib/router';

interface MaharashtraMapPageProps {
  initialDistrict?: string;
  onNavigate?: (to: RoutePath, query?: string) => void;
}

type CategoryFilter = 'All' | ProgramCategory;

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Education',
  'Healthcare',
  'Environment',
  'Community',
];

const MAHARASHTRA_LNGLAT_BOUNDS: [[number, number], [number, number]] = [
  [72.6, 15.6],
  [80.95, 22.05],
];

const MAHARASHTRA_MAX_BOUNDS: [[number, number], [number, number]] = [
  [70.2, 14.0],
  [83.2, 23.6],
];

// Reserved side column width on desktop so outer callout texts stay strictly outside the map
const SIDE_COLUMN_WIDTH = 196;

// Explicit north-to-south side allocation matching our ULB hubs so external pointer lines never cross
const LEFT_SIDE_IDS = [
  'site-nandurbar',
  'site-vita',
  'site-vadgaon',
  'site-kagal',
];

const RIGHT_SIDE_IDS = [
  'site-buldhana',
  'site-nanded',
  'site-osmanabad',
  'site-mangalwedha',
  'site-sangli',
];

interface ProjectedPin {
  id: string;
  x: number;
  y: number;
}

export function MaharashtraMapPage({
  initialDistrict,
  onNavigate,
}: MaharashtraMapPageProps) {
  const matchedInitial = useMemo(() => {
    if (!initialDistrict) return MAHARASHTRA_SITES[0];
    const query = initialDistrict.toLowerCase();
    return (
      MAHARASHTRA_SITES.find((s) => s.district.toLowerCase().includes(query)) ??
      MAHARASHTRA_SITES[0]
    );
  }, [initialDistrict]);

  const [category, setCategory] = useState<CategoryFilter>('All');
  const [selectedSiteState, setSelectedSiteState] =
    useState<MaharashtraWorkSite>(matchedInitial);
  const [zoomLevel, setZoomLevel] = useState<number>(6.1);
  const [isZoomed, setIsZoomed] = useState<boolean>(Boolean(initialDistrict));
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({
    w: 1072,
    h: 540,
  });
  const [centerSize, setCenterSize] = useState<{ w: number; h: number }>({
    w: 680,
    h: 540,
  });
  const [hasSideCallouts, setHasSideCallouts] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
  );
  const [projectedPins, setProjectedPins] = useState<Record<string, ProjectedPin>>({});
  const [projectedBoundaryPath, setProjectedBoundaryPath] = useState<string>('');

  const atlasSectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const centerFrameRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const overviewZoomRef = useRef<number>(6.0);

  const visibleSites = useMemo(() => {
    if (category === 'All') return MAHARASHTRA_SITES;
    return MAHARASHTRA_SITES.filter((s) => s.category === category);
  }, [category]);

  const selectedSite = useMemo(() => {
    return visibleSites.some((s) => s.id === selectedSiteState.id)
      ? selectedSiteState
      : (visibleSites[0] ?? selectedSiteState);
  }, [visibleSites, selectedSiteState]);

  const leftSites = useMemo(
    () =>
      LEFT_SIDE_IDS.map((id) => visibleSites.find((s) => s.id === id)).filter(
        (s): s is MaharashtraWorkSite => Boolean(s),
      ),
    [visibleSites],
  );

  const rightSites = useMemo(
    () =>
      RIGHT_SIDE_IDS.map((id) => visibleSites.find((s) => s.id === id)).filter(
        (s): s is MaharashtraWorkSite => Boolean(s),
      ),
    [visibleSites],
  );

  const syncProjection = useCallback(() => {
    const map = mapRef.current;
    const stage = stageRef.current;
    const centerFrame = centerFrameRef.current;
    if (!map || !stage || !centerFrame) return;

    const sw = stage.clientWidth;
    const sh = stage.clientHeight;
    const cw = centerFrame.clientWidth;
    const ch = centerFrame.clientHeight;
    const desktopSide = centerFrame.offsetLeft >= 100;

    setStageSize((prev) => (prev.w === sw && prev.h === sh ? prev : { w: sw, h: sh }));
    setCenterSize((prev) => (prev.w === cw && prev.h === ch ? prev : { w: cw, h: ch }));
    setHasSideCallouts((prev) => (prev === desktopSide ? prev : desktopSide));

    const nextPins: Record<string, ProjectedPin> = {};
    for (const site of MAHARASHTRA_SITES) {
      const pt = map.project([site.coordinates[1], site.coordinates[0]]);
      nextPins[site.id] = { id: site.id, x: pt.x, y: pt.y };
    }
    setProjectedPins(nextPins);

    // Project 669-point Maharashtra boundary relative to centerFrameRef
    let path = '';
    for (let i = 0; i < MAHARASHTRA_PROPER_BOUNDARY.length; i++) {
      const [lat, lng] = MAHARASHTRA_PROPER_BOUNDARY[i];
      const pt = map.project([lng, lat]);
      path += `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
    }
    path += 'Z';
    setProjectedBoundaryPath(path);
  }, []);

  // Initialize GPU WebGL MapLibre GL inside centerFrameRef ONLY (never enters label rails)
  useEffect(() => {
    const container = mapContainerRef.current;
    const centerFrame = centerFrameRef.current;
    if (!container || !centerFrame || mapRef.current) return;

    const map = new MapLibreMap({
      container,
      center: [76.78, 18.88],
      zoom: 5.5,
      minZoom: 3.2,
      maxZoom: 15.5,
      maxBounds: MAHARASHTRA_MAX_BOUNDS,
      scrollZoom: false,
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
      style: {
        version: 8,
        sources: {
          'maharashtra-base': {
            type: 'image',
            url: '/images/maharashtra-satellite.jpg',
            coordinates: [
              [72.6, 22.05],
              [80.95, 22.05],
              [80.95, 15.6],
              [72.6, 15.6],
            ],
          },
          'esri-zoom-tiles': {
            type: 'raster',
            tiles: [
              'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            ],
            tileSize: 256,
            minzoom: 7,
            maxzoom: 16,
          },
        },
        layers: [
          {
            id: 'maharashtra-base-layer',
            type: 'raster',
            source: 'maharashtra-base',
          },
          {
            id: 'esri-zoom-layer',
            type: 'raster',
            source: 'esri-zoom-tiles',
            minzoom: 7,
          },
        ],
      },
    });

    map.addControl(
      new NavigationControl({ showCompass: false }),
      'bottom-right',
    );

    mapRef.current = map;

    const getResponsivePadding = () => {
      const desktop = centerFrame.offsetLeft >= 100;
      return desktop
        ? { top: 20, bottom: 20, left: 16, right: 16 }
        : { top: 10, bottom: 10, left: 10, right: 10 };
    };

    const fitState = () => {
      if (centerFrame.clientWidth < 40 || centerFrame.clientHeight < 40) return;
      map.resize();
      map.fitBounds(MAHARASHTRA_LNGLAT_BOUNDS, {
        padding: getResponsivePadding(),
        duration: 0,
      });
      const z = Number(map.getZoom().toFixed(2));
      overviewZoomRef.current = z;
      setZoomLevel(z);
      syncProjection();
    };

    fitState();
    map.on('load', fitState);
    map.on('render', syncProjection);
    map.on('move', syncProjection);
    map.on('zoomend', () => {
      const z = Number(map.getZoom().toFixed(2));
      setZoomLevel(z);
      setIsZoomed(z > overviewZoomRef.current + 0.55);
    });

    const onResize = () => {
      if (map.getZoom() <= overviewZoomRef.current + 0.4) {
        fitState();
      } else {
        map.resize();
        syncProjection();
      }
    };

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => onResize())
        : null;
    observer?.observe(centerFrame);
    observer?.observe(stageRef.current!);
    window.addEventListener('resize', onResize);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', onResize);
      map.remove();
      mapRef.current = null;
    };
  }, [syncProjection]);

  useEffect(() => {
    if (initialDistrict && mapRef.current) {
      mapRef.current.flyTo({
        center: [matchedInitial.coordinates[1], matchedInitial.coordinates[0]],
        zoom: 9.2,
        duration: 850,
      });
    }
  }, [initialDistrict, matchedInitial]);

  const handleSelectDistrict = (site: MaharashtraWorkSite) => {
    setSelectedSiteState(site);
    const map = mapRef.current;
    if (!map) return;

    const targetZoom =
      stageRef.current && stageRef.current.clientWidth < 768 ? 8.2 : 9.2;
    setIsZoomed(true);
    map.flyTo({
      center: [site.coordinates[1], site.coordinates[0]],
      zoom: targetZoom,
      duration: 850,
    });
  };

  const handleResetView = () => {
    const map = mapRef.current;
    if (!map) return;

    const mobile = stageRef.current && stageRef.current.clientWidth < 768;
    setIsZoomed(false);
    map.fitBounds(MAHARASHTRA_LNGLAT_BOUNDS, {
      padding: mobile
        ? { top: 10, bottom: 10, left: 10, right: 10 }
        : { top: 20, bottom: 20, left: 16, right: 16 },
      duration: 750,
    });
  };

  const showSideCallouts = hasSideCallouts;
  const centerOffsetX = showSideCallouts ? SIDE_COLUMN_WIDTH : 0;
  const leftAnchorX = SIDE_COLUMN_WIDTH - 8;
  const rightAnchorX = Math.max(400, stageSize.w - SIDE_COLUMN_WIDTH + 8);

  const getSlotY = (index: number, total: number) => {
    const topPad = 68;
    const bottomPad = stageSize.h - 78;
    if (total <= 1) return stageSize.h / 2;
    return topPad + (index / (total - 1)) * (bottomPad - topPad);
  };

  // Outer rectangle + inner Maharashtra hole inside centerFrameRef
  const cutoutMaskPath = projectedBoundaryPath
    ? `M 0 0 H ${centerSize.w} V ${centerSize.h} H 0 Z ${projectedBoundaryPath}`
    : `M 0 0 H ${centerSize.w} V ${centerSize.h} H 0 Z`;

  return (
    <div className="bg-[#faf9f5]">
      <SubpageGradientHero
        eyebrow="Satellite Atlas"
        title="Maharashtra Municipal Hubs"
        subtitle="Real Municipal Councils & Corporations across Maharashtra where Divyaswapn Foundation executes Swachh Survekshan, IEC/BCC, and Majhi Vasundhara projects."
        badge="Satellite Only · 9 ULB Hubs"
      >
        <div className="grid grid-cols-2 gap-3 text-left">
          <div className="rounded-2xl border border-white/15 bg-white/8 px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#b2dc52]">
              ULB Project Hubs
            </p>
            <p className="mt-0.5 text-xl font-extrabold text-white">
              <NumberTicker value={9} startOnView={false} /> Cities
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/8 px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#b2dc52]">
              Clients Engaged
            </p>
            <p className="mt-0.5 text-xl font-extrabold text-white">
              <NumberTicker value={11} startOnView={false} /> Bodies
            </p>
          </div>
        </div>
      </SubpageGradientHero>

      {/* Frameless Filter Strip Directly on Page */}
      <section
        ref={atlasSectionRef}
        className="mx-auto max-w-6xl px-4 pt-6 sm:px-8 sm:pt-8 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-3 border-b border-[#e6e0cf] pb-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`border-b-2 pb-1 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? 'border-[#0d2316] text-[#142218]'
                      : 'border-transparent text-[#5b6c5f] hover:text-[#142218]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleResetView}
            className="self-start text-xs font-bold text-[#4e7a25] transition-colors hover:text-[#142218] sm:self-auto"
          >
            Reset Maharashtra View
          </button>
        </div>
      </section>

      {/* Frameless 3-Zone Stage: Left Texts | Bounded Center Map | Right Texts */}
      <section className="relative isolate z-0 mx-auto max-w-6xl px-4 sm:px-8 lg:px-10">
        <div
          ref={stageRef}
          className="relative h-[290px] w-full overflow-hidden sm:h-[420px] md:h-[540px]"
        >
          {/* Bounded Center Map Frame — Responsive CSS bounds guarantee zero flicker on live resizes */}
          <div
            ref={centerFrameRef}
            className="absolute inset-y-0 left-0 right-0 z-0 overflow-hidden md:left-[196px] md:right-[196px]"
          >
            {/* Interactive WebGL MapLibre Container */}
            <div
              ref={mapContainerRef}
              className="absolute inset-0 z-0 h-full w-full"
              aria-label="Interactive WebGL satellite map of Maharashtra"
            />

            {/* Exact 669-Point Maharashtra Cutout Mask (#faf9f5 outside border, crisp outline) */}
            <svg
              viewBox={`0 0 ${centerSize.w} ${centerSize.h}`}
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              aria-hidden="true"
            >
              <path d={cutoutMaskPath} fill="#faf9f5" fillRule="evenodd" />
              {projectedBoundaryPath && (
                <path
                  d={projectedBoundaryPath}
                  fill="none"
                  stroke="#142218"
                  strokeWidth="1.8"
                  strokeOpacity="0.82"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </div>

          {/* Full-Stage SVG: Clean Pointer Lines + Target Dots ONLY (Zero internal corridor lines) */}
          <svg
            viewBox={`0 0 ${stageSize.w} ${stageSize.h}`}
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            aria-hidden="true"
          >
            {visibleSites.map((site) => {
              const localPt = projectedPins[site.id];
              if (!localPt) return null;

              // Only draw pin & pointer line when that pin is currently inside the bounded center frame
              const inBounds =
                localPt.x >= 4 &&
                localPt.x <= centerSize.w - 4 &&
                localPt.y >= 4 &&
                localPt.y <= centerSize.h - 4;
              if (!inBounds) return null;

              const ptX = centerOffsetX + localPt.x;
              const ptY = localPt.y;
              const isSelected = site.id === selectedSite.id;

              const leftIndex = leftSites.findIndex((s) => s.id === site.id);
              const rightIndex = rightSites.findIndex((s) => s.id === site.id);
              const isLeft = leftIndex !== -1;
              const anchorX = isLeft ? leftAnchorX : rightAnchorX;
              const anchorY = isLeft
                ? getSlotY(leftIndex, leftSites.length)
                : getSlotY(rightIndex, rightSites.length);
              const elbowX = isLeft ? anchorX + 20 : anchorX - 20;

              // When zoomed in, draw only the selected district pointer cleanly so lines stay uncluttered
              const showLeader = !isZoomed || isSelected;

              return (
                <g key={`leader-${site.id}`}>
                  {showSideCallouts && showLeader && (isLeft || rightIndex !== -1) && (
                    <>
                      <path
                        d={`M ${anchorX} ${anchorY} L ${elbowX} ${anchorY} L ${ptX} ${ptY}`}
                        fill="none"
                        stroke={isSelected ? '#4e7a25' : '#142218'}
                        strokeOpacity={isSelected ? 0.95 : 0.3}
                        strokeWidth={isSelected ? 1.7 : 1}
                      />
                      <circle
                        cx={anchorX}
                        cy={anchorY}
                        r={isSelected ? 3.5 : 2.5}
                        fill={isSelected ? '#4e7a25' : '#142218'}
                      />
                    </>
                  )}

                  <circle
                    cx={ptX}
                    cy={ptY}
                    r={isSelected ? 8 : 5.5}
                    fill="none"
                    stroke="#faf9f5"
                    strokeOpacity={isSelected ? 0.95 : 0.72}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={ptX}
                    cy={ptY}
                    r={isSelected ? 4.5 : 3.2}
                    fill={isSelected ? '#b2dc52' : '#0d2316'}
                    stroke="#faf9f5"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx={ptX}
                    cy={ptY}
                    r="14"
                    fill="transparent"
                    className="pointer-events-auto cursor-pointer"
                    onClick={() => handleSelectDistrict(site)}
                  />
                </g>
              );
            })}
          </svg>

          {/* Left External Callouts (Pinned in Place on #faf9f5, hidden cleanly on mobile) */}
          {showSideCallouts &&
            leftSites.map((site, idx) => {
              const active = site.id === selectedSite.id;
              const topPx = getSlotY(idx, leftSites.length);
              return (
                <button
                  key={`ext-left-${site.id}`}
                  type="button"
                  onClick={() => handleSelectDistrict(site)}
                  style={{ top: `${topPx}px`, transform: 'translateY(-50%)' }}
                  className="group absolute left-0 z-30 hidden w-[184px] cursor-pointer pr-2 text-right transition-colors md:block"
                >
                  <span
                    className={`block text-xs font-extrabold tracking-tight sm:text-[13px] ${
                      active
                        ? 'text-[#0d2316] underline decoration-[#4e7a25] decoration-2 underline-offset-4'
                        : 'text-[#394a3e] group-hover:text-[#0d2316]'
                    }`}
                  >
                    {site.district}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] font-semibold text-[#64746a]">
                    {site.projectsCount} drives &middot; {site.villagesCount} wards
                  </span>
                </button>
              );
            })}

          {/* Right External Callouts (Pinned in Place on #faf9f5, hidden cleanly on mobile) */}
          {showSideCallouts &&
            rightSites.map((site, idx) => {
              const active = site.id === selectedSite.id;
              const topPx = getSlotY(idx, rightSites.length);
              return (
                <button
                  key={`ext-right-${site.id}`}
                  type="button"
                  onClick={() => handleSelectDistrict(site)}
                  style={{ top: `${topPx}px`, transform: 'translateY(-50%)' }}
                  className="group absolute right-0 z-30 hidden w-[184px] cursor-pointer pl-2 text-left transition-colors md:block"
                >
                  <span
                    className={`block text-xs font-extrabold tracking-tight sm:text-[13px] ${
                      active
                        ? 'text-[#0d2316] underline decoration-[#4e7a25] decoration-2 underline-offset-4'
                        : 'text-[#394a3e] group-hover:text-[#0d2316]'
                    }`}
                  >
                    {site.district === 'Sangli-Miraj-Kupwad'
                      ? 'Sangli-Miraj-Kupwad CMC'
                      : site.district === 'Nanded Waghala'
                        ? 'Nanded Waghala CMC'
                        : site.district}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] font-semibold text-[#64746a]">
                    {site.projectsCount} drives &middot; {site.villagesCount} wards
                  </span>
                </button>
              );
            })}
        </div>

        <p className="pt-1 pb-2 text-left text-[10px] font-medium leading-relaxed text-[#7b847c] sm:text-right">
          Satellite &copy; Esri World Imagery &middot; Clipped strictly to Maharashtra State
        </p>

        {/* Mobile District Selector Grid */}
        <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2.5 border-b border-[#e5dfd0] pb-4 sm:grid-cols-3 md:hidden">
          {visibleSites.map((site) => {
            const active = site.id === selectedSite.id;
            return (
              <button
                key={`mob-${site.id}`}
                type="button"
                onClick={() => handleSelectDistrict(site)}
                className={`border-l-2 pl-2.5 text-left transition-colors ${
                  active ? 'border-[#4e7a25]' : 'border-[#dcd6c4]'
                }`}
              >
                <span
                  className={`block text-xs font-extrabold ${
                    active ? 'text-[#0d2316]' : 'text-[#394a3e]'
                  }`}
                >
                  {site.district}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] text-[#64746a]">
                  {site.projectsCount} drives
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* District Field Dossier Directly Below */}
      <section className="mx-auto max-w-6xl border-t border-[#e5dfd0] px-5 pb-16 pt-8 sm:px-8 lg:px-10">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-[#4e7a25]">
              <span>{selectedSite.region}</span>
              <span>/</span>
              <span>{selectedSite.status}</span>
              <span>/</span>
              <span className="font-mono text-[#142218]">
                {selectedSite.coordinates[0].toFixed(4)}&deg; N,{' '}
                {selectedSite.coordinates[1].toFixed(4)}&deg; E &middot; Z{zoomLevel}
              </span>
            </div>

            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-3xl">
              {selectedSite.district} District
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#4e5d53]">
              {selectedSite.focusArea}
            </p>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#2c3c31] sm:text-[15px]">
              {selectedSite.highlight}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-6 border-t border-[#ece6d7] pt-5 sm:grid-cols-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64746a]">
                  Reach
                </p>
                <p className="mt-0.5 text-base font-extrabold text-[#142218]">
                  {selectedSite.beneficiaries}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64746a]">
                  Initiatives
                </p>
                <p className="mt-0.5 text-base font-extrabold text-[#142218]">
                  {selectedSite.projectsCount} Active
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64746a]">
                  Clusters
                </p>
                <p className="mt-0.5 text-base font-extrabold text-[#142218]">
                  {selectedSite.villagesCount} Wards/Villages
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64746a]">
                  Active Since
                </p>
                <p className="mt-0.5 text-base font-extrabold text-[#142218]">
                  {selectedSite.since}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
              On-Ground Initiatives in {selectedSite.district}
            </p>
            <div className="mt-3 divide-y divide-[#e6e0cf] border-y border-[#e6e0cf]">
              {selectedSite.activeProjects.map((proj) => (
                <button
                  key={proj.title}
                  type="button"
                  onClick={() => {
                    if (proj.id && onNavigate) onNavigate(`/projects/${proj.id}`);
                  }}
                  className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:text-[#4e7a25]"
                >
                  <div>
                    <p className="text-sm font-bold text-[#142218]">{proj.title}</p>
                    <p className="mt-0.5 text-xs text-[#58675c]">{proj.metric}</p>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-[#4e7a25]">
                    Inspect &rarr;
                  </span>
                </button>
              ))}
            </div>

            {onNavigate && (
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleSelectDistrict(selectedSite);
                    atlasSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="rounded-full border border-[#dcd6c4] bg-white px-4 py-2 text-xs font-bold text-[#142218] transition-colors hover:bg-[#f2efe4]"
                >
                  Zoom Closer on {selectedSite.district.split(' ')[0]}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/get-involved', 'tab=volunteer')}
                  className="rounded-full bg-[#0d2316] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#193b27]"
                >
                  Volunteer Here &rarr;
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
