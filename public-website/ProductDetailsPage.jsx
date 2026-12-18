import Button from "../shared-ui/Button.jsx";
import Footer from "../shared-ui/Footer.jsx";
import Header from "../shared-ui/Header.jsx";
import useCatalogueProducts from "./useCatalogueProducts.js";
import { useState } from "react";
import { submitOrder } from "./ordersApi.js";

export default function ProductDetailsPage({ slug }) {
  const { products, isLoading, error, retry } = useCatalogueProducts();
  const product = products.find((item) => item.slug === slug);
  const [orderStatus, setOrderStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOrder = async (event) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setOrderStatus(null);
    try {
      const result = await submitOrder({
        customer_name: values.get("customer_name"),
        email: values.get("email"),
        phone: values.get("phone"),
        company_name: values.get("company_name"),
        delivery_address: values.get("delivery_address"),
        items: [{ product_id: product.id, quantity: Number(values.get("quantity")) }],
      });
      event.currentTarget.reset();
      setOrderStatus({ type: "success", message: `Order submitted. Reference ${result.reference}.` });
    } catch (requestError) {
      setOrderStatus({ type: "error", message: requestError instanceof Error ? requestError.message : "The order could not be submitted." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading || error) {
    return (
      <>
        <Header />
        <main className="product-not-found page-width">
          {isLoading ? (
            <p className="product-detail-status" role="status">Loading product…</p>
          ) : (
            <div role="alert">
              <span className="eyebrow">Catalogue unavailable</span>
              <h1>Product details could not be loaded.</h1>
              <p>{error}</p>
              <button className="catalogue-retry" type="button" onClick={retry}>Try again</button>
            </div>
          )}
        </main>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Header />
        <main className="product-not-found page-width">
          <span className="eyebrow">Product not found</span>
          <h1>That product isn’t in the catalogue.</h1>
          <a className="text-link" href="/products">Back to all products <span aria-hidden="true">↗</span></a>
        </main>
        <Footer />
      </>
    );
  }

  const specifications = product.specifications
    && typeof product.specifications === "object"
    && !Array.isArray(product.specifications)
    ? Object.entries(product.specifications)
    : [];

  return (
    <>
      <Header />
      <main className="product-detail-page">
        <section className="product-detail section-pad">
          <div className="page-width">
            <nav className="breadcrumbs product-breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/products">Products</a>
              <span aria-hidden="true">/</span>
              <span>{product.category}</span>
            </nav>
            <div className="product-detail-layout">
              <div className="product-detail-image">
                {product.image
                  ? <img src={product.image} alt={product.alt} />
                  : <div className="catalogue-image-placeholder">Product image to be supplied</div>}
                {product.isDemo && <span>Illustrative image · demo content</span>}
              </div>
              <div className="product-detail-copy">
                <span className="eyebrow">{product.category} LED{product.isDemo ? " · Sample product" : ""}</span>
                <h1>{product.title}</h1>
                <p className="product-detail-description">{product.description}</p>
                {product.isDemo && (
                  <p className="product-demo-notice">
                    This is a catalogue preview. Product model, availability and technical details have not been supplied.
                  </p>
                )}
                <form className="estimate-form" onSubmit={handleOrder} aria-busy={isSubmitting}>
                  <div className="form-row">
                    <label>Customer name<input name="customer_name" required autoComplete="name" /></label>
                    <label>Email<input name="email" type="email" required autoComplete="email" /></label>
                  </div>
                  <div className="form-row">
                    <label>Phone<input name="phone" required autoComplete="tel" /></label>
                    <label>Quantity<input name="quantity" type="number" min="1" defaultValue="1" required /></label>
                  </div>
                  <label>Company <span>(optional)</span><input name="company_name" autoComplete="organization" /></label>
                  <label>Delivery details<textarea name="delivery_address" maxLength="2000" placeholder="Address and delivery notes" /></label>
                  <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting…" : "Submit order request"} <span aria-hidden="true">↗</span></Button>
                  {orderStatus && <p className={`form-status form-status--${orderStatus.type}`} role={orderStatus.type === "error" ? "alert" : "status"}>{orderStatus.message}</p>}
                </form>
                <a className="product-back-link" href="/products">← Back to all display solutions</a>
              </div>
            </div>
          </div>
        </section>
        <section className="product-specification-placeholder">
          <div className="page-width product-specification-inner">
            <div>
              <span className="eyebrow">Specifications</span>
              <h2>{specifications.length > 0 ? "Product specifications." : "Details to be confirmed."}</h2>
            </div>
            {specifications.length > 0 ? (
              <dl className="product-specification-list">
                {specifications.map(([name, value]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{value === null ? "—" : typeof value === "object" ? JSON.stringify(value) : String(value)}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p>
                Pixel pitch, brightness, dimensions, cabinet configuration and other technical specifications
                will be listed here once approved product data is available.
              </p>
            )}
          </div>
        </section>
        <section className="related-products section-pad">
          <div className="page-width">
            <div className="related-products-heading">
              <div>
                <span className="eyebrow">Explore the catalogue</span>
                <h2>More display solutions.</h2>
              </div>
              <a className="text-link" href="/products">View all categories <span aria-hidden="true">↗</span></a>
            </div>
            <div className="related-product-list">
              {products.filter((item) => item.slug !== product.slug).map((item) => (
                <a className="related-product" href={`/products/${item.slug}`} key={item.slug}>
                  <span>{item.category} LED</span>
                  <strong>{item.title}</strong>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
              {products.length === 1 && <p className="related-product-empty">More products will appear here when available.</p>}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
