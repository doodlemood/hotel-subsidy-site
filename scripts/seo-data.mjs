/** Sitemap metadata — keep paths in sync with routes.mjs */
import { STATE_POLICIES } from '../src/constants/state-policies.js';
import { CITIES } from '../src/constants/cities.js';
import { STATE_APPLY_PATHS, getStateApplyByPath } from '../src/constants/state-apply-routes.js';
import { STATE_GUIDE_PATHS, getGuideByPath } from '../src/constants/state-guide-pages.js';
import { enrichStatePolicy } from '../src/constants/state-seo-extensions.js';

const CITY_ROUTE_META = Object.fromEntries(
  CITIES.map((c) => [c.path, { priority: '0.85', changefreq: 'monthly' }]),
);

export const SITE = {
  domain: 'https://www.hotelsubsidysolutions.com',
  name: 'Hotel Subsidy Solutions',
  phone: '+917744977447',
  tagline: 'State Tourism Policy Advisory for Hotel & Resort Developers Across India',
};

export const ROUTE_META = {
  '/': { priority: '1.0', changefreq: 'weekly' },
  '/state-tourism-policies': { priority: '0.9', changefreq: 'monthly' },
  ...Object.fromEntries(
    STATE_POLICIES.map((s) => [s.path, { priority: '0.85', changefreq: 'monthly' }]),
  ),
  '/maharashtra-tourism-policy-2024': { priority: '0.9', changefreq: 'monthly' },
  '/hotel-subsidy-calculator': { priority: '0.9', changefreq: 'monthly' },
  '/fsi-waiver-hotels-maharashtra': { priority: '0.8', changefreq: 'monthly' },
  '/stamp-duty-exemption-tourism': { priority: '0.8', changefreq: 'monthly' },
  '/capital-investment-subsidy-hotels': { priority: '0.8', changefreq: 'monthly' },
  '/sgst-refund-hotels-maharashtra': { priority: '0.8', changefreq: 'monthly' },
  '/how-to-apply-mtdc-subsidy': { priority: '0.85', changefreq: 'monthly' },
  ...Object.fromEntries(
    STATE_APPLY_PATHS.map((p) => [p, { priority: '0.8', changefreq: 'monthly' }]),
  ),
  ...Object.fromEntries(
    STATE_GUIDE_PATHS.map((p) => [p, { priority: '0.8', changefreq: 'monthly' }]),
  ),
  '/tourism-zones-maharashtra': { priority: '0.8', changefreq: 'monthly' },
  '/faq': { priority: '0.8', changefreq: 'monthly' },
  '/cities': { priority: '0.85', changefreq: 'monthly' },
  '/blog': { priority: '0.8', changefreq: 'weekly' },
  '/about': { priority: '0.7', changefreq: 'yearly' },
  ...CITY_ROUTE_META,
};

export const PAGE_SUMMARIES = [
  { path: '/', title: 'State tourism policies India — hotel subsidy hub', topic: 'Gujarat, Rajasthan, Karnataka, AP, Telangana, MP & Maharashtra tourism policy guides' },
  { path: '/state-tourism-policies', title: 'State tourism policies index', topic: 'India state-wise hotel incentive guides' },
  ...STATE_POLICIES.map((s) => {
    const enriched = enrichStatePolicy(s);
    return {
      path: s.path,
      title: `${s.stateName} tourism policy guide`,
      topic: enriched.seo.description.slice(0, 120),
    };
  }),
  { path: '/maharashtra-tourism-policy-2024', title: 'Maharashtra Tourism Policy 2024 guide', topic: 'Full policy breakdown' },
  { path: '/hotel-subsidy-calculator', title: 'Hotel subsidy calculator', topic: 'Estimate incentives by state — Maharashtra, Gujarat, Rajasthan & more' },
  { path: '/fsi-waiver-hotels-maharashtra', title: 'FSI for tourism hotels', topic: 'Additional FSI by road width' },
  { path: '/stamp-duty-exemption-tourism', title: 'Stamp duty exemption', topic: '50–100% by zone, NOC before land purchase' },
  { path: '/capital-investment-subsidy-hotels', title: 'Capital investment subsidy', topic: '20% FCI, ₹20 Cr cap' },
  { path: '/sgst-refund-hotels-maharashtra', title: 'SGST reimbursement', topic: 'Zone-wise net SGST refund' },
  { path: '/how-to-apply-mtdc-subsidy', title: 'How to apply', topic: '7-step application sequence' },
  ...STATE_APPLY_PATHS.map((p) => {
    const apply = getStateApplyByPath(p);
    return {
      path: p,
      title: `How to apply — ${apply?.state.stateName ?? 'state'}`,
      topic: apply?.seo.description.slice(0, 120) ?? 'State tourism subsidy application',
    };
  }),
  ...STATE_GUIDE_PATHS.map((p) => {
    const topic = getGuideByPath(p);
    return {
      path: p,
      title: topic?.seo.title.slice(0, 80) ?? 'Topic guide',
      topic: topic?.seo.description.slice(0, 120) ?? '',
    };
  }),
  { path: '/tourism-zones-maharashtra', title: 'Tourism zones A/B/C/STZ', topic: 'Zone comparison tables' },
  { path: '/faq', title: 'FAQ', topic: '14 common MTP 2024 questions' },
  { path: '/cities', title: 'City guides index', topic: 'Hotel subsidy guides for 24 cities across 7 states' },
  { path: '/blog', title: 'Blog', topic: 'Policy analysis and how-to articles' },
  { path: '/about', title: 'About us', topic: 'Advisory credentials and scope' },
  ...CITIES.map((c) => ({
    path: c.path,
    title: `${c.name} hotel subsidy guide`,
    topic: c.description.slice(0, 120),
  })),
];
