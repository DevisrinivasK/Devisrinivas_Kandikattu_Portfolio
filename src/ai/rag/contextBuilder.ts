import { AI_CONFIG } from '../config/modelConfig';
import type { Citation, RetrievedChunk } from './types';

export function buildContextFromResults(results: RetrievedChunk[]): {
  contextText: string;
  citations: Citation[];
} {
  if (results.length === 0) {
    return { contextText: '', citations: [] };
  }

  const seenChunks = new Set<string>();
  const citationsMap = new Map<string, Citation>();
  const contextParts: string[] = [];
  let charBudget = 0;

  for (const item of results) {
    const { chunk, combinedScore } = item;
    if (seenChunks.has(chunk.id)) continue;
    seenChunks.add(chunk.id);

    const statusTag =
      chunk.metadata.status === 'ongoing_exploration'
        ? ' | Status: Ongoing Exploration / Work in Progress'
        : chunk.metadata.status === 'completed_poc'
          ? ' | Status: Completed Proof of Concept'
          : '';

    const header = `Source: ${chunk.metadata.sourceLabel} > ${chunk.metadata.section}${statusTag} (Relevance: ${combinedScore.toFixed(2)})`;
    const block = `${header}\n${chunk.text}`;

    if (charBudget + block.length > AI_CONFIG.retrieval.maxContextChars && contextParts.length > 0) {
      break;
    }

    contextParts.push(block);
    charBudget += block.length + 2;

    const citationKey = `${chunk.metadata.sourceLabel}:${chunk.metadata.sourceHref}`;
    if (!citationsMap.has(citationKey)) {
      citationsMap.set(citationKey, {
        label: chunk.metadata.sourceLabel,
        href: chunk.metadata.sourceHref,
        section: chunk.metadata.section,
        projectName: chunk.metadata.projectName,
      });
    }
  }

  return {
    contextText: contextParts.join('\n\n---\n\n'),
    citations: Array.from(citationsMap.values()),
  };
}
