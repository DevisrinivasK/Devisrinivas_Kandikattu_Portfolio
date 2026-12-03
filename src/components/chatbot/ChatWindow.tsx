import { useEffect, useRef, useState } from 'react';
import { Loader2, Trash2, X } from 'lucide-react';
import { AI_CONFIG } from '../../ai/config/modelConfig';
import {
  checkOllamaAvailability,
  detectWebGPU,
  initializeWebLLM,
} from '../../ai/generation/llmService';
import { initializeKnowledgeIndex, runRagPipeline } from '../../ai/rag/ragPipeline';
import type {
  ChatMessageItem,
  ConversationTurn,
  InferenceMode,
  ModelLoadProgress,
  WebGPUCapabilities,
} from '../../ai/rag/types';
import { ChatInput } from './ChatInput';
import { ChatMessage } from './ChatMessage';
import { ModelStatus } from './ModelStatus';
import { SuggestedQuestions } from './SuggestedQuestions';

interface ChatWindowProps {
  onClose: () => void;
}

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function ChatWindow({ onClose }: ChatWindowProps) {
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [mode, setMode] = useState<InferenceMode>('grounded-retrieval');
  const [webgpu, setWebgpu] = useState<WebGPUCapabilities | null>(null);
  const [webllmProgress, setWebllmProgress] = useState<ModelLoadProgress>({
    status: 'idle',
    progress: 0,
    message: 'Not loaded',
  });
  const [ollamaAvailable, setOllamaAvailable] = useState(false);
  const [ollamaModels, setOllamaModels] = useState<string[]>([]);
  const [selectedOllamaModel, setSelectedOllamaModel] = useState<string>(
    AI_CONFIG.ollama.defaultModel,
  );

  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void initializeKnowledgeIndex();
    void detectWebGPU().then(setWebgpu);
    const isLocalHost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isLocalHost) {
      void checkOllamaAvailability().then((res) => {
        setOllamaAvailable(res.available);
        setOllamaModels(res.models);
        if (res.models.length > 0 && !res.models.includes(AI_CONFIG.ollama.defaultModel)) {
          setSelectedOllamaModel(res.models[0]);
        }
      });
    }
  }, []);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleInitializeWebLLM = async () => {
    try {
      await initializeWebLLM((state) => setWebllmProgress(state));
      setMode('webgpu-llm');
    } catch {
      setMode('grounded-retrieval');
    }
  };

  const handleRecheckOllama = async () => {
    const res = await checkOllamaAvailability();
    setOllamaAvailable(res.available);
    setOllamaModels(res.models);
    if (res.models.length > 0) {
      setSelectedOllamaModel(res.models[0]);
    }
  };

  const sendQuery = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isGenerating) return;

    const userMsg: ChatMessageItem = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: formatTime(),
    };

    const historySnapshot: ConversationTurn[] = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const assistantId = `assistant-${Date.now()}`;
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsGenerating(true);
    setStatusMessage('Searching portfolio knowledge...');

    try {
      let streamingStarted = false;

      const reply = await runRagPipeline({
        rawQuery: trimmed,
        history: historySnapshot,
        preferredMode: mode,
        ollamaModel: selectedOllamaModel,
        onEmbeddingProgress: (_pct, msg) => {
          setStatusMessage(msg);
        },
        onToken: (partial) => {
          if (!streamingStarted) {
            streamingStarted = true;
            setMessages((prev) => [
              ...prev,
              {
                id: assistantId,
                role: 'assistant',
                content: partial,
                timestamp: formatTime(),
                modeUsed: 'webgpu-llm',
              },
            ]);
          } else {
            setMessages((prev) =>
              prev.map((m) => (m.id === assistantId ? { ...m, content: partial } : m)),
            );
          }
        },
      });

      const finalContent = reply.fallbackNotice
        ? `${reply.answer}\n\n*${reply.fallbackNotice}*`
        : reply.answer;

      setMessages((prev) => {
        const exists = prev.some((m) => m.id === assistantId);
        const finalMsg: ChatMessageItem = {
          id: assistantId,
          role: 'assistant',
          content: finalContent,
          timestamp: formatTime(),
          citations: reply.citations,
          modeUsed: reply.modeUsed,
          latencyMs: reply.totalLatencyMs,
        };
        if (exists) {
          return prev.map((m) => (m.id === assistantId ? finalMsg : m));
        }
        return [...prev, finalMsg];
      });
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: 'assistant',
          content:
            'Sorry, something went wrong while retrieving portfolio information. Please try again.',
          timestamp: formatTime(),
          isError: true,
          retryQuery: trimmed,
        },
      ]);
    } finally {
      setIsGenerating(false);
      setStatusMessage(null);
    }
  };

  const handleClear = () => {
    if (isGenerating) return;
    setMessages([]);
  };

  return (
    <section
      role="dialog"
      aria-label="Ask Devi's AI Assistant"
      className="fixed inset-x-3 top-16 bottom-3 z-50 flex flex-col overflow-hidden rounded-sm border border-border-strong bg-canvas shadow-xl sm:inset-auto sm:right-6 sm:bottom-20 sm:h-[min(610px,calc(100vh-6.5rem))] sm:w-[410px]"
    >
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
        <div>
          <h2 className="font-serif text-lg font-normal leading-tight text-ink">
            Ask Devi&apos;s AI Assistant
          </h2>
          <p className="font-mono text-[10px] text-ink-muted">
            Grounded Portfolio RAG · Zero Paid APIs
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              disabled={isGenerating}
              title="Clear conversation"
              aria-label="Clear conversation"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xs text-ink-muted transition-colors hover:bg-subtle hover:text-ink disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xs text-ink-muted transition-colors hover:bg-subtle hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Engine Status & Zero-Paid-API Selector */}
      <ModelStatus
        mode={mode}
        onModeChange={setMode}
        webgpu={webgpu}
        webllmProgress={webllmProgress}
        onInitializeWebLLM={handleInitializeWebLLM}
        ollamaAvailable={ollamaAvailable}
        ollamaModels={ollamaModels}
        selectedOllamaModel={selectedOllamaModel}
        onSelectOllamaModel={setSelectedOllamaModel}
        onRecheckOllama={handleRecheckOllama}
      />

      {/* Conversation Area */}
      <div
        className="flex-1 space-y-3.5 overflow-y-auto p-4"
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <SuggestedQuestions onSelect={sendQuery} disabled={isGenerating} />
        ) : (
          messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              onRetry={sendQuery}
              onNavigateSource={() => {
                // On mobile screens, close drawer automatically when navigating to a source section
                if (window.innerWidth < 640) onClose();
              }}
            />
          ))
        )}

        {isGenerating && (
          <div className="flex items-center gap-2 px-1 py-1 text-xs text-ink-muted">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" aria-hidden="true" />
            <span className="font-mono text-[11px]">
              {statusMessage || 'Generating grounded response...'}
            </span>
          </div>
        )}

        <div ref={listEndRef} />
      </div>

      {/* Input */}
      <ChatInput
        value={input}
        onChange={setInput}
        onSend={() => void sendQuery(input)}
        disabled={isGenerating}
      />
    </section>
  );
}
