// Business names while someone types on /go/playbook and /go/business-check.
// Needs GOOGLE_API_KEY (see app/api/check/route.js). Without it the page asks for the town and website by hand instead.
import { NextResponse } from "next/server";
import { suggest } from "@/lib/google-places.mjs";
import { tooMany } from "@/lib/too-many.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const no = (status = 200) => NextResponse.json({ ok: false, places: [] }, { status });
export async function GET(request) {
  const q = new URL(request.url).searchParams, text = String(q.get("q") || "").trim().slice(0, 90), token = String(q.get("t") || "");
  const key = process.env.GOOGLE_API_KEY || process.env.PAGESPEED_API_KEY;
  if (!key || text.length < 3 || !/^[a-z0-9]{16,36}$/.test(token)) return no();
  if (tooMany("find", request, 300)) return no(429);
  try { const places = await suggest(key, text, token); return places ? NextResponse.json({ ok: true, places }) : no(); } catch (e) { return no(); }
}
