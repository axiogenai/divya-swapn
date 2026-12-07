export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: 'heart' | 'users' | 'mapPin' | 'handshake';
}

export type ProgramCategory = 'Education' | 'Healthcare' | 'Environment' | 'Community';

export interface ProgramItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  title: string;
  category: ProgramCategory;
  shortDesc: string;
  fullDesc: string;
  image: string;
  icon: 'book' | 'health' | 'leaf' | 'community' | 'women' | 'relief';
  beneficiaries: string;
  locations: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  title: string;
  category: ProgramCategory;
  location: string;
  image: string;
  icon: 'book' | 'health' | 'leaf' | 'graduation' | 'recycle' | 'users';
  summary: string;
  impactMetric: string;
  status: 'Active' | 'Ongoing' | 'Completed';
  objectives: string[];
}

export interface CommunityStory {
  id: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  category: ProgramCategory;
  image: string;
}

export interface JourneyMilestone {
  year: string;
  title: string;
  summary: string;
  metric: string;
}

export interface PartnerOrg {
  id: string;
  name: string;
  sector: string;
  focus: string;
  since: string;
}

export interface ServiceOffering {
  id: string;
  title: string;
  summary: string;
  deliverables?: string[];
}

export interface CoreAreaItem {
  id: string;
  title: string;
  summary: string;
  category: ProgramCategory;
}

export interface ClientOrg {
  id: string;
  name: string;
  type: 'Municipal Corporation' | 'Municipal Council' | 'Panchayat Raj' | 'National Institute';
  region: string;
  scope: string;
  mapDistrictId?: string;
}

export interface ClienteleLogoItem {
  id: string;
  src: string;
  alt: string;
  region: string;
  type: string;
  mapDistrictId?: string;
}

export const CLIENTELE_LOGOS: ClienteleLogoItem[] = [
  {
    id: 'cl-logo-wadgaon',
    src: '/images/clientele/01_Wadgaon_Nagar_Parishad.png',
    alt: 'Wadgaon Nagar Parishad',
    region: 'Kolhapur District',
    type: 'Municipal Council',
    mapDistrictId: 'site-vadgaon',
  },
  {
    id: 'cl-logo-mohua',
    src: '/images/clientele/02_Ministry_of_Housing_Urban_Affairs.png',
    alt: 'Ministry of Housing & Urban Affairs',
    region: 'Government of India',
    type: 'National Mission',
  },
  {
    id: 'cl-logo-swachh',
    src: '/images/clientele/03_Swachh_Bharat.png',
    alt: 'Swachh Bharat Mission',
    region: 'Government of India',
    type: 'National Campaign',
  },
  {
    id: 'cl-logo-vita',
    src: '/images/clientele/04_Vita_Nagar_Parishad.png',
    alt: 'Vita Nagar Parishad',
    region: 'Sangli District',
    type: 'Municipal Council',
    mapDistrictId: 'site-vita',
  },
  {
    id: 'cl-logo-islampur',
    src: '/images/clientele/05_Urun_Islampur_Nagar_Parishad.png',
    alt: 'Urun Islampur Nagar Parishad',
    region: 'Sangli District',
    type: 'Municipal Council',
  },
  {
    id: 'cl-logo-barshi',
    src: '/images/clientele/06_Barshi_Nagar_Parishad.png',
    alt: 'Barshi Nagar Parishad',
    region: 'Solapur District',
    type: 'Municipal Council',
  },
  {
    id: 'cl-logo-chandgad',
    src: '/images/clientele/07_Chandgad_Nagar_Panchayat.png',
    alt: 'Chandgad Nagar Panchayat',
    region: 'Kolhapur District',
    type: 'Nagar Panchayat',
  },
  {
    id: 'cl-logo-chiplun',
    src: '/images/clientele/08_Chiplun_Nagar_Parishad.png',
    alt: 'Chiplun Nagar Parishad',
    region: 'Ratnagiri District',
    type: 'Municipal Council',
  },
  {
    id: 'cl-logo-dahanu',
    src: '/images/clientele/09_Dahanu_Nagar_Parishad.png',
    alt: 'Dahanu Nagar Parishad',
    region: 'Palghar District',
    type: 'Municipal Council',
  },
  {
    id: 'cl-logo-guhagar',
    src: '/images/clientele/10_Guhagar_Nagar_Panchayat.png',
    alt: 'Guhagar Nagar Panchayat',
    region: 'Ratnagiri District',
    type: 'Nagar Panchayat',
  },
  {
    id: 'cl-logo-jawhar',
    src: '/images/clientele/11_Jawhar_Nagar_Parishad.png',
    alt: 'Jawhar Nagar Parishad',
    region: 'Palghar District',
    type: 'Municipal Council',
  },
  {
    id: 'cl-logo-kadegaon',
    src: '/images/clientele/12_Kadegaon_Nagar_Panchayat.png',
    alt: 'Kadegaon Nagar Panchayat',
    region: 'Sangli District',
    type: 'Nagar Panchayat',
  },
  {
    id: 'cl-logo-kagal',
    src: '/images/clientele/13_Kagal_Nagar_Palika.png',
    alt: 'Kagal Nagar Palika',
    region: 'Kolhapur District',
    type: 'Municipal Council',
    mapDistrictId: 'site-kagal',
  },
  {
    id: 'cl-logo-kankavli',
    src: '/images/clientele/14_Kankavli_Nagar_Panchayat.png',
    alt: 'Kankavli Nagar Panchayat',
    region: 'Sindhudurg District',
    type: 'Nagar Panchayat',
  },
  {
    id: 'cl-logo-kavathe',
    src: '/images/clientele/15_Kavathe_Mahankal_Nagar_Panchayat.png',
    alt: 'Kavathe Mahankal Nagar Panchayat',
    region: 'Sangli District',
    type: 'Nagar Panchayat',
  },
  {
    id: 'cl-logo-kurundwad',
    src: '/images/clientele/16_Kurundwad_Nagar_Parishad.png',
    alt: 'Kurundwad Nagar Parishad',
    region: 'Kolhapur District',
    type: 'Municipal Council',
  },
  {
    id: 'cl-logo-palus',
    src: '/images/clientele/17_Palus_Nagar_Parishad.png',
    alt: 'Palus Nagar Parishad',
    region: 'Sangli District',
    type: 'Municipal Council',
  },
  {
    id: 'cl-logo-panhala',
    src: '/images/clientele/18_Panhala_Nagar_Parishad.png',
    alt: 'Panhala Nagar Parishad',
    region: 'Kolhapur District',
    type: 'Municipal Council',
  },
  {
    id: 'cl-logo-ratnagiri',
    src: '/images/clientele/19_Ratnagiri_Nagar_Parishad.png',
    alt: 'Ratnagiri Nagar Parishad',
    region: 'Ratnagiri District',
    type: 'Municipal Council',
  },
  {
    id: 'cl-logo-tasgaon',
    src: '/images/clientele/20_Tasgaon_Nagar_Parishad.png',
    alt: 'Tasgaon Nagar Parishad',
    region: 'Sangli District',
    type: 'Municipal Council',
  },
];

