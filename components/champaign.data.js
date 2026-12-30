// Champaign County — shared local data for /champaign and the home page.
// Photos are from Wikimedia Commons (free licenses). CC BY / CC BY-SA require
// attribution, so every photo used anywhere must keep its credit here and the
// <PhotoCredits /> list must stay on the pages that show them.
const BASE = "/assets/champaign";

export const PHOTOS = {
  virginiaTheatre: {
    src: `${BASE}/virginia-theatre.jpg`,
    alt: "The Virginia Theatre marquee on Park Street in downtown Champaign at dusk",
    caption: "Virginia Theatre · Downtown Champaign",
    credit: "Killivalavan Solai", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Virginia_Theatre_-_during_sunset1.jpg",
  },
  neilStreet: {
    src: `${BASE}/downtown-neil-street.jpg`,
    alt: "Storefronts and street trees along Neil Street in downtown Champaign",
    caption: "Neil Street · Downtown Champaign",
    credit: "Beyond My Ken", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Neil_Street_Downtown_Champaign_Illinois.jpg",
  },
  greenStreet: {
    src: `${BASE}/green-street.jpg`,
    alt: "Green Street in Campustown, Champaign, at sunset with high-rise apartments on both sides",
    caption: "Green Street · Campustown",
    credit: "Pwojdacz", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:GreenStreetCampustownChampaignIllinois.JPG",
  },
  fountain: {
    src: `${BASE}/downtown-fountain.jpg`,
    alt: "The historic downtown fountain in Champaign, Illinois",
    caption: "Downtown fountain · Champaign",
    credit: "Jdmeyer1", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Downtown_Fountain,_Champaign,_Illinois.jpg",
  },
  illinoisTerminal: {
    src: `${BASE}/illinois-terminal.jpg`,
    alt: "Illinois Terminal, the downtown Champaign transit center",
    caption: "Illinois Terminal · Champaign",
    credit: "Beyond My Ken", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Illinois_Terminal_Champaign_Illinois.jpg",
  },
  urbanaCourthouse: {
    src: `${BASE}/urbana-courthouse.jpg`,
    alt: "The red-brick Champaign County Courthouse in downtown Urbana",
    caption: "Champaign County Courthouse · Urbana",
    credit: "Jim Roberts", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Downtown_Urbana_Historic_District_(Champaign_County_Courthouse).jpg",
  },
  urbanaMain: {
    src: `${BASE}/urbana-main-street.jpg`,
    alt: "East Main Street at Broadway Avenue in downtown Urbana at sunset",
    caption: "Main & Broadway · Downtown Urbana",
    credit: "Daniel Schwen", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:East_Main_Street_at_Broadway_Avenue_Urbana,_IL_sunset.jpg",
  },
  almaMater: {
    src: `${BASE}/alma-mater.jpg`,
    alt: "The Alma Mater statue in front of Altgeld Hall at the University of Illinois",
    caption: "Alma Mater · University of Illinois",
    credit: "Daniel Schwen", license: "Public domain",
    href: "https://commons.wikimedia.org/wiki/File:Alma_Mater,_Lorado_Taft.jpg",
  },
  foellinger: {
    src: `${BASE}/foellinger.jpg`,
    alt: "Foellinger Auditorium at the south end of the Main Quad, University of Illinois",
    caption: "Foellinger Auditorium · Main Quad",
    credit: "Beyond My Ken", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Foellinger_Auditorium_University_of_Illinois_at_Urbana-Champaign_from_mid-quad.jpg",
  },
  stadium: {
    src: `${BASE}/memorial-stadium.jpg`,
    alt: "Aerial view of Memorial Stadium and State Farm Center in Champaign",
    caption: "Memorial Stadium & State Farm Center",
    credit: "Lectrician2", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Memorial_Stadium,_Smith_Football_Performance_Center_and_State_Farm_Center,_University_of_Illinois.jpg",
  },
  researchPark: {
    src: `${BASE}/research-park.jpg`,
    alt: "Aerial view of the University of Illinois Research Park and its pond in south Champaign",
    caption: "U of I Research Park · South Champaign",
    credit: "University of Illinois Research Park", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:University_of_Illinois_Research_Park_Aerial_View_2017.jpg",
  },
  savoy: {
    src: `${BASE}/savoy-sign.jpg`,
    alt: "Wooden 'Welcome to Savoy' sign on US-45 in Savoy, Illinois",
    caption: "Welcome to Savoy",
    credit: "Skvader", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Savoy,_Illinois_welcome_sign.jpg",
  },
  mahomet: {
    src: `${BASE}/lake-of-the-woods.jpg`,
    alt: "Lake of the Woods in Mahomet, Illinois, on a clear summer day",
    caption: "Lake of the Woods · Mahomet",
    credit: "Dual Freq", license: "CC BY 2.5",
    href: "https://commons.wikimedia.org/wiki/File:Lake_of_the_Woods_Mahomet_Illinois.jpg",
  },
  farmRoad: {
    src: `${BASE}/farm-road.jpg`,
    alt: "A country road between cornfields in rural Champaign County",
    caption: "Farm road · Rural Champaign County",
    credit: "Daniel Schwen", license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Farm_road,_Champaign_County.jpg",
  },
  grainElevator: {
    src: `${BASE}/grain-elevator.jpg`,
    alt: "A grain elevator and steel bins in rural Champaign County",
    caption: "Grain elevator · Rural Champaign County",
    credit: "Dual Freq", license: "CC BY 2.5",
    href: "https://commons.wikimedia.org/wiki/File:Rural_Champaign_County_grain_elevator.jpg",
  },
};

