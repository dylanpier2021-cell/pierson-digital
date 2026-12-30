"use client";
// The one opt-in form used on every page. Posts to /api/lead, which creates the
// contact in GoHighLevel tagged with the magnet and the page. On success it
// fires the Meta Pixel Lead event and sends the visitor to the thank-you page.
import React from "react";
import { MAGNETS, BUSINESS_TYPES, REVENUE_BANDS, CONSENT } from "@/components/site.config";

export const OPTED_IN_KEY = "pd-opted-in";
// Kept for this tab only, so the calendar on the next page can fill in what the
// visitor just typed. Never put in the page's own address.
export const VISITOR_KEY = "pd-visitor";

// Safety net. If the server can't reach GoHighLevel (token not set yet, or the
// CRM is down), the visitor gets GoHighLevel's own embedded form instead of an
// error, so the opt-in still lands in the CRM.
const GHL_FORM_ID = "nmXfnpr9D3N57nJJzNkT"; // "Lead Leak Playbook (website)"
const GHL_ORIGINS = ["https://api.leadconnectorhq.com", "https://link.msgsndr.com"];

function isGhlSubmit(data) {
  let text = "";
  try { text = typeof data === "string" ? data : JSON.stringify(data); } catch (e) { return false; }
  return /set-sticky-contacts|form-submit|form_submit|formSubmitted|submission/i.test(text);
}

