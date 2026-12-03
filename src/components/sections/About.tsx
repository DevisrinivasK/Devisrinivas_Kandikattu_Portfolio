import { ABOUT_COPY } from '../../data/portfolio';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-spacing border-t border-border"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-accent">About</p>
            <h2
              id="about-heading"
              className="mt-2 font-serif text-3xl leading-[1.15] font-normal tracking-tight text-ink sm:text-[2.25rem]"
            >
              From Computer Science to grounded AI engineering.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="max-w-[60ch] space-y-5 text-base leading-[1.8] text-ink-secondary">
              {ABOUT_COPY.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {ABOUT_COPY.principles.map((principle, idx) => (
                <div key={principle.title} className="border-t border-border pt-4">
                  <span className="font-mono text-[11px] text-ink-muted">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-ink">{principle.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {principle.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
