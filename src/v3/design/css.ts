import type { CSSProperties } from 'react';

const cache = new Map<string, CSSProperties>();

function camel(prop: string): string {
  if (prop.startsWith('--')) return prop;
  const p = prop.startsWith('-') ? prop.slice(1) : prop;
  const out = p.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
  return prop.startsWith('-') ? out[0].toUpperCase() + out.slice(1) : out;
}

// The design's logic hands back CSS text for bound styles; React wants objects.
export function css(text: string | undefined | null): CSSProperties | undefined {
  if (!text) return undefined;
  const hit = cache.get(text);
  if (hit) return hit;
  const style: Record<string, string> = {};
  let depth = 0;
  let decl = '';
  const flush = () => {
    const i = decl.indexOf(':');
    if (i > 0) style[camel(decl.slice(0, i).trim())] = decl.slice(i + 1).trim();
    decl = '';
  };
  for (const ch of text) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) flush();
    else decl += ch;
  }
  flush();
  cache.set(text, style as CSSProperties);
  return style as CSSProperties;
}
