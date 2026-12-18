import { useEffect, useRef, useState } from "react";
import Button from "../shared-ui/Button.jsx";
import Footer from "../shared-ui/Footer.jsx";
import Header from "../shared-ui/Header.jsx";
import { demoInsights, demoProjects } from "./demo-content.js";
import { submitInquiry } from "./inquiriesApi.js";
import { fetchFeaturedProducts } from "./productsApi.js";
import { solutions } from "./solutions.js";

const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || "910000000000").replace(/\D/g, "");
const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hi LuminaGrid, I would like to discuss an LED display project.",
)}`;

const demoClients = [
  { name: "Sample retail display", image: "/images/transparent-led.jpg" },
  { name: "Sample indoor wall", image: "/images/indoor-led.jpg" },
  { name: "Sample outdoor screen", image: "/images/outdoor-led.jpg" },
  { name: "Sample live event", image: "/images/rental-led.jpg" },
  { name: "Sample company space", image: "/images/company-led.jpg" },
];

const questions = [
  {
    question: "What is an LED video wall?",
    answer:
      "An LED video wall is a large-format display assembled from LED panels. Its size, resolution and configuration can be planned around the viewing distance and setting.",
  },
  {
    question: "How do indoor and outdoor displays differ?",
    answer:
      "They are designed for different viewing conditions and environments. The right option depends on ambient light, weather exposure, viewing distance and the content you want to show.",
  },
  {
    question: "Can a display be customized for my space?",
    answer:
      "Display dimensions and configuration can be discussed around your site and intended use. Share your requirements with the team to explore a suitable approach.",
  },
  {
    question: "Do you provide installation and maintenance?",
    answer:
      "Installation and ongoing service requirements can be included in your project discussion. Contact the team with your location and project timeline.",
  },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? " section-heading--centered" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function SolutionsSlider() {
  const sliderRef = useRef(null);

  const moveSlider = (direction) => {
    if (!sliderRef.current) return;
    const card = sliderRef.current.querySelector(".solution-card");
    const gap = Number.parseFloat(getComputedStyle(sliderRef.current).columnGap) || 24;
    sliderRef.current.scrollBy({
      left: direction * ((card?.getBoundingClientRect().width ?? 320) + gap),
      behavior: "smooth",
    });
  };

  return (
    <div className="solutions-slider">
      <div className="slider-controls" role="group" aria-label="Display solutions controls">
        <button type="button" aria-label="Previous solutions" onClick={() => moveSlider(-1)}>
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" aria-label="Next solutions" onClick={() => moveSlider(1)}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <div
        className="solution-track"
        ref={sliderRef}
        role="region"
        aria-label="LED display categories"
        tabIndex={0}
      >
        {solutions.map((solution, index) => (
          <article className="solution-card" key={solution.title}>
            <a className="solution-image" href="#estimate" aria-label={`Ask about ${solution.title}`}>
              <img src={solution.image} alt={solution.alt} loading={index === 0 ? "eager" : "lazy"} />
              <span className="image-index">0{index + 1}</span>
            </a>
            <div className="solution-copy">
              <span className="solution-category">{solution.category}</span>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
              <a className="text-link" href="#estimate">Explore solution <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function EstimateForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);

    setIsSubmitting(true);
    setStatus(null);
    try {
      const result = await submitInquiry({
        contact_name: values.get("contact_name"),
        email: values.get("email"),
        application: values.get("application"),
        estimated_width_m: values.get("estimated_width_m"),
        estimated_height_m: values.get("estimated_height_m"),
        location: values.get("location"),
      });
      form.reset();
      setStatus({ type: "success", message: `Enquiry submitted. Reference #${result.id}.` });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "The enquiry could not be submitted. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="estimate-form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
      <label>
        Your name
        <input name="contact_name" type="text" maxLength="120" autoComplete="name" required />
      </label>
      <label>
        Email address
        <input name="email" type="email" maxLength="254" autoComplete="email" required />
      </label>
      <label>
        Application
        <select name="application" defaultValue="indoor">
          <option value="indoor">Indoor LED display</option>
          <option value="outdoor">Outdoor LED display</option>
          <option value="rental">Rental LED display</option>
          <option value="transparent">Transparent LED display</option>
          <option value="unsure">Not sure yet</option>
        </select>
      </label>
      <div className="form-row">
        <label>
          Approx. width <span>(metres)</span>
          <input name="estimated_width_m" type="number" min="0.1" max="500" step="0.1" placeholder="e.g. 6" required />
        </label>
        <label>
          Approx. height <span>(metres)</span>
          <input name="estimated_height_m" type="number" min="0.1" max="500" step="0.1" placeholder="e.g. 3" required />
        </label>
      </div>
      <label>
        Project location <span>(optional)</span>
        <input name="location" type="text" maxLength="120" placeholder="City or site location" />
      </label>
      <p className="estimate-disclaimer">
        This is a project-planning preview, not a price quote. Final recommendations depend on your site and requirements.
      </p>
      <Button type="submit" className="estimate-submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting…" : "Send project enquiry"} <span aria-hidden="true">↗</span>
      </Button>
      {status && (
        <p className={`form-status form-status--${status.type}`} role={status.type === "error" ? "alert" : "status"}>
          {status.message}
        </p>
      )}
      <p className="form-status">Your enquiry is saved for the team to review. Avoid including sensitive personal or payment information.</p>
    </form>
  );
}

