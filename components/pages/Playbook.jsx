"use client";
import React from "react";
import { Layout } from "@/components/shared";
import { Icon } from "@/components/icons";
import { GHL_WEBHOOK_URL } from "@/components/leadConfig";

const KEY = "pd-playbook-unlocked";

// The seven leaks. Plain steps an owner can do without us.
const LEAKS = [
  {
    t: "Missed calls",
    why: "A caller who hits voicemail usually calls the next business on the list.",
    fix: [
      "Call your own number after hours and during a busy job. Hear what a customer hears.",
      "Turn on missed-call text-back so every missed caller gets a text within seconds.",
      "Record a voicemail greeting that says when you'll call back, then do it.",
    ],
  },
  {
    t: "Slow replies",
    why: "The first business to answer a new lead usually wins the job.",
    fix: [
      "Set one rule: every new call, form, and message gets an answer within 5 minutes during business hours.",
      "Send form and Facebook leads to your phone as a text, not just an email inbox.",
      "Pick one person who owns new leads each day.",
    ],
  },
  {
    t: "Your Google Business Profile",
    why: "For most local searches, the map results are seen before any website.",
    fix: [
      "Search your service plus your town on a phone. Note who shows in the top 3 and what they have that you don't.",
      "Fill in every field: services, service areas, hours, description.",
      "Add real photos of your work this month, and keep adding them.",
    ],
  },
  {
    t: "Reviews",
    why: "People compare your star count and how recent your reviews are before they call.",
    fix: [
      "Ask every happy customer the day the job is done, by text, with a direct link.",
      "Reply to every review, good or bad.",
      "Never buy reviews or write your own. It's against Google's rules and customers can tell.",
    ],
  },
  {
    t: "A website that doesn't get the call",
    why: "Most visitors are on a phone and decide in a few seconds.",
    fix: [
      "Open your site on your phone. Can you call or book with one tap, without scrolling?",
      "Say what you do and where you do it in the first line.",
      "Put real photos, real reviews, and one clear next step on every page.",
    ],
  },
  {
    t: "No follow-up",
    why: "Most people don't buy the first time they ask. If you quote once and go quiet, the job goes to whoever stays in touch.",
    fix: [
      "Follow up on every open quote at least 3 times over two weeks.",
      "Keep a simple list of every lead and where it stands.",
      "Text past customers before your busy season with one clear offer.",
    ],
  },
  {
    t: "Ads with no clear offer",
    why: "Boosting a post is not a campaign. Ads work when one specific offer goes to one page with one next step.",
    fix: [
      "Pick one offer a stranger would want (a free inspection, a free estimate today).",
      "Send the ad to one page about that offer, not your homepage.",
      "Judge it by cost per booked job, not likes or clicks.",
    ],
  },
];

const field = {
  width: "100%", padding: "13px 14px", fontSize: 16, borderRadius: 12,
  border: "1px solid hsl(var(--border-strong))", background: "hsl(var(--background))",
  color: "hsl(var(--foreground))", fontFamily: "inherit",
};

function OptInForm({ onDone }) {
  const [v, setV] = React.useState({ first_name: "", business: "", email: "", phone: "" });
  const [err, setErr] = React.useState("");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  function submit(e) {
    e.preventDefault();
    if (!v.first_name.trim() || !/^\S+@\S+\.\S+$/.test(v.email.trim()) || v.phone.replace(/\D/g, "").length < 10) {
      setErr("Please add your name, a valid email, and a 10-digit phone number.");
      return;
    }
    const test = new URLSearchParams(window.location.search).has("test");
    const eventID = "playbook-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
    if (!test) {
      if (GHL_WEBHOOK_URL) {
        try {
          fetch(GHL_WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ event: "playbook_lead", source: "Lead Leak Playbook page", event_id: eventID, ...v }),
            keepalive: true,
          }).catch(() => {});
        } catch (e2) {}
      }
      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead", { content_name: "Lead Leak Playbook", content_category: "playbook" }, { eventID });
      }
    } else {
      console.log("[test] would send playbook_lead", v);
    }
    try { localStorage.setItem(KEY, "1"); } catch (e3) {}
    onDone();
  }

  return (
    <form onSubmit={submit} noValidate style={{
      display: "grid", gap: 12, padding: 24, textAlign: "left",
      background: "hsl(var(--card))", border: "1px solid hsl(var(--border))",
      borderRadius: 20, boxShadow: "var(--shadow-card)",
    }}>
      <div style={{ fontWeight: 650, fontSize: 18, letterSpacing: "-0.01em" }}>Where should we send you?</div>
      <input style={field} placeholder="First name" autoComplete="given-name" value={v.first_name} onChange={set("first_name")} aria-label="First name" />
      <input style={field} placeholder="Business name" autoComplete="organization" value={v.business} onChange={set("business")} aria-label="Business name" />
      <input style={field} type="email" placeholder="Email" autoComplete="email" value={v.email} onChange={set("email")} aria-label="Email" />
      <input style={field} type="tel" placeholder="Mobile phone" autoComplete="tel" value={v.phone} onChange={set("phone")} aria-label="Mobile phone" />
      {err && <div role="alert" style={{ fontSize: 13.5, color: "hsl(0 72% 45%)" }}>{err}</div>}
      <button type="submit" className="cc-btn cc-btn--lg" style={{ justifyContent: "center" }}>
        Show me the playbook <Icon.arrowRight size={14} />
      </button>
      <p style={{ margin: 0, fontSize: 11.5, lineHeight: 1.5, color: "hsl(var(--muted-foreground))" }}>
        Free. Opens on this page right away. By submitting, you agree Pierson Digital may contact you by phone, text or email about the playbook and our services, including automated texts. Msg &amp; data rates may apply. Reply STOP to opt out. We never sell your info. Consent is not a condition of purchase. <a href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</a>.
      </p>
    </form>
  );
}

