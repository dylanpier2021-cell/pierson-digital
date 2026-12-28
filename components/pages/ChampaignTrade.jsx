// /champaign/<trade>: one page per trade we market in Champaign. Content comes
// from champaignTrades.data.js; each trade has its own copy. Server-rendered.
import { Layout } from "@/components/shared";
import { Icon } from "@/components/icons";
import { LeadHero, TrustStrip, HowWeWork, CaseStudies, FaqSection, FinalOptIn } from "@/components/sectionsLead";
import { CHAMPAIGN_TRADES } from "@/components/champaignTrades.data";

export default function ChampaignTradePage({ t }) {
  const others = CHAMPAIGN_TRADES.filter((o) => o.slug !== t.slug);
  return (
    <Layout active="">
      <LeadHero
        eyebrow={"CHAMPAIGN, IL · MARKETING FOR " + t.label.toUpperCase()}
        title={t.h1}
        sub={t.sub}
        ticks={["Free Lead Leak Playbook, emailed and texted to you", "Written for owners, not marketers", "Ten-minute read, no software to buy"]}
        defaultBusinessType={t.type}
      />
      <TrustStrip />

      <section className="cc-section" id="searches">
        <div className="cc-container pd-ct-split">
          <div>
            <div className="cc-eyebrow" style={{ marginBottom: 14 }}>HOW CHAMPAIGN SEARCHES</div>
            <h2 className="cc-h2">{t.timing.t}</h2>
            <p className="cc-lede" style={{ marginTop: 14 }}>{t.timing.d}</p>
          </div>
          <div className="pd-ct-search">
            <div className="pd-ct-search__label">Searches we target for {t.trade} in Champaign County</div>
            <ul>
              {t.searches.map((s) => <li key={s}><Icon.search size={15} />{s}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="cc-section cc-section--dark" id="leaks">
        <div className="cc-container">
          <div className="pd-head">
            <div className="cc-eyebrow">WHERE {t.trade.toUpperCase()} LEADS LEAK</div>
            <h2 className="cc-h2">Three leaks we fix first.</h2>
          </div>
          <ul className="pd-leaks__grid pd-leaks__grid--3">
            {t.leaks.map((l) => (
              <li key={l.t} className="pd-leaks__card"><h3>{l.t}</h3><p>{l.d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cc-section" id="plan">
        <div className="cc-container">
          <div className="pd-head">
            <div className="cc-eyebrow">THE PLAN</div>
            <h2 className="cc-h2">What we'd run for a {t.trade} business in Champaign.</h2>
          </div>
          <div className="pd-grid pd-grid--3">
            {t.plan.map((p, i) => (
              <div className="pd-card" key={p.k}>
                <div className="pd-step__n" aria-hidden="true">{i + 1}</div>
                <h3>{p.k}</h3><p>{p.d}</p>
              </div>
            ))}
          </div>
          <div className="pd-cta-row">
            <a href="/book-a-call" className="cc-btn cc-btn--lg">Book a free 15-minute call <Icon.arrowRight size={16} /></a>
            <a href="/marketing-audit" className="cc-link">Or get a free audit on video <Icon.arrowRight size={14} /></a>
          </div>
        </div>
      </section>

      <CaseStudies />
      <HowWeWork />
      <FaqSection extra={t.faq} />

      <section className="cc-section cc-section--card" id="more-trades">
        <div className="cc-container">
          <div className="cc-eyebrow" style={{ marginBottom: 14 }}>OTHER TRADES IN CHAMPAIGN</div>
          <div className="pd-ct-links">
            {others.map((o) => <a key={o.slug} href={`/champaign/${o.slug}`}>{o.label}</a>)}
            <a href="/champaign">All of Champaign County</a>
          </div>
        </div>
      </section>

      <FinalOptIn defaultBusinessType={t.type} />
    </Layout>
  );
}
