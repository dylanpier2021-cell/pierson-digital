// Runs one funnel: page with the free tool on it, what they get, then the free piece made for them, then a call if they want one.
// mount(root, key, { preview, base, clips, onView }) . In preview nothing is sent and the calendar is a sample.
import { FUNNELS, OFFER, CHECK, LINE } from "./funnels.js";
import { TOOLS } from "./tools.js";

const CALENDAR = "https://api.leadconnectorhq.com/widget/booking/WD29jXNzNI40oG2KgKFG"; // Pierson Digital's 30-minute calendar in GoHighLevel
const PIXEL = "1478279757334117";
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const MARK = (s, w = 9) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="${w}" aria-hidden="true"><circle cx="36" cy="50" r="15"/><path d="M21 50V92"/><circle cx="68" cy="50" r="15"/><path d="M83 50V8"/></svg>`;
const TICK = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#0b2a1f"/><path d="M7 12.500l3.400 3.300L17 9" stroke="#fff" stroke-width="2.200"/></svg>`;
const ticks = (a) => `<ul class="ticks">${a.map((t) => `<li>${TICK}<span>${t}</span></li>`).join("")}</ul>`;
const HEAD = `<header><div class="wrap"><span class="logo">${MARK(34)}Pierson Digital</span></div></header>`;
const FOOT = `<footer><div class="wrap">© 2026 Pierson Digital. Champaign, Dallas and Nashville. <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a><br>This site isn't part of Facebook or Instagram, and Meta doesn't endorse it.</div></footer>`;

const PHONE = (p) => `<div class="ph1"><div class="scr"><div class="shot">${p.photo ? `<img src="${p.photo}" alt="Your photo">` : `<i>Your best job photo goes here</i>`}<b>${esc(p.biz)}</b></div><div class="wd"><h3 contenteditable="true" spellcheck="false" data-w="h">${esc(p.h)}</h3><p contenteditable="true" spellcheck="false" data-w="l">${esc(p.l)}</p><span class="cta">Call ${esc(p.tel || "now")}</span><span class="cta two2">Get a quote</span><div class="rows3"><span>Three real jobs, with photos</span><span>Your newest Google reviews</span><span>Towns you cover</span></div></div></div></div>`;
const AD_KEYS = { utm_source: "source", utm_medium: "medium", utm_campaign: "campaign", utm_term: "adset", utm_content: "ad", ad_id: "ad_id", fbclid: "fbclid" };
// Which ad brought them. Read once from the link and kept on their phone for 30 days, so it isn't lost if they come back later.
export function whichAd(search, store, now = Date.now()) {
  const q = new URLSearchParams(search), got = {};
  for (const [k, n] of Object.entries(AD_KEYS)) { const v = (q.get(k) || "").replace(/[<>{}]/g, "").trim().slice(0, 120); if (v) got[n] = v; }
  try {
    const old = JSON.parse(store.getItem("pd-ad") || "null"), fresh = old && now - old.at < 30 * 864e5;
    if (fresh && old.ad) return old.ad; // the first ad keeps the credit
    if (got.ad || got.campaign) store.setItem("pd-ad", JSON.stringify({ at: now, ad: got }));
  } catch (e) {}
  return got;
}
// End of the nth business day from now, as words.
export function dueDay(n, from = new Date()) { const d = new Date(from); let k = 0; while (k < n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) k++; } return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); }

