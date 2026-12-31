// /texas, /illinois and /tennessee: the states where we have an office. Server
// rendered. The order of the sections follows each state's own story.
import { Layout } from "@/components/shared";
import { Icon } from "@/components/icons";
import { FaqSection } from "@/components/sectionsLead";
import { TRADES } from "@/components/sectionsHome";

function Season({ s }) {
  return (
    <section className="tp-sec" id="season">
      <div className="cc-container">
        <div className="tp-head"><h2 className="cc-h2">{s.t}</h2><p>{s.d}</p></div>
        <ol className="st-season">
          {s.rows.map(([when, what, move]) => (
            <li key={when}><h3>{when}</h3><p>{what}</p><b>{move}</b></li>
          ))}
        </ol>
        <p className="tp-fine">Weather: <a href={s.src.href} target="_blank" rel="noopener noreferrer">{s.src.t}</a>, read Dec 31, 2026. What to run is our advice.</p>
      </div>
    </section>
  );
}
function Rules({ r }) {
  return (
    <section className="tp-sec tp-sec--black" id="rules">
      <div className="cc-container tp-fix">
        <div className="tp-fix__head"><h2 className="cc-h2">{r.t}</h2><p>{r.d}</p></div>
        <div>
          <ul className="st-rules">
            {r.items.map((i) => (
              <li key={i.k}><h3>{i.k}</h3><p>{i.d} <a href={i.href} target="_blank" rel="noopener noreferrer">{i.s}</a></p></li>
            ))}
          </ul>
          <p className="st-note">{r.note}</p>
        </div>
      </div>
    </section>
  );
}

export default function StatePage({ s, slug }) {
  const season = <Season key="season" s={s.season} />;
  const rules = <Rules key="rules" r={s.rules} />;
  return (
    <Layout active="">
      <section className="tp-hero st-hero">
        <div className="cc-container st-hero__in">
          <h1 className="tp-hero__h1"><span className="tp-hero__eyebrow">{s.eyebrow}<span className="tp-dot">: </span></span><span className="cc-h1">{s.h1}</span></h1>
          <p className="tp-hero__sub">{s.sub}</p>
          <div className="st-hero__cta">
            <a href="/book-a-call" className="cc-btn cc-btn--lg st-btn">Book a free 30-minute call <Icon.arrowRight size={16} /></a>
            <a href="/playbook" className="tp-link">Or get the free playbook <Icon.arrowRight size={15} /></a>
          </div>
        </div>
      </section>
      {slug === "tennessee" ? [rules, season] : [season, rules]}
      <section className="tp-sec tp-sec--gray" id="start">
        <div className="cc-container">
          <div className="tp-head"><h2 className="cc-h2">{s.first.t}</h2></div>
          <ul className="tp-run">{s.first.items.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </div>
      </section>
      <div className="tp-rest-of-home st-faq"><FaqSection extra={s.faq} only /></div>
      <section className="tp-sec st-trades" id="trades">
        <div className="cc-container">
          <h2>Find your trade</h2>
          <ul>{TRADES.map((t) => <li key={t.href}><a href={t.href}>{t.t.replace(" marketing", "")}</a></li>)}</ul>
          <p className="tp-fine">Want numbers first? <a href="/results">See what clients spent and what came back</a>.</p>
        </div>
      </section>
    </Layout>
  );
}
