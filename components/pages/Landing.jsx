// Lead-magnet landing pages: no menu, one form. Server-rendered.
import LandingShell from "@/components/LandingShell";
import OptInForm from "@/components/OptInForm";
import { Icon } from "@/components/icons";
import { PROOF } from "@/components/site.config";

export function LandingPage({ eyebrow, title, sub, ticks, magnet, formTitle, children }) {
  return (
    <LandingShell>
      <section className="cc-section cc-section--card cc-section--hero pd-hero" style={{ paddingTop: 40 }}>
        <div className="cc-container">
          <div className="pd-hero__grid">
            <div className="pd-hero__copy">
              <div className="cc-eyebrow">{eyebrow}</div>
              <h1 className="cc-h1">{title}</h1>
              <p className="cc-lede">{sub}</p>
              <ul className="pd-ticks">
                {ticks.map((t) => <li key={t}><Icon.check size={16} />{t}</li>)}
              </ul>
            </div>
            <OptInForm magnet={magnet} title={formTitle} />
          </div>
          {children}
        </div>
      </section>
      {PROOF.length > 0 && (
        <section className="cc-section cc-section--tight" aria-label="Results">
          <div className="cc-container">
            <div className="pd-proof">
              {PROOF.map((p) => (
                <div key={p.l}><div className="pd-proof__n">{p.n}</div><div className="pd-proof__l">{p.l}</div></div>
              ))}
            </div>
            <p className="pd-proof__src">Real numbers from the client's Meta Ads Manager, shared with permission.</p>
          </div>
        </section>
      )}
    </LandingShell>
  );
}

export function PlaybookLanding() {
  return (
    <LandingPage
      magnet="playbook"
      eyebrow="FREE PLAYBOOK FOR LOCAL BUSINESS OWNERS"
      title="The 7 places local businesses lose customers."
      sub="The Lead Leak Playbook covers the seven spots where leads slip away: missed calls, slow replies, your Google listing, reviews, your website, follow-up and ads. For each one: why it costs you, and three fixes you can do yourself this week."
      ticks={["A ten-minute read, written for owners", "7 leaks, each with 3 fixes you can do without us", "Emailed and texted to you right away", "No software to buy"]}
      formTitle="Where should we send it?"
    />
  );
}

export function AuditLanding() {
  return (
    <LandingPage
      magnet="audit"
      eyebrow="FREE MARKETING AUDIT, ON VIDEO"
      title="We'll find where your marketing is leaking. Then show you on video."
      sub="Tell us your website. We go through your Google listing, website, ads and reviews, then send you a short video of exactly what we found and what we'd fix first. You keep it either way."
      ticks={["A real person reviews your business, not a robot report", "Covers your Google listing, website, ads and reviews", "A short video you can watch on your phone", "Free. No call required."]}
      formTitle="Where should we send your audit?"
    />
  );
}
