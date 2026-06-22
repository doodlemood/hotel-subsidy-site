export const SITE = {
  name: 'Hotel Subsidy Solutions',
  domain: 'https://www.hotelsubsidysolutions.com',
  phone: '7744977447',
  tagline: 'State Tourism Policy Advisory for Hotel & Resort Developers Across India',
};

/** States where we provide full subsidy advisory — matches calculator & policy guides */
export const ADVISORY_STATES = [
  'Maharashtra',
  'Gujarat',
  'Rajasthan',
  'Karnataka',
  'Andhra Pradesh',
  'Telangana',
  'Madhya Pradesh',
];

export const POLICY = {
  name: 'Maharashtra Tourism Policy 2024',
  shortName: 'MTP 2024',
  notifiedDate: '18 July 2024',
  validUntil: '17 July 2034',
  grNumber: 'TDS-2022/09/CR No. 542/Tourism-4',
  nodalAgency: 'Directorate of Tourism (DoT), Government of Maharashtra',
  portal: 'MAITRI Portal / Directorate of Tourism online system',
};

export const ZONES = {
  A: {
    id: 'A',
    name: 'Zone A',
    areas: 'Mumbai, Thane, Navi Mumbai Municipal Area',
    megaFci: 300,
    megaJobs: 400,
    stampDutyExemption: 0.5,
    sgstReimbursement: 0.5,
    sgstYears: 5,
    electricityDuty: 0.5,
    electricityTariff: 0.5,
    eligibilityYears: 5,
    interestLoanCap: 5,
    interestCeiling: 20, // lakhs
  },
  B: {
    id: 'B',
    name: 'Zone B',
    areas: 'Nashik, Pune, Aurangabad, Nagpur Municipal Corporations',
    megaFci: 150,
    megaJobs: 200,
    stampDutyExemption: 0.75,
    sgstReimbursement: 0.75,
    sgstYears: 7,
    electricityDuty: 0.75,
    electricityTariff: 0.75,
    eligibilityYears: 7,
    interestLoanCap: 10,
    interestCeiling: 25,
  },
  C: {
    id: 'C',
    name: 'Zone C',
    areas: 'Rest of Maharashtra (excluding Zones A & B)',
    megaFci: 100,
    megaJobs: 50,
    stampDutyExemption: 1,
    sgstReimbursement: 1,
    sgstYears: 10,
    electricityDuty: 1,
    electricityTariff: 1,
    eligibilityYears: 10,
    interestLoanCap: 15,
    interestCeiling: 30,
  },
  STZ: {
    id: 'STZ',
    name: 'STZ / STD',
    areas: 'Specially Declared Tourism Zones & Destinations',
    megaFci: 50,
    megaJobs: 50,
    stampDutyExemption: 1,
    sgstReimbursement: 1,
    sgstYears: 10,
    electricityDuty: 1,
    electricityTariff: 1,
    eligibilityYears: 10,
    interestLoanCap: 20,
    interestCeiling: 50,
  },
};

export const PROJECT_TYPES = {
  hotel: {
    id: 'hotel',
    label: 'Hotel / Resort / Motel',
    category: 'Accommodations (A)',
    capitalRate: 0.2,
    capitalCap: 20,
    minRooms: 10,
  },
  homestay: {
    id: 'homestay',
    label: 'Homestay / B&B / Vacation Rental',
    category: 'Accommodations (B)',
    capitalRate: 0.15,
    capitalCap: 15,
    minRooms: null,
  },
  msme: {
    id: 'msme',
    label: 'MSME Tourism Unit',
    category: 'MSME',
    capitalRate: 0.15,
    capitalCap: 15,
    minRooms: null,
  },
  ultraMega: {
    id: 'ultraMega',
    label: 'Ultra-Mega Project',
    category: 'Ultra-Mega',
    capitalRate: 0.1,
    capitalCap: 25,
    minRooms: null,
    fciThreshold: 500,
    jobsThreshold: 800,
  },
};

