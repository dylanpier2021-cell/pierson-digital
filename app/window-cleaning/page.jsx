import IndustryPage from "@/components/pages/Industry";
import { INDUSTRY_MAP } from "@/components/industries.data";
import { FAQS, faqSchema } from "@/components/sectionsLead";

const industry = INDUSTRY_MAP["window-cleaning"];

export const metadata = {
  title: { absolute: industry.title + " | Pierson Digital" },
  description: industry.description,
  alternates: { canonical: "/window-cleaning" },
  openGraph: { images: [{ url: "/assets/share-card.jpg", width: 1200, height: 630, alt: "Pierson Digital. Be the company they call first." }], title: industry.title, description: industry.description, url: "/window-cleaning" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: industry.title.split(" | ")[0],
  serviceType: "Digital marketing for " + industry.trade + " businesses",
  description: industry.description,
  url: "https://piersondigitalmarketing.com/window-cleaning",
  areaServed: { "@type": "Country", name: "United States" },
  provider: { "@type": "Organization", name: "Pierson Digital", url: "https://piersondigitalmarketing.com" },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, faqSchema(FAQS)]) }} />
      <IndustryPage industry={industry} />
    </>
  );
}
