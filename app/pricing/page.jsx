import ClientOnly from "@/components/ClientOnly";
import Pricing from "@/components/pages/Pricing";

export const metadata = {
  title: "Pricing — SEO, Meta Ads, Websites & CRM Plans",
  description: "Pricing for SEO, Meta Ads, custom websites, and CRM & automation from Pierson Digital in Champaign, IL. We go over pricing in person, so come in and we'll build a month-to-month plan that fits your business.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return (
    <ClientOnly>
      <Pricing />
    </ClientOnly>
  );
}