export const FOUNDATION_PROFILE = {
  whoWeAre:
    'Divyaswapn Foundation is a social enterprise focused on Health & Sanitation, Education, Environment, and Urban & Rural Development. We deliver structured projects, training workshops, citizen awareness campaigns, and capacity-building initiatives for sustainable community hygiene and development.',
  whatWeDo:
    'We work in Solid and Liquid Waste Management under Swachh Bharat Mission and Swachh Survekshan, mobilizing communities through IEC (Information, Education & Communication) and BCC (Behaviour Change Communication) activities alongside ULBs, government institutions, and Panchayat Raj bodies.',
  vision:
    'To work towards creating a self-sustainable community that provides basic health, sanitation, environment, and educational services for all.',
  mission:
    'To build up an Atmanirbhar Community through skilling, training, and IEC activities for sustainable development.',
  knowOurWork:
    'We believe good sanitation is a fundamental right for every individual. Combining grassroots IEC and BCC practices with technical sanitation consultancy, Divyaswapn Foundation supports cleaner, greener, and self-reliant cities and villages across Maharashtra.',
};

export const CORE_AREAS: CoreAreaItem[] = [
  {
    id: 'urban-rural',
    title: 'Urban & Rural Development',
    summary:
      'Citizen engagement, Self Help Group (SHG) melawas, and capacity building across ULBs and Panchayat Raj institutions.',
    category: 'Community',
  },
  {
    id: 'health-sanitation',
    title: 'Health & Sanitation',
    summary:
      'Sustainable sanitation consultancy, solid & liquid waste management under Swachh Bharat Mission, and public hygiene drives.',
    category: 'Healthcare',
  },
  {
    id: 'environment-core',
    title: 'Environment',
    summary:
      'Majhi Vasundhara Abhiyan IEC & MIS documentation, Green City activities, and eco-sustainability outreach.',
    category: 'Environment',
  },
  {
    id: 'education-core',
    title: 'Education',
    summary:
      'Skilling, training workshops, community learning sessions, and behavioural education for long-term social impact.',
    category: 'Education',
  },
];

export const SERVICES_CATALOG: ServiceOffering[] = [
  {
    id: 'srv-ss-docs',
    title: 'Swachh Survekshan Documentation & Reporting',
    summary:
      'End-to-end Swachh Survekshan (SS) audit preparation, MIS evidence indexing, field documentation, and progress report making for Urban Local Bodies.',
  },
  {
    id: 'srv-sanitation-consultancy',
    title: 'Consultancy for Sustainable Sanitation',
    summary:
      'Technical and institutional advisory to strengthen urban and rural sanitation ecosystems in partnership with ULBs and Panchayat Raj institutions.',
  },
  {
    id: 'srv-waste-management',
    title: 'Waste Management Solutions',
    summary:
      'Solid and Liquid Waste Management (SLWM) implementation under Swachh Bharat Mission with household source segregation and scientific disposal.',
  },
  {
    id: 'srv-green-city',
    title: 'Green City Activities',
    summary:
      'Urban greening drives, clean-ward stewardship, and civic sustainability campaigns turning municipalities Clean and Green.',
  },
  {
    id: 'srv-capacity-building',
    title: 'Capacity Building Activities',
    summary:
      'Structured institutional strengthening for municipal staff, sanitation workers, SHG leaders, and village development committees.',
  },
  {
    id: 'srv-training-workshops',
    title: 'Training & Workshops',
    summary:
      'Skill-building, hygiene governance, and Atmanirbhar community workshops tailored for youth, educators, and civic functionaries.',
  },
  {
    id: 'srv-iec',
    title: 'IEC (Citizen Engagement & BCC)',
    summary:
      'High-touch behaviour change communication and grassroots mobilization across every municipal ward and village cluster.',
    deliverables: [
      'Rallies',
      'Street Plays / Nukkad Natak',
      'Laghunatika',
      'Door-to-Door Surveys',
      'Home Visits',
      'Promotional Camps',
      'Public Awareness Activities',
      'Self Help Group (SHG) Melawa',
      'Corner / BCC Programs',
      'Community Events',
      'Wall Painting / Murals',
      'Awareness Jingles',
    ],
  },
  {
    id: 'srv-digital',
    title: 'Digital Marketing & Visual Outreach',
    summary:
      'Integrated campaign communication spanning street visibility and digital civic participation.',
    deliverables: [
      'Flyers & Banners',
      'Awareness Rath',
      'Social Media Handling',
      'E-Promotion & Theme Promotion',
    ],
  },
  {
    id: 'srv-majhi-vasundhara',
    title: 'Majhi Vasundhara Abhiyan IEC, MIS & Documentation',
    summary:
      'Specialized IEC campaign execution, MIS data capture, and verified state documentation under Maharashtra’s Majhi Vasundhara Abhiyan.',
  },
];

export const ESTEEMED_CLIENTS: ClientOrg[] = [
  {
    id: 'cl-vita',
    name: 'Vita Municipal Council',
    type: 'Municipal Council',
    region: 'Sangli District',
    scope: 'Swachh Survekshan IEC, Waste Segregation & Community Mobilization',
    mapDistrictId: 'site-vita',
  },
  {
    id: 'cl-vadgaon',
    name: 'Vadgaon Municipal Council',
    type: 'Municipal Council',
    region: 'Kolhapur District',
    scope: 'Solid Waste Awareness, SHG Melawa & SS Documentation',
    mapDistrictId: 'site-vadgaon',
  },
  {
    id: 'cl-nanded',
    name: 'Nanded Waghala City Municipal Corporation',
    type: 'Municipal Corporation',
    region: 'Marathwada',
    scope: 'Citywide IEC / BCC Campaigns, Swachh Survekshan & Majhi Vasundhara',
    mapDistrictId: 'site-nanded',
  },
  {
    id: 'cl-kagal',
    name: 'Kagal Municipal Council',
    type: 'Municipal Council',
    region: 'Kolhapur District',
    scope: 'Door-to-Door Survey, Street Plays & Sustainable Sanitation Consultancy',
    mapDistrictId: 'site-kagal',
  },
  {
    id: 'cl-mangalwedha',
    name: 'Mangalwedha Municipal Council',
    type: 'Municipal Council',
    region: 'Solapur District',
    scope: 'Green City Activities, Wall Murals & Swachh Bharat IEC Drives',
    mapDistrictId: 'site-mangalwedha',
  },
  {
    id: 'cl-buldhana',
    name: 'Buldhana Municipal Council',
    type: 'Municipal Council',
    region: 'Vidarbha',
    scope: 'Awareness Rath, Public Rallies & Swachh Survekshan Reporting',
    mapDistrictId: 'site-buldhana',
  },
  {
    id: 'cl-sangli-cmc',
    name: 'Sangli Miraj Kupwad City Municipal Corporation',
    type: 'Municipal Corporation',
    region: 'Western Maharashtra',
    scope: 'Large-Scale ULB IEC, Solid & Liquid Waste Management & Digital Outreach',
    mapDistrictId: 'site-sangli',
  },
  {
    id: 'cl-nandurbar',
    name: 'Nandurbar Municipal Council',
    type: 'Municipal Council',
    region: 'North Maharashtra',
    scope: 'Capacity Building Workshops, Home Visits & Citizen Behaviour Change',
    mapDistrictId: 'site-nandurbar',
  },
  {
    id: 'cl-osmanabad',
    name: 'Osmanabad Municipal Council',
    type: 'Municipal Council',
    region: 'Marathwada',
    scope: 'Majhi Vasundhara Abhiyan MIS, Documentation & Theme Promotion',
    mapDistrictId: 'site-osmanabad',
  },
  {
    id: 'cl-iaesph',
    name: 'International Academy of Environmental Sanitation and Public Health (IAESPH), New Delhi',
    type: 'National Institute',
    region: 'New Delhi / National',
    scope: 'Technical Environmental Sanitation Training & Capacity Building Alignment',
  },
  {
    id: 'cl-sangli-zp',
    name: 'Sangli Zilha Parishad, Sangli',
    type: 'Panchayat Raj',
    region: 'Sangli District',
    scope: 'Rural Gram Panchayat Sanitation, Training Workshops & IEC Field Campaigns',
    mapDistrictId: 'site-sangli',
  },
];

