import { parseKnowledgeMarkdown } from './documentParser';
import type { KnowledgeDocument } from './types';

export function loadBundledKnowledgeDocuments(): KnowledgeDocument[] {
  const rawModules = import.meta.glob('../../../knowledge/**/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  }) as Record<string, string>;

  return Object.entries(rawModules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, raw]) => parseKnowledgeMarkdown(path, raw));
}
