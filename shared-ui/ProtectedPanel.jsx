import { useEffect, useState } from "react";
import { AuthApiError, getCurrentUser, panelPathByRole, signOut } from "./authApi.js";

export default function ProtectedPanel({ role, component: Panel }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    getCurrentUser()
      .then((authenticatedUser) => {
        if (isCurrent) {
          setUser(authenticatedUser);
          setIsLoading(false);
        }
      })
      .catch((requestError) => {
        if (!isCurrent) return;
        if (requestError instanceof AuthApiError && requestError.status === 401) {
          const next = encodeURIComponent(window.location.pathname);
          window.location.replace(`/login?next=${next}`);
          return;
        }
        setError(requestError instanceof Error ? requestError.message : "Could not verify this account.");
        setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const handleSignOut = async () => {
    setIsLoggingOut(true);
    setLogoutError("");
    try {
      await signOut();
      window.location.replace("/login");
    } catch (requestError) {
      setLogoutError(requestError instanceof Error ? requestError.message : "Sign-out failed. Please try again.");
      setIsLoggingOut(false);
    }
  };

  if (isLoading) {
    return <main className="auth-page"><p className="auth-loading" role="status">Checking your account…</p></main>;
  }

  if (error) {
    return (
      <main className="auth-page">
        <section className="auth-card" role="alert">
          <span className="eyebrow">Account check failed</span>
          <h1>Workspace unavailable.</h1>
          <p>{error}</p>
          <button className="button button--primary" type="button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </section>
      </main>
    );
  }

  if (user.role !== role) {
    const ownPanel = panelPathByRole[user.role];
    return (
      <main className="auth-page">
        <section className="auth-card" role="alert">
          <span className="eyebrow">Access restricted</span>
          <h1>This workspace isn’t available to your account.</h1>
          <p>Your signed-in role is {user.role}. You can open the workspace assigned to your account.</p>
          {ownPanel && <a className="button button--primary" href={ownPanel}>Open my workspace</a>}
          <button className="auth-signout" type="button" onClick={handleSignOut} disabled={isLoggingOut}>
            {isLoggingOut ? "Signing out…" : "Sign out"}
          </button>
          {logoutError && <p className="auth-error" role="alert">{logoutError}</p>}
        </section>
      </main>
    );
  }

  return (
    <Panel
      user={user}
      onSignOut={handleSignOut}
      isSigningOut={isLoggingOut}
      signOutError={logoutError}
    />
  );
}
