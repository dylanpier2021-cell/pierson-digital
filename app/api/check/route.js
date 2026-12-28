// The full business check behind /go/playbook and /go/business-check: the Google listing, who comes up around it, and the homepage.
// The speed test runs beside it, in /api/speed.
//
// Needs one environment variable (Vercel → Project → Settings → Environment Variables):
//   GOOGLE_API_KEY   one Google key with two APIs turned on: "Places API (New)" and "PageSpeed Insights API".
//                    Places needs a billing account on the Google project. Each check makes one listing call and one or two
//                    searches. Google gives 1,000 of each free a month. Cap both at 30 a day in Google Cloud and it can't pass that.
// Each part stands alone. A part that can't run is left out, and the page shows no line for it. Nothing is ever made up or stored.
import { NextResponse } from "next/server";
import { details, rank } from "@/lib/google-places.mjs";
import { fetchPage, readPage } from "@/lib/read-site.mjs";
import { tooMany } from "@/lib/too-many.mjs";
import { TRADES, tradeOf } from "@/public/go/plan.js";
const OWN = new Set(["food", "beauty", "health", "auto", "remodel"]); // wide groups: a dentist is looked up as a dentist, not as a clinic

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const quiet = (p) => p.catch((e) => { console.error("[check]", e.name); return null; });

export async function POST(request) {
  let d; try { d = await request.json(); } catch (e) { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (tooMany("check", request, 12)) return NextResponse.json({ ok: false }, { status: 429 });
  const key = process.env.GOOGLE_API_KEY || process.env.PAGESPEED_API_KEY, id = clean(d.id, 200), token = clean(d.token, 40);
  const me = key && /^[\w-]{10,200}$/.test(id) ? await quiet(details(key, id, /^[a-z0-9]{16,36}$/.test(token) ? token : "")) : null;
  const picked = Object.hasOwn(TRADES, clean(d.trade, 20)) ? clean(d.trade, 20) : "", said = clean(d.word, 40).toLowerCase().replace(/[^a-z0-9 &'-]/g, ""), fix = d.fix === true && !!picked, trade = me && !fix ? tradeOf(me.type) : picked || "other"; // fix: the owner says Google has them filed wrong
  const word = (fix || !me ? said : "") || (me && !fix && OWN.has(trade) && me.typeName && !/^(store|service|health|establishment|point of interest)$/i.test(me.typeName) && me.typeName.toLowerCase()) || (trade !== "other" && TRADES[trade].word) || (me && me.typeName.toLowerCase()) || "", town = (me && me.town) || clean(d.town, 60), url = clean(d.url, 300) || (me && me.site) || "";
  const month = +new Date().toLocaleDateString("en-US", { month: "numeric", timeZone: "America/Chicago" }) - 1, night = TRADES[trade].lsa ? "emergency " + TRADES[trade].near(month).replace(" near me", "") : ""; // people whose furnace just quit search for this
  const [search, late, html] = await Promise.all([me && word && town ? quiet(rank(key, word, town, me)) : null, me && night && town ? quiet(rank(key, night, town, me)) : null, url ? quiet(fetchPage(url)) : ""]);
  const out = { ok: true, town, url, type: me ? me.type : "", trade, cat: me ? me.typeName : "", word, when: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "America/Chicago" }) };
  if (me) out.listing = { name: me.name, rating: me.rating, count: me.count, phone: me.phone, hours: me.hours, site: me.site, photos: me.photos, always: me.always, closes: me.closes };
  if (search) out.search = search; if (late) out.late = late;
  const site = readPage(html, word, town); if (site) out.site = site;
  return NextResponse.json(out);
}
