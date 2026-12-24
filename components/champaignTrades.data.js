// Champaign trade pages: /champaign/<slug>. One page per trade we target, each
// with its own content (searches, local timing, leaks, plan, FAQ) so no page is
// a copy with the trade swapped. Not linked from the footer on purpose: they're
// reached from the /champaign page and the sitemap.
// Keep claims factual: no invented clients, reviews, results or local numbers.

export const CHAMPAIGN_TRADES = [
  {
    slug: "plumbing-marketing",
    label: "Plumbers",
    trade: "plumbing",
    type: "HVAC, plumbing or electrical",
    title: "Marketing for Plumbers in Champaign, IL | SEO, Google Ads & Lead Follow-Up",
    description: "Digital marketing for plumbers in Champaign-Urbana: Google Maps and local SEO, Google Ads for emergency calls, and missed-call text-back so after-hours calls don't go to the next plumber.",
    h1: "Marketing for plumbers in Champaign: win the emergency call.",
    sub: "When a pipe bursts in January, the homeowner calls whoever shows up first on Google Maps and answers. We get you into that spot and make sure nobody hits voicemail.",
    searches: ["emergency plumber Champaign", "plumber near me Urbana", "water heater repair Savoy", "frozen pipe repair Champaign IL", "drain cleaning Mahomet"],
    timing: {
      t: "Winter is when the phone rings, and when it's missed.",
      d: "Central Illinois cold snaps bring frozen and burst pipes, failed water heaters and sewer backups, often at night or on weekends. Older homes near campus and in Urbana's established neighborhoods add steady repipe and drain work. Your marketing has to be strongest exactly when you're busiest and least able to pick up the phone.",
    },
    leaks: [
      { t: "After-hours calls go to voicemail.", d: "Emergency callers don't leave messages. They call the next listing. An instant text-back holds the job until you can call back." },
      { t: "Your Maps listing is thin.", d: "Emergency searches are decided in the map pack: hours, photos, reviews and service areas like Urbana, Savoy and Mahomet all count." },
      { t: "Ads run all day for every search.", d: "Budget spent on 'how to fix a leaky faucet' is budget not spent on 'emergency plumber near me' at 11pm." },
    ],
    plan: [
      { k: "Get found", d: "Google Business Profile built out for emergency service, with real job photos, every town you cover and a steady flow of new reviews." },
      { k: "Paid search for urgent jobs", d: "Google Ads aimed at emergency and repair searches in your service area, scheduled around when you can actually take the job." },
      { k: "Never miss the call", d: "Missed-call text-back, a booking link and follow-up for quotes like water heater replacements that need a second touch." },
    ],
    faq: [
      { q: "Should a plumber in Champaign run Facebook ads?", a: "For emergencies, Google search and Maps usually come first, because people search when something breaks. Facebook works better for planned work like water heater replacements, repipes and maintenance plans." },
      { q: "Can you target only the towns we serve?", a: "Yes. Ads and your Google listing can be set to Champaign, Urbana, Savoy, Mahomet or any area you choose, so you don't pay for calls you can't take." },
      { q: "What if we can't answer calls at night?", a: "Missed-call text-back replies within seconds with your name and a way to book, so the caller has a reason not to try the next plumber." },
    ],
  },
  {
    slug: "hvac-marketing",
    label: "HVAC companies",
    trade: "HVAC",
    type: "HVAC, plumbing or electrical",
    title: "Marketing for HVAC Companies in Champaign, IL | SEO, Ads & Maintenance Plans",
    description: "Digital marketing for HVAC contractors in Champaign-Urbana: local SEO for no-heat and no-AC searches, seasonal Google and Meta ads, and follow-up that turns tune-ups into maintenance plans.",
    h1: "HVAC marketing for Champaign: busy in both seasons, not just the bad weeks.",
    sub: "Furnace calls in January and AC calls in July take care of themselves. We help you fill spring and fall with tune-ups, replacements and maintenance plans.",
    searches: ["furnace repair Champaign", "AC repair Urbana IL", "HVAC company near me", "furnace replacement Champaign County", "heat pump installer Champaign"],
    timing: {
      t: "Two peaks and two quiet seasons.",
      d: "Champaign gets real winters and humid summers, so no-heat and no-AC calls spike with the weather. The money in between is planned work: replacements, heat pumps and tune-ups. That work is won by staying in front of homeowners before the first cold or hot week.",
    },
    leaks: [
      { t: "Peak-week calls you can't answer.", d: "On the first freezing night everyone calls at once. Calls that hit voicemail are booked by someone else." },
      { t: "Quotes with no follow-up.", d: "A $9,000 replacement quote rarely closes on the first visit. Without follow-up, it closes with whoever calls back." },
      { t: "No reason to call in the off-season.", d: "Without tune-up offers and reminders, spring and fall stay slow while your techs wait for the weather." },
    ],
    plan: [
      { k: "Show up for urgent searches", d: "Maps and local SEO for furnace, AC and heat pump searches across Champaign County." },
      { k: "Seasonal campaigns", d: "Google and Meta ads that switch between repair, tune-up and replacement offers with the season." },
      { k: "Follow-up that closes", d: "Automatic follow-up on open quotes, tune-up reminders and review requests after every visit." },
    ],
    faq: [
      { q: "When should an HVAC company in Champaign start ads?", a: "Ahead of the season: tune-up offers in early fall and early spring, so you're booked before the first cold or hot week rather than reacting to it." },
      { q: "Do you help sell maintenance plans?", a: "Yes. We set up the offer page, reminders and follow-up so tune-up customers are asked to join a plan, and members get reminded when it's time." },
      { q: "Is Meta or Google better for HVAC?", a: "Google catches people with a broken system right now. Meta reaches homeowners before they need you, which suits tune-ups and replacements. Most HVAC companies need both." },
    ],
  },
  {
    slug: "roofing-marketing",
    label: "Roofers",
    trade: "roofing",
    type: "Roofing",
    title: "Marketing for Roofers in Champaign, IL | Roofing SEO, Ads & Lead Follow-Up",
    description: "Digital marketing for roofing contractors in Champaign-Urbana: local SEO, storm-season ads, inspection booking and follow-up on estimates, built for how homeowners choose a roofer.",
    h1: "Roofing marketing for Champaign: be the roofer they trust after the storm.",
    sub: "After a hailstorm every homeowner on the block is choosing a roofer the same week. Reviews, photos and a fast reply decide who gets the inspection.",
    searches: ["roofer Champaign IL", "roof repair Urbana", "hail damage roof inspection Champaign", "roof replacement near me", "storm damage roofer Champaign County"],
    timing: {
      t: "Storm season decides the year.",
      d: "Central Illinois gets spring and summer storms with wind and hail. After one, homeowners search, compare reviews and book inspections fast, and out-of-town crews show up too. A local roofer with real photos, strong reviews and a quick reply has the edge, if they're visible that week.",
    },
    leaks: [
      { t: "Slow replies after a storm.", d: "Homeowners book the first credible roofer who answers. A same-hour reply wins inspections you'd otherwise lose." },
      { t: "Estimates that go quiet.", d: "Replacements involve insurance and big decisions. Without follow-up, homeowners drift to whoever keeps in touch." },
      { t: "Not enough proof.", d: "Few reviews and no job photos make a local roofer look the same as the storm chasers." },
    ],
    plan: [
      { k: "Look like the local choice", d: "Google listing with real roof photos, steady new reviews and pages for the towns you work in." },
      { k: "Storm-ready ads", d: "Google and Meta campaigns ready to switch on after a storm, aimed at the areas that were hit." },
      { k: "Inspection to signed job", d: "Instant replies, online inspection booking and follow-up through the insurance process." },
    ],
    faq: [
      { q: "How do roofers in Champaign stand out from storm chasers?", a: "Local proof: reviews from nearby homeowners, photos of local jobs, a real address and a fast, professional reply. We build all four into your listing, site and follow-up." },
      { q: "Can ads run only after a storm?", a: "Yes. Campaigns can be built ahead of time and switched on for the affected towns within hours of a storm." },
      { q: "Do you help with roof replacement leads, not just repairs?", a: "Yes. Replacement buyers research longer, so we combine search ads with Meta ads, before-and-after content and follow-up that stays in touch until they decide." },
    ],
  },
  {
    slug: "electrician-marketing",
    label: "Electricians",
    trade: "electrical",
    type: "HVAC, plumbing or electrical",
    title: "Marketing for Electricians in Champaign, IL | SEO, Google Ads & Websites",
    description: "Digital marketing for electricians in Champaign-Urbana: local SEO, Google Ads for service calls, and lead pages for panel upgrades, EV chargers, generators and remodel wiring.",
    h1: "Marketing for electricians in Champaign: more of the jobs worth driving to.",
    sub: "Service calls keep the lights on. Panel upgrades, EV chargers and generators grow the business. We market both, to the right homeowners.",
    searches: ["electrician Champaign IL", "electrician near me Urbana", "panel upgrade Champaign", "EV charger installation Champaign", "generator installer Champaign County"],
    timing: {
      t: "Steady demand, with bigger jobs to go after.",
      d: "Older homes in Champaign and Urbana mean panel upgrades and rewiring, storms bring generator interest, and more homeowners are adding EV chargers. These higher-value jobs are planned purchases: people research first, so they need to find you before they need you.",
    },
    leaks: [
      { t: "One page for every service.", d: "Someone searching for an EV charger install lands on a generic homepage and leaves. Each big job needs its own page." },
      { t: "Small jobs crowd out big ones.", d: "Without targeting, your phone fills with quick fixes while panel and generator jobs go elsewhere." },
      { t: "Bids without follow-up.", d: "A panel upgrade or generator quote often needs two or three touches before the homeowner says yes." },
    ],
    plan: [
      { k: "Pages for the jobs you want", d: "Dedicated pages and Google ads for panel upgrades, EV chargers, generators and remodel wiring." },
      { k: "Local visibility", d: "Google Business Profile and local SEO for Champaign, Urbana and the towns you cover." },
      { k: "Follow-up on bids", d: "Automatic follow-up on open quotes and review requests after each job." },
    ],
    faq: [
      { q: "What marketing works best for electricians in Champaign?", a: "Google Maps and search for service calls, plus dedicated pages and ads for the higher-value jobs you want more of, like panel upgrades and EV chargers." },
      { q: "Can you help us get more commercial work?", a: "Yes, with separate pages and campaigns aimed at property managers and businesses, kept apart from your residential marketing." },
      { q: "Do we need a new website?", a: "Only if your current site can't support a page per service and a fast way to call or book. We'll tell you honestly in the free audit." },
    ],
  },
  {
    slug: "landscaping-marketing",
    label: "Landscapers",
    trade: "landscaping",
    type: "Landscaping or lawn care",
    title: "Marketing for Landscapers in Champaign, IL | Lawn Care SEO, Meta Ads & Follow-Up",
    description: "Digital marketing for landscaping and lawn care companies in Champaign-Urbana: spring booking campaigns, Meta ads with your real work, local SEO and follow-up that fills your route.",
    h1: "Landscaping marketing for Champaign: book the season before it starts.",
    sub: "The companies with full routes in May started marketing in February. We fill your schedule early with recurring lawn care and the bigger design jobs.",
    searches: ["landscaping Champaign IL", "lawn care Urbana", "lawn mowing service near me", "landscape design Champaign", "snow removal Champaign"],
    timing: {
      t: "The season is short, so the booking window is shorter.",
      d: "In Champaign-Urbana, homeowners decide on lawn care and spring projects in late winter and early spring. Miss that window and you're filling gaps all summer. Fall clean-ups and, for some, snow removal can keep revenue coming once mowing ends.",
    },
    leaks: [
      { t: "Marketing starts when the grass does.", d: "By then most homeowners have already booked. Early campaigns lock in recurring customers." },
      { t: "Estimates nobody chases.", d: "Design and hardscape quotes are big decisions. Without follow-up, they go to the company that kept in touch." },
      { t: "Scattered routes.", d: "Leads from all over town cost you drive time. Targeting the neighborhoods you already serve tightens your route." },
    ],
    plan: [
      { k: "Early-season campaigns", d: "Meta ads with your real crews and yards, running before spring to book recurring lawn care." },
      { k: "Show up locally", d: "Google listing and local SEO for lawn care, landscaping and snow removal in your towns." },
      { k: "Follow-up and rebooking", d: "Automatic follow-up on estimates, review requests and reminders to rebook next season." },
    ],
    faq: [
      { q: "When should landscapers in Champaign start advertising?", a: "Late winter. Recurring lawn care is often booked before the first mow, so campaigns starting in February or March beat ones that start in May." },
      { q: "Can you target only certain neighborhoods?", a: "Yes. We can focus ads on the neighborhoods and towns where you already have routes, so new customers are on the way, not across the county." },
      { q: "Do Meta ads work for landscapers?", a: "They work well for showing your work to homeowners nearby, especially with real photos and video of your crews. Google catches people already searching." },
    ],
  },
  {
    slug: "cleaning-marketing",
    label: "Cleaning companies",
    trade: "cleaning",
    type: "Cleaning",
    title: "Marketing for Cleaning Companies in Champaign, IL | SEO, Meta Ads & Booking",
    description: "Digital marketing for house cleaning and move-out cleaning companies in Champaign-Urbana: local SEO, Meta ads, online booking and recurring-client follow-up, including campus move-out season.",
    h1: "Marketing for cleaning companies in Champaign: recurring clients, not one-offs.",
    sub: "One-time cleans pay today. Weekly and biweekly clients build the business. We bring in both and turn the first clean into a standing booking.",
    searches: ["house cleaning Champaign IL", "maid service Urbana", "move out cleaning Champaign", "deep cleaning near me", "apartment cleaning Champaign"],
    timing: {
      t: "Campus move-out is a season of its own.",
      d: "With the University of Illinois, Champaign-Urbana has a large rental market and big move-in and move-out weeks every spring and summer. Landlords, property managers and tenants all need cleaners at once. The rest of the year is won with recurring house cleaning.",
    },
    leaks: [
      { t: "No online booking.", d: "People booking a cleaner want a price range and a time slot, not a phone call during work hours." },
      { t: "First cleans that never repeat.", d: "Without a follow-up offer, a happy one-time client never becomes a weekly one." },
      { t: "Missing the move-out rush.", d: "Property managers book move-out crews early. If you're not in front of them ahead of time, the work is gone." },
    ],
    plan: [
      { k: "Easy to book", d: "A fast site with online booking and clear service options, from standard cleans to move-outs." },
      { k: "Get found and chosen", d: "Google listing, local SEO and Meta ads showing your real team, with steady new reviews." },
      { k: "Turn one-offs into regulars", d: "Automatic follow-up after the first clean with a recurring offer, plus review requests." },
    ],
    faq: [
      { q: "How do cleaning companies in Champaign get more recurring clients?", a: "Make the first booking easy, then follow up right after the first clean with a weekly or biweekly offer. Most recurring clients come from first-time ones who were asked." },
      { q: "Can you help us win property manager and move-out work?", a: "Yes, with a separate page and outreach for landlords and property managers, timed ahead of the campus move-out weeks." },
      { q: "Should we show prices online?", a: "Many cleaners do well with a starting price or range, which filters out bad fits. We'll look at what suits your business in the audit." },
    ],
  },
  {
    slug: "remodeling-marketing",
    label: "Remodelers",
    trade: "remodeling",
    type: "Remodeling",
    title: "Marketing for Remodelers in Champaign, IL | Kitchen & Bath Leads, SEO & Ads",
    description: "Digital marketing for remodeling contractors in Champaign-Urbana: kitchen, bath and basement project pages, Meta and Google ads, and follow-up built for long decisions and high-value jobs.",
    h1: "Remodeling marketing for Champaign: fewer tire-kickers, more signed projects.",
    sub: "Big projects take weeks to decide. We bring in homeowners who are ready to spend, show them your work, and stay in touch until they sign.",
    searches: ["kitchen remodel Champaign IL", "bathroom remodeling Urbana", "basement finishing Champaign", "home remodeling contractor near me", "general contractor Champaign County"],
    timing: {
      t: "Long decisions, high stakes.",
      d: "Kitchen, bath and basement projects are some of the biggest purchases a Champaign homeowner makes. They browse photos for months, get several bids, and pick the contractor they trust most. Your marketing has to build that trust before the first meeting.",
    },
    leaks: [
      { t: "Leads with no budget.", d: "Without qualifying questions, you spend evenings on estimates for people who were only curious." },
      { t: "A portfolio nobody sees.", d: "Your best before-and-afters sit on a phone instead of in front of homeowners planning a project." },
      { t: "Bids that go cold.", d: "Remodels can take months to decide. The contractor who stays in touch is often the one who gets picked." },
    ],
    plan: [
      { k: "Show the work", d: "Project pages for kitchens, baths and basements with your real before-and-afters." },
      { k: "Reach serious homeowners", d: "Meta and Google ads with qualifying questions on budget and timeline, so estimates go to real buyers." },
      { k: "Stay in touch", d: "Long-term follow-up on open bids and review requests after every finished project." },
    ],
    faq: [
      { q: "How do remodelers in Champaign get better leads?", a: "Ask qualifying questions up front (project type, budget range, timeline) and show real finished work. Fewer, better leads beat a full inbox of tire-kickers." },
      { q: "Are Meta ads good for remodeling?", a: "Yes, for showing finished projects to homeowners nearby who are planning one. Google catches the ones already searching for a contractor." },
      { q: "How long until we see signed jobs?", a: "Leads can start within days of launching ads, but remodels take time to decide, so follow-up over weeks matters as much as the ads." },
    ],
  },
  {
    slug: "pressure-washing-marketing",
    label: "Pressure washing companies",
    trade: "pressure washing",
    type: "Other home service",
    title: "Marketing for Pressure Washing in Champaign, IL | Meta Ads, SEO & Booking",
    description: "Digital marketing for pressure washing and exterior cleaning companies in Champaign-Urbana: before-and-after Meta ads, local SEO, quick quotes and add-on offers for gutters and windows.",
    h1: "Pressure washing marketing for Champaign: let the before-and-afters sell.",
    sub: "Nothing sells exterior cleaning like a clean stripe down a dirty driveway. We put your results in front of homeowners nearby and make quoting quick.",
    searches: ["pressure washing Champaign IL", "power washing Urbana", "house washing near me", "driveway cleaning Champaign", "deck cleaning Champaign"],
    timing: {
      t: "A spring-to-fall season.",
      d: "In Central Illinois, exterior cleaning runs from spring thaw through fall. Spring is when homeowners notice a winter's worth of grime on siding, decks and driveways. Adding gutters, windows or holiday lights can keep the crew busy at the edges of the season.",
    },
    leaks: [
      { t: "Hiding your best proof.", d: "Before-and-after photos are your best ad. Kept on your phone, they don't sell anything." },
      { t: "Slow quotes.", d: "Homeowners want a price fast. Quick photo-based or on-site quotes beat a callback next week." },
      { t: "One job per customer.", d: "Without add-ons and a yearly reminder, a customer who loved the result never books again." },
    ],
    plan: [
      { k: "Before-and-after ads", d: "Meta ads built from your real jobs, aimed at homeowners in your service area." },
      { k: "Get found locally", d: "Google listing and local SEO for house washing, driveways, decks and roofs." },
      { k: "Quick quotes, repeat jobs", d: "Fast quote requests, add-on offers and an annual rebooking reminder." },
    ],
    faq: [
      { q: "Do Meta ads work for pressure washing in Champaign?", a: "Yes. Before-and-after video and photos are made for Facebook and Instagram, and they reach homeowners nearby before they think to search." },
      { q: "How do we get repeat customers?", a: "An annual reminder and add-ons like gutter or window cleaning. Exterior cleaning is a yearly need, so most repeat business comes from being remembered." },
      { q: "Can you help with commercial work?", a: "Yes, with a separate page and campaigns for storefronts, property managers and HOAs." },
    ],
  },
];

export const CHAMPAIGN_TRADE_MAP = Object.fromEntries(CHAMPAIGN_TRADES.map((t) => [t.slug, t]));
