import { Link } from 'react-router-dom'
import { appointmentsSeed, patientsSeed, labSeed } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'

function DoctorDashboard() {
  const pendingLabs = labSeed.filter(
    (item) => item.status !== 'Approved'
  )

  return (
    <div>

      {/* Welcome */}
      <section className="welcome-banner">
        <div>
          <div className="eyebrow">DOCTOR WORKSPACE</div>

          <h2>Good morning, Dr. Smith</h2>

          <p>
            Review appointments, patients, lab results and prescriptions.
          </p>
        </div>

        <div className="welcome-illustration">
          🩺
        </div>
      </section>

      {/* Today's Appointments + Patient Lookup */}
      <section className="doctor-dashboard-grid">

        <div className="panel">

          <div className="panel-heading">
            <div>
              <h3>Today's Appointments</h3>
              <p>Upcoming patient encounters</p>
            </div>

            <Link to="/appointments" className="text-link">
              View all
            </Link>
          </div>

          <div className="doctor-timeline">

            {appointmentsSeed.slice(0, 5).map((appointment) => (

              <div
                className="doctor-slot"
                key={appointment.id}
              >

                <div className="doctor-time">
                  {appointment.time}
                </div>

                <div className="doctor-slot-line"></div>

                <div className="doctor-slot-copy">

                  <strong>
                    {appointment.patient}
                  </strong>

                  <span>
                    {appointment.department}
                  </span>

                </div>

                <StatusBadge
                  value={appointment.status}
                />

              </div>

            ))}

          </div>

        </div>

        {/* Patient Lookup */}
        <div className="panel">

          <div className="panel-heading">
            <div>
              <h3>Patient Lookup</h3>
              <p>Quick access to records</p>
            </div>
          </div>

          <input
            className="search-input"
            placeholder="Search patient name or ID..."
          />

          <div className="lookup-list">

            {patientsSeed.slice(0, 4).map((patient) => (

              <Link
                key={patient.id}
                to={`/patients/${patient.id}`}
                className="lookup-item"
              >

                <div className="mini-avatar">
                  {patient.name.charAt(0)}
                </div>

                <div>
                  <strong>{patient.name}</strong>

                  <span>
                    {patient.id} • {patient.department}
                  </span>
                </div>

                <span>›</span>

              </Link>

            ))}

          </div>

        </div>

      </section>

      {/* Pending Labs + Follow-up */}
      <section className="doctor-dashboard-grid">

        <div className="panel">

          <div className="panel-heading">
            <div>
              <h3>Pending Lab Approvals</h3>
              <p>Reports waiting for review</p>
            </div>

            <Link
              to="/laboratory"
              className="text-link"
            >
              Open lab
            </Link>
          </div>

          <div className="lookup-list">

            {pendingLabs.map((lab) => (

              <div
                className="lookup-item"
                key={lab.id}
              >

                <div className="mini-avatar lab">
                  🧪
                </div>

                <div>
                  <strong>{lab.test}</strong>

                  <span>
                    {lab.patient} • {lab.date}
                  </span>
                </div>

                <StatusBadge value={lab.status} />

              </div>

            ))}

          </div>

        </div>

        {/* Follow-up Calendar */}
        <div className="panel">

          <div className="panel-heading">

            <div>
              <h3>Follow-up Calendar</h3>
              <p>Upcoming patient follow-ups</p>
            </div>

          </div>

          <div className="follow-up-list">

            <div>
              <strong>24 Sep</strong>
              <span>Priya Sharma • Cardiology follow-up</span>
            </div>

            <div>
              <strong>26 Sep</strong>
              <span>John Doe • Medication review</span>
            </div>

            <div>
              <strong>29 Sep</strong>
              <span>Ananya Reddy • Dermatology review</span>
            </div>

          </div>

        </div>

      </section>

      {/* Prescription Shortcuts */}
      <section className="panel">

        <div className="panel-heading">

          <div>
            <h3>Prescription Shortcuts</h3>
            <p>Common clinical actions</p>
          </div>

          <Link
            to="/prescriptions"
            className="primary-button"
          >
            Create Prescription
          </Link>

        </div>

        <div className="quick-grid">

          <Link
            to="/prescriptions"
            className="quick-tile"
          >
            <span>💊</span>

            <strong>New Prescription</strong>

            <small>
              Add medicine and dosage
            </small>
          </Link>

          <Link
            to="/patients/P-1001"
            className="quick-tile"
          >
            <span>📄</span>

            <strong>Medical Record</strong>

            <small>
              Review patient history
            </small>
          </Link>

          <Link
            to="/laboratory"
            className="quick-tile"
          >
            <span>🧪</span>

            <strong>Lab Orders</strong>

            <small>
              Review test results
            </small>
          </Link>

          <Link
            to="/appointments"
            className="quick-tile"
          >
            <span>📅</span>

            <strong>Follow-up</strong>

            <small>
              Schedule patient visit
            </small>
          </Link>

        </div>

      </section>

    </div>
  )
}

export default DoctorDashboard