import { Link } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge'

function PatientPortal() {
  return (
    <div>

      {/* Welcome */}
      <section className="welcome-banner">
        <div>
          <div className="eyebrow">PATIENT PORTAL</div>

          <h2>Welcome back, John Doe</h2>

          <p>
            View appointments, medical records, reports and invoices.
          </p>
        </div>

        <div className="welcome-illustration">
          👤
        </div>
      </section>

      {/* Summary Cards */}
      <section className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon tone-blue">📅</div>

          <div>
            <div className="stat-label">
              Next Appointment
            </div>

            <div className="stat-value">
              24 Sep
            </div>

            <div className="stat-note note-blue">
              10:30 AM
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon tone-green">🧪</div>

          <div>
            <div className="stat-label">
              Lab Reports
            </div>

            <div className="stat-value">
              8
            </div>

            <div className="stat-note note-green">
              2 new reports
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon tone-violet">💊</div>

          <div>
            <div className="stat-label">
              Prescriptions
            </div>

            <div className="stat-value">
              4
            </div>

            <div className="stat-note note-violet">
              Current medicines
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon tone-amber">₹</div>

          <div>
            <div className="stat-label">
              Outstanding
            </div>

            <div className="stat-value">
              ₹1,200
            </div>

            <div className="stat-note note-amber">
              Pending invoice
            </div>
          </div>
        </div>

      </section>

      {/* Appointment + Reports */}
      <section className="dashboard-two-col">

        {/* Appointment */}
        <section className="panel">

          <div className="panel-heading">
            <div>
              <h3>Upcoming Appointment</h3>
              <p>Your next scheduled visit</p>
            </div>

            <Link
              to="/appointments"
              className="text-link"
            >
              Manage
            </Link>
          </div>

          <div className="portal-appointment">

            <div className="portal-date">
              <strong>24</strong>
              <span>SEP</span>
            </div>

            <div>
              <strong>
                Cardiology Follow-up
              </strong>

              <span>
                Dr. Kumar • 10:30 AM
              </span>

              <span>
                Consultation Room 2
              </span>
            </div>

            <StatusBadge value="Confirmed" />

          </div>

        </section>

        {/* Reports */}
        <section className="panel">

          <div className="panel-heading">
            <div>
              <h3>Recent Reports</h3>
              <p>Latest laboratory reports</p>
            </div>

            <Link
              to="/laboratory"
              className="text-link"
            >
              View all
            </Link>
          </div>

          <div className="report-list">

            <div>
              <strong>
                Complete Blood Count
              </strong>

              <span>
                23 Sep 2026 • Approved
              </span>
            </div>

            <div>
              <strong>
                Lipid Profile
              </strong>

              <span>
                22 Sep 2026 • Approved
              </span>
            </div>

            <div>
              <strong>
                Thyroid Panel
              </strong>

              <span>
                22 Sep 2026 • Processing
              </span>
            </div>

          </div>

        </section>

      </section>

      {/* Records */}
      <section className="panel">

        <div className="panel-heading">
          <div>
            <h3>My Health Records</h3>

            <p>
              Quick access to your hospital information
            </p>
          </div>
        </div>

        <div className="portal-cards">

          <Link
            className="portal-card"
            to="/patients/P-1001"
          >
            <span>🩺</span>

            <strong>
              Medical Records
            </strong>

            <small>
              Vitals, diagnosis and treatment history
            </small>
          </Link>

          <Link
            className="portal-card"
            to="/prescriptions"
          >
            <span>💊</span>

            <strong>
              Prescriptions
            </strong>

            <small>
              Current medicines and instructions
            </small>
          </Link>

          <Link
            className="portal-card"
            to="/laboratory"
          >
            <span>🧪</span>

            <strong>
              Lab Reports
            </strong>

            <small>
              View recent test results
            </small>
          </Link>

          <Link
            className="portal-card"
            to="/billing"
          >
            <span>₹</span>

            <strong>
              Invoices
            </strong>

            <small>
              Track balances and payment status
            </small>
          </Link>

        </div>

      </section>

      {/* Payment */}
      <section className="panel payment-panel">

        <div>
          <h3>Outstanding Invoice</h3>

          <p>
            Invoice INV-9004 • Dermatology Consultation
          </p>
        </div>

        <div className="payment-right">
          <strong>₹1,200</strong>

          <StatusBadge value="Overdue" />

          <button
            className="primary-button"
            type="button"
          >
            Pay Now
          </button>
        </div>

      </section>

    </div>
  )
}

export default PatientPortal