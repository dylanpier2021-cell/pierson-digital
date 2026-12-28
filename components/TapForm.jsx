"use client";
// The free playbook form, started by tapping. Two taps (trade, monthly
// revenue), then name, phone and email. The easy questions come first and the
// contact details last. Sending is OptInForm's job, so tracking, the CRM and
// the fallback form work the same as everywhere else.
import React from "react";
import OptInForm from "@/components/OptInForm";
import { Icon } from "@/components/icons";
import { REVENUE_BANDS } from "@/components/site.config";

// Short label on the button, the full BUSINESS_TYPES value sent to the CRM.
export const TRADES = [
  { k: "cleaning", l: "Cleaning", v: "Cleaning" },
  { k: "landscaping", l: "Landscaping", v: "Landscaping or lawn care" },
  { k: "roofing", l: "Roofing", v: "Roofing" },
  { k: "remodeling", l: "Remodeling", v: "Remodeling" },
  { k: "junk", l: "Junk removal", v: "Junk removal" },
  { k: "flooring", l: "Flooring", v: "Epoxy or flooring" },
  { k: "hvac", l: "HVAC, plumbing, electric", v: "HVAC, plumbing or electrical" },
  { k: "other", l: "Something else", v: "Other local business" },
];

export default function TapForm({ onTrade }) {
  const [trade, setTrade] = React.useState(null);
  const [revenue, setRevenue] = React.useState("");
  const [step, setStep] = React.useState(0);
  const head = React.useRef(null);
  const moved = React.useRef(false);

  // Move focus to the new question, so a keyboard or screen reader follows it.
  React.useEffect(() => {
    if (moved.current && head.current) head.current.focus({ preventScroll: true });
  }, [step]);
  const go = (n) => { moved.current = true; setStep(n); };

  const titles = ["What kind of work do you do?", "About how much do you bring in a month?", "Where should we send it?"];
  return (
    <div className="tp-form">
      <div className="tp-form__top">
        <span className="tp-form__free">Free playbook</span>
        <span className="tp-form__bar" aria-hidden="true">{titles.map((t, i) => <i key={t} className={i <= step ? "is-on" : ""} />)}</span>
        <span className="tp-form__n">{step + 1} of 3</span>
      </div>
      <p className="tp-form__q" ref={head} tabIndex={-1}>{titles[step]}</p>
      {step === 0 && (
        <div className="tp-chips">
          {TRADES.map((t) => (
            <button type="button" key={t.k} className={trade && trade.k === t.k ? "is-on" : ""}
              onClick={() => { setTrade(t); if (onTrade) onTrade(t.k); go(1); }}>{t.l}</button>
          ))}
        </div>
      )}
      {step === 1 && (
        <div className="tp-chips">
          {REVENUE_BANDS.map((r) => (
            <button type="button" key={r} className={revenue === r ? "is-on" : ""} onClick={() => { setRevenue(r); go(2); }}>{r}</button>
          ))}
        </div>
      )}
      {step === 2 && <OptInForm magnet="playbook" known={{ businessType: trade.v, revenue }} />}
      <div className="tp-form__foot">
        {step > 0
          ? <button type="button" className="tp-form__back" onClick={() => go(step - 1)}>Back</button>
          : <span>Two taps, then tell us where to send it.</span>}
      </div>
    </div>
  );
}
