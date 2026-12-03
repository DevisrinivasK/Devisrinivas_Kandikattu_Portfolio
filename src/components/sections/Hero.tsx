import { ArrowDownToLine, ArrowRight, ArrowUpRight } from 'lucide-react';
import { LEDGER_ITEMS, PROFILE } from '../../data/portfolio';

export function Hero() {
  const scrollToProjects = () => {
    const el = document.querySelector('#projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section aria-labelledby="hero-heading" className="border-b border-border pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Primary Positioning */}
          <div className="animate-enter lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>
                {PROFILE.role} · {PROFILE.company}
              </span>
            </div>

            <p className="mb-2 font-serif text-xl text-ink-secondary sm:text-2xl">
              Hi, I&apos;m {PROFILE.firstName}.
            </p>

            <h1
              id="hero-heading"
              className="font-serif text-[2.15rem] leading-[1.12] font-normal tracking-[-0.02em] text-ink sm:text-[2.85rem] lg:text-[3.15rem]"
            >
              {PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
              {PROFILE.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-subtle/60"
              >
                <ArrowDownToLine className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* External Profile Links */}
            <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-border/80 pt-5 text-sm text-ink-secondary">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium transition-colors hover:text-accent"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium transition-colors hover:text-accent"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-xs text-ink-muted transition-colors hover:text-ink"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right Column: Engineering Ledger */}
          <aside
            aria-label="Engineering summary"
            className="animate-enter rounded-sm border border-border bg-subtle/65 p-6 lg:col-span-5 lg:mt-4"
          >
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Engineering Profile
              </span>
              <span className="font-mono text-[11px] text-accent">AI-Native · RAG · Agents</span>
            </div>

            <dl className="divide-y divide-border/80">
              {LEDGER_ITEMS.map((item) => (
                <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 border-t border-border pt-4">
              <p className="font-mono text-[11px] leading-relaxed text-ink-muted">
                {PROFILE.positioning}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
