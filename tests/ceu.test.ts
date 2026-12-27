import { describe, expect, it } from 'vitest';
import { skyAt, TONES, type Rgb } from '../src/lib/ceu';
import { palette } from '../src/lib/novo-palette';

const lum = (c: Rgb) => c.map((v) => (v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as Rgb;
const ratio = (x: Rgb, y: Rgb) => { const [a, b] = [lum(x), lum(y)].sort((m, n) => n - m); return (a + .05) / (b + .05); };
const grey = hex(palette.petrolDeep);

describe('céu conforme a hora', () => {
  it('o texto passa em 4,5 no ponto mais escuro das nuvens, a cada 15 minutos', () => {
    for (let h = 0; h < 24; h += .25) {
      const t = skyAt(h);
      for (const c of [t.a, t.b, t.c]) {
        const seen = c.map((v, i) => v * (1 - t.o) + t.veil[i] * t.o) as Rgb;
        expect(ratio(seen, hex(palette.ink)), `${h}h`).toBeGreaterThanOrEqual(4.5);
        expect(ratio(seen, grey), `${h}h, título grande`).toBeGreaterThanOrEqual(3);
      }
    }
  });
  it('ao meio-dia é o céu de sempre', () => {
    expect(skyAt(13)).toEqual(TONES.dia);
  });
  it('emenda à meia-noite', () => {
    expect(skyAt(23.99)).toEqual(skyAt(0));
  });
});
