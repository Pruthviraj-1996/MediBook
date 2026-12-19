import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { labSeed } from "../data/mockData";

export default function Laboratory() {
  const [orders, setOrders] = useState(labSeed);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return !q
      ? orders
      : orders.filter((item) =>
          [item.patient, item.test, item.doctor, item.id].some((v) =>
            v.toLowerCase().includes(q),
          ),
        );
  }, [orders, query]);

  function updateStatus(id, status) {
    setOrders((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  }

  return (
    <>
      <PageHeader
        title="Laboratory"
        description="Lab orders, result processing and approval workflow."
        action={<button className="primary-button">+ New Lab Order</button>}
      />

      <div className="mini-stats">
        <div className="mini-card">
          <span>Total Orders</span>
          <strong>128</strong>
        </div>
        <div className="mini-card">
          <span>Pending</span>
          <strong>18</strong>
        </div>
        <div className="mini-card">
          <span>Processing</span>
          <strong>11</strong>
        </div>
        <div className="mini-card">
          <span>Approved Today</span>
          <strong>36</strong>
        </div>
      </div>

      <div className="panel">
        <div className="toolbar">
          <input
            className="search-input"
            placeholder="Search patient, test or order ID..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="secondary-button">Export Results</button>
        </div>

        <div className="table-wrap">
          <table className="data-table roomy">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Patient</th>
                <th>Test</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Status</th>
                <th>Workflow</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td className="strong-cell">{item.patient}</td>
                  <td>{item.test}</td>
                  <td>{item.doctor}</td>
                  <td>{item.date}</td>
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
                      <option>Processing</option>
                      <option>Approved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
