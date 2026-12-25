export default function PageHeader({
  label,
  title,
  description,
}) {
  return (
    <section className="page-header">
      <div className="container">
        <span className="eyebrow">{label}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}