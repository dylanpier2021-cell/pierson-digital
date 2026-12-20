import { CalculatorLanding } from "@/components/pages/Calculator";

export const metadata = {
  title: "Missed-Call Calculator: What Are Missed Calls Costing Your Business?",
  description: "Free calculator for home-service and local businesses. Enter your missed calls, average job value and close rate to see what voicemail costs you a month.",
  alternates: { canonical: "/missed-call-calculator" },
};

export default function Page() {
  return <CalculatorLanding />;
}
