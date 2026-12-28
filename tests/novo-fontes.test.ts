import { readdirSync, readFileSync, statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// As fontes de src/fonts trazem só estes caracteres. Um texto com outro sairia na fonte do sistema.
const has = (c: number) => (c >= 0x20 && c <= 0x7e) || (c >= 0xa0 && c <= 0xff) || (c >= 0x2010 && c <= 0x2015) || (c >= 0x2018 && c <= 0x201e)
  || [0x2022, 0x2026, 0x2039, 0x203a, 0x20ac, 0x2122, 0x2190, 0x2191, 0x2192, 0x2193, 0x2212].includes(c);
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(`${d}/${f}`).isDirectory() ? walk(`${d}/${f}`) : `${d}/${f}`));

describe('fontes enxutas', () => {
  it('têm todos os caracteres dos textos do site', () => {
    const texts = walk('src').filter((f) => /\.(astro|ts)$/.test(f)).flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/\btx\(([\s\S]*?)\)/g)].map((m) => m[1]))
      .concat(['src/lib/project-stories.ts', 'src/lib/project-stories.en.ts'].map((f) => readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '')));
    expect(texts.length).toBeGreaterThan(50);
    const missing = new Set([...texts.join('')].filter((ch) => !/[\r\n\t]/.test(ch) && !has(ch.codePointAt(0)!)));
    expect([...missing]).toEqual([]);
  });

  it('continuam leves', () => {
    for (const f of ['bricolage-grotesque', 'inter']) expect(statSync(`src/fonts/${f}.woff2`).size).toBeLessThan(72_000);
  });
});
