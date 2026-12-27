// O nível do café na caneca vista de cima: a caneca vazia embaixo, o café numa camada por cima.
// 0 = cheia, 1 = só um resto no fundo. Descendo, a superfície encolhe (está mais longe) e vai para o centro do fundo.
export const surface = (l: number) => (l < .75 ? 1 - .26 * (l / .75) : .74 - .34 * ((l - .75) / .25));
export const toward = (l: number) => Math.min(1, l / .75);
/** desvio entre o centro da borda e o do fundo, em fração da largura da imagem de 2048 px */
export const DRIFT = { x: .0074, y: .004 };

export const setLevel = (el: HTMLElement, l: number) => {
  el.style.setProperty('--n', surface(l).toFixed(4));
  el.style.setProperty('--nt', toward(l).toFixed(4));
};
/** quanto a caneca já baixou ao deixar a marca `i` (0 é a primeira), e quando chega à pausa para o café */
export const sip = (i: number) => Math.min(.62, i * .13);
export const HALF = .62;
