// Som do site: uma preferência só (gr-sound), ligada por padrão e controlada pelo botão da barra do topo.
// Cliques, objetos do café e toca-discos passam todos por aqui.
const KEY = 'gr-sound';
const read = () => { try { return localStorage.getItem(KEY) !== '0'; } catch { return true; } };
let on = read(), ctx: AudioContext | null = null, room: GainNode | null = null;
const fns = new Set<(on: boolean) => void>();
const tell = () => fns.forEach((f) => f(on));

export const soundOn = () => on;
export const setSound = (v: boolean) => {
  on = v;
  try { if (v) localStorage.removeItem(KEY); else localStorage.setItem(KEY, '0'); } catch { /* sem armazenamento: vale só nesta página */ }
  tell();
};
/** chama já com o estado atual e de novo a cada mudança */
export const onSound = (f: (on: boolean) => void) => { fns.add(f); f(on); };
if (typeof window !== 'undefined') {
  // outra aba mudou, ou a página voltou do cache do navegador
  const again = () => { const v = read(); if (v !== on) { on = v; tell(); } };
  addEventListener('storage', (e) => { if (e.key === KEY) again(); });
  addEventListener('pageshow', (e) => { if (e.persisted) again(); });
}

/** o contexto de áudio da página, ou null com o som desligado */
export const audio = () => {
  if (!on) return null;
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
};

// clique: uma harpa suave e baixa. Uma corda, numa nota sorteada
// da pentatônica (cliques seguidos continuam em harmonia), com um eco curto e abafado de salinha.
const scale = [261.6, 293.7, 329.6, 392, 440, 523.3];
const bus = (c: AudioContext) => {
  if (room) return room;
  room = c.createGain(); room.connect(c.destination);
  const delay = c.createDelay(0.5), fb = c.createGain(), dark = c.createBiquadFilter(), wet = c.createGain();
  delay.delayTime.value = 0.11; fb.gain.value = 0.28; dark.type = 'lowpass'; dark.frequency.value = 1400; wet.gain.value = 0.35;
  room.connect(delay).connect(dark).connect(fb).connect(delay); dark.connect(wet).connect(c.destination);
  return room;
};
export const harp = () => {
  const c = audio(); if (!c) return;
  const t = c.currentTime, f = scale[Math.floor(Math.random() * scale.length)], lp = c.createBiquadFilter();
  lp.type = 'lowpass'; lp.frequency.value = 1100; lp.connect(bus(c));
  const voice = (type: OscillatorType, freq: number, peak: number, len: number, attack: number) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(lp); o.start(t); o.stop(t + len + 0.03);
  };
  voice('triangle', f, 0.04, 0.6, 0.012);
  voice('sine', f * 2, 0.013, 0.3, 0.008);
};
