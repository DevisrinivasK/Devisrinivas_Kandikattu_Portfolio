import { AI_CONFIG } from '../config/modelConfig';
import type {
  ConversationTurn,
  ModelLoadProgress,
  RetrievalOutcome,
  WebGPUCapabilities,
} from '../rag/types';
import { buildLlmMessages } from './promptBuilder';
import { tokenize } from '../retrieval/similarity';

type MLCEngineLike = {
  chat: {
    completions: {
      create: (opts: {
        messages: Array<{ role: string; content: string }>;
        temperature?: number;
        top_p?: number;
        max_tokens?: number;
        stream?: boolean;
      }) => Promise<AsyncIterable<{ choices: Array<{ delta?: { content?: string } }> }>>;
    };
  };
};

let webllmEngine: MLCEngineLike | null = null;
let webllmLoadPromise: Promise<MLCEngineLike> | null = null;

export async function detectWebGPU(): Promise<WebGPUCapabilities> {
  const nav = navigator as Navigator & {
    gpu?: {
      requestAdapter: () => Promise<{ info?: { architecture?: string; vendor?: string } } | null>;
    };
    deviceMemory?: number;
  };

  const deviceMemoryGB = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined;
  if (deviceMemoryGB !== undefined && deviceMemoryGB < 4) {
    return {
      supported: false,
      deviceMemoryGB,
      reason: `Detected ~${deviceMemoryGB} GB device memory; at least 4 GB RAM is recommended for browser LLM execution.`,
    };
  }

  if (!nav.gpu) {
    return {
      supported: false,
      deviceMemoryGB,
      reason: 'WebGPU is not available in this browser.',
    };
  }

  try {
    const adapter = await nav.gpu.requestAdapter();
    if (!adapter) {
      return {
        supported: false,
        deviceMemoryGB,
        reason: 'No compatible WebGPU adapter was found on this device.',
      };
    }
    const adapterName = [adapter.info?.vendor, adapter.info?.architecture]
      .filter(Boolean)
      .join(' · ');
    return {
      supported: true,
      adapterName: adapterName || 'WebGPU Adapter',
      deviceMemoryGB,
    };
  } catch {
    return {
      supported: false,
      deviceMemoryGB,
      reason: 'Unable to initialize WebGPU adapter.',
    };
  }
}

export function isWebLLMReady(): boolean {
  return webllmEngine !== null;
}

export async function initializeWebLLM(
  onProgress: (state: ModelLoadProgress) => void,
): Promise<MLCEngineLike> {
  if (webllmEngine) {
    onProgress({ status: 'ready', progress: 100, message: 'WebGPU model ready' });
    return webllmEngine;
  }

  const caps = await detectWebGPU();
  if (!caps.supported) {
    const reason = caps.reason ?? 'WebGPU unavailable.';
    onProgress({ status: 'unsupported', progress: 0, message: reason });
    throw new Error(reason);
  }

  if (!webllmLoadPromise) {
    webllmLoadPromise = (async () => {
      onProgress({
        status: 'loading',
        progress: 2,
        message: `Initializing ${AI_CONFIG.webllm.modelId} (${AI_CONFIG.webllm.estimatedDownloadLabel})...`,
      });

      const webllm = await import('@mlc-ai/web-llm');
      const engine = await webllm.CreateMLCEngine(AI_CONFIG.webllm.modelId, {
        initProgressCallback: (report) => {
          const pct = Math.min(99, Math.max(2, Math.round((report.progress ?? 0) * 100)));
          onProgress({
            status: 'loading',
            progress: pct,
            message: report.text || `Loading model weights (${pct}%)...`,
          });
        },
      });

      webllmEngine = engine as unknown as MLCEngineLike;
      onProgress({ status: 'ready', progress: 100, message: 'On-device WebGPU model ready' });
      return webllmEngine;
    })().catch((err) => {
      webllmLoadPromise = null;
      const msg =
        err instanceof Error ? err.message : 'Failed to initialize browser LLM model.';
      onProgress({ status: 'error', progress: 0, message: msg });
      throw err;
    });
  }

  return webllmLoadPromise;
}