function PlaybookPage() {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    try { if (localStorage.getItem(KEY) === "1") setOpen(true); } catch (e) {}
  }, []);
  const narrow = typeof window !== "undefined" && window.innerWidth < 900;

  return (
    <Layout active="playbook">
      <section className="cc-section cc-section--card cc-section--hero">
        <div className="cc-container">
          <div style={{ display: "grid", gridTemplateColumns: narrow || open ? "1fr" : "1.1fr 0.9fr", gap: narrow ? 28 : 56, alignItems: "center", maxWidth: open ? 760 : undefined, margin: "0 auto" }}>
            <div style={{ textAlign: open ? "center" : "left" }}>
              <div className="cc-eyebrow" style={{ marginBottom: 14 }}>FREE PLAYBOOK · CHAMPAIGN COUNTY BUSINESS OWNERS</div>
              <h1 className="cc-h1" style={{ fontSize: "clamp(36px, 4.6vw, 58px)" }}>
                The 7 places local businesses lose customers.
              </h1>
              <p className="cc-lede" style={{ marginTop: 16, maxWidth: 560, marginLeft: open ? "auto" : 0, marginRight: open ? "auto" : 0 }}>
                {open
                  ? "Here it is. Work through one leak a day and you'll have the basics covered in a week."
                  : "The Lead Leak Playbook covers the same seven areas we check in our Lead Leak Audit. For each leak: why it costs you, and the steps to fix it yourself this week. No software to buy."}
              </p>
              {!open && (
                <ul style={{ listStyle: "none", padding: 0, margin: "22px 0 0", display: "grid", gap: 10, fontSize: 15.5 }}>
                  {["A 10-minute read, written for owners, not marketers", "7 leaks, each with 3 fixes you can do without us", "Opens on this page the second you submit"].map((b) => (
                    <li key={b} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ color: "hsl(var(--accent))", marginTop: 3 }}><Icon.check size={16} /></span>{b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {!open && <OptInForm onDone={() => { setOpen(true); window.scrollTo({ top: 0, behavior: "smooth" }); }} />}
          </div>
        </div>
      </section>

      {open && (
        <section className="cc-section">
          <div className="cc-container" style={{ maxWidth: 820 }}>
            <div style={{ display: "grid", gap: 16 }}>
              {LEAKS.map((l, i) => (
                <div key={l.t} style={{ padding: narrow ? 22 : 30, background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 18 }}>
                  <div className="cc-eyebrow cc-eyebrow--muted" style={{ marginBottom: 8 }}>LEAK {i + 1} OF 7</div>
                  <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>{l.t}</h2>
                  <p style={{ margin: "10px 0 16px", fontSize: 16, lineHeight: 1.6, color: "hsl(var(--muted-foreground))" }}>{l.why}</p>
                  <div style={{ fontWeight: 650, fontSize: 14, marginBottom: 8 }}>Fix it this week</div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 9, fontSize: 15.5, lineHeight: 1.55 }}>
                    {l.fix.map((f) => (
                      <li key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <span style={{ color: "hsl(var(--accent))", marginTop: 4, flexShrink: 0 }}><Icon.check size={15} /></span>{f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 28, padding: narrow ? 26 : 40, textAlign: "center", background: "hsl(var(--accent-soft))", border: "1px solid hsl(var(--border))", borderRadius: 24 }}>
              <h2 className="cc-h2" style={{ fontSize: "clamp(26px, 3vw, 38px)" }}>Want us to find your leaks for you?</h2>
              <p className="cc-lede" style={{ margin: "14px auto 24px", maxWidth: 560 }}>
                The free Lead Leak Audit is this playbook done on your business: about an hour with Dylan in Champaign, your real numbers, and a 12-month plan you keep. At the end we show you what working together looks like, and you decide.
              </p>
              <a href="/audit" className="cc-btn cc-btn--lg">Get my free audit <Icon.arrowUpRight size={14} /></a>
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}

export default PlaybookPage;
