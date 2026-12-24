import OnboardingPage from "@/components/pages/Onboarding";

// For paying clients only: kept out of search and off the menu and sitemap.
export const metadata = {
  title: "Client onboarding",
  description: "Pierson Digital client onboarding.",
  alternates: { canonical: "/onboarding" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <OnboardingPage />;
}
