import ClientOnly from "@/components/ClientOnly";
import ChampaignPage from "@/components/pages/Champaign";
import { PHOTOS, ALL_TOWNS, CHAMPAIGN_FAQ } from "@/components/champaign.data";

const TITLE = "Digital Marketing Agency in Champaign, IL | Champaign County SEO, Ads & Websites | Pierson Digital";
const DESCRIPTION =
  "Champaign-based digital marketing agency serving Champaign, Urbana, Savoy, Mahomet, Rantoul, and all of Champaign County. Local SEO, Meta Ads, custom websites, and CRM automation. No contracts.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/champaign" },
  keywords: [
    "digital marketing agency Champaign IL", "Champaign SEO", "SEO Champaign Illinois", "Urbana marketing agency",
    "Champaign County marketing", "web design Champaign IL", "Facebook ads Champaign", "local SEO Champaign-Urbana",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/champaign",
    images: [{ url: PHOTOS.virginiaTheatre.src, alt: PHOTOS.virginiaTheatre.alt }],
  },
};

const SITE = "https://piersondigitalmarketing.com";

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE}/#business`,
    name: "Pierson Digital",
    url: `${SITE}/champaign`,
    image: `${SITE}${PHOTOS.virginiaTheatre.src}`,
    description: DESCRIPTION,
    email: "hello@piersondigitalmarketing.com",
    priceRange: "$$",
    address: { "@type": "PostalAddress", addressLocality: "Champaign", addressRegion: "IL", addressCountry: "US" },
    geo: { "@type": "GeoCoordinates", latitude: 40.1164, longitude: -88.2434 },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Champaign County, Illinois" },
      ...ALL_TOWNS.map((t) => ({ "@type": "City", name: `${t}, IL` })),
    ],
    knowsAbout: ["Local SEO", "Meta Ads", "Web design", "CRM automation"],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CHAMPAIGN_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Champaign County", item: `${SITE}/champaign` },
    ],
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ClientOnly>
        <ChampaignPage />
      </ClientOnly>
    </>
  );
}