export const HERO_STATS: StatItem[] = [
  { id: 'lives', value: 50, suffix: 'K+', label: 'Citizens Mobilized', icon: 'heart' },
  { id: 'projects', value: 200, suffix: '+', label: 'IEC & SLWM Drives', icon: 'users' },
  { id: 'communities', value: 50, suffix: '+', label: 'Wards & Gram Panchayats', icon: 'mapPin' },
  { id: 'partners', value: 11, suffix: '+', label: 'ULB & Institutional Clients', icon: 'handshake' },
];

export const ALL_PROGRAMS: ProgramItem[] = [
  {
    id: 'education',
    titleLine1: 'Education,',
    titleLine2: 'Skilling & Workshops',
    title: 'Education, Skilling & Workshops',
    category: 'Education',
    shortDesc:
      'Building an Atmanirbhar Community through skilling, structured training workshops, and grassroots educational campaigns.',
    fullDesc:
      'Divyaswapn Foundation conducts capacity-building workshops, skilling drives, and community learning programs that empower youth, municipal teams, SHGs, and schoolchildren for long-term self-reliance.',
    image: '/images/program-education.jpg',
    icon: 'book',
    beneficiaries: '18,400+ Youth & Citizens',
    locations: '9 Municipal Hubs & Rural Blocks',
    highlights: [
      'Capacity-building workshops for students, youth & civic teams',
      'Atmanirbhar skilling & livelihood readiness training sessions',
      'Interactive school awareness sessions on hygiene and civic pride',
    ],
  },
  {
    id: 'health',
    titleLine1: 'Health &',
    titleLine2: 'Sanitation',
    title: 'Health & Sanitation',
    category: 'Healthcare',
    shortDesc:
      'Solid and liquid waste management under Swachh Bharat Mission, sustainable sanitation consultancy, and hygiene outreach.',
    fullDesc:
      'Working on the core principle that good sanitation is a basic right for every individual, we partner with ULBs and Zilha Parishads on Swachh Survekshan documentation, sustainable sanitation ecosystems, and preventive community hygiene.',
    image: '/images/program-health.jpg',
    icon: 'health',
    beneficiaries: '14,200+ Households Reached',
    locations: '9 Municipal Bodies & Sangli ZP',
    highlights: [
      'Consultancy for sustainable Solid & Liquid Waste Management (SLWM)',
      'Swachh Survekshan (SS) documentation, audits & report making',
      'Preventive hygiene, clean water & home-visit sensitization camps',
    ],
  },
  {
    id: 'environment',
    titleLine1: 'Environment &',
    titleLine2: 'Green City',
    title: 'Environment & Green City',
    category: 'Environment',
    shortDesc:
      'Majhi Vasundhara Abhiyan IEC & MIS documentation, Green City activities, waste management solutions, and plantation drives.',
    fullDesc:
      'Divyaswapn Foundation helps cities and rural clusters become Clean and Green through Majhi Vasundhara Abhiyan execution, scientific waste segregation campaigns, and native tree plantation stewardship.',
    image: '/images/project-waste.jpg',
    icon: 'leaf',
    beneficiaries: '500+ Saplings & Clean Wards',
    locations: 'Municipal Councils Across Maharashtra',
    highlights: [
      'Majhi Vasundhara Abhiyan IEC, MIS & verified state documentation',
      'Green City activities & household dry-wet waste segregation drives',
      'Wall painting/murals, Awareness Rath, and Eco-Club mobilization',
    ],
  },
  {
    id: 'community',
    titleLine1: 'Urban & Rural',
    titleLine2: 'Development',
    title: 'Urban & Rural Development',
    category: 'Community',
    shortDesc:
      'Citizen engagement, ULB and Panchayat Raj facilitation, SHG melawas, and Self-Sustainable Atmanirbhar community building.',
    fullDesc:
      'Through intensive door-to-door surveys, corner BCC programs, and Self Help Group (SHG) melawas, we empower citizens to collaborate with Urban Local Bodies and Panchayat Raj Institutions for better civic services.',
    image: '/images/program-community.jpg',
    icon: 'community',
    beneficiaries: '50+ Wards & Gram Panchayats',
    locations: 'ULBs & Zilha Parishad Clusters',
    highlights: [
      'Citizen engagement connecting residents with ULBs & Panchayat Raj bodies',
      'Door-to-door surveys, SHG melawas & corner BCC feedback meetings',
      'Digital outreach: Flyers, banners, Awareness Rath & social campaigns',
    ],
  },
  {
    id: 'women-empowerment',
    titleLine1: 'SHG Melawa &',
    titleLine2: 'Livelihood Skilling',
    title: 'SHG Melawa & Livelihood Skilling',
    category: 'Community',
    shortDesc:
      'Women Self Help Group melawas, micro-enterprise training, and local community leadership.',
    fullDesc:
      'Partnering with municipal councils across Sangli, Kolhapur, Buldhana, and Marathwada to mobilize women SHGs into civic enterprises, waste-sorting collectives, and household income initiatives.',
    image: '/images/story-mother-daughter.jpg',
    icon: 'women',
    beneficiaries: '3,400+ SHG Members',
    locations: '11 ULB & ZP Partner Zones',
    highlights: [
      'Self Help Group (SHG) melawas & municipal livelihood linkage',
      'Skilling and bookkeeping workshops for Atmanirbhar women collectives',
      'Women ambassadors leading ward-level IEC & BCC awareness',
    ],
  },
  {
    id: 'disaster-relief',
    titleLine1: 'IEC, BCC &',
    titleLine2: 'Public Campaigns',
    title: 'IEC, BCC & Public Campaigns',
    category: 'Healthcare',
    shortDesc:
      'Nukkad Natak street plays, rallies, laghunatika, jingles, awareness raths, and digital civic outreach.',
    fullDesc:
      'High-impact Information, Education & Communication (IEC) and Behaviour Change Communication (BCC) campaigns combining traditional folk theatre with modern digital promotion to drive lasting civic action.',
    image: '/images/project-health.jpg',
    icon: 'relief',
    beneficiaries: '200+ Field & Digital Drives',
    locations: 'Statewide ULB Campaigns',
    highlights: [
      'Street Plays / Nukkad Natak, Laghunatika & themed rallies',
      'Wall painting murals, awareness jingles & mobile Awareness Raths',
      'Social media handling, flyers/banners & theme e-promotions',
    ],
  },
];

export const PROGRAMS = ALL_PROGRAMS.slice(0, 4);

