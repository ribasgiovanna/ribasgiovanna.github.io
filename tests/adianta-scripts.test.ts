import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { holdScripts, staticImports } from '../src/lib/adianta-scripts.mjs';

describe('scripts adiantados', () => {
  it('acha os imports estáticos, inclusive em código minificado', () => {
    const code = 'import{g as t}from"./gsap.A1.js";import"./som.B2.js";const x=1;import{S}from"../lib/x.C3.js";export{a}from"./y.D4.js";';
    expect(staticImports(code, '/_astro/index.js')).toEqual(['/_astro/gsap.A1.js', '/_astro/som.B2.js', '/lib/x.C3.js', '/_astro/y.D4.js']);
  });
  it('deixa de fora o que só é baixado quando precisa', () => {
    expect(staticImports('const m=()=>import("./matter.E5.js");', '/_astro/index.js')).toEqual([]);
  });
  it('guarda os scripts do corpo e mantém os do cabeçalho', () => {
    const out = holdScripts('<html><head><script type="module" src="/a.js"></script></head><body><script type="module" fetchpriority="low" src="/b.js"></script><script type="module">let x</script></body></html>');
    expect(out).toContain('<script type="module" src="/a.js">');
    expect(out).toContain('<link rel="modulepreload" fetchpriority="low" href="/b.js"></head>');
    expect(out).toContain('<script type="text/plain" data-mod="/b.js"></script><script type="module">let x</script>');
  });
  it('a página inicial só religa os scripts depois de lida por inteiro', () => {
    const page = readFileSync('src/pages/index.astro', 'utf8');
    const go = page.slice(page.indexOf('data-segura>'));
    expect(go.indexOf("readyState === 'loading'")).toBeGreaterThan(0);
    expect(go.indexOf("readyState === 'loading'")).toBeLessThan(go.indexOf("querySelectorAll('script[data-mod]')"));
  });
});
