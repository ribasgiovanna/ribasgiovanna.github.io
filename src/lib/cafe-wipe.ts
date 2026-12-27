// Passagem entre páginas: o café cresce a partir do ponto tocado, cobre a tela e a página troca por baixo.
// A página seguinte abre com ele se recolhendo (classe `veio-cafe`, posta no <head> de quem recebe).
import { gsap } from 'gsap';
export function cafeWipe(a: HTMLAnchorElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = document.createElement('div');
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText = 'position:fixed;inset:0;z-index:90;background:#24150f;visibility:hidden;pointer-events:none';
  document.body.append(el);
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    const r = a.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2, o = { r: 0 };
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 2;
    el.style.visibility = 'visible';
    gsap.to(o, { r: far, duration: .6, ease: 'power3.inOut', onUpdate: () => { el.style.clipPath = `circle(${o.r}px at ${x}px ${y}px)`; },
      onComplete: () => { try { sessionStorage.setItem('gr-cafe', '1'); } catch { /* sem armazenamento */ } location.href = a.href; } });
  });
  addEventListener('pageshow', (e) => { if (e.persisted) el.style.visibility = 'hidden'; });
}
