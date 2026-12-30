// "Talk to a person." Saves the visitor in GoHighLevel, assigned to Dylan, and
// texts Dylan, only Dylan. The visitor is never texted from here.
//
// When the new CRM takes over, only save() and tellDylan() below have to change.
import { NextResponse } from "next/server";
import { handoffText, oneLine, TEXTS_BOX } from "@/lib/chat/agent";
import { seal, open, allow, visitorIp, sameSite, cleanPage, chatOff, isPreview } from "@/lib/chat/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const GHL = "https://services.leadconnectorhq.com";
const LOCATION_ID = process.env.GHL_LOCATION_ID || "xbWRB6dunUVALzKIgbMB";
// Dylan's own contact and user in the Pierson Digital account. Ids, not secrets.
const DYLAN_CONTACT_ID = process.env.CHAT_ALERT_CONTACT_ID || "tMOg1OdETCqwCl1ZpZ8Q";
const DYLAN_USER_ID = "lDPtpDRqMYAea2nm9sDU";

const json = (body, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
const str = (v, n) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, n) : "");

function usPhone(raw) {
  const d = raw.replace(/\D/g, "");
  const ten = d.length === 11 && d[0] === "1" ? d.slice(1) : d;
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(ten) ? "+1" + ten : "";
}

async function ghl(method, path, body, version = "2021-07-28") {
  try {
    const res = await fetch(GHL + path, {
      method,
      headers: { Authorization: "Bearer " + process.env.GHL_API_TOKEN, Version: version, "Content-Type": "application/json", Accept: "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(9000),
    });
    const text = await res.text();
    let data = null;
    try { data = JSON.parse(text); } catch (e) {}
    if (!res.ok) console.error("[chat] GoHighLevel", method, path.split("?")[0], res.status, text.slice(0, 200));
    return { ok: res.ok, data };
  } catch (e) {
    console.error("[chat] GoHighLevel", method, path.split("?")[0], String(e && e.message).slice(0, 200));
    return { ok: false, data: null };
  }
}

// Someone already in GoHighLevel keeps the name and details on file. A stranger
// typing their number here can't change them.
async function findContact({ phone, email }) {
  for (const [k, v] of [["number", phone], ["email", email]]) {
    if (!v) continue;
    const r = await ghl("GET", `/contacts/search/duplicate?locationId=${LOCATION_ID}&${k}=${encodeURIComponent(v)}`);
    const id = r.data && r.data.contact && r.data.contact.id;
    if (id) return id;
  }
  return "";
}

async function save(lead, transcript) {
  let id = await findContact(lead);
  const known = !!id;
  if (!id) {
    const [firstName, ...rest] = lead.name.split(/\s+/);
    const r = await ghl("POST", "/contacts/", {
      locationId: LOCATION_ID, firstName, lastName: rest.join(" ") || undefined,
      phone: lead.phone || undefined, email: lead.email || undefined,
      companyName: lead.business || undefined, source: "Website chat", assignedTo: DYLAN_USER_ID,
    });
    id = (r.data && r.data.contact && r.data.contact.id) || "";
  }
  if (!id) return false;
  const note = [
    "Website chat: asked to talk to Dylan.",
    known && "Already in GoHighLevel, so nothing on the card was changed. They typed: " + lead.name,
    lead.phone && "Phone: " + lead.phone,
    lead.email && "Email: " + lead.email,
    lead.business && "Business: " + lead.business,
    lead.need && "Wants: " + lead.need,
    "Page: " + lead.page,
    lead.textsOk ? `Texts about this: YES, ticked "${TEXTS_BOX}"` : "Texts: NOT ticked, call or email only",
    "Saved " + new Date().toISOString(),
    transcript && "\nThe chat:\n" + transcript,
  ].filter(Boolean).join("\n").slice(0, 9000);
  await Promise.all([
    ghl("POST", `/contacts/${id}/notes`, { body: note }),
    ghl("POST", `/contacts/${id}/tags`, { tags: ["website chat", lead.textsOk ? "chat: texts ok" : "chat: no texts"] }),
  ]);
  return true;
}

async function tellDylan(message) {
  const sms = { type: "SMS", contactId: DYLAN_CONTACT_ID, message };
  if ((await ghl("POST", "/conversations/messages", sms, "2021-04-15")).ok) return true;
  // The text didn't go: email the same words instead.
  const html = message.split("\n").map((l) => l.replace(/&/g, "&amp;").replace(/</g, "&lt;")).join("<br>");
  return (await ghl("POST", "/conversations/messages", { type: "Email", contactId: DYLAN_CONTACT_ID, subject: "Website chat: someone wants to talk to you", html }, "2021-04-15")).ok;
}

export async function POST(request) {
  if (chatOff()) return json({ ok: false, error: "off" }, 404);
  if (!sameSite(request)) return json({ ok: false, error: "bad_origin" }, 403);
  let d;
  try { d = await request.json(); } catch (e) { return json({ ok: false, error: "bad_request" }, 400); }
  if (!d || typeof d !== "object") return json({ ok: false, error: "bad_request" }, 400);

  const state = open(d.state);
  if (!state) return json({ ok: false, error: "expired" }, 409);
  // A hidden box people never see, and a form filled in faster than anyone types: a bot.
  if (str(d.company_url, 200) || Date.now() - state.t < 2500) return json({ ok: true });

  const typedPhone = str(d.phone, 40);
  const lead = {
    name: str(d.name, 80).replace(/\s+/g, " "),
    phone: usPhone(typedPhone),
    email: str(d.email, 160).toLowerCase(),
    business: str(d.business, 100),
    need: str(d.need, 600),
    textsOk: d.textsOk === true,
    page: cleanPage(d.page),
  };
  const fields = {};
  if (!lead.name) fields.name = "Enter your name.";
  if (typedPhone && !lead.phone) fields.phone = "Enter a 10-digit US number, or use email.";
  if (lead.email && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(lead.email)) fields.email = "Check your email address.";
  if (!typedPhone && !lead.email) fields.phone = "Add a phone number or an email, so Dylan can reach you.";
  if (Object.keys(fields).length) return json({ ok: false, error: "invalid", fields }, 422);
  if (!lead.phone) lead.textsOk = false;

  const ip = visitorIp(request);
  // The same person pressing twice is one message.
  if (!allow("same:" + (lead.phone || lead.email), 1, 10 * 60000)) return json({ ok: true });
  if (!allow("hand:" + ip, 4, 3600000)) return json({ ok: false, error: "busy" }, 429);

  const message = handoffText(lead);
  const sentState = seal({ ...state, sent: 1 });
  if (isPreview()) {
    console.log("[chat] preview, nothing sent. Dylan would get:\n" + message);
    return json({ ok: true, preview: message, state: sentState });
  }

  const transcript = state.h
    .map((m) => (m.role === "user" ? "Visitor: " + m.text : "Assistant: " + m.a.reply))
    .join("\n").slice(-6000);
  // More than 25 in a day is somebody playing. They're still saved, without a text each.
  const loud = allow("texts", 25, 24 * 3600000);
  const [saved, told] = await Promise.all([save(lead, transcript), loud ? tellDylan(message) : false]);
  if (!saved && !told) {
    globalThis.__pdChatBuckets && globalThis.__pdChatBuckets.delete("same:" + (lead.phone || lead.email));
    return json({ ok: false, error: "not_sent" }, 502);
  }
  if (!told) console.error("[chat] saved, but Dylan was NOT told about " + oneLine(lead.name, 40));
  return json({ ok: true, state: sentState });
}
