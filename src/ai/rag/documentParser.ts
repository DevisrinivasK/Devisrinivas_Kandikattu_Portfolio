import type { DocumentCategory, KnowledgeDocument, KnowledgeMetadata } from './types';

function normalizeNewlines(raw: string): string {
  return raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
}

export function parseKnowledgeMarkdown(filePath: string, rawContent: string): KnowledgeDocument {
  const normalized = normalizeNewlines(rawContent);
  const frontmatterMatch = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);

  const fileName = filePath.split(/[\\/]/).pop() ?? filePath;
  const id = filePath.replace(/^.*knowledge[\\/]/, '').replace(/\.md$/, '').replace(/\\/g, '/');

  const meta: Record<string, string> = {};
  let body = normalized;

  if (frontmatterMatch) {
    const [, frontmatterRaw, rest] = frontmatterMatch;
    body = rest.trim();
    for (const line of frontmatterRaw.split('\n')) {
      const colonIdx = line.indexOf(':');
      if (colonIdx > 0) {
        const key = line.slice(0, colonIdx).trim();
        const value = line.slice(colonIdx + 1).trim();
        meta[key] = value;
      }
    }
  }

  const metadata: KnowledgeMetadata = {
    documentName: fileName,
    title: meta.title || id,
    category: (meta.category as DocumentCategory) || 'profile',
    projectName: meta.project || undefined,
    status:
      meta.status === 'completed_poc' || meta.status === 'ongoing_exploration'
        ? meta.status
        : undefined,
    sourceLabel: meta.sourceLabel || meta.title || id,
    sourceHref: meta.sourceHref || '/#about',
  };

  return {
    id,
    metadata,
    content: body,
  };
}
