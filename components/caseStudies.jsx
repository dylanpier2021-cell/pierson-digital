"use client";
// Client case studies. No client is named: industry + area only. The detail shop's
// numbers come from its Meta Ads Manager export.
import { Icon } from "@/components/icons";

import { CS_ASSETS, CASE_STUDY } from "@/components/caseStudy.data";
export { CASE_STUDY };

// Real past clients, anonymized on purpose.
const PRIVATE_CLIENTS = [
  { trade: "Cleaning services", area: "Champaign-Urbana", work: "Website · SEO" },
  { trade: "Chiropractic clinic", area: "Champaign", work: "Website · SEO" },
  { trade: "Epoxy flooring", area: "Champaign & Bloomington", work: "Website · SEO" },
  { trade: "Landscaping & fencing", area: "Champaign", work: "Website · SEO" },
  { trade: "Window washing", area: "Champaign-Urbana", work: "Website" },
  { trade: "Nail salon & spa", area: "Illinois", work: "Website · Booking" },
  { trade: "Mexican restaurant", area: "Illinois", work: "Website" },
  { trade: "Solar installer", area: "Illinois", work: "Meta Ads creative" },
];

function Stat({ n, l }) {
  return (
    <div className="gs-stat">
      <div className="gs-stat__n">{n}</div>
      <div className="gs-stat__l">{l}</div>
    </div>
  );
}

function Check({ children }) {
  return (
    <li><span className="cu-list__icon"><Icon.check size={14} /></span><span>{children}</span></li>
  );
}

export function AdVideo({ className = "" }) {
  return (
    <div className={`gs-phone ${className}`}>
      <video
        src={`${CS_ASSETS}/meta-ad.mp4`}
        poster={`${CS_ASSETS}/meta-ad-poster.jpg`}
        controls
        playsInline
        preload="none"
        aria-label="The detail shop's Facebook and Instagram video ad"
      />
    </div>
  );
}

