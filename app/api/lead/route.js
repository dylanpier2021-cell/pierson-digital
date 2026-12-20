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
import { MAGNETS, BUSINESS_TYPES, REVENUE_BANDS } from "@/components/site.config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GHL = "https://services.leadconnectorhq.com";
// The "Pierson Digital" sub-account. An id, not a secret; the token is the secret.
const DEFAULT_LOCATION_ID = "xbWRB6dunUVALzKIgbMB";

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

async function ghl(path, token, body) {
  const res = await fetch(GHL + path, {
    method: "POST",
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
