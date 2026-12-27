// Pegar e arremessar com o mouse ou com o dedo, do mesmo jeito. No toque, a rolagem da página continua livre:
// deslizar para o lado (ou segurar um instante) pega o objeto; deslizar na vertical logo de cara rola a página.
export const SLOP = 8, HOLD = 180;
export type Gesto = 'pegar' | 'rolar' | 'esperar';

/** O que o dedo quer fazer, pelo quanto andou desde que encostou. */
export const gesto = (dx: number, dy: number): Gesto =>
  Math.hypot(dx, dy) < SLOP ? 'esperar' : Math.abs(dx) >= Math.abs(dy) ? 'pegar' : 'rolar';

export interface Ponto { clientX: number; clientY: number }
interface Opcoes { pode: () => boolean; pega: (p: Ponto) => void; move: (p: Ponto) => void; solta: () => void;
  /** distância que o mouse anda antes de pegar (0 = na hora) */ folga?: number; signal?: AbortSignal;
  /** página que não rola: o dedo pega em qualquer direção */ livre?: boolean }

export function pegar(el: HTMLElement, { pode, pega, move, solta, folga = 0, signal, livre = false }: Opcoes) {
  el.style.touchAction = livre ? 'none' : 'pan-y'; el.style.setProperty('-webkit-touch-callout', 'none'); el.style.userSelect = 'none'; el.style.setProperty('-webkit-user-select', 'none');

  // mouse e caneta
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.button || !pode()) return;
    let on = false; const from = { clientX: e.clientX, clientY: e.clientY };
    if (!folga) { e.preventDefault(); on = true; pega(from); }
    const mv = (v: PointerEvent) => {
      if (!on) { if (Math.hypot(v.clientX - from.clientX, v.clientY - from.clientY) < folga) return; on = true; pega(from); }
      move(v);
    };
    // na janela, e não com captura: capturado, o clique deixaria de chegar ao link de dentro
    const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (on) solta(); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  }, { signal });

  // dedo
  let id = -1, on = false, hold = 0, from: Ponto = { clientX: 0, clientY: 0 };
  const mine = (l: TouchList) => [...l].find((t) => t.identifier === id);
  const take = () => { clearTimeout(hold); if (id < 0 || on || !pode()) return; on = true; pega(from); };
  const drop = () => { clearTimeout(hold); id = -1; if (on) { on = false; solta(); } };
  el.addEventListener('touchstart', (e) => {
    if (id >= 0 || e.touches.length > 1 || !pode()) return;
    const t = e.changedTouches[0]; id = t.identifier; from = { clientX: t.clientX, clientY: t.clientY }; hold = window.setTimeout(take, HOLD);
  }, { passive: true, signal });
  el.addEventListener('touchmove', (e) => {
    const t = mine(e.changedTouches); if (!t) return;
    if (!on) {
      const g = gesto(t.clientX - from.clientX, t.clientY - from.clientY);
      if (g === 'rolar' && !livre) return drop();
      if (g !== 'esperar') take();
    }
    if (on) { if (e.cancelable) e.preventDefault(); move(t); }
  }, { passive: false, signal });
  const end = (e: TouchEvent) => { if (mine(e.changedTouches)) drop(); };
  el.addEventListener('touchend', end, { signal }); el.addEventListener('touchcancel', end, { signal });
  el.addEventListener('contextmenu', (e) => { if (id >= 0) e.preventDefault(); }, { signal });   // segurar não abre o menu do sistema
  signal?.addEventListener('abort', drop);
}
