// Receives the client onboarding form (/onboarding) and writes it to the
// client's contact in GoHighLevel:
//   - creates or updates the contact by email/phone
//   - fills Legal Name, Business Name, Business Niche, Contract - Business
//     Address, Executive First/Last Name and Title, Open Times, and
//     Onboarding - Intake Notes (the full answers)
//   - adds the full answers as a note
//   - adds the tag "onboarding: intake submitted"
// A GoHighLevel workflow triggered by that tag sends the answers to Artem.
//
// Uses the same GHL_API_TOKEN / GHL_LOCATION_ID variables as /api/lead.
import { NextResponse } from "next/server";
import { ALL_FIELDS, checkField, isShown, intakeText, phoneDigits, ACCESS_STATUS } from "@/components/onboarding.config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GHL = "https://services.leadconnectorhq.com";
const DEFAULT_LOCATION_ID = "xbWRB6dunUVALzKIgbMB"; // "Pierson Digital" sub-account
const ONBOARDING_TAG = "onboarding: intake submitted";

// Contact custom field ids in the Pierson Digital sub-account.
const FIELD_IDS = {
  legal_name: "hySpM44wot41CuDKpttV",
  business_name: "T2ptORfl6qpCVl6WfFUv",
  business_niche: "hAEujamooLWE4VQlEYYH",
  contract__business_address: "BRqg9OHkILhfndFK2yfT",
  onboarding__intake_notes: "6zJqR2XsXKWtPhbSZEsC",
  executive_first_name: "Cf4FZogf1CGtRsZ4JWMt",
  executive_last_name: "yJNVRrXTkBZuEgYp9JWl",
  executive_title: "STMYcvVMFMuBN5NsBUfD",
  open_times: "ZoiW6vJoYrQ540zKhmhG",
};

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

// Keep only known fields, in the shape each type expects.
function pick(raw) {
  const out = {};
  for (const f of ALL_FIELDS) {
    const v = raw[f.name];
    if (f.type === "access") {
      const status = v && ACCESS_STATUS.includes(v.status) ? v.status : "";
      const detail = v && typeof v.detail === "string" ? v.detail.trim().slice(0, 200) : "";
      out[f.name] = { status, detail };
    } else if (f.type === "checkboxes") {
      out[f.name] = Array.isArray(v) ? v.filter((o) => f.options.includes(o)) : [];
    } else {
      out[f.name] = typeof v === "string" ? v.trim().slice(0, (f.max || 200) + 1) : "";
    }
  }
  return out;
}

export async function POST(request) {
  let raw;
  try { raw = await request.json(); } catch (e) {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  if (!raw || typeof raw !== "object") return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  // Honeypot: real people never fill this.
  if (typeof raw.company_url === "string" && raw.company_url.trim()) return NextResponse.json({ ok: true });

  const values = pick(raw);
  const fields = {};
  for (const f of ALL_FIELDS) {
    const err = checkField(f, values);
    if (err) fields[f.name] = err;
    // Access details are free text too: no card numbers there either.
    if (f.type === "access" && /\d{13,}/.test((values[f.name].detail || "").replace(/[ -]/g, ""))) {
      fields[f.name] = "That looks like a card number. Please don't put card numbers here.";
    }
  }
  if (Object.keys(fields).length) {
    return NextResponse.json({ ok: false, error: "invalid", fields }, { status: 422 });
  }

  const note = intakeText(values);
  const token = process.env.GHL_API_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID || DEFAULT_LOCATION_ID;

  if (!token) {
    if (process.env.NODE_ENV !== "production" && !raw.forceNotConfigured) {
      console.log("[onboarding] GHL not configured. Would send:\n" + note);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[onboarding] GHL_API_TOKEN missing. Intake NOT saved for", values.email);
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const [firstName, ...rest] = values.ownerName.split(/\s+/);
  const lastName = rest.join(" ");
  const businessName = values.dba || values.legalName;
  let website = values.website;
  if (website && !/^https?:\/\//i.test(website) && /\./.test(website)) website = "https://" + website;

  const custom = {
    legal_name: values.legalName,
    business_name: businessName,
    business_niche: values.niche,
    contract__business_address: values.address,
    onboarding__intake_notes: note,
    executive_first_name: firstName,
    executive_last_name: lastName,
    executive_title: values.ownerTitle,
    open_times: values.hours,
  };

  // No tags on the upsert: that field replaces the contact's existing tags.
  const contactBody = {
    locationId,
    firstName,
    lastName,
    email: values.email.toLowerCase(),
    phone: "+1" + phoneDigits(values.mobile),
    companyName: businessName,
    customFields: Object.entries(custom).filter(([, v]) => v).map(([k, v]) => ({ id: FIELD_IDS[k], field_value: v })),
  };
  if (website && /\./.test(website)) contactBody.website = website;

  const up = await ghl("/contacts/upsert", token, contactBody);
  const contactId = up.json && up.json.contact && up.json.contact.id;
  if (!up.ok || !contactId) {
    console.error("[onboarding] GHL upsert failed", up.status, up.text.slice(0, 400));
    return NextResponse.json({ ok: false, error: "crm_error" }, { status: 502 });
  }

  const [t, n] = await Promise.all([
    ghl(`/contacts/${contactId}/tags`, token, { tags: [ONBOARDING_TAG] }),
    ghl(`/contacts/${contactId}/notes`, token, { body: note }),
  ]);
  if (!t.ok) console.error("[onboarding] GHL add-tag failed", t.status, t.text.slice(0, 300));
  if (!n.ok) console.error("[onboarding] GHL note failed", n.status, n.text.slice(0, 300));
  // Without the tag Artem's workflow never fires, so treat that as a failure
  // and let the page offer the email fallback. The answers are already saved.
  if (!t.ok) return NextResponse.json({ ok: false, error: "crm_error", saved: true }, { status: 502 });

  return NextResponse.json({ ok: true });
}
