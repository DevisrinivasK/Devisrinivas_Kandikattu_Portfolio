import { LEADERSHIP } from '../../data/portfolio';

export function BeyondEngineering() {
  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="section-spacing border-t border-border"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-accent">Beyond Engineering</p>
            <h2
              id="beyond-heading"
              className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-[2.25rem]"
            >
              {LEADERSHIP.role}
            </h2>
            <p className="mt-1 text-sm font-medium text-ink-secondary">
              {LEADERSHIP.organization} · <span className="font-mono text-xs">{LEADERSHIP.period}</span>
            </p>
            <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-ink-secondary">
              {LEADERSHIP.summary}
            </p>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {LEADERSHIP.metrics.map((metric) => (
                <div key={metric.label} className="border-t border-border-strong pt-4">
                  <dt className="font-serif text-3xl font-normal text-ink">{metric.value}</dt>
                  <dd className="mt-1.5 text-xs leading-snug text-ink-secondary">
                    {metric.label}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="space-y-2.5 border-l-2 border-border pl-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {LEADERSHIP.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
