"use client";
// Client onboarding: four short steps and a review, filled in by the client
// after they pay or with Dylan during the meeting. Answers save in this
// browser as they're typed, so a closed tab or a dropped connection loses
// nothing. Posts to /api/onboarding, which writes everything to GoHighLevel.
import React from "react";
import LandingShell from "@/components/LandingShell";
import { SECTIONS, ACCESS_STATUS, checkField, isShown, intakeText } from "@/components/onboarding.config";

const DRAFT_KEY = "pd-onboarding-draft";
const FALLBACK_EMAIL = "artem@piersondigitalmarketing.com"; // delivery: onboarding answers and access invites

// Links from the close process can prefill the basics:
// /onboarding?name=Jane%20Doe&email=jane@x.com&phone=5555555555&business=Acme%20LLC
const PREFILL = { name: "ownerName", email: "email", phone: "mobile", business: "legalName" };

function readDraft() {
  try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || "null"); } catch (e) { return null; }
}
function writeDraft(d) {
  try { localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch (e) {}
}

function Field({ f, values, setValue, error, id }) {
  const v = values[f.name];
  const errId = id + "-err";
  const helpId = id + "-help";
  const describedBy = [f.help && helpId, error && errId].filter(Boolean).join(" ") || undefined;
  const common = {
    id, name: f.name,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": describedBy,
  };
  const label = (
    <span className="pd-ob__label">
      {f.label}{!f.required && f.type !== "access" && <span className="pd-ob__opt"> (optional)</span>}
    </span>
  );
  const help = f.help && <p className="pd-ob__help" id={helpId}>{f.help}</p>;
  const err = error && <p className="pd-field__err" id={errId}>{error}</p>;

  if (f.type === "checkboxes") {
    const list = Array.isArray(v) ? v : [];
    return (
      <fieldset className="pd-field pd-ob__set" aria-describedby={describedBy} id={id} tabIndex={-1}>
        <legend>{label}</legend>
        {help}
        <div className="pd-ob__checks">
          {f.options.map((o) => (
            <label key={o} className="pd-ob__check">
              <input
                type="checkbox" checked={list.includes(o)}
                onChange={(e) => setValue(f.name, e.target.checked ? [...list, o] : list.filter((x) => x !== o))}
              />
              <span>{o}</span>
            </label>
          ))}
        </div>
        {err}
      </fieldset>
    );
  }

  if (f.type === "access") {
    const a = v || { status: "", detail: "" };
    return (
      <fieldset className="pd-field pd-ob__set pd-ob__access" aria-describedby={describedBy} id={id} tabIndex={-1}>
        <legend>{label}</legend>
        <div className="pd-ob__chips" role="radiogroup" aria-label={f.label}>
          {ACCESS_STATUS.map((o) => (
            <label key={o} className={"pd-ob__chip" + (a.status === o ? " is-on" : "")}>
              <input type="radio" name={f.name} value={o} checked={a.status === o}
                onChange={() => setValue(f.name, { ...a, status: o })} />
              <span>{o}</span>
            </label>
          ))}
        </div>
        {a.status && a.status !== "I don't have one" && (
          <input
            type="text" className="pd-ob__detail" aria-label={f.label + ": " + f.detail}
            placeholder={f.detail} maxLength={200} value={a.detail || ""}
            onChange={(e) => setValue(f.name, { ...a, detail: e.target.value })}
          />
        )}
        {err}
      </fieldset>
    );
  }

  let input;
  if (f.type === "textarea") {
    input = <textarea {...common} rows={f.rows || 3} maxLength={f.max} placeholder={f.placeholder} value={v || ""} onChange={(e) => setValue(f.name, e.target.value)} />;
  } else if (f.type === "select") {
    input = (
      <select {...common} value={v || ""} onChange={(e) => setValue(f.name, e.target.value)}>
        <option value="" disabled>Choose one</option>
        {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  } else {
    input = (
      <input
        {...common} type={f.type === "tel" ? "tel" : f.type === "email" ? "email" : "text"}
        inputMode={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
        autoComplete={f.autoComplete || "off"} maxLength={f.max} placeholder={f.placeholder}
        value={v || ""} onChange={(e) => setValue(f.name, e.target.value)}
      />
    );
  }
  return (
    <div className="pd-field">
      <label htmlFor={id}>{label}</label>
      {help}
      {input}
      {err}
    </div>
  );
}

function Review({ values, goTo }) {
  return (
    <div className="pd-ob__review">
      {SECTIONS.map((s, i) => (
        <section key={s.key} className="pd-ob__rsec">
          <div className="pd-ob__rhead">
            <h3>{s.title}</h3>
            <button type="button" className="pd-ob__edit" onClick={() => goTo(i)}>Edit</button>
          </div>
          <dl>
            {s.fields.filter((f) => isShown(f, values)).map((f) => {
              const v = values[f.name];
              let out = "";
              if (f.type === "access") out = v && v.status ? v.status + (v.detail ? " · " + v.detail : "") : "";
              else if (f.type === "checkboxes") out = (v || []).join(", ");
              else out = (v || "").trim();
              return (
                <div key={f.name}>
                  <dt>{f.label}</dt>
                  <dd>{out || "—"}</dd>
                </div>
              );
            })}
          </dl>
        </section>
      ))}
    </div>
  );
}

export default function OnboardingPage() {
  const uid = React.useId();
  const [values, setValues] = React.useState({});
  const [step, setStep] = React.useState(0); // SECTIONS.length = review
  const [errors, setErrors] = React.useState({});
  const [busy, setBusy] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [fallback, setFallback] = React.useState(false);
  const [failed, setFailed] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [loaded, setLoaded] = React.useState(false);
  const topRef = React.useRef(null);

  React.useEffect(() => {
    const d = readDraft();
    const qs = new URLSearchParams(window.location.search);
    const fromLink = {};
    for (const [k, name] of Object.entries(PREFILL)) {
      const v = qs.get(k);
      if (v) fromLink[name] = v.slice(0, 160);
    }
    // A link's details only fill blanks, never overwrite what was typed.
    const base = (d && d.values) || {};
    const merged = { ...fromLink, ...Object.fromEntries(Object.entries(base).filter(([, v]) => v && (typeof v !== "string" || v.trim()))) };
    setValues(merged);
    if (d && typeof d.step === "number") setStep(Math.min(d.step, SECTIONS.length));
    setLoaded(true);
  }, []);

  React.useEffect(() => {
    if (loaded && !done) writeDraft({ values, step });
  }, [values, step, loaded, done]);

  const setValue = React.useCallback((name, v) => {
    setValues((prev) => ({ ...prev, [name]: v }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: "" } : prev));
  }, []);

  const fid = (name) => uid + "-" + name;
  const scrollTop = () => { if (topRef.current) topRef.current.scrollIntoView({ behavior: "smooth", block: "start" }); };

  function checkSection(i) {
    const errs = {};
    for (const f of SECTIONS[i].fields) {
      const e = checkField(f, values);
      if (e) errs[f.name] = e;
    }
    return errs;
  }

  function focusFirst(errs) {
    const first = Object.keys(errs).find((k) => errs[k]);
    if (!first) return;
    const el = document.getElementById(fid(first));
    if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ behavior: "smooth", block: "center" }); }
  }

  function next(e) {
    if (e) e.preventDefault();
    const errs = checkSection(step);
    if (Object.keys(errs).length) { setErrors(errs); focusFirst(errs); return; }
    setErrors({});
    setStep(step + 1);
    scrollTop();
  }
  function back() { setErrors({}); setStep(Math.max(0, step - 1)); scrollTop(); }
  function goTo(i) { setErrors({}); setStep(i); scrollTop(); }

  async function submit() {
    if (busy) return;
    // Recheck everything: a section may have changed after it was passed.
    for (let i = 0; i < SECTIONS.length; i++) {
      const errs = checkSection(i);
      if (Object.keys(errs).length) { setStep(i); setErrors(errs); setTimeout(() => focusFirst(errs), 50); return; }
    }
    setBusy(true); setFailed("");
    const body = { ...values, company_url: (document.getElementById(fid("hp")) || {}).value || "" };
    if (new URLSearchParams(window.location.search).has("nocrm")) body.forceNotConfigured = "1";
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 422 && json.fields) {
        const idx = SECTIONS.findIndex((s) => s.fields.some((f) => json.fields[f.name]));
        setBusy(false);
        setStep(idx < 0 ? 0 : idx);
        setErrors(json.fields);
        setTimeout(() => focusFirst(json.fields), 50);
        return;
      }
      if (res.status === 502 || res.status === 503) { setBusy(false); setFallback(true); scrollTop(); return; }
      if (!res.ok || !json.ok) throw new Error(json.error || "failed");
      setDone(true);
      try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
      scrollTop();
    } catch (err) {
      setBusy(false);
      setFailed("That didn't go through. Check your connection and try again. Your answers are saved on this device.");
    }
  }

  const summary = React.useMemo(() => intakeText(values), [values]);
  const mailto = "mailto:" + FALLBACK_EMAIL
    + "?subject=" + encodeURIComponent("Onboarding: " + (values.dba || values.legalName || values.ownerName || "new client"))
    + "&body=" + encodeURIComponent(summary);

  async function copy() {
    try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch (e) {}
  }

  const total = SECTIONS.length;
  const onReview = step === total;
  const section = SECTIONS[step];

  let body;
  if (done) {
    body = (
      <div className="pd-form pd-ob__card pd-ob__done" role="status">
        <p className="pd-form__title">You're all set</p>
        <p>Thanks{values.ownerName ? ", " + values.ownerName.split(" ")[0] : ""}. Your answers are with our delivery team, and Artem will reach out about next steps.</p>
        <p>If you picked "I'll send it today" for any account invites, send those when you can. That's the one thing that holds up launch.</p>
      </div>
    );
  } else if (fallback) {
    body = (
      <div className="pd-form pd-ob__card" role="alert">
        <p className="pd-form__title">One more step</p>
        <p>Our system didn't take the form just now. Your answers are saved on this device. Send them to us by email instead and we'll take it from there:</p>
        <a className="pd-form__btn pd-ob__btnlink" href={mailto}>Email my answers</a>
        <button type="button" className="pd-ob__ghost" onClick={copy}>{copied ? "Copied" : "Copy my answers"}</button>
        <p className="pd-ob__help">If the email button doesn't open anything, copy your answers and paste them into an email to {FALLBACK_EMAIL}.</p>
        <button type="button" className="pd-ob__edit" onClick={() => { setFallback(false); submit(); }}>Try sending again</button>
      </div>
    );
  } else {
    body = (
      <form className="pd-form pd-ob__card" onSubmit={onReview ? (e) => { e.preventDefault(); submit(); } : next} noValidate aria-labelledby={uid + "-h"}>
        <div className="pd-ob__progress" aria-hidden="true">
          {[...SECTIONS, { key: "review" }].map((s, i) => (
            <span key={s.key} className={i < step ? "is-done" : i === step ? "is-on" : ""} />
          ))}
        </div>
        <p className="pd-ob__step">{onReview ? "Last step: review" : `Step ${step + 1} of ${total}`}</p>
        <h2 className="pd-form__title" id={uid + "-h"}>{onReview ? "Check your answers" : section.title}</h2>
        <p className="pd-ob__intro">{onReview ? "Make sure everything's right, then send it over. You can edit any section." : section.intro}</p>

        {onReview ? (
          <Review values={values} goTo={goTo} />
        ) : (
          section.fields.filter((f) => isShown(f, values)).map((f) => (
            <Field key={f.name} f={f} values={values} setValue={setValue} error={errors[f.name]} id={fid(f.name)} />
          ))
        )}

        <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
          <label>Leave this empty<input type="text" id={fid("hp")} tabIndex={-1} autoComplete="off" /></label>
        </div>

        <div className="pd-ob__nav">
          {step > 0 && <button type="button" className="pd-ob__ghost" onClick={back}>Back</button>}
          <button type="submit" className="pd-form__btn" disabled={busy}>
            {onReview ? (busy ? "Sending…" : "Send to my team") : step === total - 1 ? "Review answers" : "Next"}
          </button>
        </div>
        {failed && <p className="pd-form__fail" role="alert">{failed}</p>}
        <p className="pd-form__consent">
          We never ask for passwords or card numbers, and you'll never need to send them. Your answers save on this device as you go. <a href="/privacy">Privacy Policy</a>.
        </p>
      </form>
    );
  }

  return (
    <LandingShell>
      <section className="cc-section cc-section--hero pd-ob">
        <div className="cc-container pd-ob__wrap" ref={topRef}>
          <div className="pd-ob__head">
            <div className="cc-eyebrow">CLIENT ONBOARDING</div>
            <h1 className="cc-h1">Welcome aboard. Let's get you set up.</h1>
            <p className="cc-lede">About 10 minutes. Everything here goes straight to the team building your system, so we can start right away.</p>
          </div>
          {loaded ? body : <div className="pd-form pd-ob__card" aria-busy="true"><p>Loading…</p></div>}
        </div>
      </section>
    </LandingShell>
  );
}
