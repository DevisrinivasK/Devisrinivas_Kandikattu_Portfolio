import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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
        <div className="mb-10">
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
            <span className="font-mono text-ink-muted">CASE STUDY {project.index}</span>
            <span className="text-border-strong">·</span>
            <span className="text-ink-muted">{project.affiliation}</span>
            {isExploration ? (
              <span className="rounded-xs bg-wip-bg px-2 py-0.5 font-mono text-[11px] font-medium text-wip-fg">
                {project.statusLabel}
              </span>
            ) : (
              <span className="rounded-xs bg-accent-tint px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                {project.statusLabel}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-serif text-3xl leading-[1.1] font-normal tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-base leading-[1.7] text-ink-secondary sm:text-lg">
            {project.subtitle}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs text-ink-muted">{metric.label}</dt>
                <dd className="mt-1 font-serif text-2xl text-ink">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Architecture / Workflow Diagram */}
        <div className="my-12">
          <ProjectDiagram slug={project.slug} />
        </div>

        {/* Case Study Body */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-12 lg:col-span-8">
            {/* Problem & Objective */}
            <section aria-labelledby="problem-heading" className="space-y-4">
              <h2 id="problem-heading" className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                Problem &amp; Objective
              </h2>
              <p className="max-w-[62ch] text-base leading-[1.8] text-ink-secondary">
                {project.problem}
              </p>
              {project.objective && (
                <p className="max-w-[62ch] text-base leading-[1.8] text-ink-secondary">
                  <strong className="font-semibold text-ink">Core Objective:</strong>{' '}
                  {project.objective}
                </p>
              )}
              {project.whyTraditionalInsufficient && (
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-semibold text-ink">
                    Why Traditional Fixed RAG Was Insufficient
                  </h3>
                  <p className="mt-1.5 max-w-[62ch] text-sm leading-[1.75] text-ink-secondary sm:text-[15px]">
                    {project.whyTraditionalInsufficient}
                  </p>
                </div>
              )}
            </section>

            {/* Solution */}
            <section aria-labelledby="solution-heading" className="border-t border-border pt-9">
              <h2 id="solution-heading" className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                {isExploration ? 'Approach & Current Scope' : 'Solution & Architecture'}
              </h2>
              <p className="mt-3 max-w-[62ch] text-base leading-[1.8] text-ink-secondary">
                {project.solution}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.architectureHighlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-ink-muted" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Four-Agent Architecture (Agentic RAG) */}
            {project.architectureAgents && (
              <section aria-labelledby="agents-heading" className="border-t border-border pt-9">
                <h2 id="agents-heading" className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                  Four Specialized Agents
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-muted">
                  Each stage separates planning, retrieval execution, evidence grounding, and final synthesis.
                </p>

                <ol className="mt-6 divide-y divide-border border-t border-border">
                  {project.architectureAgents.map((agent) => (
                    <li key={agent.number} className="py-6 first:pt-5 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-xs font-medium text-accent">
                            {agent.number}
                          </span>
                          <h3 className="font-serif text-xl font-normal text-ink sm:text-2xl">
                            {agent.name}
                          </h3>
                        </div>
                        <span className="font-mono text-xs text-ink-muted">{agent.role}</span>
                      </div>

                      <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                        {agent.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5 text-sm text-ink-secondary">
                        {agent.responsibilities.map((resp) => (
                          <li key={resp} className="flex gap-2.5 leading-relaxed">
                            <span className="text-accent" aria-hidden="true">—</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Traditional RAG vs Agentic RAG */}
            {project.workflowComparison && (
              <section aria-labelledby="comparison-heading" className="border-t border-border pt-9">
                <h2 id="comparison-heading" className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                  Traditional RAG vs. Agentic RAG
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="border-t border-border-strong pt-4">
                    <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                      {project.workflowComparison.traditional.label}
                    </h3>
                    <p className="mt-2.5 font-mono text-xs leading-relaxed text-ink">
                      {project.workflowComparison.traditional.flow}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {project.workflowComparison.traditional.note}
                    </p>
                  </div>

                  <div className="border-t border-accent pt-4">
                    <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                      {project.workflowComparison.agentic.label}
                    </h3>
                    <p className="mt-2.5 font-mono text-xs leading-relaxed text-ink">
                      {project.workflowComparison.agentic.flow}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {project.workflowComparison.agentic.note}
                    </p>
                  </div>
                </div>

                {/* Prominent Architectural Insight */}
                <blockquote className="mt-7 border-l-2 border-accent bg-subtle/55 py-4 pr-5 pl-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Key Architectural Insight
                  </p>
                  <p className="mt-2 text-sm leading-[1.75] text-ink sm:text-[15px]">
                    {project.workflowComparison.insight}
                  </p>
                </blockquote>
              </section>
            )}

            {/* Eight-Stage Pipeline (Proposal Intelligence) */}
            {project.pipelineStages && (
              <section aria-labelledby="pipeline-heading" className="border-t border-border pt-9">
                <h2 id="pipeline-heading" className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                  Eight-Stage Proposal Intelligence Pipeline
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-muted">
                  Connecting RFP parsing, requirement extraction, clarification discovery, knowledge reuse, architecture, configurable estimation, and resource planning.
                </p>

                <ol className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {project.pipelineStages.map((st) => (
                    <li key={st.stage} className="border-t border-border pt-4">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs font-medium text-accent">
                          {st.stage}
                        </span>
                        <h3 className="text-base font-semibold text-ink">{st.name}</h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {st.summary}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Product Characteristics (Human-in-the-loop, Knowledge Layer, Configurable Estimation) */}
            {project.productCharacteristics && (
              <section aria-labelledby="characteristics-heading" className="border-t border-border pt-9">
                <h2
                  id="characteristics-heading"
                  className="font-serif text-2xl font-normal text-ink sm:text-3xl"
                >
                  Product Design Principles
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {project.productCharacteristics.map((item) => (
                    <div key={item.title} className="border-t border-border-strong pt-4">
                      <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Proposed Workflow (WIP Project 3) */}
            {project.proposedWorkflow && (
              <section
                aria-labelledby="proposed-workflow-heading"
                className="border-t border-dashed border-wip-border pt-9"
              >
                <h2
                  id="proposed-workflow-heading"
                  className="font-serif text-2xl font-normal text-ink"
                >
                  Proposed End-to-End Workflow (Under Exploration)
                </h2>
                <p className="mt-2 max-w-[60ch] text-xs leading-relaxed text-wip-fg">
                  Note: The steps below represent target workflow design under active investigation,
                  separate from currently implemented retriever components.
                </p>
                <ol className="mt-5 space-y-2.5 text-sm text-ink-secondary sm:text-[15px]">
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

            {/* Dataset & POC Validation */}
            {project.datasetValidation && (
              <section aria-labelledby="validation-heading" className="border-t border-border pt-9">
                <h2 id="validation-heading" className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                  Dataset &amp; POC Validation
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                      Synthetic Banking Dataset
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-sm text-ink-secondary">
                      {project.datasetValidation.datasetItems.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="text-ink-muted" aria-hidden="true">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                      Scenario Validation
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-sm text-ink-secondary">
                      {project.datasetValidation.validationItems.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="text-accent" aria-hidden="true">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-4 text-xs text-ink-muted">
                  {project.datasetValidation.note}
                </p>
              </section>
            )}

            {/* Contribution */}
            <section aria-labelledby="contribution-heading" className="border-t border-border pt-9">
              <h2 id="contribution-heading" className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                My Contribution
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.contribution.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-ink-muted" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Business Value */}
            {project.businessValue && (
              <section aria-labelledby="value-heading" className="border-t border-border pt-9">
                <h2 id="value-heading" className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                  Business Value
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {project.businessValue.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="text-ink-muted" aria-hidden="true">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Outcomes */}
            <section aria-labelledby="outcomes-heading" className="border-t border-border pt-9">
              <h2 id="outcomes-heading" className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                {isExploration ? 'Current Status' : 'Key Outcomes'}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.outcomes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-ink-muted" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Learnings / Future Possibilities */}
            {project.learningsOrFuture && (
              <section aria-labelledby="learnings-heading" className="border-t border-border pt-9">
                <h2 id="learnings-heading" className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                  {project.learningsOrFuture.heading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {project.learningsOrFuture.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="text-ink-muted" aria-hidden="true">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Open Editorial Sidebar */}
          <aside className="space-y-8 lg:col-span-4">
            <div className="lg:sticky lg:top-24 lg:space-y-8">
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
                    className="editorial-link mt-3 inline-block text-sm font-medium text-ink"
                  >
                    Visit GitHub Profile
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* Next Project Navigation */}
        <nav
          aria-label="Next project"
          className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center"
        >
          <Link to="/#projects" className="editorial-link text-sm font-medium text-ink-secondary">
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
              className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </div>
    </article>
  );
}
