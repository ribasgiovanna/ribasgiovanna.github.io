// Galeria de Arte em WebGL2, sem biblioteca além do GSAP que o site já usa.
// Ideia: as peças vivem em tons de café; a cor verdadeira volta quando a pessoa interage.
// 'mergulho' = profundidade, a câmera atravessa as peças; 'mural' = parede em que o cursor derrama a cor.
import { gsap } from 'gsap';

export interface Piece { src: string; w: number; h: number }
export interface Gallery { open(i: number): void; close(): void; step(d: number): void; /** volta ao começo da parede, sem nada aberto */ home(): void; stop(): void; start(): void; destroy(): void }
interface Opts { canvas: HTMLCanvasElement; pieces: Piece[]; calm: boolean; /** título da sala: liga o mural claro, alinhado às outras salas do site */ head?: HTMLElement; onChange(i: number | null): void }

const VS = `#version 300 es
in vec2 q; uniform vec2 size, proj; uniform vec3 pos; uniform float time, phase, wob, bend, tilt; out vec2 v;
void main(){ vec3 P = vec3(q*size, 0.) + pos;
  P.z += tilt*q.x*size.x + bend*dot(q,q) + wob*(sin(time*.9+phase+q.y*4.)+cos(time*.7+phase*1.7+q.x*3.))*.035;
  P.z = max(P.z, .05); v = q+.5; gl_Position = vec4(P.xy*proj, 0., P.z); }`;
const NOISE = `float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15; }`;
const FS = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D t, mask;
uniform float sat, alpha, flow, time, asp, useMask, pour, rad, shade, light; uniform vec2 res;
${NOISE}
void main(){
  if (shade > 0.) { vec2 q2 = abs(v-.5)*vec2(asp,1.) - (vec2(asp,1.)*.5 - shade - rad); float e = length(max(q2,0.)) - rad;
    float s = 1.-smoothstep(-shade*.5, shade, e); s = s*s*.34*alpha; o = vec4(vec3(.23,.15,.125)*s, s); return; }
  vec2 uv = v + flow*vec2(sin(v.y*9.+time*2.3), cos(v.x*8.+time*1.9))*.02;
  float m = 0.;
  if (useMask > .5) { vec2 s = gl_FragCoord.xy/res, e = vec2(3.)/res; m = texture(mask,s).r;
    vec2 g = vec2(texture(mask,s+vec2(e.x,0)).r-texture(mask,s-vec2(e.x,0)).r, texture(mask,s+vec2(0,e.y)).r-texture(mask,s-vec2(0,e.y)).r);
    uv -= g*.09; }
  vec3 c = texture(t, clamp(uv,.002,.998)).rgb;
  float l = dot(c, vec3(.3,.59,.11)); l = smoothstep(.0,1.,l*1.04);
  vec3 dk = vec3(.115,.062,.045), md = vec3(.55,.39,.28), lt = vec3(.93,.87,.77);
  if (light > .5) { dk = vec3(.231,.149,.125); md = vec3(.635,.482,.357); lt = vec3(.953,.918,.855); }
  vec3 cafe = l<.5 ? mix(dk,md,l*2.) : mix(md,lt,l*2.-1.);
  float k = max(sat, smoothstep(.42,.52,m)), ring = smoothstep(.3,.43,m)*(1.-smoothstep(.46,.6,m));
  vec3 col = mix(cafe, c, k) * (1.-ring*.42*(1.-sat));
  vec2 p = abs(v-.5)*vec2(asp,1.) - (vec2(asp,1.)*.5 - rad); float d = length(max(p,0.)) - rad;
  float a = 1.-smoothstep(-max(fwidth(d)*1.5,1e-4), 0., d);
  if (pour < .999) { float n = fbm(v*vec2(asp,1.)*3.2)*.55 + (1.-v.y)*.45; a *= smoothstep(n-.03,n+.03,pour*1.12-.04); }
  a *= alpha; o = vec4(col*a, a); }`;
const QVS = `#version 300 es
in vec2 q; out vec2 v; void main(){ v=q+.5; gl_Position=vec4(q*2.,0.,1.); }`;
const SIM = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D prev; uniform vec2 px, a, b; uniform float time, r, asp, ink;
${NOISE}
void main(){ vec2 w = (vec2(fbm(v*5.+time*.12), fbm(v*5.+31.-time*.1))-.5)*px*2.6; vec2 u = v+w;
  float c = texture(prev,u).r, s = (texture(prev,u+vec2(px.x,0)).r+texture(prev,u-vec2(px.x,0)).r+texture(prev,u+vec2(0,px.y)).r+texture(prev,u-vec2(0,px.y)).r)*.25;
  float m = mix(c,s,.45)-.0032; vec2 S = vec2(asp,1.), pa=(v-a)*S, ba=(b-a)*S; float h = clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);
  float d = length(pa-ba*h) + (fbm(v*S*7.+time*.2)-.5)*r*.95; m = max(m, ink*(1.-smoothstep(r*.35,r,d))); o = vec4(max(m,0.),0.,0.,1.); }`;

