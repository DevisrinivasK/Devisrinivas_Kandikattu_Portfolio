import { ABOUT_COPY } from '../../data/portfolio';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-spacing border-t border-border"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Lead Column */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-accent">About</p>
            <h2
              id="about-heading"
              className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-[2.25rem]"
            >
              Engineering reliable AI beyond demos.
            </h2>
            <p className="mt-4 font-serif text-lg leading-relaxed italic text-ink-secondary">
              “Focused on the space between an LLM prototype and a dependable business system.”
            </p>
          </div>

          {/* Narrative + Principles */}
          <div className="lg:col-span-8">
            <div className="max-w-[64ch] space-y-4 text-base leading-[1.75] text-ink-secondary">
              {ABOUT_COPY.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {ABOUT_COPY.principles.map((principle) => (
                <div key={principle.title} className="border-t border-border pt-4">
                  <h3 className="text-sm font-semibold text-ink">{principle.title}</h3>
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
