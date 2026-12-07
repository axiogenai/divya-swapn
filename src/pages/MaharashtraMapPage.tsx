import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Building2, MapPin, RotateCcw, X } from 'lucide-react';
import { Map as MapLibreMap, NavigationControl } from 'maplibre-gl';
import { SubpageGradientHero } from '@/components/SubpageGradientHero';
import { NumberTicker } from '@/components/motion/number-ticker';
import {
  MAHARASHTRA_SITES,
  type MaharashtraWorkSite,
  type ProgramCategory,
} from '@/data/foundationData';
import {
  MAHARASHTRA_DISTRICTS,
  type MaharashtraDistrictFeature,
} from '@/data/maharashtraDistricts';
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

// Explicit mapping from each foundation work hub to its parent district polygon id
const SITE_TO_DISTRICT_ID: Record<string, string> = {
  'site-sangli': 'sangli',
  'site-vita': 'sangli',
  'site-nanded': 'nanded',
  'site-kagal': 'kolhapur',
  'site-vadgaon': 'kolhapur',
  'site-mangalwedha': 'solapur',
  'site-osmanabad': 'osmanabad',
  'site-buldhana': 'buldhana',
  'site-nandurbar': 'nandurbar',
};

interface DistrictMunicipality {
  id: string;
  name: string;
  shortName: string;
  type: string;
  coordinates: [number, number]; // [lat, lng]
  logoSrc: string;
  workSummary: string;
  siteId?: string;
}

