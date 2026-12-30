import { notFound } from "next/navigation";
import ChampaignTradePage from "@/components/pages/ChampaignTrade";
import { CHAMPAIGN_TRADES, CHAMPAIGN_TRADE_MAP } from "@/components/champaignTrades.data";
import { FAQS, faqSchema } from "@/components/sectionsLead";

const SITE = "https://piersondigitalmarketing.com";

export const dynamicParams = false;
export function generateStaticParams() {
  return CHAMPAIGN_TRADES.map((t) => ({ trade: t.slug }));
}

export function generateMetadata({ params }) {
  const t = CHAMPAIGN_TRADE_MAP[params.trade];
  if (!t) return {};
  const url = `/champaign/${t.slug}`;
  return {
    title: { absolute: t.title + " | Pierson Digital" },
    description: t.description,
    alternates: { canonical: url },
    openGraph: { images: [{ url: "/assets/share-card.jpg", width: 1200, height: 630, alt: "Pierson Digital. Be the company they call first." }], title: t.title, description: t.description, url },
  };
}

export default function Page({ params }) {
  const t = CHAMPAIGN_TRADE_MAP[params.trade];
  if (!t) notFound();
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Digital marketing for ${t.label.toLowerCase()} in Champaign, IL`,
      serviceType: `Digital marketing for ${t.trade} businesses`,
      description: t.description,
      url: `${SITE}/champaign/${t.slug}`,
      areaServed: { "@type": "City", name: "Champaign", containedInPlace: { "@type": "State", name: "Illinois" } },
      provider: { "@type": "Organization", name: "Pierson Digital", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Champaign, IL", item: `${SITE}/champaign` },
        { "@type": "ListItem", position: 3, name: t.label, item: `${SITE}/champaign/${t.slug}` },
      ],
    },
    faqSchema([...t.faq, ...FAQS]),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ChampaignTradePage t={t} />
    </>
  );
}
