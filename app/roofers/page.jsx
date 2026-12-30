import ClientOnly from "@/components/ClientOnly";
import Roofers from "@/components/pages/Roofers";

export const metadata = {
  title: "Roofing Marketing: Get Found First on Google Maps",
  description:
    "We help roofing companies get found on Google Maps. For roofing companies doing $60k+/month.",
  alternates: { canonical: "/roofers" },
};

export default function Page() {
  return (
    <ClientOnly>
      <Roofers />
    </ClientOnly>
  );
}
