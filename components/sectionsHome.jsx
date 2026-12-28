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
            <a href="#get-it" className="cc-btn cc-btn--lg">Send me all 7 <Icon.arrowRight size={16} /></a>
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
        <div className="tp-head"><h2 className="cc-h2">Every week, you see what it made you.</h2></div>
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
  ["You get the playbook.", "By email and text, and open on the next page."],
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
