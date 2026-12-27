import { describe, expect, it } from 'vitest';
import { contrastRatio, textPairs } from '../src/lib/contrast';
import { palette } from '../src/lib/novo-palette';

describe('contrastRatio', () => {
  it('preto sobre branco é 21', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
  });
  it('uma cor sobre ela mesma é 1', () => {
    expect(contrastRatio('#3F5B63', '#3f5b63')).toBeCloseTo(1, 5);
  });
  it('#777777 sobre branco ≈ 4.48', () => {
    expect(contrastRatio('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
  });
  it('é simétrico', () => {
    expect(contrastRatio('#EFE6D4', '#223644')).toBe(contrastRatio('#223644', '#EFE6D4'));
  });
});

describe('textPairs', () => {
  it('existe pelo menos um par', () => {
    expect(textPairs.length).toBeGreaterThanOrEqual(7);
  });
  for (const p of textPairs) {
    it(`${p.fg} sobre ${p.bg} atinge ${p.min}:1 (${p.use})`, () => {
      expect(contrastRatio(palette[p.fg], palette[p.bg])).toBeGreaterThanOrEqual(p.min);
    });
  }
});
