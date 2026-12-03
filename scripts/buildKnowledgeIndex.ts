import fs from 'node:fs';
import path from 'node:path';
import { pipeline } from '@huggingface/transformers';
import { AI_CONFIG } from '../src/ai/config/modelConfig';
import { chunkKnowledgeDocuments } from '../src/ai/rag/chunking';
import { parseKnowledgeMarkdown } from '../src/ai/rag/documentParser';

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

async function main() {
  const knowledgeDir = path.resolve(process.cwd(), 'knowledge');
  const mdFiles = walkMarkdownFiles(knowledgeDir);
  const docs = mdFiles.map((file) =>
    parseKnowledgeMarkdown(file, fs.readFileSync(file, 'utf8')),
  );
  const chunks = chunkKnowledgeDocuments(docs);

  console.log(`Loaded ${docs.length} knowledge docs -> ${chunks.length} chunks.`);
  console.log(`Loading embedding model ${AI_CONFIG.embedding.modelId}...`);

  const extractor = await pipeline('feature-extraction', AI_CONFIG.embedding.modelId, {
    dtype: AI_CONFIG.embedding.dtype,
  });

  const vectorMap: Record<string, number[]> = {};
  for (const chunk of chunks) {
    const out = await extractor(chunk.text, { pooling: 'mean', normalize: true });
    vectorMap[chunk.id] = Array.from(out.data as Float32Array).map((v) =>
      Math.round(v * 1e6) / 1e6,
    );
  }

  const outPath = path.resolve(process.cwd(), 'src/ai/data/precomputedEmbeddings.json');
  fs.writeFileSync(outPath, JSON.stringify(vectorMap));
  console.log(`Wrote ${Object.keys(vectorMap).length} precomputed embeddings to ${outPath}`);
}

main().catch((err) => {
  console.error('Failed to precompute embeddings:', err);
  process.exit(1);
});
