"use client";
import { Layout, PageHero, CTABlock } from "@/components/shared";
import { WhatWeReport, RecentWork } from "@/components/caseStudies";

function ResultsPage() {
  return (
    <Layout active="results">
      <PageHero
        eyebrow="RESULTS"
        title={<>Measured, not claimed.</>}
        sub="Every number we report comes from your own ad accounts and CRM. Here's what we track, and who we've built for."
        cta="See if we're a fit"
      />
      <WhatWeReport />
      <RecentWork />
      <CTABlock title="Want to see live numbers?" sub="Book a call and we'll walk you through accounts we run right now, with the numbers on screen. Or start with the free Lead Leak Playbook." cta="Get the free playbook" href="/playbook" />
    </Layout>
  );
}

export default ResultsPage;
