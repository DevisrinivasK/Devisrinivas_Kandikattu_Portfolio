import portraitImg from '../../assets/self.jpeg';
import { ABOUT_COPY, PROFILE } from '../../data/portfolio';

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-spacing border-b border-border">
      <div className="editorial-container">
        <div className="mb-10 flex items-baseline justify-between border-b border-border pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-accent">01</span>
            <h2 id="about-heading" className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
              About Me
            </h2>
          </div>
          <span className="hidden font-mono text-xs text-ink-muted sm:inline">
            Background &amp; Engineering Philosophy
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Column */}
          <div className="lg:col-span-4">
            <figure className="overflow-hidden rounded-sm border border-border bg-subtle p-2.5">
              <div className="aspect-square overflow-hidden rounded-xs bg-subtle">
                <img
                  src={portraitImg}
                  alt="Portrait of Devisrinivas Kandikattu"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1 pb-1 font-mono text-[11px] text-ink-muted">
                <span>{PROFILE.name}</span>
                <span>Nellore, India</span>
              </figcaption>
            </figure>
          </div>

          {/* Story + Principles Column */}
          <div className="lg:col-span-8">
            <div className="max-w-[65ch] space-y-4 text-base leading-[1.7] text-ink-secondary">
              {ABOUT_COPY.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 border-t border-border pt-8">
              <h3 className="mb-5 font-mono text-xs uppercase tracking-wider text-ink-muted">
                How I Approach AI Systems
              </h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {ABOUT_COPY.principles.map((principle) => (
                  <div key={principle.title} className="space-y-1.5">
                    <h4 className="text-sm font-semibold text-ink">{principle.title}</h4>
                    <p className="text-sm leading-relaxed text-ink-secondary">{principle.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
