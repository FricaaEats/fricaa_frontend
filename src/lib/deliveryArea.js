// Approximate bounding box around Nanaimo, BC — verify/tighten against an
// actual city-limits reference before relying on this for anything stricter
// than "reject obviously-wrong-city addresses."
export const NANAIMO_BBOX = { minLat: 49.05, maxLat: 49.28, minLng: -124.10, maxLng: -123.85 };

export function isInDeliveryArea(lat, lng) {
  if (lat == null || lng == null) return false;
  return (
    lat >= NANAIMO_BBOX.minLat && lat <= NANAIMO_BBOX.maxLat &&
    lng >= NANAIMO_BBOX.minLng && lng <= NANAIMO_BBOX.maxLng
  );
}
