import { useState } from "react";
import { AuthApiError, panelPathByRole, signIn } from "./authApi.js";

export default function LoginPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setError("");

    try {
      const user = await signIn(values.get("username"), values.get("password"));
      const roleHome = panelPathByRole[user.role];
      if (!roleHome) {
        throw new AuthApiError("This account has no configured panel. Contact an administrator.");
      }

      const requestedPath = new URLSearchParams(window.location.search).get("next");
      window.location.assign(requestedPath === roleHome ? requestedPath : roleHome);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Sign-in failed. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <a className="wordmark auth-wordmark" href="/" aria-label="LuminaGrid home">
          <span className="wordmark-name">lumina<span>grid</span></span>
          <span className="wordmark-tagline">DISPLAY ENGINEERING</span>
        </a>
        <span className="eyebrow">Account access</span>
        <h1 id="login-title">Sign in to your workspace.</h1>
        <p>Use the account details provided by your administrator.</p>
        <form className="auth-form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
          <label>
            Username
            <input name="username" type="text" autoComplete="username" required />
          </label>
          <label>
            Password
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="button button--primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="auth-note">
          No default credentials are provided. For first-time setup, run <code>python manage.py createsuperuser</code>
          from the backend directory using the same database configuration as the API. Superusers receive Admin access.
          Public registration is disabled.
        </p>
        <a className="auth-back-link" href="/">← Return to the public website</a>
      </section>
    </main>
  );
}
