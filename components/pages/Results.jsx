"use client";
import { Layout, PageHero, CTABlock } from "@/components/shared";
import { GlossSpotCaseStudy, PrivateClients } from "@/components/caseStudies";

function ResultsPage() {
  return (
    <Layout active="results">
      <PageHero
        eyebrow="RESULTS"
        title={<>Real businesses. <br /><span style={{ color: "hsl(var(--muted-foreground))" }}>Real results.</span></>}
        sub="No vanity metrics. No cherry-picked screenshots. Here's what Pierson Digital is actually doing for businesses in Champaign County and beyond right now."
        cta="See if we can do this for you"
      />

      {/* Big stats strip */}
      <section className="cc-section cc-section--dark" style={{ padding: "48px 0" }}>
        <div className="cc-container">
          <div style={{ display: "grid", gridTemplateColumns: window.innerWidth < 700 ? "1fr 1fr" : "repeat(4, 1fr)", gap: 24 }}>
            {[
              { n: "100", l: "leads in 30 days · The Gloss Spot" },
              { n: "$6.01", l: "cost per lead · The Gloss Spot" },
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
      <GlossSpotCaseStudy />
      <PrivateClients />

      <CTABlock title="Want to be the next case study?" sub="Start with a free Lead Leak Audit: about an hour with Dylan in Champaign, your own numbers, and a 12-month plan you keep either way." cta="Get my free audit" href="/audit" />
    </Layout>
  );
}

export default ResultsPage;
