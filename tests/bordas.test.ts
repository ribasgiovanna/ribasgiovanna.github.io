import { expect, test } from 'vitest';
import { cobre, lerCor, mistura, saida } from '../src/lib/bordas';

test('o azul sai junto com o degradê do Sobre', () => {
  expect(saida(-1)).toBe(1); expect(saida(2)).toBe(0);
  expect(saida(.55)).toBeCloseTo(.5); expect(saida(.13)).toBeCloseTo(.93);
});
test('lê as cores nos dois formatos do site e mistura', () => {
  expect(lerCor('#223644')).toEqual([34, 54, 68]); expect(lerCor('rgb(229 215 192)')).toEqual([229, 215, 192]);
  expect(mistura([0, 0, 0], [100, 200, 50], .5)).toEqual([50, 100, 25]);
});

test('a barra troca quando o café cobre mais da metade da borda', () => {
  expect(cobre(400, 0, 200, 350, 300)).toBe(false);        // ainda não chegou
  expect(cobre(400, 0, 200, 350, 360)).toBe(false);        // encostou só no meio
  expect(cobre(400, 0, 200, 350, 370)).toBe(true);
  expect(cobre(400, 700, 200, 200, 450)).toBe(false);      // o centro subiu: a de baixo solta antes
});
