export default function StatusBadge({ value }) {
  const key = String(value).toLowerCase().replaceAll(" ", "-");

  return <span className={`status-badge status-${key}`}>{value}</span>;
}
