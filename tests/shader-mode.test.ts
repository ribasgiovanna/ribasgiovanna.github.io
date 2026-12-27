import { describe, expect, it } from 'vitest';
import { shaderMode, type ShaderEnv } from '../src/lib/shader-mode';

const desktop: ShaderEnv = { reducedMotion: false, saveData: false, hasWebGL: true, coarsePointer: false, cores: 8, memory: 8 };

describe('shaderMode', () => {
  it('desktop com WebGL anima', () => {
    expect(shaderMode(desktop)).toBe('live');
  });
  it('menos movimento fica parado', () => {
    expect(shaderMode({ ...desktop, reducedMotion: true })).toBe('static');
  });
  it('economia de dados fica parado', () => {
    expect(shaderMode({ ...desktop, saveData: true })).toBe('static');
  });
  it('sem WebGL fica parado', () => {
    expect(shaderMode({ ...desktop, hasWebGL: false })).toBe('static');
  });
  it('celular fraco fica parado', () => {
    expect(shaderMode({ ...desktop, coarsePointer: true, cores: 4 })).toBe('static');
    expect(shaderMode({ ...desktop, coarsePointer: true, memory: 4 })).toBe('static');
  });
  it('celular forte anima', () => {
    expect(shaderMode({ ...desktop, coarsePointer: true, cores: 8, memory: 8 })).toBe('live');
  });
  it('campos opcionais ausentes não forçam parado', () => {
    expect(shaderMode({ reducedMotion: false, saveData: false, hasWebGL: true, coarsePointer: false })).toBe('live');
    expect(shaderMode({ reducedMotion: false, saveData: false, hasWebGL: true, coarsePointer: true })).toBe('live');
  });
});
