import { renderGuideMarkdown } from '@/lib/guide/render';
import { describe, expect, it } from 'vitest';

describe('renderGuideMarkdown', () => {
  it('renders headings, tables, and code instead of raw markdown', () => {
    const html = renderGuideMarkdown('# Basics\n\n| Signal | Pattern |\n| --- | --- |\n| seen before | Hash map |\n\n```js\nconst map = new Map();\n```\n\nSee [basics](./basics.md).');
    expect(html).toContain('<h1>Basics</h1>');
    expect(html).toContain('<table>');
    expect(html).toContain('<td>Hash map</td>');
    expect(html).toContain('<pre><code class="language-js">');
    expect(html).toContain('href="#basics"');
    expect(html).not.toContain('| Signal |');
  });
});
