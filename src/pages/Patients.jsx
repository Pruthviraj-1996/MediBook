import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { patientsSeed } from "../data/mockData";

export default function Patients() {
  const [patients, setPatients] = useState(patientsSeed);
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "Female",
    phone: "",
    department: "General Medicine",
    blood: "O+",
  });

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return patients;
    return patients.filter((p) =>
      [p.id, p.name, p.phone, p.department].some((value) =>
        String(value).toLowerCase().includes(q),
      ),
    );
  }, [patients, query]);

  function addPatient(event) {
    event.preventDefault();
    const next = {
      id: `P-${1000 + patients.length + 1}`,
      ...form,
      age: Number(form.age),
      status: "Active",
    };
    setPatients((current) => [next, ...current]);
    setForm({
      name: "",
      age: "",
      gender: "Female",
      phone: "",
      department: "General Medicine",
      blood: "O+",
    });
    setShowForm(false);
  }

  return (
    <>
      <PageHeader
        title="Patient Registry"
        description={`${filtered.length} patient records`}
        action={
          <button className="primary-button" onClick={() => setShowForm(true)}>
            + Add Patient
          </button>
        }
      />

      <div className="panel">
        <div className="toolbar">
          <input
            className="search-input"
            placeholder="Search by name, ID, phone or department..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select className="select-input">
            <option>All Departments</option>
            <option>Cardiology</option>
            <option>General Medicine</option>
            <option>Orthopedics</option>
            <option>Dermatology</option>
          </select>
        </div>

        <div className="table-wrap">
          <table className="data-table roomy">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Patient</th>
                <th>Age / Gender</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Blood</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td className="strong-cell">
                    <Link className="table-link" to={`/patients/${patient.id}`}>
                      {patient.name}
                    </Link>
                  </td>
                  <td>
                    {patient.age} / {patient.gender}
                  </td>
                  <td>{patient.phone}</td>
                  <td>{patient.department}</td>
                  <td>{patient.blood}</td>
                  <td>
                    <StatusBadge value={patient.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="modal-backdrop" onMouseDown={() => setShowForm(false)}>
          <div className="modal-card" onMouseDown={(e) => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h3>Register Patient</h3>
                <p>Create a new patient record.</p>
              </div>
              <button
                className="icon-button subtle"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={addPatient} className="form-grid">
              <label>
                Full name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label>
                Age
                <input
                  required
                  type="number"
                  min="0"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                />
              </label>
              <label>
                Gender
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                >
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Phone
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>
              <label>
                Department
                <select
                  value={form.department}
                  onChange={(e) =>
                    setForm({ ...form, department: e.target.value })
                  }
                >
                  <option>General Medicine</option>
                  <option>Cardiology</option>
                  <option>Orthopedics</option>
                  <option>Dermatology</option>
                  <option>ENT</option>
                </select>
              </label>
              <label>
                Blood group
                <select
                  value={form.blood}
                  onChange={(e) => setForm({ ...form, blood: e.target.value })}
                >
                  <option>O+</option>
                  <option>O-</option>
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B-</option>
                  <option>AB+</option>
                  <option>AB-</option>
                </select>
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button className="primary-button">Save Patient</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
