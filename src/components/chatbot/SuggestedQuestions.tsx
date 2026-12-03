const STARTERS = [
  'Tell me about Devisrinivas.',
  'How does he think before building?',
  'Explore his AI projects.',
  'Explain his Agentic RAG architecture.',
  'What technologies does he work with?',
  'Tell me about his professional journey.',
];

interface SuggestedQuestionsProps {
  onSelect: (question: string) => void;
  disabled?: boolean;
}

export function SuggestedQuestions({ onSelect, disabled }: SuggestedQuestionsProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-xs border border-border bg-surface p-4 text-sm leading-relaxed text-ink-secondary">
        <p className="font-medium text-ink">
          Hey there! Welcome to Ask Devi&apos;s AI Assistant.
        </p>
        <p className="mt-1.5">
          Curious about his projects, technical experience, or journey into AI engineering? Ask me
          anything.
        </p>
      </div>

      <div className="space-y-1.5">
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          Suggested Questions
        </p>
        <div className="flex flex-wrap gap-1.5">
          {STARTERS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(q)}
              className="cursor-pointer rounded-xs border border-border bg-surface px-2.5 py-1.5 text-left text-xs text-ink-secondary transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
