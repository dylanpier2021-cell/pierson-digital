"use client";
// /champaign — the flagship Champaign County page. Photo-led and local: every
// photo is a real Champaign County location (credits in champaign.data.js).
// Keep claims factual — no invented local clients, reviews, or results.
import React from "react";
import { Layout, CTABlock } from "@/components/shared";
import { Icon } from "@/components/icons";
import { PHOTOS, FEATURED_TOWNS, MORE_TOWNS, CHAMPAIGN_FAQ } from "@/components/champaign.data";
import { Photo, TownCard, PhotoCredits } from "@/components/champaign";
import { CHAMPAIGN_TRADES } from "@/components/champaignTrades.data";
const { useState } = React;

const SERVICES = [
  { icon: "search", title: "Local SEO", price: "Pricing in person", href: "/services#seo",
    desc: "Rank in the Google map pack and on page 1 for searches like \"roofer Champaign IL\" or \"dentist Urbana.\" Google Business Profile, local pages for every town you serve, and a free custom website." },
  { icon: "trending", title: "Meta Ads", price: "Pricing in person", href: "/services#meta-ads",
    desc: "Facebook & Instagram campaigns targeted to Champaign County zip codes, with creative that looks like it came from here — because it did." },
  { icon: "globe", title: "Custom Websites", price: "Pricing in person", href: "/services#websites",
    desc: "Fast, mobile-first sites built to turn C-U searchers into calls and bookings. Live in 5–7 days." },
  { icon: "phoneMissed", title: "CRM & Automation", price: "Pricing in person", href: "/services#crm",
    desc: "Missed-call text-back, a 24/7 AI chat, and automatic Google review requests, so the local reviews keep coming in." },
];

const INSIGHTS = [
  {
    photo: "stadium",
    eyebrow: "01 · THE CAMPUS CALENDAR",
    title: "We plan your marketing around the C-U calendar.",
    body: "Champaign-Urbana's demand moves with the University of Illinois: the August move-in rush, football and basketball weekends, Parents Weekend, finals, May graduation, and the quieter summer. We schedule ads, offers, and content around it, so you spend more when people are in town and less when they've gone home.",
  },
  {
    photo: "urbanaMain",
    eyebrow: "02 · TWO CITIES, ONE MARKET",
    title: "Customers don't care where Champaign ends and Urbana begins.",
    body: "A homeowner in Savoy, a grad student on Green Street, and a family in east Urbana all search \"near me\" and get different results. We build service-area pages, Google Business Profile coverage, and citations across Champaign, Urbana, and Savoy, so you show up wherever the search starts.",
  },
  {
    photo: "farmRoad",
    eyebrow: "03 · TOWN AND COUNTRY",
    title: "We reach the rest of the county too.",
    body: "Much of Champaign County is small towns and farmland: Rantoul, Mahomet, Tolono, St. Joseph, Fisher, and dozens of rural routes. Contractors, ag businesses, and service companies win there with radius-targeted Meta Ads and SEO that names the towns customers actually live in.",
  },
];

const INDUSTRIES = [
  { icon: "shield", t: "Contractors & home services", d: "Roofing, HVAC, plumbing, concrete, landscaping, and cleaning. Get booked from Savoy subdivisions to farmhouses outside Tolono." },
  { icon: "calendar", t: "Restaurants & bars", d: "Downtown Champaign, Campustown, and downtown Urbana. Fill weeknights and get on the game-day plans." },
  { icon: "user", t: "Property management & student housing", d: "Fill units before the August lease cycle and keep leads warm all spring." },
  { icon: "check", t: "Health, dental & wellness", d: "New-patient bookings, reminders, and reviews for practices across the twin cities." },
  { icon: "sparkles", t: "Salons, spas & beauty", d: "Fill the chair with Instagram ads, online booking, and automatic review requests." },
  { icon: "mapPin", t: "Local retail & auto", d: "Shops, detailers, and auto services that want more foot traffic and more repeat customers." },
];

const STEPS = [
  { t: "Free strategy call", d: "30 minutes on the phone or video. Tell us what you sell and which towns you serve." },
  { t: "Local market audit", d: "We search for you the way a Champaign County customer would, then show you where competitors are winning." },
  { t: "Build & launch", d: "Website live in 5–7 days. Google Business Profile, ads, and CRM set up alongside it." },
  { t: "Grow every month", d: "Monthly rankings and lead reports in plain English. Month one is a paid trial. Then 12 months, if it goes well." },
];

function ServiceCard({ icon, title, desc, price, href }) {
  const Ic = Icon[icon] || Icon.arrowRight;
  return (
    <a href={href} className="cu-card">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div className="cu-card__icon"><Ic size={20} stroke={1.8} /></div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "hsl(var(--accent))", fontWeight: 600 }}>{price}</span>
      </div>
      <h3>{title}</h3>
      <p style={{ marginBottom: 14 }}>{desc}</p>
      <span className="cc-link">Learn more <Icon.arrowRight size={14} /></span>
    </a>
  );
}

