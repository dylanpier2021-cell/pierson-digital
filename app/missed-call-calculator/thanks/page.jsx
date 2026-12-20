import { CalculatorThanks } from "@/components/pages/Calculator";

export const metadata = {
  title: "Your missed-call number",
  description: "Your missed-call estimate from Pierson Digital.",
  alternates: { canonical: "/missed-call-calculator/thanks" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CalculatorThanks />;
}
