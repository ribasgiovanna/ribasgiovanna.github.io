import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Sombras, cantos e curvas saem das variáveis de novo.css. Os objetos (toca-discos, vinil, capas) têm luz própria.
const dir = 'src/components/novo/';
const used = ['ProjetosPalco', 'MarcasXicara', 'FerramentasTampa', 'SobreHistoria', 'CafeObjetos', 'MenuCelular', 'Preferencias', 'ArteGaleria', 'ArteBehance', 'FotoRolo', 'VoluntariadoRastro', 'CobotCycle', 'PainelAcesso'];
const files = [...readdirSync(dir).filter((f) => used.includes(f.replace('.astro', ''))).map((f) => dir + f),
  'src/pages/index.astro', 'src/pages/projetos/[slug].astro', 'src/pages/404.astro'];
const objects = /vinyl|w-tt|hc__sleeve|hc__disc/;

/** Regras de estilo de um arquivo, sem as dos objetos. */
const rules = (file: string) => {
  const css = (readFileSync(file, 'utf8').split(/<style[^>]*>/)[1] ?? '').split('</style>')[0].replace(/\/\*[\s\S]*?\*\//g, '');
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => !objects.test(m[1])).map((m) => `${m[1].trim()} { ${m[2].trim()} }`);
};

describe('estilos em comum', () => {
  it('encontra todos os arquivos', () => expect(files.length).toBe(used.length + 3));

  it.each(files)('%s usa só as curvas e os tempos de novo.css', (f) => {
    expect(rules(f).filter((r) => /(transition|animation)[^;]*cubic-bezier|transition:[^;]*\d+m?s ease/.test(r))).toEqual([]);
  });

  it.each(files)('%s usa só os cantos de novo.css', (f) => {
    // até 7 px são barrinhas e pontas de balão
    expect(rules(f).filter((r) => /border-radius:[^;]*?\b([89]|[1-8]\d)px/.test(r.replace(/clamp\([^)]*\)/g, '').replace(/- 4px/g, '')))).toEqual([]);
  });

  it.each(files)('%s não tem sombra larga avulsa', (f) => {
    expect(rules(f).filter((r) => /box-shadow:[^;]*\b\d{2}px \d{2}px -\d+px/.test(r))).toEqual([]);
  });
});