export const IMPACT_METRICS = [
  { id: 'people', value: 50, suffix: 'K+', label: 'Citizens Sensitized', icon: 'handHeart' as const },
  { id: 'trees', value: 11, suffix: '+', label: 'Municipal & Civic Clients', icon: 'trees' as const },
  { id: 'projects', value: 200, suffix: '+', label: 'IEC & SLWM Campaigns', icon: 'users' as const },
];

export const IMPACT_PAGE_KPI = [
  { id: 'people', value: 50, suffix: 'K+', label: 'Citizens Reached', icon: 'users' as const },
  { id: 'trees', value: 11, suffix: '+', label: 'ULB & Govt Clients', icon: 'trees' as const },
  { id: 'projects', value: 200, suffix: '+', label: 'IEC & SS Drives', icon: 'folder' as const },
  { id: 'communities', value: 50, suffix: '+', label: 'Wards & Villages', icon: 'mapPin' as const },
];

export const PARTNERS_LIST: PartnerOrg[] = ESTEEMED_CLIENTS.slice(0, 8).map((c) => ({
  id: c.id,
  name: c.name,
  sector: c.type,
  focus: c.scope,
  since: c.region,
}));

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2019',
    title: 'Foundation Established',
    summary:
      'Started in Kolhapur with two weekend learning centers and 18 volunteer teachers supporting 140 rural schoolchildren.',
    metric: '140 Students · 2 Centers',
  },
  {
    year: '2021',
    title: 'Expanded Programs',
    summary:
      'Launched mobile primary healthcare camps and flood-relief ration drives across 18 villages during regional monsoons.',
    metric: '18 Villages · 4,800+ Kits',
  },
  {
    year: '2023',
    title: 'Reached 25K+ Lives',
    summary:
      'Scaled waste segregation drives, women self-help collectives, and school Eco-Clubs with municipal and CSR partners.',
    metric: '25,000+ Lives Impacted',
  },
  {
    year: '2025',
    title: 'Growing Together',
    summary:
      'Surpassed 50,000+ lives touched, 200+ completed initiatives, and 100+ active institutional & community partners.',
    metric: '50K+ Lives · 100+ Partners',
  },
];

export const ALL_PROJECTS: ProjectItem[] = [
  {
    id: 'workshops',
    titleLine1: 'Awareness Workshops',
    titleLine2: 'for Rural Communities',
    title: 'Awareness Workshops',
    category: 'Education',
    location: 'Satara & Kolhapur Districts',
    image: '/images/project-workshops.jpg',
    icon: 'book',
    summary:
      'Interactive village workshops equipping adolescents and parents with knowledge on girls’ education, digital safety, and scholarship pathways.',
    impactMetric: '4,600+ Youth & Parents Reached',
    status: 'Active',
    objectives: [
      'Reduce secondary school dropout rates among rural girls',
      'Connect families directly to state scholarship portals',
      'Train 120 youth peer-educators across 25 villages',
    ],
  },
  {
    id: 'health-camps',
    titleLine1: 'Community Health',
    titleLine2: 'Camps',
    title: 'Health Camps',
    category: 'Healthcare',
    location: 'Kolhapur & Sangli Clusters',
    image: '/images/project-health.jpg',
    icon: 'health',
    summary:
      'Weekend primary healthcare clinics offering free general consultations, vision tests, anemia screening, and essential medicines.',
    impactMetric: '9,200+ Free Consultations',
    status: 'Active',
    objectives: [
      'Conduct quarterly multi-specialty camps in underserved hamlets',
      'Provide free prescription eyeglasses to schoolchildren',
      'Refer critical cases to partner district hospitals with follow-up',
    ],
  },
  {
    id: 'tree-plantation',
    titleLine1: 'Tree Plantation',
    titleLine2: 'Drive',
    title: 'Tree Plantation Drive',
    category: 'Environment',
    location: 'Pune & Kolhapur Schools',
    image: '/images/impact-planting.jpg',
    icon: 'leaf',
    summary:
      'Student-led native tree planting with drip-irrigation guards and 3-year survival tracking around village schools.',
    impactMetric: '500+ Native Saplings Thriving',
    status: 'Ongoing',
    objectives: [
      'Plant drought-resilient native species around rural schoolyards',
      'Assign student Eco-Captains for weekly sapling watering',
      'Restore shade canopies across 14 community parks',
    ],
  },
  {
    id: 'education-support',
    titleLine1: 'Education',
    titleLine2: 'Support',
    title: 'Education Support',
    category: 'Education',
    location: '28 Rural Learning Centers',
    image: '/images/program-education.jpg',
    icon: 'graduation',
    summary:
      'Annual backpacks, textbooks, solar study lamps, and after-school math & reading mentorship for first-generation scholars.',
    impactMetric: '18,400+ Books & Kits Distributed',
    status: 'Active',
    objectives: [
      'Provide full-year learning stationery & uniforms before June term',
      'Host weekly reading rooms and science lab demonstrations',
      'Track attendance and bridge-grade transitions with teachers',
    ],
  },
  {
    id: 'waste-drive',
    titleLine1: 'Waste Segregation',
    titleLine2: 'Drive',
    title: 'Cleanliness Drive',
    category: 'Environment',
    location: 'Kolhapur & Pune Wards',
    image: '/images/project-waste.jpg',
    icon: 'recycle',
    summary:
      'Neighborhood-led zero-waste campaign distributing color-coded sorting bins and turning organic kitchen waste into community compost.',
    impactMetric: '18 Tons Waste Diverted Monthly',
    status: 'Ongoing',
    objectives: [
      'Establish household wet-and-dry waste segregation in 12 wards',
      'Set up 6 decentralized community compost pits',
      'Engage local school students as Green Ambassadors',
    ],
  },
  {
    id: 'community-welfare',
    titleLine1: 'Community',
    titleLine2: 'Welfare',
    title: 'Community Welfare',
    category: 'Community',
    location: '50+ Partner Villages',
    image: '/images/program-community.jpg',
    icon: 'users',
    summary:
      'Grassroots civic entitlement desks and women SHG collectives building resilient, self-reliant rural neighborhoods.',
    impactMetric: '6,800+ Families Supported',
    status: 'Active',
    objectives: [
      'Facilitate voter ID, health card, and pension enrollment drives',
      'Support women collectives with cooperative micro-savings',
      'Host monthly village development review circles',
    ],
  },
];

export const PROJECTS = ALL_PROJECTS.filter((p) =>
  ['workshops', 'waste-drive', 'health-camps'].includes(p.id),
);

export const COMMUNITY_STORIES: CommunityStory[] = [
  {
    id: 'sheetal',
    quote:
      "Divyaswapn Foundation's support helped my daughter continue her education. We are truly grateful.",
    name: 'Sheetal Patil',
    role: 'Beneficiary',
    location: 'Kolhapur District',
    category: 'Education',
    image: '/images/story-mother-daughter.jpg',
  },
  {
    id: 'rohit',
    quote:
      'The support from Divyaswapn Foundation helped my family in education and gave me access to evening computer classes.',
    name: 'Rohit Sharma',
    role: 'Student',
    location: 'Satara Cluster',
    category: 'Education',
    image: '/images/program-education.jpg',
  },
  {
    id: 'sunita',
    quote:
      'The weekend health camp made a huge difference in our village. Early screening and free glasses helped both elders and students.',
    name: 'Sunita Deshmukh',
    role: 'Community Member',
    location: 'Sangli Cluster',
    category: 'Healthcare',
    image: '/images/program-health.jpg',
  },
  {
    id: 'anita',
    quote:
      'Our village children now care for 150 saplings around the schoolyard—teaching them pride in a cleaner future.',
    name: 'Anita Kulkarni',
    role: 'School Principal & Partner',
    location: 'Pune Rural',
    category: 'Environment',
    image: '/images/impact-planting.jpg',
  },
];

