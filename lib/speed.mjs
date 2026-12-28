// Turns Google's PageSpeed Insights answer into what the owner sees: a score, how long it takes on a phone, and the top three fixes in plain words.
// Every number comes from Google's answer. If Google didn't give it, it isn't shown.
const size = (b) => (b >= 1e6 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");
const secs = (ms) => (ms / 1000).toFixed(1);
const save = (ms) => (ms >= 100 ? ` Could save about ${secs(ms)} seconds.` : "");

// group: only one fix per group. w: how much its size counts when ranking. ids cover both the older and the newer names Google uses.
const FIXES = [
  { g: "hidden", ids: ["is-crawlable"], top: 9e6, t: "Let Google list you.", how: "Do this: Turn off 'Discourage search engines' in your site's settings.", p: () => "Your page is telling Google to stay out." },
  { g: "phone", ids: ["viewport", "viewport-insight"], top: 8e6, t: "Make it fit a phone.", how: "Do this: Switch to a phone-ready theme, or have your web person add the viewport tag.", p: () => "It loads as a tiny desktop page." },
  { g: "block", ids: ["render-blocking-insight", "render-blocking-resources"], t: "Show the page before loading the extras.", how: "Do this: Have your web person set scripts and styles to load after the page.", p: (x) => "Extra files hold it up." + save(x.ms) },
  { g: "photos", ids: ["image-delivery-insight", "modern-image-formats", "uses-optimized-images", "uses-responsive-images", "offscreen-images"], w: 5, t: "Shrink your photos.", how: "Do this: Save each one as WebP, 1,600 pixels wide at most, and upload it again.", p: (x) => (x.b ? `They're about ${size(x.b)} bigger than they need to be.` : "They're bigger than they need to be.") },
  { g: "code", ids: ["unused-javascript"], w: 5, t: "Remove code you don't use.", how: "Do this: Delete plugins and old tracking tags nobody uses.", p: (x) => (x.b ? `About ${size(x.b)} loads for nothing.` : "Some of it loads for nothing.") },
  { g: "busy", ids: ["mainthread-work-breakdown", "bootup-time"], w: 0.4, t: "Run less when it opens.", how: "Do this: Take off sliders, popups and chat boxes nobody uses.", p: (x) => (x.v ? `It keeps a phone busy for ${secs(x.v)} seconds.` : "It keeps a phone busy.") },
  { g: "server", ids: ["document-latency-insight", "server-response-time"], t: "Get faster hosting.", how: "Do this: Turn on caching first. If it's still slow, move hosts.", p: (x) => "Your website is slow to answer." + save(x.ms) },
  { g: "first", ids: ["lcp-discovery-insight", "prioritize-lcp-image", "lcp-lazy-loaded"], base: 700, t: "Load your main photo first.", how: "Do this: Take 'lazy loading' off the top photo.", p: (x) => "Right now it waits in line." + save(x.ms) },
  { g: "jump", ids: ["cls-culprits-insight", "layout-shifts", "unsized-images"], base: 400, t: "Stop the page from jumping.", how: "Do this: Give every photo a set width and height.", p: () => "Things move while it loads, so people tap the wrong spot." },
  { g: "cache", ids: ["cache-insight", "use-cache-insight", "uses-long-cache-ttl"], w: 1, max: 900, t: "Let phones remember your site.", how: "Do this: Set browser caching to a year for photos and files.", p: (x) => (x.b ? `Someone who comes back downloads about ${size(x.b)} again.` : "People who come back download it all again.") },
  { g: "weight", ids: ["total-byte-weight"], base: 300, t: "Make the page lighter.", how: "Do this: Take videos and sliders off the first screen.", p: (x) => (x.v ? `It's ${size(x.v)} to load.` : "It's a lot to load.") },
  { g: "text", ids: ["font-display-insight", "font-display"], t: "Show your words right away.", how: "Do this: Set your font to 'swap'.", p: () => "They stay hidden while the font loads." },
  { g: "about", ids: ["meta-description"], base: 60, t: "Write your Google description.", how: "Do this: One line: what you do, where, and why you.", p: () => "It's the line under your name in search, and yours is empty." },
  { g: "read", ids: ["color-contrast"], base: 50, t: "Make the words easier to read.", how: "Do this: Use darker words on light backgrounds.", p: () => "Some are too light for their background." },
];

export function readResult(json) {
  const lh = json && json.lighthouseResult, perf = lh && lh.categories && lh.categories.performance;
  if (!perf || typeof perf.score !== "number" || (lh.runtimeError && lh.runtimeError.code && lh.runtimeError.code !== "NO_ERROR")) return null;
  const A = lh.audits || {}, found = {};
  for (const f of FIXES) for (const id of f.ids) {
    const a = A[id]; if (!a || typeof a.score !== "number" || a.score >= 0.9) continue; // passed, or doesn't apply
    const d = a.details || {}, m = a.metricSavings || {};
    const x = { ms: Math.max(0, d.overallSavingsMs || 0, m.LCP || 0, m.FCP || 0), b: d.overallSavingsBytes || (d.debugData && d.debugData.wastedBytes) || 0, v: a.numericValue || 0 };
    const rank = f.top || Math.min(f.max || 1e6, Math.max(x.ms, (x.b / 1024) * (f.w || 0), f.g === "busy" ? x.v * f.w : 0, f.base || 0));
    if (rank && (!found[f.g] || found[f.g].rank < rank)) found[f.g] = { rank, t: f.t, p: f.p(x), how: f.how };
  }
  // which ad trackers really loaded, late ones too
  const seen = (((A["network-requests"] || {}).details || {}).items || []).map((x) => String(x.url || "")), had = (r) => seen.some((u) => r.test(u));
  const lcp = A["largest-contentful-paint"], when = new Date(lh.fetchTime || Date.now());
  return {
    score: Math.round(perf.score * 100),
    load: lcp && typeof lcp.numericValue === "number" ? secs(lcp.numericValue) : "",
    when: when.toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "America/Chicago" }),
    ...(seen.length ? { trackers: { meta: had(/connect\.facebook\.net|facebook\.com\/tr/), google: had(/googletagmanager\.com\/gtag|googleadservices|google-analytics\.com|doubleclick\.net/) } } : {}),
    fixes: Object.values(found).sort((a, b) => b.rank - a.rank).slice(0, 3).map(({ t, p, how }) => ({ t, p, how })),
  };
}
