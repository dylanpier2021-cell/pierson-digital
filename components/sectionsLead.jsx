// Sections shared by the homepage and the industry pages. All of them render
// on the server (no window checks) and read as plain text with images off.
import { Icon } from "@/components/icons";
import OptInForm from "@/components/OptInForm";
import { ResultsGrid } from "@/components/caseStudies";
import { FILL_IN, PROOF, MAGNETS, RESULTS } from "@/components/site.config";

const PB = MAGNETS.playbook.name;

// 1. Hero: one headline, one sub-line, the form above the fold, optional video.
export function LeadHero({ eyebrow, title, sub, ticks, magnet = "playbook", formTitle, defaultBusinessType }) {
  return (
    <section className="cc-section cc-section--card cc-section--hero pd-hero">
      <div className="cc-container">
        <div className="pd-hero__grid">
          <div className="pd-hero__copy">
            {eyebrow && <div className="cc-eyebrow">{eyebrow}</div>}
            <h1 className="cc-h1">{title}</h1>
            <p className="cc-lede">{sub}</p>
            {ticks && (
              <ul className="pd-ticks">
                {ticks.map((t) => <li key={t}><Icon.check size={16} />{t}</li>)}
              </ul>
            )}
            <p className="pd-hero__alt">Rather talk it through? <a href="/book-a-call">Book a free 30-minute call <Icon.arrowRight size={14} /></a></p>
            {FILL_IN.heroVideo && (
              <div className="pd-hero__video">
                <video src={FILL_IN.heroVideo} poster={FILL_IN.heroVideoPoster || undefined} controls playsInline preload="none" aria-label="Dylan from Pierson Digital explains how we work" />
              </div>
            )}
          </div>
          <div id="get-it">
            <OptInForm magnet={magnet} title={formTitle || "Yes, send me the free playbook"} defaultBusinessType={defaultBusinessType} />
          </div>
        </div>
      </div>
    </section>
  );
}

// 2. Proof bar: only numbers we can show the source for.
export function ProofBar() {
  if (!PROOF.length) return null;
  return (
    <section className="cc-section cc-section--dark cc-section--tight" aria-label="Results">
      <div className="cc-container">
        <div className="pd-proof">
          {PROOF.map((p) => (
            <div key={p.l}>
              <div className="pd-proof__n">{p.n}</div>
              <div className="pd-proof__l">{p.l}</div>
            </div>
          ))}
        </div>
        <p className="pd-proof__src">
          Real numbers from client ad accounts. <a href="/results">How we measure.</a>
        </p>
      </div>
    </section>
  );
}

