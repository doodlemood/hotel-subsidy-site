import { PROJECT_TYPES, SITE, ZONES } from '../constants/policy';
import { getCalculatorState } from '../constants/calculator-policies';
import { CITIES_BY_STATE } from '../constants/cities';

const APPS_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SHEETS_URL || '';
const INTAKE_API_URL = import.meta.env.VITE_INTAKE_API_URL || '/api/intake';

export const INITIAL_INTAKE = {
  state: '',
  city: '',
  name: '',
  phone: '',
  email: '',
  company: '',
  location: '',
  district: '',
  region: '',
  zone: 'C',
  landSize: '',
  landUnit: 'acres',
  roadWidth: '',
  estimatedLandCost: '',
  projectType: 'hotel',
  totalRooms: '',
  restaurants: '0',
  banquets: '0',
  bars: '0',
  meetingRooms: '0',
  estimatedFci: '',
  estimatedProjectCost: '',
  notes: '',
};

export const ROAD_WIDTH_OPTIONS = [
  { value: '12', label: '12 m', fsiHint: 'Up to 3.0 FSI' },
  { value: '18', label: '18 m', fsiHint: 'Up to 3.5–4.0 FSI' },
  { value: '27', label: '27 m+', fsiHint: 'Up to 4.0–5.0 FSI' },
];

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function getCitiesForState(stateId) {
  return CITIES_BY_STATE[stateId]?.cities ?? [];
}

export function getIntakeCityName(stateId, citySlug, customCity = '') {
  if (!citySlug) return '';
  if (citySlug === 'other') return customCity.trim();
  const city = getCitiesForState(stateId).find((c) => c.slug === citySlug);
  return city?.name ?? '';
}

export function buildIntakePayload(data) {
  const project = PROJECT_TYPES[data.projectType] ?? { label: data.projectType };
  const stateConfig = getCalculatorState(data.state);
  const zone =
    data.state === 'maharashtra' && ZONES[data.zone]
      ? ZONES[data.zone]
      : null;
  const cityName = getIntakeCityName(data.state, data.city, data.district);

  return {
    submittedAt: new Date().toISOString(),
    state: stateConfig.stateName,
    city: cityName,
    name: data.name.trim(),
    phone: data.phone.trim(),
    email: data.email.trim(),
    company: data.company.trim(),
    location: data.location.trim(),
    district: data.city === 'other' ? '' : data.district.trim(),
    zone: zone ? `${zone.name} (${zone.areas})` : data.region?.trim() || stateConfig.stateName,
    landSize: data.landSize,
    landUnit: data.landUnit,
    roadWidth: data.roadWidth,
    estimatedLandCost: data.estimatedLandCost,
    projectType: project.label,
    totalRooms: data.totalRooms,
    restaurants: data.restaurants,
    banquets: data.banquets,
    bars: data.bars,
    meetingRooms: data.meetingRooms,
    estimatedFci: data.estimatedFci,
    estimatedProjectCost: data.estimatedProjectCost,
    notes: data.notes.trim(),
  };
}

export function formatIntakeSummary(data) {
  const project = PROJECT_TYPES[data.projectType] ?? { label: data.projectType };
  const stateConfig = getCalculatorState(data.state);
  const zone = data.state === 'maharashtra' && ZONES[data.zone] ? ZONES[data.zone] : null;
  const cityName = getIntakeCityName(data.state, data.city, data.district);
  const lines = [
    'Hotel Subsidy Solutions — Project Inquiry',
    '',
    '--- Contact ---',
    `State: ${stateConfig.stateName}`,
    `City: ${cityName || 'Not specified'}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Company: ${data.company || 'Not provided'}`,
    '',
    '--- Land & Location ---',
    `Location: ${data.location}`,
    `District / taluka: ${
      data.city === 'other' ? 'Not specified' : data.district.trim() || 'Not specified'
    }`,
    `Tourism zone: ${zone ? `${zone.name} (${zone.areas})` : data.region?.trim() || stateConfig.stateName}`,
    `Land size: ${data.landSize} ${data.landUnit}`,
    `Facing road width: ${data.roadWidth} m`,
    `Estimated land cost (₹ Cr): ${data.estimatedLandCost || 'Not specified'}`,
    '',
    '--- Project Scope ---',
    `Project type: ${project.label}`,
    `Total rooms: ${data.totalRooms || 'Not specified'}`,
    `Restaurants: ${data.restaurants}`,
    `Banquet / conference halls: ${data.banquets}`,
    `Bars / lounges: ${data.bars}`,
    `Meeting rooms: ${data.meetingRooms}`,
    `Estimated project cost (₹ Cr): ${data.estimatedProjectCost || 'Not specified'}`,
    `Estimated FCI (₹ Cr): ${data.estimatedFci || 'Not specified'}`,
    '',
    '--- Additional Notes ---',
    data.notes || 'None',
  ];
  return lines.join('\n');
}

export function buildWhatsAppLink(data) {
  const phone = SITE.phone.replace(/\D/g, '');
  const text = formatIntakeSummary(data);
  return `https://wa.me/91${phone}?text=${encodeURIComponent(text)}`;
}

export async function submitIntakeToSheet(data) {
  const payload = buildIntakePayload(data);
  const endpoint = APPS_SCRIPT_URL || INTAKE_API_URL;
  const usesAppsScript = endpoint.includes('script.google.com');

  if (usesAppsScript) {
    await fetch(endpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    return { ok: true };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let result = {};
  try {
    result = await res.json();
  } catch {
    // Response may be empty on network errors
  }

  if (!res.ok) {
    throw new Error(
      result.error ||
        'Inquiry could not be saved. Please contact us by phone or WhatsApp.',
    );
  }

  return result;
}

export function validateIntakeStep(step, data) {
  switch (step) {
    case 1:
      return (
        data.state &&
        data.name.trim().length >= 2 &&
        data.phone.trim().length >= 10 &&
        isValidEmail(data.email)
      );
    case 2: {
      const cityValid =
        data.city &&
        (data.city !== 'other' || data.district.trim().length >= 2);
      return (
        cityValid &&
        data.location.trim().length >= 2 &&
        data.landSize &&
        Number(data.landSize) > 0 &&
        data.roadWidth &&
        Number(data.roadWidth) > 0
      );
    }
    case 3: {
      if (data.totalRooms === '' || Number(data.totalRooms) < 0) return false;
      if (['hotel', 'ultraMega'].includes(data.projectType)) {
        return Number(data.totalRooms) >= 10;
      }
      return true;
    }
    default:
      return true;
  }
}
