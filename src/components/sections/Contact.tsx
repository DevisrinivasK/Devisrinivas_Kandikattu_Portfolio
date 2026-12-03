import { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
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
    <section id="contact" aria-labelledby="contact-heading" className="section-spacing">
      <div className="editorial-container">
        <div className="rounded-sm border border-border bg-surface p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">06</span>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Contact
                </span>
              </div>

              <h2
                id="contact-heading"
                className="mt-3 font-serif text-2xl leading-tight font-normal tracking-tight text-ink sm:text-4xl"
              >
                Have an interesting problem to solve? Let&apos;s connect.
              </h2>

              <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                I&apos;m always glad to discuss Agentic AI architectures, RAG retrieval systems,
                document intelligence, or engineering collaborations. Reach out directly by email or
                connect on LinkedIn and GitHub.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-border-strong bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <p className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </p>
            </div>

            <div className="space-y-3 border-t border-border pt-6 text-sm lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Direct Email
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-0.5 block break-all font-medium text-ink transition-colors hover:text-accent"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Phone
                </div>
                <a
                  href={PROFILE.phoneHref}
                  className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
                >
                  <Phone className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-5 pt-2">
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
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex items-center gap-1 font-medium text-ink-secondary transition-colors hover:text-accent"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
