import Button from "../shared-ui/Button.jsx";
import Footer from "../shared-ui/Footer.jsx";
import Header from "../shared-ui/Header.jsx";
import { solutions } from "./solutions.js";
import useCatalogueProducts from "./useCatalogueProducts.js";

const categories = ["All", ...solutions.map((solution) => solution.category)];
const selectedCategory = new URLSearchParams(window.location.search).get("category") ?? "all";

export default function ProductCataloguePage() {
  const { products, isLoading, error, isDemo, retry } = useCatalogueProducts();
  const filteredProducts = selectedCategory.toLowerCase() === "all"
    ? products
    : products.filter((product) => product.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <>
      <Header />
      <main className="catalogue-page">
        <section className="catalogue-hero">
          <div className="page-width catalogue-hero-content">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span aria-hidden="true">/</span><span>Products</span>
            </nav>
            <span className="eyebrow">LED display catalogue</span>
            <h1>Find the right<br />display solution.</h1>
            <p>Explore indoor, outdoor, rental and transparent LED display solutions.</p>
            {isDemo && <span className="catalogue-demo-note">Showing sample categories until product records are added.</span>}
          </div>
        </section>

        <section className="catalogue-content section-pad">
          <div className="page-width">
            <div className="catalogue-toolbar">
              <div className="catalogue-filters" aria-label="Filter by display category">
                {categories.map((category) => {
                  const value = category.toLowerCase();
                  const href = value === "all" ? "/products" : `/products?category=${value}`;
                  const isSelected = selectedCategory.toLowerCase() === value;
                  return (
                    <a
                      className={`catalogue-filter${isSelected ? " catalogue-filter--active" : ""}`}
                      href={href}
                      key={category}
                      aria-current={isSelected ? "page" : undefined}
                    >
                      {category}
                    </a>
                  );
                })}
              </div>
              <span className="catalogue-result-count">
                {isLoading ? "Loading products…" : `${filteredProducts.length} ${isDemo ? "sample categories" : "products"}`}
              </span>
            </div>

            {isLoading ? (
              <p className="catalogue-api-status" role="status">Loading products…</p>
            ) : error ? (
              <div className="catalogue-empty" role="alert">
                <h2>Products could not be loaded.</h2>
                <p>{error}</p>
                <button className="catalogue-retry" type="button" onClick={retry}>Try again</button>
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="catalogue-grid">
                {filteredProducts.map((product, index) => (
                  <article className="catalogue-card" key={product.slug}>
                    <a className="catalogue-card-image" href={`/products/${product.slug}`}>
                      {product.image
                        ? <img src={product.image} alt={product.alt} loading={index === 0 ? "eager" : "lazy"} />
                        : <span className="catalogue-image-placeholder">Product image to be supplied</span>}
                      <span className="catalogue-image-label">
                        {product.category}{product.isDemo ? " · Sample" : ""}
                      </span>
                    </a>
                    <div className="catalogue-card-copy">
                      <span className="solution-category">{product.category} LED</span>
                      <h2>{product.title}</h2>
                      <p>{product.description}</p>
                      <a className="text-link" href={`/products/${product.slug}`}>
                        {product.isDemo ? "View sample details" : "View product details"} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="catalogue-empty">
                <h2>No products in this category.</h2>
                <a className="text-link" href="/products">View all categories <span aria-hidden="true">↗</span></a>
              </div>
            )}
          </div>
        </section>

        <section className="catalogue-contact">
          <div className="page-width catalogue-contact-inner">
            <div>
              <span className="eyebrow">Have a specific application in mind?</span>
              <h2>Let’s talk about<br />your display.</h2>
            </div>
            <Button href="/#estimate">Start a project enquiry <span aria-hidden="true">↗</span></Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
