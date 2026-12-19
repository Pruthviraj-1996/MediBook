import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { appointmentsSeed } from "../data/mockData";

export default function Appointments() {
  const [appointments, setAppointments] = useState(appointmentsSeed);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    patient: "",
    doctor: "Dr. Smith",
    department: "General Medicine",
    time: "09:00 AM",
    type: "Consultation",
  });

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return appointments.filter((item) => {
      const matchesQuery =
        !q ||
        [item.patient, item.doctor, item.department].some((v) =>
          String(v).toLowerCase().includes(q),
        );
      const matchesStatus = status === "All" || item.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [appointments, query, status]);

  function addAppointment(event) {
    event.preventDefault();
    setAppointments((current) => [
      ...current,
      {
        id: Date.now(),
        ...form,
        status: "Pending",
      },
    ]);
    setShowForm(false);
    setForm({
      patient: "",
      doctor: "Dr. Smith",
      department: "General Medicine",
      time: "09:00 AM",
      type: "Consultation",
    });
  }

  function updateStatus(id, nextStatus) {
    setAppointments((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item,
      ),
    );
  }

  return (
    <>
      <PageHeader
        title="Appointments"
        description="Book, track and update patient visits."
        action={
          <button className="primary-button" onClick={() => setShowForm(true)}>
            + New Appointment
          </button>
        }
      />

      <div className="mini-stats">
        <div className="mini-card">
          <span>Today</span>
          <strong>342</strong>
        </div>
        <div className="mini-card">
          <span>Confirmed</span>
          <strong>
            {appointments.filter((a) => a.status === "Confirmed").length}
          </strong>
        </div>
        <div className="mini-card">
          <span>Pending</span>
          <strong>
            {appointments.filter((a) => a.status === "Pending").length}
          </strong>
        </div>
        <div className="mini-card">
          <span>Completed</span>
          <strong>
            {appointments.filter((a) => a.status === "Completed").length}
          </strong>
        </div>
      </div>

      <div className="panel">
        <div className="toolbar">
          <input
            className="search-input"
            placeholder="Search patient, doctor or department..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="select-input"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>All</option>
            <option>Pending</option>
            <option>Confirmed</option>
            <option>Completed</option>
          </select>
        </div>

        <div className="table-wrap">
          <table className="data-table roomy">
            <thead>
              <tr>
                <th>Time</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Type</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>{item.time}</td>
                  <td className="strong-cell">{item.patient}</td>
                  <td>{item.doctor}</td>
                  <td>{item.department}</td>
                  <td>{item.type}</td>
                  <td>
                    <StatusBadge value={item.status} />
                  </td>
                  <td>
                    <select
                      className="compact-select"
                      value={item.status}
                      onChange={(e) => updateStatus(item.id, e.target.value)}
                    >
                      <option>Pending</option>
                      <option>Confirmed</option>
                      <option>Completed</option>
                    </select>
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
                <h3>New Appointment</h3>
                <p>Create a demo booking for the frontend.</p>
              </div>
              <button
                className="icon-button subtle"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={addAppointment} className="form-grid">
              <label className="full-span">
                Patient name
                <input
                  required
                  value={form.patient}
                  onChange={(e) =>
                    setForm({ ...form, patient: e.target.value })
                  }
                />
              </label>
              <label>
                Doctor
                <select
                  value={form.doctor}
                  onChange={(e) => setForm({ ...form, doctor: e.target.value })}
                >
                  <option>Dr. Smith</option>
                  <option>Dr. Kumar</option>
                  <option>Dr. Patel</option>
                  <option>Dr. Rao</option>
                </select>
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
                </select>
              </label>
              <label>
                Time
                <input
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                />
              </label>
              <label>
                Type
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option>Consultation</option>
                  <option>Follow-up</option>
                  <option>Emergency</option>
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
                <button className="primary-button">Create Appointment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
