export const BBOX = {
  lngMin: 5.8,
  lngMax: 15.1,
  latMin: 47.2,
  latMax: 55.1,
  w: 295,
  h: 400,
}

export function lngToX(lng) {
  return ((lng - BBOX.lngMin) / (BBOX.lngMax - BBOX.lngMin)) * BBOX.w
}

export function latToY(lat) {
  return ((BBOX.latMax - lat) / (BBOX.latMax - BBOX.latMin)) * BBOX.h
}

export function xyToLatLng(x, y) {
  return {
    lng: BBOX.lngMin + (x / BBOX.w) * (BBOX.lngMax - BBOX.lngMin),
    lat: BBOX.latMax - (y / BBOX.h) * (BBOX.latMax - BBOX.latMin),
  }
}

/**
 * Regionen für die Karten-Frage: Ankerpunkte, dem Klick wird die Region
 * des nächstgelegenen Ankers zugeordnet.
 */
export const REGIONS = [
  { name: 'Berlin & Umland', lat: 52.52, lng: 13.4 },
  { name: 'Brandenburg-Süd (Lausitz)', lat: 51.76, lng: 14.33 },
  { name: 'Brandenburg-Nord', lat: 52.92, lng: 12.8 },
  { name: 'Ostsachsen (Dresden–Görlitz)', lat: 51.1, lng: 14.5 },
  { name: 'Leipzig & Nordwestsachsen', lat: 51.34, lng: 12.37 },
  { name: 'Raum Chemnitz & Erzgebirge', lat: 50.83, lng: 12.92 },
  { name: 'Halle & Saalekreis', lat: 51.48, lng: 11.97 },
  { name: 'Magdeburger Land', lat: 52.13, lng: 11.62 },
  { name: 'Mecklenburg (Schweriner Land)', lat: 53.63, lng: 11.41 },
  { name: 'Vorpommern & Rostock', lat: 54.09, lng: 12.14 },
  { name: 'Thüringen-Nord (Erfurt/Weimar)', lat: 50.98, lng: 11.03 },
  { name: 'Thüringen-Süd', lat: 50.61, lng: 10.69 },
  { name: 'Hamburg & Norddeutschland', lat: 53.55, lng: 9.99 },
  { name: 'Nordwesten (Bremen/Hannover)', lat: 53.08, lng: 8.8 },
  { name: 'Nordhessen & Südniedersachsen', lat: 51.31, lng: 9.49 },
  { name: 'Rheinland & Ruhrgebiet', lat: 51.45, lng: 7.01 },
  { name: 'Rhein-Main & Südwest', lat: 50.11, lng: 8.68 },
  { name: 'Franken', lat: 49.45, lng: 11.08 },
  { name: 'Baden-Württemberg', lat: 48.78, lng: 9.18 },
  { name: 'München & Oberbayern', lat: 48.14, lng: 11.58 },
]

export function distanceKm(a, b) {
  const rad = Math.PI / 180
  const dLat = (b.lat - a.lat) * rad
  const dLng = (b.lng - a.lng) * rad
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}

export function nearestRegion(loc) {
  return REGIONS.reduce((best, r) => (distanceKm(loc, r) < distanceKm(loc, best) ? r : best))
}
