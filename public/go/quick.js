// The four funnels. Every one runs the same way:
// type one thing, tap two answers, leave four details, get the free result, then the option to book.
// The two answers go to GoHighLevel only. They never go to Meta, into a web address or to the calendar.
// mount(root, key, { preview, base, saved, onView }). In preview nothing is sent, and the speed test shows a saved real result.
import { whichAd } from "./ad.js";

const CALENDAR = "https://api.leadconnectorhq.com/widget/booking/WD29jXNzNI40oG2KgKFG"; // Pierson Digital's 30-minute calendar in GoHighLevel
const PIXEL = "1478279757334117";
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const MARK = `<svg width="32" height="32" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="9" aria-hidden="true"><circle cx="36" cy="50" r="15"/><path d="M21 50V92"/><circle cx="68" cy="50" r="15"/><path d="M83 50V8"/></svg>`;
export const NAMES = { "speed-test": "The Speed Test", "whos-taking": "Who's Taking Your Customers?", "phone-test": "The Missed Call", "second-opinion": "The Second Opinion" };

// Google's own bands: 0 to 49 poor, 50 to 89 needs improvement, 90 to 100 good.
const band = (n) => (n >= 90 ? { c: "good", w: "Fast." } : n >= 50 ? { c: "mid", w: "It could be faster." } : { c: "bad", w: "It's slow." });
const wait = (sec) => (sec ? `On a phone, the main part takes ${sec} seconds to show up.` : "");

// "mybiz.com" -> "https://mybiz.com/". Empty when it isn't a web address.
export function address(raw) {
  let s = String(raw || "").trim().replace(/\s+/g, ""); if (!s) return "";
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try { const u = new URL(s); return /^https?:$/.test(u.protocol) && /^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(u.hostname) ? u.origin + u.pathname : ""; } catch (e) { return ""; }
}
// The two questions. FIT is a business we can really help: $15,000 or more a month, and $1,000 or more to put into growing.
export const MAKES = ["Under $15K", "$15K to $30K", "$30K to $50K", "Over $50K"];
export const SPENDS = ["Under $1K", "$1K to $2K", "$2K to $5K", "Over $5K"];
export const big = (me) => MAKES.indexOf(me.makes) > 0;
export const serious = (me) => big(me) && SPENDS.indexOf(me.spends) > 0;
const num = (x) => { const m = String(x ?? "").replace(/[$,\s]/g, ""); return /^\d{1,6}$/.test(m) ? +m : null; };

const n = (x) => x.toLocaleString("en-US");

// Each funnel: what they type, what they get, what they keep, and the one reason to book. Every number is one they typed.
const TOOLS = {
  "whos-taking": {
    h1: "Who's taking your customers?", sub: `<a href="https://www.google.com/maps" target="_blank" rel="noopener">Search Google Maps</a> for what you do. Type in two numbers.`, go: "Show me the gap",
    boxes: [["them", "Top company's reviews", "140"], ["you", "Your reviews", "14"]], numbers: ["them", "you"],
    out: (v) => { const t = num(v.them), y = num(v.you), up = t > y, x = y ? t / y : 0;
      return { big: up ? (y && x >= 1.95 ? `They have ${Math.round(x)} times your reviews.` : `You're ${n(t - y)} behind.`) : t === y ? "You're tied." : `You're ${n(y - t)} ahead.`, bars: [["Them", t, "t"], ["You", y, "y"]],
        keep: up ? "Send this to your last five customers." : "Send this after every job.", text: "Hey, thanks for having us out. Would you leave us a quick Google review? It helps people find us: [your review link]",
        why: up ? ["Want to catch them?", "We'll set it up so every customer gets asked."] : ["Want to stay ahead?", "We'll set it up so every customer gets asked."], facts: { reviews: `them ${t}, us ${y}` } }; },
  },
  "phone-test": {
    h1: "Missed a call? Send this.", sub: "Type your business name. Get the text that keeps them.", go: "Write my text",
    boxes: [["biz", "Your business name", "Bright Painting"]], numbers: [],
    out: (v) => ({ big: "Send this the second you miss one.", keep: "Your text", text: `Hey, it's ${v.biz}. Sorry I missed you, I'm on a job. What do you need, and where?`,
      why: ["Too busy to send it?", "We'll set it up so every missed call gets this text by itself."], facts: { business: v.biz } }),
  },
  "second-opinion": {
    h1: "What does each call cost you?", sub: "Two numbers. Don't know the second one? Leave it empty.", go: "Work it out",
    boxes: [["pay", "You pay a month", "$1,200"], ["calls", "Calls it got you", "12"]], numbers: ["pay", "calls"], blank: ["calls"],
    out: (v) => { const p = num(v.pay), c = num(v.calls);
      return { big: c ? `$${n(Math.round(p / c))} a call.` : c === 0 ? `$${n(p)} for no calls.` : `$${n(p)} a month, and nobody's shown you the calls.`, keep: "Send your agency this today.", text: "Hi, how many calls and messages came in last month, and where did each one come from? Can you send me that before the next bill? Thanks.",
        why: ["Want a second opinion?", "We'll go through what you pay for, line by line, and show you what we'd change."], facts: { pays: `$${n(p)} a month`, calls: c === null ? "never told" : String(c) } }; },
  },
};
// The speed test's reason to book comes from the score.
const speedWhy = (score) => score >= 90 ? ["Speed's not the problem.", "Book a call and we'll find what is, then fix it for you."] : ["Want us to do it for you?", "Book a call. We'll show you what we'd fix first and what it costs."];
// What a smaller business sees in place of the call. They still get the whole free thing.
const SMALL = ["This one's yours to keep.", "Start with the first thing on it. We work best with businesses past $15,000 a month, so come back when you're there."];