function GhlFallback({ onSubmitted }) {
  React.useEffect(() => {
    if (!document.getElementById("ghl-form-embed-js")) {
      const s = document.createElement("script");
      s.id = "ghl-form-embed-js"; s.src = "https://link.msgsndr.com/js/form_embed.js"; s.async = true;
      document.body.appendChild(s);
    }
    let fired = false;
    const onMessage = (event) => {
      if (!GHL_ORIGINS.includes(event.origin) || fired || !isGhlSubmit(event.data)) return;
      fired = true;
      onSubmitted();
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onSubmitted]);
  return (
    <iframe
      src={"https://api.leadconnectorhq.com/widget/form/" + GHL_FORM_ID}
      id={"inline-" + GHL_FORM_ID}
      title="Your details"
      data-layout="{'id':'INLINE'}"
      data-trigger-type="alwaysShow"
      data-activation-type="alwaysActivated"
      data-deactivation-type="neverDeactivate"
      data-form-name="Lead Leak Playbook (website)"
      data-height="430"
      data-layout-iframe-id={"inline-" + GHL_FORM_ID}
      data-form-id={GHL_FORM_ID}
      style={{ width: "100%", height: 430, border: "none", borderRadius: 8 }}
    />
  );
}

export default function OptInForm({
  magnet = "playbook",
  title,
  cta,
  defaultBusinessType = "",
  extra = "",          // free text added to the CRM note (calculator inputs)
  onBeforeRedirect,    // called after a successful submit, before leaving the page
  compact = false,
  known = null,        // { businessType, revenue } already picked by tapping (TapForm)
}) {
  const m = MAGNETS[magnet];
  const uid = React.useId();
  const id = (n) => `${uid}-${n}`;
  const [busy, setBusy] = React.useState(false);
  const [errors, setErrors] = React.useState({});
  const [failed, setFailed] = React.useState("");
  const [fallback, setFallback] = React.useState(false);

  const finish = React.useCallback(() => {
    const qs = new URLSearchParams(window.location.search);
    if (!qs.has("test") && typeof window.fbq === "function") {
      const eventID = magnet + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
      window.fbq("track", "Lead", { content_name: m.name, content_category: magnet }, { eventID });
    }
    try { localStorage.setItem(OPTED_IN_KEY, magnet); } catch (err) {}
    if (onBeforeRedirect) onBeforeRedirect();
    window.location.assign(m.thanks);
  }, [magnet, m, onBeforeRedirect]);
  const needsBiz = magnet !== "calculator";
  const needsSite = magnet === "audit";

  async function onSubmit(e) {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(f.entries());
    body.magnet = magnet;
    body.page = window.location.pathname;
    body.extra = extra;
    if (new URLSearchParams(window.location.search).has("nocrm")) body.forceNotConfigured = "1"; // test the safety net
    setBusy(true); setErrors({}); setFailed("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 422 && json.fields) {
        setErrors(json.fields);
        setBusy(false);
        const first = Object.keys(json.fields)[0];
        const el = document.getElementById(id(first));
        if (el) el.focus();
        return;
      }
      if (res.status === 503 || res.status === 502) { setBusy(false); setFallback(true); return; }
      if (!res.ok || !json.ok) throw new Error(json.error || "failed");
      try {
        sessionStorage.setItem(VISITOR_KEY, JSON.stringify({ first_name: body.firstName, email: body.email, phone: body.phone }));
      } catch (err) {}
      finish();
    } catch (err) {
      setBusy(false);
      setFailed("That didn't go through. Please try again, or email hello@piersondigitalmarketing.com and we'll send it over.");
    }
  }

  const field = (name, label, props) => (
    <div className="pd-field">
      <label htmlFor={id(name)}>{label}</label>
      <input
        id={id(name)} name={name} required
        aria-invalid={errors[name] ? "true" : undefined}
        aria-describedby={errors[name] ? id(name + "-err") : undefined}
        {...props}
      />
      {errors[name] && <p className="pd-field__err" id={id(name + "-err")}>{errors[name]}</p>}
    </div>
  );
  const select = (name, label, options, defaultValue) => (
    <div className="pd-field">
      <label htmlFor={id(name)}>{label}</label>
      <select
        id={id(name)} name={name} required defaultValue={defaultValue || ""}
        aria-invalid={errors[name] ? "true" : undefined}
        aria-describedby={errors[name] ? id(name + "-err") : undefined}
      >
        <option value="" disabled>Choose one</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {errors[name] && <p className="pd-field__err" id={id(name + "-err")}>{errors[name]}</p>}
    </div>
  );

  if (fallback) {
    return (
      <div className={"pd-form" + (compact ? " pd-form--compact" : "")}>
        <p className="pd-form__title">One last step</p>
        <p style={{ margin: 0, fontSize: 15 }}>Confirm your details below and we'll send it right over.</p>
        <GhlFallback onSubmitted={finish} />
        <p className="pd-form__consent">
          Free. {CONSENT} <a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms</a>.
        </p>
      </div>
    );
  }

  return (
    <form className={"pd-form" + (compact ? " pd-form--compact" : "")} onSubmit={onSubmit} noValidate={false} aria-label={m.name + " form"}>
      {title && <p className="pd-form__title">{title}</p>}
      <div className="pd-form__grid">
        {field("firstName", "First name", { type: "text", autoComplete: "given-name", maxLength: 80 })}
        {field("phone", "Mobile phone", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "(555) 555-5555", maxLength: 40 })}
      </div>
      {field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email", maxLength: 160 })}
      {needsSite && field("website", "Website address", { type: "text", autoComplete: "url", inputMode: "url", placeholder: "yourbusiness.com", maxLength: 200 })}
      {known && Object.entries(known).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      {needsBiz && !known && (
        <div className="pd-form__grid">
          {select("businessType", "Business type", BUSINESS_TYPES, defaultBusinessType)}
          {select("revenue", "Monthly revenue", REVENUE_BANDS)}
        </div>
      )}
      {/* Honeypot: hidden from people and screen readers, bots fill it. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Leave this empty<input type="text" name="company_url" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" className="pd-form__btn" disabled={busy}>
        {busy ? "Sending…" : (cta || m.cta)}
      </button>
      {failed && <p className="pd-form__fail" role="alert">{failed}</p>}
      <p className="pd-form__consent">
        Free. {CONSENT} <a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms</a>.
      </p>
    </form>
  );
}
