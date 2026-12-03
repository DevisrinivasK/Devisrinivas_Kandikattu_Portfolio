export type InferenceMode = 'grounded-retrieval' | 'webgpu-llm' | 'ollama-local';

export type DocumentCategory =
  | 'profile'
  | 'experience'
  | 'skills'
  | 'education'
  | 'certifications'
  | 'leadership'
  | 'contact'
  | 'project';

export interface KnowledgeMetadata {
  documentName: string;
  title: string;
  category: DocumentCategory;
  projectName?: string;
  status?: 'completed_poc' | 'ongoing_exploration';
  sourceLabel: string;
  sourceHref: string;
}

export interface KnowledgeDocument {
  id: string;
  metadata: KnowledgeMetadata;
  content: string;
}

export interface ChunkMetadata extends KnowledgeMetadata {
  section: string;
  chunkIndex: number;
}

export interface KnowledgeChunk {
  id: string;
  text: string;
  metadata: ChunkMetadata;
}

export interface EmbeddedChunk extends KnowledgeChunk {
  embedding: number[];
}

export interface RetrievedChunk {
  chunk: KnowledgeChunk;
  semanticScore: number;
  lexicalScore: number;
  metadataBoost: number;
  combinedScore: number;
}

export interface Citation {
  label: string;
  href: string;
  section: string;
  projectName?: string;
}

export interface ConversationTurn {
  role: 'user' | 'assistant';
  content: string;
  entities?: string[];
}

export interface RetrievalOutcome {
  originalQuery: string;
  effectiveQuery: string;
  resolvedEntities: string[];
  results: RetrievedChunk[];
  citations: Citation[];
  contextText: string;
  maxScore: number;
  insufficientEvidence: boolean;
  isComparison: boolean;
  usedDenseEmbeddings: boolean;
  retrievalTimeMs: number;
}

export interface ModelLoadProgress {
  status: 'idle' | 'loading' | 'ready' | 'error' | 'unsupported';
  progress: number;
  message: string;
}

export interface WebGPUCapabilities {
  supported: boolean;
  adapterName?: string;
  deviceMemoryGB?: number;
  reason?: string;
}

export interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  citations?: Citation[];
  modeUsed?: InferenceMode;
  latencyMs?: number;
  isError?: boolean;
  retryQuery?: string;
}
