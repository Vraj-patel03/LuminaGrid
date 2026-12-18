import { apiBaseUrl } from "./public-website/productsApi.js";

async function csrfFetch(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const headers = { ...(options.headers || {}) };
  if (method !== "GET") {
    const csrf = await fetch(`${apiBaseUrl}/api/v1/csrf/`);
    const payload = await csrf.json();
    headers["X-CSRFToken"] = payload.csrfToken;
  }
  const response = await fetch(`${apiBaseUrl}${path}`, { ...options, method, headers });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error?.message || body.error || `Request failed (${response.status})`);
  return body;
}

export const operationsApi = {
  dashboard: () => csrfFetch("/api/v1/admin/dashboard/"),
  staff: () => csrfFetch("/api/v1/admin/staff/"),
  products: () => csrfFetch("/api/v1/admin/products/"),
  createProduct: (payload) => csrfFetch("/api/v1/admin/products/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
  updateProduct: (id, payload) => csrfFetch(`/api/v1/admin/products/${id}/`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
  deleteProduct: (id) => csrfFetch(`/api/v1/admin/products/${id}/`, { method: "DELETE" }),
  inquiries: () => csrfFetch("/api/v1/admin/inquiries/"),
  updateInquiry: (id, status) => csrfFetch(`/api/v1/admin/inquiries/${id}/`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) }),
  orders: () => csrfFetch("/api/v1/orders/"),
  updateOrder: (id, payload) => csrfFetch(`/api/v1/orders/${id}/`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
  services: () => csrfFetch("/api/v1/service-requests/"),
  updateService: (id, payload) => csrfFetch(`/api/v1/service-requests/${id}/`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
};
