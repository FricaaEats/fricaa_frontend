const GEOCODE_URL = import.meta.env.VITE_GEOCODE_URL || "https://api.mapbox.com/search/geocode/v6/forward";
    
/**
 * One-off forward geocode for a plain address string. Used as a fallback
 * when AddressAutofill's onRetrieve never fired — e.g. the browser's own
 * native autofill wrote the address in directly, bypassing Mapbox's
 * suggestion dropdown entirely, so we never got coordinates that way.
 */
export async function geocodeAddress(address) {
  if (!address?.trim()) return null;

  const token = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;
  const url = `${GEOCODE_URL}?q=${encodeURIComponent(address)}&country=ca&limit=1&access_token=${token}`;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const feature = data.features?.[0];
    if (!feature) return null;
    const [lng, lat] = feature.geometry.coordinates;
    return { lat, lng };
  } catch (err) {
    console.error("Fallback geocode failed:", err);
    return null;
  }
}