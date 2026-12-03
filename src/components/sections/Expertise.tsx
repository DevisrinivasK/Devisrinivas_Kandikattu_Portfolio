import { SKILL_GROUPS } from '../../data/portfolio';

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="section-spacing border-t border-border"
    >
      <div className="editorial-container">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-accent">Capabilities</p>
            <h2
              id="expertise-heading"
              className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-[2.25rem]"
            >
              Technical Expertise
            </h2>
          </div>
          <p className="text-sm text-ink-muted">
            Technologies applied in projects and active engineering exploration.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="border-t border-border-strong pt-4">
              <h3 className="text-xs font-semibold tracking-wide text-ink">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2 text-[15px] text-ink-secondary">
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
