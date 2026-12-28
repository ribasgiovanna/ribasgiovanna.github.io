/** Liga um botão de pausa (Pausa.astro). `change` recebe true ao pausar e false ao continuar. */
export function pausa(b: HTMLElement | null, change: (stopped: boolean) => void) {
  if (!b) return;
  let stopped = false;
  b.addEventListener('click', () => {
    stopped = !stopped;
    b.classList.toggle('is-off', stopped);
    b.setAttribute('aria-label', stopped ? b.dataset.play! : b.dataset.pause!);
    change(stopped);
  });
}
