"use client";
import { Layout, PageHero, CTABlock } from "@/components/shared";
import { DetailShopCaseStudy, PrivateClients } from "@/components/caseStudies";

function ResultsPage() {
  return (
    <Layout active="results">
      <PageHero
        eyebrow="RESULTS"
        title={<>Real businesses. <br /><span style={{ color: "hsl(var(--muted-foreground))" }}>Real results.</span></>}
        sub="No vanity metrics. No cherry-picked screenshots. Here's what Pierson Digital is actually doing for a real client right now."
        cta="See if we can do this for you"
      />

      {/* Big stats strip */}
      <section className="cc-section cc-section--dark" style={{ padding: "48px 0" }}>
        <div className="cc-container">
          <div style={{ display: "grid", gridTemplateColumns: window.innerWidth < 700 ? "1fr 1fr" : "repeat(4, 1fr)", gap: 24 }}>
            {[
              { n: "100", l: "leads in 30 days · auto detailing shop" },
              { n: "$6.01", l: "cost per lead · Meta Ads" },
              { n: "60–90 days", l: "typical time to rank page 1" },
              { n: "5–7 days", l: "to launch a new website" },
            ].map((s) => (
              <div key={s.l} style={{ textAlign: window.innerWidth < 700 ? "left" : "center" }}>
                <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: 13, color: "hsl(var(--muted-foreground))", marginTop: 8, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Named case study (with permission) + anonymized clients */}
      <DetailShopCaseStudy />
      <PrivateClients />

      <CTABlock title="Want to be the next case study?" sub="Start with the free Lead Leak Playbook: the 7 places local businesses lose customers, and how to fix each one this week." cta="Get the free playbook" href="/playbook" />
    </Layout>
  );
}

export default ResultsPage;
