import ClientOnly from "@/components/ClientOnly";
import Results from "@/components/pages/Results";

export const metadata = {
  title: "Results: How We Measure and Report Client Results",
  description: "How Pierson Digital measures results for home-service and local businesses: ad spend, leads, cost per lead, booked jobs, rankings and reviews, straight from your own accounts. Plus the businesses we have built for.",
  alternates: { canonical: "/results" },
};

export default function Page() {
  return (
    <ClientOnly>
      <Results />
    </ClientOnly>
  );
}
