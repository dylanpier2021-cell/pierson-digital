"use client";
// Client work and results. No client is ever named, and nothing here may
// identify one. Results numbers are only ever real figures copied from the
// client's own ad account or CRM, at the precision the source gives. An empty
// list hides the numbers section rather than showing placeholders.
import { Icon } from "@/components/icons";
import { RESULTS, BENCHMARKS } from "@/components/site.config";

// Real past clients, anonymized on purpose: trade, state and what we built.
export const RECENT_WORK = [
  { trade: "Cleaning services", state: "Illinois", work: ["Website", "SEO"] },
  { trade: "Chiropractic clinic", state: "Illinois", work: ["Website", "SEO"] },
  { trade: "Epoxy flooring", state: "Illinois", work: ["Website", "SEO"] },
  { trade: "Landscaping & fencing", state: "Illinois", work: ["Website", "SEO"] },
  { trade: "Window washing", state: "Illinois", work: ["Website"] },
  { trade: "Nail salon & spa", state: "Illinois", work: ["Website", "Online booking"] },
  { trade: "Restaurant", state: "Illinois", work: ["Website"] },
  { trade: "Solar installer", state: "Illinois", work: ["Meta Ads creative"] },
];

// What every client gets in their weekly report.
const REPORTED = [
  { k: "Ad spend", d: "To the cent, straight from Meta and Google." },
  { k: "Leads", d: "Every form, call and message, by source." },
  { k: "Cost per lead", d: "Spend divided by leads, by campaign." },
  { k: "Booked jobs", d: "Leads that turned into appointments in the CRM." },
  { k: "Rankings", d: "Where you show on Google Maps and search for each keyword." },
  { k: "Reviews", d: "New Google reviews and your average rating." },
];

export function ResultCard({ r }) {
  const rows = [
    ["Channel", r.channel], ["Period", r.period], ["Ad spend", r.spend],
    ["Leads", r.leads], ["Cost per lead", r.cpl], ["Booked jobs", r.booked],
  ].filter(([, v]) => v);
  const b = r.benchmark && BENCHMARKS[r.benchmark];
  return (
    <article className="pd-res">
      <header className="pd-res__head">
        <div className="pd-res__trade">{r.trade}</div>
        {r.region && <div className="pd-res__region">{r.region}</div>}
      </header>
      <dl className="pd-res__grid">
        {rows.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      {b && (
        <div className="pd-res__bench">
          <div><span className="pd-res__bench-k">Industry average</span><span className="pd-res__bench-v">{b.cpl}</span></div>
          <p>{b.label}. <a href={b.href} target="_blank" rel="noopener noreferrer">{b.source}</a></p>
        </div>
      )}
      {r.source && <p className="pd-res__src">Source: {r.source}</p>}
    </article>
  );
}

export function ResultsGrid() {
  if (!RESULTS.length) return null;
  return (
    <>
      <div className="pd-res-list">{RESULTS.map((r, i) => <ResultCard key={i} r={r} />)}</div>
      <p className="pd-res-note">Each result is one strong month for one client, with the exact dates shown. Not a typical or average result; yours will differ.</p>
    </>
  );
}

export function RecentWork() {
  return (
    <section className="cc-section cc-section--card" id="recent-work">
      <div className="cc-container">
        <div style={{ maxWidth: 720, marginBottom: 32 }}>
          <div className="cc-eyebrow" style={{ marginBottom: 14 }}>RECENT WORK</div>
          <h2 className="cc-h2">Who we've built for.</h2>
          <p className="cc-lede" style={{ marginTop: 14 }}>
            Client names stay private: most owners would rather competitors didn't see their playbook. Here's the work itself.
          </p>
        </div>
        <div className="pd-work" role="table" aria-label="Recent client work">
          <div className="pd-work__row pd-work__row--head" role="row">
            <span role="columnheader">Business</span><span role="columnheader">State</span><span role="columnheader">What we built</span>
          </div>
          {RECENT_WORK.map((c) => (
            <div className="pd-work__row" role="row" key={c.trade}>
              <span role="cell" className="pd-work__trade">{c.trade}</span>
              <span role="cell" className="pd-work__state">{c.state}</span>
              <span role="cell" className="pd-work__tags">{c.work.map((w) => <span key={w} className="pd-chip">{w}</span>)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhatWeReport() {
  return (
    <section className="cc-section" id="reporting">
      <div className="cc-container">
        <div style={{ maxWidth: 720, marginBottom: 32 }}>
          <div className="cc-eyebrow" style={{ marginBottom: 14 }}>HOW WE MEASURE</div>
          <h2 className="cc-h2">Numbers from your accounts, every week.</h2>
          <p className="cc-lede" style={{ marginTop: 14 }}>
            No vanity metrics. Every number comes from your own ad accounts and CRM, so you can check it yourself. On a call, we'll show you live numbers from accounts we run today.
          </p>
        </div>
        <ResultsGrid />
        <div className="pd-report">
          {REPORTED.map((m) => (
            <div className="pd-report__item" key={m.k}>
              <Icon.check size={16} />
              <div><div className="pd-report__k">{m.k}</div><div className="pd-report__d">{m.d}</div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
