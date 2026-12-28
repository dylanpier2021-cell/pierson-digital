// Reads a business from Google Maps for the free check. Nothing Google sends back is stored: it's shown once, then gone.
// Google allows keeping only a business's ID.
const API = "https://places.googleapis.com/v1/";
const CHAMPAIGN = { circle: { center: { latitude: 40.1164, longitude: -88.2434 }, radius: 50000 } };
const ask = async (key, path, mask, body, ms = 9000) => {
  const res = await fetch(API + path, { method: body ? "POST" : "GET", cache: "no-store", signal: AbortSignal.timeout(ms), headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": mask }, body: body && JSON.stringify(body) });
  const json = await res.json().catch(() => null);
  if (!res.ok) { console.error("[places] Google said", res.status, String((json && json.error && json.error.message) || "").slice(0, 160)); return null; }
  return json || {};
};

// Names while they type. token groups the typing and the pick into one session, which Google bills as one.
export async function suggest(key, input, token) {
  const j = await ask(key, "places:autocomplete", "suggestions.placePrediction.placeId,suggestions.placePrediction.structuredFormat", { input, sessionToken: token, includedRegionCodes: ["us"], includePureServiceAreaBusinesses: true, locationBias: CHAMPAIGN }, 5000);
  if (!j) return null;
  return (j.suggestions || []).map((s) => s.placePrediction).filter((p) => p && p.placeId && p.structuredFormat && p.structuredFormat.mainText)
    .map((p) => ({ id: p.placeId, name: p.structuredFormat.mainText.text, where: (p.structuredFormat.secondaryText || {}).text || "" })).slice(0, 5);
}

const part = (a, type) => (((a || []).find((x) => (x.types || []).includes(type)) || {}).longText) || "";
export async function details(key, id, token) {
  const p = await ask(key, `places/${encodeURIComponent(id)}?languageCode=en${token ? "&sessionToken=" + encodeURIComponent(token) : ""}`, "id,displayName,rating,userRatingCount,websiteUri,nationalPhoneNumber,regularOpeningHours.weekdayDescriptions,photos.name,primaryType,primaryTypeDisplayName,addressComponents,location,businessStatus");
  if (!p || !p.id) return null;
  return { id: p.id, name: (p.displayName || {}).text || "", rating: p.rating || 0, count: p.userRatingCount || 0, site: p.websiteUri || "", phone: !!p.nationalPhoneNumber, hours: !!(p.regularOpeningHours && (p.regularOpeningHours.weekdayDescriptions || []).length), photos: (p.photos || []).length, type: p.primaryType || "", typeName: (p.primaryTypeDisplayName || {}).text || "", town: part(p.addressComponents, "locality") || part(p.addressComponents, "administrative_area_level_3"), at: p.location || null };
}

// Who comes up when someone looks for that trade in that town, and where this business is in the list.
export async function rank(key, word, town, me) {
  const j = await ask(key, "places:searchText", "places.id,places.displayName,places.rating,places.userRatingCount", { textQuery: `${word} in ${town}`, pageSize: 20, languageCode: "en", includePureServiceAreaBusinesses: true, ...(me.at ? { locationBias: { circle: { center: me.at, radius: 15000 } } } : {}) });
  const l = j && j.places; if (!l || l.length < 3) return null;
  const row = (p, i) => ({ name: (p.displayName || {}).text || "", rating: p.rating || 0, count: p.userRatingCount || 0, ...(p.id === me.id ? { you: true, at: i + 1 } : {}) });
  const place = l.findIndex((p) => p.id === me.id) + 1, rows = l.map(row), top = rows.slice(0, 5);
  if (!top.some((r) => r.you)) top.push(place ? rows[place - 1] : { name: me.name, rating: me.rating, count: me.count, you: true, at: `${l.length}+` });
  return { word, town, place, of: l.length, top };
}
