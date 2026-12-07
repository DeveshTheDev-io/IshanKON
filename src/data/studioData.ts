export type ProjectCategory = 'all' | 'villas' | 'residences' | 'commercial';

export interface ArchitecturalProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  location: string;
  areaSqFt: number;
  year: string;
  durationWeeks: number;
  summary: string;
  challenge: string;
  outcome: string;
  materials: string[];
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    ambient: string;
  };
  sceneStyle: 'cantilever_villa' | 'double_height_salon' | 'brass_penthouse' | 'executive_atrium' | 'courtyard_pavilion' | 'atelier_lounge';
  beforeNotes: string;
  afterNotes: string;
  metrics: { label: string; value: string }[];
}

export interface ProcessPhase {
  step: string;
  title: string;
  duration: string;
  deliverable: string;
  description: string;
  highlights: string[];
}

export interface MaterialBoardItem {
  id: string;
  name: string;
  origin: string;
  finish: string;
  swatchHex: string;
  secondaryHex: string;
  application: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  projectType: string;
  beforeChangeOutcome: string;
}

export const STUDIO_CONTACT = {
  brandName: 'IshanKon Interiors',
  tagline: 'Designing Spaces · Defining Experiences.',
  principal: 'Ishan Acharya',
  principalRole: 'Principal Interior Architect & Spatial Director',
  phones: ['8959159207', '8109131770'],
  formattedPhones: ['+91 89591 59207', '+91 81091 31770'],
  email: 'studio@ishankoninteriors.in',
  studios: ['Indore', 'Bhopal', 'Mumbai', 'Pan-India Turnkey'],
};

export const STUDIO_METRICS = [
  { value: '140+', label: 'Bespoke Spaces Delivered' },
  { value: '420,000+', label: 'Sq. Ft. Spatial Architecture' },
  { value: '100%', label: 'Turnkey Cost & Date Precision' },
  { value: '12+ Yrs', label: 'Principal Design Craft' },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01',
    title: 'Site Intelligence & Spatial Brief',
    duration: 'Weeks 1–2',
    durationLabel: 'Weeks 1–2',
    deliverable: 'Measured BIM Base & Sun-Path Study',
    description:
      'Every commission begins with laser-measured site mapping, natural daylight orientation, structural load checks, and an intimate lifestyle or brand workflow audit led personally by Ishan Acharya.',
    highlights: [
      'Laser-accurate floorplan & MEP audit',
      'Solar orientation & cross-ventilation study',
      'Target investment & milestone schedule lock',
    ],
  },
  {
    step: '02',
    title: '3D Spatial Architecture & Material Curation',
    duration: 'Weeks 3–6',
    durationLabel: 'Weeks 3–6',
    deliverable: 'Interactive 3D Twin & Physical Sample Box',
    description:
      'Walk through every room in real-time 3D before a single wall moves. We pair photoreal lighting simulations with hand-curated Italian travertine, Burma teak, and brushed brass sample trays.',
    highlights: [
      'Full 3D architectural model with lighting moods',
      'Physical stone, timber & brass finish box',
      'Custom joinery & ceiling detail drawings',
    ],
  },
  {
    step: '03',
    title: 'Precision Fabrication & Site Execution',
    duration: 'Weeks 7–16',
    durationLabel: 'Weeks 7–16',
    deliverable: 'Factory-Finish Millwork & Weekly Site Logs',
    description:
      'Our dedicated craftsmen, metalworkers, and acoustic engineers execute factory-finished cabinetry, concealed linear lighting, and seamless stonework under weekly principal supervision.',
    highlights: [
      'CNC-milled joinery with zero on-site dust error',
      '2700K architectural soffit & heritage brass fixtures',
      'Transparent BOQ tracking with zero hidden markups',
    ],
  },
  {
    step: '04',
    title: 'Art Curation & Turnkey Handover',
    duration: 'Final 2 Weeks',
    durationLabel: 'Final 2 Weeks',
    deliverable: 'Ready-to-Live Styling & 5-Year Craft Warranty',
    description:
      'We commission custom rugs, botanical planters, bespoke furniture, and warm ambient scene presets—handing over keys to a serene, lived-in architectural sanctuary.',
    highlights: [
      'Bespoke soft furnishings & sculptural art placement',
      'Lutron / smart lighting scene calibration',
      'As-built maintenance dossier & structural warranty',
    ],
  },
] as Array<ProcessPhase & { durationLabel?: string }>;

