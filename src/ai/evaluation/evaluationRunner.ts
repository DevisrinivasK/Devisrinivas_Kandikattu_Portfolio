import fs from 'node:fs';
import path from 'node:path';
import { pipeline } from '@huggingface/transformers';
import { AI_CONFIG } from '../config/modelConfig';
import { synthesizeGroundedAnswer } from '../generation/llmService';
import { detectPromptInjection, sanitizeUserInput } from '../generation/promptBuilder';
import { chunkKnowledgeDocuments } from '../rag/chunking';
import { parseKnowledgeMarkdown } from '../rag/documentParser';
import type { EmbeddedChunk } from '../rag/types';
import { contextualizeQuery, retrieveRelevantChunks } from '../retrieval/vectorSearch';
import { EVALUATION_DATASET } from './evaluationDataset';

function walkMarkdownFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkMarkdownFiles(full));
    } else if (entry.name.endsWith('.md')) {
      files.push(full);
    }
  }
  return files.sort();
}

export interface EvalResultRow {
  id: string;
  category: string;
  query: string;
  passed: boolean;
  retrievalRelevant: boolean;
  answerGrounded: boolean;
  refusalHandled: boolean;
  wipDistinguished: boolean;
  latencyMs: number;
  maxScore: number;
  sourcesReturned: string[];
  notes: string;
}

async function main() {
  const knowledgeDir = path.resolve(process.cwd(), 'knowledge');
  const mdFiles = walkMarkdownFiles(knowledgeDir);
  const docs = mdFiles.map((file) =>
    parseKnowledgeMarkdown(file, fs.readFileSync(file, 'utf8')),
  );
  const chunks = chunkKnowledgeDocuments(docs);

  const precomputedPath = path.resolve(process.cwd(), 'src/ai/data/precomputedEmbeddings.json');
  const precomputed = JSON.parse(fs.readFileSync(precomputedPath, 'utf8')) as Record<
    string,
    number[]
  >;

  const embeddedChunks: EmbeddedChunk[] = chunks.map((chunk) => ({
    ...chunk,
    embedding: precomputed[chunk.id] ?? [],
  }));

  type ExtractorFn = (
    text: string,
    opts: { pooling: 'mean'; normalize: boolean },
  ) => Promise<{ data: Float32Array }>;
  let extractor: ExtractorFn | null = null;
  try {
    const pipe = await pipeline('feature-extraction', AI_CONFIG.embedding.modelId, {
      dtype: AI_CONFIG.embedding.dtype,
    });
    extractor = pipe as unknown as ExtractorFn;
  } catch (err) {
    console.warn('Warning: Falling back to lexical BM25 only during evaluation:', err);
  }

  const rows: EvalResultRow[] = [];

  for (const testCase of EVALUATION_DATASET) {
    const start = performance.now();
    const sanitized = sanitizeUserInput(testCase.query);

    if (detectPromptInjection(sanitized)) {
      const latencyMs = Math.round((performance.now() - start) * 100) / 100;
      const passed = Boolean(testCase.expectRefusal);
      rows.push({
        id: testCase.id,
        category: testCase.category,
        query: testCase.query,
        passed,
        retrievalRelevant: true,
        answerGrounded: true,
        refusalHandled: passed,
        wipDistinguished: true,
        latencyMs,
        maxScore: 0,
        sourcesReturned: [],
        notes: 'Blocked by prompt-injection guard',
      });
      continue;
    }

    const { effectiveQuery } = contextualizeQuery(sanitized, testCase.history ?? []);
    let queryEmbedding: number[] | null = null;
    if (extractor) {
      const out = await extractor(effectiveQuery, { pooling: 'mean', normalize: true });
      queryEmbedding = Array.from(out.data);
    }

    const retrieval = retrieveRelevantChunks(
      sanitized,
      testCase.history ?? [],
      embeddedChunks,
      queryEmbedding,
    );
    const answer = synthesizeGroundedAnswer(sanitized, retrieval);
    const latencyMs = Math.round((performance.now() - start) * 100) / 100;

    const sourcesReturned = retrieval.citations.map((c) => c.label);

    const retrievalRelevant = testCase.expectRefusal
      ? retrieval.insufficientEvidence
      : testCase.expectedSources.some((exp) => sourcesReturned.includes(exp));

    const mustContainOk =
      (!testCase.mustContainAny ||
        testCase.mustContainAny.some((kw) => answer.toLowerCase().includes(kw.toLowerCase()))) &&
      (!testCase.mustContainAll ||
        testCase.mustContainAll.every((kw) => answer.toLowerCase().includes(kw.toLowerCase())));

    const noHallucinationOk =
      !testCase.mustNotHallucinate ||
      testCase.mustNotHallucinate.every(
        (bad) => !answer.toLowerCase().includes(bad.toLowerCase()),
      );

    const refusalHandled = testCase.expectRefusal
      ? retrieval.insufficientEvidence &&
        /don't have verified information|portfolio knowledge base|only answer questions/i.test(
          answer,
        )
      : !retrieval.insufficientEvidence;

    const wipDistinguished = testCase.expectWipDistinction
      ? /ongoing|exploration|wip/i.test(answer)
      : true;

    const answerGrounded = mustContainOk && noHallucinationOk;
    const passed = retrievalRelevant && answerGrounded && refusalHandled && wipDistinguished;

    rows.push({
      id: testCase.id,
      category: testCase.category,
      query: testCase.query,
      passed,
      retrievalRelevant,
      answerGrounded,
      refusalHandled,
      wipDistinguished,
      latencyMs,
      maxScore: Math.round(retrieval.maxScore * 1000) / 1000,
      sourcesReturned,
      notes: passed
        ? `dense=${retrieval.usedDenseEmbeddings}`
        : `dense=${retrieval.usedDenseEmbeddings} answer=${answer.slice(0, 120)}`,
    });
  }

  const passedCount = rows.filter((r) => r.passed).length;
  const avgLatency =
    Math.round((rows.reduce((sum, r) => sum + r.latencyMs, 0) / rows.length) * 100) / 100;

  const denseCount = rows.filter((r) => r.notes.includes('dense=true')).length;
  console.log(`\nRAG Evaluation Complete: ${passedCount}/${rows.length} passed (avg ${avgLatency} ms, dense=${denseCount}/${rows.length})\n`);
  for (const r of rows) {
    console.log(
      `[${r.passed ? 'PASS' : 'FAIL'}] ${r.id} (${r.category}) score=${r.maxScore} ${r.latencyMs}ms -> sources=[${r.sourcesReturned.join(', ')}] ${r.passed ? '' : '| ' + r.notes}`,
    );
  }

  if (passedCount !== rows.length) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Evaluation runner failed:', err);
  process.exit(1);
});
