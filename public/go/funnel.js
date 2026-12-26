// Runs one funnel: page, questions, details, booking, thank you.
// mount(root, key, { preview, base, clips, onView }) . In preview nothing is sent and the calendar is a sample.
import { FUNNELS, OFFER, CHECK, LINE } from "./funnels.js";

const CALENDAR = "https://api.leadconnectorhq.com/widget/booking/WD29jXNzNI40oG2KgKFG"; // Pierson Digital's 30-minute calendar in GoHighLevel
const PIXEL = "1478279757334117";
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const MARK = (s, w = 9) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="${w}" aria-hidden="true"><circle cx="36" cy="50" r="15"/><path d="M21 50V92"/><circle cx="68" cy="50" r="15"/><path d="M83 50V8"/></svg>`;
const TICK = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#0b2a1f"/><path d="M7 12.500l3.400 3.300L17 9" stroke="#fff" stroke-width="2.200"/></svg>`;
const ticks = (a) => `<ul class="ticks">${a.map((t) => `<li>${TICK}<span>${t}</span></li>`).join("")}</ul>`;
const HEAD = `<header><div class="wrap"><span class="logo">${MARK(34)}Pierson Digital</span></div></header>`;
const FOOT = `<footer><div class="wrap">© 2026 Pierson Digital. Champaign, Dallas and Nashville. <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a><br>This site isn't part of Facebook or Instagram, and Meta doesn't endorse it.</div></footer>`;

const ART = {
  site: () => `<div class="site"><div class="top"><i></i><i></i><i></i><span>yourbusiness.com</span><b>Sample</b></div><div class="in"><div class="nm">Your name, right at the top.</div><div class="ln">What you do and where, in one line.</div><span class="cta">Call now</span><div class="ph"><div>Your best job,<br>your photo</div><div>Your real<br>reviews</div></div></div></div>`,
  sign: (b) => `<img src="${b}img/sign-1.jpg" alt="A person holding a paper sign: Thinking about firing your marketing agency? Get a second opinion first. Pierson Digital will audit your marketing for free and show you what we'd change.">`,
  strike: () => `<div class="strike" role="img" aria-label="Ad agency, web guy, SEO agency and content guy, all crossed out"><span>Ad agency</span><span>Web guy</span><span>SEO agency</span><span>Content guy</span></div>`,
  phone: () => `<div class="lockd"><div class="t">2:04</div><div class="n"><b>Missed call<i>2:03 PM</i></b>New customer</div><div class="n"><b>Text sent back<i>2:03 PM</i></b>Sorry we missed you. How can we help?</div><div class="n"><b>New message<i>2:04 PM</i></b>Need a quote for Saturday if you can</div></div><span class="lab">Example</span>`,
};

