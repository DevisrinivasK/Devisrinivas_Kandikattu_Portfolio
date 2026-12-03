import { SKILL_GROUPS } from '../../data/portfolio';

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="section-spacing border-b border-border">
      <div className="editorial-container">
        <div className="mb-10 flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-baseline">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-accent">03</span>
            <h2 id="expertise-heading" className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
              Technical Expertise
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            Verified Stack &amp; Active Areas of Study
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="border-t border-border pt-4">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                {group.items.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
