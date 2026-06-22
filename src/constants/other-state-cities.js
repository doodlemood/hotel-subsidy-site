/** Hotel subsidy city guides — Gujarat, Rajasthan, Karnataka, AP, Telangana, MP */

const sharedFields = (stateId, stateName, policyPath, policyShortName) => ({
  stateId,
  stateName,
  policyPath,
  policyShortName,
});

export const OTHER_STATE_CITIES = [
  {
    ...sharedFields('gujarat', 'Gujarat', '/state-tourism-policies/gujarat', 'GTP 2021–25'),
    slug: 'ahmedabad',
    path: '/hotel-subsidy-ahmedabad',
    name: 'Ahmedabad',
    categoryLabel: 'Municipal corporation — urban hotel',
    tagline: 'GTP 2021–25 — capital subsidy, stamp duty reimbursement & 5% interest subvention',
    description:
      'Hotel subsidy guide for Ahmedabad under Gujarat Tourism Policy 2021–25. Capital investment subsidy, stamp duty reimbursement, electricity duty exemption, and MoT certification for hotels and resorts in municipal corporation areas.',
    keywords:
      'hotel subsidy ahmedabad, gujarat tourism policy ahmedabad, capital subsidy hotel gujarat, stamp duty reimbursement ahmedabad hotel, GTP ahmedabad',
    highlights: [
      '15–20% capital subsidy on eligible FCI (destination-dependent)',
      '100% stamp duty reimbursement on first land transaction (eligible destinations)',
      '5% interest subvention on term loans — up to ₹25 lakh/year for 5 years',
      'Strong MICE, business travel, and heritage tourism demand',
    ],
    districts: ['Ahmedabad Municipal Corporation', 'Gandhinagar fringe', 'SG Highway corridor'],
    incentiveRows: [
      ['Capital subsidy', '15–20% of FCI', 'Priority destinations up to 20%; verify annexure list'],
      ['Stamp duty', '100% reimbursement', 'First sale/lease during policy period; after COD'],
      ['Interest subvention', 'Up to 5%', 'Max ₹25 lakh p.a. × 5 years in municipal areas'],
      ['Electricity duty', '100% exemption', '5 years from commercial operations'],
    ],
    developmentNotes:
      'Hotels governed by UD&UHD Regulations for Hotels — FSI, setbacks, and height per urban development rules. Register with Gujarat Tourism and confirm destination category before land acquisition.',
    investmentContext:
      'Ahmedabad combines Gujarat\'s largest business travel market with heritage tourism (Old City, Sabarmati). Stamp duty on a ₹15 Cr land parcel at ~6% fully reimbursed saves ~₹90 lakh if destination eligibility is confirmed pre-purchase.',
    opportunities: [
      'Business hotels near SG Highway, GIFT City, and airport corridor',
      'Heritage boutique hotels in walled city fringe',
      'MICE and convention hotels in Prahlad Nagar / Vastrapur',
      'Medical tourism hotels near healthcare hubs',
    ],
    challenges: [
      'High Priority Destination status required for maximum capital/stamp package',
      'MoT category certification mandatory for hotel projects',
      'Urban FSI not a blanket tourism waiver',
    ],
    calculatorStateId: 'gujarat',
    calculatorZoneId: 'municipal',
  },
  {
    ...sharedFields('gujarat', 'Gujarat', '/state-tourism-policies/gujarat', 'GTP 2021–25'),
    slug: 'surat',
    path: '/hotel-subsidy-surat',
    name: 'Surat',
    categoryLabel: 'Municipal corporation — diamond & textile hub',
    tagline: 'Gujarat tourism incentives for hotels in Surat municipal area',
    description:
      'Hotel and resort subsidy guide for Surat under Gujarat Tourism Policy 2021–25. Capital subsidy, stamp duty reimbursement, and electricity duty benefits for eligible tourism units.',
    keywords:
      'hotel subsidy surat, gujarat tourism policy surat, hotel capital subsidy surat, stamp duty surat tourism',
    highlights: [
      'Growing business hotel demand from diamond, textile, and port-linked trade',
      'Gujarat Tourism registration + MoT certification pathway',
      'Interest subvention available in municipal corporation areas',
      'Gateway to Dang, Saputara, and south Gujarat leisure circuits',
    ],
    districts: ['Surat Municipal Corporation', 'Dumas coast', 'Hazira industrial belt'],
    incentiveRows: [
      ['Capital subsidy', '15–20% of FCI', 'Subject to High Priority Destination classification'],
      ['Stamp duty', '100% reimbursement', 'First transaction; claimed after COD'],
      ['Electricity duty', '100% exemption', '5 years post-COD'],
      ['Interest subvention', 'Up to 5%', 'Municipal corporation areas'],
    ],
    developmentNotes:
      'Coastal and industrial-adjacent hotel projects may face additional CRZ and environmental clearances. Confirm tourism destination eligibility with TCGL before land commitment.',
    investmentContext:
      'Surat offers lower land costs than Ahmedabad with strong corporate occupancy. Policy benefits are destination-dependent — early Gujarat Tourism engagement is critical.',
    opportunities: [
      'Business hotels near Ring Road and VIP Road',
      'Coastal resort concepts near Dumas (subject to CRZ)',
      'Budget hotels serving Hazira and port industrial visitors',
      'Weekend leisure feeder for Saputara hill station',
    ],
    challenges: [
      'Leisure tourism volume lower than Ahmedabad',
      'Destination annexure eligibility must be verified',
      'Coastal regulation for beach-facing projects',
    ],
    calculatorStateId: 'gujarat',
    calculatorZoneId: 'municipal',
  },
  {
    ...sharedFields('gujarat', 'Gujarat', '/state-tourism-policies/gujarat', 'GTP 2021–25'),
    slug: 'kutch',
    path: '/hotel-subsidy-kutch',
    name: 'Kutch',
    categoryLabel: 'High Priority Tourism Destination',
    tagline: 'Maximum GTP package — 20% capital, 100% stamp duty & priority destination rates',
    description:
      'Hotel and resort subsidy guide for Kutch (Rann of Kutch, Bhuj, Mandvi) under Gujarat Tourism Policy. High Priority Destination rates — strongest capital and stamp duty package in Gujarat.',
    keywords:
      'hotel subsidy kutch, rann of kutch resort subsidy, gujarat tourism policy kutch, bhuj hotel incentive, statue of unity hotel subsidy',
    highlights: [
      '20% capital subsidy in High Priority Tourism Destinations',
      '100% stamp duty & registration fee reimbursement',
      'Rann Utsav and Statue of Unity circuit tourism demand',
      '5-year electricity duty exemption',
    ],
    districts: ['Bhuj', 'Mandvi', 'Dhordo (Rann)', 'Statue of Unity circuit', 'Gandhidham'],
    incentiveRows: [
      ['Capital subsidy', '20% of FCI', 'High Priority Destination maximum rate'],
      ['Stamp duty', '100% reimbursement', 'First land transaction during policy period'],
      ['Electricity duty', '100% exemption', '5 years from COD'],
      ['Interest subvention', 'Up to 5%', 'Where applicable per GTP tables'],
    ],
    developmentNotes:
      'Kutch and Statue of Unity circuit are among Gujarat\'s priority tourism destinations — confirm specific site classification in the policy annexure before purchase.',
    investmentContext:
      'Kutch offers Gujarat\'s best policy rates with growing festival and eco-tourism demand. Land costs remain moderate vs Ahmedabad; full stamp duty reimbursement on a ₹5 Cr parcel saves ~₹30 lakh.',
    opportunities: [
      'Rann Utsav seasonal resort and tent cities',
      'Boutique stays near White Rann and Hodka',
      'Mandvi beach resorts',
      'Statue of Unity circuit hotels and homestays',
    ],
    challenges: [
      'Seasonal occupancy around Rann festival calendar',
      'Remote logistics and water infrastructure',
      'Verify exact annexure destination status per plot',
    ],
    calculatorStateId: 'gujarat',
    calculatorZoneId: 'priority',
  },
  {
    ...sharedFields('gujarat', 'Gujarat', '/state-tourism-policies/gujarat', 'GTP 2021–25'),
    slug: 'vadodara',
    path: '/hotel-subsidy-vadodara',
    name: 'Vadodara',
    categoryLabel: 'Municipal corporation — cultural & business hub',
    tagline: 'GTP 2021–25 capital subsidy, stamp duty reimbursement & interest subvention',
    description:
      'Hotel subsidy guide for Vadodara under Gujarat Tourism Policy 2021–25. Laxmi Vilas Palace circuit, business travel, and cultural tourism with capital subsidy and stamp duty benefits.',
    keywords:
      'hotel subsidy vadodara, gujarat tourism policy vadodara, baroda hotel incentive, GTP vadodara capital subsidy',
    highlights: [
      '15–20% capital subsidy (destination-dependent)',
      'Interest subvention in municipal corporation areas',
      'Strong cultural tourism around palace and museum circuit',
      'Lower land costs than Ahmedabad with growing corporate demand',
    ],
    districts: ['Vadodara Municipal Corporation', 'Akota', 'Fatehgunj', 'Alkapuri'],
    incentiveRows: [
      ['Capital subsidy', '15–20% of FCI', 'Verify High Priority Destination status'],
      ['Stamp duty', '100% reimbursement', 'First transaction after COD if eligible'],
      ['Electricity duty', '100% exemption', '5 years post-COD'],
      ['Interest subvention', 'Up to 5%', 'Municipal areas — max ₹25 lakh p.a.'],
    ],
    developmentNotes:
      'Confirm annexure destination classification before land purchase. MoT category certification required for hotel capital subsidy claims.',
    investmentContext:
      'Vadodara offers a balanced business-leisure market with moderate land costs. Early Gujarat Tourism registration protects stamp duty reimbursement eligibility.',
    opportunities: [
      'Business hotels near Sayajigunj and airport corridor',
      'Boutique heritage hotels near palace precinct',
      'MICE hotels serving MSU and corporate belt',
      'Weekend leisure feeder for Champaner-Pavagadh',
    ],
    challenges: [
      'Destination annexure status must be verified per plot',
      'Leisure volume lower than Ahmedabad',
      'Urban FSI per UD&UHD hotel regulations',
    ],
    calculatorStateId: 'gujarat',
    calculatorZoneId: 'municipal',
  },
  {
    ...sharedFields('gujarat', 'Gujarat', '/state-tourism-policies/gujarat', 'GTP 2021–25'),
    slug: 'dwarka',
    path: '/hotel-subsidy-dwarka',
    name: 'Dwarka',
    categoryLabel: 'High Priority Tourism Destination — pilgrimage circuit',
    tagline: 'Maximum GTP package — 20% capital & 100% stamp duty on pilgrimage circuit',
    description:
      'Hotel and hospitality subsidy guide for Dwarka under Gujarat Tourism Policy. High Priority Destination rates for pilgrimage tourism and coastal resort concepts.',
    keywords:
      'hotel subsidy dwarka, dwarka tourism policy gujarat, pilgrimage hotel incentive dwarka, GTP dwarka stamp duty',
    highlights: [
      '20% capital subsidy in High Priority Tourism Destinations',
      '100% stamp duty reimbursement on first land transaction',
      'Year-round pilgrimage tourism demand',
      '5-year electricity duty exemption',
    ],
    districts: ['Dwarka', 'Okha coast', 'Beyt Dwarka ferry circuit', 'Devbhumi Dwarka district'],
    incentiveRows: [
      ['Capital subsidy', '20% of FCI', 'High Priority Destination maximum'],
      ['Stamp duty', '100% reimbursement', 'First sale/lease during policy period'],
      ['Electricity duty', '100% exemption', '5 years from COD'],
      ['Interest subvention', 'Up to 5%', 'Where applicable per GTP'],
    ],
    developmentNotes:
      'Pilgrimage seasonality creates peak demand patterns. Coastal and temple-proximity projects may require religious trust and CRZ clearances.',
    investmentContext:
      'Dwarka qualifies for Gujarat\'s strongest incentive package. Full stamp duty reimbursement on a ₹6 Cr land parcel saves ~₹36 lakh at typical rates.',
    opportunities: [
      'Mid-scale hotels serving temple pilgrims',
      'Coastal resorts on Okha-Dwarka belt',
      'Premium pilgrimage hospitality for religious tour groups',
      'Ferry-linked Beyt Dwarka resort concepts',
    ],
    challenges: [
      'Seasonal occupancy around festival calendar',
      'Temple buffer zone restrictions',
      'Water and coastal regulation for beach projects',
    ],
    calculatorStateId: 'gujarat',
    calculatorZoneId: 'priority',
  },
  {
    ...sharedFields('rajasthan', 'Rajasthan', '/state-tourism-policies/rajasthan', 'RTUP 2025'),
    slug: 'jaipur',
    path: '/hotel-subsidy-jaipur',
    name: 'Jaipur',
    categoryLabel: 'Category 1 — developed urban tourism centre',
    tagline: 'RTUP 2025 + RIPS — 75% stamp duty, double FAR & capital or SGST benefits',
    description:
      'Hotel subsidy guide for Jaipur under Rajasthan Tourism Unit Policy 2025 and RIPS 2024. Heritage hotels, business hotels, and resorts — stamp duty relief, double FAR, and RIPS-linked fiscal benefits.',
    keywords:
      'hotel subsidy jaipur, rajasthan tourism policy jaipur, RTUP jaipur hotel, heritage hotel jaipur subsidy, stamp duty exemption jaipur hotel',
    highlights: [
      '75% stamp duty exemption + 25% reimbursement on eligible land',
      'Double FAR (4.0) without betterment levy',
      'RIPS Option I: 75% SGST reimbursement OR Option II: 10–20% capital subsidy',
      'India\'s top heritage and wedding destination market',
    ],
    districts: ['Jaipur Municipal Corporation', 'Amer', 'Tonk Road corridor', 'Airport zone'],
    incentiveRows: [
      ['Stamp duty', '75% exemption + 25% reimbursement', 'On eligible tourism land transactions'],
      ['FAR', 'Double (4.0)', 'Without betterment levy for eligible units'],
      ['Capital / SGST', '10% capital or 75% SGST', 'Elect one RIPS track — not both'],
      ['Conversion charges', '100% exemption', 'Land use conversion relief'],
    ],
    developmentNotes:
      'Heritage hotels in forts, palaces, and havelis (pre-1950) have dedicated RTUP thresholds. New construction capped at 50% of built-up area with architecture preservation rules.',
    investmentContext:
      'Jaipur combines Rajasthan\'s strongest leisure demand with Category 1 RTUP benefits. Double FAR materially improves room counts on constrained urban plots — often worth more than capital subsidy alone on premium sites.',
    opportunities: [
      'Heritage haveli and palace hotel conversions',
      'Wedding and destination venue resorts',
      'Business hotels near MI Road, C-Scheme, and airport',
      'Boutique properties in walled city fringe',
    ],
    challenges: [
      'Heritage clearance and HADA regulations',
      'Must choose capital vs SGST track under RIPS',
      'RTUP registration before claiming RIPS benefits',
    ],
    calculatorStateId: 'rajasthan',
    calculatorZoneId: 'cat1',
  },
  {
    ...sharedFields('rajasthan', 'Rajasthan', '/state-tourism-policies/rajasthan', 'RTUP 2025'),
    slug: 'udaipur',
    path: '/hotel-subsidy-udaipur',
    name: 'Udaipur',
    categoryLabel: 'Category 1 — lake city & heritage tourism',
    tagline: 'Palace hotels, lake resorts & RTUP stamp duty + FAR benefits',
    description:
      'Hotel and resort subsidy guide for Udaipur under RTUP 2025. Lake-view resorts, palace hotels, and heritage properties — Rajasthan stamp duty, double FAR, and RIPS fiscal package.',
    keywords:
      'hotel subsidy udaipur, rajasthan tourism policy udaipur, lake resort subsidy udaipur, palace hotel udaipur RTUP, heritage hotel udaipur',
    highlights: [
      '75% stamp duty relief on tourism land transactions',
      'Double FAR for eligible tourism units',
      'Global destination wedding and luxury leisure market',
      'Heritage hotel provisions for historic properties',
    ],
    districts: ['Udaipur Municipal Corporation', 'Lake Pichola fringe', 'Nathdwara corridor'],
    incentiveRows: [
      ['Stamp duty', '75% exemption + 25% reimbursement', 'Eligible RTUP-registered units'],
      ['FAR', 'Double (4.0)', 'No betterment levy'],
      ['Capital / SGST', '10% or 75% SGST', 'RIPS election required'],
      ['Industrial power tariff', 'Available', 'For registered tourism units'],
    ],
    developmentNotes:
      'Lake-facing and hillside projects require environmental and heritage sensitivity clearances. Verify lake buffer zone regulations before land purchase.',
    investmentContext:
      'Udaipur commands premium ADR — SGST reimbursement track often suits high-room-rate palace hotels; capital subsidy may suit new-build resorts with high FCI.',
    opportunities: [
      'Palace and lake-view luxury resorts',
      'Destination wedding venues',
      'Heritage haveli conversions in old city',
      'Wellness and retreat properties in Aravalli fringe',
    ],
    challenges: [
      'High land cost near lakes and old city',
      'Environmental norms for lake zone',
      'Heritage architecture compliance',
    ],
    calculatorStateId: 'rajasthan',
    calculatorZoneId: 'cat1',
  },
  {
    ...sharedFields('rajasthan', 'Rajasthan', '/state-tourism-policies/rajasthan', 'RTUP 2025'),
    slug: 'jodhpur',
    path: '/hotel-subsidy-jodhpur',
    name: 'Jodhpur',
    categoryLabel: 'Category 2 — heritage & desert circuit',
    tagline: 'Fort, palace & desert resort incentives under RTUP 2025',
    description:
      'Hotel subsidy guide for Jodhpur under Rajasthan Tourism Unit Policy 2025. Blue City heritage hotels, desert camps, and resorts — enhanced Category 2 capital rates and stamp duty benefits.',
    keywords:
      'hotel subsidy jodhpur, rajasthan tourism policy jodhpur, desert resort subsidy jodhpur, heritage hotel jodhpur, RTUP jodhpur',
    highlights: [
      'Category 2 — up to 15% capital subsidy via RIPS Option II',
      '75% stamp duty exemption on eligible transactions',
      'Mehrangarh fort circuit and Thar desert tourism',
      'Lower land costs than Jaipur/Udaipur with rising demand',
    ],
    districts: ['Jodhpur Municipal Corporation', 'Osian', 'Bishnoi villages', 'Desert circuit'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 15%', 'Category 2 areas via RIPS'],
      ['Stamp duty', '75% exemption + reimbursement balance', 'RTUP-registered units'],
      ['FAR', 'Double (4.0)', 'Without betterment levy'],
      ['SGST alternative', '75% for 10 years', 'RIPS Option I if elected'],
    ],
    developmentNotes:
      'Desert camp and tented accommodation projects have distinct RTUP categories. Fort and palace heritage conversions follow pre-1950 building rules.',
    investmentContext:
      'Jodhpur offers Category 2 enhanced capital rates vs Jaipur while land remains 30–40% cheaper. Desert resort concepts benefit from both stamp duty relief and lower land basis.',
    opportunities: [
      'Heritage hotels near Mehrangarh and old blue city',
      'Desert luxury camps in Osian and Khimsar fringe',
      'Boutique riads and haveli stays',
      'Adventure and safari tourism lodges',
    ],
    challenges: [
      'Water scarcity planning for desert properties',
      'Seasonal heat impact on summer occupancy',
      'Category classification affects capital rate',
    ],
    calculatorStateId: 'rajasthan',
    calculatorZoneId: 'cat2',
  },
  {
    ...sharedFields('rajasthan', 'Rajasthan', '/state-tourism-policies/rajasthan', 'RTUP 2025'),
    slug: 'jaisalmer',
    path: '/hotel-subsidy-jaisalmer',
    name: 'Jaisalmer',
    categoryLabel: 'Category 2 — desert & golden fort circuit',
    tagline: 'Golden Fort desert camps & heritage havelis — RTUP Category 2 incentives',
    description:
      'Hotel and desert camp subsidy guide for Jaisalmer under Rajasthan Tourism Unit Policy 2025. Golden Fort circuit, Sam sand dunes, and heritage haveli conversions with stamp duty relief and RIPS benefits.',
    keywords:
      'hotel subsidy jaisalmer, desert camp subsidy rajasthan, jaisalmer tourism policy, golden fort hotel incentive, RTUP jaisalmer',
    highlights: [
      'Category 2 — up to 15% capital subsidy via RIPS Option II',
      '75% stamp duty exemption on eligible land transactions',
      'Sam dunes and desert luxury camp tourism demand',
      'Heritage haveli conversions in walled city fringe',
    ],
    districts: ['Jaisalmer Municipal Corporation', 'Sam sand dunes', 'Khuri', 'Desert National Park fringe'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 15%', 'Category 2 via RIPS Option II'],
      ['Stamp duty', '75% exemption + reimbursement', 'RTUP-registered units'],
      ['FAR', 'Double (4.0)', 'Without betterment levy'],
      ['Desert camps', 'RTUP category', 'Verify tented accommodation rules'],
    ],
    developmentNotes:
      'Desert camp projects require water and waste management plans. Heritage havelis within the fort may face conservation restrictions — confirm Rajasthan Heritage Policy applicability.',
    investmentContext:
      'Jaisalmer combines Category 2 capital rates with strong international desert tourism demand. Stamp duty relief on a ₹8 Cr land parcel saves ₹30–45 lakh when structured before purchase.',
    opportunities: [
      'Luxury desert camps at Sam and Khuri',
      'Heritage boutique hotels in haveli belt',
      'Fort-view properties and rooftop dining concepts',
      'Adventure tourism lodges near Desert National Park',
    ],
    challenges: [
      'Water scarcity and seasonal infrastructure',
      'Peak season concentration (Oct–Mar)',
      'Heritage zone building restrictions near fort',
    ],
    calculatorStateId: 'rajasthan',
    calculatorZoneId: 'cat2',
  },
  {
    ...sharedFields('rajasthan', 'Rajasthan', '/state-tourism-policies/rajasthan', 'RTUP 2025'),
    slug: 'bikaner',
    path: '/hotel-subsidy-bikaner',
    name: 'Bikaner',
    categoryLabel: 'Category 2 — Shekhawati & desert circuit',
    tagline: 'Palace hotels & haveli belt — RTUP stamp duty and double FAR',
    description:
      'Hotel subsidy guide for Bikaner under RTUP 2025. Junagarh Fort circuit, Shekhawati haveli tourism, and desert resort development with RIPS capital or SGST election.',
    keywords:
      'hotel subsidy bikaner, bikaner tourism policy, haveli hotel bikaner subsidy, palace hotel rajasthan RTUP, bikaner desert resort',
    highlights: [
      'Category 2 enhanced capital rates vs Category 1',
      'Strong heritage haveli and palace conversion potential',
      'Lower land costs than Jaipur with rising domestic tourism',
      'Gateway to Shekhawati fresco haveli circuit',
    ],
    districts: ['Bikaner Municipal Corporation', 'Junagarh Fort area', 'Lalgarh Palace fringe', 'Karni Singh Stadium belt'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 15%', 'Category 2 — RIPS Option II'],
      ['Stamp duty', '75% exemption', 'On eligible transactions'],
      ['Heritage hotels', 'Modified thresholds', 'Pre-1950 buildings — see heritage guide'],
      ['SGST alternative', '75% for 10 years', 'RIPS Option I if elected'],
    ],
    developmentNotes:
      'Palace and haveli conversions may qualify for heritage hotel category with modified FCI minimums. Register RTUP intent before land acquisition for stamp duty benefits.',
    investmentContext:
      'Bikaner suits mid-scale heritage boutique investments. Combine with our heritage hotel guide for palace conversion feasibility.',
    opportunities: [
      'Junagarh Fort precinct boutique hotels',
      'Lalgarh Palace heritage conversions',
      'Shekhawati haveli boutique stays',
      'Desert resort concepts on city outskirts',
    ],
    challenges: [
      'Smaller MICE and corporate market than Jaipur',
      'Summer heat limits year-round occupancy',
      'Heritage certification timeline for old buildings',
    ],
    calculatorStateId: 'rajasthan',
    calculatorZoneId: 'cat2',
  },
  {
    path: '/hotel-subsidy-bengaluru',
    name: 'Bengaluru',
    categoryLabel: 'Bengaluru Urban / BBMP — reduced capital rates',
    tagline: 'KTP 2024–29 — partial stamp duty relief & MICE-focused tourism incentives',
    description:
      'Hotel subsidy guide for Bengaluru under Karnataka Tourism Policy 2024–29. BBMP-area capital subsidy rates, stamp duty exemptions, and registration for business hotels, MICE, and serviced apartments.',
    keywords:
      'hotel subsidy bengaluru, karnataka tourism policy bangalore, hotel capital subsidy BBMP, bengaluru tourism incentive KTP',
    highlights: [
      'Reduced capital subsidy rates inside Bengaluru Urban vs rest of state',
      'Stamp duty and registration charge exemptions on eligible documents',
      'India\'s largest tech-corporate hotel market',
      'MICE, convention, and extended-stay demand',
    ],
    districts: ['BBMP', 'Electronic City', 'Whitefield', 'Hebbal / airport corridor'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 12% of FCI', 'BBMP / Bengaluru Urban — cap ₹5 Cr'],
      ['Stamp duty', '50% exemption', 'Land and loan documents per policy'],
      ['Land conversion', 'Reimbursement', 'For expanding tourism projects'],
      ['Registration charges', 'Exempted', 'Eligible land/loan instruments'],
    ],
    developmentNotes:
      'Projects outside Bengaluru Urban district qualify for up to 25% capital subsidy — verify BBMP boundary before site selection if capital subsidy is the primary driver.',
    investmentContext:
      'Bengaluru trades maximum capital rate for market depth. Corporate ADR and occupancy often outweigh the +13% capital gap vs rest-of-Karnataka on IRR — but stamp duty savings still apply.',
    opportunities: [
      'Business hotels in ORR, Whitefield, and Manyata corridors',
      'MICE and convention centres',
      'Serviced apartments and extended-stay',
      'Boutique hotels in Indiranagar and Koramangala',
    ],
    challenges: [
      'Lower capital subsidy than outside Bengaluru Urban',
      'High land and construction costs',
      'Competitive hotel supply in core micro-markets',
    ],
    calculatorStateId: 'karnataka',
    calculatorZoneId: 'bbmp',
  },
  {
    ...sharedFields('karnataka', 'Karnataka', '/state-tourism-policies/karnataka', 'KTP 2024–29'),
    slug: 'mysuru',
    path: '/hotel-subsidy-mysuru',
    name: 'Mysuru',
    categoryLabel: 'Outside Bengaluru Urban — full capital package',
    tagline: 'Up to 25% capital subsidy (₹10 Cr cap) & stamp duty exemption',
    description:
      'Hotel and resort subsidy guide for Mysuru under Karnataka Tourism Policy 2024–29. Full 25% capital subsidy outside Bengaluru Urban, heritage tourism, and palace circuit opportunities.',
    keywords:
      'hotel subsidy mysuru, karnataka tourism policy mysore, resort subsidy mysuru, capital subsidy hotel karnataka mysuru',
    highlights: [
      'Up to 25% capital subsidy — cap ₹10 Cr',
      '100% stamp duty exemption on eligible land documents',
      'Heritage city with palace, yoga, and wellness tourism',
      'Lower land costs than Bengaluru with strong leisure demand',
    ],
    districts: ['Mysuru City Corporation', 'Srirangapatna', 'Nanjangud', 'Kabini fringe'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 25% of FCI', 'Cap ₹10 Cr — outside Bengaluru Urban'],
      ['Stamp duty', '100% exemption', 'Land sale/lease and loan documents'],
      ['Land conversion fee', 'Reimbursement', 'Tourism project conversion'],
      ['Additional subsidy', '+5% possible', 'Priority entrepreneurs in Kalyana/Kittur regions'],
    ],
    developmentNotes:
      'Register with Karnataka Tourism Investment Facilitation Cell. Heritage zone regulations apply near palace and core heritage precincts.',
    investmentContext:
      'Mysuru is among Karnataka\'s best policy-value markets — 25% capital on a ₹40 Cr FCI project yields up to ₹10 Cr subsidy cap vs 12% in Bengaluru on the same project.',
    opportunities: [
      'Heritage boutique hotels near palace precinct',
      'Wellness and yoga retreat resorts',
      'Kabini and Bandipur fringe jungle lodges',
      'Budget and mid-scale hotels on Bangalore-Mysore highway',
    ],
    challenges: [
      'Heritage zone building restrictions in core areas',
      'Seasonal demand peaks during Dasara',
      'Must register before capital expenditure',
    ],
    calculatorStateId: 'karnataka',
    calculatorZoneId: 'outside_blr',
  },
  {
    ...sharedFields('karnataka', 'Karnataka', '/state-tourism-policies/karnataka', 'KTP 2024–29'),
    slug: 'mangaluru',
    path: '/hotel-subsidy-mangaluru',
    name: 'Mangaluru',
    categoryLabel: 'Coastal Karnataka — full KTP incentive package',
    tagline: '25% capital subsidy, stamp duty exemption & coastal resort opportunities',
    description:
      'Hotel and beach resort subsidy guide for Mangaluru (Mangalore) under Karnataka Tourism Policy 2024–29. Coastal tourism, port-linked business travel, and full outside-Bengaluru capital rates.',
    keywords:
      'hotel subsidy mangaluru, mangalore resort subsidy, karnataka tourism policy coastal, beach resort subsidy karnataka',
    highlights: [
      '25% capital subsidy outside Bengaluru Urban (cap ₹10 Cr)',
      'Stamp duty and registration exemptions',
      'Coastal and pilgrimage (Dharmasthala, Udupi) tourism circuits',
      'Port, education, and medical tourism demand drivers',
    ],
    districts: ['Mangaluru City Corporation', 'Udupi', 'Manipal', 'Coastal highway belt'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 25% of FCI', 'Cap ₹10 Cr'],
      ['Stamp duty', '100% exemption', 'Eligible land and loan documents'],
      ['Land conversion', 'Reimbursement', 'Tourism land use conversion'],
      ['Interest subsidy', 'Available', 'Per policy category tables'],
    ],
    developmentNotes:
      'Coastal Regulation Zone (CRZ) applies to beach-facing projects. Factor environmental clearance timelines into project schedule.',
    investmentContext:
      'Mangaluru offers Karnataka\'s coastal policy package with land costs well below Bengaluru. Combined 25% capital and stamp exemption supports beach resort feasibility.',
    opportunities: [
      'Beach resorts on Surathkal and Ullal coast (CRZ permitting)',
      'Business hotels near port and industrial belt',
      'Pilgrimage circuit hotels (Udupi, Dharmasthala access)',
      'Medical tourism near Manipal health city',
    ],
    challenges: [
      'CRZ restrictions on beachfront land',
      'Monsoon season occupancy dip',
      'Connectivity vs Bengaluru hub markets',
    ],
    calculatorStateId: 'karnataka',
    calculatorZoneId: 'outside_blr',
  },
  {
    ...sharedFields('karnataka', 'Karnataka', '/state-tourism-policies/karnataka', 'KTP 2024–29'),
    slug: 'hampi',
    path: '/hotel-subsidy-hampi',
    name: 'Hampi',
    categoryLabel: 'UNESCO heritage circuit — outside Bengaluru Urban',
    tagline: 'Up to 25% capital subsidy (₹10 Cr cap) for heritage tourism hotels',
    description:
      'Hotel and resort subsidy guide for Hampi under Karnataka Tourism Policy 2024–29. UNESCO World Heritage tourism, full 25% capital subsidy outside Bengaluru Urban, and stamp duty exemption for heritage circuit hospitality.',
    keywords:
      'hotel subsidy hampi, hampi resort subsidy, karnataka tourism policy hampi, heritage hotel subsidy karnataka, UNESCO tourism hotel karnataka',
    highlights: [
      'Up to 25% capital subsidy — cap ₹10 Cr (outside Bengaluru Urban)',
      '100% stamp duty exemption on eligible land documents',
      'UNESCO World Heritage Site tourism demand',
      'Heritage zone regulations near protected monuments',
    ],
    districts: ['Hospet', 'Hampi core zone fringe', 'Kamlapur', 'Tungabhadra river belt'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 25% of FCI', 'Cap ₹10 Cr — outside Bengaluru Urban'],
      ['Stamp duty', '100% exemption', 'Land sale/lease and loan documents'],
      ['Land conversion fee', 'Reimbursement', 'Tourism project conversion'],
      ['Additional subsidy', '+5% possible', 'Priority entrepreneurs in Kalyana/Kittur regions'],
    ],
    developmentNotes:
      'ASI and heritage buffer zone norms restrict height and built form near core monuments. Register with Karnataka Tourism Investment Facilitation Cell before land acquisition.',
    investmentContext:
      'Hampi\'s policy package matches Mysuru — 25% capital on eligible FCI with land costs well below Bengaluru. Heritage boutique and eco-resort formats suit the UNESCO circuit.',
    opportunities: [
      'Heritage boutique hotels in Hospet gateway',
      'Eco-resorts on Tungabhadra river belt',
      'Budget lodges for backpacker and pilgrimage tourism',
      'Wellness retreats in Vijayanagara countryside',
    ],
    challenges: [
      'ASI buffer zone building restrictions',
      'Seasonal demand peaks Oct–Feb',
      'Infrastructure vs tier-1 city standards',
    ],
    calculatorStateId: 'karnataka',
    calculatorZoneId: 'outside_blr',
  },
  {
    ...sharedFields('karnataka', 'Karnataka', '/state-tourism-policies/karnataka', 'KTP 2024–29'),
    slug: 'hubballi',
    path: '/hotel-subsidy-hubballi',
    name: 'Hubballi',
    categoryLabel: 'North Karnataka hub — outside Bengaluru Urban',
    tagline: '25% capital subsidy, stamp duty exemption & highway tourism gateway',
    description:
      'Hotel subsidy guide for Hubballi-Dharwad under Karnataka Tourism Policy 2024–29. North Karnataka business hub, full outside-Bengaluru capital rates, and stamp duty exemption for tourism hotels.',
    keywords:
      'hotel subsidy hubballi, hubli hotel subsidy karnataka, KTP north karnataka hotel, dharwad tourism incentive',
    highlights: [
      '25% capital subsidy outside Bengaluru Urban (cap ₹10 Cr)',
      'Stamp duty and registration exemptions before land purchase',
      'Growing commercial and education hub demand',
      'Gateway to Hampi, Badami, and Goa highway circuits',
    ],
    districts: ['Hubballi-Dharwad Municipal Corporation', 'Gokul Road', 'Airport Road', 'NH-48 corridor'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 25% of FCI', 'Cap ₹10 Cr'],
      ['Stamp duty', '100% exemption', 'Apply before land transaction'],
      ['Land conversion', 'Fee reimbursement', 'Tourism land use'],
      ['Interest subsidy', 'Available', 'Per KTP category tables'],
    ],
    developmentNotes:
      'Register with Tourism Investment Facilitation Cell before executing land documents. Hubballi-Dharwad twin city planning affects corridor hotel siting.',
    investmentContext:
      'Hubballi offers Karnataka\'s full 25% package with land costs a fraction of Bengaluru. Strong for highway hotels and business properties serving north Karnataka trade.',
    opportunities: [
      'Business hotels near Gokul Road and railway junction',
      'Highway hotels on Bengaluru-Pune and Goa corridors',
      'Budget and mid-scale properties for education hub visitors',
      'Circuit hotels feeding Hampi and Badami leisure demand',
    ],
    challenges: [
      'Leisure tourism volume lower than Mysuru or coast',
      'Must register before capital expenditure',
      'Twin-city municipal jurisdiction for some plots',
    ],
    calculatorStateId: 'karnataka',
    calculatorZoneId: 'outside_blr',
  },
  {
    ...sharedFields('andhra-pradesh', 'Andhra Pradesh', '/state-tourism-policies/andhra-pradesh', 'APTP 2024–29'),
    slug: 'visakhapatnam',
    path: '/hotel-subsidy-visakhapatnam',
    name: 'Visakhapatnam',
    categoryLabel: 'Large / coastal tourism project',
    tagline: 'APTP — 100% stamp duty, up to 100% SGST for 15 years & industry power tariff',
    description:
      'Hotel and resort subsidy guide for Visakhapatnam (Vizag) under Andhra Pradesh Tourism Policy 2024–29. Coastal tourism, port city business travel, and maximum SGST reimbursement window.',
    keywords:
      'hotel subsidy visakhapatnam, vizag resort subsidy, andhra pradesh tourism policy vizag, APTP visakhapatnam hotel',
    highlights: [
      '100% stamp duty reimbursement on tourism land',
      'Up to 100% SGST reimbursement for up to 15 years',
      'Industry-status electricity tariff',
      'Coastal, Buddhist, and Araku Valley circuit tourism',
    ],
    districts: ['GVMC', 'Beach Road', 'Rushikonda', 'Araku Valley access'],
    incentiveRows: [
      ['Stamp duty', '100% reimbursement', 'Land purchase or lease'],
      ['SGST', 'Up to 100%', 'Up to 15 years — project scale dependent'],
      ['Capital subsidy', '10–25%', 'Large vs MSME classification'],
      ['Land conversion', '100% waiver', 'Tourism land use'],
    ],
    developmentNotes:
      'Register through AP Tourism single-window before land transaction. Coastal projects require CRZ and environmental clearance.',
    investmentContext:
      'Vizag offers one of India\'s longest SGST windows (15 years) — high-ADR beach resorts with strong F&B GST liability benefit disproportionately from SGST track.',
    opportunities: [
      'Beach resorts on Rushikonda and Bheemili coast',
      'Business hotels near port and IT SEZ',
      'Araku Valley circuit eco-resorts',
      'MICE venues for east-coast corporate events',
    ],
    challenges: [
      'CRZ for coastal properties',
      'Cyclone and monsoon resilience planning',
      'MSME vs large project classification affects capital %',
    ],
    calculatorStateId: 'andhra-pradesh',
    calculatorZoneId: 'large',
  },
  {
    ...sharedFields('andhra-pradesh', 'Andhra Pradesh', '/state-tourism-policies/andhra-pradesh', 'APTP 2024–29'),
    slug: 'tirupati',
    path: '/hotel-subsidy-tirupati',
    name: 'Tirupati',
    categoryLabel: 'Spiritual tourism — MSME / pilgrimage hotel',
    tagline: 'APTP pilgrimage tourism — 25% MSME capital subsidy & 100% stamp duty',
    description:
      'Hotel subsidy guide for Tirupati under Andhra Pradesh Tourism Policy 2024–29. Pilgrimage tourism hotels, lodges, and hospitality serving Tirumala footfall — MSME capital rates and stamp duty reimbursement.',
    keywords:
      'hotel subsidy tirupati, tirupati lodge subsidy, andhra pradesh tourism policy tirupati, pilgrimage hotel subsidy AP, APTP tirupati',
    highlights: [
      '25% capital subsidy for MSME-classified tourism units',
      '100% stamp duty reimbursement',
      'Year-round pilgrimage demand — high occupancy potential',
      'Industry status and single-window registration',
    ],
    districts: ['Tirupati Urban', 'Tirumala approach road', 'Renigunta airport belt'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 25% (MSME)', '10% for large/mega thresholds'],
      ['Stamp duty', '100% reimbursement', 'Before land transaction application'],
      ['SGST', 'Up to 100%', 'Up to 15 years'],
      ['Electricity duty', '5-year exemption', 'Plus industrial tariff'],
    ],
    developmentNotes:
      'Pilgrimage zone regulations and TTD corridor guidelines affect hotel location and pricing. Verify tourism classification for lodge vs hotel categories.',
    investmentContext:
      'Tirupati\'s demand floor is among India\'s most stable — MSME capital subsidy on budget and mid-scale hotels with 25% FCI support improves payback on smaller ticket sizes.',
    opportunities: [
      'Pilgrimage hotels and lodges on approach road',
      'Budget and mid-scale properties near Renigunta airport',
      'Vegetarian hospitality and dormitory upgrades',
      'Wellness and dharmashala-modernization projects',
    ],
    challenges: [
      'Regulatory sensitivity in temple corridor zone',
      'Price caps affect premium positioning',
      'Competitive budget supply',
    ],
    calculatorStateId: 'andhra-pradesh',
    calculatorZoneId: 'msme',
  },
  {
    ...sharedFields('andhra-pradesh', 'Andhra Pradesh', '/state-tourism-policies/andhra-pradesh', 'APTP 2024–29'),
    slug: 'vijayawada',
    path: '/hotel-subsidy-vijayawada',
    name: 'Vijayawada',
    categoryLabel: 'Capital region — business & pilgrimage tourism',
    tagline: 'APTP incentives for hotels in Andhra\'s administrative capital region',
    description:
      'Hotel subsidy guide for Vijayawada under AP Tourism Policy 2024–29. Business hotels, Kanaka Durga pilgrimage tourism, and capital-region incentives with stamp duty and SGST benefits.',
    keywords:
      'hotel subsidy vijayawada, andhra pradesh tourism policy vijayawada, hotel capital subsidy vijayawada, APTP vijayawada',
    highlights: [
      '100% stamp duty reimbursement on eligible land',
      'SGST reimbursement up to 100% for extended period',
      'Government and business travel hub for AP capital region',
      'Krishna river tourism and pilgrimage footfall',
    ],
    districts: ['Vijayawada Municipal Corporation', 'Amaravati capital region', 'Gunadala'],
    incentiveRows: [
      ['Stamp duty', '100% reimbursement', 'Tourism land transactions'],
      ['Capital subsidy', '10–25%', 'By MSME/large classification'],
      ['SGST', 'Up to 100%', 'Up to 15 years'],
      ['Land conversion', '100% waiver', 'Tourism designation'],
    ],
    developmentNotes:
      'Capital region masterplan evolution affects long-term land use — confirm tourism designation and building sanctions with local authority.',
    investmentContext:
      'Vijayawada benefits from stable government-linked corporate demand plus pilgrimage tourism. Full stamp duty reimbursement materially helps mid-scale business hotel economics.',
    opportunities: [
      'Business hotels near MG Road and station corridor',
      'Pilgrimage hotels serving Kanaka Durga temple circuit',
      'Riverfront hospitality concepts',
      'Budget properties for Amaravati government visitor flow',
    ],
    challenges: [
      'Capital city planning uncertainty in wider region',
      'Competitive budget segment',
      'Classification affects capital subsidy %',
    ],
    calculatorStateId: 'andhra-pradesh',
    calculatorZoneId: 'large',
  },
  {
    ...sharedFields('andhra-pradesh', 'Andhra Pradesh', '/state-tourism-policies/andhra-pradesh', 'APTP 2024–29'),
    slug: 'amaravati',
    path: '/hotel-subsidy-amaravati',
    name: 'Amaravati',
    categoryLabel: 'Capital region — greenfield tourism & government hub',
    tagline: 'APTP stamp duty waiver, SGST window & capital region development incentives',
    description:
      'Hotel subsidy guide for Amaravati capital region under Andhra Pradesh Tourism Policy 2024–29. Government hub hospitality, greenfield hotel development, and full stamp duty and SGST benefits.',
    keywords:
      'hotel subsidy amaravati, andhra pradesh capital hotel subsidy, APTP amaravati tourism, amaravati hotel incentive',
    highlights: [
      '100% stamp duty reimbursement on tourism land',
      'Up to 100% SGST reimbursement for up to 15 years',
      'Government and administrative visitor demand',
      'Greenfield development opportunities in capital masterplan',
    ],
    districts: ['Amaravati capital region', 'Thullur', 'Mangalagiri fringe', 'Krishna river belt'],
    incentiveRows: [
      ['Stamp duty', '100% reimbursement', 'Before land transaction registration'],
      ['SGST', 'Up to 100%', 'Up to 15 years'],
      ['Capital subsidy', '10–25%', 'MSME vs large classification'],
      ['Land conversion', '100% waiver', 'Tourism designation'],
    ],
    developmentNotes:
      'Capital region land use evolves with masterplan implementation — confirm tourism zoning and building sanctions before acquisition. Register with AP Tourism single-window first.',
    investmentContext:
      'Amaravati suits government-linked business hotels and mid-scale properties serving capital region visitors. Long SGST window favours hotels with strong room and F&B revenue.',
    opportunities: [
      'Business hotels for government and contractor visitors',
      'Mid-scale properties near administrative complexes',
      'Riverfront and eco-tourism hospitality concepts',
      'Serviced apartments for long-stay government staff',
    ],
    challenges: [
      'Masterplan and infrastructure timelines still maturing',
      'Demand concentration around government calendar',
      'Classification affects capital subsidy percentage',
    ],
    calculatorStateId: 'andhra-pradesh',
    calculatorZoneId: 'large',
  },
  {
    ...sharedFields('telangana', 'Telangana', '/state-tourism-policies/telangana', 'TTP 2025–30'),
    slug: 'hyderabad',
    path: '/hotel-subsidy-hyderabad',
    name: 'Hyderabad',
    categoryLabel: 'Hyderabad / HMDA — tiered luxury & MICE incentives',
    tagline: 'Telangana Tourism Policy 2025–30 — GST reimbursement & capital subsidy tiers',
    description:
      'Hotel subsidy guide for Hyderabad under Telangana Tourism Policy 2025–30. HMDA-tier capital subsidy, GST reimbursement, land conversion waivers, and luxury/MICE hospitality incentives.',
    keywords:
      'hotel subsidy hyderabad, telangana tourism policy hyderabad, HMDA hotel incentive, GST reimbursement hotel telangana, TTP hyderabad',
    highlights: [
      'Tiered capital subsidy and GST reimbursement by project size',
      'Land conversion charge waivers for tourism land use',
      'Major pharma, IT, and MICE demand centre',
      'Heritage precinct (Charminar, Golconda) tourism',
    ],
    districts: ['HMDA', 'Banjara Hills', 'HITEC City', 'RGIA airport corridor', 'Old City'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 12–20%', 'HMDA tier — project size dependent'],
      ['GST reimbursement', 'Up to 50–75%', '8–10 years per tier'],
      ['Stamp duty', '75–100% concessions', 'Per project tier schedule'],
      ['Land conversion', 'Waiver / reimbursement', 'Tourism-designated plots'],
    ],
    developmentNotes:
      'Project classification by investment band (₹10 Cr – ₹500 Cr) determines the incentive package — prepare detailed DPR before Telangana Tourism registration.',
    investmentContext:
      'Hyderabad\'s MICE and luxury segment benefits from GST reimbursement on high F&B and room revenue. Tier classification at registration locks benefits for the project life.',
    opportunities: [
      'Luxury and business hotels in HITEC City and Financial District',
      'MICE and convention centres',
      'Heritage boutique hotels near Charminar fringe',
      'Airport corridor business hotels near RGIA',
    ],
    challenges: [
      'HMDA tier has lower rates than district circuits',
      'High competition in HITEC City micro-market',
      'Tier locked at registration — DPR accuracy matters',
    ],
    calculatorStateId: 'telangana',
    calculatorZoneId: 'hyderabad',
  },
  {
    ...sharedFields('telangana', 'Telangana', '/state-tourism-policies/telangana', 'TTP 2025–30'),
    slug: 'warangal',
    path: '/hotel-subsidy-warangal',
    name: 'Warangal',
    categoryLabel: 'District circuit — enhanced rural & heritage package',
    tagline: 'Enhanced Telangana district tourism incentives for heritage hotels',
    description:
      'Hotel subsidy guide for Warangal under Telangana Tourism Policy 2025–30. Heritage tourism (Warangal fort, Ramappa temple UNESCO circuit), district-tier GST and capital benefits.',
    keywords:
      'hotel subsidy warangal, telangana tourism policy warangal, heritage hotel warangal subsidy, ramappa temple tourism hotel',
    highlights: [
      'Enhanced district/circuit tourism package vs HMDA',
      'Heritage and UNESCO circuit tourism growth',
      'Higher GST reimbursement tier than Hyderabad metro',
      'Land conversion waivers for tourism projects',
    ],
    districts: ['Warangal Urban', 'Hanamkonda', 'Ramappa temple circuit', 'Laknavaram'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 18% of FCI', 'District circuit tier'],
      ['GST reimbursement', 'Up to 75%', '10 years'],
      ['Stamp duty', '100% concessions', 'Eligible tier projects'],
      ['Land conversion', 'Waiver', 'Tourism land use'],
    ],
    developmentNotes:
      'UNESCO Ramappa temple circuit is driving new hospitality demand. Heritage zone building norms apply near protected monuments.',
    investmentContext:
      'Warangal trades Hyderabad market size for better incentive tier — district classification can add 6%+ capital and 25% more GST reimbursement vs HMDA on comparable FCI.',
    opportunities: [
      'Heritage hotels near Warangal fort',
      'Eco-resorts at Laknavaram and Pakhal Lake',
      'Pilgrimage and cultural tourism lodges',
      'Budget hotels on Hyderabad-Warangal highway',
    ],
    challenges: [
      'Lower corporate demand than Hyderabad',
      'Heritage ASI buffer zone restrictions',
      'Infrastructure still developing vs capital',
    ],
    calculatorStateId: 'telangana',
    calculatorZoneId: 'district',
  },
  {
    ...sharedFields('telangana', 'Telangana', '/state-tourism-policies/telangana', 'TTP 2025–30'),
    slug: 'karimnagar',
    path: '/hotel-subsidy-karimnagar',
    name: 'Karimnagar',
    categoryLabel: 'District circuit — enhanced tourism tier',
    tagline: 'District-tier capital subsidy & GST reimbursement above HMDA rates',
    description:
      'Hotel subsidy guide for Karimnagar under Telangana Tourism Policy 2025–30. District circuit incentives, heritage and rural tourism, and enhanced GST reimbursement vs Hyderabad metro tier.',
    keywords:
      'hotel subsidy karimnagar, telangana tourism policy karimnagar, district tourism incentive telangana, hotel subsidy telangana tier 2',
    highlights: [
      'Enhanced district circuit package vs HMDA',
      'Up to 18% capital subsidy on eligible FCI',
      'Up to 75% GST reimbursement for 10 years',
      'Lower land costs than Hyderabad metro',
    ],
    districts: ['Karimnagar Municipal Corporation', 'Elgandal fort circuit', 'Manair river belt'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 18% of FCI', 'District circuit tier'],
      ['GST reimbursement', 'Up to 75%', '10 years'],
      ['Stamp duty', '100% concessions', 'Eligible tier projects'],
      ['Land conversion', 'Waiver', 'Tourism land use'],
    ],
    developmentNotes:
      'Classify project under district tourism circuit at Telangana Tourism registration — tier is locked at registration and affects capital and GST rates for the project life.',
    investmentContext:
      'Karimnagar offers better incentive tier than Hyderabad on comparable FCI with significantly lower land costs — suitable for mid-scale highway and heritage circuit hotels.',
    opportunities: [
      'Highway hotels on Hyderabad-Karimnagar corridor',
      'Heritage tourism near Elgandal fort',
      'Budget hotels serving regional commercial demand',
      'Eco-lodges on Manair and lower Godavari fringe',
    ],
    challenges: [
      'Lower MICE and corporate demand than Hyderabad',
      'Tier classification fixed at registration',
      'Developing tourism infrastructure vs capital cities',
    ],
    calculatorStateId: 'telangana',
    calculatorZoneId: 'district',
  },
  {
    ...sharedFields('telangana', 'Telangana', '/state-tourism-policies/telangana', 'TTP 2025–30'),
    slug: 'nizamabad',
    path: '/hotel-subsidy-nizamabad',
    name: 'Nizamabad',
    categoryLabel: 'District circuit — north Telangana tourism tier',
    tagline: 'District-tier capital subsidy & GST reimbursement above HMDA rates',
    description:
      'Hotel subsidy guide for Nizamabad under Telangana Tourism Policy 2025–30. North Telangana district circuit incentives, heritage and agritourism, and enhanced GST reimbursement vs Hyderabad.',
    keywords:
      'hotel subsidy nizamabad, telangana tourism policy nizamabad, district hotel incentive telangana, nizamabad tourism subsidy',
    highlights: [
      'Enhanced district circuit package vs HMDA',
      'Up to 18% capital subsidy on eligible FCI',
      'Up to 75% GST reimbursement for 10 years',
      'Lower land costs on Hyderabad-Nagpur corridor',
    ],
    districts: ['Nizamabad Municipal Corporation', 'Nizam Sagar', 'Basar temple circuit', 'NH-44 corridor'],
    incentiveRows: [
      ['Capital subsidy', 'Up to 18% of FCI', 'District circuit tier'],
      ['GST reimbursement', 'Up to 75%', '10 years'],
      ['Stamp duty', '100% concessions', 'Eligible tier projects'],
      ['Land conversion', 'Waiver', 'Tourism land use'],
    ],
    developmentNotes:
      'Register under district tourism circuit at Telangana Tourism before land purchase. Basar pilgrimage and Nizam Sagar reservoir tourism drive seasonal demand.',
    investmentContext:
      'Nizamabad suits highway hotels and pilgrimage hospitality with district-tier incentives and land costs well below Hyderabad metro.',
    opportunities: [
      'Highway hotels on Hyderabad-Nagpur NH-44',
      'Pilgrimage hotels near Basar Saraswati temple',
      'Reservoir and eco-tourism lodges at Nizam Sagar',
      'Budget business hotels serving regional trade',
    ],
    challenges: [
      'Lower corporate and MICE demand than Hyderabad',
      'Tier locked at registration',
      'Seasonal pilgrimage demand patterns',
    ],
    calculatorStateId: 'telangana',
    calculatorZoneId: 'district',
  },
  {
    ...sharedFields('madhya-pradesh', 'Madhya Pradesh', '/state-tourism-policies/madhya-pradesh', 'MPTP 2025'),
    slug: 'indore',
    path: '/hotel-subsidy-indore',
    name: 'Indore',
    categoryLabel: 'Deluxe / star hotel — urban tourism centre',
    tagline: 'MPTP 2025 — 15% capital subsidy (up to ₹5 Cr) & stamp duty reimbursement',
    description:
      'Hotel subsidy guide for Indore under Madhya Pradesh Tourism Policy 2025. Deluxe hotel category (50+ rooms), stamp duty reimbursement, and Invest MP registration for India\'s cleanest city market.',
    keywords:
      'hotel subsidy indore, madhya pradesh tourism policy indore, hotel capital subsidy indore, MPTP indore, invest MP hotel',
    highlights: [
      '15% capital subsidy — max ₹5 Cr for deluxe/star hotels',
      'Stamp duty and registration reimbursement',
      'Strong commercial, education, and food tourism market',
      'Tourism land bank e-tendering via Invest MP',
    ],
    districts: ['Indore Municipal Corporation', 'Super Corridor', 'Airport Road', 'Pithampur belt'],
    incentiveRows: [
      ['Capital subsidy', '15% of FCI', 'Deluxe/star: max ₹5 Cr; min 50 rooms, ₹10 Cr FCI'],
      ['Stamp duty', 'Reimbursement', 'Eligible new tourism projects'],
      ['Standard hotel alt.', '15% — max ₹50 L', '25+ AC rooms, ₹2 Cr min FCI'],
      ['Operation commitment', '3 years', 'Post-subsidy or clawback applies'],
    ],
    developmentNotes:
      'Register on invest.mp.gov.in and MP Tourism Board portal. MoT star certification required for deluxe category claims.',
    investmentContext:
      'Indore\'s commercial growth supports deluxe hotel economics — ₹5 Cr capital cap on a ₹35 Cr+ FCI project is meaningful cash relief with lower land costs than tier-1 metros.',
    opportunities: [
      'Business hotels on AB Road and Vijay Nagar',
      'Food tourism and boutique concept hotels',
      'MICE venues for central India corporate events',
      'Airport corridor mid-scale and upscale hotels',
    ],
    challenges: [
      '50+ room minimum for deluxe subsidy tier',
      '3-year operation commitment after subsidy',
      'Category thresholds strictly enforced',
    ],
    calculatorStateId: 'madhya-pradesh',
    calculatorZoneId: 'deluxe',
  },
  {
    ...sharedFields('madhya-pradesh', 'Madhya Pradesh', '/state-tourism-policies/madhya-pradesh', 'MPTP 2025'),
    slug: 'bhopal',
    path: '/hotel-subsidy-bhopal',
    name: 'Bhopal',
    categoryLabel: 'Standard / deluxe hotel — state capital',
    tagline: 'MP Tourism Policy capital subsidies for Bhopal hotels & lake tourism',
    description:
      'Hotel subsidy guide for Bhopal under Madhya Pradesh Tourism Policy 2025. State capital business hotels, lake tourism, and 15% capital subsidy with Invest MP single-window clearance.',
    keywords:
      'hotel subsidy bhopal, madhya pradesh tourism policy bhopal, hotel capital subsidy bhopal, MPTP bhopal, lake resort bhopal',
    highlights: [
      '15% flat capital subsidy across eligible categories',
      'Stamp duty reimbursement on tourism land',
      'Government and administrative capital — stable demand',
      'Upper Lake and heritage tourism development',
    ],
    districts: ['Bhopal Municipal Corporation', 'Upper Lake fringe', 'Hoshangabad Road'],
    incentiveRows: [
      ['Capital subsidy', '15% of FCI', 'Standard max ₹50 L; deluxe max ₹5 Cr'],
      ['Stamp duty', 'Reimbursement', 'New tourism project registration'],
      ['Resort / wellness', '15% — max ₹2 Cr', 'Min 10 rooms, ₹5 Cr FCI'],
      ['3-year operation', 'Mandatory', 'Clawback if early closure'],
    ],
    developmentNotes:
      'Tourism Investment Promotion Cell coordinates environmental and building clearances. Lake-facing projects require ecology department approvals.',
    investmentContext:
      'Bhopal suits standard and mid-scale hotel investments with ₹50 lakh capital cap — strong for 25–40 room business hotels serving government and education sectors.',
    opportunities: [
      'Business hotels near MP Nagar and New Market',
      'Lake-view boutique properties',
      'Government visitor and training centre hotels',
      'Wellness resorts on Kerwa dam fringe',
    ],
    challenges: [
      'Smaller leisure market than Indore',
      'Lake zone environmental approvals',
      'Room and FCI minimums by category',
    ],
    calculatorStateId: 'madhya-pradesh',
    calculatorZoneId: 'standard',
  },
  {
    ...sharedFields('madhya-pradesh', 'Madhya Pradesh', '/state-tourism-policies/madhya-pradesh', 'MPTP 2025'),
    slug: 'khajuraho',
    path: '/hotel-subsidy-khajuraho',
    name: 'Khajuraho',
    categoryLabel: 'Heritage circuit — heritage hotel & resort',
    tagline: 'Heritage hotel subsidy — 15% capital (max ₹2 Cr) & tourism land bank',
    description:
      'Hotel and heritage property subsidy guide for Khajuraho under MP Tourism Policy 2025. UNESCO heritage circuit, heritage hotel category, and tourism land bank allotment via e-tender.',
    keywords:
      'hotel subsidy khajuraho, heritage hotel khajuraho subsidy, madhya pradesh tourism policy khajuraho, resort subsidy khajuraho MP',
    highlights: [
      '15% capital subsidy — heritage hotel max ₹2 Cr',
      'Heritage property lease facilitation',
      'UNESCO world heritage tourism demand',
      'Tourism land bank parcels for resort development',
    ],
    districts: ['Khajuraho', 'Chhatarpur district', 'Panna tiger reserve fringe'],
    incentiveRows: [
      ['Heritage hotel subsidy', '15% of FCI', 'Max ₹2 Cr; min ₹3 Cr FCI'],
      ['Resort / wellness', '15% — max ₹2 Cr', 'Min 10 rooms, ₹5 Cr FCI'],
      ['Stamp duty', 'Reimbursement', 'Tourism land transactions'],
      ['Mega projects', 'Up to ₹90 Cr grants', '₹100 Cr+ FCI threshold'],
    ],
    developmentNotes:
      'Heritage hotels on tourism department lease require architecture compliance. Panna national park buffer zone rules apply to jungle lodge concepts.',
    investmentContext:
      'Khajuraho combines international heritage footfall with MP\'s heritage-specific subsidy category — ideal for boutique heritage conversions and upscale resorts.',
    opportunities: [
      'Heritage haveli and temple-view boutique hotels',
      'Upscale resorts for international tour groups',
      'Jungle lodges near Panna tiger reserve',
      'Sound and light show precinct hospitality',
    ],
    challenges: [
      'Seasonal international tourist patterns',
      'Heritage and ASI proximity restrictions',
      'Limited year-round domestic corporate demand',
    ],
    calculatorStateId: 'madhya-pradesh',
    calculatorZoneId: 'heritage',
  },
  {
    ...sharedFields('madhya-pradesh', 'Madhya Pradesh', '/state-tourism-policies/madhya-pradesh', 'MPTP 2025'),
    slug: 'gwalior',
    path: '/hotel-subsidy-gwalior',
    name: 'Gwalior',
    categoryLabel: 'Heritage fort city — deluxe & heritage hotel',
    tagline: 'MPTP 2025 — heritage hotel subsidy, fort circuit & stamp duty reimbursement',
    description:
      'Hotel subsidy guide for Gwalior under Madhya Pradesh Tourism Policy 2025. Gwalior Fort heritage circuit, palace conversions, and 15% capital subsidy with Invest MP registration.',
    keywords:
      'hotel subsidy gwalior, gwalior fort hotel subsidy, madhya pradesh tourism policy gwalior, heritage hotel gwalior MP',
    highlights: [
      '15% capital subsidy — heritage hotel max ₹2 Cr',
      'Deluxe/star category up to ₹5 Cr capital cap',
      'Gwalior Fort and Scindia palace tourism demand',
      'Stamp duty reimbursement on tourism land',
    ],
    districts: ['Gwalior Municipal Corporation', 'Gwalior Fort precinct', 'Lashkar', 'Airport Road'],
    incentiveRows: [
      ['Heritage hotel', '15% — max ₹2 Cr', 'Min ₹3 Cr FCI; heritage category'],
      ['Deluxe / star', '15% — max ₹5 Cr', 'Min 50 rooms, ₹10 Cr FCI'],
      ['Stamp duty', 'Reimbursement', 'New tourism project registration'],
      ['Operation', '3 years minimum', 'Post-subsidy clawback if early closure'],
    ],
    developmentNotes:
      'Fort precinct and ASI buffer zones restrict new construction — heritage conversions and peripheral plots offer best policy fit. Register on invest.mp.gov.in before land purchase.',
    investmentContext:
      'Gwalior combines strong domestic heritage tourism with MP heritage hotel category — palace and haveli conversions can access ₹2 Cr capital cap with lower land costs than Rajasthan forts.',
    opportunities: [
      'Heritage boutique hotels near Gwalior Fort',
      'Palace and haveli conversion projects',
      'Business hotels on Airport Road and city centre',
      'MICE properties for central India events',
    ],
    challenges: [
      'ASI and fort zone building restrictions',
      'Heritage certification for old structures',
      'Category thresholds for deluxe vs heritage',
    ],
    calculatorStateId: 'madhya-pradesh',
    calculatorZoneId: 'heritage',
  },
];
