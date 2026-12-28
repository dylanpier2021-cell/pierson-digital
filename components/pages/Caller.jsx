// "Who called me?" page. For an owner who just got a cold call from Dylan and
// looks us up. Short on purpose: who, why, what happens next, proof, calendar.
// PHOTO: put a real photo of Dylan in /public/assets and its path here. Empty
// means no photo slot, never a stock face.
import { Layout } from "@/components/shared";
import { Icon } from "@/components/icons";
import { ResultsGrid } from "@/components/caseStudies";
import CalendarEmbed from "@/components/CalendarEmbed";
import MetaPixelEvents from "@/components/MetaPixelEvents";

const PHOTO = "";

const MEETING = [
  { t: "What I found", d: "We look at your Google listing and your website together, the way a customer sees them." },
  { t: "What I'd fix first", d: "The one or two things costing you the most calls, in plain words. Yours to keep either way." },
  { t: "What it costs", d: "If you want our help, you get a straight price for your business on that call." },
];

export default function Caller() {
  return (
    <Layout active="book">
      <section className="cc-section cc-section--card cc-section--hero">
        <div className="cc-container" style={{ maxWidth: 820 }}>
          <div className="cc-eyebrow" style={{ marginBottom: 14 }}>GOT A CALL FROM US?</div>
          {PHOTO && <img src={PHOTO} alt="Dylan Pierson" width="96" height="96" style={{ borderRadius: "50%", objectFit: "cover", marginBottom: 18 }} />}
          <h1 className="cc-h1" style={{ fontSize: "clamp(34px, 5vw, 60px)" }}>Hey, it's Dylan. That was me.</h1>
          <p className="cc-lede" style={{ marginTop: 16 }}>
            I'm Dylan Pierson. My friend Artem and I own Pierson Digital. I make the calls, and Artem runs the work for our clients. We're based in Champaign, Illinois, and we work with home-service owners across the US.
          </p>
          <p className="cc-lede" style={{ marginTop: 14 }}>
            I called because I looked at your business first and saw something worth fixing.
          </p>
          <p style={{ marginTop: 26 }}><a href="#book" className="cc-btn cc-btn--lg">Pick a time <Icon.arrowRight size={14} /></a></p>
        </div>
      </section>

      <section className="cc-section">
        <div className="cc-container">
          <div className="pd-head">
            <div className="cc-eyebrow cc-eyebrow--muted">THE 30 MINUTES</div>
            <h2 className="cc-h2">What we'd go over.</h2>
          </div>
          <div className="pd-grid pd-grid--3">
            {MEETING.map((m) => <div className="pd-card" key={m.t}><h3>{m.t}</h3><p>{m.d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="cc-section cc-section--card">
        <div className="cc-container">
          <div className="pd-head">
            <div className="cc-eyebrow cc-eyebrow--muted">REAL NUMBERS</div>
            <h2 className="cc-h2">Straight from client ad accounts.</h2>
          </div>
          <ResultsGrid />
        </div>
      </section>

      <section className="cc-section" id="book">
        <div className="cc-container" style={{ maxWidth: 900 }}>
          <div className="pd-head">
            <h2 className="cc-h2">Pick a time that works.</h2>
            <p className="cc-lede">Not interested? Just tell me no, and I won't call again. You can also write to <a href="mailto:hello@piersondigitalmarketing.com">hello@piersondigitalmarketing.com</a>.</p>
          </div>
          <MetaPixelEvents event="Schedule" contentCategory="caller-page" />
          <CalendarEmbed />
        </div>
      </section>
    </Layout>
  );
}
