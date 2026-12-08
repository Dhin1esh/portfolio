import { profile } from '../data/resume';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-slate-900">{profile.name}</p>
          <p className="mt-1 text-xs text-slate-500">
            {profile.headline} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className="transition-colors hover:text-sky-600"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="text-xs text-slate-500">
          <a
            href={`mailto:${profile.email}`}
            className="font-medium text-slate-600 transition-colors hover:text-sky-600"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