// 2b. Trust strip right under the hero: plain facts about how we work, no
// numbers we can't source.
export function TrustStrip() {
  const items = [
    { i: <Icon.search size={18} />, t: "Free audit first", d: "Yours to keep either way" },
    { i: <Icon.trending size={18} />, t: "Weekly numbers", d: "From your own ad accounts" },
    { i: <Icon.bolt size={18} />, t: "One team", d: "Ads, SEO, website and CRM" },
    { i: <Icon.mapPin size={18} />, t: "Three offices", d: "Dallas, Champaign, Nashville" },
  ];
  return (
    <section className="pd-trust" aria-label="How we work">
      <div className="cc-container">
        <ul className="pd-trust__list">
          {items.map((x) => (
            <li key={x.t}><span className="pd-trust__i" aria-hidden="true">{x.i}</span><span><strong>{x.t}</strong><span>{x.d}</span></span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 2c. Where the leads leak: one picture and one sentence per problem, then
// the system that closes each leak.
const LEAKS = [
  { i: <Icon.phone size={30} />, t: "The call goes to voicemail.", d: "If nobody picks up, they call the next business on the list." },
  { i: <Icon.calendar size={30} />, t: "The quote goes out tomorrow.", d: "By then they've booked whoever answered first." },
  { i: <Icon.message size={30} />, t: "Nobody follows up.", d: "Leads that didn't book today are never asked again." },
  { i: <Icon.star size={30} />, t: "Google gives no reason to pick you.", d: "Few reviews and an empty listing lose to the shop next door." },
];
const FLOW = [
  { i: <Icon.search size={20} />, t: "They find you", d: "Google, Maps, Meta ads" },
  { i: <Icon.form size={20} />, t: "They reach out", d: "Call, form or message" },
  { i: <Icon.message size={20} />, t: "Instant reply", d: "Text-back, even after hours" },
  { i: <Icon.calendar size={20} />, t: "Job on the calendar", d: "Follow-up until they book" },
];
export function LeakSystem() {
  return (
    <section className="cc-section cc-section--dark pd-leaks" id="leaks">
      <div className="cc-container">
        <div className="pd-head">
          <div className="cc-eyebrow">WHERE THE MONEY GOES</div>
          <h2 className="cc-h2">You're not short on leads. They're leaking.</h2>
        </div>
        <ul className="pd-leaks__grid">
          {LEAKS.map((l) => (
            <li key={l.t} className="pd-leaks__card">
              <span className="pd-leaks__pic" aria-hidden="true">{l.i}<span className="pd-leaks__x"><Icon.x size={14} /></span></span>
              <h3>{l.t}</h3>
              <p>{l.d}</p>
            </li>
          ))}
        </ul>
        <div className="pd-flow" aria-label="How the system closes the leaks">
          <div className="pd-flow__label">The fix: one system, start to finish</div>
          <ol className="pd-flow__steps">
            {FLOW.map((f, i) => (
              <li key={f.t}>
                <span className="pd-flow__dot" aria-hidden="true">{f.i}</span>
                <strong>{f.t}</strong>
                <span>{f.d}</span>
                {i < FLOW.length - 1 && <span className="pd-flow__line" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
        <div className="pd-cta-row">
          <a href="#get-it" className="cc-btn cc-btn--lg">Find my leaks: get the free playbook <Icon.arrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}

// 4b. Why it works, laid out on Alex Hormozi's value equation from
// "$100M Offers": raise the outcome and the odds, cut the wait and the effort.
export function WhyItWorks() {
  const cards = [
    { k: "The outcome", t: "More booked jobs, not more clicks.", d: "Everything we run is measured by jobs on your calendar." },
    { k: "The odds", t: "Numbers you can check.", d: "Weekly reports pulled from your own ad accounts and CRM." },
    { k: "The wait", t: "Live in days.", d: "Most websites launch in 5 to 7 days. Ads and follow-up start working while SEO builds." },
    { k: "The effort", t: "You answer the phone.", d: "We write, film, build and follow up. One team, one point of contact." },
  ];
  return (
    <section className="cc-section" id="why">
      <div className="cc-container">
        <div className="pd-head">
          <div className="cc-eyebrow">WHY IT WORKS</div>
          <h2 className="cc-h2">Bigger results, sooner, with less of your time.</h2>
        </div>
        <div className="pd-grid pd-grid--4 pd-why">
          {cards.map((c) => (
            <div className="pd-card" key={c.k}>
              <div className="pd-why__k">{c.k}</div>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 3. What you get free.
export function FreeCards() {
  const cards = [
    { k: "Free playbook", t: "The " + PB, d: "The 7 places local businesses lose customers. Three fixes for each. Do it yourself this week.", href: "/playbook", cta: "Get the playbook" },
    { k: "Free audit", t: "A marketing audit, on video", d: "We go through your Google listing, website, ads and reviews, then send you a short video of what we found. You keep it either way.", href: "/marketing-audit", cta: "Get my audit" },
    { k: "Free calculator", t: "The missed-call calculator", d: "Type in your missed calls and your average job. See what voicemail is costing you a month.", href: "/missed-call-calculator", cta: "Run my numbers" },
  ];
  return (
    <section className="cc-section" id="free">
      <div className="cc-container">
        <div className="pd-head">
          <div className="cc-eyebrow cc-eyebrow--muted">WHAT YOU GET FREE</div>
          <h2 className="cc-h2"><span className="pd-hl">Free</span> stuff to grow your business</h2>
          <p className="cc-lede">A playbook, an audit and a calculator. Pick one. Keep it.</p>
        </div>
        <div className="pd-grid pd-grid--3">
          {cards.map((c) => (
            <div className="pd-card pd-card--center" key={c.t}>
              <div className="pd-tag">It's free</div>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
              <a href={c.href} className="cc-btn" style={{ marginTop: 14 }}>{c.cta} <Icon.arrowRight size={14} /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 4. How we work.
export const STEPS = [
  { t: "We find the leaks.", d: "Before we spend a dollar, we check where you're losing customers right now." },
  { t: "We get you found.", d: "SEO and your Google listing, so you show up when someone nearby searches." },
  { t: "We turn on demand.", d: "Google and Meta ads, with short-form video of your real work." },
  { t: "We turn clicks into calls.", d: "A fast website with one clear next step on every page." },
  { t: "We make sure nobody slips.", d: "Missed-call text-back, follow-up and review requests, all automatic." },
];
export function HowWeWork() {
  return (
    <section className="cc-section cc-section--card" id="how-we-work">
      <div className="cc-container">
        <div className="pd-head">
          <div className="cc-eyebrow cc-eyebrow--muted">HOW WE WORK</div>
          <h2 className="cc-h2">Every channel. <span className="pd-hl">Full capacity.</span></h2>
          <p className="cc-lede">Most owners have one channel working and four leaking. We run all five as one system. You answer the phone. We do the rest.</p>
        </div>
        <ol className="pd-grid pd-grid--5" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {STEPS.map((s, i) => (
            <li className="pd-card" key={s.t}>
              <div className="pd-step__n" aria-hidden="true">{i + 1}</div>
              <h3 style={{ fontSize: 23 }}>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="pd-cta-row">
          <a href="#get-it" className="cc-btn cc-btn--lg">Get the free playbook <Icon.arrowRight size={16} /></a>
          <a href="/how-it-works" className="cc-link">See the full process <Icon.arrowRight size={14} /></a>
        </div>
      </div>
    </section>
  );
}

// 5. Results: real figures only (site.config RESULTS). Hidden when empty.
export function CaseStudies() {
  if (!RESULTS.length) return null;
  return (
    <section className="cc-section cc-section--card" id="case-studies">
      <div className="cc-container">
        <div className="cc-eyebrow" style={{ marginBottom: 14 }}>RESULTS</div>
        <h2 className="cc-h2" style={{ marginBottom: 28 }}>Numbers from client ad accounts.</h2>
        <ResultsGrid />
        <div style={{ marginTop: 28 }}><a href="/results" className="cc-link">How we measure results <Icon.arrowRight size={14} /></a></div>
      </div>
    </section>
  );
}

// 6. Who this is for / not for.
export function ForNotFor({ trade = "home-service or local" }) {
  const yes = [
    `You own a ${trade} business${FILL_IN.revenueRange ? ` doing ${FILL_IN.revenueRange} a month` : ""}.`,
    "You answer your leads, or you will once they come in.",
    "You want one team running everything, not five vendors.",
    "You can give it a few months to compound.",
  ];
  const no = [
    "Nobody will pick up the phone when leads call.",
    "You're shopping for the cheapest option.",
    "You want a logo and a business card. We're not that.",
  ];
  return (
    <section className="cc-section" id="who-its-for">
      <div className="cc-container">
        <div className="pd-head"><h2 className="cc-h2">Who this is for. And who it isn't.</h2></div>
        <div className="pd-grid pd-grid--2">
          <div className="pd-card">
            <h3>It's for you if</h3>
            <ul className="pd-list pd-yes">{yes.map((t) => <li key={t}><Icon.check size={17} /><span>{t}</span></li>)}</ul>
          </div>
          <div className="pd-card">
            <h3>It's not for you if</h3>
            <ul className="pd-list pd-no">{no.map((t) => <li key={t}><Icon.x size={17} /><span>{t}</span></li>)}</ul>
          </div>
        </div>
        <div className="pd-cta-row">
          <a href="#get-it" className="cc-btn cc-btn--lg">That's me. Send the playbook <Icon.arrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}

// 7. Guarantee: only shown once the real wording is filled in.
export function Guarantee() {
  if (!FILL_IN.guarantee) return null;
  return (
    <section className="cc-section cc-section--card" id="guarantee">
      <div className="cc-container" style={{ maxWidth: 820, textAlign: "center" }}>
        <div className="cc-eyebrow" style={{ marginBottom: 14 }}>OUR GUARANTEE</div>
        <h2 className="cc-h2">{FILL_IN.guarantee}</h2>
      </div>
    </section>
  );
}

// 8. FAQ. Exported as data too, so pages can emit FAQPage schema.
export const FAQS = [
  FILL_IN.priceRange && { q: "What does it cost?", a: FILL_IN.priceRange },
  { q: "How long is the commitment?", a: "Month one is a paid trial. If it goes well, we keep going for 12 months, and we read those terms together before you sign." },
  { q: "How fast will I see results?", a: "A new website goes live in 5 to 7 days. Ads start once your accounts are approved. SEO is slower: Google's own advice is to give it four months to a year. Missed-call text-back works the day we turn it on." },
  { q: "What do you need from me?", a: `Access to your Google listing, ad accounts and website.${FILL_IN.weeklyMinutes ? ` About ${FILL_IN.weeklyMinutes} minutes a week.` : ""} Photos and short videos of real jobs. And someone who answers the leads.` },
  { q: "Do you only work in Illinois?", a: "No. We work with owners across the US. We're based in Champaign, IL, and everything runs remotely." },
  { q: "Is the playbook really free?", a: "Yes. No card, no call required. It opens as soon as you fill in the form. If you want help after reading it, you can book a call. If not, keep the playbook." },
].filter(Boolean);

export function FaqSection({ extra = [], more = [], only = false }) {
  const items = only ? extra : [...extra, ...FAQS, ...more];
  return (
    <section className="cc-section cc-section--card" id="faq">
      <div className="cc-container">
        <div className="pd-head"><h2 className="cc-h2">Straight answers.</h2></div>
        <div className="pd-faq">
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <p style={{ textAlign: "center", marginTop: 24 }}>
          <a href="/faq" className="cc-link">More questions <Icon.arrowRight size={14} /></a>
        </p>
      </div>
    </section>
  );
}

// 9. Final opt-in: the primary form again.
export function FinalOptIn({ defaultBusinessType }) {
  return (
    <section className="cc-section cc-section--dark" id="final">
      <div className="cc-container">
        <div className="pd-final">
          <div style={{ display: "grid", gap: 14 }}>
            <h2 className="cc-h2">Get the <span className="pd-hl">free</span> {PB}.</h2>
            <p className="cc-lede">Seven leaks. Three fixes each. Opens on the next page, no waiting.</p>
          </div>
          <OptInForm magnet="playbook" title="Yes, send me the free playbook" defaultBusinessType={defaultBusinessType} />
        </div>
      </div>
    </section>
  );
}

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

// Three locations. Wording carried over from the previous homepage.
export function Locations() {
  const locs = [
    { city: "Champaign", st: "Illinois", tag: "Headquarters", d: "Where we started and where we still sit down with local owners in person.", href: "/champaign", link: "Champaign County" },
    { city: "Dallas", st: "Texas", tag: "Team", d: "Our Texas team, working with service businesses across Dallas–Fort Worth and the state.", href: "/texas", link: "Texas" },
    { city: "Nashville", st: "Tennessee", tag: "Team", d: "Our Tennessee team, working with service businesses across Middle Tennessee and the state.", href: "/tennessee", link: "Tennessee" },
  ];
  return (
    <section className="cc-section cc-section--card" id="locations">
      <div className="cc-container">
        <div className="pd-head">
          <div className="cc-eyebrow">THREE LOCATIONS. ONE TEAM.</div>
          <h2 className="cc-h2">Dallas. Champaign. <span className="pd-hl">Nashville.</span></h2>
          <p className="cc-lede">Big enough to run every channel at full capacity. Small enough that you still know us by name. We keep it personal and fun, and we take the work seriously.</p>
        </div>
        <div className="pd-grid pd-grid--3">
          {locs.map((l) => (
            <a key={l.city} href={l.href} className="pd-card pd-loc">
              <span className="pd-loc__tag"><Icon.mapPin size={15} /> {l.tag}</span>
              <h3>{l.city}</h3>
              <span className="pd-loc__st">{l.st}</span>
              <p>{l.d}</p>
              <span className="cc-link">Marketing in {l.link} <Icon.arrowRight size={14} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
