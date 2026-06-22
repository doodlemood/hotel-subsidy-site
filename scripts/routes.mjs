/** All public routes for prerendering (keep in sync with App.jsx routes) */
import { STATE_POLICIES } from '../src/constants/state-policies.js';
import { CITIES } from '../src/constants/cities.js';
import { STATE_APPLY_PATHS } from '../src/constants/state-apply-routes.js';
import { STATE_GUIDE_PATHS } from '../src/constants/state-guide-pages.js';
import { BLOG_POSTS } from '../src/constants/blogs.js';

const STATE_ROUTES = STATE_POLICIES.map((s) => s.path);
const CITY_ROUTES = CITIES.map((c) => c.path);

export const PRERENDER_ROUTES = [
  '/',
  '/state-tourism-policies',
  ...STATE_ROUTES,
  '/maharashtra-tourism-policy-2024',
  '/hotel-subsidy-calculator',
  '/fsi-waiver-hotels-maharashtra',
  '/stamp-duty-exemption-tourism',
  '/capital-investment-subsidy-hotels',
  '/sgst-refund-hotels-maharashtra',
  '/how-to-apply-mtdc-subsidy',
  ...STATE_APPLY_PATHS,
  ...STATE_GUIDE_PATHS,
  '/tourism-zones-maharashtra',
  '/faq',
  '/about',
  '/cities',
  ...CITY_ROUTES,
  '/blog',
  ...BLOG_POSTS.map((p) => `/blog/${p.slug}`),
];