const DISTRICT_MUNICIPALITIES: Record<string, DistrictMunicipality[]> = {
  kolhapur: [
    {
      id: 'muni-wadgaon',
      name: 'Wadgaon Nagar Parishad',
      shortName: 'Wadgaon',
      type: 'Municipal Council',
      coordinates: [16.8325, 74.3168],
      logoSrc: '/images/clientele/01_Wadgaon_Nagar_Parishad.png',
      workSummary: 'Solid Waste Awareness, SHG Melawa & Swachh Survekshan Documentation',
      siteId: 'site-vadgaon',
    },
    {
      id: 'muni-kagal',
      name: 'Kagal Nagar Palika',
      shortName: 'Kagal',
      type: 'Municipal Council',
      coordinates: [16.5784, 74.3161],
      logoSrc: '/images/clientele/13_Kagal_Nagar_Palika.png',
      workSummary: 'Door-to-Door Surveys, Nukkad Natak & Sustainable Sanitation Consultancy',
      siteId: 'site-kagal',
    },
    {
      id: 'muni-panhala',
      name: 'Panhala Nagar Parishad',
      shortName: 'Panhala',
      type: 'Hill Municipal Council',
      coordinates: [16.8114, 74.1079],
      logoSrc: '/images/clientele/18_Panhala_Nagar_Parishad.png',
      workSummary: 'Heritage Cleanliness Drives, Eco-Tourism IEC & Zero-Waste Wards',
      siteId: 'site-kagal',
    },
    {
      id: 'muni-kurundwad',
      name: 'Kurundwad Nagar Parishad',
      shortName: 'Kurundwad',
      type: 'Municipal Council',
      coordinates: [16.6873, 74.5968],
      logoSrc: '/images/clientele/16_Kurundwad_Nagar_Parishad.png',
      workSummary: 'Riverbank Cleanliness, SHG Collectives & Ward BCC Camps',
      siteId: 'site-vadgaon',
    },
    {
      id: 'muni-chandgad',
      name: 'Chandgad Nagar Panchayat',
      shortName: 'Chandgad',
      type: 'Nagar Panchayat',
      coordinates: [15.9437, 74.1862],
      logoSrc: '/images/clientele/07_Chandgad_Nagar_Panchayat.png',
      workSummary: 'Rural Sanitation Capacity Building & Swachh Bharat Citizen IEC',
      siteId: 'site-kagal',
    },
  ],
  sangli: [
    {
      id: 'muni-sangli-cmc',
      name: 'Sangli Miraj Kupwad CMC',
      shortName: 'Sangli-Miraj CMC',
      type: 'Municipal Corporation',
      coordinates: [16.8524, 74.5815],
      logoSrc: '/images/clientele/03_Swachh_Bharat.png',
      workSummary: 'Large-Scale ULB IEC Campaigns, SLWM Drives & Sangli ZP Outreach',
      siteId: 'site-sangli',
    },
    {
      id: 'muni-vita',
      name: 'Vita Nagar Parishad',
      shortName: 'Vita',
      type: 'Municipal Council',
      coordinates: [17.272, 74.5373],
      logoSrc: '/images/clientele/04_Vita_Nagar_Parishad.png',
      workSummary: 'Swachh Survekshan Audit Documentation, Awareness Rath & School Workshops',
      siteId: 'site-vita',
    },
    {
      id: 'muni-islampur',
      name: 'Urun Islampur Nagar Parishad',
      shortName: 'Urun Islampur',
      type: 'Municipal Council',
      coordinates: [17.0493, 74.2654],
      logoSrc: '/images/clientele/05_Urun_Islampur_Nagar_Parishad.png',
      workSummary: 'Household Segregation Drives, Public Rallies & BCC Campaigns',
      siteId: 'site-sangli',
    },
    {
      id: 'muni-tasgaon',
      name: 'Tasgaon Nagar Parishad',
      shortName: 'Tasgaon',
      type: 'Municipal Council',
      coordinates: [17.0332, 74.6033],
      logoSrc: '/images/clientele/20_Tasgaon_Nagar_Parishad.png',
      workSummary: 'Street Plays, Door-to-Door Waste Surveys & Community Engagement',
      siteId: 'site-sangli',
    },
    {
      id: 'muni-palus',
      name: 'Palus Nagar Parishad',
      shortName: 'Palus',
      type: 'Municipal Council',
      coordinates: [17.0954, 74.4517],
      logoSrc: '/images/clientele/17_Palus_Nagar_Parishad.png',
      workSummary: 'Ward Composting & Majhi Vasundhara Green City Activities',
      siteId: 'site-vita',
    },
    {
      id: 'muni-kadegaon',
      name: 'Kadegaon Nagar Panchayat',
      shortName: 'Kadegaon',
      type: 'Nagar Panchayat',
      coordinates: [17.295, 74.3264],
      logoSrc: '/images/clientele/12_Kadegaon_Nagar_Panchayat.png',
      workSummary: 'Rural Cluster Hygiene Workshops & Student Eco-Clubs',
      siteId: 'site-vita',
    },
    {
      id: 'muni-kavathe',
      name: 'Kavathe Mahankal Nagar Panchayat',
      shortName: 'Kavathe Mahankal',
      type: 'Nagar Panchayat',
      coordinates: [17.0079, 74.8539],
      logoSrc: '/images/clientele/15_Kavathe_Mahankal_Nagar_Panchayat.png',
      workSummary: 'SHG Melawa, Home Visits & Rural Behaviour Change Drives',
      siteId: 'site-sangli',
    },
  ],
  solapur: [
    {
      id: 'muni-barshi',
      name: 'Barshi Nagar Parishad',
      shortName: 'Barshi',
      type: 'Municipal Council',
      coordinates: [18.2348, 75.6915],
      logoSrc: '/images/clientele/06_Barshi_Nagar_Parishad.png',
      workSummary: 'Swachh Survekshan Audit Readiness, Wall Murals & Ward IEC',
      siteId: 'site-mangalwedha',
    },
    {
      id: 'muni-mangalwedha',
      name: 'Mangalwedha Municipal Council',
      shortName: 'Mangalwedha',
      type: 'Municipal Council',
      coordinates: [17.5082, 75.4488],
      logoSrc: '/images/clientele/03_Swachh_Bharat.png',
      workSummary: 'Green City Activities, Wall Murals & Swachh Bharat IEC Drives',
      siteId: 'site-mangalwedha',
    },
  ],
  ratnagiri: [
    {
      id: 'muni-ratnagiri',
      name: 'Ratnagiri Nagar Parishad',
      shortName: 'Ratnagiri',
      type: 'Coastal Municipal Council',
      coordinates: [16.9902, 73.312],
      logoSrc: '/images/clientele/19_Ratnagiri_Nagar_Parishad.png',
      workSummary: 'Coastal Solid Waste Management, SHG Melawas & Citizen IEC',
    },
    {
      id: 'muni-chiplun',
      name: 'Chiplun Nagar Parishad',
      shortName: 'Chiplun',
      type: 'Municipal Council',
      coordinates: [17.5323, 73.5179],
      logoSrc: '/images/clientele/08_Chiplun_Nagar_Parishad.png',
      workSummary: 'Sanitation Resilience Drives, Door Surveys & Ward Cleanliness',
    },
    {
      id: 'muni-guhagar',
      name: 'Guhagar Nagar Panchayat',
      shortName: 'Guhagar',
      type: 'Nagar Panchayat',
      coordinates: [17.4793, 73.192],
      logoSrc: '/images/clientele/10_Guhagar_Nagar_Panchayat.png',
      workSummary: 'Zero-Plastic Coastline Outreach & Community Eco-Workshops',
    },
  ],
  palghar: [
    {
      id: 'muni-dahanu',
      name: 'Dahanu Nagar Parishad',
      shortName: 'Dahanu',
      type: 'Municipal Council',
      coordinates: [19.9693, 72.7354],
      logoSrc: '/images/clientele/09_Dahanu_Nagar_Parishad.png',
      workSummary: 'Clean Coast IEC, Green City Drives & Civic Skilling Workshops',
    },
    {
      id: 'muni-jawhar',
      name: 'Jawhar Nagar Parishad',
      shortName: 'Jawhar',
      type: 'Hill Municipal Council',
      coordinates: [19.9148, 73.2266],
      logoSrc: '/images/clientele/11_Jawhar_Nagar_Parishad.png',
      workSummary: 'Swachh Bharat Rural-Urban Documentation & Home-Visit BCC',
    },
  ],
  sindhudurg: [
    {
      id: 'muni-kankavli',
      name: 'Kankavli Nagar Panchayat',
      shortName: 'Kankavli',
      type: 'Nagar Panchayat',
      coordinates: [16.2654, 73.7042],
      logoSrc: '/images/clientele/14_Kankavli_Nagar_Panchayat.png',
      workSummary: 'Plastic-Free Ward Campaigns, Source Segregation & SHG Outreach',
    },
  ],
  nanded: [
    {
      id: 'muni-nanded',
      name: 'Nanded Waghala City Municipal Corp.',
      shortName: 'Nanded Waghala CMC',
      type: 'Municipal Corporation',
      coordinates: [19.1663, 77.31],
      logoSrc: '/images/clientele/02_Ministry_of_Housing_Urban_Affairs.png',
      workSummary: 'Citywide Swachh Survekshan IEC/BCC & Majhi Vasundhara MIS Reporting',
      siteId: 'site-nanded',
    },
  ],
  osmanabad: [
    {
      id: 'muni-osmanabad',
      name: 'Osmanabad Municipal Council',
      shortName: 'Dharashiv MC',
      type: 'Municipal Council',
      coordinates: [18.1853, 76.0419],
      logoSrc: '/images/clientele/03_Swachh_Bharat.png',
      workSummary: 'Majhi Vasundhara Abhiyan MIS, Documentation & Theme Promotion',
      siteId: 'site-osmanabad',
    },
  ],
  buldhana: [
    {
      id: 'muni-buldhana',
      name: 'Buldhana Municipal Council',
      shortName: 'Buldhana MC',
      type: 'Municipal Council',
      coordinates: [20.5292, 76.1842],
      logoSrc: '/images/clientele/03_Swachh_Bharat.png',
      workSummary: 'Mobile Awareness Rath, Public Rallies & Swachh Survekshan Reporting',
      siteId: 'site-buldhana',
    },
  ],
  nandurbar: [
    {
      id: 'muni-nandurbar',
      name: 'Nandurbar Municipal Council',
      shortName: 'Nandurbar MC',
      type: 'Municipal Council',
      coordinates: [21.3702, 74.2409],
      logoSrc: '/images/clientele/02_Ministry_of_Housing_Urban_Affairs.png',
      workSummary: 'Capacity Building Workshops, Home Visits & Citizen Behaviour Change',
      siteId: 'site-nandurbar',
    },
  ],
  satara: [
    {
      id: 'muni-satara-cluster',
      name: 'Satara Rural & Civic School Clusters',
      shortName: 'Satara Cluster',
      type: 'Regional Program Hub',
      coordinates: [17.6805, 74.0183],
      logoSrc: '/images/clientele/03_Swachh_Bharat.png',
      workSummary: 'Adolescent Awareness Workshops, Scholarship Facilitation & Hygiene Drives',
    },
  ],
  pune: [
    {
      id: 'muni-pune-cluster',
      name: 'Pune School Eco-Clubs & CSR Hubs',
      shortName: 'Pune Cluster',
      type: 'Regional Program Hub',
      coordinates: [18.5204, 73.8567],
      logoSrc: '/images/clientele/02_Ministry_of_Housing_Urban_Affairs.png',
      workSummary: 'Zero-Waste Ward Stewardship, Drip-Irrigated Sapling Drives & CSR Audits',
    },
  ],
  aurangabad: [
    {
      id: 'muni-sambhajinagar-cluster',
      name: 'Chhatrapati Sambhajinagar Field Drives',
      shortName: 'Sambhajinagar',
      type: 'Regional Program Hub',
      coordinates: [19.8762, 75.3433],
      logoSrc: '/images/clientele/03_Swachh_Bharat.png',
      workSummary: 'Community Volunteer Health Camps & Civic Awareness Mobilization',
    },
  ],
};