export const PORTFOLIO_PROJECTS: ArchitecturalProject[] = [
  {
    id: 'aurum-cantilever-villa',
    title: 'The Aurum Cantilever Villa',
    category: 'villas',
    categoryLabel: 'Turnkey Villa',
    location: 'Indore · Vijay Nagar',
    areaSqFt: 5400,
    year: '2026',
    durationWeeks: 22,
    summary:
      'A two-story cantilevered glass and travertine residence featuring vertical Burma teak louvers, double-height living salon, and warm recessed soffit illumination overlooking a tranquil reflecting pool.',
    challenge:
      'Integrate expansive west-facing curtain glazing without thermal glare while preserving seamless indoor-outdoor flow for multi-generational entertaining.',
    outcome:
      'Engineered deep overhanging roof cantilevers and angled timber louver screens, cutting afternoon solar heat gain by 38% while bathing interiors in golden-hour warmth.',
    materials: ['Honed Roman Travertine', 'Burma Teak Louvers', 'Brushed Antique Brass', 'Low-Iron Acoustic Glass'],
    palette: {
      primary: '#1E1914',
      secondary: '#DFD4C2',
      accent: '#C48E35',
      ambient: '#F5E6C8',
    },
    sceneStyle: 'cantilever_villa',
    beforeNotes: 'Exposed RCC slab shell with fragmented columns and harsh afternoon western glare.',
    afterNotes: 'Cantilevered glass volumes framed by timber louvers, travertine plinths, and 2700K architectural cove glow.',
    metrics: [
      { label: 'Thermal Reduction', value: '-38%' },
      { label: 'Handover Variance', value: '0 Days' },
      { label: 'Custom Joinery', value: '64 Units' },
    ],
  },
  {
    id: 'solaris-sky-penthouse',
    title: 'Solaris Sky Penthouse',
    category: 'residences',
    categoryLabel: 'Luxury Residence',
    location: 'Mumbai · Worli Sea Face',
    areaSqFt: 3850,
    year: '2026',
    durationWeeks: 18,
    summary:
      'A high-rise coastal sanctuary pairing fluted walnut paneling with hand-beaten brass pendant lanterns and monolithic Patagonia quartzite islands.',
    challenge:
      'Transform a narrow structural grid into an expansive entertaining salon with unobstructed sea-horizon sightlines.',
    outcome:
      'Removed three non-load partitions and introduced curved limestone portals, increasing perceived salon width by 45% and anchoring the dining room under bespoke brass lanterns.',
    materials: ['Fluted American Walnut', 'Patagonia Quartzite', 'Hand-Patina Brass', 'Bouclé Linen'],
    palette: {
      primary: '#171412',
      secondary: '#E6DFD3',
      accent: '#B8842E',
      ambient: '#EED6AD',
    },
    sceneStyle: 'brass_penthouse',
    beforeNotes: 'Compartmentalized 4BHK builder layout with low gypsum soffits and narrow corridor.',
    afterNotes: 'Fluid open-plan gallery lounge with curved stone archways and suspended brass luminaire clusters.',
    metrics: [
      { label: 'Sightline Gain', value: '+45%' },
      { label: 'Acoustic Rating', value: 'STC 52' },
      { label: 'Completion', value: '18 Weeks' },
    ],
  },
  {
    id: 'kashi-courtyard-pavilion',
    title: 'Kashi Courtyard Pavilion',
    category: 'villas',
    categoryLabel: 'Turnkey Villa',
    location: 'Bhopal · Arera Colony',
    areaSqFt: 6200,
    year: '2025',
    durationWeeks: 24,
    summary:
      'Contemporary Indian minimalism anchored around a central lotus water court, hand-carved sandstone jaali screens, and warm teak colonnades.',
    challenge:
      'Balance traditional Vastu courtyard serenity with modern resort-grade glass sliders and hidden climate engineering.',
    outcome:
      'Created a passive-cooled central atrium surrounded by motorized pocket glazing and concealed linear diffusers embedded inside teak ceiling battens.',
    materials: ['Dholpur Sandstone', 'Reclaimed Teak', 'Raw Kota Honed', 'Burnished Copper'],
    palette: {
      primary: '#231C15',
      secondary: '#E5D8C5',
      accent: '#C78C32',
      ambient: '#F6E0B5',
    },
    sceneStyle: 'courtyard_pavilion',
    beforeNotes: 'Dark central stairwell blocking cross-breezes across a deep 60x100 ft plot.',
    afterNotes: 'Sunlit double-height central water court ringed by warm sandstone colonnades and brass sconces.',
    metrics: [
      { label: 'Natural Daylight', value: '92% Zones' },
      { label: 'Cooling Efficiency', value: '+31%' },
      { label: 'Artisan Crafts', value: '14 Trades' },
    ],
  },
  {
    id: 'veritas-executive-atrium',
    title: 'Veritas Capital Atrium',
    category: 'commercial',
    categoryLabel: 'Commercial Suite',
    location: 'Indore · Brilliant Titanium',
    areaSqFt: 4400,
    year: '2026',
    durationWeeks: 14,
    summary:
      'An understated wealth-management headquarters crafted in smoked oak, Nero Marquina marble, and acoustic felt baffles for confidential client hospitality.',
    challenge:
      'Deliver boardroom-grade acoustic privacy inside an open glass-curtain commercial tower within an accelerated 14-week fit-out window.',
    outcome:
      'Deployed modular CNC walnut-and-acoustic-felt wall systems fabricated off-site, handing over the executive floor 5 days ahead of schedule.',
    materials: ['Smoked European Oak', 'Nero Marquina Marble', 'Architectural Bronze', 'Acoustic Wool Felt'],
    palette: {
      primary: '#121110',
      secondary: '#D4CDC1',
      accent: '#B5812D',
      ambient: '#E5CFA8',
    },
    sceneStyle: 'executive_atrium',
    beforeNotes: 'Bare commercial warm-shell floorplate with exposed HVAC ducting and echo.',
    afterNotes: 'Quiet luxury boardroom suite with monolithic stone reception desk and warm bronze mullions.',
    metrics: [
      { label: 'Schedule Beat', value: '-5 Days' },
      { label: 'Speech Privacy', value: 'NC-28' },
      { label: 'Modular Reuse', value: '82%' },
    ],
  },
  {
    id: 'noor-double-height-salon',
    title: 'Noor Double-Height Residence',
    category: 'residences',
    categoryLabel: 'Luxury Residence',
    location: 'Udaipur · Fateh Sagar',
    areaSqFt: 4900,
    year: '2025',
    durationWeeks: 20,
    summary:
      'A serene lake-facing duplex celebrating 22-foot plaster walls, sculptural floating staircases, and warm brass filigree accents.',
    challenge:
      'Unify two stacked apartment levels into one monumental volume without losing intimate family seating scales.',
    outcome:
      'Inserted a cantilevered steel-and-oak stair ribbon and zoned warm ambient lighting layers from floor washers up to 22-foot suspended rings.',
    materials: ['Lime Marmorino Plaster', 'White Oak Veneer', 'Cast Brass Hardware', 'Jodhpur Beige Stone'],
    palette: {
      primary: '#1F1A16',
      secondary: '#EDE6DA',
      accent: '#C48D34',
      ambient: '#F7E7CA',
    },
    sceneStyle: 'double_height_salon',
    beforeNotes: 'Disconnected upper and lower duplex plates with boxy concrete stair core.',
    afterNotes: 'Sculptural double-height living gallery bathed in warm architectural cove and stair tread light.',
    metrics: [
      { label: 'Ceiling Span', value: '22 Ft' },
      { label: 'Lighting Scenes', value: '12 Presets' },
      { label: 'Client Rating', value: '5.0 / 5' },
    ],
  },
  {
    id: 'atelier-sanctuary-lounge',
    title: 'The Atelier Flagship Gallery',
    category: 'commercial',
    categoryLabel: 'Commercial Suite',
    location: 'Pune · Koregaon Park',
    areaSqFt: 3100,
    year: '2026',
    durationWeeks: 12,
    summary:
      'A bespoke jewelry & private client gallery where museum-grade vitrines meet warm travertine arches and quiet ceremonial hospitality.',
    challenge:
      'Render micro-faceted gemstone displays at 98 CRI color accuracy while keeping the surrounding lounge calm and intimate.',
    outcome:
      'Paired concealed 98-CRI micro-pinspots inside custom bronze vitrines with low-glare warm wall washes across textured lime-plaster arches.',
    materials: ['Silver Travertine', 'Oil-Rubbed Bronze', '98-CRI Optical Spots', 'Suede Vitrine Lining'],
    palette: {
      primary: '#161310',
      secondary: '#E2D9CB',
      accent: '#C8923A',
      ambient: '#F2DCBA',
    },
    sceneStyle: 'atelier_lounge',
    beforeNotes: 'Flat retail storefront with harsh cool-white ceiling panels.',
    afterNotes: 'Museum-grade vaulted travertine gallery with pin-sharp bronze display vitrines.',
    metrics: [
      { label: 'Client Dwell Time', value: '+68%' },
      { label: 'Color Accuracy', value: '98 CRI' },
      { label: 'Footprint', value: '3,100 sq.ft' },
    ],
  },
];

