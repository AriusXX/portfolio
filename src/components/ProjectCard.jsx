export default function ProjectCard({ project }) {
  return (
    <article className="border-b border-neutral-200 py-6">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-semibold">{project.name}</h3>
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-neutral-500 hover:text-neutral-900"
        >
          View code →
        </a>
      </div>
      <p className="mt-2 text-neutral-600">{project.description}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <li
            key={t}
            className="rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700"
          >
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}