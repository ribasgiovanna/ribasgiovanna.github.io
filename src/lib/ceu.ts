// O céu conforme a hora de quem visita. Só cores da paleta (e misturas delas).
// Os textos são azul-escuros: por isso a noite muda de cor, não de escuridão (contraste medido em tests/ceu.test.ts).
import { palette as p } from './novo-palette';

export type Rgb = [number, number, number];
/** `a` claro, `b` meio, `c` escuro das nuvens; `veil` e `o`: o véu por cima e a força dele */
export interface Tones { a: Rgb; b: Rgb; c: Rgb; veil: Rgb; o: number }

const rgb = (h: string): Rgb => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as Rgb;
const mix = (x: Rgb, y: Rgb, k: number): Rgb => x.map((v, i) => v + (y[i] - v) * k) as Rgb;
const [cream, mist, light, petrol, kraft] = [p.cream, p.mist, p.petrolLight, p.petrol, p.kraft].map(rgb);

export const TONES = {
  manha: { a: cream, b: mix(mist, cream, .4), c: light, veil: cream, o: .54 },
  dia: { a: cream, b: mist, c: petrol, veil: cream, o: .52 },
  tarde: { a: mix(kraft, cream, .15), b: mix(mist, cream, .55), c: petrol, veil: mix(cream, kraft, .12), o: .54 },
  noite: { a: mix(mist, cream, .85), b: mix(mist, light, .25), c: light, veil: mist, o: .5 },
} satisfies Record<string, Tones>;

export const KEYS: [number, Tones][] = [
  [0, TONES.noite], [5, TONES.noite], [7.5, TONES.manha], [10, TONES.manha], [12.5, TONES.dia],
  [15.5, TONES.dia], [17.5, TONES.tarde], [18.5, TONES.tarde], [20.5, TONES.noite], [24, TONES.noite],
];

export const blend = (x: Tones, y: Tones, k: number): Tones => ({
  a: mix(x.a, y.a, k), b: mix(x.b, y.b, k), c: mix(x.c, y.c, k), veil: mix(x.veil, y.veil, k), o: x.o + (y.o - x.o) * k,
});

/** as cores do céu numa hora do dia (0 a 24, com fração) */
export function skyAt(hour: number): Tones {
  const h = ((hour % 24) + 24) % 24;
  const i = KEYS.findIndex(([k], n) => h >= k && h < KEYS[n + 1][0]);
  const [h0, x] = KEYS[i], [h1, y] = KEYS[i + 1];
  return blend(x, y, (h - h0) / (h1 - h0));
}
