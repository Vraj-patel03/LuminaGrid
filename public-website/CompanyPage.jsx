import Button from "../shared-ui/Button.jsx";
import Footer from "../shared-ui/Footer.jsx";
import Header from "../shared-ui/Header.jsx";

const principles = [
  {
    number: "01",
    title: "Understand the space",
    description: "Start with the setting, audience and viewing conditions before choosing a display direction.",
  },
  {
    number: "02",
    title: "Plan with purpose",
    description: "Bring application, structure and content needs into one considered project conversation.",
  },
  {
    number: "03",
    title: "Deliver with care",
    description: "Coordinate the practical details that help a display become part of its environment.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <Header />
      <main className="company-page">
        <section className="company-hero">
          <div className="page-width company-hero-content">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span aria-hidden="true">/</span><span>Company</span>
            </nav>
            <span className="eyebrow">Company · Demo profile</span>
            <h1>Technology with<br />a human point of view.</h1>
            <p>
              LuminaGrid is a sample LED display company identity. This introduction is placeholder copy
              for a future, business-approved company profile.
            </p>
          </div>
        </section>

        <section className="company-intro section-pad">
          <div className="page-width company-intro-layout">
            <div>
              <span className="eyebrow">Our perspective</span>
              <h2>Every great display starts with listening.</h2>
            </div>
            <div className="company-intro-copy">
              <p>
                The right visual experience begins with understanding where it will live and what it needs to do.
                Our sample approach brings application, engineering and installation planning into one conversation.
              </p>
              <p className="demo-inline-note">
                Demo company narrative — replace with the organization’s verified history and capabilities.
              </p>
              <a className="text-link" href="/products">Explore display solutions <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="company-image-section">
          <div className="company-image">
            <img
              src="/images/company-led.jpg"
              alt="Conference venue set up for a presentation"
              loading="lazy"
            />
            <span>Illustrative image · demo content</span>
          </div>
        </section>

        <section className="company-metrics">
          <div className="page-width company-metrics-inner">
            <div>
              <span className="eyebrow">Experience, made visible</span>
              <h2>Built around the<br />details that matter.</h2>
              <p>Approved project metrics from the brief, shown here as sample company content.</p>
            </div>
            <div className="company-metric-grid">
              <div className="company-metric">
                <span>10<span>+</span></span>
                <p>Years of experience</p>
              </div>
              <div className="company-metric">
                <span>500<span>+</span></span>
                <p>LED walls delivered</p>
              </div>
            </div>
          </div>
        </section>

        <section className="company-principles section-pad">
          <div className="page-width">
            <div className="company-principles-heading">
              <span className="eyebrow">A thoughtful process</span>
              <h2>From first questions<br />to final viewing.</h2>
            </div>
            <div className="principle-grid">
              {principles.map((principle) => (
                <article className="principle-card" key={principle.number}>
                  <span>{principle.number}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="company-contact">
          <div className="page-width company-contact-inner">
            <div>
              <span className="eyebrow">Let’s start a conversation</span>
              <h2>Tell us what you<br />want to make visible.</h2>
            </div>
            <Button href="/#estimate">Discuss a project <span aria-hidden="true">↗</span></Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
