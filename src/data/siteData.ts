export const HERO_IMAGE = '/src/assets/images/hero_commercial_roof_1798685310443.jpg';
export const SAFETY_CREW_IMAGE = '/src/assets/images/service_safety_crew_1798685311275.jpg';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  assemblies: string[];
  warranties: string;
  idealFor: string;
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Aviation' | 'Cold Storage' | 'Commercial' | 'Automotive';
  location: string;
  year: string;
  recognition: string;
  image: string;
  alt: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  system: string;
}

export interface OfficeLocation {
  id: string;
  name: string;
  regionLabel: string;
  addressLine1: string;
  addressLine2: string;
  phone: string;
  phoneHref: string;
  coverage: string[];
  notes: string;
}

export interface ScopeRecommendation {
  id: string;
  label: string;
  summary: string;
  recommendedServiceId: string;
  recommendedServiceTitle: string;
  typicalResponse: string;
  nextStep: string;
}

export const KEY_METRICS = [
  {
    value: '200M+',
    label: 'Square feet installed',
    detail: 'Manufacturer-warrantied roofs since 1987',
  },
  {
    value: '0.79',
    label: 'NCCI EMR safety rating',
    detail: '21% better than the 1.00 industry baseline',
  },
  {
    value: '1.06',
    label: 'Total recordable rate',
    detail: 'Verified TRIR across multi-state crews',
  },
  {
    value: '10,000+',
    label: 'Safety training hours',
    detail: 'Completed annually by field superintendents',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'new-construction-replacement',
    index: '01',
    title: 'New Construction & Replacement',
    shortDesc:
      'Turnkey single-ply, modified bitumen, BUR, and architectural metal roof installations delivered on schedule for active commercial builds.',
    fullDesc:
      'From ground-up distribution hubs to phased replacements over occupied airport terminals and hospitals, our dedicated project managers coordinate crane logistics, staging, noise mitigation, and manufacturer inspections with zero surprises.',
    assemblies: ['TPO Single-Ply', 'EPDM Membrane', 'PVC Chemical-Resistant', 'Modified Bitumen & BUR', 'Architectural Metal Panels'],
    warranties: 'Up to 30-year manufacturer NDL (No Dollar Limit) system warranties',
    idealFor: 'General contractors, airports, hospitals, corporate campuses, and logistics parks',
    featured: true,
  },
  {
    id: 'emergency-response',
    index: '02',
    title: '24/7 Emergency Response',
    shortDesc:
      'Rapid-dispatch commercial repair crews for hail strikes, wind uplift, membrane punctures, and urgent interior water intrusion.',
    fullDesc:
      'When severe weather compromises a mission-critical facility, response time determines operational loss. Our regional service fleets carry stocked membrane, flashing, and temporary containment materials to stop active leaks immediately and document damage for insurance review.',
    assemblies: ['Active Leak Containment', 'Storm & Hail Diagnostics', 'Temporary Dry-In', 'Core Cut & Moisture Testing'],
    warranties: 'Documented repair logs preserve existing NDL warranty compliance',
    idealFor: 'Data centers, healthcare facilities, active retail, manufacturing plants, and multi-tenant portfolios',
    featured: true,
  },
  {
    id: 'maintenance-repairs',
    index: '03',
    title: 'Maintenance & Roof Repairs',
    shortDesc:
      'Scheduled preventive inspections, drain clearing, flashing checks, and photo-documented condition reports that extend roof lifespan.',
    fullDesc:
      'Most premature commercial roof failures start at drains, parapet flashings, and HVAC curb penetrations. Our recurring maintenance programs catch minor vulnerabilities early and keep multi-building asset portfolios compliant with manufacturer warranty terms.',
    assemblies: ['Biannual Inspections', 'Drain & Scupper Clearing', 'Flashing & Penetration Sealing', 'Asset Condition Portals'],
    warranties: 'Full photo-verified compliance archive for manufacturer audits',
    idealFor: 'Facility managers, REITs, school districts, and property management teams',
  },
  {
    id: 'cold-storage-roofing',
    index: '04',
    title: 'Cold Storage Roofing',
    shortDesc:
      'High-R insulation assemblies, continuous vapor barriers, and condensation control engineered for sub-zero food and cold-chain facilities.',
    fullDesc:
      'Standard commercial roofing practices fail rapidly over refrigerated interiors. Supreme Roofing engineers thermal envelopes specifically for extreme interior-to-exterior temperature differentials—controlling vapor drive, ice formation, and energy loss year-round.',
    assemblies: ['Continuous Vapor Barriers', 'Multi-Layer High-R Polyiso', 'Thermal Bridge Mitigation', 'Refrigeration Curb Flashing'],
    warranties: 'Engineered assemblies backed by Holcim Elevate, Carlisle, and Johns Manville',
    idealFor: 'Cold-chain logistics, food processing plants, pharmaceutical storage, and grocery hubs',
  },
  {
    id: 'sheet-metal-waterproofing',
    index: '05',
    title: 'Sheet Metal & Waterproofing',
    shortDesc:
      'Custom architectural sheet metal fabrication, parapet coping, expansion joints, and structural envelope waterproofing.',
    fullDesc:
      'A roof is only as watertight as its edge metal and vertical transitions. Our in-house fabrication teams produce exact-fit coping, fascia, scuppers, and leader heads while our waterproofing specialists seal expansion joints, balconies, and below-grade foundations.',
    assemblies: ['Custom Parapet Coping & Fascia', 'Standing-Seam Metal Roofs', 'Expansion Joint Systems', 'Exterior Wall & Below-Grade Waterproofing'],
    warranties: 'ES-1 compliant edge metal designs for high-wind uplift zones',
    idealFor: 'High-rise towers, historic properties, municipal buildings, and architectural campuses',
  },
  {
    id: 'green-solutions-coatings',
    index: '06',
    title: 'Green Solutions & Coatings',
    shortDesc:
      'Restorative silicone and acrylic roof coatings, reflective cool-roof membranes, solar-ready assemblies, and commercial snow removal.',
    fullDesc:
      'Extend serviceable roof life without the capital cost and landfill impact of a full tear-off. Where core moisture surveys confirm sound insulation, restorative coatings and reflective membranes lower rooftop cooling loads while preparing decks for commercial solar integration.',
    assemblies: ['Silicone & Acrylic Coatings', 'Cool-Roof Reflective Membranes', 'Solar-Ready Deck Integration', 'Seasonal Commercial Snow Removal'],
    warranties: 'Renewable 10- to 20-year coating system warranties available',
    idealFor: 'Sustainability-focused enterprises, retail centers, and northern New England/Colorado facilities',
  },
];

