// Small helpers the pages share.
import React from 'react';

// Every page's logic class extends DCLogic — it is just a React class component.
export class DCLogic extends React.Component {}

// css("color:red;font-size:12px") -> { color: 'red', fontSize: '12px' }
// Lets the markup keep plain CSS strings in style attributes.
const cache = new Map();
export function css(str) {
  if (str == null || str === '') return undefined;
  if (typeof str === 'object') return str;
  if (cache.has(str)) return cache.get(str);
  const out = {};
  let depth = 0, start = 0, quote = null;
  const decls = [];
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ';' && depth === 0) { decls.push(str.slice(start, i)); start = i + 1; }
  }
  decls.push(str.slice(start));
  for (const d of decls) {
    const k = d.indexOf(':');
    if (k < 0) continue;
    const prop = d.slice(0, k).trim();
    const val = d.slice(k + 1).trim();
    if (!prop) continue;
    const key = prop.startsWith('--') ? prop
      : prop.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
    out[key] = val;
  }
  if (cache.size > 2000) cache.clear();
  cache.set(str, out);
  return out;
}

// Links to other sites open in a new tab.
export function ext(href) {
  return typeof href === 'string' && /^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
