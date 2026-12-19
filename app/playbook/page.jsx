import ClientOnly from "@/components/ClientOnly";
import Playbook from "@/components/pages/Playbook";

export const metadata = {
  title: "Free Lead Leak Playbook for Champaign County Businesses",
  description: "Free playbook from Pierson Digital in Champaign, IL: the 7 places local businesses lose customers (missed calls, slow replies, Google profile, reviews, website, follow-up, ads) and how to fix each one this week.",
  alternates: { canonical: "/playbook" },
};

export default function Page() {
  return (
    <ClientOnly>
      <Playbook />
    </ClientOnly>
  );
}
