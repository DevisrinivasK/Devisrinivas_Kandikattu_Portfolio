import { PROFILE } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-border bg-canvas py-10">
      <div className="editorial-container flex flex-col items-start justify-between gap-4 text-xs text-ink-muted sm:flex-row sm:items-center">
        <p>
          <span className="font-medium text-ink-secondary">{PROFILE.name}</span> · {PROFILE.location}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="editorial-link">
            Email
          </a>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            Resume PDF
          </a>
        </div>
      </div>
    </footer>
  );
}
