// Homepage. Server-rendered: every section is real HTML before any script runs.
import { Layout } from "@/components/shared";
import { LeadHero, TrustStrip, ProofBar, LeakSystem, FreeCards, HowWeWork, WhyItWorks, CaseStudies, ForNotFor, Locations, Guarantee, FaqSection, FinalOptIn } from "@/components/sectionsLead";
import { FILL_IN, MAGNETS } from "@/components/site.config";

export default function HomePage() {
  return (
    <Layout active="home">
      <LeadHero
        eyebrow={"FOR HOME-SERVICE AND LOCAL BUSINESS OWNERS" + (FILL_IN.revenueRange ? " · " + FILL_IN.revenueRange.toUpperCase() + " A MONTH" : "")}
        title={<>Find the <span className="pd-hl">7 places</span> your business is losing customers. Fix them this week.</>}
        sub={`The free ${MAGNETS.playbook.name} shows you where the leads leak out and what to do about each one. Ten-minute read. No software to buy.`}
        ticks={["7 leaks, 3 fixes each, in plain English", "Emailed and texted to you right away", "Written for owners, not marketers"]}
      />
      <TrustStrip />
      <ProofBar />
      <LeakSystem />
      <HowWeWork />
      <WhyItWorks />
      <CaseStudies />
      <FreeCards />
      <ForNotFor />
      <Locations />
      <Guarantee />
      <FaqSection />
      <FinalOptIn />
    </Layout>
  );
}
