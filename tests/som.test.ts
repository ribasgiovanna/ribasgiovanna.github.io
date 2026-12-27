import { beforeEach, describe, expect, it, vi } from 'vitest';

const box = new Map<string, string>();
beforeEach(() => {
  box.clear(); vi.resetModules();
  vi.stubGlobal('localStorage', { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v), removeItem: (k: string) => void box.delete(k) });
});

describe('som do site', () => {
  it('começa ligado e respeita quem já desligou', async () => {
    expect((await import('../src/lib/som')).soundOn()).toBe(true);
    box.set('gr-sound', '0'); vi.resetModules();
    expect((await import('../src/lib/som')).soundOn()).toBe(false);
  });
  it('guarda a escolha e avisa quem está tocando', async () => {
    const { setSound, onSound, soundOn } = await import('../src/lib/som');
    const seen: boolean[] = []; onSound((on) => seen.push(on));
    setSound(false); expect(box.get('gr-sound')).toBe('0'); expect(soundOn()).toBe(false);
    setSound(true); expect(box.has('gr-sound')).toBe(false);
    expect(seen).toEqual([true, false, true]);
  });
  it('desligado, não abre áudio nenhum', async () => {
    const { setSound, audio, harp } = await import('../src/lib/som');
    const ctx = vi.fn(); vi.stubGlobal('AudioContext', ctx);
    setSound(false); expect(audio()).toBeNull(); harp(); expect(ctx).not.toHaveBeenCalled();
  });
});
