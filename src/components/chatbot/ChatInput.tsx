import { type KeyboardEvent, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { AI_CONFIG } from '../../ai/config/modelConfig';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
}

export function ChatInput({ value, onChange, onSend, disabled }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && value.trim()) {
        onSend();
      }
    }
  };

  const handleInput = (next: string) => {
    onChange(next.slice(0, AI_CONFIG.security.maxQueryChars));
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight, 108)}px`;
    }
  };

  return (
    <div className="border-t border-border bg-surface p-3">
      <div className="flex items-end gap-2">
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          disabled={disabled}
          onChange={(e) => handleInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about Devisrinivas, his RAG projects, or stack..."
          aria-label="Ask Devi's AI Assistant a question"
          className="max-h-[108px] min-h-[40px] flex-1 resize-none rounded-xs border border-border bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none disabled:opacity-60"
        />

        <button
          type="button"
          disabled={disabled || !value.trim()}
          onClick={onSend}
          aria-label="Send message"
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xs bg-accent text-canvas transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-1.5 flex items-center justify-between text-[10px] text-ink-muted">
        <span>Enter to send · Shift+Enter for new line</span>
        {value.length > 350 && (
          <span className="font-mono">
            {value.length}/{AI_CONFIG.security.maxQueryChars}
          </span>
        )}
      </div>
    </div>
  );
}
