// Words for the four funnel pages. Change text here and every page changes with it.
// Offer facts live in OFFER once, so the price or length is never different on two pages.
// Anyone can read this file on the live site, so ad plans, texts and numbers don't belong in it.
export const LINE = "Under $15K"; // monthly sales below this get the website check, not the calendar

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

export const FUNNELS = {
  'first-look': {
    name: 'The First Look',
    tag: 'For Champaign-Urbana business owners',
    h1: 'See your new homepage before you spend a dollar.',
    sub: 'We design it before we meet. You see it on Zoom with Dylan, and you keep the design either way.',
    cta: 'Pick my time',
    hero: 'site',
    steps: [
      [ 'Answer four quick questions', 'They take about a minute.' ],
      [ 'Pick a time', 'We design your homepage before it.' ],
      [ 'See it on Zoom', 'Your page now, next to the new one.' ]
    ],
    keepT: 'What you keep',
    keep: [ 'The homepage design', 'The words on it', "The first three things we'd fix" ],
    not: "Building the site, putting it online and running your marketing aren't part of the free design.",
    faq: [
      [ 'Is there a pitch?', 'Yes, a short one at the end. You can say no and keep the design.' ],
      [ 'What if I already have a website?', "Good. You'll see the two side by side." ],
      [ 'Why is it free?', 'Showing you is easier than telling you. Take the design and go, or ask us to do the rest. Either is fine.' ]
    ],
    order: 'questions',
    qs: [
      { key: 'type', q: 'What kind of business do you run?', a: [ 'Home services', 'Cleaning', 'Auto or detailing', 'Restaurant or food', 'Something else' ] },
      { key: 'goal', q: 'What do you want more of in 2027?', a: [ 'More calls', 'Bigger jobs', 'Repeat customers' ] },
      { key: 'revenue', q: 'About how much do you do a month in sales?', a: [ 'Under $15K', '$15K to $30K', '$30K to $80K', 'Over $80K' ] },
      { key: 'owner', q: 'Are you the one who decides on marketing?', a: [ 'Yes', 'Me and a partner', 'No, someone else' ] }
    ],
    formT: 'Where should we send your time?',
    must: 'You can use my photos, logo and reviews to make my design.',
    bookT: 'Pick a time to see it.',
    bookS: "30 minutes on Zoom with Dylan. Pick a day at least two business days out, so there's time to design it.",
    thanksT: "You're in. We start designing.",
    thanks: [
      [ 'Send three photos of your best work', 'Reply to our text or email with them. They go on your new homepage.' ],
      [ 'Tell us the one job you want more of', 'It goes at the top of the page.' ],
      [ 'Bring whoever decides with you', "It's easier to see it once, together." ]
    ]
  },
  'second-opinion': {
    name: 'The Second Opinion',
    tag: 'For owners who already pay for marketing',
    h1: 'Thinking about firing your marketing agency?',
    sub: "Get a second opinion first. We go through your ads, website and Google listing with you, free, and show you what we'd change.",
    cta: 'Get my free audit',
    hero: 'sign',
    steps: [
      [ 'Tell us who you are', 'Your website or Facebook page is enough.' ],
      [ 'Answer four short clips', 'Dylan asks, you tap.' ],
      [ 'Pick a time', '30 minutes on Zoom, on your numbers.' ]
    ],
    keepT: 'What you walk away with',
    keep: [
      "The three things we'd fix first",
      'Where your customers are coming from, as far as your accounts show',
      'Whose name your website, ads and Google listing are in'
    ],
    not: "The audit is free. Fixing what it finds isn't part of it.",
    faq: [
      [ 'What if my agency is doing a good job?', "Then we'll tell you that, and you'll know." ],
      [ 'Do you need my passwords?', 'No. You share your screen, or invite us to look. Never send anyone a password.' ],
      [ 'Is there a pitch?', 'Yes, a short one at the end. You keep the three fixes either way.' ]
    ],
    order: 'details',
    clips: true,
    qs: [
      {
        key: 'revenue',
        q: 'Roughly how much does your business bring in per month?',
        a: [ 'Under $15K', '$15K to $30K', '$30K to $80K', 'Over $80K' ],
        clip: 'q1-revenue-v3'
      },
      {
        key: 'goal',
        q: 'How much more do you want to be making per month?',
        a: [ '$10K more', '$20K more', '$40K more', '$80K more or higher' ],
        clip: 'q2-goal-v3'
      },
      {
        key: 'type',
        q: 'What type of business do you run?',
        a: [ 'Home services', 'Cleaning', 'Auto or detailing', 'Restaurant or food', 'Something else' ],
        clip: 'q3-niche-v3'
      },
      { key: 'owner', q: 'Are you the business owner, the one who makes the call?', a: [ "Yes, that's me", "No, but I'll bring them" ], clip: 'q4-owner-v3' }
    ],
    formT: "Who's the audit for?",
    bookT: 'Pick a time for your audit.',
    bookS: "30 minutes on Zoom with Dylan. Tomorrow is best if it's open.",
    thanksT: "You're booked. Two things before we talk.",
    thanks: [
      [ 'Have your last agency report open', "If you have one. We'll read it together." ],
      [ 'Know what you pay each month', "The agency's fee and the ad spend, as two numbers." ],
      [ 'Bring whoever decides with you', 'So nobody has to retell it.' ]
    ]
  },
  'one-team': {
    name: 'One Team, One Plan',
    tag: 'For owners paying more than one company',
    h1: 'Stop paying four companies to do one job.',
    sub: 'Get your 2027 marketing plan on one page, free. We write it before we meet and go through it with you on Zoom.',
    cta: 'Get my 2027 plan',
    hero: 'strike',
    steps: [
      [ 'Answer five quick questions', 'They take about a minute.' ],
      [ 'Pick a time', 'We write your plan before it.' ],
      [ 'Get it on Zoom', 'You keep the page either way.' ]
    ],
    keepT: "What's on the page",
    keep: [ 'Your sales goal for 2027 and the jobs it takes', 'What to push each season', 'What to fix first, and what to stop paying for' ],
    not: "The plan is free. Doing the work on it isn't part of it.",
    faq: [
      [ 'Can I give the plan to someone else?', "Yes. It's yours." ],
      [ 'Do I have to drop the people I use now?', 'No. The plan shows what each one is for. You decide.' ],
      [ 'Is there a pitch?', 'Yes, a short one at the end. You can say no and keep the plan.' ]
    ],
    order: 'questions',
    qs: [
      { key: 'type', q: 'What kind of business do you run?', a: [ 'Home services', 'Cleaning', 'Auto or detailing', 'Restaurant or food', 'Something else' ] },
      { key: 'vendors', q: 'How many companies or people do you pay for marketing now?', a: [ 'None, I do it', 'One', 'Two', 'Three or more' ] },
      { key: 'goal', q: 'What do you want more of in 2027?', a: [ 'More calls', 'Bigger jobs', 'Repeat customers' ] },
      { key: 'revenue', q: 'About how much do you do a month in sales?', a: [ 'Under $15K', '$15K to $30K', '$30K to $80K', 'Over $80K' ] },
      { key: 'owner', q: 'Are you the one who decides on marketing?', a: [ 'Yes', 'Me and a partner', 'No, someone else' ] }
    ],
    formT: "Who's the plan for?",
    bookT: 'Pick a time to get your plan.',
    bookS: "30 minutes on Zoom with Dylan. Pick a day at least two business days out, so there's time to write it.",
    thanksT: "You're in. We start your plan.",
    thanks: [
      [ 'List everyone you pay for marketing', 'A name and a monthly number for each is plenty.' ],
      [ 'Pick a sales goal for 2027', 'A rough number works.' ],
      [ 'Bring whoever decides with you', 'The plan is easier to agree on once.' ]
    ]
  },
  'phone-test': {
    name: 'The Phone Test',
    tag: 'For trades who are out on jobs all day',
    h1: 'A customer calls you at 2 PM on a Tuesday. Who picks up?',
    sub: "We'll test it, free. We call, fill in your form and message your page, once each, and show you how long every one took.",
    cta: 'Test my business',
    hero: 'phone',
    steps: [
      [ 'Answer four quick questions', 'They take about a minute.' ],
      [ 'Pick a time', 'We run the three tests before it.' ],
      [ 'See your times on Zoom', 'And what would catch each miss.' ]
    ],
    keepT: 'What you get',
    keep: [ 'How long each of the three took to answer', 'What a customer hears, sees or reads', 'One fix for each miss' ],
    not: "The test is free. Setting up the fixes isn't part of it.",
    faq: [
      [ "Will you waste my crew's time?", "No. We say it's a test as soon as someone answers." ],
      [ 'Do you record the call?', 'No. We only write down the time.' ],
      [ 'Is there a pitch?', 'Yes, a short one at the end. You keep your times either way.' ]
    ],
    order: 'questions',
    qs: [
      { key: 'type', q: 'What kind of business do you run?', a: [ 'Home services', 'Cleaning', 'Auto or detailing', 'Restaurant or food', 'Something else' ] },
      { key: 'phone', q: "Who answers when you're on a job?", a: [ 'Me, if I can', 'Someone in the office', 'It goes to voicemail' ] },
      { key: 'revenue', q: 'About how much do you do a month in sales?', a: [ 'Under $15K', '$15K to $30K', '$30K to $80K', 'Over $80K' ] },
      { key: 'owner', q: 'Are you the one who decides on marketing?', a: [ 'Yes', 'Me and a partner', 'No, someone else' ] }
    ],
    formT: 'Which business should we test?',
    must: 'You can call my business, fill in my web form and message my page once each, as a test.',
    bookT: 'Pick a time to see your times.',
    bookS: "30 minutes on Zoom with Dylan. Pick a day at least three business days out, so there's time to run the tests.",
    thanksT: "You're in. The tests start soon.",
    thanks: [
      [ "Don't tell your crew", 'A normal week gives you real times.' ],
      [ 'Think about your average job', "We'll use it to show what one missed call can cost." ],
      [ 'Bring whoever answers the phone', "They'll have the best ideas." ]
    ]
  }
};
