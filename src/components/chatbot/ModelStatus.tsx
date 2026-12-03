import { useState } from 'react';
import { Check, Cpu, HardDrive, Loader2, RefreshCw } from 'lucide-react';
import { AI_CONFIG } from '../../ai/config/modelConfig';
import type {
  InferenceMode,
  ModelLoadProgress,
  WebGPUCapabilities,
} from '../../ai/rag/types';

interface ModelStatusProps {
  mode: InferenceMode;
  onModeChange: (mode: InferenceMode) => void;
  webgpu: WebGPUCapabilities | null;
  webllmProgress: ModelLoadProgress;
  onInitializeWebLLM: () => void;
  ollamaAvailable: boolean;
  ollamaModels: string[];
  selectedOllamaModel: string;
  onSelectOllamaModel: (model: string) => void;
  onRecheckOllama: () => void;
}

export function ModelStatus({
  mode,
  onModeChange,
  webgpu,
  webllmProgress,
  onInitializeWebLLM,
  ollamaAvailable,
  ollamaModels,
  selectedOllamaModel,
  onSelectOllamaModel,
  onRecheckOllama,
}: ModelStatusProps) {
  const [expanded, setExpanded] = useState(false);

  const modeLabel =
    mode === 'webgpu-llm' && webllmProgress.status === 'ready'
      ? 'WebGPU LLM Ready'
      : mode === 'ollama-local'
        ? 'Ollama Local'
        : 'Grounded RAG · Instant';

  return (
    <div className="border-b border-border bg-subtle/60 px-4 py-2 text-xs">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-ink-secondary">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              webllmProgress.status === 'loading'
                ? 'bg-wip-fg'
                : 'bg-accent'
            }`}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium text-ink">{modeLabel}</span>
          {webllmProgress.status === 'loading' && (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-wip-fg">
              <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
              <span>{webllmProgress.progress}%</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="cursor-pointer font-mono text-[11px] text-accent underline-offset-2 hover:underline"
        >
          {expanded ? 'Hide Engine' : 'Engine Options'}
        </button>
      </div>

      {webllmProgress.status === 'loading' && (
        <div className="mt-2 space-y-1">
          <div className="h-1.5 w-full overflow-hidden rounded-xs bg-border">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${webllmProgress.progress}%` }}
            />
          </div>
          <p className="truncate font-mono text-[10px] text-ink-muted">
            {webllmProgress.message}
          </p>
        </div>
      )}

      {expanded && (
        <div className="mt-3 space-y-2.5 border-t border-border pt-2.5 text-[11px] text-ink-secondary">
          <p className="leading-relaxed text-ink-muted">
            Runs 100% free with zero paid APIs. Retrieval uses{' '}
            <span className="font-mono text-ink">all-MiniLM-L6-v2</span> + hybrid search locally.
          </p>

          {/* Option 1: Grounded Retrieval */}
          <button
            type="button"
            onClick={() => onModeChange('grounded-retrieval')}
            className={`flex w-full cursor-pointer items-start justify-between rounded-xs border p-2 text-left transition-colors ${
              mode === 'grounded-retrieval'
                ? 'border-accent bg-surface'
                : 'border-border bg-canvas hover:border-border-strong'
            }`}
          >
            <div>
              <div className="font-medium text-ink">Grounded Retrieval (Default)</div>
              <div className="mt-0.5 text-[10px] text-ink-muted">
                Instant semantic + BM25 search with zero large model download.
              </div>
            </div>
            {mode === 'grounded-retrieval' && (
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            )}
          </button>

          {/* Option 2: Browser WebGPU LLM */}
          <div
            className={`rounded-xs border p-2 ${
              mode === 'webgpu-llm'
                ? 'border-accent bg-surface'
                : 'border-border bg-canvas'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-1.5">
                <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <div className="font-medium text-ink">On-Device WebGPU LLM</div>
                  <div className="mt-0.5 font-mono text-[10px] text-ink-muted">
                    {AI_CONFIG.webllm.modelId} ({AI_CONFIG.webllm.estimatedDownloadLabel})
                  </div>
                </div>
              </div>

              {webllmProgress.status === 'ready' ? (
                <button
                  type="button"
                  onClick={() => onModeChange('webgpu-llm')}
                  className="cursor-pointer rounded-xs bg-accent px-2 py-1 font-mono text-[10px] font-medium text-canvas"
                >
                  {mode === 'webgpu-llm' ? 'Active' : 'Use'}
                </button>
              ) : webgpu?.supported ? (
                <button
                  type="button"
                  disabled={webllmProgress.status === 'loading'}
                  onClick={onInitializeWebLLM}
                  className="cursor-pointer rounded-xs border border-accent px-2 py-1 font-mono text-[10px] font-medium text-accent transition-colors hover:bg-accent hover:text-canvas disabled:opacity-50"
                >
                  {webllmProgress.status === 'loading' ? 'Loading...' : 'Load Model'}
                </button>
              ) : null}
            </div>

            {webgpu && !webgpu.supported && (
              <p className="mt-1.5 text-[10px] text-wip-fg">{webgpu.reason}</p>
            )}
            {webllmProgress.status === 'error' && (
              <p className="mt-1.5 text-[10px] text-wip-fg">
                Model load error: {webllmProgress.message}
              </p>
            )}
          </div>

          {/* Option 3: Local Ollama Fallback */}
          <div
            className={`rounded-xs border p-2 ${
              mode === 'ollama-local'
                ? 'border-accent bg-surface'
                : 'border-border bg-canvas'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-1.5">
                <HardDrive className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
                <div>
                  <div className="font-medium text-ink">Ollama Local Fallback</div>
                  <div className="mt-0.5 font-mono text-[10px] text-ink-muted">
                    {ollamaAvailable
                      ? `Connected (${ollamaModels.length} local models)`
                      : 'http://localhost:11434 (for local dev)'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onRecheckOllama}
                  aria-label="Recheck local Ollama"
                  className="cursor-pointer rounded-xs border border-border p-1 text-ink-muted hover:text-ink"
                >
                  <RefreshCw className="h-3 w-3" />
                </button>
                {ollamaAvailable && (
                  <button
                    type="button"
                    onClick={() => onModeChange('ollama-local')}
                    className="cursor-pointer rounded-xs bg-accent px-2 py-1 font-mono text-[10px] font-medium text-canvas"
                  >
                    {mode === 'ollama-local' ? 'Active' : 'Use'}
                  </button>
                )}
              </div>
            </div>

            {ollamaAvailable && ollamaModels.length > 0 && (
              <select
                aria-label="Select local Ollama model"
                value={selectedOllamaModel}
                onChange={(e) => onSelectOllamaModel(e.target.value)}
                className="mt-2 w-full rounded-xs border border-border bg-surface px-2 py-1 font-mono text-[10px] text-ink"
              >
                {ollamaModels.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
