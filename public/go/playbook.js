// The 12-Month Playbook funnel. Two doors, one engine:
//   /go/playbook        "What would it take to grow 5x in 12 months?"
//   /go/business-check  "See everything holding your business back."
// The way through: pick your business, four taps, four details, the full check, the playbook, then the option to book.
// The four taps go to GoHighLevel only. They never go to Meta, into a web address or to the calendar.
// mount(root, { door, preview, samples, onView }). In preview nothing is sent and the check shows a saved example.
import { whichAd } from "./ad.js";
import { make, asText, math, money, TRADES, tradeOf, AIMS, MISSED, MONTHS } from "./plan.js";
import { findings, forPlan, reviewsOf, level, tease } from "./check.js";

const CALENDAR = "https://api.leadconnectorhq.com/widget/booking/WD29jXNzNI40oG2KgKFG"; // Pierson Digital's 30-minute calendar in GoHighLevel
const PIXEL = "1478279757334117", KEY = "playbook", NAME = "The 12-Month Playbook";
export const MAKES = ["Under $15K", "$15K to $30K", "$30K to $50K", "Over $50K"];
export const SPENDS = ["Under $1K", "$1K to $2K", "$2K to $5K", "Over $5K"];
export const big = (me) => MAKES.indexOf(me.makes) > 0;
export const serious = (me) => big(me) && SPENDS.indexOf(me.spends) > 0;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const MARK = `<svg width="32" height="32" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="9" aria-hidden="true"><circle cx="36" cy="50" r="15"/><path d="M21 50V92"/><circle cx="68" cy="50" r="15"/><path d="M83 50V8"/></svg>`;
const DOORS = {
  playbook: { h1: "What would it take to grow 5x in 12 months?", sub: "A national marketing agency checks your business, then plans your next 12 months. Free.", go: "Write my playbook" },
  check: { h1: "See everything holding your business back.", sub: "Then get a 12-month playbook to fix it, from a national marketing agency. Free.", go: "Check my business" },
};
export function address(raw) {
  let s = String(raw || "").trim().replace(/\s+/g, ""); if (!s) return "";
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try { const u = new URL(s); return /^https?:$/.test(u.protocol) && /^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(u.hostname) ? u.origin + u.pathname : ""; } catch (e) { return ""; }
}
const dollars = (x) => { const m = String(x ?? "").replace(/[$,\s]/g, ""); return /^\d{1,8}$/.test(m) ? +m : null; };
// The first full month from today.
export const startOf = (d = new Date()) => { const n = new Date(d.getFullYear(), d.getMonth() + (d.getDate() > 10 ? 1 : 0), 1); return { start: n.getMonth(), year: n.getFullYear() }; };

