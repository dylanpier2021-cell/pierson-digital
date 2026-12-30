// Server-only helpers for the chat: a signed copy of the conversation, so nobody
// can put words in the assistant's mouth, and simple limits, so nobody can run up
// a bill or flood Dylan's phone.
import { createHash, createHmac, timingSafeEqual } from "crypto";

const MAX_AGE_MS = 12 * 60 * 60 * 1000;

function key() {
  const seed = process.env.CHAT_SECRET || process.env.GHL_API_TOKEN || process.env.ANTHROPIC_API_KEY;
  if (seed) return createHash("sha256").update("pd-chat-v1:" + seed).digest();
  // No key anywhere means a preview or a laptop: nothing real can be sent from it.
  return createHash("sha256").update("pd-chat-preview").digest();
}
const mac = (body) => createHmac("sha256", key()).update(body).digest("base64url");

export function seal(state) {
  const body = Buffer.from(JSON.stringify(state)).toString("base64url");
  return body + "." + mac(body);
}

export function open(token) {
  if (typeof token !== "string" || token.length > 80000) return null;
  const dot = token.lastIndexOf(".");
  if (dot < 1) return null;
  const body = token.slice(0, dot);
  const a = Buffer.from(token.slice(dot + 1)), b = Buffer.from(mac(body));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  let s;
  try { s = JSON.parse(Buffer.from(body, "base64url").toString("utf8")); } catch (e) { return null; }
  if (!s || typeof s.t !== "number" || !Array.isArray(s.h)) return null;
  if (Date.now() - s.t > MAX_AGE_MS || s.t > Date.now() + 60000) return null;
  return s;
}

// Counts per running copy of the server. It stops one person hammering the chat.
// The hard ceiling on cost is the monthly limit set on the AI key itself.
const buckets = globalThis.__pdChatBuckets || (globalThis.__pdChatBuckets = new Map());
export function allow(name, max, windowMs) {
  const now = Date.now();
  if (buckets.size > 5000) for (const [k, v] of buckets) if (v.until < now) buckets.delete(k);
  const b = buckets.get(name);
  if (!b || b.until < now) { buckets.set(name, { n: 1, until: now + windowMs }); return true; }
  b.n += 1;
  return b.n <= max;
}

export const visitorIp = (req) =>
  (req.headers.get("x-real-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0] || "unknown").trim();

// Browsers send Origin on every POST. Another website's page can't use this chat.
export function sameSite(req) {
  const origin = req.headers.get("origin");
  if (!origin || origin === "null") return req.headers.get("sec-fetch-site") === "same-origin";
  try { return new URL(origin).host === (req.headers.get("x-forwarded-host") || req.headers.get("host")); }
  catch (e) { return false; }
}

export const cleanPage = (v) => {
  const p = typeof v === "string" ? v.split(/[?#]/)[0].replace(/[^\w\-/]/g, "").slice(0, 80) : "";
  return p.startsWith("/") ? p : "/";
};

// Real only where the live site's settings are present.
export const isPreview = () => !process.env.GHL_API_TOKEN && process.env.VERCEL_ENV !== "production";
export const chatOff = () => process.env.CHAT_AGENT === "off" || (!process.env.GHL_API_TOKEN && !isPreview());
