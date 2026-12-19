import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { invoiceSeed } from "../data/mockData";

export default function Billing() {
  const [invoices, setInvoices] = useState(invoiceSeed);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return !q
      ? invoices
      : invoices.filter((item) =>
          [item.id, item.patient, item.service].some((v) =>
            v.toLowerCase().includes(q),
          ),
        );
  }, [invoices, query]);

  const paid = invoices
    .filter((i) => i.status === "Paid")
    .reduce((sum, i) => sum + i.amount, 0);
  const pending = invoices
    .filter((i) => i.status === "Pending")
    .reduce((sum, i) => sum + i.amount, 0);
  const overdue = invoices
    .filter((i) => i.status === "Overdue")
    .reduce((sum, i) => sum + i.amount, 0);

  function markPaid(id) {
    setInvoices((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: "Paid" } : item,
      ),
    );
  }

  return (
    <>
      <PageHeader
        title="Billing & Invoices"
        description="Track invoices, collections and outstanding balances."
        action={<button className="primary-button">+ Create Invoice</button>}
      />

      <div className="finance-cards">
        <div className="finance-card">
          <span>Total Collected</span>
          <strong>₹{paid.toLocaleString("en-IN")}</strong>
          <small>This demo period</small>
        </div>
        <div className="finance-card">
          <span>Pending</span>
          <strong>₹{pending.toLocaleString("en-IN")}</strong>
          <small>Awaiting payment</small>
        </div>
        <div className="finance-card danger">
          <span>Overdue</span>
          <strong>₹{overdue.toLocaleString("en-IN")}</strong>
          <small>Follow-up required</small>
        </div>
      </div>

      <div className="panel">
        <div className="toolbar">
          <input
            className="search-input"
            placeholder="Search invoice, patient or service..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="secondary-button">Download Report</button>
        </div>

        <div className="table-wrap">
          <table className="data-table roomy">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Patient</th>
                <th>Service</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((invoice) => (
                <tr key={invoice.id}>
                  <td>{invoice.id}</td>
                  <td className="strong-cell">{invoice.patient}</td>
                  <td>{invoice.service}</td>
                  <td>₹{invoice.amount.toLocaleString("en-IN")}</td>
                  <td>{invoice.date}</td>
                  <td>
                    <StatusBadge value={invoice.status} />
                  </td>
                  <td>
                    {invoice.status !== "Paid" ? (
                      <button
                        className="table-action"
                        onClick={() => markPaid(invoice.id)}
                      >
                        Mark paid
                      </button>
                    ) : (
                      <span className="muted">Completed</span>
                    )}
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
