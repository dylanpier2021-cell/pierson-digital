// Words for the four funnel pages. Change text here and every page changes with it.
// Offer facts live in OFFER once, so the price or length is never different on two pages.
// Anyone can read this file on the live site, so ad plans, texts and numbers don't belong in it.
export const LINE = "Under $15K"; // monthly sales below this keep the free tool and get the website check, not the hand-made piece

export const OFFER = {
  title: 'If you want us to do all of it',
  lead: 'Give us 30 days. One team does all five:',
  pieces: [
    'Your website, live',
    'Follow-up that texts back missed calls',
    'Your Google listing and search work, started',
    'Content, started with one shoot',
    'Your Facebook and Instagram ads, running'
  ],
  refund: "If we don't finish all five in 30 days, you get your fee back. You send access and photos by day 3. Ad spend isn't refunded.",
  cost: '10% of your monthly revenue, $500 minimum. Ad spend is separate and goes straight to Meta. Month one is a paid trial. If it goes well, we keep going for 12 months, and we read those terms together before you sign.',
  leads: 'No. It depends on your market and your ad budget. We promise the work, in writing.'
};

export const CHECK = [
  'Search your business name. Does your website come up?',
  'Tap the phone number on it. Does it ring the phone you answer?',
  'Can you tell what you do and where, without scrolling?',
  'Are there real photos of your work on the first page?',
  'Are there real customer reviews on the first page?',
  'Fill in your own form. Did the message reach you?',
  "Search PageSpeed Insights, Google's free test, and enter your website. Is your mobile score out of the red?"
];

