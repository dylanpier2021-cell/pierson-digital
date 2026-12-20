import { AuditLanding } from "@/components/pages/Landing";

export const metadata = {
  title: "Free Marketing Audit on Video for Local Service Businesses",
  description: "Free marketing audit from Pierson Digital. We review your Google listing, website, ads and reviews, then send you a short video of what we found and what to fix first.",
  alternates: { canonical: "/marketing-audit" },
};

export default function Page() {
  return <AuditLanding />;
}