// Featured communities (photo cards), then every other town in the county.
export const FEATURED_TOWNS = [
  { name: "Champaign", photo: "neilStreet", blurb: "Downtown, Campustown, North Prospect, and the Research Park corridor. Where we started." },
  { name: "Urbana", photo: "urbanaCourthouse", blurb: "The county seat: downtown Urbana, Lincoln Square, and the east side of campus." },
  { name: "Savoy", photo: "savoy", blurb: "Fast-growing neighborhoods and new businesses along the US-45 corridor." },
  { name: "Mahomet", photo: "mahomet", blurb: "Family-run shops, trades, and service businesses on the west side of the county." },
  { name: "Campustown", photo: "greenStreet", blurb: "Restaurants, retail, and student housing fighting for 50,000+ students' attention." },
  { name: "Rural Champaign County", photo: "grainElevator", blurb: "Ag, equipment, and trade businesses that customers find by searching." },
];

export const MORE_TOWNS = [
  "Rantoul", "St. Joseph", "Tolono", "Fisher", "Thomasboro", "Philo", "Sidney",
  "Ogden", "Homer", "Gifford", "Ludlow", "Pesotum", "Sadorus", "Ivesdale",
  "Broadlands", "Longview", "Royal", "Foosland", "Bondville", "Seymour", "Penfield", "Dewey",
];

export const ALL_TOWNS = [...FEATURED_TOWNS.filter((t) => t.name !== "Campustown" && t.name !== "Rural Champaign County").map((t) => t.name), ...MORE_TOWNS];

// Local FAQ — rendered on /champaign and emitted as FAQPage schema.
export const CHAMPAIGN_FAQ = [
  { q: "Is Pierson Digital actually based in Champaign?", a: "Yes. Pierson Digital is headquartered in Champaign, Illinois. Champaign County is home, and it's where we focus. We also work with businesses in other states." },
  { q: "Which Champaign County towns do you serve?", a: "All of them: Champaign, Urbana, Savoy, Mahomet, Rantoul, St. Joseph, Tolono, Fisher, Thomasboro, Philo, Sidney, Ogden, Homer, Gifford, Ludlow, Pesotum, Sadorus, Ivesdale, Broadlands, and the rural areas in between, as well as nearby communities like Monticello and Danville." },
  { q: "How much does marketing cost for a Champaign business?", a: "We go over pricing in person, because every business needs something a little different. Come in, tell us about your business, and we'll put together a plan and a price that fits. Month one is a paid trial, and if it goes well we keep going for 12 months." },
  { q: "How long does local SEO take in Champaign-Urbana?", a: "Longer than ads. Google's own advice is to give SEO four months to a year. Your Google listing is the quickest part to fix, so we start there. You get a rankings report every month, and ads and follow-up work while SEO builds." },
  { q: "Do you work with student-focused businesses around campus?", a: "Yes. Restaurants, retail, student housing, and services near the University of Illinois have a different calendar than the rest of the county, and we plan campaigns around move-in, game days, and the summer slowdown." },
];