const N = 18;
function core(canvas: HTMLCanvasElement, pieces: Piece[]) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false })!;
  const prog = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    for (const [k, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const sh = gl.createShader(k)!; gl.shaderSource(sh, s); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? 'shader');
      gl.attachShader(p, sh);
    }
    gl.bindAttribLocation(p, 0, 'q'); gl.linkProgram(p);
    const u: Record<string, WebGLUniformLocation> = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i)!; u[a.name] = gl.getUniformLocation(p, a.name)!; }
    return { p, u };
  };
  const art = prog(VS, FS), verts: number[] = [], idx: number[] = [];
  for (let y = 0; y <= N; y++) for (let x = 0; x <= N; x++) verts.push(x / N - .5, y / N - .5);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = y * (N + 1) + x, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  // cada peça aparece quando a imagem dela termina de carregar
  const tex = pieces.map((p) => {
    const it = { t: gl.createTexture()!, on: 0 }, im = new Image(); im.src = p.src;
    im.decode().then(() => {
      if (gl.isContextLost()) return;
      gl.bindTexture(gl.TEXTURE_2D, it.t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gsap.to(it, { on: 1, duration: .6 });
    }).catch(() => { /* imagem que falhou fica de fora */ });
    return it;
  });
  const size = { w: 1, h: 1, dpr: 1 };
  const fit = () => {
    const r = canvas.getBoundingClientRect(); size.dpr = Math.min(devicePixelRatio || 1, 1.75); size.w = r.width || 1; size.h = r.height || 1;
    canvas.width = Math.round(size.w * size.dpr); canvas.height = Math.round(size.h * size.dpr);
  };
  const begin = (time: number) => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(art.p); gl.uniform1f(art.u.time, time); gl.uniform2f(art.u.res, canvas.width, canvas.height); gl.uniform1i(art.u.t, 0); gl.uniform1i(art.u.mask, 1); };
  type D = { i: number; x: number; y: number; z: number; w: number; h: number; px: number; py: number; sat: number; alpha: number; flow?: number; bend?: number; tilt?: number; wob?: number; mask?: boolean; pour?: number; rad?: number; shade?: number; light?: boolean };
  const draw = (d: D) => { const T = tex[d.i], a = d.alpha * T.on; if (a < .004) return; const u = art.u;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.t);
    gl.uniform2f(u.size, d.w, d.h); gl.uniform3f(u.pos, d.x, d.y, d.z); gl.uniform2f(u.proj, d.px, d.py);
    gl.uniform1f(u.phase, d.i * 2.4); gl.uniform1f(u.wob, d.wob ?? 0); gl.uniform1f(u.bend, d.bend ?? 0); gl.uniform1f(u.tilt, d.tilt ?? 0);
    gl.uniform1f(u.sat, d.sat); gl.uniform1f(u.alpha, a); gl.uniform1f(u.flow, d.flow ?? 0); gl.uniform1f(u.asp, d.w / d.h);
    gl.uniform1f(u.useMask, d.mask ? 1 : 0); gl.uniform1f(u.pour, d.pour ?? 1); gl.uniform1f(u.rad, d.rad ?? .02);
    gl.uniform1f(u.shade, d.shade ?? 0); gl.uniform1f(u.light, d.light ? 1 : 0);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0); };
  return { gl, prog, fit, size, begin, draw, count: idx.length };
}

