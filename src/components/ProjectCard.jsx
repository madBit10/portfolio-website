function ProjectCard({ project }) {
  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900/40 p-5 hover:border-green-500/40 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-neutral-100 font-semibold">{project.name}</h3>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-green-400 hover:underline shrink-0"
        >
          ↗ code
        </a>
      </div>

      <p className="mt-3 text-sm text-neutral-400 leading-6">{project.blurb}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded bg-neutral-800 px-2 py-0.5 text-xs text-neutral-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-6 border-t border-neutral-800 pt-3">
        {project.metrics.map((m) => (
          <div key={m.label}>
            <div className="text-green-400 text-sm font-semibold">{m.value}</div>
            <div className="text-[11px] text-neutral-500">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectCard;
