import { useState } from "react";
import PageHeader from "../components/PageHeader";

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    hospital: "MedCore Multispeciality Hospital",
    email: "admin@medcore.demo",
    phone: "+91 98765 43210",
    address: "Main Road, Hyderabad, Telangana",
    timezone: "Asia/Kolkata",
  });

  function update(key, value) {
    setSaved(false);
    setSettings((current) => ({ ...current, [key]: value }));
  }

  function save(event) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage the hospital profile and frontend preferences."
      />

      <div className="settings-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Hospital Profile</h3>
              <p>These values are for the frontend demo.</p>
            </div>
          </div>

          <form onSubmit={save} className="form-grid">
            <label className="full-span">
              Hospital name
              <input
                value={settings.hospital}
                onChange={(e) => update("hospital", e.target.value)}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={settings.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </label>
            <label>
              Phone
              <input
                value={settings.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
            </label>
            <label className="full-span">
              Address
              <textarea
                rows="3"
                value={settings.address}
                onChange={(e) => update("address", e.target.value)}
              />
            </label>
            <label>
              Timezone
              <select
                value={settings.timezone}
                onChange={(e) => update("timezone", e.target.value)}
              >
                <option>Asia/Kolkata</option>
                <option>UTC</option>
              </select>
            </label>
            <div className="form-actions">
              <button className="primary-button">Save Changes</button>
              {saved && (
                <span className="save-message">Saved successfully</span>
              )}
            </div>
          </form>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Frontend Demo</h3>
              <p>Current implementation status</p>
            </div>
          </div>

          <div className="check-list">
            <div>
              <span>✓</span> Dashboard and analytics UI
            </div>
            <div>
              <span>✓</span> Patient management
            </div>
            <div>
              <span>✓</span> Appointment workflow
            </div>
            <div>
              <span>✓</span> Doctor directory
            </div>
            <div>
              <span>✓</span> Laboratory workflow
            </div>
            <div>
              <span>✓</span> Pharmacy inventory
            </div>
            <div>
              <span>✓</span> Billing and invoices
            </div>
            <div>
              <span>✓</span> Responsive layout
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
