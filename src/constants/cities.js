import { ZONES, PROJECT_TYPES } from './policy.js';
import { OTHER_STATE_CITIES } from './other-state-cities.js';

const MH_META = {
  stateId: 'maharashtra',
  stateName: 'Maharashtra',
  policyPath: '/maharashtra-tourism-policy-2024',
  policyShortName: 'MTP 2024',
};

export const MAHARASHTRA_CITIES = [
  {
    ...MH_META,
    slug: 'mumbai',
    path: '/hotel-subsidy-mumbai',
    name: 'Mumbai',
    zoneId: 'A',
    tagline: 'Zone A — premium market with 50% stamp duty & SGST incentives',
    description:
      'Hotel subsidy guide for Mumbai, Thane & Navi Mumbai under Maharashtra Tourism Policy 2024. Zone A incentives, BMC FSI rules, mega project thresholds, and application process.',
    keywords:
      'hotel subsidy mumbai, tourism policy mumbai 2024, FSI hotel mumbai, stamp duty exemption mumbai hotel, capital subsidy hotel maharashtra mumbai',
    highlights: [
      'India\'s highest ADR market — premium room rates offset lower incentive percentages',
      'BMC additional FSI up to 5.0 on 24m+ roads at 50% DCPR premium',
      'Mega tourism project: ₹300 Cr FCI + 400 direct jobs',
      'Single Window Clearance for 10 permits via Directorate of Tourism',
    ],
    districts: ['Mumbai City', 'Mumbai Suburban', 'Thane', 'Navi Mumbai (NMMC)'],
    fsiNotes:
      'In BMC jurisdiction, additional tourism FSI is granted at 50% of the prevailing DCPR premium rate. Road width determines maximum additional FSI: 12m → 3.0, 18m → 4.0, 24m+ → 5.0. Basement parking and DG rooms are excluded from FSI calculation.',
    investmentContext:
      'Land costs in Mumbai are the highest in Maharashtra, making stamp duty savings significant even at 50% exemption. A ₹20 crore land purchase at ~6% stamp duty saves ₹60 lakh. Capital subsidy of 20% on eligible FCI (cap ₹20 Cr) remains the largest cash incentive.',
    opportunities: [
      'Boutique hotels in emerging micro-markets (BKC fringe, Navi Mumbai CBD)',
      'Serviced apartments and extended-stay properties near airports',
      'Heritage hotel conversions in South Mumbai',
      'MICE and convention infrastructure',
      'Wellness resorts on Mumbai outskirts (within NMMC/Thane)',
    ],
    challenges: [
      'Highest land acquisition cost in the state',
      'Lower stamp duty & SGST percentages vs Zone C/STZ',
      'BMC premium FSI still applies (not zero premium)',
      'Stricter development control regulations',
    ],
    nearbyStz: ['Alibaug', 'Matheran', 'Lonavala-Khandala (check STD notification)'],
  },
  {
    ...MH_META,
    slug: 'pune',
    path: '/hotel-subsidy-pune',
    name: 'Pune',
    zoneId: 'B',
    tagline: 'Zone B — IT hub with 75% stamp duty & SGST incentives',
    description:
      'Complete hotel subsidy guide for Pune under MTP 2024. Zone B benefits, PMC development rules, mega project thresholds, and step-by-step incentive claims for hotels & resorts.',
    keywords:
      'hotel subsidy pune, tourism policy pune 2024, FSI hotel pune, stamp duty exemption pune hotel, hotel capital subsidy pune maharashtra',
    highlights: [
      '75% stamp duty exemption on land purchase & lease deeds',
      '75% SGST reimbursement for 7 years',
      'Mega project threshold: ₹150 Cr FCI + 200 jobs',
      'Strong corporate travel & MICE demand from IT/ manufacturing belt',
    ],
    districts: ['Pune Municipal Corporation', 'Pimpri-Chinchwad (PCMC)'],
    fsiNotes:
      'Additional tourism FSI follows UDCPR norms: up to 3.0 on 12m roads, 3.5 on 18m, 4.0 on 24m+ roads. Premium at 50% of UDCPR rate with installment payment. Hotels above 15m height may add a recreational floor (4.5m, open sides, not counted in FSI).',
    investmentContext:
      'Pune offers the best balance of incentive rates and market depth in Maharashtra. A ₹10 Cr land deal saves ~₹45 lakh in stamp duty (75% of ~6%). Combined with 20% capital subsidy and 75% SGST refund, total policy benefit often exceeds ₹3–4 Cr on a ₹50 Cr hotel project.',
    opportunities: [
      'Business hotels near Hinjewadi, Magarpatta, and Kharadi IT corridors',
      'Resorts in Mulshi, Tamhini, and Western Ghats fringe',
      'Budget & mid-scale hotels along Pune-Mumbai Expressway',
      'Serviced apartments for long-stay corporate tenants',
      'MICE centres leveraging Pune\'s convention demand',
    ],
    challenges: [
      'Rapid hotel supply growth in core PMC areas',
      'PCMC and PMC have different development rules',
      'Premium FSI applies (not zero-premium region)',
    ],
    nearbyStz: ['Lonavala', 'Lavasa', 'Mahabaleshwar', 'Bhimashankar'],
  },
  {
    ...MH_META,
    slug: 'nashik',
    path: '/hotel-subsidy-nashik',
    name: 'Nashik',
    zoneId: 'B',
    tagline: 'Zone B — wine country & pilgrimage hub with 75% incentives',
    description:
      'Hotel subsidy guide for Nashik under Maharashtra Tourism Policy 2024. Zone B stamp duty, SGST, capital subsidy, FSI rules, and vineyard resort opportunities.',
    keywords:
      'hotel subsidy nashik, tourism policy nashik 2024, resort subsidy nashik, stamp duty exemption nashik, wine tourism subsidy maharashtra',
    highlights: [
      '75% stamp duty & SGST reimbursement (7-year eligibility)',
      'Strong wine tourism, pilgrimage (Trimbakeshwar), and industrial travel demand',
      'Lower land costs than Pune/Mumbai with Zone B incentive rates',
      'Mega project: ₹150 Cr FCI + 200 jobs',
    ],
    districts: ['Nashik Municipal Corporation', 'Nashik rural tourism belt'],
    fsiNotes:
      'UDCPR-based additional FSI with 50% premium rate. Installment payment available. Recreational floor provision applies for hotels exceeding 15m height.',
    investmentContext:
      'Nashik is emerging as a high-ROI hotel market — land is 40–60% cheaper than Pune while offering identical Zone B incentive percentages. Vineyard resorts, pilgrimage hotels, and industrial belt lodges are top segments.',
    opportunities: [
      'Wine tourism resorts in Gangapur-Grape County belt',
      'Pilgrimage hotels near Trimbakeshwar and Panchavati',
      'Industrial belt hotels near Sinnar and Ambad MIDC',
      'Agro-tourism and farm-stay properties in rural Nashik',
      'Adventure tourism near Bhandardara and Igatpuri fringe',
    ],
    challenges: [
      'Seasonal demand swings for wine tourism',
      'Limited international tourist traffic vs Mumbai/Pune',
      'Infrastructure gaps in rural tourism pockets',
    ],
    nearbyStz: ['Sula Vineyards region', 'Trimbakeshwar', 'Bhandardara', 'Igatpuri'],
  },
  {
    ...MH_META,
    slug: 'nagpur',
    path: '/hotel-subsidy-nagpur',
    name: 'Nagpur',
    zoneId: 'B',
    tagline: 'Zone B with zero-premium FSI — Vidarbha\'s incentive sweet spot',
    description:
      'Hotel subsidy guide for Nagpur under MTP 2024. Zone B incentives plus zero premium on additional FSI, making Nagpur one of Maharashtra\'s most cost-effective hotel investment destinations.',
    keywords:
      'hotel subsidy nagpur, tourism policy nagpur 2024, FSI waiver nagpur hotel, zero premium FSI nagpur, capital subsidy hotel vidarbha',
    highlights: [
      'Zero premium on additional tourism FSI (Vidarbha benefit)',
      '75% stamp duty exemption & 75% SGST for 7 years',
      'Lowest land costs among major Zone B cities',
      'Government administrative capital — stable business travel demand',
    ],
    districts: ['Nagpur Municipal Corporation', 'Nagpur Metro region'],
    fsiNotes:
      'Nagpur is in the zero-premium FSI region alongside Vidarbha and Marathwada. Additional tourism FSI incurs no premium charge. Maximum FSI by road width: 12m → 3.0, 18m → 3.5, 24m+ → 4.0.',
    investmentContext:
      'Nagpur uniquely combines Zone B incentive rates (75%) with zero-premium FSI — a combination no other major city offers. On a ₹30 Cr project, zero FSI premium alone can save ₹1–2 Cr vs Pune or Mumbai.',
    opportunities: [
      'Business hotels near MIHAN SEZ and airport',
      'Budget hotels along NH-44 (Srinagar-Kanyakumari corridor)',
      'Eco-resorts in Pench and Tadoba tiger reserve buffer zones',
      'Medical tourism hotels near super-specialty hospitals',
      'Heritage properties in Mahal and Civil Lines',
    ],
    challenges: [
      'Lower leisure tourism volume vs western Maharashtra',
      'Seasonal heat limits outdoor resort appeal (summer)',
      'STZ designation needed for certain eco-tourism zones',
    ],
    nearbyStz: ['Pench', 'Tadoba', 'Ramtek', 'Kanha (MP border tourism)'],
  },
  {
    ...MH_META,
    slug: 'konkan',
    path: '/hotel-subsidy-konkan',
    name: 'Konkan Coast',
    zoneId: 'C',
    tagline: 'Zone C / STZ — 100% stamp duty, SGST & electricity exemptions',
    description:
      'Hotel & resort subsidy guide for Konkan (Ratnagiri, Sindhudurg, Alibaug) under MTP 2024. Maximum incentive zone with zero-premium FSI and beach tourism opportunities.',
    keywords:
      'hotel subsidy konkan, resort subsidy ratnagiri, tourism policy sindhudurg, beach resort subsidy maharashtra, STZ konkan hotel incentives',
    highlights: [
      '100% stamp duty exemption — pay zero registration tax on land deals',
      '100% SGST reimbursement for 10 years',
      '100% electricity duty exemption + industrial tariff',
      'Zero premium FSI in Ratnagiri & Sindhudurg districts',
    ],
    districts: ['Ratnagiri', 'Sindhudurg', 'Raigad (coastal)', 'Alibaug', 'Ganpatipule', 'Tarkarli'],
    fsiNotes:
      'Ratnagiri and Sindhudurg are zero-premium FSI districts. Coastal STZ/STD designations may apply to specific beach destinations. Additional FSI up to 4.0 on 24m+ roads with no premium charge.',
    investmentContext:
      'Konkan offers the highest total incentive package in Maharashtra. A ₹5 Cr land purchase with 100% stamp duty exemption saves the entire ~₹30 lakh duty. Combined with 100% SGST for 10 years and 20% capital subsidy, Konkan beach resorts can recover 30–40% of project cost through policy benefits alone.',
    opportunities: [
      'Beach resorts in Tarkarli, Ganpatipule, and Harihareshwar',
      'Boutique homestays and eco-lodges in Sindhudurg',
      'Alibaug weekend villas and premium resorts (Mumbai feeder market)',
      'Agro-tourism and mango orchard stays in Ratnagiri',
      'Water sports and adventure tourism infrastructure',
    ],
    challenges: [
      'Monsoon season limits year-round occupancy (Jun–Sep)',
      'Connectivity — limited rail; road access improving via coastal highway',
      'Labour and construction logistics in remote coastal areas',
      'Environmental clearances for coastal regulation zone (CRZ)',
    ],
    nearbyStz: ['Tarkarli', 'Ganpatipule', 'Alibaug', 'Murud-Janjira', 'Harihareshwar'],
  },
];

