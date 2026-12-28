// Runs Google's PageSpeed Insights on the address someone typed on /go/speed-test and sends back the score and the top three fixes.
//
// Needs one environment variable (Vercel → Project → Settings → Environment Variables):
//   GOOGLE_API_KEY   the same Google key as app/api/check. PAGESPEED_API_KEY still works too.
// Without it the page says the tester is busy. It never shows a made-up score.
// Nothing is stored: Google's terms don't allow keeping permanent copies of results.
import { NextResponse } from "next/server";
import { readResult } from "@/lib/speed.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 100;

const API = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
const BAD_SITE = /FAILED_DOCUMENT|ERRORED_DOCUMENT|DNS_FAILURE|NO_FCP|NOT_HTML|INTERSTITIAL|INSECURE_DOCUMENT|INVALID_URL|unable to (?:reliably )?load/i;

// A soft limit for one visitor. Each server keeps its own count, so also set a daily cap on the key in Google Cloud.
const seen = new Map();
function tooMany(ip, now = Date.now()) {
  const hits = (seen.get(ip) || []).filter((t) => now - t < 36e5);
  hits.push(now); seen.set(ip, hits);
  if (seen.size > 5000) seen.clear();
  return hits.length > 12;
}

function address(raw) {
  try {
    const u = new URL(String(raw || "").slice(0, 300));
    if (!/^https?:$/.test(u.protocol) || u.username || u.port) return "";
    return /^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(u.hostname) ? u.origin + u.pathname : "";
  } catch (e) { return ""; }
}

const say = (error, status) => NextResponse.json({ ok: false, error }, { status });

export async function POST(request) {
  let data; try { data = await request.json(); } catch (e) { return say("site", 400); }
  const url = address(data && data.url);
  if (!url) return say("site", 400);
  if (tooMany((request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown")) return say("busy", 429);

  const key = process.env.GOOGLE_API_KEY || process.env.PAGESPEED_API_KEY;
  if (!key) { console.error("[speed] GOOGLE_API_KEY missing. No test was run."); return say("busy", 503); }

  const q = new URLSearchParams({ url, strategy: "mobile", key });
  for (const c of ["performance", "seo", "accessibility"]) q.append("category", c);
  try {
    const res = await fetch(API + "?" + q, { cache: "no-store", signal: AbortSignal.timeout(85000) });
    const json = await res.json().catch(() => null);
    if (!res.ok) {
      const why = (json && json.error && json.error.message) || "";
      console.error("[speed] Google said", res.status, why.slice(0, 200));
      return BAD_SITE.test(why) ? say("site", 422) : say("busy", 503);
    }
    const out = readResult(json);
    if (!out) return say("site", 422);
    return NextResponse.json({ ok: true, ...out });
  } catch (e) {
    return e.name === "TimeoutError" || e.name === "AbortError" ? say("slow", 504) : say("busy", 503);
  }
}
