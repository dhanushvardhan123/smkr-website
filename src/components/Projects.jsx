import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="projects">
      <p className="eyebrow eyebrow--yellow">WHAT'S NEXT</p>
      <h2 className="projects__title">Upcoming Projects</h2>
      <p className="projects__sub">Explore the projects we are currently building.</p>

      <div className="grid-3 grid-3--wide">
        {projects.map((p) => (
          <ProjectCard key={p.id} {...p} />
        ))}
      </div>
    </section>
  );
}