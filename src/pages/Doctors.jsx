import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { doctorsSeed } from "../data/mockData";

export default function Doctors() {
  const [query, setQuery] = useState("");

  const doctors = useMemo(() => {
    const q = query.toLowerCase().trim();
    return !q
      ? doctorsSeed
      : doctorsSeed.filter((doc) =>
          [doc.name, doc.specialty].some((v) => v.toLowerCase().includes(q)),
        );
  }, [query]);

  return (
    <>
      <PageHeader
        title="Doctors"
        description="Doctors, specialties and current availability."
        action={<button className="primary-button">+ Add Doctor</button>}
      />

      <div className="toolbar standalone-toolbar">
        <input
          className="search-input"
          placeholder="Search doctor or specialty..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className="select-input">
          <option>All Specialties</option>
          <option>Cardiology</option>
          <option>General Medicine</option>
          <option>Orthopedics</option>
          <option>Dermatology</option>
        </select>
      </div>

      <div className="doctor-grid">
        {doctors.map((doctor) => (
          <div className="doctor-card panel" key={doctor.id}>
            <div className="doctor-top">
              <div className="doctor-avatar">
                {doctor.name.split(" ")[1]?.[0] || "D"}
              </div>
              <StatusBadge value={doctor.status} />
            </div>
            <h3>{doctor.name}</h3>
            <p>{doctor.specialty}</p>
            <div className="doctor-meta">
              <span>
                Experience<strong>{doctor.experience}</strong>
              </span>
              <span>
                Patients<strong>{doctor.patients}</strong>
              </span>
            </div>
            <button className="secondary-button full-width">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
