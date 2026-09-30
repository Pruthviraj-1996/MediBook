import { Link, useParams } from 'react-router-dom'
import { patientsSeed } from '../data/mockData'
import StatusBadge from '../components/StatusBadge'

function PatientDetails() {
  const { id } = useParams()

  const patient =
    patientsSeed.find((item) => item.id === id) || patientsSeed[0]

  return (
    <div>
      <div className="breadcrumb">
        <Link to="/patients">Patients</Link>
        <span>›</span>
        <span>Patient Details</span>
      </div>

      <section className="patient-profile-banner">
        <div className="patient-avatar-large">
          {patient.name.charAt(0)}
        </div>

        <div className="patient-profile-copy">
          <div className="eyebrow">PATIENT PROFILE</div>
          <h2>{patient.name}</h2>
          <p>
            {patient.id} • {patient.age} years • {patient.gender} • Blood group{' '}
            {patient.blood}
          </p>
        </div>

        <div className="patient-profile-actions">
          <StatusBadge value={patient.status} />
          <button className="primary-button" type="button">
            Edit Patient
          </button>
        </div>
      </section>

      <div className="patient-detail-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Patient Information</h3>
              <p>Basic registration information</p>
            </div>
          </div>

          <div className="detail-grid">
            <div>
              <span>Patient ID</span>
              <strong>{patient.id}</strong>
            </div>

            <div>
              <span>Phone</span>
              <strong>{patient.phone}</strong>
            </div>

            <div>
              <span>Department</span>
              <strong>{patient.department}</strong>
            </div>

            <div>
              <span>Blood Group</span>
              <strong>{patient.blood}</strong>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Clinical Summary</h3>
              <p>Electronic medical record</p>
            </div>
          </div>

          <div className="summary-block">
            <div>
              <span>Diagnosis</span>
              <strong>Hypertension — follow-up advised</strong>
            </div>

            <div>
              <span>Allergies</span>
              <strong>Penicillin</strong>
            </div>

            <div>
              <span>Treatment Plan</span>
              <strong>Continue medication and review after 30 days</strong>
            </div>
          </div>
        </section>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Vitals</h3>
            <p>Most recent recorded values</p>
          </div>
        </div>

        <div className="vitals-grid">
          <div>
            <span>Blood Pressure</span>
            <strong>128/82</strong>
            <small>mmHg</small>
          </div>

          <div>
            <span>Heart Rate</span>
            <strong>76</strong>
            <small>bpm</small>
          </div>

          <div>
            <span>Temperature</span>
            <strong>98.4</strong>
            <small>°F</small>
          </div>

          <div>
            <span>SpO₂</span>
            <strong>98</strong>
            <small>%</small>
          </div>
        </div>
      </section>

      <div className="patient-detail-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Medication History</h3>
              <p>Current medicines</p>
            </div>
          </div>

          <div className="medicine-list">
            <div>
              <strong>Metformin 500mg</strong>
              <span>1 tablet • Twice daily</span>
            </div>

            <div>
              <strong>Atorvastatin 20mg</strong>
              <span>1 tablet • Nightly</span>
            </div>

            <div>
              <strong>Amlodipine 5mg</strong>
              <span>1 tablet • Morning</span>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Encounter</h3>
              <p>Latest medical visit</p>
            </div>
          </div>

          <div className="summary-block">
            <div>
              <span>Doctor</span>
              <strong>Dr. Smith</strong>
            </div>

            <div>
              <span>Date</span>
              <strong>23 Sep 2026</strong>
            </div>

            <div>
              <span>Purpose</span>
              <strong>General medicine follow-up</strong>
            </div>
          </div>
        </section>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Patient Timeline</h3>
            <p>Recent clinical activity</p>
          </div>

          <div className="button-row">
            <Link className="secondary-button" to="/appointments">
              Book Appointment
            </Link>

            <Link className="primary-button" to="/prescriptions">
              New Prescription
            </Link>
          </div>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker">✓</div>
            <div>
              <strong>Consultation completed</strong>
              <span>Dr. Smith • 23 Sep 2026</span>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker">🧪</div>
            <div>
              <strong>Lab report approved</strong>
              <span>Complete Blood Count • 23 Sep 2026</span>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker">💊</div>
            <div>
              <strong>Prescription created</strong>
              <span>Dr. Smith • 23 Sep 2026</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PatientDetails