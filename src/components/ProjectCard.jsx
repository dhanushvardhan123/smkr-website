export default function ProjectCard({ status, title, category, description, launch }) {
  return (
    <article className="project-card">
      <span className="badge">{status}</span>
      <h3>{title}</h3>
      <p className="project-card__category">{category}</p>
      <p className="project-card__desc">{description}</p>

      {launch && <p className="project-card__launch">Expected Launch: {launch}</p>}
    </article>
  );
}