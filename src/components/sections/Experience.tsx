import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../../data/portfolio';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-spacing border-b border-border">
      <div className="editorial-container">
        <div className="mb-10 flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-baseline">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-accent">04</span>
            <h2 id="experience-heading" className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
              Experience &amp; Credentials
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            Industry Role · Education · Certification
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Professional Experience */}
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Professional Experience
            </p>

            <div className="border-l-2 border-accent pl-5 sm:pl-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-normal text-ink sm:text-2xl">
                  {EXPERIENCE.role}
                </h3>
                <span className="font-mono text-xs text-accent">{EXPERIENCE.period}</span>
              </div>

              <p className="mt-1 text-sm font-medium text-ink-secondary">
                {EXPERIENCE.company} · {EXPERIENCE.location}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {EXPERIENCE.summary}
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-secondary">
                {EXPERIENCE.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-sm border border-border bg-subtle/45 p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Education
              </p>
              <h3 className="mt-2 font-serif text-xl font-normal text-ink">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                {EDUCATION.institution}, {EDUCATION.location}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-xs text-ink-muted">
                <span>{EDUCATION.period}</span>
                <span className="font-medium text-ink">CGPA: {EDUCATION.cgpa}</span>
              </div>
            </div>

            <div className="rounded-sm border border-border bg-surface p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Certifications
              </p>
              <ul className="mt-3 divide-y divide-border">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name} className="py-2 first:pt-0 last:pb-0">
                    <div className="text-sm font-medium text-ink">{cert.name}</div>
                    <div className="mt-1 flex items-center justify-between font-mono text-xs text-ink-muted">
                      <span>{cert.issuer}</span>
                      <span>{cert.date}</span>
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
