export default function ServiceCard({ number, icon, title, description, tags, link }) {
  return (
    <article className="card">
      <div className="card__top">
        <span className="card__icon">{icon}</span>
        <span className="card__num">{number}</span>
      </div>

      <h3>{title}</h3>
      <p className="card__desc">{description}</p>

      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <a href={link} className="card__btn" target="_blank" rel="noreferrer">
        <span>Explore service</span>
        <span className="arrow-box">↗</span>
      </a>
    </article>
  );
}