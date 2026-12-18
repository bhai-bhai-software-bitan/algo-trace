import { Marked } from 'marked';

const marked = new Marked({ gfm: true });

export function renderGuideMarkdown(source: string): string {
  const linked = source.replace(/\]\(\.\/([A-Za-z0-9-]+)\.md\)/g, '](#$1)');
  const html = marked.parse(linked);
  if (typeof html !== 'string') throw new Error('Guide markdown must render synchronously.');
  return html.replace(/<table>/g, '<div class="guide-table"><table>').replace(/<\/table>/g, '</table></div>');
}
