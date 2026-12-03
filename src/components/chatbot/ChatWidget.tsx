import { lazy, Suspense, useState } from 'react';
import { MessageSquare, X } from 'lucide-react';

const LazyChatWindow = lazy(() => import('./ChatWindow'));

export function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <Suspense
          fallback={
            <div
              role="status"
              className="fixed right-6 bottom-20 z-50 rounded-sm border border-border-strong bg-surface px-4 py-3 font-mono text-xs text-ink-secondary shadow-lg"
            >
              Loading Ask Devi&apos;s AI Assistant...
            </div>
          }
        >
          <LazyChatWindow onClose={() => setOpen(false)} />
        </Suspense>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close Ask Devi's AI Assistant" : "Open Ask Devi's AI Assistant"}
        className={`fixed right-4 bottom-4 z-50 min-h-[44px] cursor-pointer items-center gap-2 rounded-xs border border-accent bg-accent px-4 py-2.5 text-sm font-medium text-canvas shadow-md transition-colors hover:bg-accent-hover sm:right-6 sm:bottom-6 ${
          open ? 'hidden sm:inline-flex' : 'inline-flex'
        }`}
      >
        {open ? (
          <>
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Ask Devi&apos;s AI Assistant</span>
          </>
        )}
      </button>
    </>
  );
}
