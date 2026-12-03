import { LEADERSHIP } from '../../data/portfolio';

export function BeyondEngineering() {
  return (
    <section id="beyond" aria-labelledby="beyond-heading" className="section-spacing border-b border-border bg-subtle/35">
      <div className="editorial-container">
        <div className="mb-10 flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-baseline">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-accent">05</span>
            <h2 id="beyond-heading" className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
              Beyond Engineering
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            Leadership · Mentorship · Community Building
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {LEADERSHIP.period}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-normal text-ink">
              {LEADERSHIP.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-ink-secondary">
              {LEADERSHIP.organization}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {LEADERSHIP.summary}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {LEADERSHIP.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-sm border border-border bg-surface p-5"
                >
                  <div className="font-serif text-2xl font-normal text-ink">
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-xs leading-snug text-ink-secondary">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            <ul className="space-y-2.5 border-t border-border pt-5 text-sm leading-relaxed text-ink-secondary">
              {LEADERSHIP.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