// Full case study — Results page.
export function DetailShopCaseStudy() {
  const a = CASE_STUDY.ads;
  return (
    <section className="cc-section cc-section--card" id="case-study">
      <div className="cc-container">
        {/* Header */}
        <div className="gs-head" style={{ display: "block", maxWidth: 820 }}>
          <div>
            <div className="cc-eyebrow" style={{ marginBottom: 10 }}>CASE STUDY</div>
            <h2 className="cc-h2" style={{ fontSize: "clamp(32px, 3.8vw, 52px)" }}>An auto detailing shop</h2>
            <div className="gs-head__meta">{CASE_STUDY.trade} · {CASE_STUDY.location}</div>
            <p className="cc-lede" style={{ marginTop: 14 }}>
              We built the shop's website, set up local SEO across the county, and run its Facebook & Instagram ads.
              Here is what each piece looks like and what it produced.
            </p>
          </div>
        </div>

        {/* 01 · Meta Ads */}
        <div className="gs-block">
          <div className="gs-block__media gs-block__media--phone">
            <AdVideo />
            <div className="gs-caption">The actual video ad: owner-on-camera, shot in the shop, captioned for sound-off viewing.</div>
          </div>
          <div>
            <div className="cu-insight__num">01 · META ADS</div>
            <h3 className="cc-h3" style={{ fontSize: "clamp(26px, 2.6vw, 38px)" }}>100 leads in 30 days at $6.01 each.</h3>
            <p className="gs-p">
              One broad, Champaign-area campaign at $25/day, with Meta lead forms and the owner on camera instead of stock footage.
            </p>
            <div className="gs-stats">
              <Stat n={a.leads} l="leads" />
              <Stat n={a.cpl} l="cost per lead" />
              <Stat n={a.spend} l="ad spend" />
              <Stat n={a.impressions} l="impressions" />
              <Stat n={a.reach} l="people reached" />
              <Stat n="30 days" l={a.period} />
            </div>
            <div className="gs-source">Source: Meta Ads Manager, campaign "{a.campaign}", {a.period}, 7-day click / 1-day view attribution.</div>
          </div>
        </div>

        {/* 02 · SEO and 03 · Website */}
        <div className="pd-grid pd-grid--2" style={{ marginTop: 48 }}>
          <div className="pd-card">
            <div className="cu-insight__num">02 · LOCAL SEO</div>
            <h3 className="cc-h3" style={{ fontSize: "clamp(24px, 2.4vw, 34px)" }}>Built to rank in every town they serve.</h3>
            <p className="gs-p">
              People search "car detailing near me" from all over the county, not just one city. So every town gets its own page,
              and every service gets its own page, all written around what locals actually type into Google.
            </p>
            <ul className="cu-list">
              <Check><strong>8 town landing pages</strong> across the county.</Check>
              <Check><strong>Dedicated service pages</strong> for detailing, ceramic coating, paint correction, PPF, wraps, interior detailing, and headlight restoration.</Check>
              <Check><strong>Local search markup</strong> and titles built around the town and the service on every page.</Check>
              <Check><strong>Reviews front and center</strong> across the site to build trust.</Check>
            </ul>
          </div>
          <div className="pd-card">
            <div className="cu-insight__num">03 · WEBSITE</div>
            <h3 className="cc-h3" style={{ fontSize: "clamp(24px, 2.4vw, 34px)" }}>A site that books the job, not just shows it.</h3>
            <p className="gs-p">
              Real cars from the shop, real prices, and a booking flow that takes 30 seconds. Every page is built to turn a visitor into
              a booked appointment or a phone call.
            </p>
            <ul className="cu-list">
              <Check><strong>Book online in 30 seconds</strong>, or tap to call or text the owner.</Check>
              <Check><strong>24/7 text-us chat widget</strong>, so after-hours visitors still become leads.</Check>
              <Check><strong>Upfront pricing</strong>, a cost calculator, and a monthly membership plan.</Check>
              <Check><strong>Gallery of real customer cars</strong>, no stock photos.</Check>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// Compact teaser — home page and /champaign.
export function DetailShopTeaser() {
  const a = CASE_STUDY.ads;
  return (
    <section className="cc-section cc-section--dark" id="local-case-study">
      <div className="cc-container">
        <div className="gs-teaser">
          <AdVideo className="gs-phone--sm" />
          <div>
            <div className="cc-eyebrow" style={{ marginBottom: 14 }}>LOCAL CASE STUDY · AUTO DETAILING, CHAMPAIGN</div>
            <h2 className="cc-h2" style={{ fontSize: "clamp(30px, 3.4vw, 48px)" }}>
              100 leads in 30 days for a Champaign detail shop.
            </h2>
            <p className="cc-lede" style={{ marginTop: 16 }}>
              We built the shop's website, set up their local SEO across Champaign County, and ran the video ad on the left.
              The ad produced 100 leads for $601 in ad spend.
            </p>
            <div className="gs-stats gs-stats--3">
              <Stat n={a.leads} l="leads in 30 days" />
              <Stat n={a.cpl} l="cost per lead" />
              <Stat n={a.reach} l="locals reached" />
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              <a href="/results#case-study" className="cc-btn">See the full case study <Icon.arrowRight size={14} /></a>
              <a href="/audit" className="cc-btn cc-btn--ghost">Get my free audit</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Anonymized client grid.
export function PrivateClients() {
  return (
    <section className="cc-section cc-section--card" id="more-clients">
      <div className="cc-container">
        <div style={{ maxWidth: 720, marginBottom: 36 }}>
          <div className="cc-eyebrow cc-eyebrow--muted" style={{ marginBottom: 14 }}>MORE CLIENTS</div>
          <h2 className="cc-h2" style={{ fontSize: "clamp(30px, 3.4vw, 46px)" }}>We keep client details private.</h2>
          <p className="cc-lede" style={{ marginTop: 16 }}>
            Most of the businesses we work with would rather their competitors didn't see their marketing playbook, so we don't share names
            or numbers that would identify them. Here's who else we build for.
          </p>
        </div>
        <div className="gs-private">
          {PRIVATE_CLIENTS.map((c) => (
            <div className="gs-private__card" key={c.trade}>
              <div className="gs-private__thumb" aria-hidden="true">
                <span className="gs-private__lock"><Icon.shield size={16} /> Private</span>
              </div>
              <div className="gs-private__body">
                <div className="gs-private__name" aria-label="Client name hidden"><span /><span /></div>
                <div className="gs-private__trade">{c.trade}</div>
                <div className="gs-private__meta">{c.area} · {c.work}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
