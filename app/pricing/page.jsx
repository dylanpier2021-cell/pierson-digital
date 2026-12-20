import ClientOnly from "@/components/ClientOnly";
import Pricing from "@/components/pages/Pricing";

export const metadata = {
  title: "Pricing — SEO, Meta Ads, Websites & CRM Plans",
  description: "Pricing for SEO, Meta Ads, custom websites, and CRM & automation from Pierson Digital. We go over pricing on a call and build a 3, 6 or 12-month plan that fits your business.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return (
    <ClientOnly>
      <Pricing />
    </ClientOnly>
  );
}
