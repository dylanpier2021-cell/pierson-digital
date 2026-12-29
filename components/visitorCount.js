// Counts visits with Vercel Web Analytics: no cookies, no names. It only works
// once Web Analytics is switched on for this project in Vercel.
//
// Open any page once with ?nocount=1 and that browser is never counted. Use it
// on our own phones and laptops, so the numbers are strangers only.
// Only the utm_ parts of an address are kept, so nothing personal is stored.
export const VISITOR_COUNT = `
(function () {
  try {
    if (/[?&]nocount=1(&|$)/.test(location.search)) localStorage.setItem("pd-nocount", "1");
  } catch (e) {}
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va("beforeSend", function (event) {
    try { if (localStorage.getItem("pd-nocount")) return null; } catch (e) {}
    try {
      var u = new URL(event.url);
      Array.from(u.searchParams.keys()).forEach(function (k) {
        if (k.indexOf("utm_") !== 0) u.searchParams.delete(k);
      });
      event.url = u.toString();
    } catch (e) {}
    return event;
  });
})();`;

export const VISITOR_SCRIPT = "/_vercel/insights/script.js";
