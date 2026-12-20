// One template for all industry pages: own headline, same opt-in. Server-rendered.
import { Layout } from "@/components/shared";
import { LeadHero, ProofBar, HowWeWork, CaseStudies, ForNotFor, Guarantee, FaqSection, FinalOptIn } from "@/components/sectionsLead";

export default function IndustryPage({ industry: i }) {
  return (
    <Layout active="">
      <LeadHero
        eyebrow={"MARKETING FOR " + i.label.toUpperCase() + " BUSINESSES"}
        title={i.h1}
        sub={i.sub}
        ticks={["7 leaks, 3 fixes each, in plain English", "Emailed and texted to you right away", "Written for owners, not marketers"]}
        defaultBusinessType={i.type}
      />
      <ProofBar />
      <section className="cc-section" id="leaks">
        <div className="cc-container">
          <div className="pd-head">
            <div className="cc-eyebrow cc-eyebrow--muted">WHERE THE MONEY GOES</div>
            <h2 className="cc-h2">Three places {i.trade} businesses lose customers.</h2>
            <p className="cc-lede">The playbook covers all seven. Here are three that matter most in your trade.</p>
          </div>
          <div className="pd-grid pd-grid--3">
            {i.leaks.map((l) => (
              <div className="pd-card" key={l.t}><h3>{l.t}</h3><p>{l.d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <HowWeWork />
      <CaseStudies />
      <ForNotFor trade={i.trade} />
      <Guarantee />
      <FaqSection />
      <FinalOptIn defaultBusinessType={i.type} />
    </Layout>
  );
}