export const CAPITAL_INCENTIVE_RULES = {
  disbursement: '5 equal annual installments from Commercial Operation Date (COD)',
  investmentWindow: 'Eligible investment within 4 years prior to COD',
  prcRequired:
    'Provisional Registration Certificate (PRC) from DoT — issued after building sanction is granted',
  fciCap: 'Total incentives cannot exceed eligible Fixed Capital Investment (FCI)',
};

export const FSI_APPLICATION_STEPS = [
  {
    step: 1,
    title: 'Contact Hotel Subsidy Solutions',
    desc: 'Reach out to our team before any government filing. We review your site, zone, road width, and project scope — then prepare the documentation for stamp duty, DoT NOC, and planning authority submissions.',
  },
  {
    step: 2,
    title: 'Stamp Duty NOC from Directorate of Tourism',
    desc: 'Obtain the stamp duty NOC from the Directorate of Tourism prior to land purchase — before you execute the sale deed, lease deed, or register the property. This must be secured before the DoT NOC for FSI and before any land transaction.',
  },
  {
    step: 3,
    title: 'Obtain NOC from Directorate of Tourism (for FSI)',
    desc: 'After stamp duty exemption is in place, obtain the DoT NOC for tourism FSI. Local planning authorities (BMC, PMC, etc.) require this NOC before they will sanction your building plan with additional tourism FSI.',
  },
  {
    step: 4,
    title: 'Building Sanction with Tourism FSI',
    desc: 'Submit your development proposal to the local planning authority along with the DoT NOC. Building sanction is granted with additional tourism FSI as per road width, with premium concessions in eligible districts.',
  },
  {
    step: 5,
    title: 'Provisional Registration Certificate (PRC)',
    desc: 'PRC from the Directorate of Tourism is issued after building sanction is granted — not before. Once you have sanctioned plans, we file for PRC via the MAITRI portal to register your project under MTP 2024 for all fiscal incentives.',
  },
];

export const STAMP_DUTY = {
  appliesTo: [
    'Sale deeds for land / built-up area for tourism projects',
    'Lease deeds for tourism project land',
    'Mortgage and hypothecation for tourism project finance',
  ],
  notification: 'Revenue & Forest Department notification, 15 October 2024',
  estimatedRate: 0.06,
  timing:
    'Stamp duty NOC from the Directorate of Tourism must be obtained prior to land purchase — before executing the sale deed, lease deed, or property registration',
};

export const FSI_POLICY = {
  summary: 'Additional FSI/FAR for tourism units based on road width and location — not a blanket waiver',
  roadWidthTable: [
    { width: '12 m', mumbai: 'Up to 3.0', rest: 'Up to 3.0' },
    { width: '18 m', mumbai: 'Up to 4.0', rest: 'Up to 3.5' },
    { width: '27 m+', mumbai: 'Up to 5.0', rest: 'Up to 4.0' },
  ],
  premium: {
    bmc: '50% of prevailing DCPR premium rate',
    zeroPremiumRegions: 'Vidarbha, Marathwada, Dhule, Nagpur, Ratnagiri, Sindhudurg',
    otherRegions: '50% of UDCPR premium rate',
    installments: 'Premium payable in installments',
  },
  exemptions: 'Basement parking, storage, DG set rooms excluded from FSI calculation',
  recreationalFloor: 'Hotels >15m height may add recreational floor up to 4.5m (open sides, not counted in FSI)',
};

