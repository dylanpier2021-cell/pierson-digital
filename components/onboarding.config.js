// The client onboarding form at /onboarding, shared by the page and by
// /api/onboarding so both check the same fields.
//
// Built from the Close Call Intake Sheet. Rules for this form:
//   - never ask for passwords, card numbers or the EIN (the client types the EIN
//     straight into GoHighLevel's texting registration)
//   - account access is by invite only; we never log in as the client

export const STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware",
  "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas",
  "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island",
  "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming",
];

export const ACCESS_STATUS = ["Invite sent", "I'll send it today", "I need help with this", "I don't have one"];

const USE_CURRENT = "Use my current business number";

// Field types: text, email, tel, textarea, select, checkboxes, access.
// `showIf(values)` hides a field (and skips its check) when it returns false.
export const SECTIONS = [
  {
    key: "business",
    title: "Your business",
    intro: "The basics, so everything we set up has the right names and numbers.",
    fields: [
      { name: "ownerName", label: "Owner's full name", type: "text", required: true, autoComplete: "name", max: 120 },
      { name: "ownerTitle", label: "Your title", type: "text", required: true, placeholder: "Owner, President, CEO", autoComplete: "organization-title", max: 80 },
      { name: "legalName", label: "Legal business name", type: "text", required: true, help: "Exactly as it's registered with the state, including LLC or Inc.", autoComplete: "organization", max: 160 },
      { name: "dba", label: "Name customers know you by", type: "text", help: "Leave blank if it's the same as the legal name.", max: 160 },
      { name: "niche", label: "What kind of business is it?", type: "text", required: true, placeholder: "Roofing, house cleaning, auto detailing…", max: 120 },
      { name: "address", label: "Business address", type: "text", required: true, placeholder: "Street, city, state, ZIP", autoComplete: "street-address", max: 240 },
      { name: "email", label: "Your email", type: "email", required: true, autoComplete: "email", max: 160 },
      { name: "mobile", label: "Your mobile number", type: "tel", required: true, autoComplete: "tel", placeholder: "(555) 555-5555", max: 40 },
      { name: "website", label: "Website", type: "text", placeholder: "yourbusiness.com, or leave blank if you don't have one", autoComplete: "url", max: 200 },
    ],
  },
  {
    key: "a2p",
    title: "Texting registration",
    intro: "Phone carriers make every business that texts customers register first. These answers go on that registration. You won't need your EIN here: you'll type it straight into the secure registration form yourself.",
    fields: [
      { name: "entityType", label: "Business type", type: "select", required: true, options: ["Sole proprietor", "LLC", "Corporation (Inc. or Corp.)", "Partnership", "Nonprofit", "Not sure"] },
      { name: "stateRegistered", label: "State the business is registered in", type: "select", required: true, options: STATES },
      { name: "businessEmail", label: "Business email for the registration", type: "email", required: true, help: "Best if it's on your own domain, like you@yourbusiness.com.", max: 160 },
      { name: "textFromChoice", label: "Which number should texts come from?", type: "select", required: true, options: ["Get a new local number", USE_CURRENT, "Not sure, help me choose"] },
      { name: "textFromNumber", label: "Your current business number", type: "tel", required: true, placeholder: "(555) 555-5555", max: 40, showIf: (v) => v.textFromChoice === USE_CURRENT },
      { name: "optInMethods", label: "How do customers give you their phone number today?", type: "checkboxes", required: true, help: "Pick all that apply.", options: ["Website form", "They call us", "In person or on the job", "Facebook or Instagram messages", "Google Business Profile", "Paper form or estimate sheet", "Other"] },
      { name: "optInOther", label: "Tell us more about how you get numbers", type: "text", max: 240, showIf: (v) => (v.optInMethods || []).includes("Other") },
    ],
  },
  {
    key: "access",
    title: "Account access",
    intro: "Never send us a password. For each account, add artem@piersondigitalmarketing.com as a user or partner from inside the platform, and we accept the invite on our side. If you're not sure how, pick \"I need help with this\" and Artem will walk you through it.",
    fields: [
      { name: "facebookPage", label: "Facebook page", type: "access", detail: "Page name or link" },
      { name: "metaAdAccount", label: "Meta ad account", type: "access", detail: "Ad account name or ID" },
      { name: "instagram", label: "Instagram", type: "access", detail: "@handle" },
      { name: "tiktok", label: "TikTok", type: "access", detail: "@handle" },
      { name: "googleBusiness", label: "Google Business Profile", type: "access", detail: "Email that owns the profile" },
      { name: "domainHost", label: "Domain host", type: "access", detail: "Where your domain is registered (GoDaddy, Squarespace, Namecheap…)" },
    ],
  },
  {
    key: "build",
    title: "The build",
    intro: "This is what your ads, website and follow-up get built around.",
    fields: [
      { name: "services", label: "Your services, most important first", type: "textarea", required: true, help: "One per line. Put the job you want more of at the top.", rows: 4, max: 1500 },
      { name: "serviceArea", label: "Service area and towns", type: "textarea", required: true, placeholder: "e.g. 25 miles around Champaign: Urbana, Savoy, Mahomet, Rantoul", rows: 3, max: 1000 },
      { name: "averageJob", label: "Average job value", type: "text", required: true, placeholder: "$450", max: 60 },
      { name: "bestJob", label: "Best job type", type: "text", required: true, help: "The job you'd happily take ten of tomorrow.", max: 200 },
      { name: "currentOffer", label: "Current offer or promotion", type: "textarea", placeholder: "e.g. $50 off first service. Leave blank if you don't have one.", rows: 2, max: 600 },
      { name: "hours", label: "Business hours", type: "text", required: true, placeholder: "Mon–Fri 8–6, Sat 9–2", max: 160 },
      { name: "leadPhone", label: "Phone number new leads should ring", type: "tel", required: true, placeholder: "(555) 555-5555", max: 40 },
      { name: "salesTracking", label: "How do you track sales and jobs today?", type: "select", required: true, options: ["Jobber", "Housecall Pro", "ServiceTitan", "GoHighLevel", "Spreadsheet", "Pen and paper", "Not tracked yet", "Other"] },
      { name: "salesTrackingOther", label: "Which tool?", type: "text", required: true, max: 120, showIf: (v) => v.salesTracking === "Other" },
      { name: "mediaPerson", label: "Who will send us photos and video?", type: "text", required: true, placeholder: "Name and phone number", max: 160 },
      { name: "mediaFrequency", label: "How often can they send them?", type: "select", required: true, options: ["Every day", "A few times a week", "Once a week", "Every two weeks", "Once a month"] },
      { name: "notes", label: "Anything else we should know?", type: "textarea", rows: 3, max: 1500 },
    ],
  },
  {
    // The "before" picture. Without it nobody can say what changed by day 30.
    key: "today",
    title: "Where you are today",
    intro: "Rough guesses are fine. On day 30 we go over these with you again, so you can see what changed.",
    fields: [
      { name: "callsWeek", label: "New customers who call or message you in a week", type: "text", required: true, placeholder: "About 10, or not sure", max: 80 },
      { name: "missedWeek", label: "How many of those get missed or answered late?", type: "text", required: true, placeholder: "About 3, or not sure", max: 80 },
      { name: "jobsLastMonth", label: "New jobs last month", type: "text", required: true, placeholder: "About 12, or not sure", max: 80 },
      { name: "customerSources", label: "Where do most new customers come from now?", type: "checkboxes", required: true, options: ["Word of mouth", "Repeat customers", "Google", "Facebook or Instagram", "Paid lead sites", "Signs or trucks", "Not sure"] },
      { name: "goodMonth", label: "What would make these first 30 days worth it to you?", type: "textarea", help: "Your own words. One thing is plenty.", rows: 2, max: 600 },
    ],
  },
];