export const INDUSTRIES = [
  'Airports & Aviation',
  'Cold Storage & Food Processing',
  'Healthcare & Hospitals',
  'Data Centers',
  'High-Rise Commercial',
  'Warehousing & Logistics',
  'Education & Universities',
  'Retail & Automotive',
  'Manufacturing Plants',
  'Municipal & Government',
  'Hospitality',
  'Historic & Houses of Worship',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dfw-terminal-a',
    title: 'DFW International Airport — Terminal A',
    category: 'Aviation',
    location: 'Dallas–Fort Worth, TX',
    year: 'Award Winner',
    recognition: 'NTRCA Golden Hammer Award',
    image: '/src/assets/images/project_airport_terminal_1798685309976.jpg',
    alt: 'Aerial view of an international airport terminal with newly installed white commercial roofing membrane and skylight corridors',
    summary:
      'Phased commercial roof replacement executed above fully operational airline gates under strict aviation security and scheduling controls.',
    challenge:
      'Replacing expansive terminal roofing sections without disrupting daily passenger gates, tarmac ground operations, or airline flight schedules inside one of the busiest hubs in the world.',
    solution:
      'Coordinated tightly sequenced night and phase shifts with airport officials, staging materials precisely around FAA clearance zones and installing high-wind-rated white single-ply membrane assemblies with integrated skylight tie-ins.',
    outcome:
      'Completed zero-incident phased delivery with zero operational gate closures, earning the NTRCA Golden Hammer Award for commercial roofing craftsmanship.',
    system: 'High-Wind Single-Ply Membrane & Custom Metal Eaves',
  },
  {
    id: 'oklahoma-cold-chain',
    title: 'Regional Cold-Chain Distribution Hub',
    category: 'Cold Storage',
    location: 'Oklahoma City, OK',
    year: 'Industrial Envelope',
    recognition: 'Zero Vapor Intrusion',
    image: '/src/assets/images/project_cold_storage_1798685310485.jpg',
    alt: 'Aerial photograph of a large modern cold storage distribution facility with white insulated roof deck and rooftop condenser arrays',
    summary:
      'High-R insulated roofing assembly and vapor-sealed penetrations built for continuous sub-freezing storage and heavy rooftop mechanical loads.',
    challenge:
      'Extreme interior-to-exterior temperature swings created severe condensation risks around dozens of rooftop refrigeration condensers and piping penetrations.',
    solution:
      'Installed a continuous vapor barrier over the structural deck, staggered multi-layer high-R polyiso insulation to eliminate thermal bridging, and custom-flashed every condenser curb and pipe rack.',
    outcome:
      'Delivered measurable thermal stability, eliminated interior condensation risk, and secured long-term manufacturer NDL warranty coverage.',
    system: 'Vapor-Sealed High-R Polyiso & Reinforced TPO',
  },
  {
    id: 'metro-corporate-tower',
    title: 'High-Rise Corporate & Healthcare Campus',
    category: 'Commercial',
    location: 'Denver Metro, CO',
    year: 'Multi-Building Program',
    recognition: 'Hail-Rated Assembly',
    image: '/src/assets/images/project_commercial_hq_1798685311312.jpg',
    alt: 'Modern corporate high-rise tower rooftop with custom dark bronze parapet coping, walkway pads, and steel access ladders overlooking city skyline',
    summary:
      'High-altitude single-ply installation, custom bronze parapet coping, and engineered walkway systems across a demanding metropolitan skyline.',
    challenge:
      'High wind uplift forces, frequent Front Range hail exposure, tight urban crane logistics, and strict noise controls for occupied clinical and office floors below.',
    solution:
      'Fabricated custom ES-1-rated bronze sheet metal coping, specified hail-resistant cover boards beneath adhered single-ply membrane, and installed designated service walkways protecting the roof from foot traffic.',
    outcome:
      'Fortified the building envelope against severe seasonal storms while maintaining uninterrupted occupant operations across every floor.',
    system: 'Adhered Membrane, Cover Board & ES-1 Architectural Coping',
  },
  {
    id: 'marcotte-ford-campus',
    title: 'Marcotte Ford Commercial Facility',
    category: 'Automotive',
    location: 'Holyoke, MA',
    year: 'New England Division',
    recognition: 'Freeze-Thaw Engineered',
    image: '/src/assets/images/project_automotive_retail_1798685311872.jpg',
    alt: 'Elevated view of a contemporary automotive showroom with flat commercial roof, custom dark charcoal metal edging, and neatly flashed rooftop HVAC units',
    summary:
      'Turnkey showroom and service bay roof replacement engineered for New England snow loads, ice damming resistance, and clean architectural lines.',
    challenge:
      'Protecting a high-traffic glass showroom facade and active service bays while matching crisp architectural edge profiles and managing Northeast seasonal weather windows.',
    solution:
      'Removed compromised legacy membrane in tightly dried-in daily zones, installed upgraded drainage tapering, flashed all rooftop HVAC curbs cleanly, and capped the perimeter with dark charcoal anodized metal fascia.',
    outcome:
      'Extended facility weatherproofing performance across harsh winter cycles without halting vehicle sales or service operations.',
    system: 'Tapered Insulation, Single-Ply Membrane & Custom Fascia',
  },
];

