import Button from "../shared-ui/Button.jsx";
import Footer from "../shared-ui/Footer.jsx";
import Header from "../shared-ui/Header.jsx";
import { demoProjects } from "./demo-content.js";

const categories = ["All", ...new Set(demoProjects.map((project) => project.type))];
const selectedCategory = new URLSearchParams(window.location.search).get("category") ?? "all";
const filteredProjects = selectedCategory === "all"
  ? demoProjects
  : demoProjects.filter((project) => project.type.toLowerCase() === selectedCategory.toLowerCase());

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="projects-page">
        <section className="projects-page-hero">
          <div className="page-width projects-page-hero-content">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span aria-hidden="true">/</span><span>Projects</span>
            </nav>
            <span className="eyebrow">Installations · Demo gallery</span>
            <h1>Visual ideas for<br />real-world spaces.</h1>
            <p>
              A gallery layout preview using illustrative images. These are not completed installations
              or customer projects.
            </p>
          </div>
        </section>

        <section className="projects-page-content section-pad">
          <div className="page-width">
            <div className="projects-page-toolbar">
              <div className="catalogue-filters" aria-label="Filter project concepts">
                {categories.map((category) => {
                  const value = category.toLowerCase();
                  const href = value === "all" ? "/projects" : `/projects?category=${encodeURIComponent(value)}`;
                  const active = selectedCategory.toLowerCase() === value;
                  return (
                    <a
                      className={`catalogue-filter${active ? " catalogue-filter--active" : ""}`}
                      href={href}
                      key={category}
                      aria-current={active ? "page" : undefined}
                    >
                      {category}
                    </a>
                  );
                })}
              </div>
              <span className="catalogue-result-count">{filteredProjects.length} illustrative concepts</span>
            </div>

            {filteredProjects.length ? (
              <div className="projects-page-grid">
                {filteredProjects.map((project, index) => (
                  <article className="projects-page-card" key={project.slug}>
                    <div className="projects-page-image">
                      <img src={project.image} alt={project.alt} loading="lazy" />
                      <span className="project-demo-label">Illustrative concept</span>
                      <span className="image-index">0{index + 1}</span>
                    </div>
                    <div className="projects-page-card-copy">
                      <span className="solution-category">{project.type} · Demo</span>
                      <h2>{project.title}</h2>
                      <p>{project.description}</p>
                      <span className="projects-disclaimer">Not a completed project. Replace with an approved case study.</span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="catalogue-empty">
                <h2>No sample concepts in this category.</h2>
                <a className="text-link" href="/projects">View all project concepts <span aria-hidden="true">↗</span></a>
              </div>
            )}
          </div>
        </section>

        <section className="catalogue-contact">
          <div className="page-width catalogue-contact-inner">
            <div>
              <span className="eyebrow">Planning a display?</span>
              <h2>Let’s explore<br />your application.</h2>
            </div>
            <Button href="/#estimate">Start a project enquiry <span aria-hidden="true">↗</span></Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