function SectionHead({ eyebrow, title, sub, center = true, maxWidth = 720 }) {
  return (
    <div style={{ textAlign: center ? "center" : "left", maxWidth, margin: center ? "0 auto 48px" : "0 0 40px" }}>
      <div className="cc-eyebrow cc-eyebrow--muted" style={{ marginBottom: 14 }}>{eyebrow}</div>
      <h2 className="cc-h2" style={{ fontSize: "clamp(30px, 3.4vw, 48px)" }}>{title}</h2>
      {sub && <p className="cc-lede" style={{ margin: center ? "16px auto 0" : "16px 0 0" }}>{sub}</p>}
    </div>
  );
}

function ChampaignPage() {
  const [open, setOpen] = useState(0);
  const hero = PHOTOS.virginiaTheatre;

  return (
    <Layout active="champaign">
      {/* 1 · Photo hero */}
      <section className="cu-hero">
        <img className="cu-hero__img" src={hero.src} alt={hero.alt} fetchpriority="high" />
        <span className="cu-hero__caption">{hero.caption}</span>
        <div className="cu-hero__inner">
          <div className="cc-eyebrow">DIGITAL MARKETING · CHAMPAIGN COUNTY, ILLINOIS</div>
          <h1>Get found by Champaign County customers.</h1>
          <p className="cu-hero__lede">
            Pierson Digital is a Champaign-based marketing agency. We help local businesses in Champaign, Urbana, Savoy, Mahomet, Rantoul,
            and the rest of the county rank on Google, run Meta Ads that bring in leads, and follow up on every call.
          </p>
          <div className="cu-hero__cta">
            <a href="/book-a-call" className="cc-btn cc-btn--lg">Book a free strategy call <Icon.arrowUpRight size={14} /></a>
            <a href="#communities" className="cc-btn cc-btn--ghost cc-btn--lg">Areas we serve <Icon.arrowRight size={14} /></a>
          </div>
          <div className="cu-hero__towns">
            {["Champaign", "Urbana", "Savoy", "Mahomet", "Rantoul", "St. Joseph", "Tolono"].map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      {/* 2 · Local intro + facts */}
      <section className="cc-section cc-section--card">
        <div className="cc-container">
          <div className="cu-split">
            <Photo id="fountain" className="cu-figure--tall" />
            <div>
              <div className="cc-eyebrow" style={{ marginBottom: 14 }}>HEADQUARTERED IN CHAMPAIGN</div>
              <h2 className="cc-h2" style={{ fontSize: "clamp(30px, 3.4vw, 48px)" }}>
                A marketing team that actually knows Champaign County.
              </h2>
              <p className="cc-lede" style={{ marginTop: 16 }}>
                National agencies treat Champaign County like any other zip code. We don't. We know a University of Illinois town where
                the population swings every August and May, two downtowns a few minutes apart, and a county where many customers live miles
                outside city limits.
              </p>
              <ul className="cu-list">
                <li><span className="cu-list__icon"><Icon.mapPin size={15} /></span><span><strong>Local first.</strong> Champaign County businesses are our focus. Your campaigns are built by people who drive these streets.</span></li>
                <li><span className="cu-list__icon"><Icon.user size={15} /></span><span><strong>One point of contact.</strong> SEO, ads, website, and CRM run by one team, billed once.</span></li>
                <li><span className="cu-list__icon"><Icon.shield size={15} /></span><span><strong>Month one is a paid trial.</strong> Then 12 months if it goes well, with a monthly report in plain English.</span></li>
              </ul>
            </div>
          </div>
          <div className="cu-facts">
            {[
              { n: "200K+", l: "Champaign County residents" },
              { n: "50K+", l: "U of I students each fall" },
              { n: "25+", l: "towns & villages we serve" },
              { n: "5–7 days", l: "to launch your new site" },
            ].map((f) => (
              <div className="cu-fact" key={f.l}>
                <div className="cu-fact__n">{f.n}</div>
                <div className="cu-fact__l">{f.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · Services */}
      <section className="cc-section cc-section--card" id="services">
        <div className="cc-container">
          <SectionHead
            eyebrow="WHAT WE DO FOR LOCAL BUSINESSES"
            title="Four services that grow Champaign County businesses."
            sub="Start with one or stack them all. Each one is built for how people in C-U and the surrounding towns search, scroll, and buy."
          />
          <div className="cu-grid-2">
            {SERVICES.map((s) => <ServiceCard key={s.title} {...s} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: 28 }}>
            <a href="/book-a-call" className="cc-btn cc-btn--ghost">Come in for pricing <Icon.arrowRight size={14} /></a>
          </div>
        </div>
      </section>

      {/* 3b · By trade */}
      <section className="cc-section" id="by-trade">
        <div className="cc-container">
          <SectionHead
            eyebrow="BY TRADE"
            title="Marketing for your trade in Champaign."
            sub="How we'd market your kind of business here: the searches, the timing and the leaks we fix first."
          />
          <div className="pd-ct-links" style={{ justifyContent: "center" }}>
            {CHAMPAIGN_TRADES.map((t) => <a key={t.slug} href={`/champaign/${t.slug}`}>{t.label}</a>)}
          </div>
        </div>
      </section>

      {/* 4 · Local market insights (alternating photo rows) */}
      <section className="cc-section cc-section--card">
        <div className="cc-container">
          <SectionHead
            eyebrow="WHY LOCAL KNOWLEDGE MATTERS"
            title="Marketing built for how Champaign-Urbana works."
          />
          {INSIGHTS.map((it, i) => (
            <div key={it.photo} className={`cu-split cu-insight${i % 2 ? " cu-split--reverse" : ""}`}>
              <Photo id={it.photo} />
              <div>
                <div className="cu-insight__num">{it.eyebrow}</div>
                <h3 className="cc-h3" style={{ fontSize: "clamp(24px, 2.4vw, 34px)" }}>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5 · Communities */}
      <section className="cc-section cc-section--dark" id="communities">
        <div className="cc-container">
          <SectionHead
            eyebrow="AREAS WE SERVE"
            title="Every corner of Champaign County."
            sub="From downtown Champaign to the grain elevators on the county line, we help local businesses get found in the towns where their customers live."
          />
          <div className="cu-grid-3">
            {FEATURED_TOWNS.map((t) => <TownCard key={t.name} {...t} />)}
          </div>
          <div style={{ marginTop: 36 }}>
            <div className="cc-eyebrow cc-eyebrow--muted" style={{ marginBottom: 14, textAlign: "center" }}>ALSO SERVING</div>
            <div className="cu-chips" style={{ justifyContent: "center" }}>
              {MORE_TOWNS.map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* 6 · Local industries */}
      <section className="cc-section cc-section--card">
        <div className="cc-container">
          <SectionHead
            eyebrow="WHO WE WORK WITH"
            title="Built for the businesses that keep C-U running."
          />
          <div className="cu-grid-3">
            {INDUSTRIES.map((it) => {
              const Ic = Icon[it.icon] || Icon.arrowRight;
              return (
                <div className="cu-card" key={it.t}>
                  <div className="cu-card__icon"><Ic size={18} /></div>
                  <h3>{it.t}</h3>
                  <p>{it.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7 · Process */}
      <section className="cc-section cc-section--card">
        <div className="cc-container">
          <SectionHead
            eyebrow="HOW IT WORKS"
            title="From first call to a fuller calendar."
            sub="A simple, four-step process. You'll always know what we're doing and why."
          />
          <div className="cu-steps">
            {STEPS.map((s, i) => (
              <div className="cu-step" key={s.t}>
                <div className="cu-step__n">{String(i + 1).padStart(2, "0")}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 · Photo gallery */}
      <section className="cc-section cc-section--card">
        <div className="cc-container">
          <SectionHead
            eyebrow="PROUD TO CALL IT HOME"
            title="Champaign County is home."
            sub="The Quad, the Research Park, the downtowns, and everything in between. This is where we live and work."
          />
          <div className="cu-gallery">
            <Photo id="almaMater" className="cu-figure--big" />
            <Photo id="foellinger" />
            <Photo id="illinoisTerminal" />
            <Photo id="researchPark" className="cu-figure--wide" />
          </div>
        </div>
      </section>

      {/* 9 · FAQ */}
      <section className="cc-section cc-section--card" id="faq">
        <div className="cc-container">
          <div className="cu-split" style={{ alignItems: "start" }}>
            <div>
              <div className="cc-eyebrow cc-eyebrow--muted" style={{ marginBottom: 14 }}>CHAMPAIGN COUNTY FAQ</div>
              <h2 className="cc-h2" style={{ fontSize: "clamp(30px, 3.4vw, 48px)" }}>Questions from local business owners.</h2>
              <p className="cc-lede" style={{ marginTop: 16 }}>
                Don't see yours? <a href="/book-a-call" style={{ color: "hsl(var(--accent))" }}>Book a free call</a> and ask us directly.
              </p>
            </div>
            <div>
              {CHAMPAIGN_FAQ.map((f, i) => (
                <div className="cc-faq__item" data-open={open === i} key={f.q}>
                  <button type="button" className="cc-faq__q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                    <span>{f.q}</span>
                    <span className="cc-faq__icon"><Icon.plus size={14} /></span>
                  </button>
                  <div className="cc-faq__a">{f.a}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABlock
        title="Ready to be the business Champaign County finds first?"
        sub="Book a free 30-minute strategy call. We'll look at how you show up in local searches today, point out quick wins, and show you exactly what we'd do to bring you more customers."
        cta="Book a free strategy call" href="/book-a-call"
      />

      <PhotoCredits />
    </Layout>
  );
}

export default ChampaignPage;
