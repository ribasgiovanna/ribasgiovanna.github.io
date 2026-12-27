import type { PaletteKey } from './novo-palette';

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Razão de contraste WCAG 2.x entre duas cores `#rrggbb`. */
export function contrastRatio(fg: string, bg: string): number {
  const a = luminance(fg);
  const b = luminance(bg);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Pares de texto realmente usados no design.
 * Valores medidos:
 * ink/cream 10.09 · cream/petrol 5.87 · cream/petrolDeep 8.06 · ink/mist 6.47
 * ink/kraft 5.84 · petrol/cream 5.87 · ink/petrolLight 3.56 (só texto grande)
 */
export const textPairs: { fg: PaletteKey; bg: PaletteKey; min: 4.5 | 3; use: string }[] = [
  { fg: 'ink', bg: 'cream', min: 4.5, use: 'texto corrido no papel' },
  { fg: 'cream', bg: 'petrol', min: 4.5, use: 'texto na aba Sobre' },
  { fg: 'cream', bg: 'petrolDeep', min: 4.5, use: 'texto na aba Contato' },
  { fg: 'ink', bg: 'mist', min: 4.5, use: 'texto na aba Intervalo' },
  { fg: 'ink', bg: 'kraft', min: 4.5, use: 'texto na aba Projetos' },
  { fg: 'petrol', bg: 'cream', min: 4.5, use: 'cargo e links no papel' },
  { fg: 'ink', bg: 'petrolLight', min: 3, use: 'texto grande sobre petróleo claro' },
];
