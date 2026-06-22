/** State tourism policy guides — comparable depth to Maharashtra MTP 2024 page */

import { enrichStatePolicy } from './state-seo-extensions.js';

export const STATES_INDEX = {
  path: '/state-tourism-policies',
  title: 'State Tourism Policies India 2025 | Hotel Subsidy Guides by State',
  description:
    'Compare hotel subsidy policies across India: Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana, Madhya Pradesh & Maharashtra. Capital subsidy, stamp duty, SGST/GST reimbursement & application guides for hotel developers.',
  keywords:
    'state tourism policy india, hotel subsidy by state, gujarat hotel subsidy, rajasthan tourism policy, karnataka hotel incentive, andhra pradesh tourism subsidy, telangana hotel subsidy, madhya pradesh tourism policy, india hotel developer incentives',
};

export const STATE_POLICIES = [
  {
    slug: 'gujarat',
    path: '/state-tourism-policies/gujarat',
    stateName: 'Gujarat',
    policyName: 'Gujarat Tourism Policy 2021–25',
    shortName: 'GTP 2021–25',
    notifiedDate: '2021 (extended framework)',
    validUntil: '2025',
    grNumber: 'Tourism Department, Government of Gujarat',
    nodalAgency: 'Tourism Corporation of Gujarat Ltd. (TCGL) / Gujarat Tourism',
    portal: 'Gujarat Tourism investor portal & online incentive application',
    officialLink: 'https://gujarattourism.com',
    tagline: 'Capital subsidy, stamp duty reimbursement & electricity duty exemption for tourism infrastructure',
    overview: [
      'The Gujarat Tourism Policy 2021–25 provides fiscal and non-fiscal incentives to promote hotels, resorts, heritage properties, MICE centres, and tourism infrastructure across the state. Hotels and resorts in identified High Priority Tourism Destinations qualify for the strongest capital and stamp duty benefits.',
      'Eligible units must register with Gujarat Tourism and obtain Ministry of Tourism (MoT) category certification where applicable. Capital subsidy is disbursed after commercial operations commence; stamp duty and registration fee reimbursement applies to the first land transaction during the policy period.',
      'Gujarat also offers hotel-specific development regulations through the Urban Development & Urban Housing Department — including planning provisions for FSI, margins, parking, and height for hotel construction.',
    ],
    callout:
      'Hotels and resorts must be set up in High Priority Tourism Destinations listed in the policy annexure to qualify for capital subsidy and stamp duty reimbursement. Verify destination eligibility before land acquisition.',
    fiscalIncentives: [
      ['Capital Investment Subsidy', '15–20% of eligible FCI', '20% for hotels/resorts in priority destinations; 15% for other eligible units; ceilings apply by project category'],
      ['Interest Subsidy', 'Up to 5% on term loans', 'Maximum ₹25 lakh per annum for 5 years in municipal corporation areas'],
      ['Stamp Duty & Registration', '100% reimbursement', 'First sale/lease/transfer transaction only; claimed after COD'],
      ['Electricity Duty', '100% exemption', '5 years from date of commercial operations'],
      ['Mega Tourism Units', 'Enhanced package', '15% capital subsidy (cap ₹20 Cr), stamp duty reimbursement, electricity duty exemption, luxury tax exemption for 7 years'],
    ],
    zones: [
      ['High Priority Destinations', 'Listed annexure destinations (Statue of Unity circuit, Kutch, Saputara, etc.)', '20%', '100% stamp duty reimbursement', '5 yr electricity duty exemption'],
      ['Other eligible destinations', 'Remaining Gujarat (subject to category)', '15%', 'As per policy category', 'Category-wise'],
      ['Municipal corporation areas', 'Ahmedabad, Surat, Vadodara, Rajkot, etc.', 'Interest subsidy @5%', 'Loan-linked', 'Urban hotel projects'],
    ],
    zoneHeaders: ['Zone / Category', 'Coverage', 'Capital subsidy', 'Stamp duty', 'Power'],
    eligibleUnits: [
      { category: 'Hotels & Resorts', units: 'New or expansion projects in High Priority Tourism Destinations; MoT category certification required; minimum capital investment thresholds apply (e.g. ₹1 Cr+ for hotel/resort category)' },
      { category: 'Heritage Hotels', units: 'Heritage properties converted for tourism use with preservation requirements' },
      { category: 'MICE & Convention', units: 'Convention centres, exhibition spaces, meeting infrastructure' },
      { category: 'Adventure & Eco', units: 'Adventure parks, eco-tourism, caravan tourism, wayside amenities' },
      { category: 'Mega Tourism Units', units: 'Large multiplier projects meeting mega thresholds — enhanced capital, stamp duty, and tax benefits' },
    ],
    capitalRules: [
      'Eligible capital investment excludes land cost unless specified otherwise',
      'Subsidy disbursed after commencement of commercial operations (COD)',
      'MoT star/category certification required for hotel and resort projects',
      'Development permission from municipal corporation / ULB / Gram Panchayat mandatory',
      'Mega units subject to separate qualifying criteria and enhanced caps',
    ],
    nonFiscalBenefits: [
      'Hotel-specific development regulations (FSI, margins, parking, height)',
      'Single-window facilitation through Gujarat Tourism',
      'Land allotment support for mega tourism projects',
      'Tourism unit registration and quality certification support',
      'Integration with state investment promotion framework',
    ],
    keyConditions: [
      'Project must be in a High Priority Tourism Destination for hotel/resort capital subsidy',
      'First land transaction only for stamp duty reimbursement',
      'Commercial operations must commence within policy operative period',
      'Annual compliance and documentation for incentive claims',
      'Expansion projects must meet minimum increase thresholds',
    ],
    applicationSteps: [
      { step: 1, title: 'Destination & eligibility check', desc: 'Confirm your site falls in a High Priority Tourism Destination and meets minimum investment and room/category thresholds before land commitment.' },
      { step: 2, title: 'Project registration with Gujarat Tourism', desc: 'Register the tourism unit and prepare DPR, land documents, and entity registration for incentive application.' },
      { step: 3, title: 'Land transaction & development permission', desc: 'Complete land purchase/lease and obtain development permission from BMC/ULB/municipality with tourism classification.' },
      { step: 4, title: 'MoT certification', desc: 'Obtain Ministry of Tourism category certification for hotel/resort projects as required under investor guidelines.' },
      { step: 5, title: 'Commercial operations & claims', desc: 'After COD, file for capital subsidy, stamp duty reimbursement, and electricity duty exemption with supporting invoices and CA certification.' },
    ],
    stampDuty: {
      appliesTo: ['Sale deeds', 'Lease deeds', 'Transfer of land for tourism projects'],
      rate: '100% reimbursement of stamp duty and registration fee',
      timing: 'First transaction during policy period; reimbursement after COD',
    },
    fsiOrFar: {
      summary: 'Hotels governed by UD&UHD Regulations for Hotels — specific FSI, setback, and height provisions',
      note: 'Not a blanket FSI waiver; planning provisions facilitate hotel construction in urban areas',
    },
    seo: {
      title: 'Gujarat Tourism Policy 2021–25 | Hotel Subsidy & Incentives Guide',
      description:
        'Gujarat Tourism Policy 2021–25 for hotel developers: 20% capital subsidy, 100% stamp duty reimbursement, 5% interest subsidy, electricity duty exemption, and High Priority Destination eligibility.',
      keywords:
        'gujarat tourism policy, hotel subsidy gujarat, gujarat capital subsidy tourism, stamp duty reimbursement gujarat hotel, gujarat tourism incentive 2025',
    },
  },
  {
    slug: 'rajasthan',
    path: '/state-tourism-policies/rajasthan',
    stateName: 'Rajasthan',
    policyName: 'Rajasthan Tourism Unit Policy 2025 (RTUP 2025)',
    shortName: 'RTUP 2025',
    notifiedDate: '2025',
    validUntil: 'Policy period per RTUP notification',
    grNumber: 'Integrated with Rajasthan Investment Promotion Scheme (RIPS 2024)',
    nodalAgency: 'Department of Tourism, Government of Rajasthan',
    portal: 'Rajasthan Single Window System (RSWS) / tourism registration portal',
    officialLink: 'https://tourism.rajasthan.gov.in',
    tagline: 'Heritage hotels, resorts & tourism units — stamp duty, FAR, and RIPS-linked capital & SGST benefits',
    overview: [
      'Rajasthan Tourism Unit Policy 2025 (RTUP 2025) promotes investment in hotels, heritage properties, resorts, wellness centres, and thematic tourism across the state. Tourism units registered under RTUP 2025 automatically become eligible for fiscal benefits under Rajasthan Investment Promotion Scheme (RIPS 2024).',
      'Rajasthan is uniquely strong for heritage hotel conversions — forts, palaces, and havelis built before 1950 can qualify under heritage hotel provisions with exemptions from standard minimum investment in certain cases.',
      'Key non-fiscal benefits include double Floor Area Ratio (FAR) without betterment levy, industrial electricity tariff, and time-bound land conversion and building plan approvals.',
    ],
    callout:
      'RTUP-registered tourism units can claim RIPS 2024 benefits: choose either capital subsidy (10–20% by investment size and location) OR SGST reimbursement (75% for up to 10 years), subject to annual ceilings.',
    fiscalIncentives: [
      ['Stamp Duty', '75% exemption + 25% reimbursement', 'On eligible land transactions for tourism units'],
      ['Conversion & Development Charges', '100% exemption', 'Land conversion and development charge relief'],
      ['Capital Subsidy (via RIPS)', '10–20% of eligible FCI', 'Disbursed over 10 years; annual ceiling ₹10–15 Cr'],
      ['SGST Reimbursement (via RIPS)', '75% of net SGST', 'Up to 10 years; alternative to capital subsidy option'],
      ['Interest Subsidy', 'As per RIPS 2024', 'Term loan interest subvention for eligible enterprises'],
      ['Electricity Duty', '100% exemption', '7 years under RIPS for eligible units'],
    ],
    zones: [
      ['Category 1 areas', 'Developed / urban tourism centres', '10% capital or 75% SGST', '75% stamp duty exemption', 'Double FAR'],
      ['Category 2 areas', 'Other districts / aspirational areas', '15% capital or 75% SGST', '75% stamp duty exemption', 'Enhanced package'],
      ['Category 3 / remote', 'Remote and priority tourism areas', 'Up to 20% capital', '75% stamp duty exemption', 'Maximum incentives'],
      ['Heritage hotels', 'Forts, palaces, havelis (pre-1950)', 'Heritage-specific thresholds', 'Conversion charge exemption', 'Architecture preservation rules'],
    ],
    zoneHeaders: ['Category', 'Coverage', 'Capital / SGST', 'Stamp duty', 'FAR / other'],
    eligibleUnits: [
      { category: 'Hotels', units: 'Minimum 10 lettable rooms, 500 sqm land, ₹2 Cr investment' },
      { category: 'Resorts & Health Resorts', units: 'Minimum 10 rooms, 8,000 sqm land, ₹2 Cr investment; wellness/yoga/naturopathy focus' },
      { category: 'Heritage Hotels', units: 'Historic buildings (pre-1.1.1950) certified under Rajasthan Heritage Policy; new construction capped at 50% of built-up area' },
      { category: 'Amusement & Theme Parks', units: 'Minimum 10,000 sqm, ₹5 Cr investment' },
      { category: 'MICE & Convention', units: 'Convention centres and exhibition spaces meeting RTUP thresholds' },
      { category: 'Agro & Rural Tourism', units: 'Farm stays, rural tourism, eco-tourism units under RTUP categories' },
    ],
    capitalRules: [
      'Register under RTUP 2025 before claiming RIPS 2024 fiscal benefits',
      'Choose Option I (SGST reimbursement) OR Option II (capital subsidy) — not both',
      'Capital subsidy disbursed in 10 annual installments with ceilings',
      'First 3 years: up to ₹10 Cr per annum; years 4–7: up to ₹15 Cr per annum',
      'Eligible fixed capital investment as defined under RIPS 2024',
    ],
    nonFiscalBenefits: [
      'Double Floor Area Ratio (FAR of 4) without betterment levy',
      'Industrial tariff for electricity',
      'Time-bound land conversion and building plan approval',
      'Composite bar license at subsidized rates (excise policy)',
      'Trade and hotel/restaurant licenses for 10 years at a time',
      'Single-window clearance through RSWS',
    ],
    keyConditions: [
      'Tourism unit registration under RTUP 2025 mandatory',
      'Heritage hotels must retain original architecture',
      'Minimum investment and land area thresholds by unit type',
      'Commercial operations within policy-defined timelines',
      'Annual compliance for RIPS incentive claims',
    ],
    applicationSteps: [
      { step: 1, title: 'RTUP registration', desc: 'Register tourism unit under Rajasthan Tourism Unit Policy 2025 with project details, land documents, and DPR.' },
      { step: 2, title: 'Land conversion & stamp duty benefit', desc: 'Apply for land use conversion and stamp duty exemption (75%) before or at registration of land transaction.' },
      { step: 3, title: 'Building plan sanction', desc: 'Obtain building permission with double FAR entitlement where applicable; heritage projects require heritage clearance.' },
      { step: 4, title: 'RIPS benefit selection', desc: 'Elect capital subsidy or SGST reimbursement track under RIPS 2024 and file enterprise registration.' },
      { step: 5, title: 'COD and annual claims', desc: 'After commercial operations, file annual claims with CA-certified statements and supporting documents.' },
    ],
    stampDuty: {
      appliesTo: ['Sale deeds', 'Lease deeds', 'Land conversion instruments'],
      rate: '75% exemption at transaction; 25% reimbursable',
      timing: 'Apply before land registration; conversion charge exemption parallel',
    },
    fsiOrFar: {
      summary: 'Double FAR (4.0) for eligible tourism units without betterment levy',
      note: 'Significant density advantage for hotel and resort projects vs standard commercial FAR',
    },
    seo: {
      title: 'Rajasthan Tourism Policy 2025 | RTUP Hotel Subsidy & Heritage Guide',
      description:
        'Rajasthan Tourism Policy 2025 (RTUP) for hotel and heritage property developers: stamp duty exemption, double FAR, capital subsidy 10–20%, 75% SGST reimbursement via RIPS 2024, and application process.',
      keywords:
        'rajasthan tourism policy, rajasthan tourism policy 2025, RTUP rajasthan, hotel subsidy rajasthan, heritage hotel rajasthan incentive',
    },
  },
  {
    slug: 'karnataka',
    path: '/state-tourism-policies/karnataka',
    stateName: 'Karnataka',
    policyName: 'Karnataka Tourism Policy 2024–29',
    shortName: 'KTP 2024–29',
    notifiedDate: '2024',
    validUntil: '2029',
    grNumber: 'Cabinet-approved Tourism Policy 2024–29',
    nodalAgency: 'Department of Tourism, Government of Karnataka',
    portal: 'Karnataka Tourism investment facilitation / district tourism committees',
    officialLink: 'https://karnatakatourism.org',
    tagline: 'Up to 25% capital subsidy outside Bengaluru, stamp duty exemption & adventure tourism push',
    overview: [
      'Karnataka Tourism Policy 2024–29 targets ₹7,800 crore investment, 48 crore domestic tourist visits, and 47,000 direct jobs by 2029. The policy covers 25 tourism themes and 44 identified projects with subsidies, concessions, and institutional support.',
      'Hotel projects outside Bengaluru Urban / BBMP limits receive the strongest capital investment subsidy — up to 25% capped at ₹10 crore. Projects in Kalyana-Karnataka and Kittur Karnataka regions receive an additional 5% for women, SC, ST, and differently-abled entrepreneurs.',
      'The policy emphasises adventure tourism (50 land/water/air destinations by 2029), homestays, agro-tourism, caravan parks, and MICE infrastructure alongside conventional hotels and resorts.',
    ],
    callout:
      'Capital subsidy up to 25% applies to tourism projects outside Bengaluru Urban district. Inside BBMP limits, incentive rates and eligibility differ — confirm location classification before feasibility.',
    fiscalIncentives: [
      ['Capital Investment Subsidy', 'Up to 25% of FCI', 'Cap ₹10 Cr; outside Bengaluru Urban / within BBMP limits per policy tables'],
      ['Additional Subsidy', '+5% for priority entrepreneurs', 'Women, SC, ST, differently-abled; Kalyana-Karnataka & Kittur Karnataka'],
      ['Stamp Duty Exemption', '100% on land & loan documents', 'Sale/lease land documents and loan registration'],
      ['Registration Charges', 'Exempted', 'Land and loan document registration'],
      ['Land Conversion Fee', 'Reimbursement', 'For new and expanding tourism projects'],
      ['Motor Vehicle Tax', 'Reimbursement 5 years', 'New tourist buses and cabs for registered service providers'],
      ['Interest Subsidy', 'Available', 'For eligible tourism project categories'],
    ],
    zones: [
      ['Outside Bengaluru Urban', 'Rest of Karnataka', 'Up to 25% capital (₹10 Cr cap)', 'Stamp duty exempt', 'Full package'],
      ['BBMP / Bengaluru limits', 'Bengaluru city', 'Reduced rates per policy', 'Partial concessions', 'MICE, premium hotels'],
      ['Kalyana-Karnataka', 'Bidar, Kalaburagi, Yadgir, etc.', '+5% additional subsidy', 'Enhanced package', 'Priority region'],
      ['Kittur Karnataka', 'Belagavi, Vijayapura, etc.', '+5% additional subsidy', 'Enhanced package', 'Priority region'],
    ],
    zoneHeaders: ['Region', 'Coverage', 'Capital subsidy', 'Stamp duty', 'Notes'],
    eligibleUnits: [
      { category: 'Hotels', units: 'Budget and premium hotel projects per policy project categories' },
      { category: 'Resorts & Wellness', units: 'Resort, wellness centre, spa tourism projects' },
      { category: 'Homestays & Agro-tourism', units: 'Supported homestay and agri-tourism registration and incentives' },
      { category: 'MICE & Convention', units: 'Convention centres, MICE venues, cultural villages' },
      { category: 'Adventure Tourism', units: 'Adventure parks, caravan parks, houseboats, cruise tourism' },
      { category: 'Heritage', units: 'Heritage hotels, museums, sound & light shows' },
    ],
    capitalRules: [
      'Register tourism project with Department of Tourism',
      'Capital subsidy based on project category and location',
      'Disbursement per policy schedule after COD',
      'Land cost treatment per eligible FCI definition',
      'Expansion projects eligible under separate category rules',
    ],
    nonFiscalBenefits: [
      'Industry status for tourism sector',
      'Tourism Investment Facilitation Cell as nodal agency',
      'District tourism committees for local alignment',
      'Single-window registration of tourism projects and service providers',
      'Marketing support for registered tourism units',
      '680 acres tourism land bank for investor projects',
    ],
    keyConditions: [
      'Project registration with Karnataka Tourism mandatory',
      'Location determines capital subsidy rate (Bengaluru vs rest of state)',
      'Entrepreneur category may qualify for additional 5%',
      'Commercial operations within policy investment timelines',
      'Compliance with environmental and building regulations',
    ],
    applicationSteps: [
      { step: 1, title: 'Tourism Investment Facilitation Cell', desc: 'Contact the facilitation cell for project classification, location-based incentive mapping, and registration requirements.' },
      { step: 2, title: 'Project registration', desc: 'Register hotel/resort project under KTP 2024–29 with DPR, land documents, and category selection.' },
      { step: 3, title: 'Land conversion & stamp duty', desc: 'Apply for land conversion fee reimbursement and stamp duty/registration exemptions before land transaction where required.' },
      { step: 4, title: 'Building sanction', desc: 'Obtain local authority building permission for hotel/resort development.' },
      { step: 5, title: 'COD and subsidy claims', desc: 'After commercial operations, claim capital subsidy, conversion fee reimbursement, and other benefits annually.' },
    ],
    stampDuty: {
      appliesTo: ['Land sale/lease documents', 'Loan documents'],
      rate: 'Exemption on stamp duty and registration charges',
      timing: 'Apply per policy before or at transaction; reimbursement for conversion fees post-approval',
    },
    fsiOrFar: {
      summary: 'FSI/FAR per local DCR norms; tourism projects in identified circuits receive planning support',
      note: 'Policy focuses on capital subsidy and tax exemptions rather than blanket FSI waiver',
    },
    seo: {
      title: 'Karnataka Tourism Policy 2024–29 | Hotel Capital Subsidy Guide',
      description:
        'Karnataka Tourism Policy 2024–29 for hotel developers: up to 25% capital subsidy (₹10 Cr cap), stamp duty exemption, land conversion reimbursement, and priority region benefits outside Bengaluru.',
      keywords:
        'karnataka tourism policy, karnataka tourism policy 2024, hotel subsidy karnataka, capital subsidy karnataka tourism, KTP 2024-29',
    },
  },
  {
    slug: 'andhra-pradesh',
    path: '/state-tourism-policies/andhra-pradesh',
    stateName: 'Andhra Pradesh',
    policyName: 'Andhra Pradesh Tourism Policy 2024–29',
    shortName: 'APTP 2024–29',
    notifiedDate: '2024',
    validUntil: '2029',
    grNumber: 'Tourism Policy 2024–29 (Mission 2029)',
    nodalAgency: 'Department of Tourism, Government of Andhra Pradesh',
    portal: 'AP Tourism single-window / DMO facilitation',
    officialLink: 'https://aptourism.gov.in',
    tagline: '100% stamp duty reimbursement, up to 100% SGST for 15 years & industry status for hospitality',
    overview: [
      'Andhra Pradesh Tourism Policy 2024–29 aims to position the state as a premier global tourism destination with ₹25,000 crore investment target. The policy grants industry status to tourism and hospitality, unlocking power at industrial rates and streamlined approvals.',
      'Fiscal incentives include 100% stamp duty reimbursement on land purchase/lease, waiver of land conversion charges, capital subsidy at 25% for MSMEs and 10% for large/mega projects (with caps), and SGST reimbursement up to 100% for up to 15 years based on project scale.',
      'Non-fiscal support includes single-window clearance, Destination Management Organizations (DMOs) for anchor hubs, and district-level facilitation for investor tracking.',
    ],
    callout:
      'AP offers one of India\'s longest SGST reimbursement windows — up to 15 years for qualifying projects — alongside 100% stamp duty reimbursement on tourism land transactions.',
    fiscalIncentives: [
      ['Stamp Duty', '100% reimbursement', 'On land purchase or lease for tourism projects'],
      ['Land Conversion', '100% waiver', 'Conversion charges for tourism land use'],
      ['Capital Subsidy', '25% (MSME) / 10% (large)', 'Fixed capital investment; caps per project classification'],
      ['SGST Reimbursement', 'Up to 100%', 'Up to 15 years based on project scale and category'],
      ['Electricity', 'Industrial power tariff', 'Plus 5-year electricity duty exemption'],
      ['Quality Certification', '100% reimbursement', 'Expenses for tourism quality certification'],
    ],
    zones: [
      ['MSME tourism projects', 'Small and medium tourism units', '25% capital subsidy', '100% stamp duty', '100% SGST up to 15 yrs'],
      ['Large / Mega projects', 'Above MSME thresholds', '10% capital subsidy', '100% stamp duty', 'Scaled SGST benefit'],
      ['Ultra-mega / anchor hubs', 'Circuit and DMO anchor projects', 'Negotiated package', 'Full waiver stack', 'Maximum period benefits'],
      ['Coastal & circuit tourism', 'Vizag, Araku, spiritual circuits', 'Priority facilitation', 'Land conversion waiver', 'DMO support'],
    ],
    zoneHeaders: ['Category', 'Project type', 'Capital', 'Stamp duty', 'SGST'],
    eligibleUnits: [
      { category: 'Hotels & Resorts', units: 'Star-rated, budget, boutique, and resort projects meeting investment thresholds' },
      { category: 'Homestays & Eco-tourism', units: 'Homestays, eco-lodges, rural tourism units' },
      { category: 'MICE & Convention', units: 'Convention centres, exhibition spaces, destination wedding venues' },
      { category: 'Adventure & Water Tourism', units: 'Water sports, adventure parks, cruise and houseboat tourism' },
      { category: 'Wellness & Heritage', units: 'Wellness resorts, heritage tourism, spiritual tourism infrastructure' },
    ],
    capitalRules: [
      'Register tourism project with AP Department of Tourism',
      'Provisional registration before capital expenditure where required',
      'Capital subsidy % varies by MSME vs large/mega classification',
      'SGST reimbursement period scales with project investment',
      'Claims after COD with annual compliance documentation',
    ],
    nonFiscalBenefits: [
      'Industry status for tourism and hospitality sector',
      'Single-window clearance system',
      'Destination Management Organizations (DMOs) for circuits',
      'District-level investor facilitation and progress tracking',
      'Land bank and PPP tourism project pipeline',
      'Marketing and event participation support',
    ],
    keyConditions: [
      'Tourism project registration with state tourism department',
      'Land conversion and building approvals before construction',
      'Commercial operations within policy-defined period',
      'Quality certification where mandated for category',
      'Annual audit for SGST and capital subsidy claims',
    ],
    applicationSteps: [
      { step: 1, title: 'Single-window registration', desc: 'Register project through AP Tourism single-window with DPR, land details, and unit classification.' },
      { step: 2, title: 'Stamp duty & conversion waiver', desc: 'Apply for 100% stamp duty reimbursement and land conversion charge waiver before land transaction.' },
      { step: 3, title: 'Approvals & construction', desc: 'Obtain building, environmental, and tourism NOCs; commence construction per approved plans.' },
      { step: 4, title: 'Provisional / final registration', desc: 'Secure tourism unit registration certificate to lock in policy benefits.' },
      { step: 5, title: 'COD and annual claims', desc: 'Claim capital subsidy, SGST reimbursement, and electricity benefits annually after commercial operations.' },
    ],
    stampDuty: {
      appliesTo: ['Land purchase', 'Land lease', 'Tourism project registration instruments'],
      rate: '100% reimbursement of stamp duty',
      timing: 'Apply before land transaction; reimbursement per policy schedule after COD',
    },
    fsiOrFar: {
      summary: 'FSI per local municipal UDCR; tourism parks and circuits may have dedicated planning provisions',
      note: 'Policy emphasis on stamp duty, SGST, and capital subsidy rather than statewide FSI waiver',
    },
    seo: {
      title: 'Andhra Pradesh Tourism Policy 2024–29 | Hotel Incentive Guide',
      description:
        'Andhra Pradesh Tourism Policy 2024–29 (APTP): 100% stamp duty reimbursement, capital subsidy 10–25%, SGST reimbursement up to 100% for 15 years, industry status, and single-window registration for hotels and resorts.',
      keywords:
        'andhra pradesh tourism policy, AP tourism policy, AP hotel subsidy, APTP 2024, stamp duty reimbursement AP tourism',
    },
  },
  {
    slug: 'telangana',
    path: '/state-tourism-policies/telangana',
    stateName: 'Telangana',
    policyName: 'Telangana Tourism Policy 2025–30',
    shortName: 'TTP 2025–30',
    notifiedDate: '2025',
    validUntil: '2030',
    grNumber: 'Tourism Policy 2025–30 (Assembly notification)',
    nodalAgency: 'Department of Tourism, Government of Telangana',
    portal: 'Telangana Tourism investor facilitation',
    officialLink: 'https://tourism.telangana.gov.in',
    tagline: '₹15,000 Cr investment target — GST reimbursement, capital subsidy & land conversion waivers',
    overview: [
      'Telangana Tourism Policy 2025–30 aims for ₹15,000 crore new investment, 3 lakh jobs, and top-5 state tourism ranking nationally. The policy covers luxury hospitality, MICE, rural tourism, wellness, and destination development across Hyderabad and the districts.',
      'Incentives are tiered by project size (₹10 crore to ₹500 crore) under PPP, joint venture, and equity models. Benefits include capital subsidies, GST reimbursements, and land conversion charge waivers for eligible new and expansion projects.',
      'The policy targets enhancing tourism\'s contribution to 10% of state GDP with structured support for investors committing to hospitality infrastructure outside and within the Hyderabad metropolitan region.',
    ],
    callout:
      'Project size determines incentive tier — prepare a detailed DPR with FCI breakdown before approaching the tourism department for classification.',
    fiscalIncentives: [
      ['Capital Subsidy', 'Tiered by project size', '₹10 Cr to ₹500 Cr project bands with scaled subsidy rates'],
      ['GST Reimbursement', 'Percentage of net GST paid', 'Duration and rate vary by project tier and location'],
      ['Land Conversion Charges', 'Waiver / reimbursement', 'For tourism-designated land use conversion'],
      ['Registration & Stamp Duty', 'Concessions', 'Per project tier for eligible tourism land transactions'],
      ['Employment-linked benefits', 'Additional support', 'Projects meeting job creation targets'],
    ],
    zones: [
      ['Hyderabad / HMDA', 'Capital region hospitality', 'Tiered capital + GST', 'Urban conversion rules', 'MICE, luxury hotels'],
      ['Warangal / Nizamabad circuits', 'Heritage and rural tourism', 'Enhanced rural package', 'Conversion waiver', 'Circuit development'],
      ['Adventure & eco zones', 'Identified nature destinations', 'Capital subsidy tier', 'Land facilitation', 'Eco-tourism focus'],
      ['Large PPP projects', '₹100 Cr+ developments', 'Negotiated incentive package', 'Land allocation support', 'Job-linked benefits'],
    ],
    zoneHeaders: ['Region', 'Focus', 'Capital / GST', 'Land', 'Notes'],
    eligibleUnits: [
      { category: 'Hotels & Resorts', units: 'Star-rated, business, boutique, and resort projects meeting tier thresholds' },
      { category: 'MICE & Convention', units: 'Convention centres, luxury malls with tourism components, destination venues' },
      { category: 'Rural & Farm Tourism', units: 'Farm stays, rural tourism, agro-tourism projects' },
      { category: 'Wellness & Medical Tourism', units: 'Wellness resorts and medical tourism infrastructure' },
      { category: 'Heritage & Cultural', units: 'Heritage restoration, cultural village, sound and light projects' },
    ],
    capitalRules: [
      'Project classification by investment size (₹10 Cr – ₹500 Cr bands)',
      'PPP, JV, and equity structures supported',
      'Registration with Telangana Tourism before incentive lock-in',
      'Disbursement schedule per policy after COD',
      'Expansion projects subject to incremental investment rules',
    ],
    nonFiscalBenefits: [
      'Tourism investment facilitation through state department',
      'Land bank identification for large projects',
      'Single-window approval coordination',
      'Marketing and destination branding support',
      'Job creation tracking and facilitation',
    ],
    keyConditions: [
      'Minimum investment thresholds by project tier',
      'Tourism department registration required',
      'Land conversion before construction on agricultural/non-tourism plots',
      'Commercial operations within policy timeline',
      'Annual compliance for GST and capital claims',
    ],
    applicationSteps: [
      { step: 1, title: 'Investment proposal & tier classification', desc: 'Submit DPR with FCI, employment, and location details for tier classification (₹10 Cr – ₹500 Cr bands).' },
      { step: 2, title: 'Tourism department registration', desc: 'Register project and obtain in-principle approval for incentive package.' },
      { step: 3, title: 'Land conversion & acquisition', desc: 'Complete land conversion charge waiver process and land transaction with applicable stamp duty concessions.' },
      { step: 4, title: 'Construction & approvals', desc: 'Obtain building, fire, and environmental clearances; complete construction per sanctioned plans.' },
      { step: 5, title: 'COD and reimbursement claims', desc: 'File capital subsidy and GST reimbursement claims annually after commercial operations commence.' },
    ],
    stampDuty: {
      appliesTo: ['Land purchase and lease for tourism projects'],
      rate: 'Concessions per project tier (verify current GR schedule)',
      timing: 'Apply through tourism department before land registration',
    },
    fsiOrFar: {
      summary: 'FSI per HMDA / district planning norms; no statewide tourism FSI waiver announced',
      note: 'Policy centres on fiscal incentives and investment tiers',
    },
    seo: {
      title: 'Telangana Tourism Policy 2025–30 | Hotel & Resort Incentive Guide',
      description:
        'Telangana Tourism Policy 2025–30 for hotel developers: tiered capital subsidy, GST reimbursement, land conversion waivers, and ₹15,000 Cr investment framework.',
      keywords:
        'telangana tourism policy, telangana tourism policy 2025, hotel subsidy telangana, TTP 2025-30, hyderabad tourism incentive',
    },
  },
  {
    slug: 'madhya-pradesh',
    path: '/state-tourism-policies/madhya-pradesh',
    stateName: 'Madhya Pradesh',
    policyName: 'Madhya Pradesh Tourism Policy 2025',
    shortName: 'MPTP 2025',
    notifiedDate: '2025',
    validUntil: 'Policy operative period per notification',
    grNumber: 'Tourism Department, Government of Madhya Pradesh',
    nodalAgency: 'MP Tourism Board / Department of Tourism',
    portal: 'Invest MP — invest.mp.gov.in tourism policy portal',
    officialLink: 'https://invest.mp.gov.in/policy-notifications-tourism-policy/',
    tagline: '15% capital subsidy on hotels & heritage properties, stamp duty reimbursement & single-window clearance',
    overview: [
      'Madhya Pradesh Tourism Policy 2025 promotes private investment in hotels, resorts, heritage hotels, wellness centres, MICE facilities, and adventure tourism across the state\'s wildlife, pilgrimage, and heritage circuits.',
      'Capital investment subsidy of 15% applies across categories — from standard hotels (min. 25 AC rooms, ₹2 Cr FCI) to deluxe/star hotels (min. 50 rooms, ₹10 Cr FCI) and heritage hotels (₹3 Cr+ FCI). Mega projects above ₹100 crore receive enhanced land allocation and grants up to 15–30% (capped at ₹90 crore).',
      'The policy introduces a Tourism Investment Promotion Cell under MP Tourism Board for single-window land allotment, transparent bidding on tourism land bank, and consolidated approvals.',
    ],
    callout:
      'Units receiving capital subsidy must operate for minimum 3 years from subsidy disbursement — early closure triggers pro-rata clawback of incentives.',
    fiscalIncentives: [
      ['Capital Subsidy — Standard Hotel', '15% of FCI (max ₹50 L)', 'Min. 25 AC rooms; ₹2 Cr minimum FCI'],
      ['Capital Subsidy — Deluxe/Star Hotel', '15% of FCI (max ₹5 Cr)', 'Min. 50 AC rooms; ₹10 Cr minimum FCI'],
      ['Capital Subsidy — Heritage Hotel', '15% of FCI (max ₹2 Cr)', 'Heritage assets; ₹3 Cr minimum FCI'],
      ['Capital Subsidy — Resort/Wellness', '15% of FCI (max ₹2 Cr)', 'Min. 10 rooms; ₹5 Cr minimum FCI'],
      ['Stamp Duty & Registration', 'Reimbursement', 'For new tourism projects especially heritage hotels'],
      ['Mega Projects (₹100 Cr+)', '15–30% grants', 'Land at government rates; cap ₹90 Cr for ultra-mega'],
    ],
    zones: [
      ['Urban / municipal', 'Bhopal, Indore, Gwalior, Jabalpur', '15% capital subsidy', 'Stamp duty reimbursement', 'Standard thresholds'],
      ['Heritage circuits', 'Khajuraho, Orchha, Mandu, Sanchi', 'Heritage hotel subsidy', 'Enhanced facilitation', 'Tourism land bank'],
      ['Wildlife & eco zones', 'Pachmarhi, Kanha, Bandhavgarh circuits', 'Resort/wellness subsidy', 'Remote area bonuses', 'Adventure tourism'],
      ['Mega / ultra-mega', '₹100 Cr+ investment', '15–30% capital grants', '90-year land lease', 'Up to ₹90 Cr cap'],
    ],
    zoneHeaders: ['Region', 'Coverage', 'Capital subsidy', 'Stamp duty', 'Notes'],
    eligibleUnits: [
      { category: 'Standard Hotels', units: 'Min. 25 air-conditioned lettable rooms; ₹2 Cr minimum eligible FCI' },
      { category: 'Deluxe / 3-Star+ Hotels', units: 'Min. 50 AC rooms; ₹10 Cr minimum FCI; max subsidy ₹5 Cr' },
      { category: 'Resorts & Wellness', units: 'Min. 10 rooms; wellness/Ayurveda/yoga centres; ₹5 Cr minimum FCI' },
      { category: 'Heritage Hotels', units: 'Heritage properties; ₹3 Cr minimum FCI; on proprietorship or tourism dept lease' },
      { category: 'MICE & Convention', units: '500+ seater convention centre cum hotel; ₹20 Cr minimum FCI' },
      { category: 'Expansion', units: '50%+ increase in staying capacity for existing star/deluxe/standard hotels' },
    ],
    capitalRules: [
      '15% flat capital subsidy rate across eligible categories',
      'Maximum subsidy caps vary by category (₹50 L to ₹5 Cr)',
      'Minimum FCI and room thresholds must be met',
      'Mandatory 3-year operation post-subsidy or clawback applies',
      'Annual compliance certificate required for 3 years',
      'Online application through Invest MP portal',
    ],
    nonFiscalBenefits: [
      'Tourism Investment Promotion Cell — single-window clearance',
      'Tourism land bank with transparent e-tendering',
      '1,000+ hectares identified for hotels, resorts, golf, caravan parks',
      'Heritage property lease facilitation',
      'Women and tribal entrepreneur additional support',
      'Consolidated environmental, building, and forest approvals',
    ],
    keyConditions: [
      'Register on Invest MP and MP Tourism Board portal',
      'Meet minimum room count and FCI thresholds by category',
      'Obtain MoT certification where required for star category',
      'Operate unit for minimum 3 years after receiving subsidy',
      'Mega projects subject to separate bidding and land allotment process',
    ],
    applicationSteps: [
      { step: 1, title: 'Invest MP registration', desc: 'Register on invest.mp.gov.in and classify project under tourism policy categories with DPR and FCI breakdown.' },
      { step: 2, title: 'Land allotment or acquisition', desc: 'For tourism land bank parcels, participate in e-tender; otherwise acquire private land with stamp duty reimbursement application.' },
      { step: 3, title: 'Approvals via promotion cell', desc: 'Tourism Investment Promotion Cell coordinates building, environmental, and forest clearances.' },
      { step: 4, title: 'Construction & MoT certification', desc: 'Complete construction; obtain star/category certification from Ministry of Tourism if applicable.' },
      { step: 5, title: 'Subsidy claim after COD', desc: 'File capital subsidy claim with invoices, bank statements, and CA certification; maintain 3-year operation commitment.' },
    ],
    stampDuty: {
      appliesTo: ['Land purchase', 'Lease registration', 'Mortgage for tourism finance'],
      rate: 'Reimbursement of stamp duty and registration charges',
      timing: 'Claim through online application after meeting policy conditions',
    },
    fsiOrFar: {
      summary: 'FSI per local municipal development plans; no statewide tourism FSI waiver',
      note: 'Mega projects may negotiate planning concessions as part of land allotment package',
    },
    seo: {
      title: 'Madhya Pradesh Tourism Policy 2025 | Hotel Capital Subsidy Guide',
      description:
        'Madhya Pradesh Tourism Policy 2025: 15% capital subsidy for hotels and heritage properties, stamp duty reimbursement, mega project grants, Invest MP application process, and 3-year compliance rules.',
      keywords:
        'madhya pradesh tourism policy, MP tourism policy 2025, MP hotel subsidy, capital subsidy MP tourism, invest MP tourism policy',
    },
  },
];

export const MAHARASHTRA_STATE_ENTRY = {
  slug: 'maharashtra',
  path: '/maharashtra-tourism-policy-2024',
  stateName: 'Maharashtra',
  policyName: 'Maharashtra Tourism Policy 2024',
  shortName: 'MTP 2024',
  tagline: '23 fiscal + 13 non-fiscal incentives — capital subsidy, stamp duty, SGST, FSI & zones A/B/C/STZ',
  highlight: '20% capital · 100% stamp duty (Zone C) · 100% SGST',
};

export function getStateBySlug(slug) {
  const state = STATE_POLICIES.find((s) => s.slug === slug);
  return state ? enrichStatePolicy(state) : undefined;
}

export function getAllStateEntries() {
  return [
    MAHARASHTRA_STATE_ENTRY,
    ...STATE_POLICIES.map((s) => ({
      slug: s.slug,
      path: s.path,
      stateName: s.stateName,
      policyName: s.policyName,
      shortName: s.shortName,
      tagline: s.tagline,
      highlight: s.fiscalIncentives[0]?.[1] ?? 'See guide',
    })),
  ];
}
