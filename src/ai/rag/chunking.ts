import { AI_CONFIG } from '../config/modelConfig';
import type { KnowledgeChunk, KnowledgeDocument } from './types';

interface MarkdownSection {
  heading: string;
  body: string;
}

function splitBySections(markdown: string, fallbackHeading: string): MarkdownSection[] {
  const lines = markdown.split('\n');
  const sections: MarkdownSection[] = [];
  let currentHeading = fallbackHeading;
  let buffer: string[] = [];

  for (const line of lines) {
    const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (hMatch) {
      const content = buffer.join('\n').trim();
      if (content) {
        sections.push({ heading: currentHeading, body: content });
      }
      currentHeading = hMatch[2].trim();
      buffer = [];
    } else {
      buffer.push(line);
    }
  }

  const trailing = buffer.join('\n').trim();
  if (trailing) {
    sections.push({ heading: currentHeading, body: trailing });
  }

  return sections;
}

function cleanTextForEmbedding(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function splitLongSection(
  text: string,
  targetChars: number,
  maxChars: number,
  overlapChars: number,
): string[] {
  if (text.length <= maxChars) {
    return [text];
  }

  // Split by paragraph / bullet blocks first to keep related technical points intact
  const blocks = text.split(/\n{2,}|(?=\n[-*]\s)|\n(?=\d+\.\s)/g).map((b) => b.trim()).filter(Boolean);
  const chunks: string[] = [];
  let current = '';

  for (const block of blocks) {
    const candidate = current ? `${current}\n${block}` : block;
    if (candidate.length <= maxChars) {
      current = candidate;
      continue;
    }

    if (current) {
      chunks.push(current);
      // Carry concise overlap from end of previous chunk
      const tail = current.slice(-overlapChars).trim();
      const boundary = tail.indexOf(' ');
      const cleanOverlap = boundary > 0 ? tail.slice(boundary + 1) : tail;
      current = cleanOverlap && block.length + cleanOverlap.length + 2 <= maxChars
        ? `${cleanOverlap}\n${block}`
        : block;
    } else {
      // Single long block: split at sentence boundaries
      const sentences = block.split(/(?<=[.!?])\s+/);
      let sentenceAcc = '';
      for (const sentence of sentences) {
        const next = sentenceAcc ? `${sentenceAcc} ${sentence}` : sentence;
        if (next.length <= targetChars) {
          sentenceAcc = next;
        } else {
          if (sentenceAcc) chunks.push(sentenceAcc);
          sentenceAcc = sentence;
        }
      }
      if (sentenceAcc) current = sentenceAcc;
    }
  }

  if (current) {
    chunks.push(current);
  }

  return chunks;
}

export function chunkKnowledgeDocuments(documents: KnowledgeDocument[]): KnowledgeChunk[] {
  const { targetChars, maxChars, overlapChars } = AI_CONFIG.chunking;
  const allChunks: KnowledgeChunk[] = [];

  for (const doc of documents) {
    const sections = splitBySections(doc.content, doc.metadata.title);
    let docChunkCounter = 0;

    for (const sec of sections) {
      const cleaned = cleanTextForEmbedding(sec.body);
      if (!cleaned) continue;

      const subChunks = splitLongSection(cleaned, targetChars, maxChars, overlapChars);
      for (const sub of subChunks) {
        const prefix = doc.metadata.projectName
          ? `[${doc.metadata.projectName} — ${sec.heading}]`
          : `[${doc.metadata.title} — ${sec.heading}]`;

        allChunks.push({
          id: `${doc.id}#${docChunkCounter}`,
          text: `${prefix}\n${sub}`,
          metadata: {
            ...doc.metadata,
            section: sec.heading,
            chunkIndex: docChunkCounter,
          },
        });
        docChunkCounter += 1;
      }
    }
  }

  return allChunks;
}
