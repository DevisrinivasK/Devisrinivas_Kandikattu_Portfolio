import { ensureChunkEmbeddings, embedText } from '../embeddings/embeddingService';
import {
  generateWithOllama,
  generateWithWebLLM,
  isWebLLMReady,
  synthesizeGroundedAnswer,
} from '../generation/llmService';
import { detectPromptInjection, sanitizeUserInput } from '../generation/promptBuilder';
import { contextualizeQuery, retrieveRelevantChunks } from '../retrieval/vectorSearch';
import { chunkKnowledgeDocuments } from './chunking';
import { loadBundledKnowledgeDocuments } from './documentLoader';
import type {
  Citation,
  ConversationTurn,
  EmbeddedChunk,
  InferenceMode,
  KnowledgeChunk,
  RetrievalOutcome,
} from './types';

let cachedChunks: KnowledgeChunk[] | null = null;
let cachedEmbeddedChunks: EmbeddedChunk[] | null = null;

export function getKnowledgeChunks(): KnowledgeChunk[] {
  if (!cachedChunks) {
    const docs = loadBundledKnowledgeDocuments();
    cachedChunks = chunkKnowledgeDocuments(docs);
  }
  return cachedChunks;
}

export async function initializeKnowledgeIndex(
  onProgress?: (progress: number, message: string) => void,
): Promise<{ chunks: EmbeddedChunk[]; hasDenseVectors: boolean }> {
  const chunks = getKnowledgeChunks();
  if (cachedEmbeddedChunks && cachedEmbeddedChunks.length === chunks.length) {
    return {
      chunks: cachedEmbeddedChunks,
      hasDenseVectors: cachedEmbeddedChunks.some((c) => c.embedding.length > 0),
    };
  }

  const { embeddedChunks, hasDenseVectors } = await ensureChunkEmbeddings(chunks, onProgress);
  cachedEmbeddedChunks = embeddedChunks;
  return { chunks: embeddedChunks, hasDenseVectors };
}

export interface PipelineReply {
  answer: string;
  citations: Citation[];
  modeUsed: InferenceMode;
  retrieval: RetrievalOutcome | null;
  totalLatencyMs: number;
  resolvedEntities: string[];
  fallbackNotice?: string;
}

export async function runRagPipeline(params: {
  rawQuery: string;
  history: ConversationTurn[];
  preferredMode: InferenceMode;
  ollamaModel?: string;
  onToken?: (partial: string) => void;
  onEmbeddingProgress?: (progress: number, message: string) => void;
}): Promise<PipelineReply> {
  const start = performance.now();
  const sanitized = sanitizeUserInput(params.rawQuery);

  if (!sanitized) {
    return {
      answer: 'Please enter a question about Devisrinivas Kandikattu, his projects, or his engineering experience.',
      citations: [],
      modeUsed: 'grounded-retrieval',
      retrieval: null,
      totalLatencyMs: 0,
      resolvedEntities: [],
    };
  }

  if (detectPromptInjection(sanitized)) {
    return {
      answer:
        "I'm Devisrinivas's portfolio assistant and can only answer questions about his verified engineering work, experience, skills, education, leadership, and contact details.",
      citations: [],
      modeUsed: 'grounded-retrieval',
      retrieval: null,
      totalLatencyMs: Math.round((performance.now() - start) * 100) / 100,
      resolvedEntities: [],
    };
  }

  const { chunks } = await initializeKnowledgeIndex(params.onEmbeddingProgress);

  // Contextualize follow-up references before embedding so semantic search targets the right topic
  const { effectiveQuery } = contextualizeQuery(sanitized, params.history);
  const queryEmbedding = await embedText(effectiveQuery, params.onEmbeddingProgress);
  const retrieval = retrieveRelevantChunks(sanitized, params.history, chunks, queryEmbedding);

  if (retrieval.insufficientEvidence) {
    const refusal = synthesizeGroundedAnswer(sanitized, retrieval);
    return {
      answer: refusal,
      citations: [],
      modeUsed: 'grounded-retrieval',
      retrieval,
      totalLatencyMs: Math.round((performance.now() - start) * 100) / 100,
      resolvedEntities: retrieval.resolvedEntities,
    };
  }

  let answer = '';
  let modeUsed: InferenceMode = 'grounded-retrieval';
  let fallbackNotice: string | undefined;

  if (params.preferredMode === 'webgpu-llm' && isWebLLMReady()) {
    try {
      answer = await generateWithWebLLM(
        sanitized,
        retrieval.contextText,
        params.history,
        params.onToken,
      );
      modeUsed = 'webgpu-llm';
    } catch {
      fallbackNotice =
        'Local WebGPU generation encountered an error; answered via Grounded Retrieval.';
      answer = synthesizeGroundedAnswer(sanitized, retrieval);
    }
  } else if (params.preferredMode === 'ollama-local') {
    try {
      answer = await generateWithOllama(
        sanitized,
        retrieval.contextText,
        params.history,
        params.ollamaModel,
      );
      modeUsed = 'ollama-local';
    } catch {
      fallbackNotice =
        'Local Ollama server (localhost:11434) was unreachable; answered via Grounded Retrieval.';
      answer = synthesizeGroundedAnswer(sanitized, retrieval);
    }
  } else {
    answer = synthesizeGroundedAnswer(sanitized, retrieval);
  }

  if (!answer) {
    answer = synthesizeGroundedAnswer(sanitized, retrieval);
    modeUsed = 'grounded-retrieval';
  }

  return {
    answer,
    citations: retrieval.citations,
    modeUsed,
    retrieval,
    totalLatencyMs: Math.round((performance.now() - start) * 100) / 100,
    resolvedEntities: retrieval.resolvedEntities,
    fallbackNotice,
  };
}
