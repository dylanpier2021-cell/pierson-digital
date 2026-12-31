// The three states where we have an office. Each page has its own facts, order
// and words. Add a state here only when there is something true and local to
// say about it. Every rule and date carries its source and the day it was read.
const READ = "Read Dec 31, 2026";

export const STATE_PAGES = {
  texas: {
    eyebrow: "Digital marketing agency in Texas",
    h1: "Be ready before the heat, the hail and the rush.",
    sub: "We run ads, Google, websites and follow-up for home-service owners in Dallas, Fort Worth, Houston, San Antonio and Austin. One team, from the first search to the job on your calendar.",
    season: {
      t: "Texas doesn't slow down. It changes jobs.",
      d: "Ads that say the same thing all year miss half of it. Here is what we'd move, and when, around Dallas and Fort Worth.",
      rows: [
        ["Spring", "Storms peak in spring, and large hail comes nearly every year.", "Roofing, gutters, tree work, junk hauling. The storm page and the ad are written in winter, so they go on the day it hits."],
        ["July and August", "The hottest months, with highs in the 90s and often near 100.", "AC first. For everyone else, early and evening slots go in the ad."],
        ["Mid-November to mid-March", "Freeze season. The first freeze averages November 22, the last March 12.", "Pipes, heaters and insulation. Lawn and cleaning crews sell next year's plan."],
      ],
      src: { href: "https://weather.gov/fwd/dfw_narrative", t: "National Weather Service, Fort Worth" },
    },
    rules: {
      t: "In Texas, your license number belongs in the ad.",
      d: "It's one of the first things we check on an owner's ads and website. A missing number is quick to fix.",
      items: [
        { k: "Heating and air", d: "Ads that ask for business must carry the license number. A sign at your own shop doesn't need it.", href: "https://www.law.cornell.edu/regulations/texas/16-Tex-Admin-Code-SS-75-71", s: "16 TAC 75.71" },
        { k: "Electrical", d: "Your name and license number go in the ad, and on your business card.", href: "https://regulations.justia.com/states/texas/title-16/part-4/chapter-73/section-73-51", s: "16 TAC 73.51" },
        { k: "Plumbing", d: "The master plumber's number goes in every ad, flyer and coupon. On both sides of each service truck, it's at least two inches tall.", href: "https://www.law.cornell.edu/regulations/texas/22-Tex-Admin-Code-SS-367-10", s: "22 TAC 367.10" },
      ],
      note: `${READ}. Rules change, and some ads are exempt, so check yours with the state.`,
    },
    first: {
      t: "Where we'd start with you.",
      items: [
        ["Pick your side of the metro", "Dallas and Fort Worth are two markets with a long drive between them. We aim ads and pages at the towns you'll really drive to."],
        ["Answer the first call", "A storm sends everybody the same calls on the same day. A text goes out to every call you miss, while you're on a roof."],
        ["Show the work", "Short videos of real jobs, with the town named. They run as ads and sit on your Google listing."],
      ],
    },
    faq: [
      { q: "Do you only work in Dallas?", a: "No. Our Texas team is in Dallas, and we work with owners across the state, including Fort Worth, Houston, San Antonio and Austin. Calls and reports happen online." },
      { q: "Should a Texas roofer run ads all year?", a: "Keep a small budget on all year, so your ads and page are already approved and tested. Raise it when storms come. Starting from nothing the day after hail is the slow way." },
      { q: "Can you put my license number on everything?", a: "Yes. We put it on the website, the ads and your Google listing where it fits. You tell us the number and we show you each place before it goes up." },
    ],
  },
  illinois: {
    eyebrow: "Digital marketing agency in Illinois",
    h1: "Your season is short. Fill it early.",
    sub: "Champaign is our home office. We run ads, Google, websites and follow-up for home-service owners here and across Illinois, from Rockford and the Chicago suburbs down through the middle of the state.",
    season: {
      t: "About six months between freezes.",
      d: "In central Illinois, the last freeze usually comes around mid-April and the first one around mid-October. So the winter is when next summer gets sold.",
      rows: [
        ["January to March", "People plan. Few of them call.", "Past customers get a text about spring. Ads and pages get built and tested while clicks are quiet."],
        ["Mid-April to June", "Everybody calls at once.", "Follow-up matters most here. The quote you send tonight loses to the one sent at lunch."],
        ["July to mid-October", "The last good weeks for outside work.", "Paint, concrete, roofs and patios. The ad says how many weeks are left, only if it's true."],
        ["Mid-October to December", "Inside work, heat and snow.", "Furnaces, remodels, snow contracts. Reviews from the summer's jobs get asked for now."],
      ],
      src: { href: "https://www.weather.gov/ilx/last-freeze", t: "National Weather Service, Lincoln IL" },
    },
    rules: {
      t: "Roofing in Illinois? Two things go in every ad.",
      d: "State law asks licensed roofers to put their license number and the licensee's name in ads, and on every contract and bid.",
      items: [
        { k: "On your website and ads", d: "The number and the name, as they read on the license. The footer covers every page at once.", href: "https://www.ilga.gov/Documents/legislation/ilcs/documents/022503350K5.htm", s: "225 ILCS 335/5" },
        { k: "On your quotes", d: "The same two things. We set them once in your quote template, so nobody has to remember.", href: "https://www.ilga.gov/Documents/legislation/ilcs/documents/022503350K5.htm", s: "225 ILCS 335/5" },
      ],
      note: `${READ}. Other trades have rules of their own, so check yours with the state.`,
    },
    first: {
      t: "Close enough to sit down.",
      items: [
        ["In Champaign County", "We can meet at your shop, in Champaign, Urbana, Savoy, Mahomet or Rantoul."],
        ["In a town next door", "Danville, Decatur, Bloomington and Springfield are each their own market. Each one gets its own page and its own ads, never a copy."],
        ["Around Chicago", "You're up against big names there. We pick two or three suburbs you can win first, then add the next."],
      ],
    },
    faq: [
      { q: "Can we meet in person?", a: "Yes, around Champaign County. Everywhere else in Illinois we meet on a video call, and you still have one person to talk to." },
      { q: "When should I start ads for spring?", a: "January or February. The page, the ads and the follow-up get tested while it's quiet, so April isn't spent fixing things." },
      { q: "I'm in a small town. Is there enough work to advertise?", a: "Often yes, and it can cost less, because fewer companies are bidding. We look at how many people live within your drive first, and tell you if it isn't enough." },
    ],
  },
  tennessee: {
    eyebrow: "Digital marketing agency in Tennessee",
    h1: "Look like the safe choice before they call.",
    sub: "Tennessee tells homeowners to check a contractor before they sign. We build the website, Google listing, ads and follow-up that hold up when they do, in Nashville, Murfreesboro, Clarksville, Knoxville, Chattanooga and Memphis.",
    rules: {
      t: "Know which license your price needs.",
      d: "The state sorts home projects by price. Homeowners are told to look you up, so your site should answer before they ask.",
      items: [
        { k: "$3,000 to $24,999", d: "Home improvement work needs a license in nine counties: Bradley, Davidson, Hamilton, Haywood, Knox, Marion, Robertson, Rutherford and Shelby. It covers roofing, painting, fences and landscaping too.", href: "https://www.tn.gov/commerce/regboards/contractors/license/get/home-improvement.html", s: "Tennessee contractors board" },
        { k: "$25,000 and up", d: "A contractor license comes first, before you bid or even talk price.", href: "https://www.tn.gov/commerce/regboards/contractors/license/get/contractor.html", s: "Tennessee contractors board" },
        { k: "\"Licensed, bonded and insured\"", d: "The board warns homeowners that this line may only mean a county business license. Say which license you hold, with the number.", href: "https://www.tn.gov/commerce/regboards/contractors/consumer/tips", s: "Tips for hiring a contractor" },
      ],
      note: `${READ}. Rules change, so check yours with the board.`,
    },
    season: {
      t: "Nashville gets about seven months to work outside.",
      d: "The odds of a freeze drop to even by April 6 and climb back to even by October 28. That is 204 days, and the calendar should be full before they start.",
      rows: [
        ["February and March", "Homeowners start to plan.", "Your page, reviews and ads are ready. Past customers hear from you first."],
        ["April to October", "The outside season.", "Ads for the jobs you want most, not every job. Photos from each one go on your Google listing the same week."],
        ["November to January", "Inside work and next year's bookings.", "Remodels, floors, heat. Every quote that went quiet since spring gets one more message."],
      ],
      src: { href: "https://www.weather.gov/media/ohx/PDF/frostfreezeprobs.pdf", t: "National Weather Service, Nashville" },
    },
    first: {
      t: "What a careful homeowner sees first.",
      items: [
        ["Your Google listing", "The right name, real photos and a reply under each review."],
        ["Your website", "Your license, your towns and one clear way to ask for a quote."],
        ["Your reply", "A text back within a minute, even at 8 at night. It's often the first proof that you'll show up."],
      ],
    },
    faq: [
      { q: "Do you work outside Nashville?", a: "Yes. Our Tennessee team is in Nashville, and we work with owners across the state, from Memphis to Knoxville." },
      { q: "Should my license number be on my website?", a: "It helps. The state tells homeowners to look up a contractor's license before they hire. A number on the page saves them a step and tells them you expect the question." },
      { q: "I only do small jobs. Do I need all of this?", a: "Start with the Google listing and a text back for missed calls. Those two help a small shop first. Ads come after they work." },
    ],
  },
};
