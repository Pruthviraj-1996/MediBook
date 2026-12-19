export default function PageHeader({ title, description, action }) {
  return (
    <div className="content-heading">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}
