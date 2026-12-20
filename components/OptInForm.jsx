"use client";
// The one opt-in form used on every page. Posts to /api/lead, which creates the
// contact in GoHighLevel tagged with the magnet and the page. On success it
// fires the Meta Pixel Lead event and sends the visitor to the thank-you page.
import React from "react";
import { MAGNETS, BUSINESS_TYPES, REVENUE_BANDS, CONSENT } from "@/components/site.config";

export const OPTED_IN_KEY = "pd-opted-in";

export default function OptInForm({
  magnet = "playbook",
  title,
  cta,
  defaultBusinessType = "",
  extra = "",          // free text added to the CRM note (calculator inputs)
  onBeforeRedirect,    // called after a successful submit, before leaving the page
  compact = false,
}) {
  const m = MAGNETS[magnet];
  const uid = React.useId();
  const id = (n) => `${uid}-${n}`;
  const [busy, setBusy] = React.useState(false);
  const [errors, setErrors] = React.useState({});
  const [failed, setFailed] = React.useState("");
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
      if (!res.ok || !json.ok) throw new Error(json.error || "failed");

      const qs = new URLSearchParams(window.location.search);
      if (!qs.has("test") && typeof window.fbq === "function") {
        const eventID = magnet + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
        window.fbq("track", "Lead", { content_name: m.name, content_category: magnet }, { eventID });
      }
      try { localStorage.setItem(OPTED_IN_KEY, magnet); } catch (err) {}
      if (onBeforeRedirect) onBeforeRedirect();
      window.location.assign(m.thanks);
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

  return (
    <form className={"pd-form" + (compact ? " pd-form--compact" : "")} onSubmit={onSubmit} noValidate={false} aria-label={m.name + " form"}>
      {title && <p className="pd-form__title">{title}</p>}
      <div className="pd-form__grid">
        {field("firstName", "First name", { type: "text", autoComplete: "given-name", maxLength: 80 })}
        {field("phone", "Mobile phone", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "(555) 555-5555", maxLength: 40 })}
      </div>
      {field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email", maxLength: 160 })}
      {needsSite && field("website", "Website address", { type: "text", autoComplete: "url", inputMode: "url", placeholder: "yourbusiness.com", maxLength: 200 })}
      {needsBiz && (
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
