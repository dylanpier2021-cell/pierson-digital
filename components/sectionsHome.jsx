// Homepage sections built from the December 2026 agency study. Rendered on the
// server. Every number comes from site.config RESULTS and BENCHMARKS.
import { Icon } from "@/components/icons";
import TapForm from "@/components/TapForm";
import { LEAKS } from "@/components/playbook.data";
import { RESULTS, BENCHMARKS } from "@/components/site.config";

const money = (v) => Number(String(v).replace(/[^0-9.]/g, ""));

// Money in, leads out: what was spent, what came back, and how the cost of one
// lead compares with the published average.
export function MoneyInOut() {
  if (!RESULTS.length) return null;
  const b = BENCHMARKS.homeImprovement;
  return (
    <section className="tp-sec" id="case-studies">
      <div className="cc-container">
        <div className="tp-head">
          <h2 className="cc-h2">Money in. Leads out.</h2>
          <p>Straight from client ad accounts, with the dates.</p>
        </div>
        <div className="tp-money">
          {RESULTS.map((r) => (
            <article key={r.trade}>
              <header><b>{r.trade}</b><span>{r.period}</span></header>
              <p className="tp-money__line"><span>{r.spend}</span><Icon.arrowRight size={26} /><strong>{r.leads} leads</strong></p>
              <div className="tp-bars">
                <div><span>Their cost per lead</span><b>{r.cpl}</b><i style={{ width: `${(money(r.cpl) / money(b.cpl)) * 100}%` }} /></div>
                <div className="is-avg"><span>Industry average</span><b>{b.cpl}</b><i style={{ width: "100%" }} /></div>
              </div>
            </article>
          ))}
        </div>
        <p className="tp-fine">
          One strong month each, for one client each. Not typical; yours will differ. Client numbers: Meta Ads Manager, read Dec 24, 2026.
          Average: home and home improvement, Facebook lead campaigns, <a href={b.href} target="_blank" rel="noopener noreferrer">{b.source}</a>. <a href="/results">How we measure</a>
        </p>
      </div>
    </section>
  );
}

