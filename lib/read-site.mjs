// Opens one homepage and answers five yes-or-no questions about it. The page itself is never sent back or stored.
// Only public web addresses are opened: a name that points at a private or internal address is refused, on every redirect too.
import dns from "node:dns/promises";
import net from "node:net";

const inside = (ip) => {
  if (net.isIPv6(ip)) { const m = ip.toLowerCase().match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/); return m ? inside(m[1]) : !/^[23]/.test(ip); } // only ordinary public addresses start with 2 or 3
  const [a, b] = ip.split(".").map(Number);
  return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b < 128) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b < 32) || (a === 192 && (b === 168 || b === 0)) || (a === 198 && (b === 18 || b === 19));
};
async function open(u, lookup) {
  if (!/^https?:$/.test(u.protocol) || u.port || u.username || net.isIP(u.hostname.replace(/^\[|\]$/g, "")) || !/^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(u.hostname)) return false;
  const l = await lookup(u.hostname, { all: true }).catch(() => []);
  return l.length > 0 && !l.some((x) => inside(x.address));
}
export async function fetchPage(url, { lookup = dns.lookup, get = fetch } = {}) {
  let u; try { u = new URL(url); } catch (e) { return ""; }
  const stop = AbortSignal.timeout(9000);
  for (let hop = 0; hop < 5; hop++) {
    if (!(await open(u, lookup))) return "";
    const res = await get(u, { redirect: "manual", cache: "no-store", signal: stop, headers: { "User-Agent": "Mozilla/5.0 (Linux; Android 14; Mobile) PiersonDigitalCheck/1.0", Accept: "text/html" } });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) { try { u = new URL(res.headers.get("location"), u); } catch (e) { return ""; } continue; }
    if (!res.ok || !/html/i.test(res.headers.get("content-type") || "") || !res.body) return "";
    const r = res.body.getReader(), bits = []; let size = 0;
    while (size < 2e6) { const { done, value } = await r.read(); if (done) break; bits.push(value); size += value.length; }
    r.cancel().catch(() => {});
    return new TextDecoder().decode(Buffer.concat(bits));
  }
  return "";
}

const plain = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ");
// Works on the page as the server sends it. Pages built entirely in the browser come through empty, so then nothing is claimed.
export function readPage(html, word, town) {
  if (!html) return null;
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/gi, " ").replace(/\s+/g, " ");
  if (body.length < 400) return null;
  const title = ((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim().slice(0, 140);
  // "painter" also counts when the title says painting or painters
  const stem = (w) => plain(w).trim().split(" ").filter((x) => !["company", "service", "services", "agency", "shop", "contractor"].includes(x)).map((x) => x.replace(/(ing|ers?|ians?|s)$/, ""));
  const t = plain(title), has = (w) => { const s = stem(w || ""); return !w || !s.length || s.every((x) => t.includes(x)); };
  return {
    // anywhere on the page counts, scripts too: buttons often load late, and a wrong "you don't have one" costs trust
    tel: /tel:/i.test(html),
    form: /<form[\s>]/i.test(html) || /leadconnectorhq|calendly|housecallpro|getjobber|jotform|typeform|hsforms|hbspt|wpforms|gravityforms|gform|elementor-form|formspree|wufoo|cognitoforms|podium|birdeye|squareup\.com\/appointments|acuityscheduling|href\s*=\s*["'][^"']*(book|quote|estimate|schedule|appointment|contact)/i.test(html),
    title, word, town, hasWord: has(word), hasTown: !town || t.includes(plain(town).trim()),
    // a tag manager can load any tracker, so with one there we can't say a tracker is missing
    meta: /connect\.facebook\.net|fbq\s*\(|googletagmanager\.com\/gtm\.js|GTM-[A-Z0-9]{4,}/i.test(html),
    google: /googletagmanager\.com\/(gtag|gtm)|gtag\s*\(|GTM-[A-Z0-9]{4,}|googleadservices|AW-\d{6,}/i.test(html),
  };
}
