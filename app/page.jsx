import Home from "@/components/pages/Home";
import { FAQS, faqSchema } from "@/components/sectionsLead";
import { HOME_FAQS } from "@/components/sectionsHome";

export const metadata = {
  title: { absolute: "Marketing for Home-Service and Local Businesses | SEO, Ads, Websites and CRM | Pierson Digital" },
  description:
    "Pierson Digital runs SEO, Google and Meta ads, short-form content, websites and CRM follow-up for home-service and local businesses across the US. Start with the free Lead Leak Playbook.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema([...FAQS, ...HOME_FAQS])) }} />
      <Home />
    </>
  );
}