export const ALL_FIELDS = SECTIONS.flatMap((s) => s.fields);

export const isShown = (f, values) => !f.showIf || f.showIf(values);

// A run of 13 to 19 digits (spaces and dashes allowed) that passes the Luhn
// check is almost certainly a card number. We refuse to store one.
export function looksLikeCard(text) {
  const runs = String(text || "").match(/(?:\d[ -]?){13,19}/g) || [];
  return runs.some((run) => {
    const d = run.replace(/\D/g, "");
    if (d.length < 13 || d.length > 19) return false;
    let sum = 0;
    for (let i = 0; i < d.length; i++) {
      let n = +d[d.length - 1 - i];
      if (i % 2) { n *= 2; if (n > 9) n -= 9; }
      sum += n;
    }
    return sum % 10 === 0;
  });
}

export const phoneDigits = (raw) => {
  const d = String(raw || "").replace(/\D/g, "");
  if (d.length === 10) return d;
  if (d.length === 11 && d[0] === "1") return d.slice(1);
  return "";
};

// One field's problem, or "" when it's fine. Used on both sides.
export function checkField(f, values) {
  if (!isShown(f, values)) return "";
  const v = values[f.name];
  if (f.type === "access") {
    const st = v && v.status;
    return ACCESS_STATUS.includes(st) ? "" : "Pick one.";
  }
  if (f.type === "checkboxes") {
    const list = Array.isArray(v) ? v.filter((o) => f.options.includes(o)) : [];
    return f.required && !list.length ? "Pick at least one." : "";
  }
  const s = typeof v === "string" ? v.trim() : "";
  if (!s) return f.required ? "This one's needed." : "";
  if (f.max && s.length > f.max) return `Keep it under ${f.max} characters.`;
  if (f.type === "select" && !f.options.includes(s)) return "Pick one.";
  if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return "Enter a valid email.";
  if (f.type === "tel" && !phoneDigits(s)) return "Enter a 10-digit US number.";
  if (looksLikeCard(s)) return "That looks like a card number. Please don't put card numbers here.";
  return "";
}

// Plain-text version of the answers: goes in the CRM note and in the email
// fallback, so it reads well for a person.
export function intakeText(values, when = new Date()) {
  const lines = [
    "CLIENT ONBOARDING INTAKE",
    "Submitted " + when.toLocaleString("en-US", { timeZone: "America/Chicago", dateStyle: "medium", timeStyle: "short" }) + " (Central) at piersondigitalmarketing.com/onboarding",
  ];
  for (const s of SECTIONS) {
    lines.push("", "== " + s.title.toUpperCase() + " ==");
    for (const f of s.fields) {
      if (!isShown(f, values)) continue;
      const v = values[f.name];
      let out;
      if (f.type === "access") {
        out = v && v.status ? v.status + (v.detail ? " · " + v.detail : "") : "";
      } else if (f.type === "checkboxes") {
        out = Array.isArray(v) ? v.join(", ") : "";
      } else {
        out = typeof v === "string" ? v.trim() : "";
      }
      if (f.type === "textarea" && out.includes("\n")) out = "\n  " + out.split("\n").filter(Boolean).join("\n  ");
      lines.push(f.label + ": " + (out || "—"));
    }
  }
  return lines.join("\n");
}
