// Letras como a superfície do café: sobem de leve perto do cursor e voltam assentando, sem girar nem mudar de cor.
// Um clique (ou toque) solta uma onda a partir do ponto. Só usa `y`; o yPercent é das trocas de texto.
import { gsap } from 'gsap';

export function letterWave(box: HTMLElement, chars: HTMLElement[]) {
  const n = chars.length, y = new Float32Array(n), v = new Float32Array(n), px = new Float32Array(n), py = new Float32Array(n);
  let fs = 0, mx = 0, my = 0, over = false, on = false, ripple: { x: number; y: number; t: number } | null = null;

  const measure = () => {
    const b = box.getBoundingClientRect();
    fs = parseFloat(getComputedStyle(box).fontSize);
    chars.forEach((c, i) => { const r = c.getBoundingClientRect(); px[i] = r.left - b.left + r.width / 2; py[i] = r.top - b.top + r.height / 2 - y[i]; });
  };
  const tick = (_t: number, ms: number) => {
    const dt = Math.min(ms, 32) / 1000, s = fs * .95;
    let busy = over || !!ripple;
    if (ripple) ripple.t += dt;
    for (let i = 0; i < n; i++) {
      let to = 0;
      if (over) { const dx = px[i] - mx, dy = py[i] - my; to = -.12 * fs * Math.exp(-(dx * dx + dy * dy) / (2 * s * s)); }
      if (ripple) { const d = Math.hypot(px[i] - ripple.x, py[i] - ripple.y) - ripple.t * fs * 9; to -= .15 * fs * Math.exp(-(d * d) / (fs * fs * .5)) * Math.max(0, 1 - ripple.t / 1.1); }
      v[i] += ((to - y[i]) * 210 - v[i] * 20) * dt; y[i] += v[i] * dt;
      if (Math.abs(y[i]) > .05 || Math.abs(v[i]) > .5) busy = true; else if (!busy) y[i] = v[i] = 0;
      gsap.set(chars[i], { y: y[i] });
    }
    if (ripple && ripple.t > 1.1) ripple = null;
    if (!busy) { gsap.set(chars, { y: 0 }); y.fill(0); v.fill(0); gsap.ticker.remove(tick); on = false; }
  };
  const wake = () => { if (!on) { on = true; measure(); gsap.ticker.add(tick); } };
  const at = (e: MouseEvent) => { const b = box.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };

  box.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; ({ x: mx, y: my } = at(e)); over = true; wake(); });
  box.addEventListener('pointerleave', () => { over = false; });
  box.addEventListener('click', (e) => { wake(); ripple = { ...at(e), t: 0 }; });
}
