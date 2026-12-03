import { AI_CONFIG } from '../config/modelConfig';
import type { EmbeddedChunk, KnowledgeChunk } from '../rag/types';

type FeatureExtractor = (
  inputs: string | string[],
  options?: { pooling?: 'mean' | 'cls' | 'none'; normalize?: boolean },
) => Promise<{ data: Float32Array; dims: number[] }>;

let extractorPromise: Promise<FeatureExtractor> | null = null;
let precomputedVectorsCache: Record<string, number[]> | null = null;

async function loadPrecomputedVectors(): Promise<Record<string, number[]>> {
  if (precomputedVectorsCache) return precomputedVectorsCache;
  try {
    const mod = await import('../data/precomputedEmbeddings.json');
    precomputedVectorsCache = (mod.default ?? mod) as Record<string, number[]>;
    return precomputedVectorsCache;
  } catch {
    return {};
  }
}

function openEmbeddingsDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(AI_CONFIG.embedding.cacheDbName, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(AI_CONFIG.embedding.cacheStoreName)) {
          db.createObjectStore(AI_CONFIG.embedding.cacheStoreName);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readCachedVectors(cacheKey: string): Promise<Record<string, number[]> | null> {
  const db = await openEmbeddingsDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(AI_CONFIG.embedding.cacheStoreName, 'readonly');
      const store = tx.objectStore(AI_CONFIG.embedding.cacheStoreName);
      const req = store.get(cacheKey);
      req.onsuccess = () => resolve((req.result as Record<string, number[]>) ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeCachedVectors(
  cacheKey: string,
  vectors: Record<string, number[]>,
): Promise<void> {
  const db = await openEmbeddingsDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(AI_CONFIG.embedding.cacheStoreName, 'readwrite');
      const store = tx.objectStore(AI_CONFIG.embedding.cacheStoreName);
      store.put(vectors, cacheKey);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

function hashCorpus(chunks: KnowledgeChunk[]): string {
  let hash = 2166136261;
  for (const c of chunks) {
    const str = `${c.id}:${c.text.length}`;
    for (let i = 0; i < str.length; i += 1) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
  }
  return `${AI_CONFIG.embedding.modelId}:${hash >>> 0}`;
}

export async function getEmbeddingExtractor(
  onProgress?: (progress: number, message: string) => void,
): Promise<FeatureExtractor> {
  if (!extractorPromise) {
    extractorPromise = (async () => {
      onProgress?.(10, 'Loading Transformers.js embedding pipeline...');
      const { env, pipeline } = await import('@huggingface/transformers');
      env.allowLocalModels = false;
      env.useBrowserCache = true;

      const extractor = await pipeline('feature-extraction', AI_CONFIG.embedding.modelId, {
        dtype: AI_CONFIG.embedding.dtype,
        progress_callback: (info: { status?: string; progress?: number; file?: string }) => {
          if (typeof info.progress === 'number') {
            onProgress?.(
              Math.min(95, Math.max(15, Math.round(info.progress))),
              `Downloading embedding model (${Math.round(info.progress)}%)...`,
            );
          }
        },
      });

      onProgress?.(100, 'Embedding model ready');
      return extractor as unknown as FeatureExtractor;
    })().catch((err) => {
      extractorPromise = null;
      throw err;
    });
  }
  return extractorPromise;
}

export async function embedText(
  text: string,
  onProgress?: (progress: number, message: string) => void,
): Promise<number[] | null> {
  try {
    const extractor = await getEmbeddingExtractor(onProgress);
    const output = await extractor(text, { pooling: 'mean', normalize: true });
    return Array.from(output.data);
  } catch {
    return null;
  }
}

export async function ensureChunkEmbeddings(
  chunks: KnowledgeChunk[],
  onProgress?: (progress: number, message: string) => void,
): Promise<{ embeddedChunks: EmbeddedChunk[]; hasDenseVectors: boolean }> {
  const precomputed = await loadPrecomputedVectors();
  const missingFromPrecomputed = chunks.filter(
    (c) => !Array.isArray(precomputed[c.id]) || precomputed[c.id].length === 0,
  );

  if (missingFromPrecomputed.length === 0) {
    return {
      embeddedChunks: chunks.map((chunk) => ({
        ...chunk,
        embedding: precomputed[chunk.id],
      })),
      hasDenseVectors: true,
    };
  }

  const corpusKey = hashCorpus(chunks);
  const cached = await readCachedVectors(corpusKey);
  if (cached && chunks.every((c) => Array.isArray(cached[c.id]) && cached[c.id].length > 0)) {
    return {
      embeddedChunks: chunks.map((chunk) => ({
        ...chunk,
        embedding: cached[chunk.id],
      })),
      hasDenseVectors: true,
    };
  }

  // Generate embeddings dynamically via Transformers.js if not precomputed/cached
  try {
    const extractor = await getEmbeddingExtractor(onProgress);
    const vectorMap: Record<string, number[]> = { ...precomputed };
    for (let i = 0; i < chunks.length; i += 1) {
      const chunk = chunks[i];
      if (!vectorMap[chunk.id]) {
        const res = await extractor(chunk.text, { pooling: 'mean', normalize: true });
        vectorMap[chunk.id] = Array.from(res.data);
      }
    }
    await writeCachedVectors(corpusKey, vectorMap);
    return {
      embeddedChunks: chunks.map((chunk) => ({
        ...chunk,
        embedding: vectorMap[chunk.id] ?? [],
      })),
      hasDenseVectors: true,
    };
  } catch {
    return {
      embeddedChunks: chunks.map((chunk) => ({
        ...chunk,
        embedding: precomputed[chunk.id] ?? [],
      })),
      hasDenseVectors: Object.keys(precomputed).length === chunks.length,
    };
  }
}
