import { ArrowDownToLine, ArrowRight } from 'lucide-react';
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
      className="pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Editorial Intro */}
          <div className="animate-enter lg:col-span-8">
            <div className="mb-7 flex items-center gap-4">
              <img
                src={portraitImg}
                alt="Portrait of Devisrinivas Kandikattu"
                width={897}
                height={882}
                decoding="async"
                className="h-14 w-14 shrink-0 rounded-xs object-cover object-top ring-1 ring-ink/10 lg:hidden"
              />
              <div>
                <p className="text-sm font-medium text-ink">Hi, I&apos;m {PROFILE.firstName}.</p>
                <p className="text-xs text-ink-muted sm:text-sm">
                  {PROFILE.role} · {PROFILE.company}
                </p>
              </div>
            </div>

            <h1
              id="hero-heading"
              className="font-serif text-[2.25rem] leading-[1.09] font-normal tracking-[-0.025em] text-ink sm:text-[3.1rem] lg:text-[3.5rem]"
            >
              Turning complex business problems into{' '}
              <em className="italic">practical, grounded</em> AI systems.
            </h1>

            <p className="mt-6 max-w-[56ch] text-base leading-[1.75] text-ink-secondary sm:text-[1.0625rem]">
              Working across Agentic AI, RAG architectures, and Document Intelligence—focused on
              domain-grounded, testable systems rather than isolated LLM demos.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xs bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xs border border-border-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-subtle/60"
              >
                <ArrowDownToLine className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Quiet Reference Links */}
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-border pt-6 text-sm text-ink-secondary">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                GitHub
              </a>
              <a href={`mailto:${PROFILE.email}`} className="editorial-link text-ink-muted">
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Desktop Portrait */}
          <div className="hidden lg:col-span-4 lg:block">
            <figure className="animate-enter">
              <div className="aspect-[4/5] overflow-hidden rounded-xs bg-subtle ring-1 ring-ink/10">
                <img
                  src={portraitImg}
                  alt="Portrait of Devisrinivas Kandikattu"
                  width={897}
                  height={882}
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 text-xs text-ink-muted">
                {PROFILE.location}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