function FAQ() {
  return (
    <div className="faq-list">
      {questions.map((item, index) => (
        <details className="faq-item" key={item.question}>
          <summary>
            <span className="faq-number">0{index + 1}</span>
            <span>{item.question}</span>
            <span className="faq-toggle" aria-hidden="true">+</span>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

function FeaturedProducts() {
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;
    setIsLoading(true);
    setError("");

    fetchFeaturedProducts(category)
      .then((featuredProducts) => {
        if (isCurrent) {
          setProducts(featuredProducts);
          setIsLoading(false);
        }
      })
      .catch((requestError) => {
        if (isCurrent) {
          setProducts([]);
          setError(requestError instanceof Error ? requestError.message : "The featured products could not be loaded.");
          setIsLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [category]);

  const categories = [
    ["", "All"],
    ["indoor", "Indoor"],
    ["outdoor", "Outdoor"],
    ["rental", "Rental"],
    ["transparent", "Transparent"],
  ];

  return (
    <section className="featured-section section-pad" id="featured" aria-labelledby="featured-heading">
      <div className="page-width">
        <div className="featured-heading">
          <SectionHeading
            eyebrow="Featured displays"
            title="Solutions ready to explore."
            description="Approved featured products from the LuminaGrid catalogue."
          />
          <div className="category-chips" role="group" aria-label="Filter featured products">
            {categories.map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={category === value ? "category-chip category-chip--active" : "category-chip"}
                aria-pressed={category === value}
                onClick={() => setCategory(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {isLoading && <p className="featured-state" role="status">Loading featured products…</p>}
        {!isLoading && error && <p className="featured-state featured-state--error" role="alert">{error}</p>}
        {!isLoading && !error && products.length === 0 && (
          <p className="featured-state">No featured products are currently available.</p>
        )}
        {!isLoading && !error && products.length > 0 && (
          <div className="featured-grid">
            {products.map((product) => (
              <article className="featured-card" key={product.slug}>
                <a className="featured-image" href={`/products/${product.slug}`}>
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.alt}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <span className="featured-image-placeholder" aria-hidden="true">LuminaGrid</span>
                  )}
                </a>
                <span className="solution-category">{product.category.replace(/_/g, " ")}</span>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <a className="text-link" href={`/products/${product.slug}`}>
                  View product <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <video
            className="hero-image"
            poster="/images/led-hero.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="LED video wall and live event display"
          >
            <source src="/images/led-video-hero.mp4" type="video/mp4" />
          </video>
          <div className="hero-scrim" />
          <div className="hero-content page-width">
            <span className="hero-kicker">LED display solutions · Designed to connect</span>
            <h1>Redefining<br />visual brilliance.</h1>
            <p>Next-generation LED display solutions engineered for immersive indoor and outdoor experiences.</p>
            <div className="hero-actions">
              <Button href="#products">Explore solutions <span aria-hidden="true">↘</span></Button>
              <Button href="#contact" variant="outline">Contact us</Button>
            </div>
          </div>
          <div className="hero-caption">
            <span>Built for the moments that matter</span>
            <span>LED display solutions</span>
          </div>
        </section>

        <section className="metrics-section" id="company">
          <div className="metrics-intro">
            <span className="eyebrow">Experience, made visible</span>
            <p>A considered approach to every display, from the first site conversation to the final pixel.</p>
          </div>
          <div className="metrics-grid">
            <div className="metric">
              <span className="metric-value">10<span>+</span></span>
              <span className="metric-label">Years of experience</span>
            </div>
            <div className="metric">
              <span className="metric-value">500<span>+</span></span>
              <span className="metric-label">LED walls delivered</span>
            </div>
            <div className="metric-note">
              <span className="gold-rule" />
              <p>Technology is only part of the picture. The right solution begins with understanding the space.</p>
            </div>
          </div>
        </section>

        <FeaturedProducts />

        <section className="solutions-section section-pad" id="products">
          <div className="page-width">
            <div className="section-topline">
              <SectionHeading
                eyebrow="Explore our solutions"
                title={<>The right display<br />for every setting.</>}
                description="From a single screen to an expansive visual canvas, find a starting point for your project."
              />
              <a className="text-link solutions-overview-link" href="#estimate">Discuss your application <span aria-hidden="true">↗</span></a>
            </div>
            <SolutionsSlider />
          </div>
        </section>

        <section className="clients-section" aria-labelledby="clients-title">
          <div className="page-width">
            <div className="clients-heading">
              <span className="eyebrow">Brand showcase · Demo content</span>
              <p id="clients-title">Application showcase for layout preview</p>
            </div>
            <div className="client-wordmarks" aria-label="Demo client logo placeholders">
              {demoClients.map((client, index) => (
                  <figure className="client-showcase-card" key={client.name}>
                    <img src={client.image} alt={client.name} loading="lazy" />
                    <figcaption>0{index + 1} · Demo showcase</figcaption>
                  </figure>
              ))}
            </div>
            <p className="demo-caption">Illustrative application images only — replace with genuine, approved installations.</p>
          </div>
        </section>

        <section className="engineering-section" id="engineering">
          <div className="engineering-image">
            <img
              src="/images/indoor-led.jpg"
              alt="Audience seated for an indoor conference presentation"
              loading="lazy"
            />
            <span className="engineering-image-label">From concept to installation</span>
          </div>
          <div className="engineering-copy">
            <span className="eyebrow">Designed around your space</span>
            <h2>Precision in every detail.</h2>
            <p>
              A successful display is more than a screen. We help shape the right solution around the
              viewing environment, structure and experience you want to create.
            </p>
            <ul className="capability-list">
              <li><span>01</span> Application and site planning</li>
              <li><span>02</span> Display and cabinet configuration</li>
              <li><span>03</span> Installation coordination</li>
            </ul>
            <a className="text-link" href="#estimate">Plan your project <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="estimate-section section-pad" id="estimate">
          <div className="page-width estimate-layout">
            <div className="estimate-intro">
              <span className="eyebrow">A useful first step</span>
              <h2>Start with the<br />space you have.</h2>
              <p>Share a few project basics for the team to review. No automated prices or assumptions.</p>
              <div className="estimate-footnote">
                <span className="gold-rule" />
                <span>Every project is different. Final specifications follow a site and application review.</span>
              </div>
            </div>
            <EstimateForm />
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="page-width faq-layout">
            <div>
              <SectionHeading
                eyebrow="A few helpful answers"
                title="Frequently asked questions."
                description="A starting point for planning an LED display project."
              />
              <a className="text-link faq-contact-link" href="#contact">Still have questions? Get in touch <span aria-hidden="true">↗</span></a>
            </div>
            <FAQ />
          </div>
        </section>

        <section className="projects-preview" id="projects">
          <div className="page-width projects-preview-inner">
            <div>
              <span className="eyebrow">Project concepts · Demo content</span>
              <h2>Ideas for the<br />spaces we share.</h2>
            </div>
            <div className="projects-preview-copy">
              <p>
                These illustrative examples show how project stories could look. They are not completed or customer projects.
              </p>
              <a className="text-link" href="#estimate">Talk about your project <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="page-width project-grid">
            {demoProjects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-image">
                  <img src={project.image} alt={project.alt} loading="lazy" />
                  <span className="project-demo-label">Demo concept</span>
                  <span className="image-index">0{index + 1}</span>
                </div>
                <span className="solution-category">{project.type} · Illustrative</span>
                <h3>{project.title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="insights-section section-pad" id="insights">
          <div className="page-width">
            <div className="insights-heading">
              <div>
                <span className="eyebrow">Insights · Sample content</span>
                <h2>Good questions<br />make better displays.</h2>
              </div>
              <p>Example editorial cards for preview only. Replace with reviewed company articles before launch.</p>
            </div>
            <div className="insights-grid">
              {demoInsights.map((insight) => (
                <article className="insight-card" key={insight.title}>
                  <img src={insight.image} alt={insight.alt} loading="lazy" />
                  <span className="solution-category">{insight.category} · Demo</span>
                  <h3>{insight.title}</h3>
                  <a className="text-link" href="#faq">Explore the basics <span aria-hidden="true">↗</span></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-backdrop" />
          <div className="contact-content page-width">
            <span className="eyebrow">Your next big idea starts here</span>
            <h2>Let’s build something<br /><em>brilliant.</em></h2>
            <p>Tell us what you’re imagining. We’ll help you explore what’s possible.</p>
            <Button href="#estimate" variant="light">Request a project consultation <span aria-hidden="true">↗</span></Button>
            <p className="demo-contact-note">Demo contact details — update before launch.</p>
          </div>
          <span className="contact-mark" aria-hidden="true">L/G</span>
        </section>

      </main>
      <a
        className="whatsapp-float"
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp LuminaGrid (demo number)"
        title="WhatsApp demo contact — replace the placeholder number before launch"
      >
        <span aria-hidden="true">◉</span>
        <span>WhatsApp</span>
        <small>Demo</small>
      </a>
      <Footer />
    </>
  );
}
