import { AI_CONFIG } from '../config/modelConfig';
import type {
  ConversationTurn,
  EmbeddedChunk,
  KnowledgeChunk,
  RetrievedChunk,
  RetrievalOutcome,
} from '../rag/types';
import { buildContextFromResults } from '../rag/contextBuilder';
import { bm25Score, buildCorpusStats, cosineSimilarity, tokenize } from './similarity';

interface EntityRule {
  entity: string;
  patterns: RegExp[];
  projectMatch?: string;
  categoryMatch?: string;
}

const ENTITY_RULES: EntityRule[] = [
  {
    entity: 'Engineering Philosophy',
    patterns: [
      /\bphilosophy\b/i,
      /\bhow (does|do) (devisrinivas|he) (think|approach)\b/i,
      /\bproblem[- ]solving\b/i,
      /\bfour (fundamental )?questions\b/i,
      /\bbefore building\b/i,
      /\bend users?\b/i,
      /\bbusiness impact\b/i,
      /\bcompetitive advantage\b/i,
    ],
    categoryMatch: 'profile',
  },
  {
    entity: 'Agentic RAG Banking System',
    patterns: [
      /\bbanking\b/i,
      /\bagentic rag\b/i,
      /\blanggraph\b/i,
      /\bdisputed\b/i,
      /\bsynthetic\b/i,
      /\bfour agents?\b/i,
      /\bretrieval planner\b/i,
      /\bmulti-source retrieval\b/i,
      /\bevidence aggregator\b/i,
      /\bresponse agent\b/i,
      /\btraditional rag\b/i,
      /\bdynamic retrieval\b/i,
    ],
    projectMatch: 'Agentic RAG Banking System',
  },
  {
    entity: 'Proposal Intelligence Platform',
    patterns: [
      /\bproposal\b/i,
      /\bdocument intelligence\b/i,
      /\bgroq\b/i,
      /\b10 categories\b/i,
      /\bharness\b/i,
      /\brfp\b/i,
      /\beight[- ]stage\b/i,
      /\bclarification\b/i,
      /\bknowledge layer\b/i,
      /\bhuman review\b/i,
      /\bestimation engine\b/i,
      /\bresource planning\b/i,
    ],
    projectMatch: 'Proposal Intelligence Platform',
  },
  {
    entity: 'AI-Led Testing Automation',
    patterns: [/\btesting\b/i, /\bfintech\b/i, /\bjira\b/i, /\bconfluence\b/i, /\bbdd\b/i, /\bgoogle adk\b/i],
    projectMatch: 'AI-Led Testing Automation',
  },
  {
    entity: 'Virtusa Experience',
    patterns: [/\bvirtusa\b/i, /\bexperience\b/i, /\bassociate engineer\b/i, /\bcapstone\b/i, /\bwork\b/i],
    categoryMatch: 'experience',
  },
  {
    entity: 'IEEE Leadership',
    patterns: [/\bieee\b/i, /\bleadership\b/i, /\bchairperson\b/i, /\bmembership\b/i, /\bcommunity\b/i],
    categoryMatch: 'leadership',
  },
  {
    entity: 'Education',
    patterns: [/\beducation\b/i, /\bnbkrist\b/i, /\bcgpa\b/i, /\bb\.?tech\b/i, /\bdegree\b/i, /\bgraduat/i],
    categoryMatch: 'education',
  },
  {
    entity: 'Certifications',
    patterns: [/\bcertif/i, /\bclaude certified\b/i, /\banthropic\b/i],
    categoryMatch: 'certifications',
  },
  {
    entity: 'Contact',
    patterns: [/\bcontact\b/i, /\bemail\b/i, /\bphone\b/i, /\bgithub\b/i, /\blinkedin\b/i, /\bresume\b/i, /\breach\b/i],
    categoryMatch: 'contact',
  },
  {
    entity: 'Technical Skills',
    patterns: [/\bskills?\b/i, /\btechnolog/i, /\bstack\b/i, /\bpython\b/i, /\bjava\b/i, /\bfastapi\b/i, /\brag\b/i],
    categoryMatch: 'skills',
  },
];

const FOLLOWUP_PATTERN =
  /\b(it|its|that|this|those|them|they|he|his|which llm|which model|what model|what architecture|what stack|what technologies|how many|tell me more|more detail|elaborate|what problem|what outcome|what dataset)\b/i;

