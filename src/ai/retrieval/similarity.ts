const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'may', 'might', 'can', 'of', 'in', 'to', 'for', 'with', 'on',
  'at', 'from', 'by', 'about', 'as', 'into', 'through', 'during', 'and',
  'or', 'but', 'if', 'then', 'than', 'that', 'this', 'these', 'those',
  'it', 'its', 'he', 'him', 'his', 'me', 'my', 'you', 'your', 'we', 'our',
  'they', 'their', 'what', 'which', 'who', 'whom', 'how', 'when', 'where',
  'why', 'tell', 'explain', 'describe', 'show', 'give', 'please', 'more',
]);

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length === 0 || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i += 1) {
    const va = a[i];
    const vb = b[i];
    dot += va * vb;
    normA += va * va;
    normB += vb * vb;
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+/-]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[./-]+|[./-]+$/g, ''))
    .map((t) => (t.length > 3 && t.endsWith('s') && !t.endsWith('ss') ? t.slice(0, -1) : t))
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
}

export interface CorpusStats {
  idf: Map<string, number>;
  avgDocLen: number;
  docTokens: string[][];
}

export function buildCorpusStats(texts: string[]): CorpusStats {
  const docTokens = texts.map((t) => tokenize(t));
  const totalDocs = docTokens.length || 1;
  const docFreq = new Map<string, number>();
  let totalLen = 0;

  for (const tokens of docTokens) {
    totalLen += tokens.length;
    const unique = new Set(tokens);
    for (const token of unique) {
      docFreq.set(token, (docFreq.get(token) ?? 0) + 1);
    }
  }

  const idf = new Map<string, number>();
  for (const [term, df] of docFreq.entries()) {
    idf.set(term, Math.log(1 + (totalDocs - df + 0.5) / (df + 0.5)));
  }

  return {
    idf,
    avgDocLen: totalLen / totalDocs || 1,
    docTokens,
  };
}

export function bm25Score(
  queryTokens: string[],
  docTokens: string[],
  stats: CorpusStats,
): number {
  if (queryTokens.length === 0 || docTokens.length === 0) return 0;

  const k1 = 1.4;
  const b = 0.75;
  const tfMap = new Map<string, number>();
  for (const t of docTokens) {
    tfMap.set(t, (tfMap.get(t) ?? 0) + 1);
  }

  const docLen = docTokens.length;
  let score = 0;
  let maxPossible = 0;

  const uniqueQuery = Array.from(new Set(queryTokens));
  for (const q of uniqueQuery) {
    const idf = stats.idf.get(q) ?? 0;
    if (idf === 0) continue;
    maxPossible += idf * (k1 + 1);

    const tf = tfMap.get(q) ?? 0;
    if (tf > 0) {
      const num = tf * (k1 + 1);
      const denom = tf + k1 * (1 - b + b * (docLen / stats.avgDocLen));
      score += idf * (num / denom);
    }
  }

  if (maxPossible === 0) return 0;
  return Math.min(1, score / maxPossible);
}
