// Receives every opt-in form on the site and creates or updates the contact in
// GoHighLevel, tagged with the lead magnet and the page it came from.
//
// Needs two environment variables (Vercel → Project → Settings → Environment
// Variables). Without them a live deploy returns an error instead of silently
// dropping leads:
//   GHL_API_TOKEN    a GoHighLevel Private Integration token with contacts.write
//   GHL_LOCATION_ID  optional; defaults to the Pierson Digital sub-account
// Until the token is set, the form on the page falls back to the embedded
// GoHighLevel form, so opt-ins still land in the CRM.
import { NextResponse } from "next/server";
import { MAGNETS, BUSINESS_TYPES, REVENUE_BANDS, FUNNEL_NAMES } from "@/components/site.config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GHL = "https://services.leadconnectorhq.com";
// The "Pierson Digital" sub-account. An id, not a secret; the token is the secret.
const DEFAULT_LOCATION_ID = "xbWRB6dunUVALzKIgbMB";
// The "Funnel leads" pipeline there and its first stage. Also ids, not secrets.
const FUNNEL_PIPELINE = "00G77GurOYt2c2IRiar3";
// The two questions on the form. The same lists are in public/go/quick.js. Anything else is dropped.
const MAKES = ["Under $15K", "$15K to $30K", "$30K to $50K", "Over $50K"];
const SPENDS = ["Under $1K", "$1K to $2K", "$2K to $5K", "Over $5K"];
const FUNNEL_NEW_LEAD = "a264e3e4-aa62-468d-abd9-3135ad38edc5";

const clean = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function slugTag(s) {
  return s.toLowerCase().replace(/[^a-z0-9$]+/g, "-").replace(/^-|-$/g, "");
}

// US numbers only for now: 10 digits, or 11 starting with 1.
function normalizePhone(raw) {
  const d = (raw || "").replace(/\D/g, "");
  if (d.length === 10) return "+1" + d;
  if (d.length === 11 && d[0] === "1") return "+" + d;
  return "";
}