export function mount(root, key, opts = {}) {
  const pre = !!opts.preview, q = new URLSearchParams(location.search), test = pre || q.has("test"), top = () => window.scrollTo(0, 0);
  let store = null; try { store = window.localStorage; } catch (e) {}
  const ad = pre ? {} : whichAd(location.search, store || { getItem: () => null, setItem() {} });
  const T = TOOLS[key], S = { view: "start", url: "", v: {}, r: null, run: 0, me: pre ? { firstName: "Sam", business: "Sample Painting", phone: "217 555 0100", email: "sam@example.com" } : {} };
  root.classList.add("qk");
  if (!test && !window.fbq) {
    !(function (f, b, e, v, n, t, s) { n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; f._fbq = f._fbq || n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("set", "autoConfig", false, PIXEL); // so Meta doesn't collect the words on the buttons people tap, like the two answers
    window.fbq("init", PIXEL); window.fbq("track", "PageView");
  }
  const track = (ev, custom) => { if (!test && window.fbq) window.fbq(custom ? "trackCustom" : "track", ev, { content_name: NAMES[key], content_category: key }); };

  const page = (html, foot) => `<header><span>${MARK}Pierson Digital</span></header><main>${html}</main>${foot ? `<footer>© 2026 Pierson Digital. <a href="/privacy">Privacy</a> <a href="/terms">Terms</a><br>Not part of Facebook or Google, and not endorsed by them.</footer>` : ""}`;
  const last = (why) => { const [h, p] = big(S.me) ? why : SMALL; return big(S.me) ? cta(h, p) : `<div class="last"><h2>${h}</h2><p>${p}</p></div>`; };
  const cta = (h, p) => `<div class="last"><h2>${h}</h2><p>${p}</p><button class="go" data-book>Book a call</button></div>`;
  const box = (id, label, hint, more = "") => `<label for="${id}">${label}</label><input id="${id}" placeholder="${hint}" autocomplete="off" maxlength="80" ${more} value="${esc(S.v[id])}">`;
  const chips = (k, q, list) => `<div class="ask" role="group" aria-label="${q}"><h2>${q}</h2><div>${list.map((x) => `<button data-a="${k}" aria-pressed="${S.me[k] === x}">${x}</button>`).join("")}</div></div>`;
  const field = (id, label, ac, type = "text") => `<label for="${id}">${label}</label><input id="${id}" type="${type}" autocomplete="${ac}" maxlength="160" value="${esc(S.me[id])}">`;

  const V = {
    start: () => key === "speed-test"
      ? page(`<h1>How fast is your website?</h1><p class="sub">Type it in. Get your score and the top three fixes.</p><form novalidate><label for="url">Your website</label><input id="url" inputmode="url" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="url" placeholder="yourbusiness.com" value="${esc(S.url)}"><p class="err" role="alert"></p><button class="go">Test my website</button></form><p class="note">Free. A few quick details, then your score.<br>Google's PageSpeed Insights runs the test.</p>`, true)
      : page(`<h1>${T.h1}</h1><p class="sub">${T.sub}</p><form novalidate>${T.boxes.length > 1 ? `<div class="two">${T.boxes.map(([k, l, h]) => `<div>${box(k, l, h, 'inputmode="numeric"')}</div>`).join("")}</div>` : box(...T.boxes[0])}<p class="err" role="alert"></p><button class="go">${T.go}</button></form><p class="note">Free. A few quick details, then your result.</p>`, true),
    ask: () => page(`<h1 class="mid left">Two quick taps.</h1>${chips("makes", "What does the business make a month?", MAKES)}${chips("spends", "How much a month would you put into growing it?", SPENDS)}<p class="note">Your answers stay with us.</p>`),
    load: () => page(`<div class="spin" aria-hidden="true"></div><h1 class="mid">Testing ${esc(S.host)}</h1><p class="sub" data-say aria-live="polite">Google is opening it like a phone would.</p>`),
    fail: () => page(`<h1 class="mid">${esc(S.why[0])}</h1><p class="sub">${esc(S.why[1])}</p><button class="go" data-again>Try again</button>`),
    result: () => {
      if (key === "speed-test") {
        const r = S.r, b = band(r.score), C = 2 * Math.PI * 52;
        return page(`<div class="dial ${b.c}" role="img" aria-label="${r.score} out of 100"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="#e9e9e9" stroke-width="11"/><circle class="v" cx="60" cy="60" r="52" fill="none" stroke-width="11" stroke-dasharray="${(C * r.score) / 100} ${C}" transform="rotate(-90 60 60)"/></svg><b>${r.score}</b></div><h1 class="mid">${b.w}</h1><p class="sub">${esc(wait(r.load))}</p>
        ${r.fixes.length ? `<div class="keep"><h2>${r.fixes.length === 1 ? "Fix this one" : "Fix these " + ["", "", "two", "three"][r.fixes.length]}</h2><ol>${r.fixes.map((x) => `<li><b>${esc(x.t)}</b><span>${esc(x.p)}</span>${x.how ? `<em>${esc(x.how)}</em>` : ""}</li>`).join("")}</ol><button class="save" data-save>Save my list</button></div>` : `<div class="keep"><h2>Google found nothing to fix.</h2></div>`}${last(speedWhy(r.score))}<p class="note">Google PageSpeed Insights, phone test, ${esc(r.when)}. Scores move a little each run.</p>`);
      }
      const o = S.r, m = Math.max(1, ...(o.bars || []).map((b) => b[1]));
      return page(`<h1 class="mid left">${esc(o.big)}</h1>${(o.bars || []).map(([w, x, c]) => `<div class="bar ${c}"><i style="width:${Math.max(2, (x / m) * 100)}%"></i><span>${w}</span><b>${n(x)}</b></div>`).join("")}<div class="keep"><h2>${o.keep}</h2><p class="txt">${esc(o.text)}</p><button class="save" data-save>Copy it</button></div>${last(o.why)}`);
    },
    form: () => page(`<h1 class="mid left">Last step.</h1><p class="sub left">Then you get your ${key === "speed-test" ? "score" : "result"}.</p><form novalidate class="four">${field("firstName", "First name", "given-name")}${field("business", "Business", "organization")}${field("phone", "Mobile number", "tel", "tel")}${field("email", "Email", "email", "email")}
      <label class="c"><input type="checkbox" id="textOk" ${S.me.textOk ? "checked" : ""}><span>Optional: Pierson Digital can text me about this, including automated texts. Message and data rates may apply. Message frequency varies. Reply STOP to opt out, HELP for help. I don't have to agree to book or buy anything.</span></label>
      <div aria-hidden="true" style="position:absolute;left:-9999px"><label>Leave this empty<input id="company_url" tabindex="-1" autocomplete="off"></label></div>
      <p class="err" role="alert"></p><button class="go">${key === "speed-test" ? "Show my score" : "Show my result"}</button></form><p class="note">We may call or email you about it. <a href="/privacy">Privacy</a></p>`),
    book: () => page(`<h1 class="mid">Book your call.</h1><p class="sub">30 minutes on Zoom with Dylan.</p><div class="cal">${pre ? sample() : `<iframe title="Pick a time with Dylan" src="${CALENDAR}?${passed()}"></iframe><button class="save" data-booked>I picked my time</button>`}</div>`),
    thanks: () => page(`<h1 class="mid">You're booked.</h1><p class="sub">The Zoom link is in your email.</p>`),
  };
  // The calendar gets the funnel and the ad, so the booking carries them. The booking form needs hidden fields with these keys to keep them.
  const passed = () => new URLSearchParams(Object.fromEntries(Object.entries({ funnel: NAMES[key], ad_name: ad.ad || "unknown", ad_set: ad.adset, campaign: ad.campaign, ad_id: ad.ad_id, website: S.url, first_name: S.me.firstName, email: S.me.email, phone: S.me.phone, utm_source: ad.source, utm_medium: ad.medium, utm_campaign: ad.campaign, utm_content: ad.ad, utm_term: ad.adset }).filter(([, x]) => x)));
  const sample = () => { const d = new Date(), out = []; while (out.length < 4) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) out.push(new Date(d)); } return `<p class="lab">Sample calendar</p>${out.map((x) => `<button data-t>${x.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}<span>1:00 PM</span></button>`).join("")}`; };
  const listText = () => key === "speed-test" ? `${S.host} scored ${S.r.score} out of 100 on a phone (Google PageSpeed Insights, ${S.r.when}).\n\n${S.r.fixes.map((x, i) => `${i + 1}. ${x.t} ${x.p}${x.how ? " " + x.how : ""}`).join("\n")}` : S.r.text;

  // The lead is saved before the calendar, so somebody who doesn't pick a time isn't lost. A failed save never blocks the booking.
  async function save() {
    if (test) return null;
    const facts = key === "speed-test" ? {} : S.r.facts; // Google's results aren't kept, only the address they typed
    try {
      const x = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ funnel: key, stage: "started", tool: facts, // S.me carries the two answers
        website: S.url, ad, page: "/go/" + key, ...S.me }) });
      if (x.status === 422) { const j = await x.json().catch(() => ({})); return j.fields || null; }
    } catch (e) {}
    return null;
  }

  // The test starts the moment they type the address, and runs while they tap and type. So the wait is short.
  function begin() {
    S.host = S.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
    if (pre) return (S.job = new Promise((r) => setTimeout(() => { const o = opts.saved(); r({ ok: true, ...o }); }, 4500)));
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 90000);
    S.job = fetch("/api/speed", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: S.url }), signal: stop.signal }).then((r) => r.json()).catch(() => ({ ok: false, error: stop.signal.aborted ? "slow" : "busy" })).finally(() => clearTimeout(t));
  }
  async function run() {
    const mine = ++S.run; go("load");
    const say = [[pre ? 2500 : 12000, "Counting what slows it down."], [30000, "Still going. Slow websites take longer."]].map(([ms, t]) => setTimeout(() => { const el = root.querySelector("[data-say]"); if (el && S.run === mine) el.textContent = t; }, ms));
    const out = await S.job;
    say.forEach(clearTimeout); if (S.run !== mine || S.view !== "load") return;
    if (out.ok) { S.r = out; if (pre) S.host = out.host; track("FreeToolUsed", true); return go("result"); }
    S.why = { site: ["Google couldn't open that page.", "Check the spelling, or try your homepage."], slow: ["This one took too long.", "Google gave up waiting. That happens with very slow websites."] }[out.error] || ["The tester is busy.", "Give it a minute and try again."];
    go("fail");
  }
  // After the details: show what they came for.
  const give = () => { if (key === "speed-test") return run(); track("FreeToolUsed", true); go("result"); };

  const booked = () => { if (S.booked) return; S.booked = true; track("Schedule"); go("thanks"); };
  // GoHighLevel's calendar tells the page when a time is picked.
  if (!pre) window.addEventListener("message", (e) => { if (e.origin === new URL(CALENDAR).origin && S.view === "book" && /booking-complete/.test(Array.isArray(e.data) ? e.data[0] : "")) booked(); });
  function go(view) { S.view = view; draw(); top(); opts.onView && opts.onView(view); }
  function draw() {
    root.innerHTML = V[S.view]();
    const one = (s) => root.querySelector(s), on = (s, f) => root.querySelectorAll(s).forEach((b) => (b.onclick = f));
    const send = (e) => {
      if (e) e.preventDefault(); const bad = (m, id) => { one(".err").textContent = m; one("#" + id).focus(); };
      if (key === "speed-test") { const typed = one("#url").value.trim(); S.url = address(typed) || (pre && !typed ? "https://piersondigitalmarketing.com/" : ""); if (!S.url) return bad("Type a web address, like yourbusiness.com.", "url"); begin(); return S.done ? run() : go("ask"); }
      for (const [k, , hint] of T.boxes) S.v[k] = one("#" + k).value.trim() || (pre && !T.boxes.some(([x]) => one("#" + x).value.trim()) ? hint : "");
      for (const [k] of T.boxes) { if (T.blank && T.blank.includes(k) && !S.v[k]) continue; if (!S.v[k]) return bad("Fill this one in first.", k); if (T.numbers.includes(k) && num(S.v[k]) === null) return bad("Type a number, like 140.", k); }
      S.r = T.out(S.v); go("ask");
    };
    const sendMe = async (e) => {
      e.preventDefault(); const bad = (m, id) => { one(".err").textContent = m; one("#" + id).focus(); };
      if (one("#company_url").value) return give(); // a robot filled the hidden box: save nothing
      for (const k of ["firstName", "business", "phone", "email"]) S.me[k] = one("#" + k).value.trim(); S.me.textOk = one("#textOk").checked;
      if (!S.me.firstName) return bad("Add your first name.", "firstName"); if (!S.me.business) return bad("Add your business name.", "business");
      if (!/^\D*1?(\D*\d){10}\D*$/.test(S.me.phone)) return bad("Add a 10-digit mobile number.", "phone"); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(S.me.email)) return bad("Add your full email.", "email");
      const b = one(".go"); b.disabled = true; const no = await save(); if (no) { const k = Object.keys(no)[0]; b.disabled = false; if (one("#" + k)) return bad(no[k], k); }
      S.done = true;
      track("Lead"); if (serious(S.me)) track("QualifiedLead", true); // Meta's own name for it. No amounts are sent.
      give();
    };
    const form = one("form"); if (form) form.onsubmit = S.view === "form" ? sendMe : send;
    on("[data-again]", () => go("start")); on("[data-book]", () => go("book"));
    on("[data-a]", (e) => { const b = e.currentTarget; S.me[b.dataset.a] = b.textContent; root.querySelectorAll(`[data-a="${b.dataset.a}"]`).forEach((x) => x.setAttribute("aria-pressed", x === b)); if (S.me.makes && S.me.spends) { clearTimeout(S.t); S.t = setTimeout(() => { if (S.view === "ask") go("form"); }, 250); } });
    on("[data-booked]", booked); on("[data-t]", () => go("thanks"));
    on("[data-save]", (e) => {
      const b = e.currentTarget, t = listText(), copy = () => { try { navigator.clipboard.writeText(t).then(() => (b.textContent = "Copied"), () => (b.textContent = "Press and hold the text to copy it")); } catch (x) { b.textContent = "Press and hold the text to copy it"; } };
      if (!pre && key === "speed-test" && navigator.share && matchMedia("(pointer:coarse)").matches) navigator.share({ text: t }).catch((x) => { if (x.name !== "AbortError") copy(); }); else copy();
    });
    if (pre) root.querySelectorAll("footer a, .note a").forEach((a) => a.removeAttribute("href"));
  }
  if (!pre) { try { store && store.setItem("pd-funnel", key); } catch (e) {} if (q.get("booked") === "1") { S.view = "thanks"; track("Schedule"); } }
  draw(); return { go, state: S, stop: () => { S.run++; S.view = "off"; } };
}