const STATEWIDE_MISSION_LOGOS = [
  {
    id: 'mission-swachh',
    name: 'Swachh Bharat Mission',
    shortName: 'Swachh Bharat',
    logoSrc: '/images/clientele/03_Swachh_Bharat.png',
  },
  {
    id: 'mission-mohua',
    name: 'Ministry of Housing & Urban Affairs',
    shortName: 'MoHUA',
    logoSrc: '/images/clientele/02_Ministry_of_Housing_Urban_Affairs.png',
  },
];

// Division metadata for districts without an active ULB hub yet
const DISTRICT_REGIONS: Record<string, string> = {
  mumbai: 'Konkan Division',
  thane: 'Konkan Division',
  palghar: 'Konkan Division',
  raigad: 'Konkan Division',
  ratnagiri: 'Konkan Division',
  sindhudurg: 'Konkan Division',
  pune: 'Western Maharashtra',
  satara: 'Western Maharashtra',
  sangli: 'Western Maharashtra',
  solapur: 'Western Maharashtra',
  kolhapur: 'Western Maharashtra',
  nashik: 'North Maharashtra',
  dhule: 'North Maharashtra',
  nandurbar: 'North Maharashtra',
  jalgaon: 'North Maharashtra',
  ahmednagar: 'Western Maharashtra',
  aurangabad: 'Marathwada Division',
  jalna: 'Marathwada Division',
  beed: 'Marathwada Division',
  parbhani: 'Marathwada Division',
  hingoli: 'Marathwada Division',
  latur: 'Marathwada Division',
  osmanabad: 'Marathwada Division',
  nanded: 'Marathwada Division',
  buldhana: 'Vidarbha Division',
  akola: 'Vidarbha Division',
  washim: 'Vidarbha Division',
  amravati: 'Vidarbha Division',
  yavatmal: 'Vidarbha Division',
  wardha: 'Vidarbha Division',
  nagpur: 'Vidarbha Division',
  bhandara: 'Vidarbha Division',
  gondia: 'Vidarbha Division',
  chandrapur: 'Vidarbha Division',
  gadchiroli: 'Vidarbha Division',
};

const OVERVIEW_CATEGORY_DISTRICTS: Record<Exclude<CategoryFilter, 'All'>, string[]> = {
  Education: ['kolhapur', 'sangli', 'satara', 'nandurbar', 'palghar'],
  Healthcare: ['sangli', 'kolhapur', 'ratnagiri', 'sindhudurg', 'aurangabad'],
  Environment: ['nanded', 'osmanabad', 'solapur', 'pune', 'ratnagiri'],
  Community: ['kolhapur', 'sangli', 'buldhana', 'palghar', 'aurangabad'],
};

interface ProjectedPin {
  id: string;
  x: number;
  y: number;
}

