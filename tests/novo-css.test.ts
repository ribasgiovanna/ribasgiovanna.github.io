import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { palette } from '../src/lib/novo-palette';

const css = readFileSync('src/styles/novo.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const paletteHex = Object.values(palette).map((h) => h.toLowerCase());

describe('novo.css', () => {
  it('só usa cores da paleta', () => {
    const hexes = css.match(/#[0-9a-fA-F]{6}\b/g) ?? [];
    expect(hexes.length).toBeGreaterThan(0);
    for (const h of hexes) expect(paletteHex).toContain(h.toLowerCase());
  });

  it('declara as 8 variáveis com os valores certos', () => {
    const vars: Record<string, string> = {
      '--cream': palette.cream,
      '--mist': palette.mist,
      '--petrol-light': palette.petrolLight,
      '--petrol': palette.petrol,
      '--petrol-deep': palette.petrolDeep,
      '--ink': palette.ink,
      '--kraft': palette.kraft,
      '--brown': palette.brown,
    };
    for (const [name, value] of Object.entries(vars)) {
      const m = css.match(new RegExp(`${name}\\s*:\\s*(#[0-9a-fA-F]{6})`));
      expect(m?.[1].toLowerCase(), name).toBe(value.toLowerCase());
    }
  });

  it('todo seletor começa com .novo', () => {
    // remove blocos @keyframes inteiros e cabeçalhos de @media/@supports
    const noKeyframes = css.replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
    const selectors = [...noKeyframes.matchAll(/([^{}]+)\{/g)]
      .map((m) => m[1].trim())
      .filter((s) => s && !s.startsWith('@'));
    expect(selectors.length).toBeGreaterThan(0);
    for (const group of selectors) {
      for (const sel of group.split(',')) expect(sel.trim(), sel).toMatch(/^\.novo\b/);
    }
  });

  it('define a altura da aba', () => {
    expect(css).toMatch(/--tab-h\s*:/);
  });

  it('navbar clássica fixa, com altura própria', () => {
    expect(css).toMatch(/--nav-h\s*:/);
    expect(css).toMatch(/\.novo-nav\s*\{[^}]*position:\s*fixed/);
  });

  it('menu do celular começa escondido', () => {
    expect(css).toMatch(/\.novo-menu\s*\{[^}]*visibility:\s*hidden/);
  });

  it('não sobrou a fileira de abas antiga', () => {
    expect(css).not.toMatch(/\.novo-tabs\b/);
  });

  it('as camadas da pasta são sticky', () => {
    expect(css).toMatch(/\.novo-layer\s*\{[^}]*position:\s*sticky/);
  });

  it('cada tom usa a variável certa', () => {
    const tones: Record<string, string> = {
      cream: '--cream',
      kraft: '--kraft',
      mist: '--mist',
      petrol: '--petrol',
      petrolDeep: '--petrol-deep',
    };
    for (const [tone, v] of Object.entries(tones)) {
      const m = css.match(new RegExp(`\\[data-tone=['"]?${tone}['"]?\\][^{]*\\{([^}]*)\\}`));
      expect(m, tone).not.toBeNull();
      expect(m![1], tone).toContain(`var(${v})`);
    }
  });

  it('nenhuma largura fixa maior que a tela nas abas', () => {
    const rules = css.replace(/@media[^{]+\{/g, '{');
    const widths = [...rules.matchAll(/(?:^|[;{\s])(?:min-)?width\s*:\s*(\d+)px/g)].map((m) => Number(m[1]));
    for (const w of widths) expect(w).toBeLessThanOrEqual(320);
  });

  it('só usa Bricolage Grotesque Variable e Inter Variable', () => {
    const families = [...css.matchAll(/font-family\s*:\s*([^;]+);/g)].map((m) => m[1]);
    expect(families.length).toBeGreaterThan(0);
    for (const f of families) {
      const first = f.split(',')[0].replace(/['"]/g, '').trim();
      expect(['Bricolage Grotesque Variable', 'Inter Variable']).toContain(first);
    }
  });
});