export async function generateWithWebLLM(
  userQuery: string,
  contextText: string,
  history: ConversationTurn[],
  onToken?: (partial: string) => void,
): Promise<string> {
  if (!webllmEngine) {
    throw new Error('WebLLM engine is not initialized.');
  }

  const messages = buildLlmMessages(userQuery, contextText, history);
  const stream = await webllmEngine.chat.completions.create({
    messages,
    temperature: AI_CONFIG.webllm.temperature,
    top_p: AI_CONFIG.webllm.topP,
    max_tokens: AI_CONFIG.webllm.maxTokens,
    stream: true,
  });

  let full = '';
  for await (const chunk of stream) {
    const delta = chunk.choices[0]?.delta?.content ?? '';
    if (delta) {
      full += delta;
      onToken?.(full);
    }
  }
  return full.trim();
}

export async function checkOllamaAvailability(): Promise<{ available: boolean; models: string[] }> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2000);
    const res = await fetch(`${AI_CONFIG.ollama.baseUrl}/api/tags`, {
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (!res.ok) return { available: false, models: [] };
    const data = (await res.json()) as { models?: Array<{ name: string }> };
    return {
      available: true,
      models: (data.models ?? []).map((m) => m.name),
    };
  } catch {
    return { available: false, models: [] };
  }
}

