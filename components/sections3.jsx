"use client";
import React from "react";
import { Icon } from "@/components/icons";
import { useViewWidth } from "@/components/ClientOnly";
const { useState: useState3, useEffect: useEffect3, useRef: useRef3 } = React;

// ===== Live Demo — interactive missed-call → text-back simulator =====
function LiveDemo() {
  const vw = useViewWidth();
  const [step, setStep] = useState3(0); // 0 idle, 1 ringing, 2 missed, 3 typing, 4 sent, 5 reply, 6 booked
  const [playing, setPlaying] = useState3(false);

  const reset = () => { setStep(0); setPlaying(false); };
  const play = () => {
    setStep(0);
    setPlaying(true);
  };

  useEffect3(() => {
    if (!playing) return;
    const timings = [900, 1400, 1100, 1100, 1500, 1400];
    if (step < 6) {
      const t = setTimeout(() => setStep(step + 1), timings[step] || 1200);
      return () => clearTimeout(t);
    } else {
      setPlaying(false);
    }
  }, [step, playing]);

  return (
    <section className="cc-section cc-section--card" id="live-demo" style={{ scrollMarginTop: 80 }}>
      <div className="cc-container">
        <div style={{
          background: "hsl(var(--card))",
          border: "1px solid hsl(var(--border))",
          borderRadius: 24,
          overflow: "hidden",
          padding: 0,
          display: "grid",
          gridTemplateColumns: vw < 900 ? "1fr" : "1fr 1fr",
        }}>
          {/* Left copy */}
          <div style={{ padding: vw < 900 ? 32 : 56, display: "flex", flexDirection: "column", gap: 20, justifyContent: "center" }}>
            <div className="cc-eyebrow">
              <span className="cc-live-dot" />
              TRY IT LIVE · NO SIGN-UP
            </div>
            <h2 className="cc-h2" style={{ fontSize: "clamp(28px, 3vw, 40px)" }}>
              Press play. Watch a missed call become a booked job.
            </h2>
            <p className="cc-lede">
              This is roughly what your customer sees the second the system kicks in. The whole sequence — from missed call to confirmed appointment — runs in under 90 seconds in production.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button className="cc-btn" onClick={play} disabled={playing}>
                {playing ? <><span className="cc-spinner" /> Playing…</> : <><Icon.play size={12} /> Run the demo</>}
              </button>
              <button className="cc-btn cc-btn--ghost" onClick={reset}>
                <Icon.refresh size={14} /> Reset
              </button>
            </div>
            <DemoTimeline step={step} />
          </div>

          {/* Right phone */}
          <div style={{
            background: "hsl(var(--page))",
            borderLeft: vw < 900 ? "none" : "1px solid hsl(var(--border))",
            borderTop: vw < 900 ? "1px solid hsl(var(--border))" : "none",
            padding: 32, display: "grid", placeItems: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            <div className="cc-grid-bg" style={{ opacity: 0.6 }} />
            <DemoPhone step={step} />
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoTimeline({ step }) {
  const items = [
    { at: 0, label: "Call comes in" },
    { at: 2, label: "Missed → text fires" },
    { at: 4, label: "Customer replies" },
    { at: 6, label: "Job booked" },
  ];
  return (
    <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 4 }}>
      {items.map((it, i) => {
        const done = step >= it.at + 1;
        const active = step >= it.at && step < (items[i + 1]?.at ?? 99);
        return (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "8px 0",
            color: done || active ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
            transition: "color 0.3s",
          }}>
            <span style={{
              width: 18, height: 18, borderRadius: "50%",
              border: "1.5px solid",
              borderColor: done ? "hsl(var(--accent))" : active ? "hsl(var(--accent))" : "hsl(var(--border-strong))",
              background: done ? "hsl(var(--accent))" : "transparent",
              color: "white",
              display: "grid", placeItems: "center",
              flexShrink: 0,
              transition: "all 0.3s",
            }}>
              {done && <Icon.check size={11} stroke={3} />}
            </span>
            <span style={{ fontSize: 14, fontFamily: "var(--font-mono)", letterSpacing: "0.02em" }}>
              {it.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function DemoPhone({ step }) {
  return (
    <div className="cc-phone" style={{ maxWidth: 320 }}>
      <div className="cc-phone__screen">
        <div className="cc-phone__notch" />
        <div className="cc-phone__statusbar">
          <span>9:41</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "hsl(var(--muted-foreground))" }}>Pierson Digital</span>
        </div>

        {step === 0 && (
          <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
            <div>
              <div style={{ width: 60, height: 60, margin: "0 auto 16px", borderRadius: "50%", background: "hsl(var(--muted))", display: "grid", placeItems: "center" }}>
                <Icon.phone size={24} stroke={1.8} />
              </div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Waiting for a call…</div>
              <div style={{ fontSize: 12.5, color: "hsl(var(--muted-foreground))", marginTop: 4 }}>Press play to start</div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 24, textAlign: "center" }} className="cc-fade-up">
            <div>
              <div style={{ width: 80, height: 80, margin: "0 auto 18px", borderRadius: "50%", background: "hsl(var(--accent-soft))", color: "hsl(var(--accent))", display: "grid", placeItems: "center" }} className="cc-pulse-ring">
                <Icon.phone size={30} stroke={1.8} />
              </div>
              <div style={{ fontWeight: 600, fontSize: 17 }}>Incoming…</div>
              <div style={{ fontSize: 13, color: "hsl(var(--muted-foreground))", marginTop: 4, fontFamily: "var(--font-mono)" }}>(555) 218-4567</div>
            </div>
          </div>
        )}

        {step >= 2 && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 14px", gap: 8, overflow: "hidden" }}>
            <div className="cc-fade-up" style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px 12px",
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 12,
            }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#fee2e2", color: "#dc2626", display: "grid", placeItems: "center" }}>
                <Icon.phoneMissed size={14} stroke={2.2} />
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>Missed call</div>
                <div style={{ fontSize: 11, color: "hsl(var(--muted-foreground))" }}>(555) 218-4567 · just now</div>
              </div>
            </div>

            {step === 3 && (
              <div className="cc-fade-up" style={{
                alignSelf: "flex-end",
                padding: "10px 14px",
                background: "hsl(var(--accent))",
                color: "white",
                borderRadius: 18,
                borderBottomRightRadius: 4,
                fontSize: 12.5,
                display: "flex", gap: 4,
              }}>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "white", animation: "cc-fade-up 0.8s infinite" }} />
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "white", animation: "cc-fade-up 0.8s 0.2s infinite" }} />
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "white", animation: "cc-fade-up 0.8s 0.4s infinite" }} />
              </div>
            )}

            {step >= 4 && (
              <div className="cc-sms__bubble cc-sms__bubble--out cc-fade-up">
                Hi! Thanks for calling — sorry we missed you. How can we help?
              </div>
            )}
            {step >= 5 && (
              <div className="cc-sms__bubble cc-sms__bubble--in cc-fade-up">
                Do you have any availability this week?
              </div>
            )}
            {step >= 6 && (
              <div className="cc-sms__bubble cc-sms__bubble--out cc-fade-up" style={{ background: "hsl(142 71% 40%)" }}>
                You're booked for Tue 2pm. Confirm here → piersondigital.co/c/9k4
              </div>
            )}
            {step >= 6 && (
              <div className="cc-fade-up" style={{
                marginTop: "auto",
                padding: 10,
                background: "hsl(142 71% 96%)",
                color: "hsl(142 60% 25%)",
                borderRadius: 10,
                fontSize: 12,
                display: "flex", alignItems: "center", gap: 8,
                border: "1px solid hsl(142 50% 80%)",
              }}>
                <Icon.check size={14} stroke={2.4} />
                <span><strong>Booked — 2:00pm today.</strong> Calendar synced.</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ===== Final CTA =====
function FinalCTA() {
  return (
    <section className="cc-section cc-section--card" style={{ padding: "64px 0 96px" }}>
      <div className="cc-container">
        <div style={{
          padding: "80px 32px",
          textAlign: "center",
          background: "hsl(var(--card))",
          border: "1px solid hsl(var(--border))",
          borderRadius: 24,
          position: "relative",
          overflow: "hidden",
        }}>
          <div className="cc-grid-bg" />
          <div style={{ position: "relative" }}>
            <div className="cc-eyebrow" style={{ marginBottom: 16 }}>READY WHEN YOU ARE</div>
            <h2 className="cc-h2" style={{ maxWidth: 720, margin: "0 auto" }}>
              Ready to grow your business online?
            </h2>
            <p className="cc-lede" style={{ margin: "16px auto 32px" }}>
              Free 30-minute strategy call — no slideshow, no pressure. We'll map out exactly how to grow your traffic, leads, and revenue.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="cc-btn cc-btn--lg">Book a Free Call <Icon.arrowUpRight size={14} /></button>
              <button className="cc-btn cc-btn--ghost cc-btn--lg">See pricing</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== Footer =====
function Footer() {
  const cols = [
    { h: "Product", links: ["Services overview", "How it works", "Pricing", "Results", "FAQ"] },
    { h: "Services", links: ["SEO", "Meta Ads", "Custom Websites", "CRM & Automation", "The Full Growth System"] },
    { h: "Company", links: ["Book a call", "Contact", "Our work", "Privacy Policy", "Terms & Conditions"] },
  ];
  return (
    <footer className="cc-footer">
      <div className="cc-container">
        <div className="cc-footer__grid">
          <div>
            <div className="cc-nav__brand" style={{ marginBottom: 16 }}>
              <span className="cc-logo">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8a5 5 0 0 1 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="11.5" cy="11.5" r="1.5" fill="currentColor" />
                </svg>
              </span>
              <span>Pierson Digital</span>
            </div>
            <p style={{ fontSize: 14, color: "hsl(var(--muted-foreground))", lineHeight: 1.6, maxWidth: 280, margin: 0 }}>
              Full-service digital marketing agency — SEO, Meta Ads, custom websites, and CRM — headquartered in Champaign, IL, with teams in Dallas, TX and Nashville, TN. Results-focused.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h} className="cc-footer__col">
              <h5>{c.h}</h5>
              {c.links.map((l) => <a key={l} href="#">{l}</a>)}
            </div>
          ))}
        </div>
        <div className="cc-footer__bottom">
          <span>© 2026 Pierson Digital.</span>
          <span>BUILT IN CHAMPAIGN COUNTY, IL</span>
        </div>
      </div>
    </footer>
  );
}

export const Sections3 = { LiveDemo, FinalCTA };
