export const AI_CONFIG = {
  embedding: {
    modelId: 'Xenova/all-MiniLM-L6-v2',
    dimensions: 384,
    dtype: 'q8' as const,
    estimatedSizeMB: 23,
    cacheDbName: 'devisrinivas-portfolio-rag',
    cacheStoreName: 'embeddings',
  },
  webllm: {
    // Lightweight open-weight MLC model (~879 MB VRAM) for browser WebGPU execution
    modelId: 'Llama-3.2-1B-Instruct-q4f16_1-MLC',
    fallbackModelId: 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC',
    estimatedDownloadLabel: '~880 MB',
    maxTokens: 420,
    temperature: 0.15,
    topP: 0.9,
  },
  ollama: {
    baseUrl: 'http://localhost:11434',
    defaultModel: 'qwen2.5:1.5b',
    timeoutMs: 25000,
  },
  chunking: {
    targetChars: 460,
    maxChars: 620,
    overlapChars: 80,
  },
  retrieval: {
    topK: 5,
    maxContextChars: 2400,
    semanticWeight: 0.62,
    lexicalWeight: 0.38,
    minHybridThreshold: 0.2,
    minLexicalThreshold: 0.16,
  },
  security: {
    maxQueryChars: 500,
    maxHistoryTurns: 6,
  },
} as const;
