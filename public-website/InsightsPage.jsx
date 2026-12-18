import Button from "../shared-ui/Button.jsx";
import Footer from "../shared-ui/Footer.jsx";
import Header from "../shared-ui/Header.jsx";
import { demoInsights } from "./demo-content.js";

export default function InsightsPage() {
  return (
    <>
      <Header />
      <main className="insights-page">
        <section className="insights-page-hero">
          <div className="page-width insights-page-hero-content">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span aria-hidden="true">/</span><span>Insights</span>
            </nav>
            <span className="eyebrow">Insights · Sample editorial</span>
            <h1>Ideas for clearer<br />visual experiences.</h1>
            <p>Sample article listings for the LuminaGrid insights section.</p>
          </div>
        </section>

        <section className="insights-page-content section-pad">
          <div className="page-width">
            <div className="insights-page-heading">
              <div>
                <span className="eyebrow">From the display field</span>
                <h2>Helpful starting points.</h2>
              </div>
              <p>Demo summaries only. Replace with reviewed, business-approved editorial before launch.</p>
            </div>
            <div className="insights-page-grid">
              {demoInsights.map((insight, index) => (
                <article className="insights-page-card" key={insight.slug}>
                  <div className="insights-page-image">
                    <img src={insight.image} alt={insight.alt} loading="lazy" />
                    <span className="image-index">0{index + 1}</span>
                  </div>
                  <div className="insights-page-card-copy">
                    <span className="solution-category">{insight.category} · Sample</span>
                    <h2>{insight.title}</h2>
                    <p>{insight.summary}</p>
                    <span className="insights-sample-label">Sample editorial · Not a published article</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="insights-cta">
          <div className="page-width insights-cta-inner">
            <div>
              <span className="eyebrow">Have a question about LED displays?</span>
              <h2>Let’s find a useful answer.</h2>
            </div>
            <Button href="/#faq">Browse FAQs <span aria-hidden="true">↗</span></Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
