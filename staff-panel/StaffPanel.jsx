import { useEffect, useState } from "react";
import PanelShell from "../shared-ui/PanelShell.jsx";
import { operationsApi } from "../operationsApi.js";

export default function StaffPanel({ user, onSignOut, isSigningOut, signOutError }) {
  const [services, setServices] = useState([]);
  const [error, setError] = useState("");

  const load = () => operationsApi.services()
    .then((data) => setServices(data.results))
    .catch((requestError) => setError(requestError instanceof Error ? requestError.message : "Could not load assigned work."));

  useEffect(() => { load(); }, []);

  return (
    <PanelShell
      role="Staff"
      user={user}
      onSignOut={onSignOut}
      isSigningOut={isSigningOut}
      signOutError={signOutError}
      title="Your work overview."
      description="Live assigned installation and service work."
      navigation={[{ id: "overview", label: "Overview" }, { id: "assigned-work", label: "Assigned work" }]}
      summary={[{ label: "Assigned work", value: services.length }]}
      modules={[]}
      live
    >
      {error && <p className="auth-error" role="alert">{error}</p>}
      <section className="admin-section" id="assigned-work">
        <div className="admin-section-heading"><div><span className="eyebrow">Field operations</span><h2>Assigned service requests</h2></div><span className="admin-count">{services.length}</span></div>
        <div className="admin-record-list">
          {services.length === 0 && <p className="admin-empty-state">No service requests are currently assigned to you.</p>}
          {services.map((item) => (
            <article className="admin-record admin-record--stacked" key={item.id}>
              <div className="admin-record-main">
                <div className="admin-record-title"><strong>{item.subject}</strong><span className="admin-tag">{item.priority} priority</span></div>
                <p>{item.customer_name || "Customer"}{item.email ? ` · ${item.email}` : ""}{item.phone ? ` · ${item.phone}` : ""}</p>
                <p className="admin-record-message">{item.description}</p>
              </div>
              <div className="staff-work-controls">
                <textarea defaultValue={item.internal_notes} aria-label={`Progress notes for ${item.subject}`} placeholder="Add progress notes…" onBlur={(event) => {
                  if (event.target.value !== item.internal_notes) {
                    operationsApi.updateService(item.id, { internal_notes: event.target.value })
                      .then(load)
                      .catch((requestError) => setError(requestError instanceof Error ? requestError.message : "Could not save notes."));
                  }
                }} />
                <select aria-label={`Status for ${item.subject}`} value={item.status} onChange={(event) => operationsApi.updateService(item.id, { status: event.target.value }).then(load).catch((requestError) => setError(requestError instanceof Error ? requestError.message : "Could not update status."))}>
                <option value="assigned">Assigned</option><option value="in_progress">In progress</option><option value="resolved">Resolved</option><option value="closed">Closed</option>
                </select>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PanelShell>
  );
}