export const CONTACT_INFO = {
  phone: '+91 98765 43210',
  email: 'info@divyaswapn.org',
  address: 'Sangli & Kolhapur Region, Maharashtra',
  hours: 'Mon – Sat · 9:30 AM – 6:00 PM IST',
};


export interface GalleryItem {
  id: string;
  title: string;
  category: ProgramCategory;
  district: string;
  year: string;
  metric: string;
  summary: string;
  pattern: 'contours' | 'grid' | 'botanical' | 'orbit';
  gradientStyle: string;
  accentTone: 'dark' | 'light';
  tags: string[];
}

export interface FoundationEvent {
  id: string;
  title: string;
  type: 'Field Drive' | 'Health Camp' | 'Workshop' | 'Summit';
  category: ProgramCategory;
  status: 'Registration Open' | 'Upcoming' | 'Completed';
  dateLabel: string;
  monthTag: string;
  dayNum: string;
  time: string;
  district: string;
  venue: string;
  seatsTotal: number;
  seatsFilled: number;
  summary: string;
  agenda: string[];
  gradientStyle: string;
  relatedProjectId?: string;
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  issuer: string;
  category: 'Government' | 'CSR & Civic' | 'Environment' | 'Accreditation';
  location: string;
  citationNo: string;
  summary: string;
  highlights: string[];
  gradientStyle: string;
}

export interface MaharashtraWorkSite {
  id: string;
  district: string;
  region: 'Western Maharashtra' | 'Konkan' | 'North Maharashtra' | 'Marathwada' | 'Vidarbha';
  coordinates: [number, number];
  category: ProgramCategory;
  focusArea: string;
  beneficiaries: string;
  projectsCount: number;
  villagesCount: number;
  since: string;
  status: 'Primary Hub' | 'Active Cluster' | 'Field Extension';
  highlight: string;
  activeProjects: { id?: string; title: string; metric: string }[];
  gradientStyle: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-stem-kolhapur',
    title: 'Evening Digital & STEM Learning Labs',
    category: 'Education',
    district: 'Kolhapur District',
    year: '2025',
    metric: '18,400+ Students Mentored',
    summary:
      'Solar-backed after-school classrooms equipping first-generation rural learners with bilingual science kits and foundational coding labs.',
    pattern: 'grid',
    gradientStyle: 'linear-gradient(135deg, #0d2316 0%, #1c4a26 52%, #487933 100%)',
    accentTone: 'dark',
    tags: ['STEM Kits', 'Solar Labs', 'Girl Scholars'],
  },
  {
    id: 'gal-vision-sangli',
    title: 'Mobile Vision & Maternal Nutrition Camps',
    category: 'Healthcare',
    district: 'Sangli Cluster',
    year: '2025',
    metric: '9,200+ Consultations Completed',
    summary:
      'Weekend primary diagnostic vans bringing pediatric checkups, prescription spectacles, and iron supplementation to remote gram panchayats.',
    pattern: 'contours',
    gradientStyle: 'linear-gradient(135deg, #1b3424 0%, #375d32 55%, #7cab56 100%)',
    accentTone: 'dark',
    tags: ['Preventive Care', 'Free Eyewear', 'Nutrition'],
  },
  {
    id: 'gal-canopy-satara',
    title: 'Sahyadri Native School Canopy Drives',
    category: 'Environment',
    district: 'Satara District',
    year: '2024',
    metric: '500+ Native Saplings Thriving',
    summary:
      'Student Eco-Captains nurturing drought-resilient neem, jamun, and banyan mini-groves with drip-irrigation protection guards.',
    pattern: 'botanical',
    gradientStyle: 'linear-gradient(135deg, #274823 0%, #58832b 58%, #b2dc52 100%)',
    accentTone: 'dark',
    tags: ['Eco-Clubs', 'Miyawaki', 'Reforestation'],
  },
  {
    id: 'gal-zerowaste-pune',
    title: 'Zero-Waste Municipal Compost Collectives',
    category: 'Environment',
    district: 'Pune Wards',
    year: '2025',
    metric: '18 Tons Diverted Monthly',
    summary:
      'Decentralized ward-level wet and dry segregation stations turning school and household organics into fertile community compost.',
    pattern: 'grid',
    gradientStyle: 'linear-gradient(135deg, #f3efe3 0%, #dde8cc 55%, #b5cf94 100%)',
    accentTone: 'light',
    tags: ['Segregation', 'Compost Pits', 'Zero Waste'],
  },
  {
    id: 'gal-shg-sambhajinagar',
    title: 'Women SHG Micro-Enterprise Studios',
    category: 'Community',
    district: 'Chhatrapati Sambhajinagar',
    year: '2024',
    metric: '3,400+ Women Entrepreneurs',
    summary:
      'Certified cooperative tailoring, spice processing, and UPI bookkeeping cohorts empowering rural self-help collectives.',
    pattern: 'orbit',
    gradientStyle: 'linear-gradient(135deg, #2b261d 0%, #5e5035 52%, #a67c37 100%)',
    accentTone: 'dark',
    tags: ['SHG Finance', 'Livelihoods', 'Vocational'],
  },
  {
    id: 'gal-flood-ratnagiri',
    title: 'Konkan Monsoon Relief & Safe Water Cells',
    category: 'Healthcare',
    district: 'Ratnagiri Belt',
    year: '2024',
    metric: '7,200+ Emergency Relief Kits',
    summary:
      '48-hour rapid volunteer response teams supplying filtration tablets, dry rations, and school textbook replacements after coastal floods.',
    pattern: 'contours',
    gradientStyle: 'linear-gradient(135deg, #16262a 0%, #2a4844 55%, #5c8374 100%)',
    accentTone: 'dark',
    tags: ['Flood Response', 'Clean Water', '24h Dispatch'],
  },
  {
    id: 'gal-scholar-solapur',
    title: 'Solar Study Lamp & Rural Library Network',
    category: 'Education',
    district: 'Solapur District',
    year: '2025',
    metric: '28 Evening Reading Rooms',
    summary:
      'Distributed rechargeable study lamps and curated Marathi-English exam libraries for adolescent girls in drought-prone talukas.',
    pattern: 'orbit',
    gradientStyle: 'linear-gradient(135deg, #faf9f5 0%, #eee6d2 55%, #d6cba8 100%)',
    accentTone: 'light',
    tags: ['Reading Rooms', 'Scholarships', 'Solar Lamps'],
  },
  {
    id: 'gal-bookbank-nashik',
    title: 'Tribal Hamlet Book Bank & Bridge Term',
    category: 'Education',
    district: 'Nashik Cluster',
    year: '2025',
    metric: '4,600+ Youth & Parents Reached',
    summary:
      'Pre-monsoon backpack distribution paired with bilingual bridge coaching to eliminate secondary-school dropouts.',
    pattern: 'botanical',
    gradientStyle: 'linear-gradient(135deg, #132a19 0%, #2b5932 52%, #729c45 100%)',
    accentTone: 'dark',
    tags: ['Zero Dropout', 'Book Bank', 'Mentorship'],
  },
  {
    id: 'gal-civic-nagpur',
    title: 'Vidarbha Clean Campus & Entitlement Clinics',
    category: 'Community',
    district: 'Nagpur Cluster',
    year: '2025',
    metric: '50+ Gram Panchayats Linked',
    summary:
      'Grassroots citizen helpdesks enabling pension, health card, and state scholarship onboarding alongside school greening.',
    pattern: 'contours',
    gradientStyle: 'linear-gradient(135deg, #212922 0%, #3d4f3f 55%, #71876e 100%)',
    accentTone: 'dark',
    tags: ['Civic Desk', 'Eco-Campuses', 'Entitlements'],
  },
];

