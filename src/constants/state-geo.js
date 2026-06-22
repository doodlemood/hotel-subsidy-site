/** ISO 3166-2 geo tags for state policy & city pages */

export const STATE_GEO = {
  maharashtra: { geoRegion: 'IN-MH', geoPlacename: 'Maharashtra, India' },
  gujarat: { geoRegion: 'IN-GJ', geoPlacename: 'Gujarat, India' },
  rajasthan: { geoRegion: 'IN-RJ', geoPlacename: 'Rajasthan, India' },
  karnataka: { geoRegion: 'IN-KA', geoPlacename: 'Karnataka, India' },
  'andhra-pradesh': { geoRegion: 'IN-AP', geoPlacename: 'Andhra Pradesh, India' },
  telangana: { geoRegion: 'IN-TG', geoPlacename: 'Telangana, India' },
  'madhya-pradesh': { geoRegion: 'IN-MP', geoPlacename: 'Madhya Pradesh, India' },
};

export const DEFAULT_GEO = { geoRegion: 'IN', geoPlacename: 'India' };

export function getStateGeo(stateId) {
  return STATE_GEO[stateId] ?? DEFAULT_GEO;
}