function pixel(test) {
  if (test || window.fbq) return;
  !(function (f, b, e, v, n, t, s) { n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; f._fbq = f._fbq || n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", PIXEL); window.fbq("track", "PageView");
}

export function mount(root, key, opts = {}) {
  const f = FUNNELS[key], pre = !!opts.preview, base = opts.base ?? "/go/", clips = opts.clips ?? "/audit/media/";
  const url = new URLSearchParams(location.search), test = pre || url.has("test"); // ?test walks the page without saving a lead or counting a visit
  const S = { view: "page", qi: 0, ans: {}, me: {}, check: [] };
  const fit = () => S.ans.revenue !== LINE;
  const track = (ev) => { if (!test && window.fbq) window.fbq("track", ev, { content_name: f.name, content_category: key }, { eventID: key + "-" + ev + "-" + Date.now() }); };
  if (!test) pixel(false);
  root.classList.add("fn");

  async function save(stage) {
    if (test) return true;
    const ad = ["utm_source", "utm_medium", "utm_campaign", "utm_content"].map((k) => url.get(k) && k + "=" + url.get(k)).filter(Boolean).join(" ");
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ funnel: key, stage, fit: fit(), answers: S.ans, ad, page: "/go/" + key, ...S.me }) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 422) return Object.values(j.fields || {})[0] || "Please check your details.";
      return r.ok && j.ok ? true : "That didn't go through. Please try again, or email hello@piersondigitalmarketing.com.";
    } catch (e) { return "That didn't go through. Please check your connection and try again."; }
  }

  function go(view) { S.view = view; draw(); opts.onView && opts.onView(view); (opts.scroller || window).scrollTo(0, 0); }
  const start = () => { S.qi = 0; go(f.order === "details" ? "details" : "ask"); };
  const afterAsk = async () => { if (f.order === "details") { save("finished"); go(fit() ? "book" : "small"); } else go("details"); };

  const V = {
    page: () => `${HEAD}<div class="hero"><div class="wrap"><div><p class="tag">${f.tag}</p><h1>${f.h1}</h1><p class="sub">${f.sub}</p><button class="btn" data-start>${f.cta}</button><p class="note">Free. For businesses doing $15,000 or more a month.</p></div><div class="art">${ART[f.hero](base)}</div></div></div>
      <section class="grey"><div class="wrap"><h2>How it works</h2><ol class="three">${f.steps.map(([a, b], i) => `<li><b>${i + 1}</b><h3>${a}</h3><p class="mute">${b}</p></li>`).join("")}</ol></div></section>
      <section><div class="wrap two"><div><h2>${f.keepT}</h2>${ticks(f.keep)}</div><div><h3>What isn't free</h3><p class="mute" style="margin-top:8px">${f.not}</p><div class="face"><img src="${base}img/dylan.jpg" alt="Dylan Pierson"><div><h3>You'll talk to Dylan</h3><p class="mute">Dylan Pierson co-owns Pierson Digital and does these calls.</p></div></div></div></div></section>
      <section class="dark"><div class="wrap two"><div><h2>${OFFER.title}</h2><p class="mute" style="margin-top:16px;font-size:19px">${OFFER.lead}</p></div><div>${ticks(OFFER.pieces)}<p class="mute" style="margin-top:24px">${OFFER.refund}</p></div></div></section>
      <section><div class="wrap thin"><h2 style="margin-bottom:22px">Questions people ask</h2>${[...f.faq, ["What does the full plan cost?", OFFER.cost], ["Do you promise a number of leads?", OFFER.leads]].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}<button class="btn" data-start style="margin-top:34px">${f.cta}</button></div></section>${FOOT}<div class="stick"><button class="btn" data-start>${f.cta}</button></div>`,
    ask: () => { const q = f.qs[S.qi]; return step(`<p class="count">Question ${S.qi + 1} of ${f.qs.length}</p>${q.clip && f.clips ? `<div class="clip"><video src="${clips}${q.clip}.mp4" playsinline preload="auto"></video></div>` : ""}<h2>${q.q}</h2><div class="opts">${q.a.map((a, i) => `<button data-a="${i}" class="${S.ans[q.key] === a ? "on" : ""}">${a}</button>`).join("")}</div><button class="back" data-back>Back</button>`, pct()); },
    details: () => step(`<h2>${f.formT}</h2><form novalidate>${field("firstName", "First name", "given-name")}${field("business", "Business name", "organization")}${field("website", "Website or Facebook page", "url")}${field("phone", "Mobile number", "tel", "tel")}${field("email", "Email", "email", "email")}
      ${f.must ? `<label class="c"><input type="checkbox" id="must" ${S.me.must ? "checked" : ""}><span>${f.must}</span></label>` : ""}
      <label class="c"><input type="checkbox" id="textOk" ${S.me.textOk ? "checked" : ""}><span>Optional: Pierson Digital can text me about this, including automated texts. Message and data rates may apply. Message frequency varies. Reply STOP to opt out, HELP for help. I don't have to agree to get this or to buy anything.</span></label>
      <div aria-hidden="true" style="position:absolute;left:-9999px"><label>Leave this empty<input id="company_url" tabindex="-1" autocomplete="off"></label></div>
      <p class="err" role="alert"></p><button class="btn">${f.order === "details" ? "Next" : "See the times"}</button><p class="note">We'll use this to set up your meeting and answer you. <a href="/privacy" style="color:inherit">Privacy</a></p></form><button class="back" data-back>Back</button>`, pct()),
    small: () => { const yes = S.check.filter((x) => x === 1).length, done = S.check.filter((x) => x !== undefined).length; return step(`<h2>Start with this. It's free and takes two minutes.</h2><p class="mute" style="margin:-10px 0 24px">Our calls are built for businesses doing $15,000 or more a month. Until then, these seven fixes will do more for you than a meeting.</p><div class="score">${yes} of 7</div><p class="mute">${done < 7 ? "Do these on your phone. Tap yes or no." : "Fix any no on 2 and 6 first. Those are people trying to reach you."}</p><ul class="todo">${CHECK.map((c, i) => `<li><h3>${i + 1}. ${c}</h3><div class="chk"><button data-c="${i}" data-v="1" class="${S.check[i] === 1 ? "on" : ""}">Yes</button><button data-c="${i}" data-v="0" class="${S.check[i] === 0 ? "on" : ""}">No</button></div></li>`).join("")}</ul>`, 100); },
    book: () => { const two = /partner|bring|someone/i.test(S.ans.owner || ""); return step(`<h2>${f.bookT}</h2><p class="mute" style="margin:-10px 0 20px">${f.bookS}${two ? " Bring the other person who decides, so you both see it." : ""}</p><div class="cal">${pre ? mock() : `<iframe title="Pick a time with Dylan" src="${CALENDAR}?${new URLSearchParams({ first_name: S.me.firstName || "", email: S.me.email || "", phone: S.me.phone || "" })}"></iframe>`}</div>${pre ? "" : `<button class="back" data-booked>I picked my time. What's next?</button>`}`, 100); },
    thanks: () => step(`<h2>${f.thanksT}</h2><p class="mute" style="margin:-10px 0 0">${S.me.firstName ? esc(S.me.firstName) + ", your" : "Your"} time and the Zoom link are in your confirmation. Three things make it better:</p><ul class="todo">${f.thanks.map(([a, b]) => `<li><h3>${a}</h3><p class="mute">${b}</p></li>`).join("")}</ul><p class="note" style="font-size:15px;margin-top:24px">Something came up? Move it from the link in your confirmation. No hard feelings.</p>`, 100),
  };
  const pct = () => { const n = f.qs.length + 1, d = f.order === "details" ? (S.view === "details" ? 0 : S.qi + 1) : S.view === "details" ? f.qs.length : S.qi; return Math.round(((d + 0.35) / n) * 100); };
  const step = (html, p) => `${HEAD}<div class="step"><div class="wrap thin"><div class="bar"><i style="width:${p}%"></i></div>${html}</div></div>`;
  const field = (id, label, ac, type = "text") => `<label class="f">${label}<input id="${id}" name="${id}" type="${type}" autocomplete="${ac}" maxlength="160" value="${esc(S.me[id])}"></label>`;
  const mock = () => { const out = [], d = new Date(); while (out.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay() !== 6) out.push(new Date(d)); } return `<div class="mock"><h3>Sample calendar</h3><p class="mute" style="font-size:15px">The real one shows Dylan's open times.</p><div class="days">${out.map((x, i) => `<button data-d="${i}" class="${i === 2 ? "on" : ""}">${x.toLocaleDateString("en-US", { weekday: "short" })}<br>${x.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</button>`).join("")}</div><div class="slots">${["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "4:30 PM"].map((t) => `<button data-t>${t}</button>`).join("")}</div></div>`; };

  function draw() {
    root.innerHTML = V[S.view]();
    const all = (s) => root.querySelectorAll(s), one = (s) => root.querySelector(s);
    all("[data-start]").forEach((b) => (b.onclick = start));
    if (S.view === "page") { const st = one(".stick"), b = one(".hero .btn"); new IntersectionObserver(([e]) => st.classList.toggle("on", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(b); }
    all("[data-a]").forEach((b) => (b.onclick = () => { const q = f.qs[S.qi]; S.ans[q.key] = q.a[+b.dataset.a]; b.classList.add("on"); setTimeout(() => { if (S.qi < f.qs.length - 1) { S.qi++; go("ask"); } else afterAsk(); }, 160); }));
    const back = one("[data-back]"); if (back) back.onclick = () => { if (S.view === "ask") { if (S.qi) { S.qi--; go("ask"); } else go(f.order === "details" ? "details" : "page"); } else { keep(); if (f.order === "details") go("page"); else { S.qi = f.qs.length - 1; go("ask"); } } };
    const v = one(".clip video"); if (v) { const box = v.parentNode, tap = document.createElement("button"); tap.type = "button"; tap.innerHTML = `<svg width="54" height="54" viewBox="0 0 54 54" fill="#fff"><path d="M16 9l29 18-29 18z"/></svg>Play with sound`; const show = () => box.append(tap); tap.onclick = () => { tap.remove(); v.currentTime = 0; v.muted = false; v.play().catch(show); }; v.play().catch(show); v.onended = () => { tap.lastChild.textContent = "Play again"; show(); }; }
    const keep = () => { for (const k of ["firstName", "business", "website", "phone", "email"]) { const el = one("#" + k); if (el) S.me[k] = el.value.trim(); } const m = one("#must"), t = one("#textOk"); if (m) S.me.must = m.checked; if (t) S.me.textOk = t.checked; };
    const form = one("form"); if (form) form.onsubmit = async (e) => {
      e.preventDefault(); keep(); const err = one(".err"), btn = one("form .btn"), bad = (m, id) => { err.textContent = m; if (id) one("#" + id).focus(); };
      if (!pre) {
        if (one("#company_url").value) return go("thanks");
        if (!S.me.firstName) return bad("Please add your first name.", "firstName");
        if (!S.me.business) return bad("Please add your business name.", "business");
        if (!S.me.website) return bad("Add your website or Facebook page. If you have neither, type none.", "website");
        if (!/^\D*1?(\D*\d){10}\D*$/.test(S.me.phone)) return bad("Please enter a 10-digit mobile number.", "phone");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(S.me.email)) return bad("Please enter a full email address.", "email");
        if (f.must && !S.me.must) return bad("Tick the first box so we're allowed to do this for you.", "must");
      }
      err.textContent = ""; btn.disabled = true; const r = await save(f.order === "details" ? "started" : "finished"); btn.disabled = false;
      if (r !== true) return bad(r);
      track("Lead"); if (f.order === "details") { S.qi = 0; go("ask"); } else go(fit() ? "book" : "small");
    };
    all("[data-c]").forEach((b) => (b.onclick = () => { S.check[+b.dataset.c] = +b.dataset.v; const y = (opts.scroller || window), top = y.scrollY ?? y.scrollTop; draw(); y.scrollTo(0, top); }));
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