export const EVENTS_LIST: FoundationEvent[] = [
  {
    id: 'evt-kolhapur-stem',
    title: 'Girls STEM Kit & Scholarship Distribution Drive',
    type: 'Field Drive',
    category: 'Education',
    status: 'Registration Open',
    dateLabel: '14 Dec 2026',
    monthTag: 'DEC',
    dayNum: '14',
    time: '9:30 AM – 2:30 PM IST',
    district: 'Kolhapur',
    venue: 'Karveer Zilla Parishad High School Grounds, Kolhapur',
    seatsTotal: 120,
    seatsFilled: 88,
    summary:
      'Distributing annual science kits, solar study lamps, and scholarship mentorship guides to 450 secondary schoolgirls across 12 villages.',
    agenda: [
      '09:30 AM — Volunteer briefing & kit inventory check',
      '10:30 AM — Student workshop on scholarship portals',
      '12:30 PM — Distribution ceremony & parent interaction',
    ],
    gradientStyle: 'linear-gradient(135deg, #0d2316 0%, #244f2d 100%)',
    relatedProjectId: 'workshops',
  },
  {
    id: 'evt-sangli-health',
    title: 'Preventive Vision, Dental & Anemia Health Camp',
    type: 'Health Camp',
    category: 'Healthcare',
    status: 'Registration Open',
    dateLabel: '21 Dec 2026',
    monthTag: 'DEC',
    dayNum: '21',
    time: '8:30 AM – 3:30 PM IST',
    district: 'Sangli',
    venue: 'Miraj Community Primary Health Sub-Center, Sangli',
    seatsTotal: 80,
    seatsFilled: 64,
    summary:
      'Multi-doctor preventive checkup camp offering prescription eyeglasses fitting, hemoglobin screening, and essential medicines free of cost.',
    agenda: [
      '08:30 AM — Setup of mobile triage & vision testing booths',
      '10:00 AM — Open public screenings & nutrition counseling',
      '02:00 PM — Eyeglass frame measurement & follow-up referrals',
    ],
    gradientStyle: 'linear-gradient(135deg, #1b3626 0%, #3e6939 100%)',
    relatedProjectId: 'health-camps',
  },
  {
    id: 'evt-pune-zerowaste',
    title: 'Ward-Level Zero-Waste & Composting Workshop',
    type: 'Workshop',
    category: 'Environment',
    status: 'Upcoming',
    dateLabel: '09 Jan 2027',
    monthTag: 'JAN',
    dayNum: '09',
    time: '10:00 AM – 1:00 PM IST',
    district: 'Pune',
    venue: 'Kothrud Civic Eco-Hall, Pune',
    seatsTotal: 90,
    seatsFilled: 47,
    summary:
      'Hands-on training for resident welfare volunteers and school Eco-Captains on aerobic composting and dry-waste micro-sorting.',
    agenda: [
      '10:00 AM — Demonstration of 3-bin wet/dry segregation workflow',
      '11:15 AM — Setting up decentralized backyard compost units',
      '12:15 PM — Action pledge & ward audit toolkit handout',
    ],
    gradientStyle: 'linear-gradient(135deg, #274823 0%, #5e8932 100%)',
    relatedProjectId: 'waste-drive',
  },
  {
    id: 'evt-satara-canopy',
    title: 'Sahyadri Winter Sapling Maintenance & Drip Audit',
    type: 'Field Drive',
    category: 'Environment',
    status: 'Upcoming',
    dateLabel: '24 Jan 2027',
    monthTag: 'JAN',
    dayNum: '24',
    time: '7:30 AM – 11:30 AM IST',
    district: 'Satara',
    venue: 'Wai Gramin Vidyalaya Watershed Belt, Satara',
    seatsTotal: 65,
    seatsFilled: 39,
    summary:
      'Early-morning soil mulching, organic manure application, and bamboo tree-guard maintenance across 500+ young native saplings.',
    agenda: [
      '07:30 AM — Trail briefing & drip-line pressure inspection',
      '08:15 AM — Mulching & organic fertilizer teams in 4 blocks',
      '10:45 AM — Geo-tagging survival count across all plots',
    ],
    gradientStyle: 'linear-gradient(135deg, #193121 0%, #487933 100%)',
    relatedProjectId: 'tree-plantation',
  },
  {
    id: 'evt-marathwada-shg',
    title: 'Women Self-Help Cooperative Accounting Summit',
    type: 'Summit',
    category: 'Community',
    status: 'Upcoming',
    dateLabel: '12 Feb 2027',
    monthTag: 'FEB',
    dayNum: '12',
    time: '11:00 AM – 4:00 PM IST',
    district: 'Chhatrapati Sambhajinagar',
    venue: 'Paithan Rural Enterprise Auditorium, Chhatrapati Sambhajinagar',
    seatsTotal: 150,
    seatsFilled: 92,
    summary:
      'Regional gathering connecting 36 women collectives with zero-collateral cooperative credit officers, UPI bookkeeping, and direct buyers.',
    agenda: [
      '11:00 AM — Keynote by women SHG cluster presidents',
      '01:00 PM — Practical digital invoicing & bank linkage clinics',
      '03:00 PM — Cooperative product exhibition & buyer circle',
    ],
    gradientStyle: 'linear-gradient(135deg, #2b261d 0%, #7d6237 100%)',
    relatedProjectId: 'community-welfare',
  },
  {
    id: 'evt-archive-conclave',
    title: 'Annual Maharashtra Grassroots Impact Conclave',
    type: 'Summit',
    category: 'Community',
    status: 'Completed',
    dateLabel: '18 Oct 2026',
    monthTag: 'OCT',
    dayNum: '18',
    time: 'Closed · Report Archived',
    district: 'Pune & Kolhapur',
    venue: 'Hybrid District Impact Forum',
    seatsTotal: 220,
    seatsFilled: 220,
    summary:
      'Reviewed FY 2025–26 audit metrics across 50+ Maharashtra communities with 100+ CSR, school, and municipal partners.',
    agenda: [
      'Published annual audited 50,000+ beneficiary impact ledger',
      'Renewed district education MOUs for 28 rural learning centers',
    ],
    gradientStyle: 'linear-gradient(135deg, #1e2d24 0%, #3d5244 100%)',
    relatedProjectId: 'education-support',
  },
];

