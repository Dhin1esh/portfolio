import { competencies, education, profile, projects } from '../data/resume';

export default function AboutPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Intro */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
          About Me
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-base font-semibold text-sky-700">
          {profile.role} · {profile.organization}
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
          {profile.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-6 text-sm text-slate-600">
          <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-medium text-slate-700">
            📍 {profile.location}
          </span>
          <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-medium text-slate-700">
            💼 {profile.tenure}
          </span>
          <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-medium text-slate-700">
            🏦 {projects.length} Client Banking Implementations
          </span>
        </div>
      </section>

      {/* Core Competencies */}
      <section>
        <h2 className="text-2xl font-bold text-slate-900">Core Competencies</h2>
        <p className="mt-1 text-sm text-slate-600">
          Hands-on technical expertise spanning core banking platforms, automation, and cloud infrastructure.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {competencies.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <h3 className="text-lg font-bold text-slate-900">{group.category}</h3>
              <p className="mt-1.5 text-sm text-slate-500">{group.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-sky-100 bg-sky-50/80 px-3 py-1.5 text-xs font-medium text-sky-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Timeline & Education */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-2">
          <h2 className="text-xl font-bold text-slate-900">Professional Experience</h2>
          <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">{profile.organization}</h3>
                <p className="text-sm font-medium text-sky-700">{profile.role}</p>
              </div>
              <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                {profile.tenure}
              </span>
            </div>

            <div className="mt-5 space-y-3 border-l-2 border-sky-200 pl-4">
              {projects.map((p) => (
                <div key={p.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-sm font-semibold text-slate-900">
                      {p.client} ({p.region})
                    </span>
                    <span className="ml-2 text-xs text-slate-500">— {p.role}</span>
                  </div>
                  <span className="text-xs font-medium text-slate-500">{p.period}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="mt-6 text-sm font-semibold text-sky-700 transition-colors hover:text-sky-800"
            >
              Inspect detailed client responsibilities →
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900">Education</h2>
          <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 p-5">
            <span className="inline-block rounded-md bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-800">
              Graduation: {education.graduationYear}
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">{education.degree}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {education.institution}
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-sky-100 bg-sky-50/50 p-5">
            <p className="text-sm font-semibold text-slate-900">Want to collaborate?</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Reach out directly for T24 environment management, release upgrades, or DevOps roles.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-4 w-full rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
            >
              Contact Me
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
