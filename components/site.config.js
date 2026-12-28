// One place for everything Dylan still has to fill in, plus the lead-magnet
// settings every form and page reads.
//
// RULE: an empty value means the element is left off the site. Nothing here is
// ever replaced with a made-up number, quote, logo or result.

export const FILL_IN = {
  // Who we serve, e.g. "$20K to $150K". Empty = the revenue range is not shown.
  revenueRange: "",
  // 60-90 second hero video. A file in /public (e.g. "/assets/hero.mp4") plus a
  // poster image. Empty = no video slot on the page.
  heroVideo: "",
  heroVideoPoster: "",
  // The exact guarantee we actually offer. Empty = no guarantee section.
  guarantee: "",
  // FAQ "What does it cost?" answer, e.g. "Plans run from $X to $Y a month."
  // Empty = that question is left out.
  priceRange: "",
  // Minutes a week we need from the client, e.g. "30". Empty = phrase left out.
  weeklyMinutes: "",
  // More proof-bar items with permission: [{ n: "…", l: "… · Client name" }]
  extraProof: [],
  // More case studies with permission:
  // [{ client, trade, start, result, timeframe, quote, quoteBy, image, href }]
  extraCaseStudies: [],
};

// Proof-bar numbers. Real figures only, from a client's own ad account or CRM,
// with permission, never naming the client. Empty = the proof bar is hidden.
export const PROOF = [...FILL_IN.extraProof];

// Results cards on /results and the home page. Real figures only, copied from
// the client's ad account or CRM at the precision the source gives (e.g.
// "$1,284.37", "212", "$6.06"). Never round, estimate or fill a gap: leave the
// field out instead. Never name the client. Empty = no results cards.
// { trade, region, channel, period, spend, leads, cpl, booked, source }
// region is broad, e.g. "Midwest"; source e.g. "Meta Ads Manager export".
// Published industry averages shown beside a result. Facebook figures only for
// Facebook results; always name the source.
export const BENCHMARKS = {
  homeImprovement: {
    cpl: "$42.95",
    label: "Home & home improvement, Facebook lead campaigns",
    source: "WordStream by LocaliQ, Facebook Ads Benchmarks 2026",
    href: "https://www.wordstream.com/blog/facebook-ads-benchmarks-2026",
  },
};

export const RESULTS = [
  { trade: "Landscaping", channel: "Meta lead form ads", period: "Dec 1 – 24, 2026", spend: "$304.80", leads: "46", cpl: "$6.63", source: "Meta Ads Manager, read Dec 24, 2026", benchmark: "homeImprovement" },
  { trade: "Pressure washing", channel: "Meta lead form ads", period: "Jun 1 – 30, 2026", spend: "$498.53", leads: "32", cpl: "$15.58", source: "Meta Ads Manager, read Dec 24, 2026", benchmark: "homeImprovement" },
  { trade: "Window washing", channel: "Meta ads", period: "Jul 1 – 31, 2026", spend: "$851.00", leads: "45", cpl: "$18.91", source: "Meta Ads Manager, read Dec 24, 2026", benchmark: "homeImprovement" },
];

// GoHighLevel "book a call" calendar shown on every thank-you page.
export const CALENDAR_ID = "WD29jXNzNI40oG2KgKFG";

export const MAGNETS = {
  playbook: {
    key: "playbook",
    name: "Lead Leak Playbook",
    tag: "magnet: lead-leak-playbook",
    path: "/playbook",
    thanks: "/playbook/thanks",
    cta: "Send me the playbook",
  },
  audit: {
    key: "audit",
    name: "Free Marketing Audit",
    tag: "magnet: free-marketing-audit",
    path: "/marketing-audit",
    thanks: "/marketing-audit/thanks",
    cta: "Send me my audit",
  },
  calculator: {
    key: "calculator",
    name: "Missed-Call Calculator",
    tag: "magnet: missed-call-calculator",
    path: "/missed-call-calculator",
    thanks: "/missed-call-calculator/thanks",
    cta: "Show me my number",
  },
};

// The ad funnels under /go. "playbook" is the one to run, at /go/playbook and /go/business-check.
export const FUNNEL_NAMES = {
  "playbook": "The 12-Month Playbook",
  "whos-taking": "Who's Taking Your Customers?",
  "speed-test": "The Speed Test",
  "first-look": "The First Look",
  "phone-test": "The Missed Call",
  "second-opinion": "The Second Opinion",
};

export const BUSINESS_TYPES = [
  "Cleaning",
  "Landscaping or lawn care",
  "Epoxy or flooring",
  "Remodeling",
  "Junk removal",
  "Window cleaning",
  "Auto detailing",
  "Roofing",
  "HVAC, plumbing or electrical",
  "Other home service",
  "Other local business",
];

export const REVENUE_BANDS = ["Under $10K", "$10K to $30K", "$30K to $80K", "$80K to $150K", "Over $150K"];

export const CONSENT =
  "By submitting, you agree Pierson Digital may contact you by phone, text or email about this and our services, including automated texts. Msg and data rates may apply. Message frequency varies. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.";
