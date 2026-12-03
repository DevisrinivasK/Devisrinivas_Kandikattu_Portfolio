import { PROFILE } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-border bg-canvas py-10">
      <div className="editorial-container flex flex-col items-start justify-between gap-4 text-xs text-ink-muted sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-medium text-ink-secondary">
            {PROFILE.name} · {PROFILE.role}
          </p>
          <p>{PROFILE.location}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[11px]">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-ink">
            Email
          </a>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            Resume PDF
          </a>
        </div>
      </div>
    </footer>
  );
}
