import { PlaybookLanding } from "@/components/pages/Landing";

export const metadata = {
  title: "Free Lead Leak Playbook: The 7 Places Local Businesses Lose Customers",
  description: "Free playbook for home-service and local business owners: the 7 places you lose customers (missed calls, slow replies, Google listing, reviews, website, follow-up, ads) and three fixes for each.",
  alternates: { canonical: "/playbook" },
};

export default function Page() {
  return <PlaybookLanding />;
}