export function MaharashtraMapPage({
  initialDistrict,
  onNavigate,
}: MaharashtraMapPageProps) {
  const matchedInitialSite = useMemo(() => {
    if (!initialDistrict) return MAHARASHTRA_SITES[0];
    const query = initialDistrict.toLowerCase();
    return (
      MAHARASHTRA_SITES.find((s) => s.district.toLowerCase().includes(query)) ??
      MAHARASHTRA_SITES[0]
    );
  }, [initialDistrict]);

  const matchedInitialDistrictId = useMemo(() => {
    if (!initialDistrict) return null;
    const query = initialDistrict.toLowerCase();
    const matchedDist = MAHARASHTRA_DISTRICTS.find(
      (d) => d.name.toLowerCase().includes(query) || d.id.toLowerCase().includes(query),
    );
    if (matchedDist) return matchedDist.id;
    return SITE_TO_DISTRICT_ID[matchedInitialSite.id] ?? null;
  }, [initialDistrict, matchedInitialSite]);

  const [category, setCategory] = useState<CategoryFilter>('All');
  const [selectedSiteState, setSelectedSiteState] =
    useState<MaharashtraWorkSite>(matchedInitialSite);
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(
    matchedInitialDistrictId,
  );
  const [selectedMunicipalityId, setSelectedMunicipalityId] = useState<string | null>(null);
  const [hoveredDistrictId, setHoveredDistrictId] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; name: string; sub?: string } | null>(
    null,
  );

  const [zoomLevel, setZoomLevel] = useState<number>(6.1);
  const [centerSize, setCenterSize] = useState<{ w: number; h: number }>({
    w: 960,
    h: 580,
  });
  const [projectedMuniPins, setProjectedMuniPins] = useState<Record<string, ProjectedPin>>({});
  const [projectedDistrictCenters, setProjectedDistrictCenters] = useState<
    Record<string, ProjectedPin>
  >({});
  const [projectedDistrictPaths, setProjectedDistrictPaths] = useState<Record<string, string>>({});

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

  const activeDistrictIds = useMemo(() => {
    if (category === 'All') {
      return new Set<string>(Object.keys(DISTRICT_MUNICIPALITIES));
    }
    return new Set<string>(OVERVIEW_CATEGORY_DISTRICTS[category] ?? []);
  }, [category]);

  const selectedDistrict = useMemo<MaharashtraDistrictFeature | null>(() => {
    if (!selectedDistrictId) return null;
    return MAHARASHTRA_DISTRICTS.find((d) => d.id === selectedDistrictId) ?? null;
  }, [selectedDistrictId]);

  const districtMunicipalities = useMemo<DistrictMunicipality[]>(() => {
    if (!selectedDistrictId) return [];
    return DISTRICT_MUNICIPALITIES[selectedDistrictId] ?? [];
  }, [selectedDistrictId]);

  const activeMunicipality = useMemo<DistrictMunicipality | null>(() => {
    if (districtMunicipalities.length === 0) return null;
    return (
      districtMunicipalities.find((m) => m.id === selectedMunicipalityId) ??
      districtMunicipalities[0]
    );
  }, [districtMunicipalities, selectedMunicipalityId]);

  const districtSites = useMemo(() => {
    if (!selectedDistrictId) return [];
    return visibleSites.filter((s) => SITE_TO_DISTRICT_ID[s.id] === selectedDistrictId);
  }, [selectedDistrictId, visibleSites]);

  const selectedSite = useMemo(() => {
    if (districtSites.length > 0) {
      return districtSites.some((s) => s.id === selectedSiteState.id)
        ? selectedSiteState
        : districtSites[0];
    }
    return visibleSites.some((s) => s.id === selectedSiteState.id)
      ? selectedSiteState
      : (visibleSites[0] ?? selectedSiteState);
  }, [districtSites, visibleSites, selectedSiteState]);

  const activeOverviewDistricts = useMemo(
    () =>
      MAHARASHTRA_DISTRICTS.filter((d) => activeDistrictIds.has(d.id)).sort((a, b) =>
        a.name.localeCompare(b.name),
      ),
    [activeDistrictIds],
  );

  const syncProjection = useCallback(() => {
    const map = mapRef.current;
    const centerFrame = centerFrameRef.current;
    if (!map || !centerFrame) return;

    const cw = centerFrame.clientWidth;
    const ch = centerFrame.clientHeight;
    setCenterSize((prev) => (prev.w === cw && prev.h === ch ? prev : { w: cw, h: ch }));

    const nextMuniPins: Record<string, ProjectedPin> = {};
    for (const muniList of Object.values(DISTRICT_MUNICIPALITIES)) {
      for (const muni of muniList) {
        const pt = map.project([muni.coordinates[1], muni.coordinates[0]]);
        nextMuniPins[muni.id] = { id: muni.id, x: pt.x, y: pt.y };
      }
    }
    setProjectedMuniPins(nextMuniPins);

    const nextCenters: Record<string, ProjectedPin> = {};
    for (const dist of MAHARASHTRA_DISTRICTS) {
      const pt = map.project(dist.center);
      nextCenters[dist.id] = { id: dist.id, x: pt.x, y: pt.y };
    }
    setProjectedDistrictCenters(nextCenters);

    // Project all 35 isolated district polygons directly over the satellite projection
    const nextDistrictPaths: Record<string, string> = {};
    for (const dist of MAHARASHTRA_DISTRICTS) {
      let path = '';
      for (const ring of dist.rings) {
        for (let i = 0; i < ring.length; i++) {
          const [lng, lat] = ring[i];
          const pt = map.project([lng, lat]);
          path += `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
        }
        path += 'Z';
      }
      nextDistrictPaths[dist.id] = path;
    }
    setProjectedDistrictPaths(nextDistrictPaths);
  }, []);

  // Initialize GPU WebGL MapLibre GL inside centerFrameRef ONLY (satellite imagery)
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
        ? { top: 24, bottom: 24, left: 24, right: 24 }
        : { top: 12, bottom: 12, left: 12, right: 12 };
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
      setZoomLevel(Number(map.getZoom().toFixed(2)));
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

  const zoomToDistrict = useCallback((dist: MaharashtraDistrictFeature) => {
    const map = mapRef.current;
    if (!map) return;
    const mobile = stageRef.current && stageRef.current.clientWidth < 768;
    map.fitBounds(dist.bounds, {
      padding: mobile
        ? { top: 28, bottom: 28, left: 28, right: 28 }
        : { top: 44, bottom: 44, left: 44, right: 44 },
      maxZoom: mobile ? 8.8 : 9.4,
      duration: 680,
    });
  }, []);

  const handleResetView = useCallback(() => {
    setSelectedDistrictId(null);
    setSelectedMunicipalityId(null);
    setHoveredDistrictId(null);
    setTooltip(null);
    const map = mapRef.current;
    if (!map) return;

    const mobile = stageRef.current && stageRef.current.clientWidth < 768;
    map.fitBounds(MAHARASHTRA_LNGLAT_BOUNDS, {
      padding: mobile
        ? { top: 12, bottom: 12, left: 12, right: 12 }
        : { top: 24, bottom: 24, left: 24, right: 24 },
      duration: 680,
    });
  }, []);

  // Support Escape key to exit isolated district view (matches preview theme UX)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedDistrictId) {
        handleResetView();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedDistrictId, handleResetView]);

  // Initial URL deep-link handling (?district=...)
  useEffect(() => {
    if (!initialDistrict || !mapRef.current || !matchedInitialDistrictId) return;
    const dist = MAHARASHTRA_DISTRICTS.find((d) => d.id === matchedInitialDistrictId);
    if (dist) {
      zoomToDistrict(dist);
    }
  }, [initialDistrict, matchedInitialDistrictId, zoomToDistrict]);

  const handleSelectDistrictPolygon = (dist: MaharashtraDistrictFeature) => {
    if (selectedDistrictId === dist.id) {
      handleResetView();
      return;
    }
    setSelectedDistrictId(dist.id);
    const munis = DISTRICT_MUNICIPALITIES[dist.id] ?? [];
    setSelectedMunicipalityId(munis[0]?.id ?? null);
    setTooltip(null);

    const matchedSite = visibleSites.find(
      (s) => SITE_TO_DISTRICT_ID[s.id] === dist.id,
    );
    if (matchedSite) {
      setSelectedSiteState(matchedSite);
    }
    zoomToDistrict(dist);
  };

  const handleSelectSite = (site: MaharashtraWorkSite) => {
    setSelectedSiteState(site);
    const distId = SITE_TO_DISTRICT_ID[site.id];
    const dist = distId
      ? MAHARASHTRA_DISTRICTS.find((d) => d.id === distId)
      : undefined;

    if (dist) {
      setSelectedDistrictId(dist.id);
      const munis = DISTRICT_MUNICIPALITIES[dist.id] ?? [];
      const linkedMuni = munis.find((m) => m.siteId === site.id) ?? munis[0];
      setSelectedMunicipalityId(linkedMuni?.id ?? null);
      zoomToDistrict(dist);
      return;
    }

    const map = mapRef.current;
    if (!map) return;
    const targetZoom =
      stageRef.current && stageRef.current.clientWidth < 768 ? 8.2 : 9.2;
    map.flyTo({
      center: [site.coordinates[1], site.coordinates[0]],
      zoom: targetZoom,
      duration: 680,
    });
  };

  const handleSelectMunicipality = (muni: DistrictMunicipality) => {
    setSelectedMunicipalityId(muni.id);
    if (muni.siteId) {
      const linkedSite = MAHARASHTRA_SITES.find((s) => s.id === muni.siteId);
      if (linkedSite) setSelectedSiteState(linkedSite);
    }
  };

  return (
    <div className="bg-[#faf9f5]">
      <SubpageGradientHero
        eyebrow="Our Reach"
        title="Maharashtra Communities We Serve"
        subtitle="Explore all 35 districts across Maharashtra rendered over satellite terrain — click any district to isolate and inspect our active civic hubs."
        badge="35 Districts · 13 Active Work Districts"
      >
        <div className="grid grid-cols-2 gap-3 text-left">
          <div className="rounded-2xl border border-white/15 bg-white/8 px-4 py-3 backdrop-blur-xs">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#b2dc52]">
              Districts Mapped
            </p>
            <p className="mt-0.5 text-xl font-extrabold text-white">
              <NumberTicker value={35} startOnView={false} /> Districts
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/8 px-4 py-3 backdrop-blur-xs">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#b2dc52]">
              Civic Partners
            </p>
            <p className="mt-0.5 text-xl font-extrabold text-white">
              <NumberTicker value={11} startOnView={false} /> Bodies
            </p>
          </div>
        </div>
      </SubpageGradientHero>

      {/* Filter & Map Controls Strip */}
      <section
        ref={atlasSectionRef}
        className="mx-auto w-full max-w-[1440px] px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-3 border-b border-[#e5e2d5] pb-3.5 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`border-b-2 pb-1 text-xs font-bold transition-all duration-200 active:scale-[0.97] sm:text-sm ${
                    active
                      ? 'border-[#0d2316] text-[#142218]'
                      : 'border-transparent text-[#5b6c5f] hover:text-[#4e7a25]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            {selectedDistrict && (
              <span className="rounded-full border border-[#d6dfc6] bg-[#eef3e3] px-3 py-1 text-xs font-bold text-[#4e7a25]">
                Isolated: {selectedDistrict.name}
              </span>
            )}
            <button
              type="button"
              onClick={handleResetView}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all duration-200 active:scale-[0.97] ${
                selectedDistrict
                  ? 'border-[#4e7a25] bg-gradient-to-r from-[#2e5a20] to-[#4e7a25] text-white hover:from-[#264b1a] hover:to-[#42691e]'
                  : 'border-[#dcd6c4] bg-white text-[#142218] hover:border-[#0d2316] hover:text-[#4e7a25]'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {selectedDistrict ? 'Show All 35 Districts' : 'Reset Map View'}
            </button>
          </div>
        </div>
      </section>

      {/* Isolated 35-District Satellite Stage + External Desktop Callout Rails */}
      <section className="relative isolate z-0 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div
          ref={stageRef}
          className="relative h-[340px] w-full overflow-hidden sm:h-[460px] md:h-[580px]"
        >
          {/* Wide Clean Satellite Frame (Sits beside the Left Panel on md+) */}
          <div
            ref={centerFrameRef}
            className="absolute inset-y-0 left-0 right-0 z-0 overflow-hidden md:left-[318px] lg:left-[348px]"
          >
            {/* Interactive WebGL MapLibre Satellite Imagery */}
            <div
              ref={mapContainerRef}
              className="absolute inset-0 z-0 h-full w-full"
              aria-label="Interactive satellite district map of Maharashtra"
            />

            {/* Watertight SVG Mask + 35 Isolated Selectable District Polygons Over Satellite */}
            <svg
              viewBox={`0 0 ${centerSize.w} ${centerSize.h}`}
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              aria-label="Maharashtra 35 district divisions"
            >
              <defs>
                {/* Cut out strictly from the exact union of all 35 district polygons (zero edge sliver mismatch) */}
                <mask id="mh-union-state-mask">
                  <rect width={centerSize.w} height={centerSize.h} fill="white" />
                  {MAHARASHTRA_DISTRICTS.map((dist) => {
                    const path = projectedDistrictPaths[dist.id];
                    return path ? (
                      <path
                        key={`mask-${dist.id}`}
                        d={path}
                        fill="black"
                        stroke="black"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                      />
                    ) : null;
                  })}
                </mask>
              </defs>

              {/* Solid #faf9f5 mask everywhere outside Maharashtra's exact 35-district silhouette */}
              <rect
                width={centerSize.w}
                height={centerSize.h}
                fill="#faf9f5"
                mask="url(#mh-union-state-mask)"
              />

              {/* Isolated District Polygons */}
              {MAHARASHTRA_DISTRICTS.map((dist) => {
                const path = projectedDistrictPaths[dist.id];
                if (!path) return null;

                const isSelected = selectedDistrictId === dist.id;
                const isHovered = hoveredDistrictId === dist.id;
                const isActive = activeDistrictIds.has(dist.id);
                const hasSelection = selectedDistrictId !== null;

                let fill = 'rgba(250, 249, 245, 0.14)';
                let stroke = '#ffffff';
                let strokeWidth = 1.1;
                let strokeOpacity = 0.88;

                if (hasSelection) {
                  if (isSelected) {
                    fill = 'rgba(178, 220, 82, 0.10)';
                    stroke = '#0d2316';
                    strokeWidth = 2.4;
                    strokeOpacity = 1;
                  } else {
                    fill = isHovered
                      ? 'rgba(250, 249, 245, 0.68)'
                      : 'rgba(250, 249, 245, 0.90)';
                    stroke = '#dcd6c4';
                    strokeWidth = 0.9;
                    strokeOpacity = 0.95;
                  }
                } else {
                  if (isActive) {
                    fill = isHovered
                      ? 'rgba(178, 220, 82, 0.52)'
                      : 'rgba(178, 220, 82, 0.34)';
                    stroke = isHovered ? '#0d2316' : '#f4fbe2';
                    strokeWidth = isHovered ? 2.0 : 1.35;
                    strokeOpacity = 0.98;
                  } else {
                    fill = isHovered
                      ? 'rgba(250, 249, 245, 0.04)'
                      : 'rgba(250, 249, 245, 0.18)';
                    stroke = '#ffffff';
                    strokeWidth = isHovered ? 1.6 : 0.95;
                    strokeOpacity = isHovered ? 0.98 : 0.82;
                  }
                }

                return (
                  <path
                    key={dist.id}
                    d={path}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    strokeOpacity={strokeOpacity}
                    strokeLinejoin="round"
                    className="pointer-events-auto cursor-pointer transition-[fill,stroke,stroke-width] duration-200"
                    onClick={() => handleSelectDistrictPolygon(dist)}
                    onMouseMove={(e) => {
                      const rect = stageRef.current?.getBoundingClientRect();
                      if (!rect) return;
                      setHoveredDistrictId(dist.id);
                      const count = MAHARASHTRA_SITES.filter(
                        (s) => SITE_TO_DISTRICT_ID[s.id] === dist.id,
                      ).reduce((acc, s) => acc + s.projectsCount, 0);
                      const muniCount = DISTRICT_MUNICIPALITIES[dist.id]?.length ?? 0;
                      const subLabel =
                        muniCount > 0 && count > 0
                          ? `${muniCount} ULB${muniCount > 1 ? 's' : ''} · ${count} Drives`
                          : muniCount > 0
                            ? `${muniCount} ULB Partner${muniCount > 1 ? 's' : ''}`
                            : count > 0
                              ? `${count} Drives`
                              : DISTRICT_REGIONS[dist.id];
                      setTooltip({
                        x: e.clientX - rect.left,
                        y: e.clientY - rect.top,
                        name: dist.name,
                        sub: subLabel,
                      });
                    }}
                    onMouseLeave={() => {
                      setHoveredDistrictId((prev) => (prev === dist.id ? null : prev));
                      setTooltip(null);
                    }}
                  />
                );
              })}
            </svg>

            {/* Overview Active District Markers + Clean Direct Labels (Zero Cross-Country Lines) */}
            {!selectedDistrict && (
              <div className="pointer-events-none absolute inset-0 z-25 overflow-hidden">
                {activeOverviewDistricts.map((dist) => {
                  const pt = projectedDistrictCenters[dist.id];
                  if (!pt) return null;
                  const inView =
                    pt.x >= 16 &&
                    pt.x <= centerSize.w - 16 &&
                    pt.y >= 16 &&
                    pt.y <= centerSize.h - 16;
                  if (!inView) return null;
                  const isHovered = hoveredDistrictId === dist.id;
                  const shortLabel =
                    dist.id === 'aurangabad' ? 'Sambhajinagar' : dist.name;
                  return (
                    <button
                      key={`ov-pin-${dist.id}`}
                      type="button"
                      onClick={() => handleSelectDistrictPolygon(dist)}
                      onMouseEnter={() => setHoveredDistrictId(dist.id)}
                      onMouseLeave={() =>
                        setHoveredDistrictId((prev) => (prev === dist.id ? null : prev))
                      }
                      style={{
                        left: `${pt.x}px`,
                        top: `${pt.y}px`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className={`pointer-events-auto group absolute flex flex-col items-center gap-0.5 transition-transform duration-150 ${
                        isHovered ? 'z-30 scale-110' : 'z-20 hover:z-30 hover:scale-110'
                      }`}
                    >
                      <span className="h-3 w-3 rounded-full border-2 border-[#b2dc52] bg-[#0d2316] shadow-sm transition-transform" />
                      <span
                        className={`whitespace-nowrap rounded-full px-1.5 py-[1px] text-[9.5px] font-extrabold tracking-tight transition-colors ${
                          isHovered
                            ? 'bg-[#0d2316] text-[#b2dc52]'
                            : 'bg-[#0d2316]/80 text-white'
                        }`}
                      >
                        {shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Floating Municipality Crest Badges Over Zoomed District Satellite Map */}
            {selectedDistrict && districtMunicipalities.length > 0 && (
              <div className="pointer-events-none absolute inset-0 z-25 overflow-hidden">
                {districtMunicipalities.map((muni) => {
                  const pt = projectedMuniPins[muni.id];
                  if (!pt) return null;
                  const inView =
                    pt.x >= 20 &&
                    pt.x <= centerSize.w - 20 &&
                    pt.y >= 20 &&
                    pt.y <= centerSize.h - 20;
                  if (!inView) return null;
                  const isFocused = activeMunicipality?.id === muni.id;
                  return (
                    <button
                      key={`map-muni-${muni.id}`}
                      type="button"
                      onClick={() => handleSelectMunicipality(muni)}
                      style={{
                        left: `${pt.x}px`,
                        top: `${pt.y}px`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className={`pointer-events-auto group absolute flex flex-col items-center gap-1 transition-transform duration-200 ${
                        isFocused ? 'z-30 scale-105' : 'z-20 hover:z-30 hover:scale-105'
                      }`}
                    >
                      <img
                        src={muni.logoSrc}
                        alt={muni.name}
                        className={`h-9 w-9 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] transition-transform sm:h-10 sm:w-10 ${
                          isFocused ? 'scale-110' : ''
                        }`}
                      />
                      <span
                        className={`whitespace-nowrap text-[10.5px] font-extrabold tracking-tight [text-shadow:0_1px_4px_rgba(0,0,0,0.85)] transition-colors ${
                          isFocused
                            ? 'text-[#b2dc52]'
                            : 'text-white group-hover:text-[#b2dc52]'
                        }`}
                      >
                        {muni.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Hover Tooltip (clean district label over map, matching preview UX) */}
          {tooltip && (
            <div
              className="pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-[125%] whitespace-nowrap rounded-lg border border-[#dcd6c4] bg-[#0d2316] px-2.5 py-1 text-xs font-semibold text-white shadow-md"
              style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
            >
              <span>{tooltip.name}</span>
              {tooltip.sub && (
                <span className="ml-1.5 text-[10px] font-medium text-[#b2dc52]">
                  &middot; {tooltip.sub}
                </span>
              )}
            </div>
          )}

          {/* Left Desktop Overview Index (When No District Isolated — All Marked Districts at a Glance) */}
          {!selectedDistrict && (
            <aside
              aria-label="Active Maharashtra districts directory"
              className="absolute bottom-3 left-0 top-3 z-30 hidden w-[306px] flex-col justify-between overflow-y-auto border-r border-[#e5e2d5] bg-[#faf9f5]/94 pr-4 pt-1 backdrop-blur-md md:flex lg:w-[334px]"
            >
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
                  {activeOverviewDistricts.length} Marked Districts &middot; 20+ Municipalities
                </p>
                <h2 className="mt-1 text-lg font-extrabold tracking-tight text-[#142218]">
                  Active Field Footprint
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4e5d52]">
                  Click any marked district on the satellite map or select below to isolate and view partner ULB logos.
                </p>

                <div className="mt-3 divide-y divide-[#e6e0cf]/80">
                  {activeOverviewDistricts.map((dist) => {
                    const munis = DISTRICT_MUNICIPALITIES[dist.id] ?? [];
                    const primaryLogo = munis[0]?.logoSrc;
                    const isHov = hoveredDistrictId === dist.id;
                    return (
                      <button
                        key={`ov-list-${dist.id}`}
                        type="button"
                        onClick={() => handleSelectDistrictPolygon(dist)}
                        onMouseEnter={() => setHoveredDistrictId(dist.id)}
                        onMouseLeave={() =>
                          setHoveredDistrictId((prev) => (prev === dist.id ? null : prev))
                        }
                        className="group flex w-full items-center justify-between gap-2.5 py-2 text-left transition-opacity"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          {primaryLogo && (
                            <img
                              src={primaryLogo}
                              alt=""
                              className="h-7 w-7 shrink-0 object-contain transition-transform duration-150 group-hover:scale-110"
                            />
                          )}
                          <div className="min-w-0">
                            <p
                              className={`truncate text-xs font-extrabold transition-colors ${
                                isHov
                                  ? 'text-[#0d2316] underline decoration-[#4e7a25] decoration-2 underline-offset-4'
                                  : 'text-[#142218]'
                              }`}
                            >
                              {dist.name}
                            </p>
                            <p className="truncate text-[10px] font-medium text-[#58675c]">
                              {DISTRICT_REGIONS[dist.id]}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] font-bold text-[#4e7a25]">
                          {munis.length} {munis.length === 1 ? 'Hub' : 'ULBs'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          )}

          {/* Floating Selected District & Municipality Logos Panel (Desktop — Zero Scrolling Needed) */}
          {selectedDistrict && (
            <aside
              aria-label={`${selectedDistrict.name} municipalities and work summary`}
              className="absolute bottom-3 left-0 top-3 z-30 hidden w-[306px] flex-col justify-between overflow-y-auto rounded-2xl border border-[#dcd6c4] bg-[#faf9f5]/94 p-4 shadow-xl backdrop-blur-xl md:flex lg:w-[334px]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#5f7d3a]">
                      {DISTRICT_REGIONS[selectedDistrict.id] ?? 'Maharashtra'} &middot; Z{zoomLevel}
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#142218]">
                      {selectedDistrict.name} District
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetView}
                    aria-label="Reset map to all 35 districts"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#dcd6c4] bg-white text-[#142218] transition-colors hover:border-[#0d2316] hover:bg-[#0d2316] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Partner Municipality Logos Inside Selected District (Container-Free) */}
                {districtMunicipalities.length > 0 ? (
                  <div className="mt-3.5">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#4e7a25]">
                        Municipalities &amp; ULB Logos ({districtMunicipalities.length})
                      </span>
                    </div>
                    <div className="divide-y divide-[#e6e0cf]/80">
                      {districtMunicipalities.map((muni) => {
                        const isFocused = activeMunicipality?.id === muni.id;
                        return (
                          <button
                            key={`hud-muni-${muni.id}`}
                            type="button"
                            onClick={() => handleSelectMunicipality(muni)}
                            className={`group flex w-full items-center gap-3 py-2 text-left transition-all duration-150 ${
                              isFocused ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={muni.logoSrc}
                              alt={muni.name}
                              className="h-9 w-9 shrink-0 object-contain transition-transform duration-150 group-hover:scale-105"
                            />
                            <div className="min-w-0 flex-1">
                              <p
                                className={`truncate text-xs font-extrabold transition-colors ${
                                  isFocused
                                    ? 'text-[#0d2316] underline decoration-[#4e7a25] decoration-2 underline-offset-4'
                                    : 'text-[#142218] group-hover:text-[#4e7a25]'
                                }`}
                              >
                                {muni.name}
                              </p>
                              <p className="mt-0.5 truncate text-[10.5px] font-medium text-[#58675c]">
                                {muni.type}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {activeMunicipality && (
                      <div className="mt-3 border-t border-[#dcd6c4] pt-3">
                        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                          <Building2 className="h-3 w-3" />
                          Work in {activeMunicipality.shortName}
                        </p>
                        <p className="mt-1 text-xs font-medium leading-relaxed text-[#2d3d32]">
                          {activeMunicipality.workSummary}
                        </p>
                        {districtSites.length > 0 && (
                          <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-[#e8e3d5] pt-2 text-center">
                            <div>
                              <p className="text-[9.5px] font-bold uppercase text-[#64746a]">Reach</p>
                              <p className="text-xs font-extrabold text-[#142218]">
                                {selectedSite.beneficiaries.split(' ')[0]}
                              </p>
                            </div>
                            <div>
                              <p className="text-[9.5px] font-bold uppercase text-[#64746a]">Drives</p>
                              <p className="text-xs font-extrabold text-[#142218]">
                                {selectedSite.projectsCount} Active
                              </p>
                            </div>
                            <div>
                              <p className="text-[9.5px] font-bold uppercase text-[#64746a]">Wards</p>
                              <p className="text-xs font-extrabold text-[#142218]">
                                {selectedSite.villagesCount}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-3.5 space-y-3.5">
                    <div className="border-t border-[#e6e0cf] pt-3">
                      <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                        <MapPin className="h-3 w-3" />
                        District Expansion Footprint
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4e5d52]">
                        {selectedDistrict.name} is mapped for upcoming Swachh Bharat IEC, Majhi Vasundhara, and grassroots civic capacity programs.
                      </p>
                    </div>

                    <div className="border-t border-[#e6e0cf] pt-3">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
                        Statewide &amp; Regional Partner Logos
                      </p>
                      <div className="flex items-center gap-4">
                        {STATEWIDE_MISSION_LOGOS.map((mission) => (
                          <div key={mission.id} className="flex items-center gap-2">
                            <img
                              src={mission.logoSrc}
                              alt={mission.name}
                              className="h-8 w-8 shrink-0 object-contain"
                            />
                            <span className="text-[10.5px] font-bold leading-tight text-[#142218]">
                              {mission.shortName}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-[#e6e0cf] pt-3">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#5f7d3a]">
                        Jump to Active Municipal Hubs
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { label: 'Kolhapur (5)', id: 'kolhapur' },
                          { label: 'Sangli (7)', id: 'sangli' },
                          { label: 'Buldhana (1)', id: 'buldhana' },
                          { label: 'Nanded (1)', id: 'nanded' },
                        ].map((hub) => {
                          const targetDist = MAHARASHTRA_DISTRICTS.find((d) => d.id === hub.id);
                          if (!targetDist) return null;
                          return (
                            <button
                              key={`jump-${hub.id}`}
                              type="button"
                              onClick={() => handleSelectDistrictPolygon(targetDist)}
                              className="rounded-full border border-[#dcd6c4] bg-white px-2.5 py-1 text-[10.5px] font-bold text-[#142218] transition-colors hover:border-[#0d2316] hover:bg-[#0d2316] hover:text-white"
                            >
                              {hub.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-[#e5e2d5] pt-3">
                <button
                  type="button"
                  onClick={handleResetView}
                  className="flex-1 rounded-full border border-[#dcd6c4] bg-white px-3 py-2 text-[11px] font-bold text-[#142218] transition-colors hover:border-[#0d2316]"
                >
                  All 35 Districts
                </button>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        '/get-involved',
                        districtMunicipalities.length > 0 ? 'tab=volunteer' : 'tab=partner',
                      )
                    }
                    className="group inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-3 py-2 text-[11px] font-bold text-white transition-all hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25]"
                  >
                    {districtMunicipalities.length > 0 ? 'Join Hub' : 'Partner Here'}
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </button>
                )}
              </div>
            </aside>
          )}
        </div>

        <p className="pt-2 pb-2 text-left text-[11px] font-medium text-[#64746a] sm:text-right">
          {selectedDistrict
            ? `Isolated view: ${selectedDistrict.name} District · Press Esc or Reset to inspect all 35 districts`
            : 'Click any of the 35 districts on the satellite map to isolate it'}
        </p>

        {/* Mobile Docked Selected District & Municipality Logos Panel (Visible Above Fold Without Scrolling) */}
        {selectedDistrict && (
          <div className="mb-4 rounded-2xl border border-[#dcd6c4] bg-white p-4 shadow-sm md:hidden">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                  {DISTRICT_REGIONS[selectedDistrict.id] ?? 'Maharashtra'}
                </p>
                <h3 className="text-lg font-extrabold text-[#142218]">
                  {selectedDistrict.name} District
                </h3>
              </div>
              <button
                type="button"
                onClick={handleResetView}
                className="rounded-full border border-[#dcd6c4] px-3 py-1 text-[11px] font-bold text-[#142218]"
              >
                All 35
              </button>
            </div>

            {districtMunicipalities.length > 0 ? (
              <div className="mt-3 space-y-2.5">
                <div className="flex items-center gap-4 overflow-x-auto pb-1">
                  {districtMunicipalities.map((muni) => {
                    const isFocused = activeMunicipality?.id === muni.id;
                    return (
                      <button
                        key={`mob-muni-${muni.id}`}
                        type="button"
                        onClick={() => handleSelectMunicipality(muni)}
                        className={`flex shrink-0 items-center gap-2 py-1 text-left transition-opacity ${
                          isFocused ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={muni.logoSrc}
                          alt={muni.name}
                          className="h-8 w-8 shrink-0 object-contain"
                        />
                        <span
                          className={`whitespace-nowrap text-xs font-bold ${
                            isFocused
                              ? 'text-[#0d2316] underline decoration-[#4e7a25] decoration-2 underline-offset-4'
                              : 'text-[#394a3e]'
                          }`}
                        >
                          {muni.shortName}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {activeMunicipality && (
                  <p className="text-xs leading-relaxed text-[#4e5d52]">
                    <strong className="text-[#142218]">{activeMunicipality.name}:</strong>{' '}
                    {activeMunicipality.workSummary}
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-2.5 space-y-2">
                <p className="text-xs leading-relaxed text-[#4e5d52]">
                  {selectedDistrict.name} District expansion zone · Working alongside Swachh Bharat Mission &amp; MoHUA frameworks.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {STATEWIDE_MISSION_LOGOS.map((m) => (
                    <span
                      key={`mob-ms-${m.id}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#142218]"
                    >
                      <img src={m.logoSrc} alt={m.name} className="h-6 w-6 object-contain" />
                      {m.shortName}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Mobile District Hub Grid */}
        <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2.5 border-b border-[#e5e2d5] pb-4 sm:grid-cols-3 md:hidden">
          {visibleSites.map((site) => {
            const active = site.id === selectedSite.id;
            return (
              <button
                key={`mob-${site.id}`}
                type="button"
                onClick={() => handleSelectSite(site)}
                className={`border-l-2 pl-2.5 text-left transition-colors ${
                  active ? 'border-[#0d2316]' : 'border-[#dcd6c4]'
                }`}
              >
                <span
                  className={`block text-xs font-extrabold ${
                    active ? 'text-[#4e7a25]' : 'text-[#394a3e]'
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

      {/* District Dossier Directly Below */}
      <section className="mx-auto w-full max-w-[1440px] border-t border-[#e5e2d5] px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        {selectedDistrict && districtSites.length === 0 && districtMunicipalities.length > 0 ? (
          <div className="rounded-2xl border border-[#e6e0cf] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                  {DISTRICT_REGIONS[selectedDistrict.id] ?? 'Maharashtra'} &middot; {districtMunicipalities.length} Active Municipal Body{districtMunicipalities.length > 1 ? 's' : ''}
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-3xl">
                  {selectedDistrict.name} District Municipal Partners
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleResetView}
                  className="rounded-full border border-[#dcd6c4] bg-white px-5 py-2.5 text-xs font-bold text-[#142218] transition-all hover:border-[#0d2316] hover:text-[#4e7a25] active:scale-[0.98]"
                >
                  Back to All 35 Districts
                </button>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('/get-involved', 'tab=partner')}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2.5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
                  >
                    Partner in {selectedDistrict.name}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {districtMunicipalities.map((muni) => (
                <div
                  key={`dossier-muni-${muni.id}`}
                  className="flex items-start gap-3.5 border-t border-[#e6e0cf] pt-4"
                >
                  <img
                    src={muni.logoSrc}
                    alt={muni.name}
                    className="h-12 w-12 shrink-0 object-contain"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                      {muni.type}
                    </p>
                    <h3 className="mt-0.5 text-sm font-extrabold text-[#142218]">
                      {muni.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4e5d52]">
                      {muni.workSummary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : selectedDistrict && districtSites.length === 0 ? (
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#e6e0cf] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
                {DISTRICT_REGIONS[selectedDistrict.id] ?? 'Maharashtra'} &middot; Z{zoomLevel}
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#142218] sm:text-3xl">
                {selectedDistrict.name} District
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4e5d52]">
                Satellite terrain boundary isolated for {selectedDistrict.name} District. We are actively expanding municipal Swachh Bharat IEC, Majhi Vasundhara, and grassroots skilling partnerships across additional Maharashtra districts.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={handleResetView}
                className="rounded-full border border-[#dcd6c4] bg-white px-5 py-2.5 text-xs font-bold text-[#142218] transition-all hover:border-[#0d2316] hover:text-[#4e7a25] active:scale-[0.98]"
              >
                Back to All 35 Districts
              </button>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('/get-involved', 'tab=partner')}
                  className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2.5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
                >
                  Partner in {selectedDistrict.name}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {districtSites.length > 1 && (
                <div className="mb-4 flex flex-wrap gap-2">
                  {districtSites.map((s) => (
                    <button
                      key={`subhub-${s.id}`}
                      type="button"
                      onClick={() => setSelectedSiteState(s)}
                      className={`rounded-full px-3.5 py-1 text-xs font-bold transition-all active:scale-[0.97] ${
                        s.id === selectedSite.id
                          ? 'bg-gradient-to-r from-[#2e5a20] to-[#4e7a25] text-white'
                          : 'border border-[#dcd6c4] bg-white text-[#142218] hover:border-[#0d2316]'
                      }`}
                    >
                      {s.district}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-[#5f7d3a]">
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
                {selectedSite.district} District Hub
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#4e5d52]">
                {selectedSite.focusArea}
              </p>
              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#36443b] sm:text-[15px]">
                {selectedSite.highlight}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-6 border-t border-[#e5e2d5] pt-5 sm:grid-cols-4">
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
              <div className="mt-3 divide-y divide-[#e5e2d5] border-y border-[#e5e2d5]">
                {selectedSite.activeProjects.map((proj) => (
                  <button
                    key={proj.title}
                    type="button"
                    onClick={() => {
                      if (proj.id && onNavigate) onNavigate(`/projects/${proj.id}`);
                    }}
                    className="group flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:text-[#4e7a25]"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#142218] transition-colors group-hover:text-[#4e7a25]">
                        {proj.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#58675c]">{proj.metric}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#4e7a25] transition-transform group-hover:translate-x-0.5">
                      Inspect
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                ))}
              </div>

              {onNavigate && (
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectSite(selectedSite);
                      atlasSectionRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                    }}
                    className="rounded-full border border-[#dcd6c4] bg-white px-5 py-2.5 text-xs font-bold text-[#142218] transition-all hover:border-[#0d2316] hover:text-[#4e7a25] active:scale-[0.98]"
                  >
                    Isolate {selectedSite.district.split(' ')[0]} on Map
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/get-involved', 'tab=volunteer')}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2e5a20] via-[#4e7a25] to-[#5e8e2d] px-5 py-2.5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:from-[#264b1a] hover:via-[#42691e] hover:to-[#507b25] active:scale-[0.98]"
                  >
                    Volunteer Here
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
