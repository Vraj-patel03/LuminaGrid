import { apiBaseUrl } from "./productsApi.js";

export async function submitOrder(order) {
  const csrfResponse = await fetch(`${apiBaseUrl}/api/v1/csrf/`);
  if (!csrfResponse.ok) throw new Error(`Could not initialize a secure submission (HTTP ${csrfResponse.status}).`);
  const csrfPayload = await csrfResponse.json();
  const response = await fetch(`${apiBaseUrl}/api/v1/orders/create/`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-CSRFToken": csrfPayload.csrfToken },
    body: JSON.stringify(order),
  });
  const payload = await response.json();
  if (!response.ok) {
    const messages = Object.values(payload?.error ?? {}).flatMap((value) => Array.isArray(value) ? value : [value]).filter(Boolean);
    throw new Error(messages.join(" ") || `The order service returned HTTP ${response.status}.`);
  }
  return payload;
}