function pixel(test) {
  if (test || window.fbq) return;
  !(function (f, b, e, v, n, t, s) { n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; f._fbq = f._fbq || n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", PIXEL); window.fbq("track", "PageView");
}

export function mount(root, key, opts = {}) {
  const f = FUNNELS[key], T = TOOLS[key], pre = !!opts.preview, base = opts.base ?? "/go/", clips = opts.clips ?? "/audit/media/";
  const url = new URLSearchParams(location.search), test = pre || url.has("test"); // ?test walks the page without saving a lead or counting a visit
  let store = null; try { store = window.localStorage; } catch (e) {}
  const ad = pre ? {} : whichAd(location.search, store || { getItem: () => null, setItem() {} });
  const S = { view: "page", qi: 0, ans: {}, me: {}, check: [], v: {}, used: false };
  const fit = () => S.ans.revenue !== LINE;
  const track = (ev, custom) => { if (!test && window.fbq) window.fbq(custom ? "trackCustom" : "track", ev, { content_name: f.name, content_category: key }, { eventID: key + "-" + ev + "-" + Date.now() }); };
  if (!test) pixel(false);
  root.classList.add("fn");

  async function save(stage) {
    if (test) return true;
    const got = T.result({ ...S.v }), facts = Object.fromEntries(Object.entries(got.facts || {}).filter(([, x]) => x));
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ funnel: key, stage, fit: fit(), answers: S.ans, tool: facts, ad, page: "/go/" + key, ...S.me }) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 422) return Object.values(j.fields || {})[0] || "Please check your details.";
      return r.ok && j.ok ? true : "That didn't go through. Please try again, or email hello@piersondigitalmarketing.com.";
    } catch (e) { return "That didn't go through. Please check your connection and try again."; }
  }

  function go(view) { if (pre && ["try", "got"].includes(view) && !S.touched) S.v = { ...T.sample, ...S.v }; S.view = view; draw(); opts.onView && opts.onView(view); (opts.scroller || window).scrollTo(0, 0); }
  const start = () => { S.qi = 0; go("ask"); };
  const afterAsk = () => go(fit() ? "details" : "small");
  const input = ([k, label, hint, type = "text"]) => type === "file" ? `<label class="f">${label}<input type="file" accept="image/*" data-file="${k}"></label>` : `<label class="f">${label}<input data-v="${k}" ${type === "num" ? 'inputmode="decimal"' : type === "tel" ? 'type="tel"' : ""} placeholder="${hint}" autocomplete="off" maxlength="80" value="${esc(S.v[k])}"></label>`;
  const total = () => T.first.reduce((a, [k]) => a + (+String(S.v[k] || "").replace(/[$,\s]/g, "") || 0), 0);
  const card = () => `<form class="tool" data-tool="1" novalidate><h2>${T.cardT}</h2>${T.firstS ? `<p class="mute">${T.firstS}</p>` : ""}<div class="${T.sum ? "money" : ""}">${T.first.map(input).join("")}</div>${T.sum ? `<p class="sum">Total <b data-sum>$${total().toLocaleString("en-US")}</b> a month</p>` : ""}<p class="err" role="alert"></p><button class="btn">${T.cardB}</button><p class="note">No name, no number, no call.</p></form>`;
  const dark = () => `<section class="dark"><div class="wrap two"><div><h2>${OFFER.title}</h2><p class="mute" style="margin-top:16px;font-size:19px">${OFFER.lead}</p></div><div>${ticks(OFFER.pieces)}<p class="mute" style="margin-top:24px">${OFFER.refund}</p></div></div></section>`;

  const V = {
    page: () => `${HEAD}<div class="hero"><div class="wrap"><div><p class="tag">${f.tag}</p><h1>${f.h1}</h1><p class="sub">${f.sub}</p></div>${card()}</div></div>
      <section class="grey"><div class="wrap"><h2>What happens</h2><ol class="three"><li><b>1</b><h3>You use it right here</h3><p class="mute">It's free for anyone. We don't see what you type unless you ask us for the next one.</p></li><li><b>2</b><h3>We make you the bigger one</h3><p class="mute">Your ${f.made.name}, still free, sent to you. For businesses doing $15,000 or more a month.</p></li><li><b>3</b><h3>You decide what's next</h3><p class="mute">Do it yourself, or ask us to. There's no call unless you want one.</p></li></ol></div></section>
      <section><div class="wrap two"><div><h2>What we make for you</h2>${ticks(f.keep)}</div><div><h3>What isn't free</h3><p class="mute" style="margin-top:8px">${f.not}</p><div class="face"><img src="${base}img/dylan.jpg" alt="Dylan Pierson"><div><h3>Dylan is behind this</h3><p class="mute">Dylan Pierson co-owns Pierson Digital. Reply to anything we send and you'll get Dylan.</p></div></div></div></div></section>
      ${dark()}
      <section><div class="wrap thin"><h2 style="margin-bottom:22px">Questions people ask</h2>${[...f.faq, ["What does the full plan cost?", OFFER.cost], ["Do you promise a number of leads?", OFFER.leads]].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}<button class="btn" data-top style="margin-top:34px">${T.cardT}</button></div></section>${FOOT}`,
    try: () => { const [href, say] = T.link ? T.link(S.v) : []; return step(`<h2>${T.moreT(S.v)}</h2><p class="mute" style="margin:-10px 0 22px">${T.moreS}</p>${href ? `<a class="btn open" href="${esc(href)}" target="_blank" rel="noopener">${say}</a>` : ""}<form class="tool2" data-tool="2" novalidate>
      ${T.pick ? `<p class="lab2">${T.pick[1]}</p><div class="chips2">${T.pick[2].map((x) => `<button type="button" data-pick="${T.pick[0]}" class="${S.v[T.pick[0]] === x ? "on" : ""}">${x}</button>`).join("")}</div>` : ""}${T.more.map(input).join("")}
      ${T.grid ? `<p class="lab2">${T.grid.t}</p><div class="grid9">${T.grid.rows.map(([k, w]) => `<div><span>${w}</span>${T.grid.cols.map(([c, n]) => `<button type="button" data-g="${c + k}" aria-pressed="${!!S.v[c + k]}" class="${S.v[c + k] ? "on" : ""}">${n}</button>`).join("")}</div>`).join("")}</div>` : ""}
      <p class="err" role="alert"></p><button class="btn">${T.moreB}</button></form><button class="back" data-back>Back</button>`, 60); },
    got: () => { const r = T.result(S.v); S.res = r; return step(`<h1 class="big">${esc(r.big)}</h1><p class="sub">${esc(r.sub)}</p>
      ${r.phone ? PHONE(r.phone) : ""}
      ${r.list && r.list.length ? `<ul class="marks">${r.list.map(([k, w]) => `<li class="${k}"><i>${k === "yes" ? "&#10003;" : k === "no" ? "&#10005;" : "&#8211;"}</i>${esc(w)}</li>`).join("")}</ul>` : ""}
      ${r.money ? `<div class="cash"><b>${esc(r.money[0])}</b><p>${esc(r.money[1])}</p></div>` : ""}
      <div class="fix"><h2>${r.fix.t}</h2>${r.fix.p ? `<p class="mute">${esc(r.fix.p)}</p>` : ""}${r.fix.copy.map(([t, x], i) => `<div class="cp"><h3>${t}</h3><p>${esc(x).replace(/\n/g, "<br>")}</p><button type="button" data-cp="${i}">Copy</button></div>`).join("")}${r.how ? `<h3 style="margin-top:22px">${r.how[0]}</h3>${r.how.slice(1).map((x) => `<p class="mute" style="margin-top:8px">${x}</p>`).join("")}` : ""}${(r.links || []).map(([h, w]) => `<a class="lk" href="${esc(h)}" target="_blank" rel="noopener">${w}</a>`).join("")}</div>
      <div class="next"><h2>${f.made.t}</h2><p>${f.made.p}</p><button class="btn" data-start>${f.made.b}</button><p class="note">Free. Sent to you ${f.made.from || "by " + dueDay(f.made.days)}. No call. For businesses doing $15,000 or more a month.</p></div><button class="back" data-back>Change my answers</button>`, 100); },
    ask: () => { const q = f.qs[S.qi]; return step(`<p class="count">Question ${S.qi + 1} of ${f.qs.length}</p>${q.clip && f.clips ? `<div class="clip"><video src="${clips}${q.clip}.mp4" playsinline preload="auto"></video></div>` : ""}<h2>${q.q}</h2><div class="opts">${q.a.map((a, i) => `<button data-a="${i}" class="${S.ans[q.key] === a ? "on" : ""}">${a}</button>`).join("")}</div><button class="back" data-back>Back</button>`, pct()); },
    details: () => step(`<h2>${f.formT}</h2><form novalidate data-lead>${field("firstName", "First name", "given-name")}${field("business", "Business name", "organization")}${field("website", "Website or Facebook page", "url")}${field("email", "Email", "email", "email")}${field("phone", "Mobile number", "tel", "tel")}
      ${f.must ? `<label class="c"><input type="checkbox" id="must" ${S.me.must ? "checked" : ""}><span>${f.must}</span></label>` : ""}
      <label class="c"><input type="checkbox" id="textOk" ${S.me.textOk ? "checked" : ""}><span>Optional: Pierson Digital can text me about this, including automated texts. Message and data rates may apply. Message frequency varies. Reply STOP to opt out, HELP for help. I don't have to agree to get this or to buy anything.</span></label>
      <div aria-hidden="true" style="position:absolute;left:-9999px"><label>Leave this empty<input id="company_url" tabindex="-1" autocomplete="off"></label></div>
      <p class="err" role="alert"></p><button class="btn">Send me my ${f.made.name}</button><p class="note">We email it, and text it too if you tick the box. We also get what you typed into the tool, so we don't have to ask twice. <a href="/privacy" style="color:inherit">Privacy</a></p></form><button class="back" data-back>Back</button>`, pct()),
    sent: () => step(`<h2>${f.made.from ? "Send it over and we'll get to work." : "It's yours by " + dueDay(f.made.days) + "."}</h2><p class="mute" style="margin:-10px 0 0">${S.me.firstName ? esc(S.me.firstName) + ", your" : "Your"} ${f.made.name} will be in your email ${f.made.from || "by the end of that day"}.</p><ul class="todo"><li><h3>${f.wait[0]}</h3><p class="mute">${f.wait[1]}</p></li></ul><div class="next"><h2>${f.nextT}</h2><p>One team does your website, follow-up, Google, content and ads. Month one is a paid trial. If we don't finish all five in 30 days, you get your fee back.</p><button class="btn" data-book>Pick a time to talk</button><p class="note">Only if you want to. Your ${f.made.name} comes either way.</p></div>`, 100),
    small: () => { const yes = S.check.filter((x) => x === 1).length, done = S.check.filter((x) => x !== undefined).length; return step(`<h2>Keep what you just made. Then do this next.</h2><p class="mute" style="margin:-10px 0 24px">The one we make by hand is for businesses doing $15,000 or more a month. Until then, these seven fixes will do more for you. They're free and take two minutes.</p><div class="score">${yes} of 7</div><p class="mute">${done < 7 ? "Do these on your phone. Tap yes or no." : "Fix any no on 2 and 6 first. Those are people trying to reach you."}</p><ul class="todo">${CHECK.map((c, i) => `<li><h3>${i + 1}. ${c}</h3><div class="chk"><button data-c="${i}" data-v2="1" class="${S.check[i] === 1 ? "on" : ""}">Yes</button><button data-c="${i}" data-v2="0" class="${S.check[i] === 0 ? "on" : ""}">No</button></div></li>`).join("")}</ul>`, 100); },
    book: () => { const two = /partner|bring|someone/i.test(S.ans.owner || ""); return step(`<h2>${f.bookT}</h2><p class="mute" style="margin:-10px 0 20px">${f.bookS}${two ? " Bring the other person who decides, so you both see it." : ""}</p><div class="cal">${pre ? mock() : `<iframe title="Pick a time with Dylan" src="${CALENDAR}?${new URLSearchParams({ first_name: S.me.firstName || "", email: S.me.email || "", phone: S.me.phone || "", ...Object.fromEntries(Object.entries({ utm_source: ad.source, utm_medium: ad.medium, utm_campaign: ad.campaign, utm_content: ad.ad, utm_term: ad.adset }).filter(([, x]) => x)) })}"></iframe>`}</div>${pre ? "" : `<button class="back" data-booked>I picked my time. What's next?</button>`}`, 100); },
    thanks: () => step(`<h2>You're booked. Three things before we talk.</h2><p class="mute" style="margin:-10px 0 0">${S.me.firstName ? esc(S.me.firstName) + ", your" : "Your"} time and the Zoom link are in your confirmation.</p><ul class="todo">${f.thanks.map(([a, b]) => `<li><h3>${a}</h3><p class="mute">${b}</p></li>`).join("")}</ul><p class="note" style="font-size:15px;margin-top:24px">Something came up? Move it from the link in your confirmation. No hard feelings.</p>`, 100),
  };
  const pct = () => { const n = f.qs.length + 1, d = S.view === "details" ? f.qs.length : S.qi; return Math.round(((d + 0.35) / n) * 100); };
  const step = (html, p) => `${HEAD}<div class="step"><div class="wrap thin"><div class="bar"><i style="width:${p}%"></i></div>${html}</div></div>`;
  const field = (id, label, ac, type = "text") => `<label class="f">${label}<input id="${id}" name="${id}" type="${type}" autocomplete="${ac}" maxlength="160" value="${esc(S.me[id])}"></label>`;
  const mock = () => { const out = [], d = new Date(); while (out.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay() !== 6) out.push(new Date(d)); } return `<div class="mock"><h3>Sample calendar</h3><p class="mute" style="font-size:15px">The real one shows Dylan's open times.</p><div class="days">${out.map((x, i) => `<button data-d="${i}" class="${i === 2 ? "on" : ""}">${x.toLocaleDateString("en-US", { weekday: "short" })}<br>${x.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</button>`).join("")}</div><div class="slots">${["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "4:30 PM"].map((t) => `<button data-t>${t}</button>`).join("")}</div></div>`; };

  function draw() {
    root.innerHTML = V[S.view]();
    const all = (s) => root.querySelectorAll(s), one = (s) => root.querySelector(s);
    all("[data-start]").forEach((b) => (b.onclick = start));
    all("[data-top]").forEach((b) => (b.onclick = () => (opts.scroller || window).scrollTo({ top: 0, behavior: "smooth" })));
    all("[data-v]").forEach((el) => (el.oninput = () => { S.touched = true; S.v[el.dataset.v] = el.value; const s = one("[data-sum]"); if (s) s.textContent = "$" + total().toLocaleString("en-US"); }));
    all("[data-file]").forEach((el) => (el.onchange = () => { const x = el.files && el.files[0]; if (x) S.v[el.dataset.file] = URL.createObjectURL(x); }));
    all("[data-pick]").forEach((b) => (b.onclick = () => { S.v[b.dataset.pick] = b.textContent; all("[data-pick]").forEach((x) => x.classList.toggle("on", x === b)); }));
    all("[data-g]").forEach((b) => (b.onclick = () => { const k = b.dataset.g, on = (S.v[k] = S.v[k] ? 0 : 1); b.classList.toggle("on", !!on); b.setAttribute("aria-pressed", !!on); }));
    const tool = one("[data-tool]"); if (tool) tool.onsubmit = (e) => {
      e.preventDefault(); const two = tool.dataset.tool === "2", say = (m, k) => { one(".err").textContent = m; const el = one(`[data-v="${k}"]`); if (el) el.focus(); };
      if (!two && pre && !S.touched) S.v = { ...T.sample };
      if (!two && T.sum && !total()) return say("Add at least one amount.", T.first[0][0]);
      const need = two ? T.need : T.sum ? [] : T.first.map(([k]) => k), miss = need.find((k) => !String(S.v[k] ?? "").trim());
      if (miss) return say("Fill this one in first.", miss);
      const bad = [...T.first, ...T.more].find(([k, , , t]) => t === "num" && String(S.v[k] ?? "").trim() && isNaN(String(S.v[k]).replace(/[$,\s]/g, "")));
      if (bad) return say("Use numbers only, like 850.", bad[0]);
      if (two && !S.used) { S.used = true; track("FreeToolUsed", true); }
      go(two ? "got" : "try");
    };
    all("[data-w]").forEach((el) => (el.oninput = () => { const p = S.res.phone, x = p.words.split("\n"); p[el.dataset.w] = el.textContent.trim(); x[0] = "Headline: " + p.h; x[1] = "Line under it: " + p.l; p.words = x.join("\n"); S.res.fix.copy[0][1] = p.words; const o = one(".cp p"); if (o) o.innerText = p.words; }));
    all("[data-cp]").forEach((b) => (b.onclick = () => { const done = () => (b.textContent = "Copied"), no = () => (b.textContent = "Press and hold the text to copy it"); try { navigator.clipboard.writeText(S.res.fix.copy[+b.dataset.cp][1]).then(done, no); } catch (e) { no(); } }));
    all("[data-book]").forEach((b) => (b.onclick = () => go("book")));
    all("[data-a]").forEach((b) => (b.onclick = () => { const q = f.qs[S.qi]; S.ans[q.key] = q.a[+b.dataset.a]; b.classList.add("on"); setTimeout(() => { if (S.qi < f.qs.length - 1) { S.qi++; go("ask"); } else afterAsk(); }, 160); }));
    const back = one("[data-back]"); if (back) back.onclick = () => { if (S.view === "try") go("page"); else if (S.view === "got") go("try"); else if (S.view === "ask") { if (S.qi) { S.qi--; go("ask"); } else go("got"); } else { keep(); S.qi = f.qs.length - 1; go("ask"); } };
    const v = one(".clip video"); if (v) { const box = v.parentNode, tap = document.createElement("button"); tap.type = "button"; tap.innerHTML = `<svg width="54" height="54" viewBox="0 0 54 54" fill="#fff"><path d="M16 9l29 18-29 18z"/></svg>Play with sound`; const show = () => box.append(tap); tap.onclick = () => { tap.remove(); v.currentTime = 0; v.muted = false; v.play().catch(show); }; v.play().catch(show); v.onended = () => { tap.lastChild.textContent = "Play again"; show(); }; }
    const keep = () => { for (const k of ["firstName", "business", "website", "phone", "email"]) { const el = one("#" + k); if (el) S.me[k] = el.value.trim(); } const m = one("#must"), t = one("#textOk"); if (m) S.me.must = m.checked; if (t) S.me.textOk = t.checked; };
    const form = one("form[data-lead]"); if (form) form.onsubmit = async (e) => {
      e.preventDefault(); keep(); const err = one(".err"), btn = one("form[data-lead] .btn"), bad = (m, id) => { err.textContent = m; if (id) one("#" + id).focus(); };
      if (!pre) {
        if (one("#company_url").value) return go("sent");
        if (!S.me.firstName) return bad("Please add your first name.", "firstName");
        if (!S.me.business) return bad("Please add your business name.", "business");
        if (!S.me.website) return bad("Add your website or Facebook page. If you have neither, type none.", "website");
        if (!/^\D*1?(\D*\d){10}\D*$/.test(S.me.phone)) return bad("Please enter a 10-digit mobile number.", "phone");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(S.me.email)) return bad("Please enter a full email address.", "email");
        if (f.must && !S.me.must) return bad("Tick the first box so we're allowed to do this for you.", "must");
      }
      err.textContent = ""; btn.disabled = true; const r = await save("finished"); btn.disabled = false;
      if (r !== true) return bad(r);
      track("Lead"); go("sent");
    };
    all("[data-c]").forEach((b) => (b.onclick = () => { S.check[+b.dataset.c] = +b.dataset.v2; const y = (opts.scroller || window), top = y.scrollY ?? y.scrollTop; draw(); y.scrollTo(0, top); }));
    all("[data-d]").forEach((b) => (b.onclick = () => { all("[data-d]").forEach((x) => x.classList.toggle("on", x === b)); }));
    all("[data-t]").forEach((b) => (b.onclick = () => { b.classList.add("on"); setTimeout(() => go("thanks"), 200); }));
    const bk = one("[data-booked]"); if (bk) bk.onclick = () => { track("Schedule"); go("thanks"); };
    if (pre) all("footer a, .note a").forEach((a) => a.removeAttribute("href"));
  }
  if (!pre) { try { localStorage.setItem("pd-funnel", key); } catch (e) {} }
  if (url.get("booked") === "1" && !pre) { S.view = "thanks"; track("Schedule"); }
  draw();
  return { go, state: S };
}