async function ghl(path, token, body, method = "POST") {
  const res = await fetch(GHL + path, {
    method,
    headers: {
      Authorization: "Bearer " + token,
      Version: "2021-07-28",
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch (e) {}
  return { ok: res.ok, status: res.status, json, text };
}

export async function POST(request) {
  let data;
  try { data = await request.json(); } catch (e) {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this. Pretend it worked.
  if (clean(data.company_url)) return NextResponse.json({ ok: true });

  // The ad funnels under /go send tapped answers and their own texting box.
  if (Object.hasOwn(FUNNEL_NAMES, clean(data.funnel, 40))) return saveFunnelLead(data);

  const magnet = MAGNETS[clean(data.magnet, 40)];
  const firstName = clean(data.firstName, 80);
  const email = clean(data.email, 160).toLowerCase();
  const phone = normalizePhone(clean(data.phone, 40));
  const businessType = BUSINESS_TYPES.includes(data.businessType) ? data.businessType : "";
  const revenue = REVENUE_BANDS.includes(data.revenue) ? data.revenue : "";
  let website = clean(data.website, 200);
  const page = clean(data.page, 200).replace(/[^\w\-/.]/g, "") || "/";
  const extra = clean(data.extra, 600);

  const errors = {};
  if (!magnet) errors.magnet = "Unknown form.";
  if (!firstName) errors.firstName = "Enter your first name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter a valid email.";
  if (!phone) errors.phone = "Enter a 10-digit US mobile number.";
  if (magnet && magnet.key !== "calculator") {
    if (!businessType) errors.businessType = "Pick your business type.";
    if (!revenue) errors.revenue = "Pick your monthly revenue.";
  }
  if (magnet && magnet.key === "audit") {
    if (!/^[^\s]+\.[^\s]{2,}$/.test(website)) errors.website = "Enter your website address.";
    else if (!/^https?:\/\//i.test(website)) website = "https://" + website;
  }
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "invalid", fields: errors }, { status: 422 });
  }

  const tags = [magnet.tag, "page: " + page, "source: website"];
  if (businessType) tags.push("type: " + slugTag(businessType));
  if (revenue) tags.push("revenue: " + slugTag(revenue));

  const note = [
    "Website opt-in: " + magnet.name,
    "Page: " + page,
    businessType && "Business type: " + businessType,
    revenue && "Monthly revenue: " + revenue,
    website && "Website: " + website,
    extra && extra,
    "Text and email consent shown and accepted on the form.",
  ].filter(Boolean).join("\n");

  const token = process.env.GHL_API_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID || DEFAULT_LOCATION_ID;

  if (!token || !locationId) {
    if (process.env.NODE_ENV !== "production" && !clean(data.forceNotConfigured)) {
      console.log("[lead] GHL not configured. Would send:", { firstName, email, phone, website, tags, note });
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[lead] GHL_API_TOKEN / GHL_LOCATION_ID missing. Lead NOT saved:", email);
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  // No tags on the upsert: that field overwrites the contact's existing tags.
  const contactBody = { locationId, firstName, email, phone, source: "Website: " + magnet.name };
  if (website) contactBody.website = website;
  const up = await ghl("/contacts/upsert", token, contactBody);
  const contactId = up.json && up.json.contact && up.json.contact.id;
  if (!up.ok || !contactId) {
    console.error("[lead] GHL upsert failed", up.status, up.text.slice(0, 400));
    return NextResponse.json({ ok: false, error: "crm_error" }, { status: 502 });
  }

  // The contact exists now, so a failure below must not lose the opt-in.
  const [t, n] = await Promise.all([
    ghl(`/contacts/${contactId}/tags`, token, { tags }),
    ghl(`/contacts/${contactId}/notes`, token, { body: note }),
  ]);
  if (!t.ok) console.error("[lead] GHL add-tags failed", t.status, t.text.slice(0, 300));
  if (!n.ok) console.error("[lead] GHL note failed", n.status, n.text.slice(0, 300));

  return NextResponse.json({ ok: true });
}

// A lead from one of the ad funnels (public/go). "started" is saved when
// someone leaves their details, "finished" when they answer every question.
// Texting automations must check for the tag "texts: yes" before they text.
async function saveFunnelLead(data) {
  const key = clean(data.funnel, 40);
  const firstName = clean(data.firstName, 80);
  const business = clean(data.business, 120);
  const website = clean(data.website, 200);
  const email = clean(data.email, 160).toLowerCase();
  const phone = normalizePhone(clean(data.phone, 40));

  const errors = {};
  if (!firstName) errors.firstName = "Please add your first name.";
  if (!business) errors.business = "Please add your business name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Please enter a full email address.";
  if (!phone) errors.phone = "Please enter a 10-digit US mobile number.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "invalid", fields: errors }, { status: 422 });

  const answers = Object.entries(data.answers && typeof data.answers === "object" ? data.answers : {})
    .slice(0, 8).map(([k, v]) => [clean(k, 20), clean(v, 80)]).filter(([k, v]) => k && v);
  const tool = Object.entries(data.tool && typeof data.tool === "object" ? data.tool : {})
    .slice(0, 8).map(([k, v]) => [clean(k, 20), clean(String(v), 80)]).filter(([k, v]) => k && v);
  // Which ad brought them. The page read it from the link on their first visit.
  const from = data.ad && typeof data.ad === "object" ? data.ad : {};
  const ad = Object.fromEntries(["source", "campaign", "adset", "ad", "ad_id"].map((k) => [k, clean(from[k], 120)]));
  const makes = MAKES.includes(data.makes) ? data.makes : "", spends = SPENDS.includes(data.spends) ? data.spends : "";
  const serious = MAKES.indexOf(makes) > 0 && SPENDS.indexOf(spends) > 0 ? "Yes" : makes && spends ? "Not yet" : "";
  const stage = data.stage === "finished" ? "finished" : "started";
  const textOk = data.textOk === true;

  const tags = ["funnel: " + key, "stage: " + stage, "source: website", ad.ad ? "ad: " + ad.ad.toLowerCase() : "ad: unknown"];
  if (stage === "finished") tags.push(data.fit === true ? "fit: yes" : "fit: no");
  if (serious) tags.push(serious === "Yes" ? "serious owner" : "not yet a fit");
  tags.push(textOk ? "texts: yes" : "texts: no");

  const note = [
    "Funnel: " + FUNNEL_NAMES[key] + " (" + stage + ")",
    "Ad: " + (ad.ad || "unknown"),
    ad.adset && "Ad set: " + ad.adset,
    ad.campaign && "Campaign: " + ad.campaign,
    ad.ad_id && "Ad ID: " + ad.ad_id,
    makes && "Business makes a month: " + makes,
    spends && "Would spend a month: " + spends,
    ...answers.map(([k, v]) => k + ": " + v),
    tool.length && "What they typed into the free tool:",
    ...tool.map(([k, v]) => k + ": " + v),
    website && "Website or page: " + website,
    data.must === true && "Agreed: we may use their photos, logo and reviews, or run the test, as the page said.",
    "Texting box: " + (textOk ? "ticked" : "left empty, so call or email only"),
  ].filter(Boolean).join("\n");

  const token = process.env.GHL_API_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID || DEFAULT_LOCATION_ID;
  if (!token) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[lead] GHL not configured. Would send:", { firstName, business, email, phone, website, tags, note });
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[lead] GHL_API_TOKEN missing. Funnel lead NOT saved:", key);
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const body = { locationId, firstName, email, phone, companyName: business, source: "Funnel: " + FUNNEL_NAMES[key] };
  if (/^[^\s]+\.[^\s]{2,}$/.test(website)) body.website = /^https?:\/\//i.test(website) ? website : "https://" + website;
  // Fields made in GoHighLevel on December 27, 2026. The ad set, campaign and ad ID are in the note.
  body.customFields = [["funnel", FUNNEL_NAMES[key]], ["ad_name", ad.ad || "unknown"], ["business_makes_a_month", makes], ["would_spend_a_month", spends], ["serious_owner", serious]].filter(([, v]) => v).map(([k, v]) => ({ key: k, field_value: v }));
  const up = await ghl("/contacts/upsert", token, body);
  const id = up.json && up.json.contact && up.json.contact.id;
  if (!up.ok || !id) {
    console.error("[lead] GHL upsert failed", up.status, up.text.slice(0, 400));
    return NextResponse.json({ ok: false, error: "crm_error" }, { status: 502 });
  }
  // Someone who comes back can answer differently. Take off the opposite tag first, so nobody carries both "texts: yes" and "texts: no".
  const old = [textOk ? "texts: no" : "texts: yes", serious && (serious === "Yes" ? "not yet a fit" : "serious owner")].filter(Boolean);
  const r = await ghl(`/contacts/${id}/tags`, token, { tags: old }, "DELETE");
  if (!r.ok) console.error("[lead] GHL remove-tags failed", r.status, r.text.slice(0, 200));
  const [t, n] = await Promise.all([
    ghl(`/contacts/${id}/tags`, token, { tags }),
    ghl(`/contacts/${id}/notes`, token, { body: note }),
  ]);
  // Put them in "Funnel leads" at New lead. A second card for the same person is refused by GoHighLevel's own setting, and that's fine.
  const o = await ghl("/opportunities/", token, { locationId, contactId: id, pipelineId: FUNNEL_PIPELINE, pipelineStageId: FUNNEL_NEW_LEAD, status: "open", name: business + ", " + FUNNEL_NAMES[key] });
  if (!o.ok) console.error("[lead] GHL pipeline card not added", o.status, o.text.slice(0, 200));
  if (!t.ok) console.error("[lead] GHL add-tags failed", t.status, t.text.slice(0, 300));
  if (!n.ok) console.error("[lead] GHL note failed", n.status, n.text.slice(0, 300));
  return NextResponse.json({ ok: true });
}