// Each leak on the left, what we do about it on the right.
const FIXES = [
  { leak: "Nobody finds you on Google.", fix: "SEO and your Google listing, worked on every month." },
  { leak: "The phone is quiet.", fix: "Google and Meta ads, with short videos of your real jobs." },
  { leak: "People see your site and leave.", fix: "A fast website with one clear next step on every page." },
  { leak: "The call goes to voicemail.", fix: "A text back right away, even after hours." },
  { leak: "The quote goes out, then silence.", fix: "Follow-up until they book. Then we ask for the review." },
];
export function LeakToFix() {
  return (
    <section className="tp-sec tp-sec--black" id="leaks">
      <div className="cc-container tp-fix">
        <div className="tp-fix__head">
          <h2 className="cc-h2">You're not short on leads. They're leaking.</h2>
          <p>Most owners have one thing working and four leaking. We run all five as one system. You answer the phone.</p>
          <a href="/how-it-works" className="tp-link">See the full process <Icon.arrowRight size={15} /></a>
        </div>
        <ol className="tp-fix__rows">
          {FIXES.map((f) => (
            <li key={f.leak}><span>{f.leak}</span><Icon.arrowRight size={20} /><b>{f.fix}</b></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// The first leak of the playbook, open to read before anybody types a thing.
export function OpenSample() {
  const [one, ...rest] = LEAKS;
  return (
    <section className="tp-sec tp-sec--gray" id="free">
      <div className="cc-container">
        <div className="tp-head">
          <h2 className="cc-h2">Read the first one now.</h2>
          <p>This is page one of the free playbook. Do it today, with or without us.</p>
        </div>
        <div className="tp-sample">
          <article className="tp-page">
            <span className="tp-page__n">Leak 1 of 7</span>
            <h3>{one.t}</h3>
            <p>{one.why}</p>
            <ol>{one.fix.map((f) => <li key={f}>{f}</li>)}</ol>
          </article>
          <div className="tp-rest">
            <ol start={2}>{rest.map((l, i) => <li key={l.t}><span>{i + 2}</span>{l.t}</li>)}</ol>
            <a href="#get-it" className="cc-btn cc-btn--lg">Show me all 7 <Icon.arrowRight size={16} /></a>
            <p>Rather have us look? <a href="/marketing-audit">Get a free video audit</a> or <a href="/missed-call-calculator">see what missed calls cost you</a>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// What an owner sees each week, next to the numbers that don't pay bills.
const REPORT = [
  ["Impressions", "Calls, forms and messages, and where each came from"],
  ["Clicks", "What one lead cost you, to the cent"],
  ["Likes and followers", "Jobs booked on your calendar"],
  ["A report you can't check", "Numbers from your own accounts, so you can"],
];
export function WhatYouSee() {
  return (
    <section className="tp-sec" id="why">
      <div className="cc-container">
        <div className="tp-head"><h2 className="cc-h2">Every week, you see what came in.</h2></div>
        <table className="tp-table">
          <thead><tr><th scope="col">Nice to know</th><th scope="col">What we show you</th></tr></thead>
          <tbody>
            {REPORT.map(([a, b]) => (
              <tr key={a}><td>{a}</td><td><Icon.check size={18} /><span>{b}</span></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// The form again, with what happens after it is sent.
const NEXT = [
  ["You get the playbook.", "It opens on the next page. No waiting."],
  ["You fix what you can.", "One leak a day covers the basics in a week."],
  ["Want us to do it? Pick a time.", "You see our calendar right after. If you don't book, you still keep the playbook."],
];
export function FinalTap() {
  return (
    <section className="tp-sec tp-sec--black" id="final">
      <div className="cc-container tp-final">
        <div>
          <h2 className="cc-h2">Here's what happens next.</h2>
          <ol className="tp-next">{NEXT.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
        </div>
        <TapForm />
      </div>
    </section>
  );
}

// What we run and who we run it for, in the words owners type into Google.
// Lower on the page on purpose: the top stays short. Every trade links to its
// own page, so Google can walk from here to there.
const RUN = [
  { t: "SEO and your Google Business Profile", href: "/services#seo", d: "We work on your listing, your reviews and your pages, to help you show up on Google and Google Maps when someone nearby searches for what you do." },
  { t: "Google Ads and Facebook ads", href: "/services#meta-ads", d: "Google Ads reach people looking right now. Facebook and Instagram ads reach the ones who will need you next. We write them, film them and watch the cost of every lead." },
  { t: "Web design that gets the call", href: "/services#websites", d: "A custom website, fast on a phone, with one clear next step on every page. Most go live in 5 to 7 days." },
  { t: "Missed-call text-back and follow-up", href: "/services#crm", d: "Every missed call gets a text. Every quote gets a follow-up. It all sits in one CRM, on your phone." },
  { t: "Short videos of your real jobs", href: "/how-it-works", d: "Before, during and after. The same clips run as ads, posts and photos on your Google listing." },
];
export const TRADES = [
  { t: "Junk removal marketing", href: "/junk-removal", d: "It's a today job. Answer first and show up on the map." },
  { t: "Landscaping and lawn care marketing", href: "/landscaping", d: "Book out the season before it starts." },
  { t: "Cleaning company marketing", href: "/cleaning", d: "Turn one-time cleans into weekly clients." },
  { t: "Roofing marketing", href: "/roofers", d: "Follow up on every inspection and every estimate." },
  { t: "Remodeling marketing", href: "/remodeling", d: "Stay in touch while they think it over." },
  { t: "Epoxy and flooring marketing", href: "/epoxy-flooring", d: "Finished floors that sell the next one on video." },
  { t: "Window cleaning marketing", href: "/window-cleaning", d: "Get the same homes back every season." },
  { t: "Auto detailing marketing", href: "/auto-detailing", d: "Fill the calendar from the leads you already get." },
];
export function WhatWeRun() {
  return (
    <section className="tp-sec tp-sec--gray" id="what-we-run">
      <div className="cc-container">
        <div className="tp-head">
          <h2 className="cc-h2">One team runs all of it.</h2>
          <p>We're a digital marketing agency for home-service and local businesses. Local SEO, Google and Facebook ads, web design and follow-up, without five companies to manage.</p>
        </div>
        <ul className="tp-run">
          {RUN.map((r) => (
            <li key={r.t}><h3><a href={r.href}>{r.t}</a></h3><p>{r.d}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export function TradesWeKnow() {
  return (
    <section className="tp-sec" id="trades">
      <div className="cc-container">
        <div className="tp-head">
          <h2 className="cc-h2">Marketing for your trade.</h2>
          <p>Pick yours. Each page shows where that business loses customers and how to fix it.</p>
        </div>
        <ul className="tp-trades">
          {TRADES.map((r) => (
            <li key={r.t}><a href={r.href}><b>{r.t}</b><span>{r.d}</span><Icon.arrowRight size={20} /></a></li>
          ))}
        </ul>
        <p className="tp-fine">
          HVAC, plumbing, electrical, pressure washing or something else? <a href="/book-a-call">Tell us what you do</a>. Around home, we work with owners in Champaign, Urbana, Savoy, Mahomet and Rantoul: <a href="/champaign">digital marketing in Champaign County</a>.
        </p>
      </div>
    </section>
  );
}

// Questions owners ask before they hire anyone. Homepage only.
export const HOME_FAQS = [
  { q: "How do home-service businesses get more leads?", a: "Start with the ones you already pay for or miss: answer every call, text back the ones you can't, and follow up on every quote. Then get found: a full Google listing, steady reviews and pages for each service. Ads work best once those are in place, because they send more people into the same phone." },
  { q: "Should I start with SEO or ads?", a: "Ads bring calls sooner, and they stop when you stop paying. SEO takes months, and it keeps working. Most owners need ads for this season and SEO for the next one, so we run both and show you what each one brought in." },
  { q: "What should I ask a marketing agency before I sign?", a: "Ask what gets done in the first 30 days, which numbers you'll see every week, whose accounts the ads run in, and what happens if the work isn't done. Ask us too." },
];