export const AWARDS_LIST: AwardItem[] = [
  {
    id: 'aw-state-impact',
    year: '2025',
    title: 'Maharashtra Social Impact Excellence Citation',
    issuer: 'Directorate of Grassroots Welfare & CSR Collaboration',
    category: 'Government',
    location: 'Mumbai, Maharashtra',
    citationNo: 'MH-SOC-2025/418',
    summary:
      'Recognized for measurable reduction in secondary-school dropout rates among rural girls across Kolhapur and Satara clusters.',
    highlights: [
      'Audited retention rate of 96.4% across 28 learning centers',
      'Documented direct family scholarship enrollment for 4,600+ scholars',
    ],
    gradientStyle: 'linear-gradient(135deg, #0d2316 0%, #1d4428 60%, #487933 100%)',
  },
  {
    id: 'aw-niti-darpan',
    year: '2024',
    title: 'NITI Aayog NGO Darpan Verified Organization',
    issuer: 'NITI Aayog · Government of India',
    category: 'Accreditation',
    location: 'New Delhi / National Registry',
    citationNo: 'MH/2020/0261849',
    summary:
      'Official national civil-society transparency verification confirming annual statutory filings, board governance, and audited utilization.',
    highlights: [
      'Annual audited financial statements verified for public grants',
      'Active compliance standing across state & central portals',
    ],
    gradientStyle: 'linear-gradient(135deg, #1b2820 0%, #324a38 60%, #5c7557 100%)',
  },
  {
    id: 'aw-harit-ward',
    year: '2024',
    title: 'Harit Maharashtra Clean Ward Distinction',
    issuer: 'Western Maharashtra Municipal Sanitation Council',
    category: 'Environment',
    location: 'Kolhapur & Pune Wards',
    citationNo: 'HM-ENV-2024/112',
    summary:
      'Honored for sustaining 18 tons/month household wet-and-dry waste diversion and achieving 92% native sapling survival over 3 years.',
    highlights: [
      'Established 6 decentralized community aerobic compost hubs',
      'Mobilized 15 school Eco-Clubs as year-round neighborhood stewards',
    ],
    gradientStyle: 'linear-gradient(135deg, #1f3c20 0%, #4d782d 60%, #8eb84b 100%)',
  },
  {
    id: 'aw-tax-exempt',
    year: '2023',
    title: 'Section 80G & 12A Statutory Exemption Status',
    issuer: 'Income Tax Department · Ministry of Finance',
    category: 'Accreditation',
    location: 'Pune Commissionerate',
    citationNo: 'AADTD4821F-80G',
    summary:
      'Permanent-track charitable trust tax exemption enabling 50% tax deduction benefits for individual and corporate donors.',
    highlights: [
      'Instant automated 80G receipt issuance on every online contribution',
      'Approved CSR Form-1 eligible implementation agency',
    ],
    gradientStyle: 'linear-gradient(135deg, #f3efe3 0%, #e1e8d3 60%, #c9d7b0 100%)',
  },
  {
    id: 'aw-health-partner',
    year: '2024',
    title: 'Rural Preventive Healthcare Leadership Commendation',
    issuer: 'Kolhapur–Sangli District Physicians Forum',
    category: 'CSR & Civic',
    location: 'Sangli & Kolhapur',
    citationNo: 'KS-MED-2024/089',
    summary:
      'Awarded for organizing 65+ multi-specialty weekend diagnostic clinics delivering free eyewear and anemia screening to 14,200+ citizens.',
    highlights: [
      'Zero-cost follow-up referrals to district civil hospitals',
      'School eye-screening coverage across 42 Gram Panchayats',
    ],
    gradientStyle: 'linear-gradient(135deg, #213029 0%, #375a45 60%, #638a6b 100%)',
  },
  {
    id: 'aw-csr-governance',
    year: '2025',
    title: 'CSR Transparency & Field Audit Benchmark',
    issuer: 'Maharashtra Civic Partnerships Alliance',
    category: 'CSR & Civic',
    location: 'Pune, Maharashtra',
    citationNo: 'MCPA-2025/034',
    summary:
      'Recognized among 100+ NGO and institutional partners for quarterly GPS-verified field reporting and zero administrative bloat.',
    highlights: [
      '100% project locations tracked across 9 Maharashtra districts',
      'Quarterly third-party impact verification shared with CSR boards',
    ],
    gradientStyle: 'linear-gradient(135deg, #27231b 0%, #574a32 60%, #997e48 100%)',
  },
];

/** Simplified accurate Maharashtra state geographic boundary coordinates [lat, lng] */
export const MAHARASHTRA_BOUNDARY_COORDS: [number, number][] = [
  [20.17, 72.73],
  [20.85, 73.65],
  [21.65, 74.12],
  [21.74, 74.88],
  [21.38, 75.95],
  [21.58, 77.22],
  [21.52, 78.92],
  [21.42, 80.32],
  [20.72, 80.58],
  [19.55, 80.52],
  [18.85, 80.12],
  [19.35, 79.15],
  [19.52, 78.18],
  [18.65, 77.78],
  [17.85, 77.28],
  [17.42, 76.22],
  [16.82, 74.85],
  [16.32, 74.38],
  [15.72, 73.72],
  [16.95, 73.24],
  [18.18, 72.95],
  [19.12, 72.78],
  [20.17, 72.73],
];