export const MANUFACTURERS = [
  { name: 'Elevate (Firestone)', tier: 'Master Contractor & Partner in Quality' },
  { name: 'Carlisle SynTec', tier: 'Authorized Commercial Applicator' },
  { name: 'Johns Manville', tier: 'Certified Peak Advantage Partner' },
  { name: 'GAF Commercial', tier: 'Master Commercial Contractor' },
];

export const AWARDS = [
  {
    title: 'NTRCA Golden Hammer Awards',
    detail: '15+ industry wins recognizing complex aviation, commercial, and specialty installations (2002–2020).',
  },
  {
    title: 'NRCA Golden Circle Award',
    detail: 'National Roofing Alliance honor for excellence in service, safety, and execution across multi-year builds.',
  },
  {
    title: 'Firestone Q Award & Master Contractor',
    detail: 'Consistent annual recognition for low warranty-claim inspection quality across millions of square feet.',
  },
  {
    title: 'ISNetworld Top-Tier Safety Rating',
    detail: 'Continuously audited compliance backed by a 0.79 EMR, 1.06 TRIR, and 10,000+ annual training hours.',
  },
];

export const SCOPE_OPTIONS: ScopeRecommendation[] = [
  {
    id: 'active-leak',
    label: 'Active leak or storm damage',
    summary: 'Immediate water intrusion, wind uplift, or hail punctures affecting active operations.',
    recommendedServiceId: 'emergency-response',
    recommendedServiceTitle: '24/7 Emergency Response',
    typicalResponse: 'Priority dispatch via nearest regional branch',
    nextStep: 'Submit emergency dispatch details or call your regional branch directly.',
  },
  {
    id: 'full-replacement',
    label: 'End-of-life roof or new build',
    summary: 'Aging membrane past warranty, wet insulation, or upcoming ground-up construction bid.',
    recommendedServiceId: 'new-construction-replacement',
    recommendedServiceTitle: 'New Construction & Replacement',
    typicalResponse: 'Core cut survey & NDL-warrantied proposal',
    nextStep: 'Share approximate square footage and drawings for a scoped bid estimate.',
  },
  {
    id: 'cold-facility',
    label: 'Refrigerated or cold storage building',
    summary: 'Sub-zero warehouse, food processing plant, or condensation issues above freezer decks.',
    recommendedServiceId: 'cold-storage-roofing',
    recommendedServiceTitle: 'Cold Storage Roofing',
    typicalResponse: 'Thermal & vapor-barrier engineering review',
    nextStep: 'Connect with our specialized cold-storage roofing superintendents.',
  },
  {
    id: 'preventive-care',
    label: 'Annual maintenance & warranty protection',
    summary: 'Proactive biannual inspections, drain clearing, and photo documentation across one or more sites.',
    recommendedServiceId: 'maintenance-repairs',
    recommendedServiceTitle: 'Maintenance & Roof Repairs',
    typicalResponse: 'Baseline roof inventory & multi-year care plan',
    nextStep: 'Schedule a baseline commercial roof walk-through for your portfolio.',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    id: 'dallas',
    name: 'Dallas HQ',
    regionLabel: 'National Headquarters · Texas',
    addressLine1: '1355 N. Walton Walker Blvd.',
    addressLine2: 'Dallas, TX 75211',
    phone: '(214) 330-8913',
    phoneHref: 'tel:+12143308913',
    coverage: ['Dallas–Fort Worth', 'Austin & Houston Corridor', 'Kansas City', 'Louisville'],
    notes: 'Corporate headquarters, national estimating desk, custom sheet metal fabrication, and 24/7 DFW dispatch.',
  },
  {
    id: 'oklahoma',
    name: 'Oklahoma City',
    regionLabel: 'Central Division · Oklahoma',
    addressLine1: '4816 NW 10th St.',
    addressLine2: 'Oklahoma City, OK 73127',
    phone: '(405) 601-8881',
    phoneHref: 'tel:+14056018881',
    coverage: ['Oklahoma City', 'Tulsa', 'Central Plains', 'Regional Industrial Hubs'],
    notes: 'Full-service commercial replacement, hail-response teams, cold-storage assemblies, and preventive maintenance.',
  },
  {
    id: 'denver',
    name: 'Denver Metro',
    regionLabel: 'Mountain West · Colorado',
    addressLine1: '14 Inverness Drive East, Suite D-124',
    addressLine2: 'Englewood, CO 80112',
    phone: '(303) 792-0051',
    phoneHref: 'tel:+13037920051',
    coverage: ['Denver Metro', 'Colorado Front Range', 'High-Altitude Commercial', 'Los Angeles Projects'],
    notes: 'Hail-resistant high-wind systems, multi-building portfolio care, and Front Range commercial snow response.',
  },
  {
    id: 'new-england',
    name: 'New England',
    regionLabel: 'Northeast Division · Massachusetts',
    addressLine1: '788 Sheridan Street',
    addressLine2: 'Chicopee, MA 01020',
    phone: '(413) 331-4490',
    phoneHref: 'tel:+14133314490',
    coverage: ['Boston', 'New York City', 'Philadelphia', 'Western Massachusetts & Connecticut'],
    notes: 'Freeze-thaw engineered assemblies, historic & institutional roofing, sheet metal fabrication, and snow removal.',
  },
];

export const NATIONAL_METROS = [
  'Los Angeles',
  'Denver',
  'Dallas–Fort Worth',
  'Oklahoma City',
  'Tulsa',
  'Kansas City',
  'Louisville',
  'Philadelphia',
  'New York City',
  'Boston',
];
