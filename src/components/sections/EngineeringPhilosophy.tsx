import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ENGINEERING_PHILOSOPHY } from '../../data/portfolio';

export function EngineeringPhilosophy() {
  const [expandedStep, setExpandedStep] = useState<string>('01');

  const toggleStep = (num: string) => {
    setExpandedStep((prev) => (prev === num ? '' : num));
  };

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="section-spacing border-t border-border"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Lead */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-medium tracking-wide text-accent">
                {ENGINEERING_PHILOSOPHY.eyebrow}
              </p>
              <h2
                id="philosophy-heading"
                className="mt-2 font-serif text-3xl leading-[1.12] font-normal tracking-tight text-ink sm:text-[2.25rem]"
              >
                {ENGINEERING_PHILOSOPHY.title}
              </h2>
              <p className="mt-4 max-w-[46ch] text-base leading-[1.75] text-ink-secondary">
                {ENGINEERING_PHILOSOPHY.intro}
              </p>

              {/* Quick Step Index */}
              <div
                aria-label="Problem-solving steps"
                className="mt-8 hidden border-t border-border pt-5 lg:block"
              >
                <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Four Questions Before Code
                </p>
                <div className="flex flex-wrap gap-2">
                  {ENGINEERING_PHILOSOPHY.questions.map((q) => {
                    const isActive = expandedStep === q.number;
                    return (
                      <button
                        key={q.number}
                        type="button"
                        onClick={() => setExpandedStep(q.number)}
                        className={`cursor-pointer rounded-xs border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                          isActive
                            ? 'border-accent bg-accent-tint text-accent'
                            : 'border-border text-ink-muted hover:border-border-strong hover:text-ink'
                        }`}
                      >
                        {q.number} · {q.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Connected Vertical Sequence */}
          <div className="lg:col-span-7">
            <ol className="relative border-l border-border pl-6 sm:pl-8">
              {ENGINEERING_PHILOSOPHY.questions.map((item, idx) => {
                const isOpen = expandedStep === item.number;
                const isLast = idx === ENGINEERING_PHILOSOPHY.questions.length - 1;

                return (
                  <li
                    key={item.number}
                    className={`relative ${isLast ? 'pb-0' : 'pb-10'}`}
                  >
                    {/* Connected Step Marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[calc(1.5rem+1px)] top-0.5 flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[10px] transition-colors sm:-left-[calc(2rem+1px)] ${
                        isOpen
                          ? 'border-accent bg-accent text-canvas'
                          : 'border-border-strong bg-canvas text-ink-muted'
                      }`}
                    >
                      {item.number}
                    </span>

                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => toggleStep(item.number)}
                        aria-expanded={isOpen}
                        className="group flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                      >
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                            {item.shortLabel}
                          </span>
                          <h3 className="mt-1 font-serif text-xl leading-snug font-normal text-ink transition-colors group-hover:text-accent sm:text-2xl">
                            {item.question}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`mt-2 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-accent' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <p className="max-w-[58ch] text-sm leading-[1.75] text-ink-secondary sm:text-[15px]">
                        {item.summary}
                      </p>

                      {isOpen && (
                        <ul className="mt-3 space-y-1.5 border-t border-border/80 pt-3 text-sm text-ink-secondary">
                          {item.inquiries.map((inq) => (
                            <li key={inq} className="flex gap-2.5 leading-relaxed">
                              <span className="text-accent" aria-hidden="true">
                                —
                              </span>
                              <span>{inq}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
