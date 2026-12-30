// Homepage. Server-rendered: every section is real HTML before any script runs.
import { Layout } from "@/components/shared";
import HomeHero from "@/components/HomeHero";
import { MoneyInOut, LeakToFix, OpenSample, WhatYouSee, WhatWeRun, TradesWeKnow, HOME_FAQS, FinalTap } from "@/components/sectionsHome";
import { ProofBar, ForNotFor, Locations, Guarantee, FaqSection } from "@/components/sectionsLead";

export default function HomePage() {
  return (
    <Layout active="home">
      <HomeHero
        eyebrow="Marketing for home-service and local businesses"
        title="Be the company they call first."
        sub="We run your ads, Google, website and follow-up as one system. Start with the free playbook: 7 places you're losing customers, and how to fix each one."
      />
      <ProofBar />
      <MoneyInOut />
      <LeakToFix />
      <OpenSample />
      <WhatYouSee />
      <div className="tp-rest-of-home">
        <ForNotFor />
      </div>
      <WhatWeRun />
      <TradesWeKnow />
      <div className="tp-rest-of-home">
        <Locations />
        <Guarantee />
        <FaqSection more={HOME_FAQS} />
      </div>
      <FinalTap />
    </Layout>
  );
}
