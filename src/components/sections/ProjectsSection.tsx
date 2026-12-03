import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FlaskConical } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../../data/portfolio';
import { ProjectDiagram } from '../diagrams/ProjectDiagram';

function TechLine({ technologies }: { technologies: string[] }) {
  return (
    <p className="font-mono text-xs leading-relaxed text-ink-muted">
      {technologies.join(' · ')}
    </p>
  );
}

function BankingEntry({ project }: { project: ProjectCaseStudy }) {
  return (
    <article className="py-12 first:pt-2">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="space-y-5 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono font-medium text-accent">{project.index}</span>
            <span className="text-border-strong">/</span>
            <span className="text-ink-muted">{project.affiliation}</span>
            <span className="rounded-xs bg-accent-tint px-2 py-0.5 font-mono text-[11px] text-accent">
              {project.statusLabel}
            </span>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
              <Link to={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
                {project.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
              {project.summary}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-4 border-y border-border py-4 sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-[11px] text-ink-muted">{metric.label}</dt>
                <dd className="mt-0.5 font-mono text-sm font-medium text-ink">{metric.value}</dd>
              </div>
            ))}
          </dl>

          <TechLine technologies={project.technologies} />

          <div className="flex flex-wrap items-center gap-6 pt-1">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <span>Read Architecture Case Study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          <ProjectDiagram slug={project.slug} />
        </div>
      </div>
    </article>
  );
}

function ProposalEntry({ project }: { project: ProjectCaseStudy }) {
  return (
    <article className="py-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <ProjectDiagram slug={project.slug} />
        </div>

        <div className="order-1 space-y-5 lg:order-2 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono font-medium text-accent">{project.index}</span>
            <span className="text-border-strong">/</span>
            <span className="text-ink-muted">{project.affiliation}</span>
            <span className="text-ink-secondary">· {project.statusLabel}</span>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
              <Link to={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
                {project.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
              {project.summary}
            </p>
          </div>

          <ul className="space-y-2 border-l-2 border-border pl-4 text-sm leading-relaxed text-ink-secondary">
            <li>Sole developer from document ingestion through end-to-end validation.</li>
            <li>Classified proposal content across 10 categories with Groq LLMs and FastAPI REST services.</li>
            <li>Demonstrated gap &amp; risk exploration to an SVP and Principal Solution Architect.</li>
          </ul>

          <TechLine technologies={project.technologies} />

          <div className="pt-1">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <span>Read Architecture Case Study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function ExplorationEntry({ project }: { project: ProjectCaseStudy }) {
  return (
    <article className="pt-12 pb-2">
      <div className="rounded-sm border border-dashed border-wip-border bg-wip-bg/25 p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono font-medium text-wip-fg">{project.index}</span>
              <span className="text-wip-border">/</span>
              <span className="text-ink-muted">{project.affiliation}</span>
              <span className="inline-flex items-center gap-1.5 rounded-xs bg-wip-bg px-2.5 py-0.5 font-mono text-[11px] font-medium text-wip-fg">
                <FlaskConical className="h-3 w-3" aria-hidden="true" />
                <span>{project.statusLabel}</span>
              </span>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                <Link to={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
                {project.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 border-y border-wip-border/60 py-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-accent">Active Implementation</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  Owning the retriever pipeline: input parsing, embedding generation, retrieval evaluation, and LLM context assembly.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-wip-fg">Proposed Exploration (WIP)</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  Multi-agent Google ADK workflow &amp; Graph RAG to generate validated BDD features and test scripts from Jira and Confluence.
                </p>
              </div>
            </div>

            <TechLine technologies={project.technologies} />

            <div>
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span>View Proposed Workflow &amp; Scope</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ProjectDiagram slug={project.slug} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [banking, proposal, testing] = PROJECTS;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-spacing border-t border-border"
    >
      <div className="editorial-container">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-accent">Selected Work</p>
            <h2
              id="projects-heading"
              className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-[2.25rem]"
            >
              Projects &amp; Proofs of Concept
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
            Focused on multi-source retrieval, structured extraction, and transparent separation of validated systems from active explorations.
          </p>
        </div>

        <div className="divide-y divide-border">
          <BankingEntry project={banking} />
          <ProposalEntry project={proposal} />
          <ExplorationEntry project={testing} />
        </div>
      </div>
    </section>
  );
}
