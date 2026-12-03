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
            <span>Back to Selected Work</span>
          </Link>
        </div>

        {/* Header */}
        <header className="border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono font-medium text-accent">CASE STUDY {project.index}</span>
            <span className="text-border-strong">/</span>
            <span className="text-ink-muted">{project.affiliation}</span>
            {isExploration ? (
              <span className="inline-flex items-center gap-1.5 rounded-xs bg-wip-bg px-2.5 py-0.5 font-mono text-[11px] font-medium text-wip-fg">
                <FlaskConical className="h-3 w-3" aria-hidden="true" />
                <span>{project.statusLabel}</span>
              </span>
            ) : (
              <span className="rounded-xs bg-accent-tint px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                {project.statusLabel}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-serif text-3xl leading-[1.12] font-normal tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
            {project.subtitle}
          </p>

          {/* Open Typographic Metrics Strip */}
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs text-ink-muted">{metric.label}</dt>
                <dd className="mt-1 font-serif text-2xl text-ink">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Architecture Diagram */}
        <div className="my-10">
          <ProjectDiagram slug={project.slug} />
        </div>

        {/* Case Study Body */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section aria-labelledby="problem-heading">
              <h2 id="problem-heading" className="font-serif text-2xl font-normal text-ink">
                Problem Statement
              </h2>
              <p className="mt-3 max-w-[64ch] text-base leading-[1.75] text-ink-secondary">
                {project.problem}
              </p>
            </section>

            <section aria-labelledby="solution-heading" className="border-t border-border pt-8">
              <h2 id="solution-heading" className="font-serif text-2xl font-normal text-ink">
                {isExploration ? 'Approach & Current Scope' : 'Solution & Architecture'}
              </h2>
              <p className="mt-3 max-w-[64ch] text-base leading-[1.75] text-ink-secondary">
                {project.solution}
              </p>

              <ul className="mt-5 space-y-2.5 border-l-2 border-accent/40 pl-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.architectureHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {project.proposedWorkflow && (
              <section
                aria-labelledby="proposed-workflow-heading"
                className="rounded-sm border border-dashed border-wip-border bg-wip-bg/25 p-6"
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
                <ol className="mt-4 space-y-2.5 text-sm text-ink-secondary sm:text-[15px]">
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

            <section aria-labelledby="contribution-heading" className="border-t border-border pt-8">
              <h2 id="contribution-heading" className="font-serif text-2xl font-normal text-ink">
                My Contribution
              </h2>
              <ul className="mt-4 space-y-2.5 border-l-2 border-border pl-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.contribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="outcomes-heading" className="border-t border-border pt-8">
              <h2 id="outcomes-heading" className="font-serif text-2xl font-normal text-ink">
                {isExploration ? 'Current Status' : 'Key Outcomes'}
              </h2>
              <ul className="mt-4 space-y-2.5 border-l-2 border-accent/40 pl-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Open Editorial Sidebar */}
          <aside className="space-y-8 lg:col-span-4">
            <div className="border-t border-border-strong pt-5">
              <h2 className="text-xs font-semibold tracking-wide text-ink">
                Technologies &amp; Concepts
              </h2>
              <p className="mt-3 font-mono text-xs leading-relaxed text-ink-secondary">
                {project.technologies.join(' · ')}
              </p>
            </div>

            <div className="border-t border-border pt-5">
              <h2 className="text-xs font-semibold tracking-wide text-ink">
                Code &amp; Availability
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {project.repoNote}
              </p>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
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
          className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center"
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