// ---------- the playbook on the page. Used for the example and for the real one. ----------
export function sheet(p, o = {}) {
  const m = p.math, T = p.trade, top = m.quarters[3], unit = T.job, units = unit + "s";
  const row = (a, b, c) => `<div><span>${a}</span><b>${b}</b>${c ? `<b class="to">${c}</b>` : "<b></b>"}</div>`;
  return `${o.example ? `<p class="flag">Example. The business and its numbers are made up. Yours is written from your own check.</p>` : ""}
  <section class="cover"><img src="${o.base || ""}img/plan.jpg" alt="" width="984" height="636"><div><small>The 12-Month Playbook</small><h1>${esc(p.business)}</h1><p>${p.from} to ${p.to}</p></div></section>
  ${(o.found || []).length ? `<section class="paper"><h2>What we found</h2>${o.found.map((x) => `<div><b>${esc(x.t)}</b><p>${esc(x.p || "")}</p>${x.how ? `<p><i>Do this:</i> ${esc(x.how)}</p>` : ""}<small>${x.src}</small></div>`).join("")}</section>` : ""}
  ${o.type ? `<form class="mine" novalidate><p>${m.job ? "Your numbers. Change them any time." : `Put in your real numbers. See what ${p.x} times bigger takes.`}</p><div class="two"><div><label for="sales">Sales a month</label><input id="sales" inputmode="numeric" autocomplete="off" value="${money(m.now)}"></div><div><label for="job">Average ${unit.replace("paint ", "")}</label><input id="job" inputmode="numeric" autocomplete="off" placeholder="$1,500" value="${m.job ? money(m.job) : ""}"></div></div><p class="err" role="alert"></p><button class="line">Work it out</button></form>` : ""}
  <section class="aim"><h2>The aim</h2><p class="big"><span>${money(m.now)} <i>&rarr;</i></span> <span>${money(m.goal)}</span></p><p>${T.season ? "in an average month" : "a month"}, ${p.x} times bigger. It's an aim, not a promise.</p>
    <div class="steps">${p.quarters.map((q) => `<div><i style="height:${Math.max(10, Math.round((q.goal / top) * 140))}px"></i><b>${T.season ? q.times + "x" : short(q.goal)}</b><span>${q.when.split(" to ")[1].slice(0, 3)}</span></div>`).join("")}</div>${p.slow ? `<p class="fine">${p.slow}</p>` : ""}</section>
  ${m.job ? `<section class="true"><h2>What has to be true</h2>${T.season ? `<p class="fine" style="margin-top:6px">In an average month.</p>` : ""}
    <div class="tb"><div class="hd"><span></span><b>Now</b><b class="to">Month 12</b></div>${row(cap(units) + " a month", n(m.jobsNow), n(m.jobs))}${m.daily ? row("That's a day", n(m.daily[0]), n(m.daily[1])) : ""}${row("An average " + unit, money(m.job), money(m.price))}${m.regulars ? row(cap(m.regulars.unit) + "s, if all are regulars", n(m.regulars.now), n(m.regulars.then)) + row("New " + m.regulars.unit + "s a month", "", n(m.regulars.fresh)) : ""}${m.estimates ? row("Estimates a month", m.regulars ? "" : n(Math.round(m.jobsNow * m.win)), n(m.estimates)) : ""}${T.est && !T.shop && !m.regulars ? row("Sales from past customers and partners", "", money(m.again)) : ""}${T.season ? row("Ads, the biggest month", "", money(Math.max(...p.months.map((x) => x.ads)))) : row("Ads that month", "", money(p.months[11].ads))}${row("Ads, all year", "", money(p.adsYear))}</div>
    <p class="so">That takes about ${m.hands[3]} times as many ${units} as ${T.season ? "you do now" : "today"}. The hard part is finding good people, so you start looking in ${p.months[1].m}.</p>
    <p class="fine">Worked out from ${money(m.now)} a month and ${money(m.job)} a ${unit}. It guesses that ${m.estimates ? `you win one estimate in ${m.win === 2 ? "two" : "three"}, that ` : ""}${m.regulars ? `${m.regulars.note}, that three in a hundred leave each month, that half the new ones come from ads, and that each costs two visits' price` : "half the added work comes from ads, and that ads cost a tenth of the price"}.</p></section>` : ""}
  ${o.mid || ""}
  <section class="year"><h2>Month by month</h2>${p.quarters.map((q, i) => `<div class="qtr"><h3><span>${q.when}</span>${q.t}</h3>${p.months.slice(i * 3, i * 3 + 3).map((x) => card(x, o.open && x.n === 1)).join("")}</div>`).join("")}</section>
  <section class="fri"><h2>Five numbers, every Friday</h2><ol>${p.friday.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ol></section>
  <section class="stop"><h2>Stop doing</h2><ul>${p.stop.map((x) => `<li>${x}</li>`).join("")}</ul></section>`;
}
const n = (x) => x.toLocaleString("en-US"), cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const short = (x) => (x >= 1e6 ? "$" + (x / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : "$" + Math.round(x / 1000) + "K");
const card = (x, open) => `<details class="mo"${open ? " open" : ""}><summary><span>${x.m.slice(0, 3)}</span><b>${x.t}</b></summary><div><p class="why">${esc(x.why)}</p><p class="sell"><span>Sell this month</span>${x.push}</p>${x.ads ? `<p class="sell"><span>Ads this month</span>${money(x.ads)}</p>` : ""}<ul>${x.do.map((y) => `<li>${esc(y)}</li>`).join("")}</ul>${x.say ? `<div class="say"><small>${x.say[0]}</small><p>${esc(x.say[1])}</p><button class="copy" data-copy="${esc(x.say[1])}">Copy</button></div>` : ""}<p class="num"><span>Watch</span>${x.num}</p><p class="num"><span>Done when</span>${esc(x.done)}</p></div></details>`;

export function mount(root, opts = {}) {
  const pre = !!opts.preview, D = DOORS[opts.door] || DOORS.playbook, base = opts.base || "/go/", q = new URLSearchParams(location.search), test = pre || q.has("test"), top = () => window.scrollTo(0, 0);
  let store = null; try { store = window.localStorage; } catch (e) {}
  const ad = pre ? {} : whichAd(location.search, store || { getItem: () => null, setItem() {} });
  const S = { view: "start", typed: "", pick: null, url: "", word: "", fix: "", F: {}, run: 0, busy: {}, me: pre ? { firstName: "Sam", phone: "217 555 0100", email: "sam@example.com" } : {} };
  const token = Array.from({ length: 24 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)]).join("");
  root.classList.add("qk", "pk");
  if (!test && !window.fbq) {
    !(function (f, b, e, v, n, t, s) { n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; f._fbq = f._fbq || n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("set", "autoConfig", false, PIXEL); // so Meta doesn't collect the words on the buttons people tap, like the four answers
    window.fbq("init", PIXEL); window.fbq("track", "PageView");
  }
  const track = (ev, custom) => { if (!test && window.fbq) window.fbq(custom ? "trackCustom" : "track", ev, { content_name: NAME, content_category: KEY }); };

  const page = (html, foot, cls = "") => `<header><span>${MARK}Pierson Digital</span></header><main class="${cls}">${html}</main>${foot ? `<footer>© 2026 Pierson Digital. <a href="/privacy">Privacy</a> <a href="/terms">Terms</a> <br>Champaign, Dallas and Nashville.<br>Not part of Facebook or Google, and not endorsed by them.</footer>` : ""}`;
  const chips = (k, h, list, show = (x) => x) => `<div class="ask" role="group" aria-label="${h}"><h2>${h}</h2><div class="${list.length === 3 ? "three" : ""}">${list.map((x) => `<button data-a="${k}" data-v="${esc(x)}" aria-pressed="${S.me[k] === x}">${show(x)}</button>`).join("")}</div></div>`;
  const field = (id, label, ac, type = "text") => `<label for="${id}">${label}</label><input id="${id}" type="${type}" autocomplete="${ac}" maxlength="160" value="${esc(S.me[id])}">`;
  const biz = () => (S.pick && S.pick.name) || S.typed || "your business";
  const from = () => { const l = findings(S.F), t = (S.pick && S.pick.trade) || S.trade || "other"; return { business: biz(), town: (S.pick && S.pick.town) || S.town || "", trade: t, word: (S.pick && S.pick.word) || S.word, makes: S.me.makes, aim: S.me.aim, spends: S.me.spends, missed: S.me.missed, sales: S.me.sales, job: S.me.job, fixes: forPlan(l), reviews: reviewsOf(S.F), ...startOf(opts.today) }; };
  const inApp = !pre && /FBAN|FBAV|FB_IAB|Instagram/.test(navigator.userAgent); // Facebook's own browser can't save a PDF, so there they mail it to themselves
  const whole = (p) => { const l = findings(S.F).filter((x) => x.l); return (l.length ? "WHAT WE FOUND\n" + l.map((x, i) => `${i + 1}. ${x.t}${x.how ? ` Do this: ${x.how}` : ""}`).join("\n") + "\n\n" : "") + asText(p); };
  const cta = () => big(S.me) ? `<div class="last"><h2>Want us to run it with you?</h2><p>Book 30 minutes with Dylan. We'll pick your first three moves, look up who's running ads against you, and tell you what we'd do.</p><button class="go" data-book>Book a call</button></div>` : `<div class="last"><h2>This one's yours to keep.</h2><p>Start with month one. We work best with businesses past $15,000 a month, so come back when you're there.</p></div>`;

  const V = {
    start: () => page(`<h1>${D.h1}</h1><p class="sub">${D.sub}</p>
      <form novalidate role="search"><label for="biz">Your business name</label><div class="combo"><input id="biz" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="90" placeholder="Start typing" role="combobox" aria-expanded="false" aria-controls="picks" value="${esc(S.typed)}"><div id="picks" role="listbox" aria-label="Is it one of these?" hidden></div></div><p class="err" role="alert"></p><button class="go">${D.go}</button></form>${old ? `<button class="line back" data-again>Open the playbook you already have</button>` : ""}
      <p class="note">Yours to keep, whether you hire us or not.<br>For Champaign businesses doing $15,000 a month or more.<br>5x is what the plan aims for, not a promise.</p>
      <button class="peek" data-sample><img src="${base}img/example-pages.jpg" alt="Pages from the example playbook" width="960" height="640"><span>Read a whole one first</span></button>
      <div class="get"><div><b>What's holding you back</b><p>Your Google listing, your reviews against theirs, your website, your missed calls.</p></div><div><b>The math</b><p>How many jobs, at what price, with how many people.</p></div><div><b>12 months of what to do</b><p>What to sell, what to spend, and the words to say.</p></div></div>`, true),
    manual: () => page(`<h1 class="mid left">Two more things.</h1><p class="sub left">So the check looks at the right business.</p><form novalidate><label for="town">Your town</label><input id="town" autocomplete="address-level2" maxlength="60" placeholder="Champaign" value="${esc(S.town)}"><label for="url" class="gap">Your website, if you have one</label><input id="url" inputmode="url" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="url" placeholder="yourbusiness.com" value="${esc(S.url)}"><p class="err" role="alert"></p><button class="go">Next</button></form>`),
    trade: () => page(`<h1 class="mid left">What do you do?</h1><div class="ask"><div>${Object.entries(TRADES).filter(([k]) => k !== "other").map(([k, t]) => `<button data-trade="${k}">${t.label}</button>`).join("")}</div></div><form novalidate class="own"><label for="what">Not there? Type it</label><input id="what" autocomplete="off" maxlength="40" placeholder="garage door company" value="${esc(S.word)}"><p class="err" role="alert"></p><button class="line">Next</button></form>`),
    where: () => page(`<p class="dot">1 of 3</p>${chips("makes", "What does the business make in an average month?", MAKES)}${chips("aim", "How big do you want it in 12 months?", AIMS, (x) => x[0] + " times")}<p class="note">Your answers stay with us.</p>`),
    how: () => page(`<p class="dot">2 of 3</p>${chips("spends", "How much a month would you put into growing it?", SPENDS)}${chips("missed", "What happens when you miss a call?", MISSED)}<p class="note">Your answers stay with us.</p>`),
    // If the check is already back, say how many things it really found. If not, don't.
    form: () => { const seen = S.busy.check ? [] : findings({ ...S.F, missed: S.me.missed }).filter((x) => x.l && !(x.id === "ads" && S.busy.speed)), k = seen.length; return page(`<p class="dot">3 of 3</p><h1 class="mid left">${k > 1 ? `We found ${k} things to fix.` : "Where can we reach you?"}</h1><p class="sub left">${k > 1 ? `${tease(seen)} Where can we reach you?`.trim() : "Then you see your check and your playbook."}</p><form novalidate class="four">${field("firstName", "First name", "given-name")}${field("phone", "Mobile number", "tel", "tel")}${field("email", "Email", "email", "email")}
      <label class="c"><input type="checkbox" id="textOk" ${S.me.textOk ? "checked" : ""}><span>Optional: Pierson Digital can text me about this, including automated texts. Message and data rates may apply. Message frequency varies. Reply STOP to opt out, HELP for help. I don't have to agree to book or buy anything.</span></label>
      <div aria-hidden="true" style="position:absolute;left:-9999px"><label>Leave this empty<input id="company_url" tabindex="-1" autocomplete="off"></label></div>
      <p class="err" role="alert"></p><button class="go">Show me</button></form><p class="note">Dylan, who co-owns Pierson Digital, may call or email you about it. <a href="/privacy">Privacy</a></p>`); },
    load: () => page(`<div class="spin" aria-hidden="true"></div><h1 class="mid">Checking ${esc(biz())}</h1><p class="sub" data-say aria-live="polite">Looking at your Google listing.</p>`),
    check: () => {
      const l = findings(S.F), bad = l.filter((x) => x.l), good = l.filter((x) => !x.l), one = bad[0], Q = S.F.search, wait = S.busy.speed;
      const item = (x, i) => `<li class="l${x.l}"><small>${i ? level(x.l) : "Start here"}<span>${x.src}</span></small><b>${esc(x.t)}</b>${x.p ? `<p>${esc(x.p)}</p>` : ""}${x.l && x.how ? `<p class="do"><span>Do this</span>${esc(x.how)}</p>` : ""}</li>`;
      return page(`<p class="dot">${esc(biz())}</p>${S.F.cat && !S.F.wrong ? `<p class="cat">Google lists you as "${esc(S.F.cat)}". <button data-wrong>That's not what we do</button></p>` : ""}${one ? `<h1 class="mid left">${bad.length === 1 ? "One thing" : `${bad.length} things`} to fix.</h1><p class="sub left">Start with the first one.</p>` : `<h1 class="mid left">We didn't find anything broken.</h1><p class="sub left">So the plan is about growing, not fixing.</p>`}
        ${bad.length ? `<ol class="finds">${bad.map(item).join("")}</ol>` : ""}
        ${wait ? `<p class="note">Google is still testing your website. It shows up here when it's done.</p>` : ""}
        ${Q && Q.top.length ? `<div class="rank"><h2>Who people see for "${esc(Q.word)} in ${esc(Q.town)}"</h2>${Q.top.map((r, i) => `<div class="${r.you ? "you" : ""}"><i>${r.at || i + 1}</i><span>${esc(r.you ? "You" : r.name)}</span><b>${r.count || 0}</b></div>`).join("")}<p class="fine">Number of reviews. Google Maps, ${esc(S.F.when || "today")}. The order moves with where people are.</p></div>` : ""}
        ${good.length ? `<h2 class="gd">Already good</h2><ul class="goods">${good.map((x) => `<li>${esc(x.t)}</li>`).join("")}</ul>` : ""}
        <div class="last"><h2>Now the plan.</h2><p>12 months, starting with ${one ? "these" : "what you have"}.</p><button class="go" data-plan>Open my playbook</button>${big(S.me) ? `<button class="line later" data-book>Or book a call first</button>` : ""}</div>
        <p class="note">We can't see your rivals' ads or how fast you answer from here. Those get looked at by hand before a call.</p>`);
    },
    plan: () => { const p = make(from()); return page(`${sheet(p, { base, type: true, open: true, mid: big(S.me) && S.me.job ? `<div class="mid-ask"><p>Want help getting there? Go through it with Dylan, 30 minutes.</p><button class="line" data-book>Pick a time</button></div>` : "", found: findings(S.F).filter((x) => x.l) })}<div class="keepit">${inApp ? `<a class="line" href="mailto:${encodeURIComponent(S.me.email || "")}?subject=${encodeURIComponent("Our 12-month playbook")}&body=${encodeURIComponent(whole(p))}">Email it to myself</a>` : `<button class="line" data-pdf>Save it as a PDF</button>`}<button class="line" data-whole>Copy all of it</button></div>${cta()}`, false, "wide"); },
    sample: () => page(`${sheet(example(), { base, example: true, open: true })}<div class="last"><h2>Now yours.</h2><p>It takes about a minute.</p><button class="go" data-mine>${D.go}</button></div>`, false, "wide"),
    book: () => page(`<img class="face" src="${base}img/dylan.jpg" alt="Dylan" width="96" height="96"><h1 class="mid">Book your call.</h1><p class="sub">30 minutes on Zoom with Dylan, who co-owns the agency.</p><div class="cal">${pre ? sample() : `<iframe title="Pick a time with Dylan" src="${CALENDAR}?${passed()}"></iframe><button class="save" data-booked>I picked my time</button>`}</div>`),
    thanks: () => page(`<h1 class="mid">You're booked.</h1><p class="sub">The Zoom link is in your email.</p><ul class="next"><li>Put it on your calendar now.</li><li>Does somebody decide with you? Bring them.</li><li>Have last month's sales and jobs in front of you.</li><li>If your day blows up, tell us and we'll move it.</li></ul><button class="line" data-plan>Open my playbook</button>`),
  };
  const passed = () => new URLSearchParams(Object.fromEntries(Object.entries({ funnel: NAME, ad_name: ad.ad || "unknown", ad_set: ad.adset, campaign: ad.campaign, ad_id: ad.ad_id, website: S.pick ? "" : S.url, first_name: S.me.firstName, email: S.me.email, phone: S.me.phone, utm_source: ad.source, utm_medium: ad.medium, utm_campaign: ad.campaign, utm_content: ad.ad, utm_term: ad.adset }).filter(([, x]) => x)));
  const sample = () => { const d = new Date(), out = []; while (out.length < 4) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 && !(d.getMonth() === 0 && d.getDate() === 1)) out.push(new Date(d)); } return `<p class="lab">Sample calendar</p>${out.map((x) => `<button data-t>${x.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}<span>1:00 PM</span></button>`).join("")}`; };

  const post = (path, body, ms) => { const stop = new AbortController(), t = setTimeout(() => stop.abort(), ms); return fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: stop.signal }).then((r) => r.json()).catch(() => ({ ok: false })).finally(() => clearTimeout(t)); };
  // The check starts the moment they pick their business, and runs while they tap and type.
  function begin(fixed) {
    const mine = ++S.run; S.F = {}; S.busy = { check: true, speed: false };
    if (pre) { const e = S.pick.sample; S.F = { ...JSON.parse(JSON.stringify(e.facts)), when: "December 28" }; S.trade = e.trade; S.busy = {}; S.job = new Promise((r) => setTimeout(r, 300)); return; }
    const speed = (url) => { if (!url) return; S.url = S.url || url; S.busy.speed = true; post("/api/speed", { url }, 90000).then((r) => { if (S.run !== mine) return; S.busy.speed = false; if (r.ok) S.F.speed = r; if (S.view === "check") { const y = scrollY; draw(); scrollTo(0, y); } else if (S.view === "load") tick(); }); };
    if (S.url) speed(S.url);
    S.job = post("/api/check", { id: S.pick && S.pick.id, token, url: S.url, town: S.town, trade: S.trade, word: S.word, fix: !!fixed }, 25000).then((r) => {
      if (S.run !== mine) return; S.busy.check = false;
      if (r.ok) { for (const k of ["listing", "search", "late", "cat", "site"]) if (r[k]) S.F[k] = r[k]; S.F.when = r.when; if (S.pick) { S.pick.trade = r.trade || tradeOf(r.type); if (fixed && r.cat) S.F.wrong = { was: r.cat, is: S.word || TRADES[S.trade].word }; S.fix = ""; S.pick.town = r.town || S.pick.town; S.pick.word = r.word; if (S.pick.trade !== "other") S.trade = S.pick.trade; } if (!S.url && r.url) speed(r.url); }
      tick();
    });
  }
  // Show the check once everything's back. A slow website test doesn't hold it up for more than 25 seconds.
  const tick = () => { if (S.view === "load" && !S.busy.check && (!S.busy.speed || Date.now() - S.since > 25000)) { track("FreeToolUsed", true); go("check"); } };
  function run() {
    keep(); S.F.missed = S.me.missed; S.since = Date.now(); go("load");
    const step = pre ? 1300 : 5000;
    ["Comparing your reviews with theirs.", "Opening your website like a phone would.", "Writing your 12 months."].forEach((t, i) => setTimeout(() => { const el = root.querySelector("[data-say]"); if (el) el.textContent = t; }, step * (i + 1)));
    if (pre) return void setTimeout(() => { if (S.view === "load") go("check"); }, 5200);
    S.job.then(() => { S.F.missed = S.me.missed; tick(); }); setTimeout(tick, 25500);
  }
  // The lead is saved before the check shows, so nobody is lost. Nothing Google sent back is kept: only its ID for the business, which Google allows.
  async function save() {
    if (test) return null;
    const answers = { "Wants to be": S.me.aim + " in 12 months", "Missed calls": S.me.missed, Trade: (TRADES[S.trade] || TRADES.other).label, Town: S.pick ? "" : S.town || "", "Google ID": (S.pick && S.pick.id) || "" };
    try { const x = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ funnel: KEY, stage: "started", answers, website: S.pick ? "" : S.url, ad, page: "/go/" + (opts.door === "check" ? "business-check" : "playbook"), business: biz(), firstName: S.me.firstName, phone: S.me.phone, email: S.me.email, textOk: S.me.textOk, makes: S.me.makes, spends: S.me.spends }) }); if (x.status === 422) { const j = await x.json().catch(() => ({})); return j.fields || null; } } catch (e) {}
    return null;
  }
  const booked = () => { if (S.booked) return; S.booked = true; track("Schedule"); go("thanks"); };
  if (!pre) window.addEventListener("message", (e) => { if (e.origin === new URL(CALENDAR).origin && S.view === "book" && /booking-complete/.test(Array.isArray(e.data) ? e.data[0] : "")) booked(); });
  function go(view) { S.view = view; draw(); top(); opts.onView && opts.onView(view); }
  const afterPick = () => { begin(); go("where"); };
  // Kept on their own phone, so they can open the playbook again. Their answers and Google's ID for the business, nothing Google said about it.
  const KEEP = "pd-playbook", keep = () => { if (!pre) try { store.setItem(KEEP, JSON.stringify({ id: S.pick && S.pick.id, typed: S.typed, url: S.pick ? "" : S.url, town: S.town, trade: S.trade, word: S.word, fixed: !!S.F.wrong, me: Object.fromEntries(["makes", "aim", "spends", "missed", "sales", "job"].map((k) => [k, S.me[k]])) })); } catch (e) {} };
  let old = null; try { old = pre ? null : JSON.parse(store.getItem(KEEP)); } catch (e) {} if (!old || !old.me || !old.me.makes) old = null;
  const again = () => { S.pick = old.id ? { id: old.id, name: old.typed } : null; S.typed = old.typed; S.url = old.url || ""; S.town = old.town; S.trade = old.trade; S.word = old.word || ""; Object.assign(S.me, old.me); begin(old.fixed); run(); };

  // Names from Google while they type.
  let wait = null, seq = 0;
  async function suggest(text) {
    if (pre) return opts.samples.filter((x) => !text || x.business.toLowerCase().includes(text.toLowerCase())).concat(text ? opts.samples.filter((x) => !x.business.toLowerCase().includes(text.toLowerCase())) : []).map((x) => ({ id: "sample", name: x.business, where: x.real ? "Our own real check, December 28" : "Example, Champaign, IL", town: x.town, trade: x.trade, word: x.word, sample: x }));
    if (text.length < 3) return [];
    const r = await fetch("/api/find?q=" + encodeURIComponent(text) + "&t=" + token).then((x) => x.json()).catch(() => ({})); return r.ok ? r.places : [];
  }
  function draw() {
    root.innerHTML = V[S.view]();
    const one = (s) => root.querySelector(s), on = (s, f) => root.querySelectorAll(s).forEach((b) => (b.onclick = f)), bad = (m, id) => { one(".err").textContent = m; one("#" + id).focus(); };
    const say = (b, t) => { try { navigator.clipboard.writeText(t).then(() => (b.textContent = "Copied"), () => (b.textContent = "Press and hold the words to copy them")); } catch (x) { b.textContent = "Press and hold the words to copy them"; } };
    if (S.view === "start") {
      const i = one("#biz"), box = one("#picks"), hide = () => { box.hidden = true; i.setAttribute("aria-expanded", "false"); };
      const show = async () => { const mine = ++seq, l = await suggest(i.value.trim()); if (mine !== seq || S.view !== "start") return; if (!l.length) return hide(); box.innerHTML = l.slice(0, 5).map((x, k) => `<button type="button" role="option" aria-selected="false" data-k="${k}"><b>${esc(x.name)}</b><span>${esc(x.where)}</span></button>`).join("") + (pre ? "" : `<button type="button" class="none" data-none>Mine isn't here</button><p class="gm">Google Maps</p>`); box.hidden = false; i.setAttribute("aria-expanded", "true");
        box.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { S.pick = l[+b.dataset.k]; S.typed = S.pick.name; S.url = ""; afterPick(); })); const no = box.querySelector("[data-none]"); if (no) no.onclick = () => { S.typed = i.value.trim(); S.pick = null; go("manual"); }; };
      i.oninput = () => { clearTimeout(wait); S.typed = i.value; wait = setTimeout(show, pre ? 0 : 250); }; if (pre) i.onfocus = show;
      one("form").onsubmit = async (e) => { e.preventDefault(); const t = i.value.trim(); if (pre) { S.pick = (await suggest(t))[0]; S.typed = S.pick.name; return afterPick(); } if (t.length < 2) return bad("Type your business name first.", "biz"); S.typed = t; const l = await suggest(t); if (l.length) { await show(); one(".err").textContent = "Tap yours in the list."; } else { S.pick = null; go("manual"); } };
    }
    if (S.view === "manual") one("form").onsubmit = (e) => { e.preventDefault(); S.town = one("#town").value.trim(); const w = one("#url").value.trim(); S.url = address(w); if (!S.town) return bad("Add your town.", "town"); if (w && !S.url) return bad("Type a web address, like yourbusiness.com.", "url"); go("trade"); };
    const did = (t, w) => { S.trade = t; S.word = w; if (S.pick) { S.pick.trade = t; S.pick.word = w; } if (!S.fix) return afterPick(); if (pre) { S.F.wrong = { was: S.fix, is: w || TRADES[t].word }; S.fix = ""; return go("check"); } begin(true); S.since = Date.now(); go("load"); S.job.then(() => { S.F.missed = S.me.missed; tick(); }); setTimeout(tick, 25500); };
    on("[data-trade]", (e) => did(e.currentTarget.dataset.trade, ""));
    if (S.view === "trade") one("form").onsubmit = (e) => { e.preventDefault(); const w = one("#what").value.trim(); if (w.length < 3) return bad("Type what you do, like garage door company.", "what"); did(tradeOf(w), w.toLowerCase()); };
    on("[data-a]", (e) => { const b = e.currentTarget, k = b.dataset.a; S.me[k] = b.dataset.v; root.querySelectorAll(`[data-a="${k}"]`).forEach((x) => x.setAttribute("aria-pressed", x === b)); const v = S.view, next = v === "where" ? S.me.makes && S.me.aim && "how" : S.me.spends && S.me.missed && "form"; if (next) { clearTimeout(S.t); S.t = setTimeout(() => { if (S.view === v) go(next); }, 250); } });
    if (S.view === "form") one("form").onsubmit = async (e) => {
      e.preventDefault(); if (one("#company_url").value) return run(); // a robot filled the hidden box: save nothing
      for (const k of ["firstName", "phone", "email"]) S.me[k] = one("#" + k).value.trim(); S.me.textOk = one("#textOk").checked;
      if (!S.me.firstName) return bad("Add your first name.", "firstName"); if (!/^\D*1?(\D*\d){10}\D*$/.test(S.me.phone)) return bad("Add a 10-digit mobile number.", "phone"); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(S.me.email)) return bad("Add your full email.", "email");
      const b = one(".go"); b.disabled = true; const no = await save(); if (no) { const k = Object.keys(no)[0]; b.disabled = false; if (one("#" + k)) return bad(no[k], k); }
      track("Lead"); if (serious(S.me)) track("QualifiedLead", true); // Meta's own name for it. No amounts are sent.
      run();
    };
    const mine = one(".mine"); if (mine) mine.onsubmit = (e) => { e.preventDefault(); const s = dollars(one("#sales").value), j = dollars(one("#job").value); if (!s) return bad("Type a number, like 30,000.", "sales"); if (!j) return bad("Type a number, like 1,500.", "job"); if (j > s) return bad("That's more than you make a month. Check both numbers.", "job"); S.me.sales = s; S.me.job = j; keep(); const y = scrollY; draw(); scrollTo(0, y); };
    on("[data-copy]", (e) => say(e.currentTarget, e.currentTarget.dataset.copy)); on("[data-whole]", (e) => say(e.currentTarget, whole(make(from()))));
    on("[data-pdf]", (e) => { if (pre) return void (e.currentTarget.textContent = "On the live page, this saves a PDF"); const d = [...root.querySelectorAll("details")].filter((x) => !x.open); d.forEach((x) => (x.open = true)); const t = document.title; document.title = biz() + ", 12-month playbook"; setTimeout(() => { window.print(); document.title = t; d.forEach((x) => (x.open = false)); }, 60); });
    on("[data-wrong]", () => { S.fix = S.F.cat; go("trade"); });
    on("[data-book]", () => go("book")); on("[data-plan]", () => go("plan")); on("[data-sample]", () => go("sample")); on("[data-mine]", () => go("start")); on("[data-again]", again); on("[data-booked]", booked); on("[data-t]", () => go("thanks"));
    if (pre) root.querySelectorAll("footer a, .note a").forEach((a) => a.removeAttribute("href"));
  }
  if (!pre && q.get("booked") === "1") { S.view = "thanks"; track("Schedule"); }
  draw(); return { go, state: S, stop: () => { S.run++; S.view = "off"; } };
}
// The example: a made-up painter. Same code, same words as a real one.
export const example = () => make({ business: "Example Painting Co.", town: "Champaign", trade: "painting", sales: 30000, job: 3000, aim: "5x", spends: "$2K to $5K", missed: "Voicemail", start: 0, year: 2027, reviews: { you: 14, top: 140 },
  fixes: ["Shrink the photos on your website. It scores 41 out of 100.", "Put your phone number at the top of your website as a button.", "Put \"painter in Champaign\" in your website's title."] });
