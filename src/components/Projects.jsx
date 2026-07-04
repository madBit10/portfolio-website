import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-4 py-24">
      <h2 className="text-green-400 text-lg mb-8">
        <span className="text-neutral-600">$</span> ls ./projects
      </h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