export async function generateWithOllama(
  userQuery: string,
  contextText: string,
  history: ConversationTurn[],
  modelName?: string,
): Promise<string> {
  const messages = buildLlmMessages(userQuery, contextText, history);
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), AI_CONFIG.ollama.timeoutMs);

  try {
    const res = await fetch(`${AI_CONFIG.ollama.baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: modelName || AI_CONFIG.ollama.defaultModel,
        messages,
        stream: false,
        options: { temperature: AI_CONFIG.webllm.temperature },
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`Ollama returned HTTP ${res.status}`);
    }

    const data = (await res.json()) as { message?: { content?: string } };
    return (data.message?.content ?? '').trim();
  } finally {
    window.clearTimeout(timer);
  }
}

function stripChunkHeader(text: string): string {
  return text.replace(/^\[[^\]]+\]\n?/, '').trim();
}

function extractCleanPoints(rawText: string, sectionTitle?: string): string[] {
  const lines = stripChunkHeader(rawText)
    .split('\n')
    .map((line) => line.replace(/^[-*]\s+/, '').replace(/^\d+\.\s+/, '').trim())
    .filter((line) => line.length > 0 && !line.startsWith('#'));

  if (
    sectionTitle &&
    lines.length > 0 &&
    /^(1\.|2\.|3\.|4\.|Question\s+\d|Stage\s+\d)/i.test(sectionTitle)
  ) {
    return [`**${sectionTitle}:** ${lines[0]}`, ...lines.slice(1)];
  }
  return lines;
}

export function synthesizeGroundedAnswer(
  query: string,
  retrieval: RetrievalOutcome,
): string {
  if (retrieval.insufficientEvidence || retrieval.results.length === 0) {
    return [
      "I don't have verified information in Devisrinivas's portfolio knowledge base to answer that question.",
      '',
      'I can help with his background, Virtusa experience, technical skills, Agentic RAG Banking System, Proposal Intelligence Platform, ongoing AI-Led Testing Automation exploration, IEEE leadership, education, certifications, or contact details.',
    ].join('\n');
  }

  // Handle comparison queries clearly from retrieved chunks of distinct projects
  if (retrieval.isComparison) {
    const byProject = new Map<string, string[]>();
    for (const r of retrieval.results) {
      const key = r.chunk.metadata.projectName ?? r.chunk.metadata.sourceLabel;
      const existing = byProject.get(key) ?? [];
      for (const pt of extractCleanPoints(r.chunk.text)) {
        if (!existing.includes(pt) && existing.length < 4) {
          existing.push(pt);
        }
      }
      byProject.set(key, existing);
    }

    const sections: string[] = ['Here is a comparison based on Devisrinivas’s portfolio records:'];
    for (const [name, points] of byProject.entries()) {
      sections.push(`\n**${name}**`);
      for (const p of points) {
        sections.push(`- ${p}`);
      }
    }
    return sections.join('\n');
  }

  // Broad project overview
  if (
    /\ball projects\b|\bhis projects\b|\bexplore his ai projects\b|\bwhat has he built\b/i.test(
      retrieval.effectiveQuery,
    )
  ) {
    const projectMap = new Map<string, { status?: string; point: string }>();
    for (const r of retrieval.results) {
      const pName = r.chunk.metadata.projectName;
      if (pName && !projectMap.has(pName)) {
        const pts = extractCleanPoints(r.chunk.text);
        projectMap.set(pName, {
          status: r.chunk.metadata.status,
          point: pts.slice(0, 2).join(' '),
        });
      }
    }
    if (projectMap.size >= 2) {
      const lines = ['Devisrinivas’s portfolio highlights three main AI initiatives:'];
      for (const [name, info] of projectMap.entries()) {
        const tag =
          info.status === 'ongoing_exploration'
            ? ' *(Ongoing Exploration / WIP)*'
            : ' *(Completed POC)*';
        lines.push(`\n**${name}**${tag}\n${info.point}`);
      }
      return lines.join('\n');
    }
  }

  // Rank individual points across top retrieved chunks by original query token overlap + chunk score
  const rawQueryTokens = new Set(tokenize(query));
  const qTokens = new Set(tokenize(retrieval.effectiveQuery));
  const asksMultiItemList = /\b(four|4|eight|8|all|agents?|stages?|questions?)\b/i.test(query);
  const scoredLines: Array<{ text: string; score: number; status?: string; section: string }> = [];
  const seen = new Set<string>();

  for (const r of retrieval.results.slice(0, 5)) {
    const pts = extractCleanPoints(r.chunk.text, r.chunk.metadata.section);
    for (const pt of pts) {
      if (seen.has(pt)) continue;
      seen.add(pt);

      const ptTokens = tokenize(pt);
      let rawOverlap = 0;
      let ctxOverlap = 0;
      for (const t of ptTokens) {
        if (rawQueryTokens.has(t)) rawOverlap += 1;
        else if (qTokens.has(t)) ctxOverlap += 1;
      }
      const structuredBonus =
        asksMultiItemList && /^\*\*(1\.|2\.|3\.|4\.|Stage \d|Question \d)/i.test(pt) ? 0.35 : 0;
      const lineScore = r.combinedScore + rawOverlap * 0.28 + ctxOverlap * 0.08 + structuredBonus;
      scoredLines.push({
        text: pt,
        score: lineScore,
        status: r.chunk.metadata.status,
        section: r.chunk.metadata.sourceLabel,
      });
    }
  }

  scoredLines.sort((a, b) => b.score - a.score);

  const primaryChunk = retrieval.results[0].chunk;
  const isWip = retrieval.results.some(
    (r) => r.chunk.metadata.status === 'ongoing_exploration',
  );

  const maxLines = asksMultiItemList ? 8 : 5;
  const topLines = scoredLines.slice(0, maxLines);
  const lead = primaryChunk.metadata.projectName
    ? `Regarding **${primaryChunk.metadata.projectName}**${
        primaryChunk.metadata.status === 'ongoing_exploration'
          ? ' *(currently ongoing / under exploration)*'
          : ''
      }:`
    : `Based on **${primaryChunk.metadata.sourceLabel}**:`;

  const body = topLines.map((item) => `- ${item.text}`).join('\n');
  const wipDisclaimer =
    isWip && !/ongoing|exploration|wip|proposed/i.test(body)
      ? '\n\n*Note: Proposed multi-agent Google ADK and Graph RAG workflows in this project are currently under active exploration rather than finalized production features.*'
      : '';

  return `${lead}\n${body}${wipDisclaimer}`;
}
