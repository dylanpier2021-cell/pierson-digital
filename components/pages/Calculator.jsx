"use client";
// "How many leads are you losing to missed calls?" The visitor types their own
// numbers; the result is shown after the opt-in, on the thank-you page.
// The math uses only what they enter. No industry averages are assumed.
import React from "react";
import LandingShell from "@/components/LandingShell";
import CalendarEmbed from "@/components/CalendarEmbed";
import MetaPixelEvents from "@/components/MetaPixelEvents";
import OptInForm from "@/components/OptInForm";

const STORE = "pd-calc";
const WEEKS_PER_MONTH = 52 / 12;

export function compute({ missed, job, closeOf10 }) {
  const callsMonth = missed * WEEKS_PER_MONTH;
  const jobsMonth = callsMonth * (closeOf10 / 10);
  return { callsMonth: Math.round(callsMonth), jobsMonth: Math.round(jobsMonth * 10) / 10, perMonth: Math.round(jobsMonth * job), perYear: Math.round(jobsMonth * job * 12) };
}
const usd = (n) => "$" + n.toLocaleString("en-US");
const num = (v, max) => { const n = Number(String(v).replace(/[^\d.]/g, "")); return Number.isFinite(n) ? Math.min(Math.max(n, 0), max) : 0; };

function Num({ id, label, hint, value, onChange, prefix }) {
  return (
    <div className="pd-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={id + "-hint"} placeholder={prefix || ""} />
      <p id={id + "-hint"} style={{ margin: 0, fontSize: 13.5, color: "#444" }}>{hint}</p>
    </div>
  );
}

export function CalculatorLanding() {
  const [missed, setMissed] = React.useState("");
  const [job, setJob] = React.useState("");
  const [close, setClose] = React.useState("");
  const inputs = { missed: num(missed, 5000), job: num(job, 1000000), closeOf10: num(close, 10) };
  const ready = inputs.missed > 0 && inputs.job > 0 && inputs.closeOf10 > 0;
  const r = compute(inputs);
  const extra = ready
    ? `Calculator: ${inputs.missed} missed calls a week, ${usd(inputs.job)} average job, ${inputs.closeOf10} of 10 callers become customers. Estimate: ${usd(r.perMonth)} a month, ${usd(r.perYear)} a year.`
    : "Calculator: no numbers entered.";

  return (
    <LandingShell>
      <section className="cc-section cc-section--card cc-section--hero" style={{ paddingTop: 40 }}>
        <div className="cc-container">
          <div className="pd-head" style={{ marginBottom: 32 }}>
            <div className="cc-eyebrow">FREE CALCULATOR</div>
            <h1 className="cc-h1" style={{ fontSize: "clamp(34px, 4.8vw, 60px)" }}>How much are missed calls costing you?</h1>
            <p className="cc-lede">Three numbers from your own business. One answer in dollars. Takes about a minute.</p>
          </div>
          <div className="pd-calc">
            <div className="pd-form" role="group" aria-label="Your numbers">
              <p className="pd-form__title">Step 1. Your numbers</p>
              <Num id="c-missed" label="Calls you miss in a week" hint="Check your phone's missed-call list for last week." value={missed} onChange={setMissed} />
              <Num id="c-job" label="What an average job is worth ($)" hint="Your typical invoice, not your biggest." value={job} onChange={setJob} />
              <Num id="c-close" label="Out of 10 callers, how many become customers?" hint="Your best guess. A number from 1 to 10." value={close} onChange={setClose} />
              <div className="pd-result" aria-live="polite" style={{ marginTop: 6 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>Missed calls are costing you about</div>
                <div className={"pd-result__n" + (ready ? " pd-result__blur" : "")} aria-hidden="true">{ready ? "$8,888" : "$ ?"}</div>
                <div style={{ fontSize: 15 }}>{ready ? "a month. Your number is ready. Tell us where to send it." : "Fill in the three boxes above."}</div>
              </div>
            </div>
            <OptInForm
              magnet="calculator"
              title="Step 2. See your number"
              extra={extra}
              onBeforeRedirect={() => { try { sessionStorage.setItem(STORE, JSON.stringify(inputs)); } catch (e) {} }}
            />
          </div>
        </div>
      </section>
    </LandingShell>
  );
}

export function CalculatorThanks() {
  const [inputs, setInputs] = React.useState(undefined);
  React.useEffect(() => {
    try { setInputs(JSON.parse(sessionStorage.getItem(STORE)) || null); } catch (e) { setInputs(null); }
  }, []);
  const has = inputs && inputs.missed > 0 && inputs.job > 0 && inputs.closeOf10 > 0;
  const r = has ? compute(inputs) : null;
  return (
    <LandingShell logoLink>
      <section className="cc-section cc-section--card cc-section--hero" style={{ paddingTop: 40 }}>
        <div className="cc-container" style={{ maxWidth: 820, textAlign: "center" }}>
          <div className="cc-eyebrow" style={{ marginBottom: 14 }}>YOUR NUMBER</div>
          {has ? (
            <>
              <h1 className="cc-h1" style={{ fontSize: "clamp(30px, 4vw, 48px)" }}>Missed calls are costing you about</h1>
              <div className="pd-result" style={{ marginTop: 22 }}>
                <div className="pd-result__n">{usd(r.perMonth)}</div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>a month. About {usd(r.perYear)} a year.</div>
              </div>
              <p className="cc-lede" style={{ margin: "22px auto 0" }}>
                The math: {inputs.missed} missed calls a week is about {r.callsMonth} a month. At {inputs.closeOf10} in 10, that's about {r.jobsMonth} jobs, at {usd(inputs.job)} each.
              </p>
              <p style={{ margin: "14px auto 0", fontSize: 14.5, color: "hsl(var(--muted-foreground))", maxWidth: 620 }}>
                This is an estimate from your own numbers. It assumes none of those callers ring back, so treat it as the most you could be losing, not a promise of what you'd gain.
              </p>
            </>
          ) : (
            <>
              <h1 className="cc-h1" style={{ fontSize: "clamp(30px, 4vw, 48px)" }}>Thanks. We've got your details.</h1>
              {inputs === null && (
                <p className="cc-lede" style={{ margin: "16px auto 0" }}>
                  We couldn't find your numbers on this device. <a href="/missed-call-calculator" style={{ textDecoration: "underline" }}>Run the calculator again.</a>
                </p>
              )}
            </>
          )}
        </div>
      </section>
      <section className="cc-section" id="book">
        <div className="cc-container" style={{ maxWidth: 900 }}>
          <div className="pd-head">
            <div className="cc-eyebrow">NEXT STEP</div>
            <h2 className="cc-h2">Want that money back? Book a call.</h2>
            <p className="cc-lede">Missed-call text-back replies to every missed caller in seconds. Twenty minutes and we'll show you how it would work on your phone line.</p>
          </div>
          <MetaPixelEvents event="Schedule" contentCategory="thank-you" />
          <CalendarEmbed />
        </div>
      </section>
    </LandingShell>
  );
}
