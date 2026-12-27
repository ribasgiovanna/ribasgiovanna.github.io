// Cor atrás das barras do Safari no iPhone. Ele não acompanha a cor de fundo da página depois que ela abre:
// usa a de um elemento preso na borda da tela. Por isso há uma tira em cada borda,
// sempre da cor do que está ali: o céu, o azul do Sobre ou o café.
export type Cor = [number, number, number];

/** Quanto do azul ainda resta no degradê da saída do Sobre (k: 0 no começo do degradê, 1 no fim). As mesmas paradas do CSS. */
export const saida = (k: number) => {
  const p = [[0, 1], [.26, .86], [.55, .5], [.82, .16], [1, 0]];
  if (k <= 0) return 1; if (k >= 1) return 0;
  const i = p.findIndex(([x]) => x > k), [x0, y0] = p[i - 1], [x1, y1] = p[i];
  return y0 + (y1 - y0) * (k - x0) / (x1 - x0);
};
export const mistura = (a: Cor, b: Cor, k: number): Cor => a.map((v, i) => Math.round(v + (b[i] - v) * k)) as Cor;
export const lerCor = (s: string): Cor => {
  const h = s.trim().match(/^#([\da-f]{6})$/i);
  return h ? [0, 2, 4].map((i) => parseInt(h[1].slice(i, i + 2), 16)) as Cor : (s.match(/[\d.]+/g) ?? ['0', '0', '0']).slice(0, 3).map(Number) as Cor;
};

/**
 * Uma tira por borda, conferida no iPhone (Safari 26.6): precisa ter 20 px e estar sempre lá, também nas partes claras;
 * recortada, só 5 px aparecem. Mais fina, ou atrás do menu, o Safari não acompanha. É recriada a cada cor, como no teste.
 */
export const tiras = (pai: HTMLElement = document.body) => {
  const on: Record<string, { el: HTMLElement; k: string }> = {};
  return (lado: 'top' | 'bottom', cor: Cor | null, marca = '') => {
    if (!cor) { on[lado]?.el.remove(); delete on[lado]; return; }
    const c = `rgb(${cor.join(' ')})`, k = c + marca;
    if (on[lado]?.k === k) return;
    on[lado]?.el.remove();
    const el = document.createElement('div');
    el.setAttribute('aria-hidden', 'true'); el.dataset.borda = lado;
    el.style.cssText = `position:fixed;left:0;right:0;${lado}:0;height:20px;z-index:60;clip-path:inset(${lado === 'top' ? '0 0 15px' : '15px 0 0'});background-color:${c}`;
    pai.append(el); on[lado] = { el, k };
  };
};
/** O café (um círculo) já cobre mais da metade desta borda da tela? */
export const cobre = (larg: number, borda: number, cx: number, cy: number, r: number) => {
  const d = Math.abs(borda - cy); if (r <= d) return false;
  const m = Math.sqrt(r * r - d * d);
  return Math.min(larg, cx + m) - Math.max(0, cx - m) > larg / 2;
};
/** A sombra grande de um painel some quando ele sai por cima: a barra do Safari a cortava no meio, como uma mancha. */
export const soltaSombra = (els: Iterable<HTMLElement>) => {
  const io = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting, boundingClientRect: r }) => {
    (target as HTMLElement).style.boxShadow = !isIntersecting && r.bottom < 170 && r.height ? 'none' : '';
  }), { rootMargin: '-160px 0px 99999px 0px' });      // a área vai até o fim da página: assim um salto pelo menu também conta
  for (const el of els) { el.style.transition = 'box-shadow var(--d-2) var(--e-out)'; io.observe(el); }
};
export const toque = () => matchMedia('(hover: none) and (pointer: coarse)').matches;
