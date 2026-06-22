import { getAllStateEntries, STATES_INDEX } from './state-policies.js';

/** All states for nav dropdowns — Maharashtra first, then other state policies */
export const NAV_STATE_ITEMS = getAllStateEntries();

export const DEFAULT_STATE_ID = 'maharashtra';

export function resolveStateId(raw) {
  if (!raw) return DEFAULT_STATE_ID;
  return NAV_STATE_ITEMS.some((s) => s.slug === raw) ? raw : DEFAULT_STATE_ID;
}

export function getPolicyPath(stateId) {
  const entry = NAV_STATE_ITEMS.find((s) => s.slug === stateId);
  return entry?.path ?? '/maharashtra-tourism-policy-2024';
}

export function getCalculatorPath(stateId = DEFAULT_STATE_ID) {
  return stateId === DEFAULT_STATE_ID
    ? '/hotel-subsidy-calculator'
    : `/hotel-subsidy-calculator?state=${stateId}`;
}

export function getCitiesPath(stateId = DEFAULT_STATE_ID) {
  return stateId === DEFAULT_STATE_ID ? '/cities' : `/cities?state=${stateId}`;
}

export function isPolicyRoute(pathname) {
  return (
    pathname === STATES_INDEX.path ||
    pathname.startsWith('/state-tourism-policies/') ||
    pathname === '/maharashtra-tourism-policy-2024'
  );
}

export function buildNavDropdowns({ pathname, searchParams, cityStateId }) {
  const activeStateId = resolveStateId(searchParams.get('state') ?? cityStateId);

  return [
    {
      id: 'states',
      label: 'States',
      isActive: isPolicyRoute(pathname),
      index: {
        to: STATES_INDEX.path,
        label: 'All states — compare policies',
        isActive: pathname === STATES_INDEX.path,
      },
      items: NAV_STATE_ITEMS.map((s) => ({
        to: s.path,
        label: s.stateName,
        sub: s.shortName,
        isActive: pathname === s.path,
      })),
    },
    {
      id: 'policy',
      label: 'Policy',
      isActive: isPolicyRoute(pathname),
      index: {
        to: STATES_INDEX.path,
        label: 'Policy overview',
        isActive: pathname === STATES_INDEX.path,
      },
      items: NAV_STATE_ITEMS.map((s) => ({
        to: s.path,
        label: s.policyName,
        sub: s.stateName,
        isActive: pathname === s.path,
      })),
    },
    {
      id: 'calculator',
      label: 'Calculator',
      isActive: pathname === '/hotel-subsidy-calculator',
      index: {
        to: '/hotel-subsidy-calculator',
        label: 'Open calculator',
        isActive: pathname === '/hotel-subsidy-calculator' && activeStateId === DEFAULT_STATE_ID,
      },
      items: NAV_STATE_ITEMS.map((s) => ({
        to: getCalculatorPath(s.slug),
        label: s.stateName,
        sub: s.shortName,
        isActive: pathname === '/hotel-subsidy-calculator' && activeStateId === s.slug,
      })),
    },
    {
      id: 'cities',
      label: 'Cities',
      isActive: pathname === '/cities' || pathname.startsWith('/hotel-subsidy-'),
      index: {
        to: '/cities',
        label: 'All cities',
        isActive: pathname === '/cities' && activeStateId === DEFAULT_STATE_ID,
      },
      items: NAV_STATE_ITEMS.map((s) => ({
        to: getCitiesPath(s.slug),
        label: s.stateName,
        sub: 'Major city guides',
        isActive:
          (pathname === '/cities' && activeStateId === s.slug) ||
          (cityStateId != null && cityStateId === s.slug),
      })),
    },
  ];
}
