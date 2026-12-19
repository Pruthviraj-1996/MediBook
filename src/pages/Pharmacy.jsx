import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { medicineSeed } from "../data/mockData";

export default function Pharmacy() {
  const [query, setQuery] = useState("");

  const medicines = useMemo(() => {
    const q = query.toLowerCase().trim();
    return !q
      ? medicineSeed
      : medicineSeed.filter((m) =>
          [m.name, m.category, m.id].some((v) => v.toLowerCase().includes(q)),
        );
  }, [query]);

  return (
    <>
      <PageHeader
        title="Pharmacy"
        description="Medicine inventory, stock levels and expiry tracking."
        action={<button className="primary-button">+ Add Medicine</button>}
      />

      <div className="mini-stats">
        <div className="mini-card">
          <span>Total Medicines</span>
          <strong>312</strong>
        </div>
        <div className="mini-card">
          <span>Low Stock</span>
          <strong>12</strong>
        </div>
        <div className="mini-card">
          <span>Near Expiry</span>
          <strong>7</strong>
        </div>
        <div className="mini-card">
          <span>Dispensed Today</span>
          <strong>186</strong>
        </div>
      </div>

      <div className="panel">
        <div className="toolbar">
          <input
            className="search-input"
            placeholder="Search medicine or category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select className="select-input">
            <option>All Stock Status</option>
            <option>In Stock</option>
            <option>Low Stock</option>
          </select>
        </div>

        <div className="table-wrap">
          <table className="data-table roomy">
            <thead>
              <tr>
                <th>Medicine ID</th>
                <th>Medicine</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Reorder Level</th>
                <th>Expiry</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td className="strong-cell">{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.stock}</td>
                  <td>{item.reorder}</td>
                  <td>{item.expiry}</td>
                  <td>
                    <StatusBadge value={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="alert-banner">
        <div className="alert-icon">⚠</div>
        <div>
          <strong>Low-stock alert</strong>
          <p>
            Amoxicillin 500mg and Atorvastatin 20mg are below reorder level.
          </p>
        </div>
      </div>
    </>
  );
}
