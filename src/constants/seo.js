import { SITE } from './policy';

export const SEO_ROUTES = {
  home: {
    path: '/',
    title:
      'State Tourism Policies India 2025 | Gujarat, Rajasthan, Karnataka, AP, Telangana, MP & Maharashtra Hotel Subsidy',
    description:
      'Complete state tourism policy guides for hotel developers in India — Gujarat tourism policy, Rajasthan RTUP, Karnataka KTP, Andhra Pradesh APTP, Telangana TTP, Madhya Pradesh & Maharashtra MTP 2024. Capital subsidy, stamp duty, SGST/GST reimbursement, eligibility & calculator.',
    keywords:
      'state tourism policy india, state tourism policies india, india state tourism policy hotel, gujarat tourism policy, gujarat tourism policy hotel subsidy, rajasthan tourism policy, rajasthan tourism policy 2025 hotel, karnataka tourism policy, karnataka tourism policy hotel subsidy, andhra pradesh tourism policy, AP tourism policy hotel, telangana tourism policy, telangana tourism policy hotel, madhya pradesh tourism policy, MP tourism policy hotel, maharashtra tourism policy 2024, hotel subsidy by state, state tourism policy advisor india, tourism policy hotel developer india',
    geoRegion: 'IN',
    geoPlacename: 'India',
    ogImageAlt:
      'Hotel Subsidy Solutions — state tourism policy guides for Gujarat, Rajasthan, Karnataka, AP, Telangana, MP and Maharashtra',
  },
  states: {
    path: '/state-tourism-policies',
    title: 'State Tourism Policies India 2025 | Hotel Subsidy Guides by State',
    description:
      'Compare hotel subsidy policies across India: Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana, Madhya Pradesh & Maharashtra. Capital subsidy, stamp duty, SGST/GST reimbursement & application guides for hotel developers.',
    keywords:
      'state tourism policy india, hotel subsidy by state, gujarat hotel subsidy, rajasthan tourism policy, karnataka hotel incentive, andhra pradesh tourism subsidy, telangana hotel subsidy, madhya pradesh tourism policy',
  },
  policy: {
    path: '/maharashtra-tourism-policy-2024',
    title: 'Maharashtra Tourism Policy 2024 | Hotel Subsidy & MTP Incentives Guide',
    description:
      'Maharashtra Tourism Policy 2024 (MTP 2024): capital investment subsidy, stamp duty waiver, SGST reimbursement, interest subvention, FSI benefits, zones A/B/C/STZ, and eligibility for hotels & resorts.',
    keywords:
      'maharashtra tourism policy, maharashtra tourism policy 2024, MTP 2024, hotel subsidy maharashtra, tourism incentives maharashtra, hotel developer subsidy maharashtra',
  },
  calculator: {
    path: '/hotel-subsidy-calculator',
    title: 'Hotel Subsidy Calculator India 2025 | Estimate Incentives by State',
    description:
      'Online calculator for hotel developers: estimate capital subsidy, stamp duty savings, SGST/GST reimbursement & electricity benefits under Maharashtra, Gujarat, Rajasthan, Karnataka, AP, Telangana & MP tourism policies.',
    keywords:
      'hotel subsidy calculator india, tourism incentive calculator by state, gujarat hotel subsidy calculator, rajasthan RTUP calculator, karnataka tourism subsidy, maharashtra MTP calculator, stamp duty savings hotel',
  },
  fsi: {
    path: '/fsi-waiver-hotels-maharashtra',
    title: 'FSI for Hotels in Maharashtra 2024 | Additional Floor Space Index Guide',
    description:
      'How to apply for tourism FSI under MTP 2024: stamp duty NOC prior to land purchase, then DoT NOC, building sanction, and PRC after sanction.',
    keywords:
      'FSI waiver hotel maharashtra, additional FSI tourism, FSI exemption hotel, premium FSI waiver maharashtra, hotel FSI rules 2024',
  },
  stampDuty: {
    path: '/stamp-duty-exemption-tourism',
    title: 'Stamp Duty Exemption for Hotels in Maharashtra | Tourism Policy 2024',
    description:
      'Obtain stamp duty NOC from Directorate of Tourism prior to land purchase. 50% to 100% exemption by zone on sale deeds, lease deeds, and mortgage instruments under MTP 2024.',
    keywords:
      'stamp duty exemption tourism maharashtra, stamp duty waiver hotel, registration fee exemption tourism, land registration subsidy hotel',
  },
  capital: {
    path: '/capital-investment-subsidy-hotels',
    title: 'Capital Investment Subsidy for Hotels Maharashtra | 20% FCI Cash Back',
    description:
      'Hotels get 20% of eligible fixed capital investment or ₹20 Cr cap under MTP 2024. Learn disbursement schedule, eligible costs, PRC requirements, and how to claim.',
    keywords:
      'capital investment subsidy hotel maharashtra, FCI subsidy tourism, hotel construction subsidy, fixed capital incentive maharashtra',
  },
  sgst: {
    path: '/sgst-refund-hotels-maharashtra',
    title: 'SGST Refund for Hotels in Maharashtra | 100% Reimbursement Guide',
    description:
      'SGST reimbursement up to 100% of net SGST paid for hotels in Zone C & STZ. Zone-wise rates, eligibility period, annual claim process under Tourism Policy 2024.',
    keywords:
      'SGST refund hotel maharashtra, SGST reimbursement tourism, hotel GST refund maharashtra, net SGST incentive',
  },
  apply: {
    path: '/how-to-apply-mtdc-subsidy',
    title: 'Maharashtra Tourism Policy 2024 | How to Apply for Hotel Subsidy',
    description:
      'How to apply under Maharashtra Tourism Policy 2024 (MTP 2024): stamp duty NOC before land purchase, DoT NOC for FSI, building sanction, PRC after sanction, and annual incentive claims.',
    keywords:
      'maharashtra tourism policy, how to apply MTDC subsidy, MTP 2024 application, tourism subsidy application maharashtra, PRC directorate of tourism',
  },
  zones: {
    path: '/tourism-zones-maharashtra',
    title: 'Maharashtra Tourism Zones A, B, C & STZ | Incentive Comparison 2024',
    description:
      'Compare tourism incentive zones: Mumbai (A), Pune/Nashik (B), rest of Maharashtra (C), and Specially Declared Tourism Zones. Mega project thresholds and benefit tables.',
    keywords:
      'tourism zone maharashtra, zone A B C tourism policy, STZ STD tourism, mega project classification maharashtra',
  },
  faq: {
    path: '/faq',
    title: 'Maharashtra Hotel Subsidy FAQ | Tourism Policy 2024 Questions Answered',
    description:
      'Answers to common questions about hotel subsidies, FSI waiver, stamp duty exemption, SGST refund, eligibility, application process, and MTP 2024 requirements.',
    keywords:
      'hotel subsidy FAQ maharashtra, tourism policy questions, FSI waiver FAQ, stamp duty tourism FAQ',
  },
  cities: {
    path: '/cities',
    title: 'Hotel Subsidy by City in India | Maharashtra, Gujarat, Rajasthan, Karnataka & More',
    description:
      'City-wise hotel subsidy guides across India — Mumbai, Pune, Ahmedabad, Jaipur, Bengaluru, Hyderabad, Indore, and more. State tourism policy incentives, stamp duty, capital subsidy, and application steps by destination.',
    keywords:
      'hotel subsidy by city india, hotel subsidy mumbai, hotel subsidy ahmedabad, hotel subsidy jaipur, hotel subsidy hyderabad, hotel subsidy bengaluru, city wise tourism incentive india',
  },
  blog: {
    path: '/blog',
    title: 'Maharashtra Tourism Policy Blog | MTP 2024 Guides & Analysis',
    description:
      'Expert articles on Maharashtra Tourism Policy 2024 — PRC applications, stamp duty savings, FSI rules, mega project thresholds, agro-tourism subsidies, and policy comparisons.',
    keywords:
      'maharashtra tourism policy blog, MTP 2024 guide, hotel subsidy articles, tourism incentive analysis maharashtra',
  },
  about: {
    path: '/about',
    title: 'About Hotel Subsidy Solutions | India State Tourism Policy Advisors',
    description:
      'Specialist advisory for hotel developers across India — Maharashtra MTP 2024, Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana & Madhya Pradesh. Stamp duty, capital subsidy, SGST/GST, registrations & incentive claims.',
    keywords:
      'hotel subsidy consultant india, state tourism policy advisor, maharashtra hotel subsidy consultant, gujarat tourism advisor, hotel developer advisory india, tourism incentive consultant',
  },
};

export function getSeoForPath(pathname) {
  const route = Object.values(SEO_ROUTES).find((r) => r.path === pathname);
  return route ?? SEO_ROUTES.home;
}

export function getCanonical(pathname) {
  return `${SITE.domain}${pathname === '/' ? '' : pathname}`;
}
