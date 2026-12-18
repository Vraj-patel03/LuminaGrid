import { apiBaseUrl } from "./productsApi.js";

export async function submitInquiry(inquiry) {
  const csrfResponse = await fetch(`${apiBaseUrl}/api/v1/csrf/`);
  if (!csrfResponse.ok) {
    throw new Error(`Could not initialize a secure submission (HTTP ${csrfResponse.status}).`);
  }

  const csrfPayload = await csrfResponse.json();
  if (!csrfPayload || typeof csrfPayload.csrfToken !== "string") {
    throw new Error("The server did not return a valid CSRF token.");
  }

  const response = await fetch(`${apiBaseUrl}/api/v1/inquiries/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfPayload.csrfToken,
    },
    body: JSON.stringify(inquiry),
  });

  const payload = await response.json();
  if (!response.ok) {
    const messages = Object.values(payload?.error ?? {})
      .flatMap((value) => Array.isArray(value) ? value : [value])
      .filter((value) => typeof value === "string");
    throw new Error(messages.join(" ") || `The inquiry service returned HTTP ${response.status}.`);
  }

  return payload;
}
