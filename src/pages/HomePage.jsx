import ProjectCard from '../components/ProjectCard';
import { competencies, highlights, profile, projects } from '../data/resume';

export default function HomePage({ onNavigate }) {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="space-y-16 pb-16 sm:space-y-20 sm:pb-24">
      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-white via-sky-50/40 to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-semibold text-sky-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {profile.location} · Open to New Opportunities
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Hi, I&apos;m {profile.name}
              </h1>
              <p className="mt-3 text-lg font-semibold text-sky-700 sm:text-xl">
                {profile.headline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {profile.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-700"
                >
                  Explore Projects
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  About &amp; Skills
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                >
                  Contact Me
                </button>
              </div>
            </div>

            {/* Quick Profile Summary Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Current / Latest Role
                </p>
                <h2 className="mt-2 text-base font-bold text-slate-900">
                  {profile.role}
                </h2>
                <p className="mt-1 text-sm font-medium text-sky-700">
                  {profile.organization}
                </p>
                <p className="mt-1 text-xs text-slate-500">{profile.tenure}</p>

                <dl className="mt-6 space-y-3 border-t border-slate-100 pt-4 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-500">Location</dt>
                    <dd className="font-medium text-slate-900">{profile.location}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-500">Email</dt>
                    <dd className="truncate font-medium text-slate-900">
                      <a
                        href={`mailto:${profile.email}`}
                        className="hover:text-sky-600"
                      >
                        {profile.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-500">Phone</dt>
                    <dd className="font-medium text-slate-900">{profile.phone}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Highlights Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
              >
                <p className="text-xs font-medium text-slate-500">{item.label}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{item.value}</p>
                <p className="mt-1 text-xs text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
              Core Competencies
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Core Banking Meets Cloud &amp; DevOps
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="self-start text-sm font-semibold text-sky-700 transition-colors hover:text-sky-800 sm:self-auto"
          >
            View full skillset →
          </button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {competencies.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <h3 className="text-base font-bold text-slate-900">{group.category}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {group.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Banking Implementations */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
              Featured Engagements
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Recent Banking Implementations
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="self-start text-sm font-semibold text-sky-700 transition-colors hover:text-sky-800 sm:self-auto"
          >
            View all {projects.length} projects →
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} compact />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-sky-200 bg-sky-50/70 p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Looking for a T24 Environment &amp; Cloud Deployment Specialist?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Let&apos;s connect to discuss Temenos T24 administration, CI/CD release automation,
              OpenShift/EKS deployments, or COB reliability engineering.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="shrink-0 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
          >
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
}