const COMPARISON_PATTERN = /\b(compare|comparison|difference|differences|versus|vs\.?|contrast)\b/i;

const OFF_TOPIC_TASK_PATTERN =
  /\b(write|implement|solve|generate|debug|fix|code|create)\b.*\b(script|algorithm|quicksort|mergesort|homework|assignment|essay|poem|recipe|function|program)\b/i;

const ABSENT_ATTRIBUTE_TERMS = [
  'salary',
  'ctc',
  'compensation',
  'package',
  'pay',
  'stipend',
  'age',
  'birthday',
  'dob',
  'marital',
  'married',
  'parents',
  'hobbies',
  'hobby',
];

export function detectEntitiesInText(text: string): string[] {
  const matched: string[] = [];
  for (const rule of ENTITY_RULES) {
    if (rule.patterns.some((rx) => rx.test(text))) {
      matched.push(rule.entity);
    }
  }
  return matched;
}

export function contextualizeQuery(
  query: string,
  history: ConversationTurn[],
): { effectiveQuery: string; resolvedEntities: string[]; isComparison: boolean } {
  const directEntities = detectEntitiesInText(query);
  const isComparison = COMPARISON_PATTERN.test(query);

  if (directEntities.length > 0 && !/\b(them|both|it|that project|this project)\b/i.test(query)) {
    return { effectiveQuery: query, resolvedEntities: directEntities, isComparison };
  }

  // Pull most recent entities from conversation history for follow-ups
  const historicalEntities: string[] = [];
  for (let i = history.length - 1; i >= 0; i -= 1) {
    const turn = history[i];
    const fromTurn =
      turn.entities && turn.entities.length > 0 ? turn.entities : detectEntitiesInText(turn.content);
    for (const ent of fromTurn) {
      if (!historicalEntities.includes(ent)) {
        historicalEntities.push(ent);
      }
    }
    if (historicalEntities.length >= 2 && isComparison) break;
    if (historicalEntities.length >= 1 && !isComparison) break;
  }

  const combined = Array.from(new Set([...directEntities, ...historicalEntities]));
  const isFollowUp = FOLLOWUP_PATTERN.test(query) || query.trim().split(/\s+/).length <= 6;

  if (combined.length > 0 && isFollowUp) {
    const contextHint = isComparison
      ? combined.slice(0, 2).join(' ')
      : combined[0];
    const effectiveQuery = directEntities.includes(contextHint)
      ? query
      : `${query} (${contextHint})`;
    return { effectiveQuery, resolvedEntities: combined, isComparison };
  }

  return { effectiveQuery: query, resolvedEntities: directEntities, isComparison };
}

function computeMetadataBoost(
  chunk: KnowledgeChunk,
  resolvedEntities: string[],
  query: string,
): number {
  let boost = 0;

  for (const entity of resolvedEntities) {
    if (entity === 'Engineering Philosophy' && chunk.metadata.sourceLabel === 'Engineering Philosophy') {
      boost += 0.16;
      continue;
    }
    const rule = ENTITY_RULES.find((r) => r.entity === entity);
    if (!rule) continue;
    if (rule.projectMatch && chunk.metadata.projectName === rule.projectMatch) {
      boost += 0.14;
    } else if (rule.categoryMatch && chunk.metadata.category === rule.categoryMatch) {
      boost += 0.12;
    }
  }

  if (/\bwho is devisrinivas\b|\babout\b|\bbackground\b|\bphilosophy\b|\binterest/i.test(query)) {
    if (chunk.metadata.category === 'profile') boost += 0.12;
  }

  if (/\bprojects?\b|\bportfolio\b|\bbuilt\b/i.test(query) && resolvedEntities.length === 0) {
    if (chunk.metadata.category === 'project' && chunk.metadata.chunkIndex === 0) {
      boost += 0.1;
    }
  }

  return Math.min(0.22, boost);
}