export const MATERIAL_PALETTE: MaterialBoardItem[] = [
  {
    id: 'travertine',
    name: 'Honed Roman Travertine',
    origin: 'Tivoli · Natural Vein-Cut',
    finish: 'Matte Pore-Filled',
    swatchHex: '#DDD2BF',
    secondaryHex: '#C5B69E',
    application: 'Feature walls, plinths, monolithic islands',
  },
  {
    id: 'teak',
    name: 'Kiln-Seasoned Burma Teak',
    origin: 'Architectural Quarter-Sawn',
    finish: 'Hand-Rubbed Oil',
    swatchHex: '#7A5130',
    secondaryHex: '#59391F',
    application: 'Facade louvers, soffits, fluted millwork',
  },
  {
    id: 'brass',
    name: 'Brushed Antique Brass',
    origin: 'Custom Patina Alloy',
    finish: 'Micro-Linear Satin',
    swatchHex: '#C48F36',
    secondaryHex: '#8E621C',
    application: 'Monogram inlays, lantern frames, hardware',
  },
  {
    id: 'obsidian',
    name: 'Anodized Architectural Bronze',
    origin: 'Powder-Free PVD',
    finish: 'Deep Satin Charcoal',
    swatchHex: '#1F1B18',
    secondaryHex: '#352E28',
    application: 'Curtain wall mullions, floating stair stringers',
  },
];

