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
