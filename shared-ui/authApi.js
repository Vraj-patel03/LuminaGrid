import { apiBaseUrl } from "../public-website/productsApi.js";

export const panelPathByRole = {
  customer: "/user-panel",
  staff: "/staff-panel",
  admin: "/web-admin",
};

export class AuthApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "AuthApiError";
    this.status = status;
  }
}

async function getCsrfToken() {
  const response = await fetch(`${apiBaseUrl}/api/v1/csrf/`, { credentials: "same-origin" });
  if (!response.ok) {
    throw new AuthApiError(`Could not initialize a secure sign-in (HTTP ${response.status}).`, response.status);
  }

  const payload = await response.json();
  if (!payload || typeof payload.csrfToken !== "string") {
    throw new AuthApiError("The server did not return a valid CSRF token.", response.status);
  }
  return payload.csrfToken;
}

async function requestJson(path, options = {}) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    credentials: "same-origin",
    ...options,
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new AuthApiError(
      typeof payload?.error === "string" ? payload.error : `Authentication request failed (HTTP ${response.status}).`,
      response.status,
    );
  }
  return payload;
}

function userFromPayload(payload) {
  const user = payload?.user;
  if (!user || typeof user.username !== "string" || !panelPathByRole[user.role]) {
    throw new AuthApiError("The server returned an invalid account role.");
  }
  return user;
}

export async function signIn(username, password) {
  const csrfToken = await getCsrfToken();
  const payload = await requestJson("/api/v1/auth/login/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify({ username, password }),
  });
  return userFromPayload(payload);
}

export async function getCurrentUser() {
  const payload = await requestJson("/api/v1/auth/me/");
  return userFromPayload(payload);
}

export async function signOut() {
  const csrfToken = await getCsrfToken();
  await requestJson("/api/v1/auth/logout/", {
    method: "POST",
    headers: { "X-CSRFToken": csrfToken },
  });
}
