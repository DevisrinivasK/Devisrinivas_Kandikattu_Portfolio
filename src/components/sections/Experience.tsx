import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../../data/portfolio';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-spacing border-t border-border"
    >
      <div className="editorial-container">
        <div className="mb-12">
          <p className="text-xs font-medium tracking-wide text-accent">Career &amp; Credentials</p>
          <h2
            id="experience-heading"
            className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-[2.25rem]"
          >
            Experience &amp; Education
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Professional Experience */}
          <div className="lg:col-span-7">
            <div className="border-t border-border-strong pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl font-normal text-ink">
                  {EXPERIENCE.role}
                </h3>
                <span className="font-mono text-xs text-accent">{EXPERIENCE.period}</span>
              </div>

              <p className="mt-1 text-sm font-medium text-ink-secondary">
                {EXPERIENCE.company} · {EXPERIENCE.location}
              </p>

              <p className="mt-4 max-w-[58ch] text-base leading-[1.75] text-ink-secondary">
                {EXPERIENCE.summary}
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {EXPERIENCE.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-ink-muted" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-9 lg:col-span-5">
            <div className="border-t border-border-strong pt-5">
              <p className="text-xs font-semibold tracking-wide text-ink-muted">Education</p>
              <h3 className="mt-2 font-serif text-xl font-normal text-ink">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                {EDUCATION.institution}, {EDUCATION.location}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
                <span>{EDUCATION.period}</span>
                <span className="font-medium text-ink">CGPA: {EDUCATION.cgpa}</span>
              </div>
            </div>

            <div className="border-t border-border pt-5">
              <p className="text-xs font-semibold tracking-wide text-ink-muted">Certifications</p>
              <ul className="mt-3 space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name}>
                    <div className="text-sm font-medium text-ink">{cert.name}</div>
                    <div className="mt-0.5 flex items-center justify-between text-xs text-ink-muted">
                      <span>{cert.issuer}</span>
                      <span className="font-mono">{cert.date}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