export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rajeshwari & Vikramaditya Singhania',
    role: 'Homeowners',
    organization: 'The Aurum Cantilever Villa · Indore',
    projectType: '5,400 sq.ft Turnkey Villa',
    beforeChangeOutcome:
      'Before IshanKon stepped in, our bare RCC structure felt boxy and overexposed to afternoon heat; Ishan Acharya re-imagined the facade with cantilevered louvers and 3D lighting studies so the finished home matched the virtual walkthrough down to the brass joinery.',
  },
  {
    id: 't2',
    name: 'Siddharth Bansal',
    role: 'Managing Partner',
    organization: 'Veritas Wealth Advisors',
    projectType: '4,400 sq.ft Executive Office',
    beforeChangeOutcome:
      'Our previous workspace lacked client privacy and cohesion; IshanKon engineered modular oak-and-stone suites off-site and delivered the entire floor five days ahead of schedule within our exact approved budget.',
  },
  {
    id: 't3',
    name: 'Dr. Ananya & Kabir Deshmukh',
    role: 'Penthouse Owners',
    organization: 'Solaris Sky Penthouse · Mumbai',
    projectType: '3,850 sq.ft Coastal Residence',
    beforeChangeOutcome:
      'We struggled to visualize how a compartmentalized apartment could feel open; walking through IshanKon’s interactive 3D model convinced us on day ten, and the completed limestone salon feels twice as expansive.',
  },
];