// How every funnel runs: the free tool on the page (tools.js), then a free piece made for them, then a call only if they want one.
// "days" is how many business days the hand-made piece takes. The page turns it into a real date.
export const FUNNELS = {
  'whos-taking': {
    name: "Who's Taking Your Customers?",
    tag: 'For Champaign-Urbana business owners',
    h1: "Who's taking your customers?",
    sub: "Look yourself up the way a customer does. In a minute you'll see who they call first, and why.",
    made: { t: 'Want it done for you, on three of them?', p: "We'll make you a one-page report: three companies above you, three things each one does that you don't, and the one to fix first. Every line says where we saw it and when.", b: 'Make my report', name: 'report', days: 1 },
    keep: [ 'Three real companies, by name', 'Only what anyone can see: Google, their website and the ads they run', 'The one thing to fix first' ],
    not: "The report is free. Fixing what it finds isn't part of it.",
    faq: [
      [ 'Where do the numbers come from?', 'On this page, from you. In the report, from what we look up by hand, with the date next to it.' ],
      [ 'Will you call my competitors?', 'No. We only look at what they show the public.' ],
      [ 'Is there a catch?', "No. If you like the report, we'd like to do the work. If not, keep it and fix things yourself." ]
    ],
    qs: [ { key: 'revenue', q: 'About how much do you do a month in sales?', a: [ 'Under $15K', '$15K to $30K', '$30K to $80K', 'Over $80K' ] }, { key: 'owner', q: 'Are you the one who decides on marketing?', a: [ 'Yes', 'Me and a partner', 'No, someone else' ] } ],
    formT: 'Where should we send it?',
    wait: [ 'Send the review text to your last five customers', "It's the fastest thing on the list, and it's free." ],
    nextT: 'Want us to fix it for you?',
    bookT: 'Pick a time to talk it through.', bookS: "30 minutes on Zoom with Dylan. You'll have your report before then.",
    thanks: [ [ 'Read the report first', 'Bring the line that bothers you most.' ], [ 'Know your average job', 'We use it to work out what each fix is worth.' ], [ 'Bring whoever decides with you', "It's easier to go through once, together." ] ]
  },
  'first-look': {
    name: 'The First Look',
    tag: 'For Champaign-Urbana business owners',
    h1: 'See your new homepage in 60 seconds.',
    sub: 'Type a few things about your business and watch it come together. Free, and you can use the words today.',
    made: { t: 'Want the real one?', p: "We'll design your full homepage with your photos and your Google reviews, and send you a picture of it. The design is yours to keep.", b: 'Design mine', name: 'homepage design', days: 2 },
    keep: [ 'The full homepage design, as a picture', 'The words on it', "The first three things we'd fix" ],
    not: "Building the site and putting it online isn't part of the free design.",
    faq: [
      [ 'What if I already have a website?', "Good. Put the words on it today, and you'll see the two side by side when the design comes." ],
      [ 'Can I give the design to someone else to build?', "Yes. It's yours." ],
      [ 'Why is it free?', "Showing you is easier than telling you. If you like it, we'd like to build it." ]
    ],
    qs: [ { key: 'revenue', q: 'About how much do you do a month in sales?', a: [ 'Under $15K', '$15K to $30K', '$30K to $80K', 'Over $80K' ] }, { key: 'owner', q: 'Are you the one who decides on marketing?', a: [ 'Yes', 'Me and a partner', 'No, someone else' ] } ],
    formT: 'Where should we send your design?',
    must: 'You can use my photos, logo and reviews to make my design.',
    wait: [ 'Send three photos of your best work', 'Reply to our message with them. They go on your homepage.' ],
    nextT: 'Want us to build it and run the rest?',
    bookT: 'Pick a time to talk it through.', bookS: "30 minutes on Zoom with Dylan. Pick a day at least two business days out, so your design is done first.",
    thanks: [ [ 'Look at the design on your phone', "That's where your customers will see it." ], [ 'Pick the one job you want more of', 'It goes at the top of the page.' ], [ 'Bring whoever decides with you', "It's easier to see it once, together." ] ]
  },
  'phone-test': {
    name: 'The Missed Call',
    tag: 'For trades who are out on jobs all day',
    h1: 'You missed a call. Send this.',
    sub: 'Three texts and a new voicemail, written with your name in them. Copy them and use them on the next call you miss.',
    made: { t: 'Want to know how fast you really answer?', p: "We'll test you like a customer would: one call, one web form, one message. Then we send you the three times and a fix for each miss.", b: 'Test my business', name: 'three times', days: 3 },
    keep: [ 'How long each of the three took to answer', 'What a customer hears, sees or reads', 'One fix for each miss' ],
    not: "The test is free. Setting up a text that sends itself isn't part of it.",
    faq: [
      [ "Will you waste my crew's time?", "No. We say it's a test as soon as someone answers." ],
      [ 'Do you record the call?', 'No. We only write down the time.' ],
      [ 'Can you make the text send by itself?', "Yes. That's part of what we do for clients. The texts on this page are yours to send by hand." ]
    ],
    qs: [ { key: 'phone', q: "Who answers when you're on a job?", a: [ 'Me, if I can', 'Someone in the office', 'It goes to voicemail' ] }, { key: 'revenue', q: 'About how much do you do a month in sales?', a: [ 'Under $15K', '$15K to $30K', '$30K to $80K', 'Over $80K' ] }, { key: 'owner', q: 'Are you the one who decides on marketing?', a: [ 'Yes', 'Me and a partner', 'No, someone else' ] } ],
    formT: 'Which business should we test?',
    must: 'You can call my business, fill in my web form and message my page once each, as a test.',
    wait: [ "Don't tell your crew", 'A normal week gives you real times.' ],
    nextT: 'Want the first text to send itself?',
    bookT: 'Pick a time to talk it through.', bookS: "30 minutes on Zoom with Dylan. Pick a day at least three business days out, so your times are in first.",
    thanks: [ [ 'Look at your three times', 'Bring the worst one.' ], [ 'Know your average job', "We'll use it to show what one missed call can cost." ], [ 'Bring whoever answers the phone', "They'll have the best ideas." ] ]
  },
  'second-opinion': {
    name: 'The Second Opinion',
    tag: 'For owners who already pay for marketing',
    h1: 'What is your marketing really costing you per call?',
    sub: "Add up who you pay and what they've shown you. You get the number, and the exact email to send them today.",
    made: { t: 'Want someone to read their report for you?', p: "Send us the last one. We mark it up in plain words: what it shows, what it leaves out, and the three things we'd fix first. If they're doing a good job, we'll say so.", b: 'Read my report', name: 'marked-up report', days: 1, from: 'within one business day of getting it' },
    keep: [ 'Their report, marked up in plain words', 'What it leaves out', "The three things we'd fix first" ],
    not: "Reading the report is free. Fixing what it finds isn't part of it.",
    faq: [
      [ 'What if my agency is doing a good job?', "Then we'll tell you that, and you'll know." ],
      [ "What if they don't send reports?", "Send us your website instead and we'll look at that and your Google listing." ],
      [ 'Do you need my passwords?', 'No. Never send anyone a password.' ]
    ],
    clips: true,
    qs: [
      { key: 'revenue', q: 'Roughly how much does your business bring in per month?', a: [ 'Under $15K', '$15K to $30K', '$30K to $80K', 'Over $80K' ], clip: 'q1-revenue-v3' },
      { key: 'owner', q: 'Are you the business owner, the one who makes the call?', a: [ "Yes, that's me", "No, but I'll bring them" ], clip: 'q4-owner-v3' }
    ],
    formT: 'Where should we send it back?',
    wait: [ 'Send us their last report', 'Reply to our message with the file or a few photos of it. Black out anything private.' ],
    nextT: 'Want one team to do all of it?',
    bookT: 'Pick a time to talk it through.', bookS: "30 minutes on Zoom with Dylan. You'll have the marked-up report before then.",
    thanks: [ [ 'See what they answered', "Bring your agency's reply to the email, if you have it." ], [ 'Know what you pay each month', 'The fees and the ad spend, as two numbers.' ], [ 'Bring whoever decides with you', 'So nobody has to retell it.' ] ]
  }
};
