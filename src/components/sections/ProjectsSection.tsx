import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FlaskConical } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../../data/portfolio';
import { ProjectDiagram } from '../diagrams/ProjectDiagram';

function ProjectMetaChips({ technologies }: { technologies: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {technologies.map((tech) => (
        <li
          key={tech}
          className="rounded-xs border border-border bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

function FeaturedBankingProject({ project }: { project: ProjectCaseStudy }) {
  return (
    <article className="rounded-sm border border-border bg-surface p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-medium text-accent">PROJECT {project.index}</span>
          <span className="text-border-strong">/</span>
          <span className="font-mono text-xs text-ink-muted">{project.affiliation}</span>
        </div>
        <span className="rounded-xs bg-accent-tint px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
          {project.statusLabel}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:col-span-6">
          <div>
            <h3 className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-[1.75rem]">
              <Link
                to={`/projects/${project.slug}`}
                className="transition-colors hover:text-accent"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 border-y border-border py-4 sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-mono text-sm font-medium text-ink">{metric.value}</div>
                <div className="mt-0.5 text-[11px] text-ink-muted">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm text-ink-secondary">
            <p>
              <strong className="font-medium text-ink">Problem:</strong> {project.problem}
            </p>
            <p>
              <strong className="font-medium text-ink">Architecture:</strong> {project.solution}
            </p>
          </div>

          <ProjectMetaChips technologies={project.technologies} />

          <div className="flex flex-wrap items-center gap-5 pt-2">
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
                <span>GitHub Profile</span>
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

function ProposalProject({ project }: { project: ProjectCaseStudy }) {
  return (
    <article className="rounded-sm border border-border bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-medium text-accent">PROJECT {project.index}</span>
          <span className="text-border-strong">/</span>
          <span className="font-mono text-xs text-ink-muted">{project.affiliation}</span>
        </div>
        <span className="rounded-xs border border-border bg-subtle px-2.5 py-1 font-mono text-[11px] text-ink-secondary">
          {project.statusLabel}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <ProjectDiagram slug={project.slug} />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div>
            <h3 className="font-serif text-2xl font-normal tracking-tight text-ink">
              <Link
                to={`/projects/${project.slug}`}
                className="transition-colors hover:text-accent"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {project.summary}
            </p>
          </div>

          <ul className="space-y-1.5 text-sm text-ink-secondary">
            {project.contribution.slice(0, 3).map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <ProjectMetaChips technologies={project.technologies} />

          <div className="pt-2">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <span>Explore Case Study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function ExplorationTestingProject({ project }: { project: ProjectCaseStudy }) {
  return (
    <article className="rounded-sm border border-dashed border-wip-border bg-wip-bg/20 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-wip-border/80 pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-medium text-wip-fg">PROJECT {project.index}</span>
          <span className="text-wip-border">/</span>
          <span className="font-mono text-xs text-ink-muted">{project.affiliation}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-xs border border-wip-border bg-wip-bg px-2.5 py-1 font-mono text-[11px] font-medium text-wip-fg">
          <FlaskConical className="h-3 w-3" aria-hidden="true" />
          <span>{project.statusLabel}</span>
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div>
            <h3 className="font-serif text-2xl font-normal tracking-tight text-ink">
              <Link
                to={`/projects/${project.slug}`}
                className="transition-colors hover:text-accent"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-sm border border-border bg-surface/90 p-4 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                Active Implementation
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                Owning the retriever pipeline: input parsing, document processing, embedding generation,
                retrieval evaluation, and LLM context preparation.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-wip-fg">
                Proposed Architecture (WIP)
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                Multi-agent orchestration via Google ADK + Graph RAG to turn Jira &amp; Confluence
                context into validated BDD feature files and automation scripts.
              </p>
            </div>
          </div>

          <ProjectMetaChips technologies={project.technologies} />

          <div className="pt-1">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              <span>View Proposed Workflow &amp; Scope</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 lg:self-center">
          <ProjectDiagram slug={project.slug} />
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [banking, proposal, testing] = PROJECTS;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-spacing border-b border-border bg-subtle/35">
      <div className="editorial-container">
        <div className="mb-10 flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-baseline">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-accent">02</span>
            <h2 id="projects-heading" className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
              Selected Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-muted">
            Proof-of-concept systems built with an emphasis on retrieval grounding, backend rigor, and honest validation.
          </p>
        </div>

        <div className="space-y-8">
          <FeaturedBankingProject project={banking} />
          <ProposalProject project={proposal} />
          <ExplorationTestingProject project={testing} />
        </div>
      </div>
    </section>
  );
}
