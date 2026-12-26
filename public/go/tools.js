// The free thing on each funnel page. It works before anyone gives a name or a number.
// Each tool: first (boxes on the page), more (second step), result(v) -> what they get.
// Every number shown back is one the visitor typed, or simple math on it. Nothing here is looked up or sent.
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const n = (x) => { const m = String(x ?? "").replace(/[$,\s]/g, ""); return m === "" || isNaN(m) ? null : Math.max(0, Math.round(+m)); };
const usd = (x) => "$" + Math.round(x).toLocaleString("en-US");
const cap = (s) => { s = String(s || "").trim(); return s ? s[0].toUpperCase() + s.slice(1) : s; };
const low = (s) => { s = String(s || "").trim(); return /^[A-Z][a-z ]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s; };
const month = (job) => Math.round((job * 52) / 12 / 10) * 10; // one job a week, as a month
const plural = (k, w) => `${k.toLocaleString("en-US")} ${w}${k === 1 ? "" : "s"}`;
export const maps = (v) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${v.trade || ""} in ${v.town || ""}`);
export const adlib = (q) => "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&search_type=keyword_unordered&q=" + encodeURIComponent(q);

const REVIEW = (v) => `Hey, thanks for having us out. Would you leave us a quick Google review? It helps people in ${v.town || "town"} find us: [your review link]`;

export const TOOLS = {
  "whos-taking": {
    sample: { trade: "Painter", town: "Champaign", rival: "The other guy", them: "140", you: "14", job: "850", t_new: 1, t_pics: 1, t_site: 1, y_site: 1 },
    cardT: "Look yourself up", cardB: "Show me who's above me",
    first: [["trade", "What do you do?", "Painter, plumber, detailer"], ["town", "What town do you want work in?", "Champaign"]],
    moreT: (v) => `Now search it like a customer would.`,
    moreS: "Open the search. Find the first company that isn't you. Then come back and type in what you see.",
    link: (v) => [maps(v), `Open "${esc(v.trade)} in ${esc(v.town)}" on Google`],
    more: [["rival", "Their name (you can skip this)", "", "text"], ["them", "How many reviews do they have?", "140", "num"], ["you", "How many do you have?", "14", "num"], ["job", "What's your average job worth?", "$850", "num"]],
    grid: { t: "Who has each of these?", cols: [["t_", "Them"], ["y_", "You"]], rows: [["new", "A new review this month"], ["pics", "Photos of real jobs"], ["site", "A website with a number you can tap"]] },
    need: ["them", "you"], moreB: "Show me the gap",
    result(v) {
      const t = n(v.them) ?? 0, y = n(v.you) ?? 0, job = n(v.job), who = v.rival ? cap(v.rival) : "They";
      const has = who === "They" ? "They have" : who + " has";
      const big = t > y ? `${has} ${plural(t, "review")}. You have ${y || "none"}.` : t < y ? `You have ${plural(y, "review")}. ${has} ${t || "none"}.` : `You both have ${plural(t, "review")}.`;
      const r = y ? t / y : 0;
      const sub = t > y ? (r >= 2 ? `That's about ${Math.round(r)} for every one of yours, and it's one of the first things a customer sees.` : "It's close. A few good weeks would put you past them.") : t < y ? "You're ahead there. So the customers they get are choosing them for something else." : "So a customer picks on something else.";
      const rows = [["new", "a new review this month"], ["pics", "photos of real jobs"], ["site", "a website with a number you can tap"]];
      const list = !rows.some(([k]) => v["t_" + k] || v["y_" + k]) ? [] : [...rows.filter(([k]) => v["t_" + k] && !v["y_" + k]).map(([, w]) => ["no", `They have ${w}. You don't.`]), ...rows.filter(([k]) => !v["t_" + k] && !v["y_" + k]).map(([, w]) => ["gap", `Neither of you has ${w}. Get it first.`]), ...rows.filter(([k]) => v["y_" + k]).map(([, w]) => ["yes", `You have ${w}. Keep it.`])];
      const money = job ? [`${usd(month(job))} a month`, `That's what it costs if one customer a week picks them instead of you, at ${usd(job)} a job. It's an if, not a count.`] : null;
      const reviews = t > y || !v.y_new, pics = !v.y_pics;
      const fix = reviews ? { t: "Fix this one today", p: "Text this to your last five happy customers. Your link is in your Google listing, under Ask for reviews.", copy: [["The text", REVIEW(v)]] }
        : pics ? { t: "Fix this one today", p: "Add five photos of finished jobs to your Google listing. Then ask your next customer for a review with this.", copy: [["The text", REVIEW(v)]] }
          : { t: "Stay ahead with this", p: "Text it to every customer the day you finish.", copy: [["The text", REVIEW(v)]] };
      return { big, sub, list, money, fix, links: [[adlib(v.rival && v.rival !== "The other guy" ? v.rival : v.trade + " " + v.town), v.rival ? "See if they're running ads right now" : "See who's running ads for your trade"]], facts: { trade: v.trade, town: v.town, rival: v.rival, reviews: `them ${t}, us ${y}`, job: job ? usd(job) : "" } };
    },
  },

  "first-look": {
    sample: { biz: "Your Company", work: "Deck building", town: "Champaign", job: "a new deck", tel: "(217) 555-0142" },
    cardT: "Build it now", cardB: "Build my homepage",
    first: [["biz", "Business name", "Smith Decks"], ["work", "What do you do?", "Deck building"], ["town", "Where?", "Champaign"]],
    moreT: () => "Two more and it's done.", moreS: "The photo stays on your phone. We never see it.",
    more: [["job", "What job do you want more of?", "a new deck", "text"], ["tel", "The number customers call", "(217) 555-0142", "tel"], ["photo", "A photo of your best job (you can skip this)", "", "file"]],
    need: ["job"], moreB: "Show me my homepage",
    result(v) {
      const h = `Need ${low(v.job)} in ${v.town}?`, l = `Call ${v.biz} and get a straight answer and a price.`;
      const words = `Headline: ${h}\nLine under it: ${l}\nBig button: Call ${v.tel || "[your number]"}\nSecond button: Get a quote\nThen: three photos of real jobs, your three newest Google reviews, and the towns you cover.`;
      return { big: "Here's the top of your new homepage.", sub: "Would you call this one? Tap the headline or the line under it to change the words.",
        phone: { ...v, h, l, words },
        fix: { t: "Use it today", p: "Put these words at the top of the website you have now. One headline, one line, one button to call you.", copy: [["Your homepage words", words]] },
        facts: { work: v.work, town: v.town, job: v.job } };
    },
  },

  "phone-test": {
    sample: { me: "Sam", biz: "Your Company", miss: "3 to 5", job: "850" },
    cardT: "Get your texts", cardB: "Write mine",
    first: [["me", "Your first name", "Sam"], ["biz", "Business name", "Smith Plumbing"]],
    moreT: () => "Two quick ones.", moreS: "So you can see what they're worth.",
    pick: ["miss", "How many calls do you miss in a week?", ["1 or 2", "3 to 5", "6 to 10", "More than 10"]],
    more: [["job", "What's your average job worth?", "$850", "num"]],
    need: ["miss"], moreB: "Show me my texts",
    result(v) {
      const job = n(v.job), a = `Hey, it's ${v.me} with ${v.biz}. Sorry I missed you, I'm on a job. What do you need done, and where?`;
      return { big: "Your three texts are ready.", sub: "Send the first one within a minute of missing the call. After that, they may be dialing the next name.",
        money: job ? [`${usd(month(job))} a month`, `You said you miss ${String(v.miss || "a few").toLowerCase()} calls a week. If just one of them is a ${usd(job)} job, that's what it adds up to.`] : null,
        fix: { t: "Copy these", p: "", copy: [
          ["Right after you miss it", a],
          ["That evening, if they're quiet", `${v.me} from ${v.biz} again. I can call you tonight or first thing tomorrow. Which is better?`],
          ["Two days later, then stop", `Hey, did you find someone for that job? If not, I can still help. If you did, no worries.`],
          ["Your new voicemail", `Hi, you've reached ${v.biz}. I'm on a job right now. Text this number with what you need and where, and I'll get back to you today. Or leave a message and I'll call you.`],
        ] },
        how: ["Make the first one a single tap", "iPhone: open Settings and search for Respond with Text. Paste it in. When you can't pick up, tap Message and choose it.", "Android with Google's Phone app: tap More, Settings, then Quick responses. Paste it in."],
        facts: { missed: v.miss, job: job ? usd(job) : "" } };
    },
  },

  "second-opinion": {
    sample: { p_ads: "1200", p_web: "150", p_seo: "700", p_posts: "350", calls: "12", y_acct: 0, y_site: 1, y_goog: 1, y_calls: 0 },
    cardT: "Add it up", cardB: "Next",
    first: [["p_ads", "Ads person or agency", "$0", "num"], ["p_web", "Website person", "$0", "num"], ["p_seo", "SEO company", "$0", "num"], ["p_posts", "Someone for posts", "$0", "num"]],
    firstS: "What do you pay each one a month? Count ad spend too.", sum: true,
    moreT: () => "Now, what can they show you?", moreS: "Go by what they've told you, not a guess.",
    more: [["calls", "Calls or jobs they showed you last month. Leave it empty if they never said.", "", "num"]],
    grid: { t: "Tap the ones that are true", cols: [["y_", "True"]], rows: [["acct", "The ad account is in my name"], ["site", "I can log in to my own website"], ["goog", "My Google listing is under my email"], ["calls", "Their report says how many calls I got"]] },
    need: [], moreB: "Show me the number",
    result(v) {
      const sum = ["p_ads", "p_web", "p_seo", "p_posts"].reduce((a, k) => a + (n(v[k]) || 0), 0), who = ["p_ads", "p_web", "p_seo", "p_posts"].filter((k) => n(v[k])).length, c = n(v.calls);
      const big = sum ? `${usd(sum)} a month. ${usd(sum * 12)} a year.` : "You didn't add an amount yet.";
      const sub = c === null ? `Nobody has told you how many calls it brought in. That's the first thing to ask.` : c === 0 ? "They showed you no calls from it last month. That's the first thing to ask about." : `They can show you ${plural(c, "call")}. That's about ${usd(sum / c)} for each one.`;
      const q = ["How many calls and form messages came in last month, and where did each one come from?"];
      if (!v.y_calls) q.push("Can the monthly report show calls and booked jobs, not only clicks and views?");
      if (!v.y_acct) q.push("Whose name is the ad account in? If it isn't mine, please make me an admin.");
      if (!v.y_site) q.push("Please send me an admin login to my own website.");
      if (!v.y_goog) q.push("Please make my email the owner of my Google listing.");
      q.push("What's the one thing you'd change next month, and why?");
      const list = [["acct", "The ad account is in your name.", "The ad account may not be yours. If you leave, the history can stay with them."], ["site", "You can get into your own website.", "You can't get into your own website."], ["goog", "Your Google listing is under your email.", "Your Google listing isn't under your email. Your reviews live there."], ["calls", "Their report counts calls.", "Their report doesn't count calls."]].map(([k, y, x]) => (v["y_" + k] ? ["yes", y] : ["no", x])).sort((a) => (a[0] === "no" ? -1 : 1));
      const mail = `Hi,\n\nBefore next month's bill, can you send me these?\n\n${q.map((x, i) => `${i + 1}. ${x}`).join("\n")}\n\nThanks`;
      return { big, sub, list, fix: { t: "Send them this today", p: `${who > 1 ? "Send it to all " + who + " of them." : "It's one email."} A good agency will answer it in a day, and you'll know you're in good hands.`, copy: [["The email", mail]] },
        facts: { pays: usd(sum) + " a month to " + who, calls: c === null ? "never told" : String(c) } };
    },
  },
};
