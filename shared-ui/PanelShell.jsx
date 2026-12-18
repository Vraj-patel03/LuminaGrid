export default function PanelShell({
  role,
  user,
  onSignOut,
  isSigningOut,
  signOutError,
  title,
  description,
  navigation,
  summary,
  modules,
  children,
  live = false,
}) {
  return (
    <div className="panel-app">
      <aside className="panel-sidebar">
        <a className="wordmark panel-wordmark" href="/" aria-label="LuminaGrid home">
          <span className="wordmark-name">lumina<span>grid</span></span>
          <span className="wordmark-tagline">DISPLAY ENGINEERING</span>
        </a>
        <span className="panel-role-label">{role} panel</span>
        <nav className="panel-navigation" aria-label={`${role} panel navigation`}>
          {navigation.map((item, index) => (
            <a
              className={index === 0 ? "panel-navigation-link panel-navigation-link--active" : "panel-navigation-link"}
              href={`#${item.id}`}
              key={item.id}
              aria-current={index === 0 ? "location" : undefined}
            >
              <span className="panel-nav-marker" aria-hidden="true">{index === 0 ? "◈" : "—"}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="panel-public-link" href="/">← Back to public website</a>
      </aside>

      <div className="panel-main">
        <header className="panel-topbar">
          <div className="panel-breadcrumb">
            <span>Workspace</span>
            <span aria-hidden="true">/</span>
            <strong>{role}</strong>
          </div>
          <div className="panel-account">
            <span>Signed in as <strong>{user.username}</strong></span>
            <button type="button" onClick={onSignOut} disabled={isSigningOut}>
              {isSigningOut ? "Signing out…" : "Sign out"}
            </button>
            {signOutError && <span className="panel-signout-error" role="alert">{signOutError}</span>}
          </div>
        </header>

        <main className="panel-content">
          <section className="panel-page-heading" id="overview">
            <div>
              <span className="eyebrow">{role} workspace</span>
              <h1>{title}</h1>
              <p>{description}</p>
            </div>
            <span className={live ? "panel-preview-note panel-live-note" : "panel-preview-note"}>
              {live ? "● Live workspace" : "Preview workspace"}
            </span>
          </section>

          <section className="panel-summary-grid" aria-label={`${role} overview metrics`}>
            {summary.map((item) => (
              <article className="panel-summary-card" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value ?? "—"}</strong>
                <small>{item.note || (item.value === undefined ? "Data unavailable" : "Live records")}</small>
              </article>
            ))}
          </section>

          {modules.length > 0 && (
            <section className="panel-modules" aria-label={`${role} modules`}>
              {modules.map((module) => (
                <article className="panel-module-card" id={module.id} key={module.id}>
                  <div className="panel-module-index">{module.index}</div>
                  <div className="panel-module-copy">
                    <h2>{module.label}</h2>
                    <p>{module.description}</p>
                  </div>
                  <span className="panel-module-status">Preview</span>
                </article>
              ))}
            </section>
          )}

          {children}

          <p className="panel-safety-note">
            Access is role-restricted. {live ? "Operational updates are saved to the database." : "Only assigned work is available in this workspace."}
          </p>
        </main>
      </div>
    </div>
  );
}
