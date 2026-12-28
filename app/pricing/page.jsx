import ClientOnly from "@/components/ClientOnly";
import Pricing from "@/components/pages/Pricing";

export const metadata = {
  title: "Pricing — SEO, Meta Ads, Websites & CRM Plans",
  description: "Pricing for SEO, Meta Ads, custom websites, and CRM & automation from Pierson Digital. We go over pricing on a call and build a plan that fits your business. It starts with a paid one-month trial.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return (
    <ClientOnly>
      <Pricing />
    </ClientOnly>
  );
}
