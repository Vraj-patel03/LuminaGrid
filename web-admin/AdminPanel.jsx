import { useEffect, useMemo, useState } from "react";
import PanelShell from "../shared-ui/PanelShell.jsx";
import { operationsApi } from "../operationsApi.js";

const emptyProduct = {
  name: "",
  slug: "",
  category: "indoor",
  description: "",
  image_url: "",
  is_featured: false,
  is_active: true,
  specifications: {},
};

const orderStatuses = [
  ["pending", "Pending"],
  ["confirmed", "Confirmed"],
  ["in_progress", "Processing"],
  ["dispatched", "Dispatched"],
  ["completed", "Completed"],
  ["cancelled", "Cancelled"],
];

const inquiryStatuses = [
  ["new", "New"],
  ["reviewed", "Reviewed"],
  ["quoted", "Quoted"],
  ["closed", "Closed"],
];

const serviceStatuses = [
  ["new", "New"],
  ["assigned", "Assigned"],
  ["in_progress", "In progress"],
  ["resolved", "Resolved"],
  ["closed", "Closed"],
];

function SectionTitle({ eyebrow, title, count }) {
  return (
    <div className="admin-section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {count !== undefined && <span className="admin-count">{count}</span>}
    </div>
  );
}

function StatusSelect({ value, options, label, onChange, disabled = false }) {
  return (
    <select
      className="admin-select"
      aria-label={label}
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
    >
      {options.map(([optionValue, optionLabel]) => (
        <option value={optionValue} key={optionValue}>{optionLabel}</option>
      ))}
    </select>
  );
}

