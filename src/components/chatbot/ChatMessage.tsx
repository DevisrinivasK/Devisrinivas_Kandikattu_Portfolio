import { useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Copy, RotateCcw } from 'lucide-react';
import type { ChatMessageItem } from '../../ai/rag/types';

interface ChatMessageProps {
  message: ChatMessageItem;
  onRetry?: (query: string) => void;
  onNavigateSource?: () => void;
}

function renderInlineFormatting(text: string): ReactNode[] {
  // Safely tokenize **bold**, *italic*, and https:// or mailto: links without raw HTML injection
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|https:\/\/[^\s)]+|mailto:[^\s)]+)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('https://') || part.startsWith('mailto:')) {
      const cleanUrl = part.replace(/[.,;!?]+$/, '');
      const trailing = part.slice(cleanUrl.length);
      return (
        <span key={idx}>
          <a
            href={cleanUrl}
            target={cleanUrl.startsWith('https://') ? '_blank' : undefined}
            rel={cleanUrl.startsWith('https://') ? 'noopener noreferrer' : undefined}
            className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
          >
            {cleanUrl.replace(/^mailto:/, '')}
          </a>
          {trailing}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function SafeMessageBody({ content }: { content: string }) {
  const lines = content.split('\n');
  const blocks: ReactNode[] = [];
  let listBuffer: string[] = [];

  const flushList = (keyPrefix: number) => {
    if (listBuffer.length === 0) return;
    blocks.push(
      <ul key={`list-${keyPrefix}`} className="my-1.5 space-y-1 pl-4 text-ink-secondary">
        {listBuffer.map((item, idx) => (
          <li key={idx} className="list-disc leading-relaxed">
            {renderInlineFormatting(item)}
          </li>
        ))}
      </ul>,
    );
    listBuffer = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(index);
      return;
    }
    if (line.startsWith('- ') || line.startsWith('• ')) {
      listBuffer.push(line.slice(2).trim());
      return;
    }
    flushList(index);
    blocks.push(
      <p key={`p-${index}`} className="leading-relaxed">
        {renderInlineFormatting(line)}
      </p>,
    );
  });

  flushList(lines.length);
  return <div className="space-y-1.5 text-[13.5px]">{blocks}</div>;
}

export function ChatMessage({ message, onRetry, onNavigateSource }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isUser = message.role === 'user';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure silently
    }
  };

  const handleCitationClick = (href: string) => {
    if (href.startsWith('/#')) {
      const hash = href.slice(1);
      if (location.pathname !== '/') {
        navigate(href);
      } else {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
    onNavigateSource?.();
  };

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-xs bg-accent px-3.5 py-2.5 text-[13.5px] leading-relaxed text-canvas">
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="w-full rounded-xs border border-border bg-surface p-3.5 text-ink-secondary">
        <SafeMessageBody content={message.content} />

        {message.citations && message.citations.length > 0 && (
          <div className="mt-3 border-t border-border/80 pt-2.5">
            <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Sources:
            </span>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {message.citations.map((c) => (
                <button
                  key={`${c.label}-${c.href}`}
                  type="button"
                  onClick={() => handleCitationClick(c.href)}
                  className="cursor-pointer rounded-xs border border-border bg-canvas px-2 py-0.5 font-mono text-[10px] text-accent transition-colors hover:border-accent hover:bg-accent-tint/50"
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-2.5 flex items-center justify-between gap-2 text-[10px] text-ink-muted">
          <span className="font-mono">
            {message.timestamp}
            {typeof message.latencyMs === 'number' && ` · ${Math.round(message.latencyMs)}ms`}
          </span>

          <div className="flex items-center gap-2.5">
            {message.isError && message.retryQuery && onRetry && (
              <button
                type="button"
                onClick={() => onRetry(message.retryQuery!)}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-wip-fg hover:underline"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Retry</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy response"
              className="inline-flex cursor-pointer items-center gap-1 font-mono hover:text-ink"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                  <span className="text-accent">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
