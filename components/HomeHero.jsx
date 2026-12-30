"use client";
// Homepage first screen. The phone shows what an owner's customer sees: the
// search, the text back after a missed call, the job on the calendar. Tapping
// a trade in the form changes the story to that trade. Everything on the phone
// is an example and says so; no real or invented business is named.
import React from "react";
import TapForm from "@/components/TapForm";
import { Icon } from "@/components/icons";

const STORY = {
  cleaning: { q: "house cleaning near me", ask: "Do you have anything this week? 3 bed, 2 bath.", job: "House cleaning", size: "3 bed, 2 bath" },
  landscaping: { q: "landscaper near me", ask: "Looking for a new patio and some beds cleaned up.", job: "Patio estimate", size: "Backyard" },
  roofing: { q: "roof repair near me", ask: "We've got a leak over the kitchen.", job: "Roof inspection", size: "Leak over kitchen" },
  remodeling: { q: "kitchen remodel near me", ask: "Want to redo our kitchen this spring.", job: "Kitchen estimate", size: "Full remodel" },
  junk: { q: "junk removal near me", ask: "I've got a couch and an old fridge.", job: "Junk pickup", size: "Couch and fridge" },
  flooring: { q: "garage floor epoxy near me", ask: "Two-car garage. What would that run?", job: "Garage estimate", size: "Two-car" },
  hvac: { q: "furnace repair near me", ask: "Our heat went out this morning.", job: "Furnace repair", size: "No heat" },
  other: { q: "best local service near me", ask: "Hi, are you taking new customers?", job: "New customer visit", size: "First visit" },
};
const TABS = ["They find you", "They hear back", "They book"];

function SearchScreen({ s }) {
  return (
    <div className="tp-scr">
      <div className="tp-scr__search"><Icon.search size={16} /><span>{s.q}</span></div>
      <div className="tp-hit tp-hit--you">
        <span className="tp-hit__pic"><Icon.star size={18} /></span>
        <span className="tp-hit__txt"><b>Your business</b><small>Open now · Call or text</small></span>
        <span className="tp-hit__call"><Icon.phone size={15} /></span>
        <svg className="tp-pen" viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M22 50C16 18 92 7 168 8c74 1 122 14 120 40-2 27-74 36-150 35C66 82 8 72 18 40 24 22 62 12 104 10" />
        </svg>
      </div>
      <p className="tp-note">This spot should be yours.</p>
      {["Company B", "Company C"].map((n) => (
        <div className="tp-hit" key={n}>
          <span className="tp-hit__pic" /><span className="tp-hit__txt"><b>{n}</b><i /><i /></span>
        </div>
      ))}
    </div>
  );
}
function TextScreen({ s }) {
  return (
    <div className="tp-scr">
      <div className="tp-missed"><Icon.phone size={15} /><span>Missed call, 6:42 PM</span></div>
      <p className="tp-msg tp-msg--us">Sorry we missed you! What can we help with?</p>
      <p className="tp-msg">{s.ask}</p>
      <p className="tp-msg tp-msg--us">We can help. Does Thursday at 9 work for a look?</p>
      <p className="tp-msg">Perfect, thank you.</p>
      <p className="tp-note tp-note--flat">The first text goes out by itself.</p>
    </div>
  );
}
function BookScreen({ s }) {
  return (
    <div className="tp-scr">
      <div className="tp-day"><b>Thursday</b><span>Your schedule</span></div>
      <div className="tp-slot"><small>8 AM</small><span /></div>
      <div className="tp-slot tp-slot--on"><small>9 AM</small><span><b>{s.job}</b><em>{s.size}</em></span></div>
      <div className="tp-slot"><small>10 AM</small><span /></div>
      <div className="tp-slot"><small>11 AM</small><span /></div>
      <p className="tp-note tp-note--flat"><Icon.check size={15} /> On the calendar. You just show up.</p>
    </div>
  );
}

export default function HomeHero({ eyebrow, title, sub }) {
  const [trade, setTrade] = React.useState("junk");
  const [tab, setTab] = React.useState(0);
  const [auto, setAuto] = React.useState(true);

  // Plays through once, then rests on the first screen. Any tap stops it.
  React.useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      if (tab === 2) { setTab(0); setAuto(false); } else setTab(tab + 1);
    }, tab === 0 ? 4200 : 3600);
    return () => clearTimeout(t);
  }, [auto, tab]);

  const s = STORY[trade];
  const Screen = [SearchScreen, TextScreen, BookScreen][tab];
  return (
    <section className="tp-hero">
      <div className="cc-container tp-hero__grid">
        <div className="tp-hero__copy">
          {/* One heading for Google and screen readers: what we do, then the line. */}
          <h1 className="tp-hero__h1"><span className="tp-hero__eyebrow">{eyebrow}<span className="tp-dot">: </span></span><span className="cc-h1">{title}</span></h1>
          <p className="tp-hero__sub">{sub}</p>
          <div id="get-it"><TapForm onTrade={(k) => { setTrade(k); setTab(0); setAuto(true); }} /></div>
        </div>
        <div className="tp-hero__show">
          <div className="tp-phone" role="img" aria-label={`Example: someone searches ${s.q}, gets a text back after a missed call, and books a job.`}>
            <div className="tp-phone__bar"><span>Example</span></div>
            <div key={trade + tab} className="tp-phone__in"><Screen s={s} /></div>
          </div>
          <div className="tp-tabs">
            {TABS.map((t, i) => (
              <button type="button" key={t} aria-pressed={tab === i} onClick={() => { setAuto(false); setTab(i); }}>{t}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