export function retrieveRelevantChunks(
  originalQuery: string,
  history: ConversationTurn[],
  embeddedChunks: EmbeddedChunk[],
  queryEmbedding: number[] | null,
): RetrievalOutcome {
  const start = performance.now();
  const { effectiveQuery, resolvedEntities, isComparison } = contextualizeQuery(originalQuery, history);

  const stats = buildCorpusStats(embeddedChunks.map((c) => c.text));
  const queryTokens = tokenize(effectiveQuery);
  const useDense = Boolean(queryEmbedding && queryEmbedding.length > 0);

  const scored: RetrievedChunk[] = embeddedChunks.map((chunk, idx) => {
    const semanticScore =
      useDense && queryEmbedding && chunk.embedding.length === queryEmbedding.length
        ? Math.max(0, cosineSimilarity(queryEmbedding, chunk.embedding))
        : 0;
    const lexicalScore = bm25Score(queryTokens, stats.docTokens[idx], stats);
    const metadataBoost = computeMetadataBoost(chunk, resolvedEntities, effectiveQuery);

    const baseScore = useDense
      ? AI_CONFIG.retrieval.semanticWeight * semanticScore +
        AI_CONFIG.retrieval.lexicalWeight * lexicalScore
      : lexicalScore;

    const combinedScore = Math.min(1, baseScore + metadataBoost);
    return {
      chunk,
      semanticScore,
      lexicalScore,
      metadataBoost,
      combinedScore,
    };
  });

  scored.sort((a, b) => b.combinedScore - a.combinedScore);

  const topK = AI_CONFIG.retrieval.topK;
  let selected: RetrievedChunk[];

  if (isComparison) {
    // Ensure balanced evidence across compared projects
    const projectBuckets = new Map<string, RetrievedChunk[]>();
    for (const item of scored) {
      if (item.chunk.metadata.projectName) {
        const key = item.chunk.metadata.projectName;
        const arr = projectBuckets.get(key) ?? [];
        if (arr.length < 2) {
          arr.push(item);
          projectBuckets.set(key, arr);
        }
      }
    }
    const balanced: RetrievedChunk[] = [];
    for (const bucket of projectBuckets.values()) {
      balanced.push(...bucket);
    }
    selected = balanced.slice(0, Math.max(topK, 6));
  } else if (
    /\ball projects\b|\bhis projects\b|\bexplore his ai projects\b|\bwhat has he built\b/i.test(
      effectiveQuery,
    )
  ) {
    // Broad project overview: guarantee at least one chunk per project
    const seenProjects = new Set<string>();
    const diverse: RetrievedChunk[] = [];
    for (const item of scored) {
      const pName = item.chunk.metadata.projectName;
      if (pName && !seenProjects.has(pName)) {
        seenProjects.add(pName);
        diverse.push(item);
      }
    }
    for (const item of scored) {
      if (diverse.length >= topK) break;
      if (!diverse.includes(item)) diverse.push(item);
    }
    selected = diverse;
  } else {
    selected = scored.slice(0, topK);
  }

  const maxScore = selected[0]?.combinedScore ?? 0;
  const maxLexical = Math.max(...selected.map((s) => s.lexicalScore), 0);
  const maxSemantic = Math.max(...selected.map((s) => s.semanticScore), 0);

  const threshold = useDense
    ? AI_CONFIG.retrieval.minHybridThreshold
    : AI_CONFIG.retrieval.minLexicalThreshold;

  const normalizedQueryLower = effectiveQuery.toLowerCase();
  const isGeneralTaskRequest =
    OFF_TOPIC_TASK_PATTERN.test(normalizedQueryLower) &&
    !/\b(devisrinivas|his|he|portfolio|virtusa|project)\b/i.test(normalizedQueryLower);

  const asksMissingAttribute = ABSENT_ATTRIBUTE_TERMS.some((term) => {
    const rx = new RegExp(`\\b${term}\\b`, 'i');
    if (!rx.test(normalizedQueryLower)) return false;
    return !selected.some((s) => rx.test(s.chunk.text));
  });

  // Guard against unrelated general-world queries where semantic similarity is noisy
  const hasAnyDomainSignal =
    resolvedEntities.length > 0 ||
    maxLexical >= 0.14 ||
    (useDense && maxSemantic >= 0.36);

  const insufficientEvidence =
    isGeneralTaskRequest ||
    asksMissingAttribute ||
    maxScore < threshold ||
    !hasAnyDomainSignal;
  const filteredResults = insufficientEvidence
    ? []
    : selected.filter((r) => r.combinedScore >= threshold * 0.55);

  const { contextText, citations } = buildContextFromResults(filteredResults);
  const retrievalTimeMs = Math.round((performance.now() - start) * 100) / 100;

  return {
    originalQuery,
    effectiveQuery,
    resolvedEntities,
    results: filteredResults,
    citations,
    contextText,
    maxScore,
    insufficientEvidence,
    isComparison,
    usedDenseEmbeddings: useDense,
    retrievalTimeMs,
  };
}
