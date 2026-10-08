"use client";
// Client case studies. The Gloss Spot gave permission to be shown by name — every number below comes from their Meta Ads Manager export
// (The-Gloss-Spot-IL-Campaigns-Aug-10-2026-Sep-8-2026.csv) or their live site.
// All other clients stay anonymous: industry + area only, never names or numbers.
import { Icon } from "@/components/icons";

const GS = "/assets/work/gloss-spot";

export const GLOSS_SPOT = {
  name: "The Gloss Spot",
  url: "https://www.theglossspotil.com",
  trade: "Auto detailing, ceramic coating & PPF",
  location: "Champaign, IL",
  ads: {
    period: "Aug 10 – Sep 8, 2026",
    campaign: "Car Detailing (broad, $25/day)",
    leads: "100",
    cpl: "$6.01",
    spend: "$601",
    impressions: "47,110",
    reach: "21,964",
  },
  seoTowns: ["Urbana", "Savoy", "Mahomet", "St. Joseph", "Tolono", "Thomasboro", "Rantoul", "Philo"],
};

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
        src={`${GS}/meta-ad.mp4`}
        poster={`${GS}/meta-ad-poster.jpg`}
        controls
        playsInline
        preload="none"
        aria-label="The Gloss Spot Facebook and Instagram video ad"
      />
    </div>
  );
}

function BrowserShot({ src, alt, url }) {
  return (
    <div className="gs-browser">
      <div className="gs-browser__bar">
        <span /><span /><span />
        <div className="gs-browser__url">{url}</div>
      </div>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

// Full case study — Results page.
export function GlossSpotCaseStudy() {
  const a = GLOSS_SPOT.ads;
  return (
    <section className="cc-section cc-section--card" id="the-gloss-spot">
      <div className="cc-container">
        {/* Header */}
        <div className="gs-head">
          <img src={`${GS}/logo.png`} alt="The Gloss Spot logo" className="gs-head__logo" />
          <div>
            <div className="cc-eyebrow" style={{ marginBottom: 10 }}>CASE STUDY · SHARED WITH PERMISSION</div>
            <h2 className="cc-h2" style={{ fontSize: "clamp(32px, 3.8vw, 52px)" }}>The Gloss Spot</h2>
            <div className="gs-head__meta">{GLOSS_SPOT.trade} · {GLOSS_SPOT.location}</div>
            <p className="cc-lede" style={{ marginTop: 14 }}>
              Brothers Dom and Dylan run a detail shop in Champaign. We built their website, set up local SEO across Champaign County,
              and run their Facebook & Instagram ads. Here is what each piece looks like and what it produced.
            </p>
            <a href={GLOSS_SPOT.url} target="_blank" rel="noopener noreferrer" className="cc-link" style={{ marginTop: 14 }}>
              Visit theglossspotil.com <Icon.arrowUpRight size={14} />
            </a>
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

        {/* 02 · SEO */}
        <div className="gs-block gs-block--reverse">
          <div className="gs-block__media">
            <BrowserShot src={`${GS}/website-urbana.jpg`} alt="The Gloss Spot's Urbana car detailing landing page" url="theglossspotil.com/urbana" />
          </div>
          <div>
            <div className="cu-insight__num">02 · LOCAL SEO</div>
            <h3 className="cc-h3" style={{ fontSize: "clamp(26px, 2.6vw, 38px)" }}>Built to rank in every town they serve.</h3>
            <p className="gs-p">
              People search "car detailing near me" from all over the county, not just Champaign. So every town gets its own page,
              and every service gets its own page, all written around what locals actually type into Google.
            </p>
            <ul className="cu-list">
              <Check><strong>8 town landing pages:</strong> {GLOSS_SPOT.seoTowns.join(", ")}.</Check>
              <Check><strong>Dedicated service pages</strong> for detailing, ceramic coating, paint correction, PPF, wraps, interior detailing, and headlight restoration.</Check>
              <Check><strong>Local search markup</strong> (AutoDetailing schema) and titles like "Car Detailing Champaign, IL" on every page.</Check>
              <Check><strong>Reviews front and center:</strong> their 90+ five-star Google reviews are featured across the site to build trust.</Check>
            </ul>
          </div>
        </div>

        {/* 03 · Website */}
        <div className="gs-block">
          <div className="gs-block__media">
            <BrowserShot src={`${GS}/website-home.jpg`} alt="The Gloss Spot website homepage: Champaign's detail shop, run by two brothers" url="theglossspotil.com" />
          </div>
          <div>
            <div className="cu-insight__num">03 · WEBSITE</div>
            <h3 className="cc-h3" style={{ fontSize: "clamp(26px, 2.6vw, 38px)" }}>A site that books the job, not just shows it.</h3>
            <p className="gs-p">
              Real cars from their shop, real prices, and a booking flow that takes 30 seconds. Every page is built to turn a visitor into
              a booked appointment or a phone call.
            </p>
            <ul className="cu-list">
              <Check><strong>Book online in 30 seconds</strong>, or tap to call or text the owner.</Check>
              <Check><strong>24/7 text-us chat widget</strong>, so after-hours visitors still become leads.</Check>
              <Check><strong>Upfront pricing</strong>, a cost calculator, and a monthly membership plan from $149/mo.</Check>
              <Check><strong>Gallery of real customer cars</strong>, no stock photos.</Check>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// Compact teaser — home page and /champaign.
export function GlossSpotTeaser() {
  const a = GLOSS_SPOT.ads;
  return (
    <section className="cc-section cc-section--dark" id="local-case-study">
      <div className="cc-container">
        <div className="gs-teaser">
          <AdVideo className="gs-phone--sm" />
          <div>
            <div className="cc-eyebrow" style={{ marginBottom: 14 }}>LOCAL CASE STUDY · THE GLOSS SPOT, CHAMPAIGN</div>
            <h2 className="cc-h2" style={{ fontSize: "clamp(30px, 3.4vw, 48px)" }}>
              100 leads in 30 days for a Champaign detail shop.
            </h2>
            <p className="cc-lede" style={{ marginTop: 16 }}>
              We built The Gloss Spot's website, set up their local SEO across Champaign County, and ran the video ad on the left.
              The ad produced 100 leads for $601 in ad spend.
            </p>
            <div className="gs-stats gs-stats--3">
              <Stat n={a.leads} l="leads in 30 days" />
              <Stat n={a.cpl} l="cost per lead" />
              <Stat n={a.reach} l="locals reached" />
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              <a href="/results#the-gloss-spot" className="cc-btn">See the full case study <Icon.arrowRight size={14} /></a>
              <a href="/book-a-call" className="cc-btn cc-btn--ghost">Get results like this</a>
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
            or numbers without permission. The Gloss Spot said yes. Here's who else we build for.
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