export const CITIES = [...MAHARASHTRA_CITIES, ...OTHER_STATE_CITIES];

export const CITIES_BY_STATE = CITIES.reduce((acc, city) => {
  const key = city.stateId;
  if (!acc[key]) acc[key] = { stateName: city.stateName, policyPath: city.policyPath, cities: [] };
  acc[key].cities.push(city);
  return acc;
}, {});

export const STATE_CITY_ORDER = [
  'maharashtra',
  'gujarat',
  'rajasthan',
  'karnataka',
  'andhra-pradesh',
  'telangana',
  'madhya-pradesh',
];

export function isMaharashtraCity(city) {
  return city.stateId === 'maharashtra';
}

export function getCityBySlug(slug) {
  return CITIES.find((c) => c.slug === slug) ?? null;
}

export function getCityByPath(path) {
  const normalized = path.replace(/\/$/, '') || '/';
  return CITIES.find((c) => c.path === normalized) ?? null;
}

export function getCityZone(city) {
  return ZONES[city.zoneId];
}

export function getCityIncentiveRows(city) {
  if (isMaharashtraCity(city)) {
    const zone = getCityZone(city);
    const hotel = PROJECT_TYPES.hotel;
    return [
      ['Capital subsidy', `${hotel.capitalRate * 100}% of FCI`, `Cap ₹${hotel.capitalCap} Cr · ${zone.name}`],
      ['Stamp duty', `${zone.stampDutyExemption * 100}% exemption`, 'NOC before land purchase required'],
      ['SGST reimbursement', `${zone.sgstReimbursement * 100}% net SGST`, `${zone.sgstYears} years from COD`],
      ['Electricity duty', `${zone.electricityDuty * 100}% exemption`, `${zone.eligibilityYears} years`],
    ];
  }
  return city.incentiveRows ?? [];
}