export const APPLICATION_STEPS = [
  {
    step: 1,
    title: 'Contact Us & Eligibility Review',
    desc: 'Contact Hotel Subsidy Solutions. We assess your hotel project, zone classification, and MTP 2024 eligibility — then manage the full application sequence on your behalf.',
  },
  {
    step: 2,
    title: 'Stamp Duty NOC (prior to land purchase)',
    desc: 'Obtain stamp duty NOC from the Directorate of Tourism before you purchase or register land. Exemption is 50% (Zone A), 75% (Zone B), or 100% (Zone C & STZ). This comes before the DoT NOC for FSI — never buy land without the stamp duty NOC in place.',
  },
  {
    step: 3,
    title: 'Land purchase or lease',
    desc: 'With the stamp duty NOC in place, complete your land purchase, lease, or registration. The exemption applies to sale deeds, lease deeds, and mortgage instruments executed during the policy period.',
  },
  {
    step: 4,
    title: 'Directorate of Tourism NOC (for FSI)',
    desc: 'After land is secured, obtain the DoT NOC for tourism FSI. Planning authorities will not grant building sanction without this NOC.',
  },
  {
    step: 5,
    title: 'Building Sanction & Tourism FSI',
    desc: 'Submit development proposal to the local planning authority with the DoT NOC. Building sanction includes additional tourism FSI per road width and applicable premium concessions.',
  },
  {
    step: 6,
    title: 'Provisional Registration (PRC)',
    desc: 'PRC from the Directorate of Tourism is issued after building sanction is granted. We file via the MAITRI portal with sanctioned plans, DPR, and land documents to lock in MTP 2024 benefits.',
  },
  {
    step: 7,
    title: 'Commercial Operations & Incentive Claims',
    desc: 'After COD, obtain Final Registration Certificate from DoT. File annual claims for capital subsidy, SGST reimbursement, electricity duty exemption, and interest subvention.',
  },
];

export const ELIGIBLE_UNITS = [
  { category: 'Accommodations (A)', units: 'Hotels, Motels, Youth Hostels, Resorts, Log Huts, Cottages (min. 10 rooms for hotels)' },
  { category: 'Accommodations (B)', units: 'Serviced Apartments, Tourist Villas, Homestays, B&B, Tented Accommodation, Tree Houses, Houseboats' },
  { category: 'Food & Beverages', units: 'Restaurants, Food Courts, Beach Shacks, Wayside Amenities at tourist destinations' },
  { category: 'Travel & Tourism', units: 'MICE Centres, Convention Centres, Wellness Centres, Hospitality Training Institutes' },
  { category: 'Entertainment', units: 'Adventure Parks, Ropeways, Theme Parks, Caravan Parks, Heli Tourism, AR-VR Zones' },
  { category: 'Heritage & Niche', units: 'Heritage Hotel Conversions, Agro/Rural/Eco Tourism, Film Shooting Infrastructure' },
];

export const NON_FISCAL_BENEFITS = [
  'Industry status for tourism projects — industrial electricity tariffs',
  'Single Window Clearance — 10 permits/licenses streamlined (GR dated 2 Nov 2020)',
  'Non-agricultural tax exemption for tourism projects',
  'Development charge exemption for tourism/hospitality components',
  'License renewal every 5 years instead of annually',
  'Environment & fire clearance facilitation within 1 month',
  'Open access electricity supply permitted',
  'Integration with National Single Window System',
  'Land bank and PPP project availability',
  'GatiShakti National Master Plan linkage',
];

