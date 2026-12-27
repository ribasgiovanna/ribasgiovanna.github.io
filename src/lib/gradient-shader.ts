// Degradê vivo da nova identidade: nuvens de chuva em creme, névoa e petróleo, com grão.
// WebGL puro (sem biblioteca), portado de docs/superpowers/specs/assets/shader-demo-prototype.html.
import { TONES, type Tones } from './ceu';

/** O céu, controlável por qualquer cena: `speed` 0 para as nuvens; `pixel` (px de tela) acima de 1 as desenha em blocos; `tones` são as cores. */
export const sky: { speed: number; pixel: number; tones: Tones } = { speed: 1, pixel: 1, tones: TONES.dia };

const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const FS = `precision highp float;
uniform vec2 r;uniform float t;uniform float px;uniform vec2 m;
uniform float grain;uniform vec3 cCream;uniform vec3 cMist;uniform vec3 cPet;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.;a*=.5;}return v;}
void main(){
 vec2 fc=px>1.?(floor(gl_FragCoord.xy/px)+.5)*px:gl_FragCoord.xy;
 vec2 uv=fc/r; vec2 q=uv; q.x*=r.x/r.y;
 vec2 mm=m; mm.x*=r.x/r.y;
 float d=distance(q,mm);
 vec2 w=q*1.6+vec2(t*.05,-t*.04);
 float f=fbm(w+fbm(w+t*.06)*1.6);
 f+=smoothstep(.55,0.,d)*.18;
 vec3 col=mix(cCream,cMist,smoothstep(.25,.55,f+uv.y*.25));
 col=mix(col,cPet,smoothstep(.55,.95,f+(1.-uv.y)*.3));
 float g=h(fc+floor(t*14.)*7.13)-.5;
 col+=g*grain;
 gl_FragColor=vec4(col,1.);}`;

export function startGradient(
  canvas: HTMLCanvasElement,
  opts: { onLost?: () => void } = {},
): { stop(): void } {
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  if (!gl) {
    opts.onLost?.();
    return { stop() {} };
  }

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    opts.onLost?.();
    return { stop() {} };
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = (name: string) => gl.getUniformLocation(prog, name);
  const uR = U('r'), uT = U('t'), uM = U('m'), uP = U('px');
  // telas de toque: as nuvens são borrões grandes, então meia resolução e 24 quadros por segundo dão a mesma imagem
  // por uma fração do trabalho; o grão fica por conta da textura por cima (ampliado, viraria bloco)
  const light = matchMedia('(hover: none) and (pointer: coarse)').matches;
  gl.uniform1f(U('grain'), light ? .02 : .16);
  const uA = U('cCream'), uB = U('cMist'), uC = U('cPet');
  let toned: Tones | undefined;

  let mx = 0.7, my = 0.5, tx = 0.7, ty = 0.5;
  let raf = 0;
  let clock = 0, last = 0;
  let running = true;

  const onMove = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect();
    tx = (e.clientX - b.left) / b.width;
    ty = 1 - (e.clientY - b.top) / b.height;
  };

  const resize = () => {
    const dpr = light ? .5 : Math.min(window.devicePixelRatio || 1, 1.5);
    const b = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(b.width * dpr)), h = Math.max(1, Math.round(b.height * dpr));
    if (w === canvas.width && h === canvas.height) return;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    if (raf) draw(last || performance.now());      // mudar o tamanho apaga o desenho: sem isto a tela pisca
  };

  const draw = (ms: number) => {
    mx += (tx - mx) * 0.06;
    my += (ty - my) * 0.06;
    gl.uniform2f(uR, canvas.width, canvas.height);
    if (last) clock += Math.min(ms - last, 100) * sky.speed; else clock = ms;
    last = ms;
    gl.uniform1f(uT, clock / 1000);
    gl.uniform1f(uP, sky.pixel * (canvas.width / Math.max(1, canvas.clientWidth)));
    gl.uniform2f(uM, mx, my);
    if (toned !== sky.tones) {
      toned = sky.tones;
      gl.uniform3fv(uA, toned.a);
      gl.uniform3fv(uB, toned.b);
      gl.uniform3fv(uC, toned.c);
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const frame = (ms: number) => {
    raf = requestAnimationFrame(frame);
    if (!light || !last || ms - last > 38) draw(ms);
  };

  const play = () => {
    if (running && !raf && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const onVisibility = () => (document.hidden ? pause() : play());

  const onLost = (e: Event) => {
    e.preventDefault();
    stop();
    opts.onLost?.();
  };

  function stop() {
    running = false;
    pause();
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVisibility);
    canvas.removeEventListener('webglcontextlost', onLost);
  }

  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('webglcontextlost', onLost);
  resize();
  play();

  return { stop };
}