// laço de quadros + eventos comuns às duas galerias
function runner(canvas: HTMLCanvasElement, fit: () => void, frame: (dt: number, t: number) => void) {
  let raf = 0, last = 0, on = false; const ac = new AbortController();
  const step = (now: number) => { raf = requestAnimationFrame(step); const dt = Math.min((now - last) / 1000, .05); last = now; frame(dt, now / 1000); };
  const start = () => { if (on) return; on = true; fit(); last = performance.now(); raf = requestAnimationFrame(step); };
  const stop = () => { on = false; cancelAnimationFrame(raf); };
  const ro = new ResizeObserver(fit); ro.observe(canvas);
  return { start, stop, signal: ac.signal, kill: () => { stop(); ro.disconnect(); ac.abort(); } };
}
const ease = (from: number, to: number, k: number, dt: number) => from + (to - from) * (1 - Math.exp(-k * dt));
const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ---------- mergulho: as peças boiam no café, a câmera desce entre elas ---------- */
export function mergulho({ canvas, pieces, calm, onChange }: Opts): Gallery {
  const c = core(canvas, pieces), F = 1.6, GAP = 1.5, L = pieces.length * GAP;
  const items = pieces.map((p, i) => { const h = 2.05 * Math.min(1, Math.sqrt(.8 / (p.w / p.h))), a = i * 2.39996 + .5; return { a, h, w: h * p.w / p.h, z: i * GAP, sat: 0 }; });
  const cam = { x: 0, y: 0, z: -2.2 }, st = { focus: 0 }; let vel = 0, sel: number | null = null, mx = 0, my = 0, hover = -1, down: { x: number; y: number; ly: number; moved: boolean } | null = null, inside = false, flow = 0, pz = cam.z;
  const at = (i: number) => { const asp = c.size.w / c.size.h, rx = Math.min(2.35, .35 + asp * 1.02), ry = asp < 1 ? 1.25 : .92; return [Math.cos(items[i].a) * rx, Math.sin(items[i].a) * ry]; };
  const depth = (i: number) => { let d = (items[i].z - cam.z) % L; if (d < 0) d += L; return d > L - 1 ? d - L : d; };
  const frame = (dt: number, t: number) => {
    const asp = c.size.w / c.size.h, px = F / asp;
    if (sel === null) { vel *= Math.exp(-2.6 * dt); cam.z += (vel + (calm || down ? 0 : .42)) * dt; cam.x = ease(cam.x, mx * .42, 3, dt); cam.y = ease(cam.y, my * .26, 3, dt); }
    flow = ease(flow, calm ? 0 : Math.min(1, Math.abs(cam.z - pz) / Math.max(dt, .001) * .11), 7, dt); pz = cam.z;
    const list = items.map((_, i) => ({ i, d: depth(i) })).sort((a, b) => b.d - a.d);
    hover = -1;
    if (inside && st.focus < .5) for (const { i, d } of list) { if (d < 1 || d > 8) continue; const [x, y] = at(i);
      if (Math.abs((x - cam.x) * px / d - mx) < items[i].w * px / d / 2 && Math.abs((y - cam.y) * F / d - my) < items[i].h * F / d / 2) hover = i; }
    canvas.style.cursor = sel !== null ? 'zoom-out' : hover >= 0 ? 'pointer' : 'grab';
    c.begin(t);
    for (const { i, d } of list) { const it = items[i], me = sel === i, [x, y] = at(i);
      const vis = (1 - ss(7.5, 13, d)) * ss(.75, 1.7, d), a = me ? Math.max(vis, st.focus) : vis * (1 - st.focus * .9);
      it.sat = ease(it.sat, me || hover === i ? 1 : 1 - ss(2.3, 4, d), me || hover === i ? 7 : 5, dt);
      if (d <= .1) continue;
      c.draw({ i, x: x - cam.x, y: y - cam.y, z: d, w: it.w, h: it.h, px, py: F, sat: it.sat, alpha: a, flow: flow * (me ? 1 - st.focus : 1), bend: calm ? 0 : flow * .7, tilt: (me ? 1 - st.focus : 1) * -x * .1, wob: calm ? 0 : 1 - (me ? st.focus : 0) });
    }
  };
  const run = runner(canvas, c.fit, frame), o = { signal: run.signal };
  const open = (i: number) => { const n = pieces.length; i = (i + n) % n; const first = sel === null; sel = i; vel = 0; onChange(i);
    const [x, y] = at(i), asp = c.size.w / c.size.h, d = Math.max(items[i].h * F / 1.56, items[i].w * F / (1.72 * asp));
    let z = items[i].z - d; z += Math.round((cam.z - z) / L) * L; const dur = calm ? 0 : first ? 1.25 : 1.5;
    gsap.killTweensOf([cam, st]); gsap.to(cam, { z, duration: dur, ease: 'power3.inOut' }); gsap.to(cam, { x, y, duration: dur, ease: 'power2.inOut' }); gsap.to(st, { focus: 1, duration: dur * .8, ease: 'power2.inOut' }); };
  const close = () => { if (sel === null) return; gsap.killTweensOf([cam, st]); sel = null; vel = calm ? 0 : -1.6; gsap.to(st, { focus: 0, duration: calm ? 0 : .7, ease: 'power2.out' }); onChange(null); };
  const track = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = 1 - (e.clientY - r.top) / r.height * 2; inside = true; };
  canvas.addEventListener('pointerdown', (e) => { track(e); down = { x: e.clientX, y: e.clientY, ly: e.clientY, moved: false }; canvas.setPointerCapture(e.pointerId); }, o);
  canvas.addEventListener('pointermove', (e) => { track(e); if (!down) return; if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7) down.moved = true;
    if (down.moved && sel === null) vel += (down.ly - e.clientY) * .06; down.ly = e.clientY; }, o);
  canvas.addEventListener('pointerup', (e) => { const d = down; down = null; if (!d) return;
    if (d.moved) { if (sel !== null && Math.abs(e.clientX - d.x) > 50) open(sel + (e.clientX < d.x ? 1 : -1)); }
    else if (sel !== null) close(); else if (hover >= 0) open(hover);
    if (e.pointerType !== 'mouse') inside = false; }, o);
  canvas.addEventListener('pointercancel', () => { down = null; inside = false; }, o); canvas.addEventListener('pointerleave', () => { inside = false; }, o);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); if (sel !== null) { if (Math.abs(e.deltaY) > 12) close(); return; } vel = Math.max(-14, Math.min(14, vel + e.deltaY * .018)); }, { passive: false, signal: run.signal });
  return { open, close, step: (d) => open((sel ?? 0) + d), home: close, start: run.start, stop: run.stop, destroy: run.kill };
}

