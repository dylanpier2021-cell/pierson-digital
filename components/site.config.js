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
  // What the detail shop was doing before us, in one sentence. Empty = left out.
  caseStudyStartingPoint: "",
  // More proof-bar items with permission: [{ n: "…", l: "… · Client name" }]
  extraProof: [],
  // More case studies with permission:
  // [{ client, trade, start, result, timeframe, quote, quoteBy, image, href }]
  extraCaseStudies: [],
};

// Checked against the client's Meta Ads Manager export (see caseStudies.jsx).
export const PROOF = [
  { n: "100", l: "leads in 30 days · auto detailing shop" },
  { n: "$6.01", l: "per lead · Meta Ads, Aug 10 to Sep 8, 2026" },
  ...FILL_IN.extraProof,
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