export const MAHARASHTRA_SITES: MaharashtraWorkSite[] = [
  {
    id: 'site-sangli',
    district: 'Sangli-Miraj-Kupwad',
    region: 'Western Maharashtra',
    coordinates: [16.8524, 74.5815],
    category: 'Healthcare',
    focusArea: 'SMKCMC & Sangli Zilha Parishad · Swachh Bharat IEC & SLWM',
    beneficiaries: '18,400+ Citizens',
    projectsCount: 54,
    villagesCount: 28,
    since: '2020',
    status: 'Primary Hub',
    highlight:
      'Dual urban and rural mandate serving Sangli Miraj Kupwad City Municipal Corporation and Sangli Zilha Parishad across solid & liquid waste management, SHG melawas, and rural sanitation IEC.',
    activeProjects: [
      { id: 'waste-drive', title: 'Swachh Survekshan ULB IEC & SLWM Drives', metric: 'SMKCMC & Sangli ZP' },
      { id: 'health-camps', title: 'Sustainable Sanitation & Hygiene Workshops', metric: '28 Wards & Gram Panchayats' },
      { id: 'community-welfare', title: 'SHG Melawa & Citizen Engagement Desks', metric: '18,400+ Reached' },
    ],
    gradientStyle: 'linear-gradient(135deg, #0d2316 0%, #244f2d 100%)',
  },
  {
    id: 'site-nanded',
    district: 'Nanded Waghala',
    region: 'Marathwada',
    coordinates: [19.1663, 77.31],
    category: 'Environment',
    focusArea: 'Nanded Waghala City Municipal Corporation · IEC & Majhi Vasundhara',
    beneficiaries: '11,200+ Citizens',
    projectsCount: 36,
    villagesCount: 19,
    since: '2022',
    status: 'Primary Hub',
    highlight:
      'Large-scale municipal campaigns with Nanded Waghala City Municipal Corporation covering door-to-door surveys, nukkad nataks, wall murals, and Majhi Vasundhara Abhiyan MIS reporting.',
    activeProjects: [
      { id: 'waste-drive', title: 'NWCMC Door-to-Door Survey & BCC Outreach', metric: '19 Municipal Zones' },
      { id: 'tree-plantation', title: 'Majhi Vasundhara Green City Activities', metric: 'IEC, MIS & Documentation' },
    ],
    gradientStyle: 'linear-gradient(135deg, #1b3822 0%, #487933 100%)',
  },
  {
    id: 'site-kagal',
    district: 'Kagal',
    region: 'Western Maharashtra',
    coordinates: [16.5784, 74.3161],
    category: 'Healthcare',
    focusArea: 'Kagal Municipal Council · Sustainable Sanitation & SS Documentation',
    beneficiaries: '6,800+ Citizens',
    projectsCount: 24,
    villagesCount: 14,
    since: '2020',
    status: 'Active Cluster',
    highlight:
      'Comprehensive consultancy for sustainable sanitation, Swachh Survekshan documentation, street plays, and home visits supporting Kagal Municipal Council.',
    activeProjects: [
      { id: 'waste-drive', title: 'Kagal Swachh Survekshan Documentation & Audits', metric: '14 Municipal Wards' },
      { id: 'workshops', title: 'Laghunatika, Jingles & Corner BCC Programs', metric: '6,800+ Residents' },
    ],
    gradientStyle: 'linear-gradient(135deg, #163024 0%, #376143 100%)',
  },
  {
    id: 'site-vadgaon',
    district: 'Vadgaon',
    region: 'Western Maharashtra',
    coordinates: [16.8325, 74.3168],
    category: 'Community',
    focusArea: 'Vadgaon Municipal Council · SHG Melawa & Capacity Building',
    beneficiaries: '5,400+ Citizens',
    projectsCount: 19,
    villagesCount: 12,
    since: '2021',
    status: 'Active Cluster',
    highlight:
      'Working with Vadgaon Municipal Council on capacity-building workshops, SHG melawas, rallies, and household wet-dry segregation habits.',
    activeProjects: [
      { id: 'community-welfare', title: 'Vadgaon SHG Melawa & Citizen Rallies', metric: '12 Municipal Wards' },
      { id: 'workshops', title: 'Municipal Staff & Worker Capacity Training', metric: '19 Campaigns' },
    ],
    gradientStyle: 'linear-gradient(135deg, #214021 0%, #5e8932 100%)',
  },
  {
    id: 'site-vita',
    district: 'Vita',
    region: 'Western Maharashtra',
    coordinates: [17.272, 74.5373],
    category: 'Education',
    focusArea: 'Vita Municipal Council · Training Workshops & Clean City IEC',
    beneficiaries: '7,200+ Citizens',
    projectsCount: 27,
    villagesCount: 16,
    since: '2020',
    status: 'Active Cluster',
    highlight:
      'Delivering Swachh Survekshan documentation, school hygiene workshops, Awareness Raths, and theme promotion drives across Vita Municipal Council wards.',
    activeProjects: [
      { id: 'education-support', title: 'Vita School & Citizen Skilling Workshops', metric: '16 Civic Wards' },
      { id: 'waste-drive', title: 'Solid & Liquid Waste Segregation IEC', metric: '7,200+ Reached' },
    ],
    gradientStyle: 'linear-gradient(135deg, #16262a 0%, #31524d 100%)',
  },
  {
    id: 'site-mangalwedha',
    district: 'Mangalwedha',
    region: 'Western Maharashtra',
    coordinates: [17.5082, 75.4488],
    category: 'Environment',
    focusArea: 'Mangalwedha Municipal Council · Wall Murals & Green City Drives',
    beneficiaries: '4,900+ Citizens',
    projectsCount: 18,
    villagesCount: 11,
    since: '2022',
    status: 'Active Cluster',
    highlight:
      'Conducting public awareness activities, Green City tree campaigns, flyers & banners, and Swachh Bharat behaviour-change drives for Mangalwedha Municipal Council.',
    activeProjects: [
      { id: 'tree-plantation', title: 'Green City Activities & Murals Campaign', metric: '11 Wards Covered' },
      { id: 'workshops', title: 'Community Promotional Camps & Door Surveys', metric: '4,900+ Citizens' },
    ],
    gradientStyle: 'linear-gradient(135deg, #272219 0%, #5b4d33 100%)',
  },
  {
    id: 'site-osmanabad',
    district: 'Osmanabad',
    region: 'Marathwada',
    coordinates: [18.1853, 76.0419],
    category: 'Environment',
    focusArea: 'Osmanabad Municipal Council · Majhi Vasundhara MIS & Digital IEC',
    beneficiaries: '6,500+ Citizens',
    projectsCount: 22,
    villagesCount: 15,
    since: '2022',
    status: 'Active Cluster',
    highlight:
      'Executing Majhi Vasundhara Abhiyan IEC, MIS & documentation alongside social media e-promotion and nukkad nataks for Osmanabad Municipal Council.',
    activeProjects: [
      { id: 'tree-plantation', title: 'Majhi Vasundhara MIS & Field Documentation', metric: '15 Wards Active' },
      { id: 'waste-drive', title: 'Digital Marketing & Theme E-Promotion', metric: '6,500+ Reached' },
    ],
    gradientStyle: 'linear-gradient(135deg, #28231a 0%, #6d5833 100%)',
  },
  {
    id: 'site-buldhana',
    district: 'Buldhana',
    region: 'Vidarbha',
    coordinates: [20.5292, 76.1842],
    category: 'Community',
    focusArea: 'Buldhana Municipal Council · Awareness Rath & ULB Citizen Drives',
    beneficiaries: '5,800+ Citizens',
    projectsCount: 21,
    villagesCount: 14,
    since: '2023',
    status: 'Active Cluster',
    highlight:
      'Running mobile Awareness Raths, audio jingles, Swachh Survekshan reporting, and public rallies in collaboration with Buldhana Municipal Council.',
    activeProjects: [
      { id: 'community-welfare', title: 'Awareness Rath, Rallies & Civic Jingles', metric: '14 Municipal Wards' },
      { id: 'waste-drive', title: 'Swachh Survekshan Reporting & Consultancy', metric: '5,800+ Reached' },
    ],
    gradientStyle: 'linear-gradient(135deg, #1b241d 0%, #445946 100%)',
  },
  {
    id: 'site-nandurbar',
    district: 'Nandurbar',
    region: 'North Maharashtra',
    coordinates: [21.3702, 74.2409],
    category: 'Education',
    focusArea: 'Nandurbar Municipal Council · Capacity Building & Atmanirbhar IEC',
    beneficiaries: '4,400+ Citizens',
    projectsCount: 17,
    villagesCount: 12,
    since: '2023',
    status: 'Field Extension',
    highlight:
      'Organizing youth skilling workshops, home-visit hygiene education, and corner BCC meetings for sustainable sanitation across Nandurbar Municipal Council.',
    activeProjects: [
      { id: 'education-support', title: 'Capacity Building Workshops & Youth Skilling', metric: '12 Wards Covered' },
      { id: 'workshops', title: 'Home Visits & Street Play IEC Drives', metric: '4,400+ Reached' },
    ],
    gradientStyle: 'linear-gradient(135deg, #132a19 0%, #37643b 100%)',
  },
];
