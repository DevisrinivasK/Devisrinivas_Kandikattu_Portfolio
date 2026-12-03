import { ArrowDownToLine, ArrowRight, ArrowUpRight } from 'lucide-react';
import portraitImg from '../../assets/self.jpeg';
import { PROFILE } from '../../data/portfolio';

export function Hero() {
  const scrollToProjects = () => {
    const el = document.querySelector('#projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Primary Editorial Copy */}
          <div className="animate-enter lg:col-span-8">
            {/* Identity line + compact mobile avatar */}
            <div className="mb-6 flex items-center gap-4">
              <img
                src={portraitImg}
                alt="Portrait of Devisrinivas Kandikattu"
                className="h-14 w-14 shrink-0 rounded-sm object-cover object-top ring-1 ring-ink/10 lg:hidden"
              />
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-ink">
                  Hi, I&apos;m {PROFILE.firstName}.
                </p>
                <p className="text-xs text-ink-muted sm:text-sm">
                  {PROFILE.role} at {PROFILE.company} · {PROFILE.location}
                </p>
              </div>
            </div>

            <h1
              id="hero-heading"
              className="font-serif text-[2.2rem] leading-[1.1] font-normal tracking-[-0.025em] text-ink sm:text-[3rem] lg:text-[3.4rem]"
            >
              Turning complex business problems into{' '}
              <span className="italic text-accent">practical, grounded</span> AI systems.
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
              {PROFILE.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border-strong bg-transparent px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-subtle/60"
              >
                <ArrowDownToLine className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Quiet Profile Links */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-sm text-ink-secondary">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-accent"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-accent"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-ink-muted transition-colors hover:text-ink"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Desktop Editorial Portrait */}
          <div className="hidden lg:col-span-4 lg:block">
            <figure className="animate-enter">
              <div className="aspect-[4/5] overflow-hidden rounded-sm bg-subtle ring-1 ring-ink/10">
                <img
                  src={portraitImg}
                  alt="Portrait of Devisrinivas Kandikattu"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-ink-muted">
                <span>Agentic AI · RAG · Document Intelligence</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
