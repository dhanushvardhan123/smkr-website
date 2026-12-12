import ServiceCard from "./ServiceCard";

export default function ServiceSection({ group }) {
  return (
    <section className={`service-section service-section--${group.accent}`}>
      <p className="section-label">{group.label}</p>
      <h2>{group.title}</h2>
      <p className="section-sub">{group.subtitle}</p>

      <div className="grid-3">
        {group.services.map((service) => (
          <ServiceCard key={service.number} {...service} />
        ))}
      </div>
    </section>
  );
}