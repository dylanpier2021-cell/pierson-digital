// Thank-you pages: confirm what was sent, then offer the next step (book a call).
import LandingShell from "@/components/LandingShell";
import CalendarEmbed from "@/components/CalendarEmbed";
import MetaPixelEvents from "@/components/MetaPixelEvents";
import { Icon } from "@/components/icons";
import { LEAKS } from "@/components/playbook.data";

function BookNext({ line, title = "Want us to do it for you? Book a call." }) {
  return (
    <section className="cc-section" id="book">
      <div className="cc-container" style={{ maxWidth: 900 }}>
        <div className="pd-head">
          <div className="cc-eyebrow">NEXT STEP</div>
          <h2 className="cc-h2">{title}</h2>
          <p className="cc-lede">{line}</p>
        </div>
        {/* A booking here is tracked as "Schedule", so one person is not counted as two leads. */}
        <MetaPixelEvents event="Schedule" contentCategory="thank-you" />
        <CalendarEmbed />
      </div>
    </section>
  );
}

function ThanksHero({ title, sub, children }) {
  return (
    <section className="cc-section cc-section--card cc-section--hero" style={{ paddingTop: 40 }}>
      <div className="cc-container" style={{ maxWidth: 820, textAlign: "center" }}>
        <div className="cc-eyebrow" style={{ marginBottom: 14 }}>YOU'RE IN</div>
        <h1 className="cc-h1" style={{ fontSize: "clamp(34px, 4.6vw, 58px)" }}>{title}</h1>
        <p className="cc-lede" style={{ margin: "16px auto 0" }}>{sub}</p>
        {children}
      </div>
    </section>
  );
}

function Leak({ l, n }) {
  return (
    <article className="pd-leak">
      <div className="cc-eyebrow cc-eyebrow--muted">LEAK {n} OF {LEAKS.length}</div>
      <h3>{l.t}</h3>
      <p>{l.why}</p>
      <strong>Fix it this week</strong>
      <ul className="pd-list">
        {l.fix.map((f) => <li key={f}><Icon.check size={16} style={{ color: "hsl(var(--accent))" }} /><span>{f}</span></li>)}
      </ul>
    </article>
  );
}

// The free thing first, then the calendar while they're still here, then the
// rest. It used to sit under all seven leaks, a long scroll on a phone.
export function PlaybookThanks() {
  const [first, ...rest] = LEAKS;
  return (
    <LandingShell logoLink>
      <ThanksHero
        title="Your playbook is on its way."
        sub="Check your email and your texts. It's also right here, so you can start now. Work through one leak a day and you'll have the basics covered in a week."
      >
        <p style={{ marginTop: 22 }}><a href="#book" className="cc-btn cc-btn--lg">Or have us do it: book a call <Icon.arrowRight size={14} /></a></p>
      </ThanksHero>
      <section className="cc-section">
        <div className="cc-container" style={{ maxWidth: 820 }}>
          <Leak l={first} n={1} />
          <p style={{ margin: "18px 0 0", textAlign: "center" }}><a href="#leaks" className="cc-link">Keep reading: the other {rest.length}</a></p>
        </div>
      </section>
      <BookNext line="Thirty minutes. We'll look at which of the seven leaks is costing you the most and what fixing it would take." />
      <section className="cc-section" id="leaks">
        <div className="cc-container" style={{ maxWidth: 820 }}>
          <div className="pd-grid">
            {rest.map((l, i) => <Leak key={l.t} l={l} n={i + 2} />)}
          </div>
        </div>
      </section>
    </LandingShell>
  );
}

export function AuditThanks() {
  return (
    <LandingShell logoLink>
      <ThanksHero
        title="Got it. Your audit is in the queue."
        sub="We'll go through your Google listing, website, ads and reviews, then email and text you a short video of what we found. Watch for a message from Pierson Digital."
      />
      <BookNext title="Want to go through it together? Book a call." line="Pick a time and we'll walk you through the video and answer your questions." />
    </LandingShell>
  );
}
