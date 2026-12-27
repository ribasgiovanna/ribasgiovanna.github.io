import { describe, expect, it } from 'vitest';
import { gesto } from '../src/lib/pegar';

describe('dedo em cima de uma pílula', () => {
  it('espera enquanto o dedo quase não andou', () => { expect(gesto(3, 4)).toBe('esperar'); });
  it('para o lado, pega', () => { expect(gesto(14, 5)).toBe('pegar'); expect(gesto(-14, 5)).toBe('pegar'); });
  it('na vertical, a página rola', () => { expect(gesto(3, -20)).toBe('rolar'); expect(gesto(-6, 18)).toBe('rolar'); });
});
