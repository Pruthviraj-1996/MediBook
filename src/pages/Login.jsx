import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@medcore.demo");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    if (!email || !password) {
      setError("Enter both email and password.");
      return;
    }
    localStorage.setItem(
      "medcore-demo-user",
      JSON.stringify({ email, role: "Hospital Administrator" }),
    );
    navigate("/");
  }

  return (
    <div className="login-page">
      <div className="login-panel">
        <div className="login-brand">
          <div className="brand-mark">M</div>
          <div>
            <div className="brand-title dark">MedCore</div>
            <div className="brand-subtitle dark-sub">Hospital Management</div>
          </div>
        </div>

        <h1>Welcome back</h1>
        <p className="login-subtitle">
          Sign in to access your hospital dashboard.
        </p>

        <form onSubmit={submit} className="login-form">
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error && <div className="form-error">{error}</div>}

          <button className="primary-button large" type="submit">
            Sign in
          </button>
        </form>

        <div className="demo-credentials">
          Demo credentials are prefilled for frontend testing.
        </div>
      </div>

      <div className="login-side">
        <div className="login-side-inner">
          <div className="eyebrow">MEDCORE HMS</div>
          <h2>One workspace for hospital operations.</h2>
          <p>
            Patients, appointments, doctors, lab, pharmacy and billing —
            connected in one frontend experience.
          </p>
          <div className="login-feature-grid">
            <div>
              <strong>9</strong>
              <span>Role model supported</span>
            </div>
            <div>
              <strong>7</strong>
              <span>Core modules</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Workflow ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
