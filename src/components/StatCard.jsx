export default function StatCard({ icon, label, value, note, tone = "blue" }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon tone-${tone}`}>{icon}</div>
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        <div className={`stat-note note-${tone}`}>{note}</div>
      </div>
    </div>
  );
}
