export default function ProjectCard({ project, compact = false }) {
  const visibleItems = compact
    ? project.responsibilities.slice(0, 3)
    : project.responsibilities;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-slate-900">{project.client}</h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              {project.region}
            </span>
          </div>
          <p className="mt-1 text-sm font-medium text-sky-700">{project.role}</p>
        </div>

        <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
          {project.period}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.summary}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-800"
          >
            {tech}
          </span>
        ))}
      </div>

      <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
        {visibleItems.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
