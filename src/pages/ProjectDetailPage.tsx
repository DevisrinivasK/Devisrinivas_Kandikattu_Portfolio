import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, FlaskConical } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectDiagram } from '../components/diagrams/ProjectDiagram';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (project) {
      document.title = `${project.title} — Devisrinivas Kandikattu`;
    }
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const isExploration = project.status === 'exploration';

  return (
    <article className="py-12 sm:py-16">
      <div className="editorial-container">
        <div className="mb-8">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Selected Projects</span>
          </Link>
        </div>

        {/* Header */}
        <header className="border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-medium text-accent">
              CASE STUDY {project.index}
            </span>
            <span className="text-border-strong">/</span>
            <span className="font-mono text-xs text-ink-muted">{project.affiliation}</span>
            {isExploration ? (
              <span className="inline-flex items-center gap-1.5 rounded-xs border border-wip-border bg-wip-bg px-2.5 py-1 font-mono text-[11px] font-medium text-wip-fg">
                <FlaskConical className="h-3 w-3" aria-hidden="true" />
                <span>{project.statusLabel}</span>
              </span>
            ) : (
              <span className="rounded-xs bg-accent-tint px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                {project.statusLabel}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-serif text-3xl leading-[1.14] font-normal tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
            {project.subtitle}
          </p>

          {/* Metrics Strip */}
          <dl className="mt-8 grid grid-cols-2 gap-4 rounded-sm border border-border bg-surface p-5 sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-serif text-xl text-ink">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Architecture Diagram */}
        <div className="my-10">
          <ProjectDiagram slug={project.slug} />
        </div>

        {/* Case Study Body */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-9 lg:col-span-8">
            <section aria-labelledby="problem-heading">
              <h2 id="problem-heading" className="font-serif text-2xl font-normal text-ink">
                Problem Statement
              </h2>
              <p className="mt-3 max-w-[65ch] text-base leading-[1.7] text-ink-secondary">
                {project.problem}
              </p>
            </section>

            <section aria-labelledby="solution-heading">
              <h2 id="solution-heading" className="font-serif text-2xl font-normal text-ink">
                {isExploration ? 'Approach & Current Scope' : 'Solution & Architecture'}
              </h2>
              <p className="mt-3 max-w-[65ch] text-base leading-[1.7] text-ink-secondary">
                {project.solution}
              </p>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.architectureHighlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.proposedWorkflow && (
              <section
                aria-labelledby="proposed-workflow-heading"
                className="rounded-sm border border-dashed border-wip-border bg-wip-bg/30 p-6"
              >
                <h2
                  id="proposed-workflow-heading"
                  className="font-serif text-xl font-normal text-ink"
                >
                  Proposed End-to-End Workflow (Under Exploration)
                </h2>
                <p className="mt-1.5 text-xs text-wip-fg">
                  Note: The steps below represent target workflow design under active investigation,
                  separate from currently implemented retriever components.
                </p>
                <ol className="mt-4 space-y-2 text-sm text-ink-secondary">
                  {project.proposedWorkflow.map((step, idx) => (
                    <li key={step} className="flex gap-3">
                      <span className="font-mono text-xs text-wip-fg">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section aria-labelledby="contribution-heading">
              <h2 id="contribution-heading" className="font-serif text-2xl font-normal text-ink">
                My Contribution
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.contribution.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="outcomes-heading">
              <h2 id="outcomes-heading" className="font-serif text-2xl font-normal text-ink">
                {isExploration ? 'Current Status' : 'Key Outcomes'}
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.outcomes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-sm border border-border bg-surface p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Technologies &amp; Concepts
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-xs border border-border bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-border bg-subtle/50 p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Code &amp; Availability
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {project.repoNote}
              </p>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                >
                  <span>Visit GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </aside>
        </div>

        {/* Next Project Navigation */}
        <nav
          aria-label="Next project"
          className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center"
        >
          <Link
            to="/#projects"
            className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            All Projects
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-2 text-right"
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Next Case Study ({nextProject.index})
              </div>
              <div className="font-serif text-xl text-ink transition-colors group-hover:text-accent">
                {nextProject.title}
              </div>
            </div>
            <ArrowRight
              className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </div>
    </article>
  );
}
