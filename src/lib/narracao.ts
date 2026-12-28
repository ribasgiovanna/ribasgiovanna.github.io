import { onSound, setSound, soundOn } from './som';

/** Liga o botão de narração (Narracao.astro) a um vídeo mudo. `change` recebe true quando a narração começa e false quando para. */
export function narracao(v: HTMLVideoElement, b: HTMLElement | null, leg: HTMLElement | null, change: (talking: boolean) => void) {
  if (!b || !leg) return;
  const track = v.textTracks[0];
  let talking = false;
  const set = (on: boolean) => {
    if (on === talking) return;
    talking = on;
    b.setAttribute('aria-pressed', String(on));
    v.muted = !on; v.loop = !on;
    leg.hidden = !on; leg.textContent = '';
    if (track) track.mode = on ? 'hidden' : 'disabled';      // "hidden" carrega as falas sem o navegador desenhar a legenda dele
    if (on) v.currentTime = 0;
    change(on);
  };
  track?.addEventListener('cuechange', () => { leg.textContent = [...(track.activeCues ?? [])].map((c) => (c as VTTCue).text).join(' '); });
  // pedir a narração é pedir som: se ele estava desligado, volta a ligar
  b.addEventListener('click', () => { if (!talking && !soundOn()) setSound(true); set(!talking); });
  v.addEventListener('ended', () => set(false));
  onSound((on) => { if (!on) set(false); });
}
