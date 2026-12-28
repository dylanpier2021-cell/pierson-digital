// The full business check: turns real facts into what's holding the business back, worst first, each with what to do.
// facts comes from /api/check (Google Maps and their website), /api/speed (Google's speed test) and one tap (missed calls).
// If a fact didn't come back, its line isn't shown. Nothing here is ever guessed.
const nth = (n) => n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
const LVL = { 2: "Then this", 1: "Later", 0: "Good" };
export const level = (l) => LVL[l];

const list = (a) => (a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : a[0] || "");
const ahead = (Q, k = 3) => list(Q.top.filter((r) => !r.you && r.name).slice(0, k).map((r) => r.name.split(/ [-|:] |, /)[0].slice(0, 34).trim())); // who Google puts first, by name

export function findings(F) {
  const out = [], add = (id, l, w, src, t, p, how, fix) => out.push({ id, l, w: l ? w : 0, src, t, p, how, fix });
  const L = F.listing, Q = F.search, S = F.site, V = F.speed, rivals = Q ? Q.top.filter((r) => !r.you) : [];
  if (F.wrong) add("filed", 2, 120, "Google Maps", `Google has you filed as "${F.wrong.was}".`, `You said ${F.wrong.is}. So people looking for that see somebody else.`, "In your Google listing, change the main category. It takes two minutes.", `Change your main Google category from "${F.wrong.was}" to what you do.`);
  const N = F.late;
  if (N) { const q = `"${N.word} in ${N.town}"`, open = N.top.slice(0, 3).filter((r) => !r.you && r.always).length, shut = L && !L.always && L.closes && open;
    if (!N.place || N.place > 3) add("late", 2, 105, "Google Maps", `${cap(N.word)}? Google says ${ahead(N, 2)}, not you.`, `We searched ${q}. ${N.place ? `You were ${nth(N.place)}.` : `You weren't in the first ${N.of}.`}${shut ? ` Google says you close at ${L.closes}. ${open > 1 ? `${open === 3 ? "All three" : "Two"} of the ones it puts first are` : "One of the ones it puts first is"} open all night.`.replace("All three of the ones it puts first", "The three it puts first") : ""}`, "If someone picks up at night, change your Google hours to say so. Then make one page with those exact words as its name.", `Make a page on your website called "${cap(N.word)} in ${N.town}"${shut ? ", and fix your Google hours if you answer at night" : ""}.`);
    else add("late", 0, 0, "Google Maps", `You're ${nth(N.place)} for ${q}.`, "Those people hire whoever comes up first."); }
  if (Q) {
    const what = `"${Q.word} in ${Q.town}"`;
    if (!Q.place) add("place", 2, 98, "Google Maps", `Google puts ${ahead(Q)} first. You're not there.`, `We searched ${what} and looked at the first ${Q.of}.`, "Set your main category to exactly what you do. Then get reviews and photos every week.", `Set your Google category to exactly "${Q.word}", so people searching for it can find you.`);
    else if (Q.place > 3) add("place", 2, 92, "Google Maps", `Google puts ${ahead(Q)} ahead of you.`, `We searched ${what}. You were ${nth(Q.place)}. Google's map box shows three names before anyone taps for more.`, "Reviews, photos and a page for each job move you up. Start with reviews.", `Get from ${nth(Q.place)} to the first three for ${what}. Reviews and weekly photos come first.`);
    else add("place", 0, 0, "Google Maps", `You're ${nth(Q.place)} for ${what}.`, "You're in the first three. Stay there.");
  }
  if (L && typeof L.count === "number") {
    const top = rivals.slice(0, 5).reduce((m, r) => Math.max(m, r.count || 0), 0), gap = top - L.count;
    if (top && gap > 0) { add("reviews", gap > 15 || L.count < top / 2 ? 2 : 1, 60 + Math.min(28, gap / 4), "Google Maps", `You have ${L.count} reviews. They have ${top}.`, `${(rivals.slice(0, 5).find((r) => r.count === top) || {}).name || "One of them"} has the most near the top of that search.`, "Ask your last 50 customers this month. Then every new one, the same day.", `Ask every customer for a review the same day. You're ${gap} behind.`); }
    else if (top) add("reviews", 0, 0, "Google Maps", `You have ${L.count} reviews, the most near the top.`, "Keep asking every customer.");
    if (L.count && L.rating) L.rating < 4.5 ? add("rating", 2, 65, "Google Maps", `Your rating is ${L.rating.toFixed(1)}.`, "People compare it before they call.", "Answer every bad one calmly, then fix what they keep saying.", "Answer every bad review, and fix the thing they keep saying.") : add("rating", 0, 0, "Google Maps", `Your rating is ${L.rating.toFixed(1)}.`, "People trust that.");
    const miss = [!L.phone && "a phone number", !L.hours && "your hours", !L.site && "your website", typeof L.photos === "number" && L.photos < 10 && "more photos"].filter(Boolean);
    miss.length ? add("listing", miss.length > 1 ? 2 : 1, 50 + miss.length * 5, "Google Maps", `Your Google listing is missing ${miss.length > 1 ? miss.slice(0, -1).join(", ") + " and " + miss.slice(-1) : miss[0]}.`, "It's the first thing most people see of you.", "Fill it in today. It takes ten minutes.", `Add ${miss.join(", ")} to your Google listing.`) : add("listing", 0, 0, "Google Maps", "Your Google listing is filled in.", "Phone, hours, website and photos are all there.");
  }
  if (V) {
    const f = V.fixes && V.fixes[0], hid = (V.fixes || []).find((x) => /Let Google list you/.test(x.t));
    if (hid) add("hidden", 2, 110, "Google's speed test", "Your website tells Google to stay out.", hid.p, hid.how.replace(/^Do this: /, ""), "Turn off the setting that hides your website from Google.");
    const wait = V.load ? `On a phone, the main part takes ${V.load} seconds to show up.` : "", how = f ? `${f.t} ${f.how.replace(/^Do this: /, "")}` : "";
    V.score < 50 ? add("speed", 2, 75, "Google's speed test", `Your website scores ${V.score} out of 100 on a phone.`, wait, how, f && `${f.t.replace(/\.$/, "")} on your website. It scores ${V.score} out of 100.`) : V.score < 90 ? add("speed", 1, 40, "Google's speed test", `Your website scores ${V.score} out of 100 on a phone.`, wait, how, f && `${f.t.replace(/\.$/, "")} on your website.`) : add("speed", 0, 0, "Google's speed test", `Your website scores ${V.score} out of 100 on a phone.`, "It's fast. Speed isn't your problem.");
  }
  if (S) {
    S.tel ? add("tel", 0, 0, "Your website", "People can tap to call you.", "Your number is a button.") : add("tel", 2, 70, "Your website", "We couldn't find a tap-to-call button.", "Open your homepage on your phone. Can you call with one tap?", "Put your number at the top as a button, on every page.", "Put your phone number at the top of your website as a button.");
    if (!S.form) add("form", 2, 60, "Your website", "We couldn't find a way to ask for a price.", "We looked for a form or a booking button on your homepage.", "Add a short form: name, number, what they need.", "Add a short form to your homepage: name, number, what they need.");
    else add("form", 0, 0, "Your website", "People can ask for a price.", "There's a form or a booking link on your homepage.");
    if (S.title) { const no = [!S.hasWord && S.word, !S.hasTown && S.town].filter(Boolean); if (no.length) add("title", 1, 45, "Your website", `Your page title doesn't say "${no.join('" or "')}".`, "That's the blue line people read on Google.", `Make it "${cap(S.word || "What you do")} in ${S.town || "your town"} | your name".`, `Put "${S.word || "what you do"} in ${S.town || "your town"}" in your website's title.`); else add("title", 0, 0, "Your website", "Your page title says what you do and where.", "Google and people both get it."); }
    const T = (V && V.trackers) || {}, no = [!S.meta && !T.meta && "Facebook and Instagram", !S.google && !T.google && "Google"].filter(Boolean); // the page itself, or anything Google saw it load
    no.length ? add("ads", no.length > 1 ? 2 : 1, 48, "Your website", no.length > 1 ? "Your website can't tell you where a call came from." : `Your website can't track ${no[0]} ads.`, `We didn't see a tracker for ${no.join(", or for ")} on your homepage.`, "Add the free trackers before you spend a dollar on ads.", `Add the free ${no.length > 1 ? "Facebook and Google trackers" : no[0] + " tracker"} to your website before any ad goes on.`) : add("ads", 0, 0, "Your website", "Your website can track where people came from.", "Both trackers are there.");
  }
  if (F.missed) {
    const m = F.missed; if (/voicemail/i.test(m)) add("missed", 2, 72, "You told us", "Missed calls go to voicemail.", "Those people already wanted to hire someone.", "Send a text by itself the second you miss one. The words are in your playbook.");
    else if (/later/.test(m)) add("missed", 1, 58, "You told us", "Missed calls wait until you're free.", "The next name on the list is one tap away.", "Send a text by itself the second you miss one. The words are in your playbook.");
    else add("missed", 0, 0, "You told us", /text/.test(m) ? "Missed calls get a text right away." : "Someone picks up when they call.", "Most of this plan rests on that. Good.");
  }
  return out.sort((a, b) => b.l - a.l || b.w - a.w);
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// One line for the form, so they know what's waiting. Only what was really found.
export const tease = (l) => { const x = l.find((y) => y.l); if (!x) return ""; return { filed: "The first one is how Google has you filed.", late: "The first one is who Google names when it can't wait.", place: "The first one is who Google puts ahead of you.", reviews: "The first one is your reviews against theirs.", hidden: "The first one is hiding your website from Google.", speed: "The first one is how slow your website is on a phone.", missed: "The first one is what happens to missed calls." }[x.id] || ""; };
// The three fixes that go into month one, and the review numbers for month two.
export const forPlan = (list) => list.filter((x) => x.l && x.fix && !["place", "reviews"].includes(x.id)).slice(0, 3).map((x) => x.fix);
export const reviewsOf = (F) => { if (!F.listing || typeof F.listing.count !== "number" || !F.search) return null; const top = F.search.top.filter((r) => !r.you).slice(0, 5).reduce((m, r) => Math.max(m, r.count || 0), 0); return top ? { you: F.listing.count, top } : null; };