export default function AdminPanel({ user, onSignOut, isSigningOut, signOutError }) {
  const [dashboard, setDashboard] = useState(null);
  const [products, setProducts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [orders, setOrders] = useState([]);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [productSearch, setProductSearch] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");

  const load = async () => {
    setError("");
    try {
      const [summary, productData, inquiryData, orderData, serviceData, staffData] = await Promise.all([
        operationsApi.dashboard(),
        operationsApi.products(),
        operationsApi.inquiries(),
        operationsApi.orders(),
        operationsApi.services(),
        operationsApi.staff(),
      ]);
      setDashboard(summary);
      setProducts(productData.results);
      setInquiries(inquiryData.results);
      setOrders(orderData.results);
      setServices(serviceData.results);
      setStaff(staffData.results);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load dashboard data.");
    }
  };

  useEffect(() => { load(); }, []);

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesText = `${product.name} ${product.slug}`.toLowerCase().includes(productSearch.toLowerCase());
    return matchesText && (!productCategory || product.category === productCategory);
  }), [products, productSearch, productCategory]);

  const updateForm = (event) => {
    const { name, value, type, checked } = event.target;
    setProductForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const saveProduct = async (event) => {
    event.preventDefault();
    setBusy("product");
    setError("");
    setNotice("");
    try {
      const payload = {
        ...productForm,
        specifications: typeof productForm.specifications === "string"
          ? JSON.parse(productForm.specifications || "{}")
          : productForm.specifications,
      };
      if (editingId) {
        await operationsApi.updateProduct(editingId, payload);
        setNotice("Product changes saved.");
      } else {
        await operationsApi.createProduct(payload);
        setNotice("Product added to the catalogue.");
      }
      setProductForm(emptyProduct);
      setEditingId(null);
      await load();
    } catch (requestError) {
      setError(requestError instanceof SyntaxError
        ? "Specifications must be valid JSON, for example {\"Pixel pitch\":\"2.5 mm\"}."
        : requestError instanceof Error ? requestError.message : "Could not save product.");
    } finally {
      setBusy("");
    }
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setProductForm({ ...product, specifications: JSON.stringify(product.specifications || {}, null, 2) });
    document.getElementById("product-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setProductForm(emptyProduct);
  };

  const perform = async (key, action, successMessage) => {
    setBusy(key);
    setError("");
    setNotice("");
    try {
      await action();
      if (successMessage) setNotice(successMessage);
      await load();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "The change could not be saved.");
    } finally {
      setBusy("");
    }
  };

  const summary = dashboard ? [
    { label: "Products", value: dashboard.products.total, note: `${dashboard.products.active} active` },
    { label: "Featured", value: dashboard.products.featured, note: "On the homepage" },
    { label: "Enquiries", value: dashboard.inquiries.total, note: `${dashboard.inquiries.pending} new` },
    { label: "Orders", value: dashboard.orders.total, note: `${dashboard.orders.pending} pending` },
    { label: "Service requests", value: dashboard.service_requests.total, note: `${dashboard.service_requests.pending} awaiting action` },
  ] : [];

  const navigation = [
    { id: "overview", label: "Overview" },
    { id: "products", label: "Products" },
    { id: "inquiries", label: "Enquiries" },
    { id: "orders", label: "Orders" },
    { id: "service", label: "Service desk" },
  ];

  return (
    <PanelShell
      role="Admin"
      user={user}
      onSignOut={onSignOut}
      isSigningOut={isSigningOut}
      signOutError={signOutError}
      title="Operations overview"
      description="Manage catalogue updates and customer workflows from one place."
      navigation={navigation}
      summary={summary.map(({ label, value, note }) => ({ label, value, note }))}
      modules={[]}
      live
    >
      <div className="admin-workspace">
        <div className="admin-action-bar">
          <div>
            <strong>Workspace status</strong>
            <span>Live data · refreshed on demand</span>
          </div>
          <button className="admin-button admin-button--secondary" type="button" onClick={load} disabled={Boolean(busy)}>
            Refresh data
          </button>
        </div>
        {error && <p className="admin-alert admin-alert--error" role="alert">{error}</p>}
        {notice && <p className="admin-alert admin-alert--success" role="status">{notice}</p>}

        <section className="admin-section" id="products">
          <SectionTitle eyebrow="Catalogue" title="Product management" count={`${products.length} total`} />
          <form className="admin-product-form" id="product-form" onSubmit={saveProduct}>
            <div className="admin-form-heading">
              <h3>{editingId ? "Edit product" : "Add a product"}</h3>
              <p>Product images can be added using a public image URL. Technical details are stored as JSON.</p>
            </div>
            {productForm.image_url && (
              <img className="admin-image-preview" src={productForm.image_url} alt="Product preview" onError={(event) => { event.currentTarget.hidden = true; }} />
            )}
            <div className="admin-form-grid">
              <label>Product name<input name="name" value={productForm.name} onChange={updateForm} required maxLength={180} /></label>
              <label>Product slug<input name="slug" value={productForm.slug} onChange={updateForm} required maxLength={120} /></label>
              <label>Category
                <select name="category" value={productForm.category} onChange={updateForm}>
                  <option value="indoor">Indoor</option><option value="outdoor">Outdoor</option>
                  <option value="rental">Rental</option><option value="transparent">Transparent</option>
                </select>
              </label>
              <label>Image URL<input name="image_url" type="text" value={productForm.image_url} onChange={updateForm} placeholder="https://... or /images/..." /></label>
              <label className="admin-form-wide">Description<textarea name="description" value={productForm.description} onChange={updateForm} required rows={3} /></label>
              <label className="admin-form-wide">Specifications (JSON)<textarea name="specifications" value={productForm.specifications} onChange={updateForm} rows={4} spellCheck="false" /></label>
            </div>
            <div className="admin-form-actions">
              <label className="admin-checkbox"><input name="is_active" type="checkbox" checked={productForm.is_active} onChange={updateForm} /> Active</label>
              <label className="admin-checkbox"><input name="is_featured" type="checkbox" checked={productForm.is_featured} onChange={updateForm} /> Feature on homepage</label>
              <div className="admin-button-group">
                {editingId && <button className="admin-button admin-button--secondary" type="button" onClick={cancelEdit}>Cancel edit</button>}
                <button className="admin-button" type="submit" disabled={busy === "product"}>{busy === "product" ? "Saving…" : editingId ? "Save product" : "Add product"}</button>
              </div>
            </div>
          </form>

          <div className="admin-list-toolbar">
            <input aria-label="Search products" placeholder="Search products…" value={productSearch} onChange={(event) => setProductSearch(event.target.value)} />
            <select aria-label="Filter products by category" value={productCategory} onChange={(event) => setProductCategory(event.target.value)}>
              <option value="">All categories</option><option value="indoor">Indoor</option><option value="outdoor">Outdoor</option><option value="rental">Rental</option><option value="transparent">Transparent</option>
            </select>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Product</th><th>Category</th><th>Visibility</th><th>Homepage</th><th>Actions</th></tr></thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td><div className="admin-product-cell">
                      {product.image_url ? <img src={product.image_url} alt="" loading="lazy" /> : <span className="admin-image-empty">LG</span>}
                      <span><strong>{product.name}</strong><small>/{product.slug}</small></span>
                    </div></td>
                    <td><span className="admin-tag">{product.category}</span></td>
                    <td><span className={`admin-status ${product.is_active ? "is-active" : "is-inactive"}`}>{product.is_active ? "Active" : "Inactive"}</span></td>
                    <td>{product.is_featured ? "Featured" : "—"}</td>
                    <td><div className="admin-button-group">
                      <button className="admin-button admin-button--small admin-button--secondary" type="button" onClick={() => editProduct(product)}>Edit</button>
                      <button className="admin-button admin-button--small admin-button--danger" type="button" onClick={() => {
                        if (window.confirm(`Delete “${product.name}”? This cannot be undone.`)) {
                          perform(`delete-${product.id}`, () => operationsApi.deleteProduct(product.id), "Product deleted.");
                        }
                      }}>Delete</button>
                    </div></td>
                  </tr>
                ))}
                {filteredProducts.length === 0 && <tr><td className="admin-empty-cell" colSpan="5">No products match these filters.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <section className="admin-section" id="inquiries">
          <SectionTitle eyebrow="Customer pipeline" title="Enquiries" count={`${inquiries.length} records`} />
          <div className="admin-record-list">
            {inquiries.map((item) => (
              <article className="admin-record" key={item.id}>
                <div className="admin-record-main">
                  <div className="admin-record-title"><strong>{item.contact_name}</strong><span className="admin-tag">{item.application}</span></div>
                  <p>{item.email}{item.organization ? ` · ${item.organization}` : ""}{item.location ? ` · ${item.location}` : ""}</p>
                  <p className="admin-record-message">{item.message || "No additional message."}</p>
                </div>
                <StatusSelect
                  label={`Status for enquiry from ${item.contact_name}`}
                  value={item.status}
                  options={inquiryStatuses}
                  disabled={busy === `inquiry-${item.id}`}
                  onChange={(status) => perform(`inquiry-${item.id}`, () => operationsApi.updateInquiry(item.id, status), "Enquiry status updated.")}
                />
              </article>
            ))}
            {inquiries.length === 0 && <p className="admin-empty-state">No enquiries received yet.</p>}
          </div>
        </section>

        <section className="admin-section" id="orders">
          <SectionTitle eyebrow="Fulfilment" title="Orders" count={`${orders.length} records`} />
          <div className="admin-record-list">
            {orders.map((order) => (
              <article className="admin-record admin-record--stacked" key={order.id}>
                <div className="admin-record-main">
                  <div className="admin-record-title"><strong>{order.reference}</strong><span>{order.customer_name}</span></div>
                  <p>{order.email}{order.phone ? ` · ${order.phone}` : ""}{order.company_name ? ` · ${order.company_name}` : ""}</p>
                  <p className="admin-record-message">{order.items.map((item) => `${item.product_name} × ${item.quantity}`).join(" · ")}</p>
                </div>
                <StatusSelect
                  label={`Status for order ${order.reference}`}
                  value={order.status}
                  options={orderStatuses}
                  disabled={busy === `order-${order.id}`}
                  onChange={(status) => perform(`order-${order.id}`, () => operationsApi.updateOrder(order.id, { status }), "Order status updated.")}
                />
              </article>
            ))}
            {orders.length === 0 && <p className="admin-empty-state">No orders received yet.</p>}
          </div>
        </section>

        <section className="admin-section" id="service">
          <SectionTitle eyebrow="Field operations" title="Service desk" count={`${services.length} requests`} />
          <div className="admin-record-list">
            {services.map((service) => (
              <article className="admin-record admin-record--service" key={service.id}>
                <div className="admin-record-main">
                  <div className="admin-record-title"><strong>{service.subject}</strong><span className="admin-tag">{service.priority} priority</span></div>
                  <p>{service.customer_name || "Customer"}{service.email ? ` · ${service.email}` : ""}{service.phone ? ` · ${service.phone}` : ""}</p>
                  <p className="admin-record-message">{service.description}</p>
                </div>
                <div className="admin-service-controls">
                  <label>Assignee
                    <select className="admin-select" aria-label={`Assign ${service.subject}`} value={service.assigned_to || ""} disabled={busy === `service-${service.id}`} onChange={(event) => {
                      const assigned = event.target.value ? Number(event.target.value) : null;
                      perform(`service-${service.id}`, () => operationsApi.updateService(service.id, { assigned_to: assigned }), "Service assignment updated.");
                    }}>
                      <option value="">Unassigned</option>
                      {staff.map((member) => <option value={member.id} key={member.id}>{member.username}</option>)}
                    </select>
                  </label>
                  <StatusSelect
                    label={`Status for ${service.subject}`}
                    value={service.status}
                    options={serviceStatuses}
                    disabled={busy === `service-${service.id}`}
                    onChange={(status) => perform(`service-${service.id}`, () => operationsApi.updateService(service.id, { status }), "Service status updated.")}
                  />
                </div>
              </article>
            ))}
            {services.length === 0 && <p className="admin-empty-state">No service requests are waiting for action.</p>}
          </div>
        </section>
      </div>
    </PanelShell>
  );
}
