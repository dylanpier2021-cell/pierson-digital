import { PlaybookThanks } from "@/components/pages/Thanks";

export const metadata = {
  title: "Your Lead Leak Playbook",
  description: "Your free Lead Leak Playbook from Pierson Digital.",
  alternates: { canonical: "/playbook/thanks" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PlaybookThanks />;
}