export const FAQ_ITEMS = [
  {
    question: 'What is the Maharashtra Tourism Policy 2024?',
    answer: 'MTP 2024 was notified on 18 July 2024 by the Maharashtra Tourism Department (GR TDS-2022/09/CR 542/Tourism-4). It is a 10-year policy (valid until 17 July 2034) offering fiscal and non-fiscal incentives to eligible tourism units including hotels, resorts, homestays, MICE centres, and adventure tourism projects.',
  },
  {
    question: 'Who is eligible for hotel subsidies in Maharashtra?',
    answer: 'Hotels, motels, and resorts with a minimum of 10 rooms are eligible under Accommodations Category (A). The unit must obtain a Directorate of Tourism NOC, secure building sanction with tourism FSI, then receive a Provisional Registration Certificate (PRC) after sanction. First investment must be on or after 18 July 2024.',
  },
  {
    question: 'How much capital investment subsidy can a hotel get?',
    answer: 'Hotels and resorts can receive 20% of eligible Fixed Capital Investment (FCI) or ₹20 crore, whichever is lower. The subsidy is disbursed in 5 equal annual installments from the Commercial Operation Date. Land cost is excluded from FCI except for SGST calculation purposes.',
  },
  {
    question: 'What is the stamp duty exemption for tourism projects?',
    answer: 'Stamp duty and registration charge exemption on sale deeds, lease deeds, and mortgage instruments: 50% in Zone A, 75% in Zone B, and 100% in Zone C and STZ/STD. You must obtain the stamp duty NOC from the Directorate of Tourism prior to land purchase — before executing the sale or lease deed. Retrospective exemption is not available.',
  },
  {
    question: 'When should I apply for stamp duty exemption?',
    answer: 'Before you purchase land. Contact Hotel Subsidy Solutions first, then obtain the stamp duty NOC from the Directorate of Tourism prior to any land transaction. Only after the stamp duty NOC is in place should you proceed to register the property, then apply for the DoT NOC for FSI, building sanction, and PRC.',
  },
  {
    question: 'Is there a 100% FSI waiver for hotels in Maharashtra?',
    answer: 'MTP 2024 provides additional FSI/FAR based on road width (up to 3.0–5.0 depending on location), not a blanket 100% waiver. In BMC areas, additional FSI is at 50% premium. Vidarbha, Marathwada, Dhule, Nagpur, Ratnagiri, and Sindhudurg have zero premium on additional FSI. Other regions pay 50% of UDCPR premium, with installment payment allowed.',
  },
  {
    question: 'How does SGST reimbursement work for hotels?',
    answer: 'SGST reimbursement is a percentage of net SGST paid: 50% (Zone A), 75% (Zone B), or 100% (Zone C & STZ) for the eligibility period (5–10 years depending on zone and project size). Total reimbursement is capped at eligible FCI and cannot exceed the policy eligibility period.',
  },
  {
    question: 'What is the interest subvention for hotel term loans?',
    answer: 'Up to 5% interest subvention on term loans for eligible tourism units. Loan caps and ceilings vary by zone: e.g., Zone A MSME — loan up to ₹5 Cr, ceiling ₹20 lakh; Zone C Mega — loan up to ₹15 Cr, ceiling ₹30 lakh. Interest subvention applies only to term loans, not working capital.',
  },
  {
    question: 'How do I apply for tourism FSI in Maharashtra?',
    answer: 'Contact Hotel Subsidy Solutions first. The process is: (1) Stamp duty NOC prior to land purchase; (2) Land purchase or lease; (3) DoT NOC for tourism FSI; (4) Building sanction; (5) PRC issued after building sanction. We handle the full sequence on your behalf.',
  },
  {
    question: 'How do I apply for Maharashtra tourism subsidies?',
    answer: 'Contact our team to start. Step 1: Eligibility review. Step 2: Stamp duty NOC before land purchase. Step 3: Land purchase or lease. Step 4: DoT NOC for FSI. Step 5: Building sanction. Step 6: PRC after sanction. Step 7: Final Registration and annual claims after commercial operations.',
  },
  {
    question: 'What is a Mega Tourism Project under MTP 2024?',
    answer: 'Mega projects meet both FCI and employment thresholds: Zone A — ₹300 Cr FCI + 400 jobs; Zone B — ₹150 Cr + 200 jobs; Zone C — ₹100 Cr + 50 jobs; STZ — ₹50 Cr + 50 jobs. Ultra-Mega projects require ₹500 Cr FCI and 800 jobs anywhere in Maharashtra.',
  },
  {
    question: 'Can existing hotels claim MTP 2024 incentives?',
    answer: 'Incentives apply to new projects or substantial expansion where first investment or term loan disbursement is on or after 18 July 2024. Projects under Tourism Policy 2016 that have not commenced commercial operations automatically transition to MTP 2024 benefits.',
  },
  {
    question: 'What documents are needed for subsidy claims?',
    answer: 'PRC application requires DPR, land ownership/lease documents, entity registration, and project cost breakdown. Annual claims require CA-certified FCI statements, purchase invoices, bank statements, SGST returns, electricity bills, and loan statements for interest subvention.',
  },
  {
    question: 'Are homestays and resorts eligible for the same benefits?',
    answer: 'Homestays, B&B, and vacation rentals fall under Accommodations (B) with 15% capital incentive (cap ₹15 Cr). Resorts and hotels under Category (A) get 20% (cap ₹20 Cr). SGST, stamp duty, electricity, and interest benefits follow the same zone-based schedule.',
  },
];
