import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-spacing border-t border-border bg-subtle/60"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-accent">Contact</p>
            <h2
              id="contact-heading"
              className="mt-2 font-serif text-3xl leading-[1.15] font-normal tracking-tight text-ink sm:text-[2.5rem]"
            >
              Have an interesting problem to solve? Let&apos;s connect.
            </h2>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-secondary">
              Open to conversations on Agentic AI, RAG retrieval systems, document intelligence,
              and AI-native software engineering.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>

            <p className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </p>
          </div>

          <div className="space-y-4 border-t border-border pt-6 text-sm lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <div className="text-xs text-ink-muted">Email</div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-0.5 block break-all font-medium text-ink transition-colors hover:text-accent"
              >
                {PROFILE.email}
              </a>
            </div>

            <div>
              <div className="text-xs text-ink-muted">Phone</div>
              <a
                href={PROFILE.phoneHref}
                className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
              >
                <Phone className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-6 pt-2">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink-secondary transition-colors hover:text-accent"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink-secondary transition-colors hover:text-accent"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
