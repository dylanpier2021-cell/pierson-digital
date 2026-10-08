import ClientOnly from "@/components/ClientOnly";
import Results from "@/components/pages/Results";

export const metadata = {
  title: "Results — Real Growth for Champaign County Businesses",
  description: "Case study: how Pierson Digital got The Gloss Spot, a Champaign, IL detail shop, 100 Meta Ads leads in 30 days at $6.01 each, plus the local SEO and website behind it. Serving businesses across Champaign County.",
  alternates: { canonical: "/results" },
};

export default function Page() {
  return (
    <ClientOnly>
      <Results />
    </ClientOnly>
  );
}
