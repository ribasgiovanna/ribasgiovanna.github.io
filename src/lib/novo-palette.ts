// Paleta do site.
// Contraste calculado em tests/contrast.test.ts (valores reais anotados em src/lib/contrast.ts).
export const palette = {
  cream: '#EFE6D4',
  mist: '#A9BEC6',
  petrolLight: '#6F8E96',
  petrol: '#3F5B63',
  petrolDeep: '#2C4651',
  ink: '#223644',
  kraft: '#C9AD86',
  brown: '#8A6A4A',
  // papel e café
  white: '#FFFDF8',
  paper: '#F4EDE0',
  latte: '#DCD7C9',
  cocoa: '#4A302A',
  choco: '#3B2620',
  coffee: '#24150F',
} as const;

export type PaletteKey = keyof typeof palette;
