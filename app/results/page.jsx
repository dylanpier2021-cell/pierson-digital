import ClientOnly from "@/components/ClientOnly";
import Results from "@/components/pages/Results";

export const metadata = {
  title: "Results: 100 Leads in 30 Days at $6.01 Each for a Detail Shop",
  description: "Case study: how Pierson Digital got The Gloss Spot, a Champaign, IL detail shop, 100 Meta Ads leads in 30 days at $6.01 each, plus the local SEO and website behind it.",
  alternates: { canonical: "/results" },
};

export default function Page() {
  return (
    <ClientOnly>
      <Results />
    </ClientOnly>
  );
}
