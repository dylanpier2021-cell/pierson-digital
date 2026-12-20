import { AuditThanks } from "@/components/pages/Thanks";

export const metadata = {
  title: "Your audit is on its way",
  description: "Your free marketing audit from Pierson Digital is in the queue.",
  alternates: { canonical: "/marketing-audit/thanks" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AuditThanks />;
}