/* ---------- mural: parede em café; o cursor derrama a cor, que se espalha e seca ---------- */
export function mural({ canvas, pieces, calm, head, onChange }: Opts): Gallery {
  const c = core(canvas, pieces), gl = c.gl, sim = c.prog(QVS, SIM);
  const target = () => { const t = gl.createTexture()!, f = gl.createFramebuffer()!; return { t, f }; };
  let A = target(), B = target(), sw = 1, sh = 1, cols: { x: number; w: number; H: number; s: number; top: number; list: { i: number; y: number; h: number }[] }[] = [];
  const GAPX = head ? 20 : 10;
  const fit = () => { if (!canvas.clientWidth) return; /* sala fechada */ const pw = c.size.w; c.fit(); const { w: W, h: H } = c.size; sw = Math.max(2, Math.round(W / 3)); sh = Math.max(2, Math.round(H / 3));
    for (const q of [A, B]) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, q.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, sw, sh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.bindFramebuffer(gl.FRAMEBUFFER, q.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, q.t, 0); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); }
    if (cols.length && pw === W) return;
    let n = Math.max(2, Math.round(W / 330)), w = (W - GAPX * (n + 1)) / n, x0 = GAPX, right = 0, bottom = 0;
    if (head) { // mesmas margens das outras salas; sobrando tela, a parede continua para os lados
      head.style.transform = ''; const cs = getComputedStyle(head), box = head.getBoundingClientRect(), base = canvas.getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(head);
      const pl = parseFloat(cs.paddingLeft), inner = box.width - pl * 2; n = W < 760 ? 2 : 4; w = (inner - GAPX * (n - 1)) / n; x0 = box.left - base.left + pl;
      right = r.getBoundingClientRect().right - base.left; bottom = box.bottom - base.top;
      const extra = x0 > 90 ? Math.ceil((x0 - GAPX) / (w + GAPX)) : 0; n += extra * 2; x0 -= extra * (w + GAPX); }
    cols = Array.from({ length: n }, (_, k) => ({ x: x0 + k * (w + GAPX), w, H: 0, top: x0 + k * (w + GAPX) < right ? bottom : 0, s: 1, list: [] as { i: number; y: number; h: number }[] }));
    // o título faz parte da parede: a coluna embaixo dele nunca sobe mais rápido que ele
    cols.forEach((col, k) => { col.s = [1, .72, 1.18, .86, 1.08][k % 5]; if (!head) return; if (col.top) col.s = Math.min(col.s, 1); else col.top = -50 - (k * 97) % 190; });
    const add = (col: typeof cols[number], i: number) => { const h = w * pieces[i].h / pieces[i].w; col.list.push({ i, y: col.H, h }); col.H += h + GAPX; };
    pieces.forEach((_, i) => add(cols.reduce((a, b) => (b.H < a.H - 1 ? b : a)), i));
    // o que falta para dar a volta vem de uma coluna distante, para a mesma peça não aparecer lado a lado
    const own = cols.map((col) => col.list.map((p) => p.i)), tall = w * Math.max(...pieces.map((p) => p.h / p.w)) + GAPX;
    cols.forEach((col, k) => { const from = own[(k + Math.floor(n / 2)) % n]; let j = 0; while (col.H < H + tall) add(col, from[j++ % from.length]); }); };
  let off = 0, vel = 0, inside = false, down: { x: number; y: number; ly: number; moved: boolean } | null = null, sel: number | null = null, idle = 9, acc = 0;
  const m = { x: .5, y: .5, lx: .5, ly: .5 }, st = { focus: 0 };
  type Shot = { i: number; x: number; y: number; w: number; h: number; pour: number; alpha: number }; let shots: Shot[] = [];
  const rects = () => { const out: { i: number; x: number; y: number; w: number; h: number }[] = [];
    for (const col of cols) { const o = ((off * col.s) % col.H + col.H) % col.H; for (const p of col.list) { let y = head ? col.top + p.y - off * col.s : p.y - o; if (head) y += Math.max(0, Math.ceil((-p.h - y) / col.H)) * col.H; else if (y + p.h < 0) y += col.H; if (y < c.size.h) out.push({ i: p.i, x: col.x, y, w: col.w, h: p.h }); } } return out; };
  const big = (i: number) => { const { w: W, h: H } = c.size, r = pieces[i].w / pieces[i].h, h = Math.min(H * .76, W * .88 / r); return { x: (W - h * r) / 2, y: (H - h) / 2 - H * .015, w: h * r, h }; };
  const splash = (t: number) => { gl.useProgram(sim.p); gl.viewport(0, 0, sw, sh); gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, B.f);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.t); const u = sim.u, auto = idle > 2.2 && !calm;
    if (auto) { m.x = .5 + .36 * Math.sin(t * .43) + .08 * Math.sin(t * 1.3); m.y = .5 + .3 * Math.sin(t * .61 + 1); }
    gl.uniform1i(u.prev, 0); gl.uniform2f(u.px, 1 / sw, 1 / sh); gl.uniform2f(u.a, m.lx, m.ly); gl.uniform2f(u.b, m.x, m.y); gl.uniform1f(u.time, t); gl.uniform1f(u.asp, sw / sh);
    gl.uniform1f(u.r, c.size.w < 700 ? .11 : .17); gl.uniform1f(u.ink, sel === null && (inside || auto) ? 1 : 0);
    gl.drawElements(gl.TRIANGLES, c.count, gl.UNSIGNED_SHORT, 0); gl.enable(gl.BLEND); m.lx = m.x; m.ly = m.y; [A, B] = [B, A]; };
  const quad = (r: { i: number; x: number; y: number; w: number; h: number }, sat: number, alpha: number, mask: boolean, flow: number, pour = 1, rad = .02) => { const { w: W, h: H } = c.size;
    if (head) { rad = 22 / r.h; const s = 34, w = r.w + s * 2, h = r.h + s * 2;
      if (pour > .99) c.draw({ i: r.i, x: r.x + r.w / 2 - W / 2, y: H / 2 - r.y - r.h / 2 - 16, z: 1, w, h, px: 2 / W, py: 2 / H, sat, alpha, shade: s / h, rad: 22 / h }); }
    c.draw({ i: r.i, x: r.x + r.w / 2 - W / 2, y: H / 2 - r.y - r.h / 2, z: 1, w: r.w, h: r.h, px: 2 / W, py: 2 / H, sat, alpha, mask, flow, pour, rad, light: !!head }); };
  const frame = (dt: number, t: number) => { idle += dt; if (sel === null) { vel *= Math.exp(-3.2 * dt); off += (vel + (calm || down || (head && off <= 0) ? 0 : 16)) * dt; /* com o título à vista, a parede espera a pessoa */ }
    if (head) { if (off < 0) { off = 0; vel = Math.max(0, vel); } head.style.transform = `translateY(${-off}px)`; }
    acc = Math.min(acc + dt, .034); while (acc >= 1 / 60) { splash(t); acc -= 1 / 60; }
    c.begin(t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, A.t);
    const flow = calm ? 0 : Math.min(1, Math.abs(vel) / 1500);
    for (const r of rects()) quad(r, 0, 1 - st.focus * .86, true, flow);
    for (const s of shots) quad(s, 1, s.alpha, false, 0, s.pour, .016); };
  const run = runner(canvas, fit, frame), o = { signal: run.signal };
  const openFrom = (i: number, from: { x: number; y: number; w: number; h: number } | null) => { const to = big(i), prev = shots.slice(); sel = i; vel = 0; onChange(i);
    const s: Shot = from ? { i, ...from, pour: 0, alpha: 1 } : { i, ...to, pour: 0, alpha: 1 }; shots = [...prev, s];
    gsap.to(st, { focus: 1, duration: calm ? 0 : .7, ease: 'power2.out' });
    gsap.to(s, { pour: 1, duration: calm ? 0 : from ? .55 : 1.1, ease: 'power1.inOut' }); if (from) gsap.to(s, { ...to, duration: calm ? 0 : .95, ease: 'expo.inOut' });
    prev.forEach((p) => { gsap.killTweensOf(p); gsap.to(p, { alpha: 0, duration: calm ? 0 : .5, delay: calm ? 0 : .55, onComplete: () => { shots = shots.filter((x) => x !== p); } }); }); };
  const open = (i: number) => { const n = pieces.length; i = (i + n) % n; openFrom(i, sel === null ? rects().find((r) => r.i === i) ?? null : null); };
  const close = () => { if (sel === null) return; const s = shots[shots.length - 1], back = rects().find((r) => r.i === s.i); sel = null; onChange(null); gsap.killTweensOf(s); s.pour = 1;
    gsap.to(st, { focus: 0, duration: calm ? 0 : .7, delay: calm ? 0 : .15, ease: 'power2.inOut' });
    if (back) gsap.to(s, { x: back.x, y: back.y, w: back.w, h: back.h, duration: calm ? 0 : .75, ease: 'expo.inOut' });
    gsap.to(s, { alpha: 0, duration: calm ? 0 : .5, delay: calm ? 0 : back ? .6 : 0, onComplete: () => { shots = shots.filter((x) => x !== s); } }); };
  const track = (e: PointerEvent, jump = false) => { const r = canvas.getBoundingClientRect(); m.x = (e.clientX - r.left) / r.width; m.y = 1 - (e.clientY - r.top) / r.height; if (jump || !inside || idle > 2.2) { m.lx = m.x; m.ly = m.y; } inside = true; idle = 0; };
  const hit = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; return rects().find((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h); };
  canvas.addEventListener('pointerdown', (e) => { track(e, true); down = { x: e.clientX, y: e.clientY, ly: e.clientY, moved: false }; canvas.setPointerCapture(e.pointerId); }, o);
  canvas.addEventListener('pointermove', (e) => { track(e); canvas.style.cursor = sel !== null ? 'zoom-out' : 'pointer'; if (!down) return; if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7) down.moved = true;
    if (down.moved && sel === null) { off += down.ly - e.clientY; vel = (down.ly - e.clientY) * 45; } down.ly = e.clientY; }, o);
  canvas.addEventListener('pointerup', (e) => { const d = down; down = null; if (!d) return;
    if (d.moved) { if (sel !== null && Math.abs(e.clientX - d.x) > 50) open(sel + (e.clientX < d.x ? 1 : -1)); }
    else if (sel !== null) close(); else { const r = hit(e); if (r) openFrom(r.i, r); }
    if (e.pointerType !== 'mouse') inside = false; }, o);
  canvas.addEventListener('pointercancel', () => { down = null; inside = false; }, o); canvas.addEventListener('pointerleave', () => { inside = false; }, o);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); if (sel !== null) { if (Math.abs(e.deltaY) > 12) close(); return; } vel = Math.max(-3200, Math.min(3200, vel + e.deltaY * 3.2)); }, { passive: false, signal: run.signal });
  const home = () => { gsap.killTweensOf([st, ...shots]); shots = []; st.focus = 0; off = vel = 0; if (sel !== null) { sel = null; onChange(null); } };
  return { open, close, step: (d) => open((sel ?? 0) + d), home, start: run.start, stop: run.stop, destroy: run.kill };
}
