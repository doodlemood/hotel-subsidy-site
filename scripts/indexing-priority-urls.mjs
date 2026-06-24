/**
 * Priority URLs for Google indexing (Indexing API or manual GSC inspection).
 * Tier 1 = submit first (highest commercial + crawl priority).
 */
import { PRERENDER_ROUTES } from './routes.mjs';

const SITE = 'https://www.hotelsubsidysolutions.com';

export const TIER_1 = [
  '/',
  '/state-tourism-policies',
  '/hotel-subsidy-calculator',
  '/cities',
  '/blog',
  '/maharashtra-tourism-policy-2024',
  '/state-tourism-policies/rajasthan',
  '/state-tourism-policies/gujarat',
  '/state-tourism-policies/karnataka',
  '/state-tourism-policies/andhra-pradesh',
  '/state-tourism-policies/telangana',
  '/state-tourism-policies/madhya-pradesh',
  '/heritage-hotel-subsidy-rajasthan',
  '/gujarat-priority-destination-hotel-incentives',
  '/hotel-subsidy-outside-bengaluru-karnataka',
  '/how-to-apply-rajasthan-tourism-subsidy',
  '/how-to-apply-gujarat-tourism-subsidy',
  '/hotel-subsidy-jaipur',
  '/hotel-subsidy-ahmedabad',
  '/hotel-subsidy-hyderabad',
];

export const TIER_2 = [
  ...PRERENDER_ROUTES.filter((p) => p.startsWith('/state-tourism-policies/')),
  '/fsi-waiver-hotels-maharashtra',
  '/stamp-duty-exemption-tourism',
  '/capital-investment-subsidy-hotels',
  '/sgst-refund-hotels-maharashtra',
  '/how-to-apply-mtdc-subsidy',
  '/tourism-zones-maharashtra',
  '/faq',
  '/about',
  ...PRERENDER_ROUTES.filter(
    (p) =>
      p.startsWith('/how-to-apply-') ||
      p.includes('stamp-duty') ||
      p.includes('capital-subsidy') ||
      p.includes('sgst') ||
      p.includes('gst-reimbursement') ||
      p.includes('heritage-hotel') ||
      p.includes('priority-destination') ||
      p.includes('outside-bengaluru') ||
      p.includes('coastal-tourism') ||
      p.includes('hyderabad-hmda') ||
      p.includes('invest-mp') ||
      p.includes('mega-tourism') ||
      p.includes('double-far') ||
      p.includes('land-conversion') ||
      p.includes('interest-subvention') ||
      p.includes('msme-capital') ||
      p.includes('district-tourism'),
  ),
].filter((p, i, arr) => arr.indexOf(p) === i);

export function toAbsolute(path) {
  return path === '/' ? SITE : `${SITE}${path}`;
}

export function getTierUrls(tier) {
  if (tier === 1) return TIER_1.map(toAbsolute);
  if (tier === 2) {
    const set = new Set([...TIER_1, ...TIER_2]);
    return [...set].map(toAbsolute);
  }
  return PRERENDER_ROUTES.map(toAbsolute);
}
