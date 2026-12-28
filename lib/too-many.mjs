// A soft limit for one visitor, by the hour. Each server keeps its own count, so also set a daily cap on the key in Google Cloud.
const seen = new Map();
export function tooMany(what, request, most, now = Date.now()) {
  const k = what + ":" + ((request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown"), hits = (seen.get(k) || []).filter((t) => now - t < 36e5);
  hits.push(now); if (seen.size > 5000) seen.clear(); seen.set(k, hits);
  return hits.length > most;
}
