"use client";
// Shared Champaign County building blocks — used on /champaign and the home page.
import { Icon } from "@/components/icons";
import { PHOTOS, FEATURED_TOWNS, MORE_TOWNS } from "@/components/champaign.data";

export function Photo({ id, className = "", caption = true, style, eager = false }) {
  const p = PHOTOS[id];
  return (
    <figure className={`cu-figure ${className}`} style={style}>
      <img src={p.src} alt={p.alt} loading={eager ? "eager" : "lazy"} decoding="async" />
      {caption && <figcaption>{p.caption}</figcaption>}
    </figure>
  );
}

export function TownCard({ name, photo, blurb, href }) {
  const p = PHOTOS[photo];
  const Tag = href ? "a" : "div";
  return (
    <Tag className="cu-town" href={href}>
      <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
      <div className="cu-town__body">
        <div className="cu-town__name">{name}</div>
        {blurb && <div className="cu-town__blurb">{blurb}</div>}
      </div>
    </Tag>
  );
}

// Required attribution for the CC-licensed photos shown on a page.
export function PhotoCredits({ ids }) {
  const list = (ids || Object.keys(PHOTOS)).map((id) => PHOTOS[id]);
  return (
    <div className="cc-container" style={{ padding: "0 24px 40px" }}>
      <details className="cu-credits">
        <summary>Photo credits</summary>
        <ul>
          {list.map((p) => (
            <li key={p.src}>
              {p.caption}: <a href={p.href} target="_blank" rel="noopener noreferrer">{p.credit}</a>, {p.license} via Wikimedia Commons
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

// Home page band: "Rooted in Champaign County" — photo mosaic + towns + link to /champaign.
export const HOME_PHOTO_IDS = ["neilStreet", "urbanaCourthouse", "greenStreet", "farmRoad"];

export function HomeChampaignSection() {
  return (
    <section className="cc-section cc-section--card" id="champaign-county">
      <div className="cc-container">
        <div className="cu-split">
          <div>
            <div className="cc-eyebrow" style={{ marginBottom: 14 }}>ROOTED IN CHAMPAIGN COUNTY</div>
            <h2 className="cc-h2" style={{ fontSize: "clamp(30px, 3.4vw, 48px)" }}>
              Your neighbors in marketing, not an agency three states away.
            </h2>
            <p className="cc-lede" style={{ marginTop: 16 }}>
              Pierson Digital is headquartered in Champaign. We know the August move-in rush, the slow summer weeks, game-day Saturdays,
              and the difference between a customer in Campustown and one in Rantoul — and we build your marketing around it.
            </p>
            <ul className="cu-list">
              <li><span className="cu-list__icon"><Icon.mapPin size={15} /></span><span><strong>Local SEO for C-U searches.</strong> Show up in the Google map pack when people search "near me" in Champaign, Urbana, and Savoy.</span></li>
              <li><span className="cu-list__icon"><Icon.trending size={15} /></span><span><strong>Meta Ads drawn to your service area.</strong> Reach the towns you actually serve, from Mahomet to St. Joseph.</span></li>
              <li><span className="cu-list__icon"><Icon.phoneMissed size={15} /></span><span><strong>Never miss a local lead.</strong> Missed-call text-back and follow-up for busy owners.</span></li>
            </ul>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              <a href="/champaign" className="cc-btn">Marketing in Champaign County <Icon.arrowRight size={14} /></a>
              <a href="/book-a-call" className="cc-btn cc-btn--ghost">Book a free call</a>
            </div>
          </div>
          <div className="cu-mosaic">
            <Photo id="neilStreet" className="cu-mosaic__tall" />
            <Photo id="urbanaCourthouse" />
            <Photo id="greenStreet" />
            <Photo id="farmRoad" className="cu-mosaic__wide" />
          </div>
        </div>

        <div style={{ marginTop: 44, paddingTop: 28, borderTop: "1px solid hsl(var(--border))" }}>
          <div className="cc-eyebrow cc-eyebrow--muted" style={{ marginBottom: 14 }}>SERVING EVERY COMMUNITY IN THE COUNTY</div>
          <div className="cu-chips">
            {[...FEATURED_TOWNS.map((t) => t.name).filter((n) => n !== "Rural Champaign County" && n !== "Campustown"), ...MORE_TOWNS].map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
