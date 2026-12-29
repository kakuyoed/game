/* Đoạn phim 3D lúc lính bị loại. Mọi chuyển động đều tính thẳng từ thời gian t, nên tua tới đâu cũng đúng khung hình đó.
   Dùng: const s = new CTC.Scene(host); s.setup({ team, units: [{ name, leader }], left }); s.play(done); s.seek(giây); */
import * as T from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const V = (x, y, z) => new T.Vector3(x, y, z), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, u) => a + (b - a) * u;
const ease = u => { u = clamp(u); return u * u * (3 - 2 * u); }, span = (t, a, b) => clamp((t - a) / (b - a));
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const wob = (t, s) => Math.sin(t * 1.7 + s) * .5 + Math.sin(t * 2.9 + s * 2.3) * .3 + Math.sin(t * 5.3 + s * 4.1) * .2;
const TEAM = { a: { main: 0x2563eb, dark: 0x173f9e, css: '#4f8bff' }, b: { main: 0xdc2f2f, dark: 0x8f1a1a, css: '#ff5a4d' } };
export const CUT = { room: 0, face: 2.7, sky: 3.9, hit: 5.1, relic: 8.0, end: 11.2 };
/* Thời gian của vụ nổ: nửa giây đầu quay chậm, rồi nhanh dần về tốc độ thật */
const blastTime = t => { const x = t - CUT.hit; if (x <= 0) return -1; if (x < .7) return x * .32; if (x < 1.3) { const y = x - .7; return .224 + y * .32 + y * y * .5667; } return .62 + (x - 1.3); };

function noiseTexture() {
  const n = 256, d = new Uint8Array(n * n * 4), r = rng(7), g = [];
  const lay = [8, 16, 32, 64].map(k => { const a = Array.from({ length: k * k }, r); return (x, y) => { x = x / n * k; y = y / n * k; const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j), q = (a1, b1) => a[(b1 % k) * k + a1 % k]; return mix(mix(q(i, j), q(i + 1, j), u), mix(q(i, j + 1), q(i + 1, j + 1), u), v); }; });
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let v = 0, a = .5; for (const f of lay) { v += f(x, y) * a; a *= .5; } g.push(v / .9375); }
  for (let i = 0; i < n * n; i++) { d[i * 4] = g[i] * 255; d[i * 4 + 1] = g[(i * 7 + 9001) % (n * n)] * 255; d[i * 4 + 2] = g[(i + 128 * n + 77) % (n * n)] * 255; d[i * 4 + 3] = 255; }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

/* ---------- Khói lửa: mảng bụi khói mềm, mỗi mảng tự cháy rồi nguội thành khói ---------- */
class Puffs {
  constructor(noise, max = 520) {
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.a = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4); this.b = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4); this.c = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    g.setAttribute('A', this.a); g.setAttribute('B', this.b); g.setAttribute('K', this.c); this.max = max; this.list = [];
    this.mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor,
      uniforms: { nz: { value: noise }, fire: { value: V(0, 0, 0) }, fireI: { value: 0 }, amb: { value: new T.Color(.2, .22, .32) } },
      vertexShader: `attribute vec4 A,B,K;varying vec2 q;varying vec4 b,k;varying vec3 w;void main(){float c=cos(B.x),s=sin(B.x);q=position.xy;b=B;k=K;vec2 p=mat2(c,s,-s,c)*position.xy*A.w;vec4 m=viewMatrix*vec4(A.xyz,1.);w=A.xyz+(vec4(p,0,0)*viewMatrix).xyz;m.xy+=p;gl_Position=projectionMatrix*m;}`,
      fragmentShader: `uniform sampler2D nz;uniform vec3 fire,amb;uniform float fireI;varying vec2 q;varying vec4 b,k;varying vec3 w;
        // B: góc xoay, hạt giống, tuổi 0..1, nhiệt; K: màu khói rgb, độ đặc
        float N(vec2 p){vec2 s=b.y*vec2(.37,.71);return texture2D(nz,p*.17+s+vec2(0,-b.z*.12)).r*.6+texture2D(nz,p*.41-s+vec2(b.z*.15,-b.z*.2)).r*.28+texture2D(nz,p*1.1+s*2.).r*.12;}
        void main(){float r=length(q);if(r>1.)discard;float n=N(q);float e=(1.-r)*1.55+(n-.5)*2.7-.32-b.z*.35;float d=smoothstep(0.,.55,e);if(d<.004)discard;
        float nx=N(q+vec2(.12,0))-n,ny=N(q+vec2(0,.12))-n;vec3 nor=normalize(vec3(q.x*.7-nx*5.,q.y*.7-ny*5.,.75));float c=cos(b.x),s=sin(b.x);nor.xy=mat2(c,s,-s,c)*nor.xy;
        float moon=clamp(dot(nor,normalize(vec3(-.5,.75,.35)))*.6+.4,0.,1.);vec3 L=fire-w;float dl=length(L);float warm=fireI/(1.+dl*dl*.35)*clamp(dot(nor,vec3(normalize(L).xy,.5))*.6+.5,0.,1.);
        vec3 smoke=k.rgb*(amb*(.45+1.5*moon)+vec3(1.,.42,.12)*warm);
        float h=b.w*(e*.95+(n-.42)*1.9);vec3 f=vec3(1.5,.26,.015)*smoothstep(.04,.6,h)+vec3(1.5,.85,.06)*smoothstep(.5,1.25,h)+vec3(1.2,1.5,.75)*smoothstep(1.35,2.5,h);
        float a=d*k.a*smoothstep(0.,.35,w.y+.12);gl_FragColor=vec4(smoke*a+f*a*smoothstep(0.,.25,b.w),a);}` });
    this.mesh = new T.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
  }
  draw(list, cam) {
    const f = cam.getWorldDirection(V(0, 0, 0)), n = Math.min(this.max, list.length); for (const p of list) p.z = (p.x - cam.position.x) * f.x + (p.y - cam.position.y) * f.y + (p.w - cam.position.z) * f.z;
    list.sort((a, b) => b.z - a.z);
    for (let i = 0; i < n; i++) { const p = list[i]; this.a.setXYZW(i, p.x, p.y, p.w, p.r); this.b.setXYZW(i, p.rot, p.seed, p.u, p.heat); this.c.setXYZW(i, p.c[0], p.c[1], p.c[2], p.al); }
    this.a.needsUpdate = this.b.needsUpdate = this.c.needsUpdate = true; this.mesh.geometry.instanceCount = n;
  }
}

const std = (color, rough = .85, more = {}) => new T.MeshStandardMaterial({ color, roughness: rough, ...more });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };

/* ---------- Người lính: đầu to mắt tròn giống hình trên bảng điểm ---------- */
function helmet(team, leader) {
  const g = new T.Group();
  if (leader) {
    const gold = std(0xffc21a, .28, { metalness: .85, emissive: 0x4a2c00 });
    g.add(mesh(new T.CylinderGeometry(.27, .25, .12, 32, 1, true), Object.assign(gold.clone(), { side: T.DoubleSide }), 0, .1, 0));
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; g.add(mesh(new T.ConeGeometry(.075, .2, 4), gold, Math.sin(a) * .26, .25, Math.cos(a) * .26), mesh(new T.SphereGeometry(.03, 12, 12), std(i % 2 ? 0xe02f2f : 0x2563eb, .2, { emissive: i % 2 ? 0x500000 : 0x001050 }), Math.sin(a) * .265, .37, Math.cos(a) * .265)); }
    return g;
  }
  const olive = std(0x46542f, .62, { side: T.DoubleSide }), dome = mesh(new T.SphereGeometry(.37, 40, 24, 0, 6.2832, 0, 1.62), olive); dome.scale.set(1, .92, 1.06);
  const brim = mesh(new T.TorusGeometry(.375, .028, 12, 48), olive); brim.rotation.x = Math.PI / 2; brim.scale.set(1.03, 1.12, 1);
  const band = mesh(new T.CylinderGeometry(.376, .386, .07, 48, 1, true), std(TEAM[team].main, .7, { side: T.DoubleSide }), 0, .05, 0); band.scale.z = 1.06;
  const star = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? .032 : .075; star[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); }
  const st = mesh(new T.ExtrudeGeometry(star, { depth: .02, bevelEnabled: false }), std(0xffd21f, .4, { emissive: 0x332200 }), 0, .19, .335); st.rotation.x = -.5;
  g.add(dome, brim, band, st); return g;
}
function soldier(team, leader, seed) {
  const g = new T.Group(), skin = std(0xe9b48a, .62), cloth = std(leader ? 0x4a5232 : 0x56663a, .95), dark = std(0x2b2f22, .9), boot = std(0x231b15, .6), col = std(TEAM[team].main, .85);
  const limb = (r, a, b, m) => { const d = b.clone().sub(a), o = mesh(new T.CapsuleGeometry(r, d.length(), 6, 14), m); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return o; };
  const body = new T.Group(); body.add(limb(.23, V(0, .3, 0), V(0, .56, .03), cloth)); body.add(mesh(new T.TorusGeometry(.235, .035, 10, 30).rotateX(Math.PI / 2), dark, 0, .33, .01));
  const scarf = mesh(new T.TorusGeometry(.15, .062, 12, 28).rotateX(Math.PI / 2), col, 0, .78, .03); body.add(scarf, limb(.05, V(.08, .76, .17), V(.13, .56, .27), col));
  for (const s of [-1, 1]) {
    body.add(limb(.1, V(.13 * s, .16, .08), V(.2 * s, .46, .42), cloth), limb(.085, V(.2 * s, .44, .44), V(.19 * s, .12, .5), cloth), mesh(new T.SphereGeometry(.115, 18, 14).scale(1, .75, 1.45), boot, .19 * s, .085, .58));
    body.add(limb(.075, V(.24 * s, .66, .04), V(.31 * s, .5, .26), cloth), limb(.068, V(.31 * s, .5, .27), V(.07 * s, .56, .46), cloth), mesh(new T.SphereGeometry(.082, 16, 14), skin, .06 * s, .57, .48));
    const pad = mesh(new T.SphereGeometry(.07, 14, 10), dark, .205 * s, .5, .47); body.add(pad);
  }
  const wood = std(0x5b3a1f, .6), iron = std(0x2a2d31, .35, { metalness: .8 }), gun = new T.Group(); gun.add(mesh(new T.BoxGeometry(.055, .34, .09), wood, 0, -.32, 0), mesh(new T.BoxGeometry(.045, .42, .06), wood, 0, .02, 0), mesh(new T.CylinderGeometry(.016, .016, .62, 12), iron, 0, .42, .02), mesh(new T.BoxGeometry(.035, .16, .1), iron, 0, -.08, .06)); gun.position.set(.1, .54, .57); gun.rotation.set(-.1, 0, -.92); body.add(gun);
  const head = new T.Group(); head.position.set(0, 1.03, .05); const face = mesh(new T.SphereGeometry(.315, 40, 32).scale(1, .96, .97), skin); head.add(face);
  const eyes = []; for (const s of [-1, 1]) {
    head.add(mesh(new T.SphereGeometry(.062, 14, 12), skin, .31 * s, -.03, 0));
    const e = new T.Group(); e.position.set(.112 * s, .0, .262); e.rotation.y = .36 * s; const w = mesh(new T.SphereGeometry(.078, 24, 18).scale(1, 1.18, .5), std(0xdfe6f0, .6, { emissive: 0x2c323c })); w.castShadow = false;
    const p = mesh(new T.SphereGeometry(.043, 18, 14).scale(1, 1.1, .5), std(0x1a120d, .12), 0, 0, .027), gl = mesh(new T.SphereGeometry(.012, 8, 8), new T.MeshBasicMaterial({ color: 0xffffff }), .014, .02, .05); e.add(w, p, gl); head.add(e);
    const br = mesh(new T.CapsuleGeometry(.016, .09, 4, 8).rotateZ(Math.PI / 2), std(0x2a1a10), .115 * s, .125, .285); br.rotation.y = .36 * s; head.add(br); eyes.push({ e, p, gl, br, s, w });
  }
  head.add(mesh(new T.SphereGeometry(.036, 14, 12), std(0xdf9f76, .6), 0, -.055, .31));
  const mouth = mesh(new T.SphereGeometry(.045, 20, 14).scale(1, 1, .4), std(0x4a1512, .5), 0, -.15, .277); mouth.castShadow = false; head.add(mouth);
  const h = helmet(team, leader); h.position.y = leader ? .15 : .075; h.rotation.x = -.09; head.add(h);
  g.add(body, head);
  g.pose = (t, scare, look, up) => {
    const br = Math.sin(t * 5 + seed) * .012 * (1 + scare), sh = scare * .012; body.scale.y = 1 + br; g.position.x = g.home.x + Math.sin(t * 61 + seed) * sh; head.position.y = 1.03 + br * .8 - (1 - up) * .035;
    head.rotation.set(mix(.06, -.27, up) + Math.sin(t * 47 + seed) * sh, look * .6, Math.sin(t * 1.3 + seed) * .04);
    const wide = 1 + scare * .14, blink = up < .3 && (t * .9 + seed) % 2.1 < .09 ? .12 : 1;
    for (const q of eyes) { q.e.scale.set(wide, wide * blink, 1); q.p.scale.setScalar(1.05 - scare * .42); q.p.position.x = look * .022; q.p.position.y = up * .022; q.gl.position.x = .014 + look * .022; q.gl.position.y = .02 + up * .02; q.br.position.y = .125 + scare * .045; q.br.rotation.z = q.s * -.32 * (.4 + scare); }
    mouth.scale.set(.7 + scare * .35, .35 + scare * 1.35, 1);
  };
  return g;
}

/* ---------- Ngôi nhà: tường gạch, kèo và ngói rời từng viên để lúc nổ văng thật ---------- */
const HX = 3, HZ = 2.5, WALL = 2.66, RIDGE = 4.35;
function house(team) {
  const r = rng(11), bricks = [], tiles = [], beams = [], bh = .266, bl = .5, bt = .24;
  const wF = [[-.55, .55, 0, 2.13], [-2.35, -1.35, .8, 2.13], [1.35, 2.35, .8, 2.13]], wB = [[.5, 1.7, .8, 2.13]];
  const add = (x, y, z, ry, j, w) => bricks.push({ p: V(x + (r() - .5) * .01, y, z + (r() - .5) * .012), ry, s: V(w - .014, bh * .95, bt), j, c: r() });
  const wall = (n, len, put, holes, top) => { for (let j = 0; j < n; j++) { const y = (j + .5) * bh, L = top ? Math.min(len, top(y)) : len; if (L < .1) continue; for (let x = -len - (j % 2 ? bl / 2 : 0); x < len; x += bl) { let seg = [[Math.max(-L, x), Math.min(L, x + bl)]]; for (const [a, b, c, d] of holes) if (y > c && y < d) seg = seg.flatMap(([u, v]) => b <= u || a >= v ? [[u, v]] : [[u, a], [b, v]]); for (const [u, v] of seg) if (v - u > .06) put((u + v) / 2, y, j, v - u); } } };
  wall(10, HX, (x, y, j, w) => add(x, y, HZ, 0, j, w), wF); wall(10, HX, (x, y, j, w) => add(x, y, -HZ, 0, j, w), wB);
  for (const s of [-1, 1]) wall(16, HZ - .12, (z, y, j, w) => add(s * HX, y, z, Math.PI / 2, j, w), [], y => y < WALL ? HZ : HZ * (1 - (y - WALL) / (RIDGE - WALL)));
  for (const [hs, z] of [[wF, HZ], [wB, -HZ]]) for (const [a, b, c, d] of hs) { const y0 = c, y1 = d - .02; for (const x of [a + .04, b - .04]) beams.push({ p: V(x, (y0 + y1) / 2, z), rx: 0, s: V(.09, y1 - y0, .3), c: r() }); beams.push({ p: V((a + b) / 2, y1 + .0, z), rx: 0, s: V(b - a + .24, .1, .32), c: r() }); if (c) beams.push({ p: V((a + b) / 2, y0 + .02, z), rx: 0, s: V(b - a + .24, .09, .4), c: r() }); }
  const slope = Math.atan2(RIDGE - WALL, HZ + .02), run = Math.hypot(RIDGE - WALL, HZ) + .42;
  for (const s of [-1, 1]) for (let i = 0; i < 15; i++) for (let j = 0; j < 10; j++) { const d = (j + .5) / 10 * run, z = s * d * Math.cos(slope), y = RIDGE + .12 - d * Math.sin(slope); tiles.push({ p: V((i - 7) * .46 + (r() - .5) * .02, y + (r() - .5) * .015, z), rx: s * (slope - .05), s: V(.45, .07, run / 10 * 1.18), c: r() }); }
  for (let i = 0; i < 14; i++) tiles.push({ p: V((i - 6.5) * .5, RIDGE + .17, 0), rx: 0, s: V(.52, .13, .32), c: r() * .5 });
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const d = run / 2; beams.push({ p: V((i - 3) * .98, RIDGE - .02 - d * Math.sin(slope), s * d * Math.cos(slope)), rx: s * slope, s: V(.12, .14, run), c: r() }); }
  for (let i = 0; i < 7; i++) beams.push({ p: V((i - 3) * .98, WALL + .02, 0), rx: 0, s: V(.13, .16, HZ * 2), c: r() });
  const box = new T.BoxGeometry(1, 1, 1), g = new T.Group(), C = new T.Color(), make = (list, m, col) => { const o = new T.InstancedMesh(box, m, list.length); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; list.forEach((b, i) => o.setColorAt(i, col(b))); g.add(o); return { o, list }; };
  const main = new T.Color(TEAM[team].main), deep = new T.Color(TEAM[team].dark);
  const parts = [make(bricks, std(0xffffff, .95), b => C.setRGB(.62, .43, .3).lerp(new T.Color(.42, .24, .17), b.c * .9)), make(tiles, std(0xffffff, .55), b => C.copy(main).lerp(deep, .15 + b.c * .75)), make(beams, std(0xffffff, .9), b => C.setRGB(.26, .16, .09).lerp(new T.Color(.17, .1, .06), b.c))];
  // số phận từng mảnh: hướng bay, lúc rời chỗ, điểm chạm đất
  const O = V(.3, 1.1, .1), G = 9.8;
  parts.forEach(({ list }, kind) => list.forEach(b => {
    const d = b.p.clone().sub(O), l = d.length(); b.q0 = new T.Quaternion().setFromEuler(new T.Euler(b.rx || 0, b.ry || 0, 0)); b.keep = kind === 0 && b.p.y < .32 + 1.15 * Math.abs(Math.sin(b.p.x * 1.3 + b.p.z * 2.1 + 1)) * (Math.abs(b.p.x) > 1.6 || b.p.z < 0 ? 1.25 : .35);
    b.t0 = l * .024 + r() * .03; const sp = (kind === 1 ? 10.5 : kind === 2 ? 7 : 9.5) / (.55 + l * .28) * (.55 + r() * .85); b.v = d.normalize().multiplyScalar(sp).add(V((r() - .5) * 2.4, 1.6 + r() * 3.4, (r() - .5) * 2.4));
    const rest = Math.max(.05, Math.min(b.s.x, b.s.y, b.s.z) * .5 + r() * .06), h = b.p.y - rest; b.rest = rest; b.tl = (b.v.y + Math.sqrt(b.v.y * b.v.y + 2 * G * Math.max(0, h))) / G; b.vb = (b.v.y - G * b.tl) * -(.16 + r() * .16); b.tb = 2 * b.vb / G;
    for (let q = 0; q < 14; q++) { const k = (1 - Math.exp(-.32 * b.tl)) / .32 + .2, x = b.p.x + b.v.x * k, z = b.p.z + b.v.z * k; if (z > 5.1 && Math.abs(x) < 3.2) b.v.z *= .8; else break; }   // chừa chỗ cho cái mũ rơi xuống
    b.ax = V(r() - .5, r() - .5, r() - .5).normalize(); b.w = (4 + r() * 11) * (kind === 2 ? .5 : 1); b.end = new T.Quaternion().setFromEuler(new T.Euler((r() - .5) * .3, r() * 6.28, (r() - .5) * .3)); b.burn = r();
  }));
  const M4 = new T.Matrix4(), P = V(0, 0, 0), Q = new T.Quaternion(), S = V(1, 1, 1);
  g.step = e => {   // e < 0: còn nguyên
    for (const { o, list } of parts) { list.forEach((b, i) => {
      const t = e - b.t0; P.copy(b.p); Q.copy(b.q0); S.copy(b.s);
      if (t > 0 && !b.keep) {
        const f = Math.min(t, b.tl), D = .32, k = (1 - Math.exp(-D * f)) / D; P.x += b.v.x * k; P.z += b.v.z * k; P.y += b.v.y * f - 4.9 * f * f;
        if (t > b.tl) { const u = t - b.tl, vx = b.v.x * Math.exp(-D * b.tl) * .5, vz = b.v.z * Math.exp(-D * b.tl) * .5, s = (1 - Math.exp(-3.2 * u)) / 3.2; P.x += vx * s; P.z += vz * s; P.y = b.rest + (u < b.tb ? Math.max(0, b.vb * u - 4.9 * u * u) : 0); }
        const a = b.w * (f + Math.max(0, Math.min(t - b.tl, b.tb)) * .5); Q.premultiply(new T.Quaternion().setFromAxisAngle(b.ax, a)); if (t > b.tl) Q.slerp(b.end, ease((t - b.tl) / (b.tb + .12)));
      }
      o.setMatrixAt(i, M4.compose(P, Q, S));
    }); o.instanceMatrix.needsUpdate = true; }
  };
  return g;
}

function prism(w, h, d, m) { const s = new T.Shape(); s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(0, h); const g = new T.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2); return mesh(g, m); }

/* Tiếng của đoạn phim, tạo bằng WebAudio, đặt lịch một lần theo đúng mốc cắt cảnh */
function score(ac, out) {
  const T0 = ac.currentTime + .02, bus = ac.createGain(), all = []; bus.connect(out); const buf = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const env = (g, at, pts) => { g.gain.setValueAtTime(.0001, T0 + at); for (const [t, v] of pts) g.gain.linearRampToValueAtTime(Math.max(.0001, v), T0 + at + t); };
  const noise = (at, len, f0, f1, pts, type = 'lowpass', q = .7) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, T0 + at); f.frequency.exponentialRampToValueAtTime(f1, T0 + at + len); env(g, at, pts); s.connect(f).connect(g).connect(bus); s.start(T0 + at, Math.random() * 2); s.stop(T0 + at + len); all.push(s); };
  const tone = (at, len, f0, f1, pts, type = 'sine') => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, T0 + at); o.frequency.exponentialRampToValueAtTime(f1, T0 + at + len); env(g, at, pts); o.connect(g).connect(bus); o.start(T0 + at); o.stop(T0 + at + len); all.push(o); };
  noise(0, CUT.sky, 320, 420, [[.4, .05], [CUT.sky - .5, .05], [CUT.sky - .05, 0]]);
  for (let t = .3; t < CUT.hit - .1; t += t < CUT.face ? .82 : t < CUT.sky ? .5 : .34) { tone(t, .16, 62, 42, [[.012, .5], [.15, 0]]); tone(t + .17, .14, 54, 38, [[.012, .34], [.13, 0]]); }   // tim đập nhanh dần
  noise(1.35, 1.6, 420, 60, [[.02, .55], [.4, .22], [1.55, 0]]); tone(1.35, 1.1, 70, 30, [[.02, .5], [1.05, 0]]);
  tone(CUT.face, CUT.hit - CUT.face, 2300, 640, [[.5, .05], [1.2, .11], [CUT.hit - CUT.face - .06, .2], [CUT.hit - CUT.face - .01, 0]]); noise(CUT.sky, CUT.hit - CUT.sky, 700, 2600, [[.2, .14], [1.1, .3], [1.19, 0]], 'bandpass', .8);
  noise(CUT.hit, 4.5, 5200, 55, [[.006, 1.1], [.18, .8], [1.1, .4], [4.4, 0]]); tone(CUT.hit, 2.4, 96, 21, [[.008, 1.1], [.5, .75], [2.3, 0]]); tone(CUT.hit, .3, 190, 40, [[.004, .8], [.28, 0]], 'triangle');
  for (let i = 0; i < 26; i++) { const t = CUT.hit + 1.2 + Math.random() * 2.1, v = .05 + Math.random() * .13; noise(t, .13, 500 + Math.random() * 1900, 160, [[.004, v], [.12, 0]], 'bandpass', 2); }   // gạch ngói rơi
  noise(CUT.hit + 1, CUT.end - CUT.hit - 1, 900, 700, [[.8, .09], [4, .08], [CUT.end - CUT.hit - 1.1, 0]], 'bandpass', .5); for (let i = 0; i < 46; i++) noise(CUT.hit + 1.4 + Math.random() * 4.4, .03, 2600 + Math.random() * 3000, 1500, [[.002, .04 + Math.random() * .1], [.028, 0]], 'bandpass', 3);
  for (const [f, v] of [[110, .1], [164.8, .07], [196, .055]]) tone(CUT.relic, CUT.end - CUT.relic, f, f * .995, [[.7, v], [2.2, v], [3.1, 0]], 'triangle');
  return () => { bus.gain.cancelScheduledValues(0); bus.gain.setTargetAtTime(0, ac.currentTime, .05); setTimeout(() => { all.forEach(n => { try { n.stop(); } catch (e) { /* đã dừng */ } }); bus.disconnect(); }, 300); };
}

export class Scene {
  constructor(host) {
    this.host = host; host.classList.add('ctc-scene');
    host.innerHTML = '<canvas></canvas><div class="s-flash"></div><div class="s-bars"><i></i><i></i></div><div class="s-tags"></div><div class="s-low"></div><div class="s-end"></div>';
    const R = this.R = new T.WebGLRenderer({ canvas: host.querySelector('canvas'), antialias: false, powerPreference: 'high-performance' });
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
    this.noise = noiseTexture(); this.cam = new T.PerspectiveCamera(40, 16 / 9, .05, 160); this.world = new T.Scene(); this.build();
    this.comp = new EffectComposer(R, new T.WebGLRenderTarget(16, 16, { type: T.HalfFloatType, samples: 4 })); this.comp.addPass(new RenderPass(this.world, this.cam)); this.bloom = new UnrealBloomPass(new T.Vector2(16, 16), .5, .65, 1); this.comp.addPass(this.bloom); this.comp.addPass(new OutputPass());
    this.film = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 }, k: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D tDiffuse;uniform float t,k;varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+t*7.)*43758.5);}void main(){vec2 d=v-.5;float r=dot(d,d);vec2 o=d*r*(.012+k*.05);vec3 c=vec3(texture2D(tDiffuse,v+o).r,texture2D(tDiffuse,v).g,texture2D(tDiffuse,v-o).b);c*=1.-r*.95;c+=(h(gl_FragCoord.xy)-.5)*.035;gl_FragColor=vec4(c,1.);}' }); this.comp.addPass(this.film);
    this.ro = new ResizeObserver(() => { this.size(); if (!this.raf && this.t != null) this.seek(this.t); }); this.ro.observe(host); this.size();
  }
  size() { const w = Math.max(2, this.host.clientWidth), h = Math.max(2, this.host.clientHeight), k = Math.min(devicePixelRatio || 1, 2, 2200 / w); this.R.setPixelRatio(k); this.R.setSize(w, h, false); this.comp.setPixelRatio(k); this.comp.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  build() {
    const w = this.world, r = rng(5); w.fog = new T.FogExp2(0x2b3350, .017);
    w.add(mesh(new T.SphereGeometry(120, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', uniforms: { nz: { value: this.noise } }, fragmentShader: 'uniform sampler2D nz;varying vec3 d;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(vec3(.62,.25,.14),vec3(.2,.13,.27),smoothstep(-.02,.17,y));c=mix(c,vec3(.022,.04,.11),smoothstep(.1,.55,y));vec2 u=n.xz/(max(y,.0)+.22);float q=texture2D(nz,u*.05).r*.65+texture2D(nz,u*.13).r*.35;c=mix(c,vec3(.34,.2,.24)*(.35+.65*(1.-y)),smoothstep(.5,.75,q)*.6*smoothstep(0.,.12,y));vec2 s=fract(u*13.)-.5;vec2 i=floor(u*13.);float z=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5);c+=step(.93,z)*smoothstep(.1,.0,length(s))*smoothstep(.25,.6,y)*(1.-smoothstep(.45,.6,q));float m=dot(n,normalize(vec3(-.55,.42,-.72)));c+=vec3(.9,.92,1.)*smoothstep(.9985,.9989,m)*1.3+vec3(.2,.24,.36)*pow(max(m,0.),60.)*.5;gl_FragColor=vec4(c,1.);}' })));
    const gg = new T.PlaneGeometry(340, 340, 190, 190), gp = gg.attributes.position, gc = new Float32Array(gp.count * 3); for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = -gp.getY(i), n = Math.sin(x * .7 + Math.sin(y * .5) * 2) * .5 + Math.sin(y * .9 + x * .2) * .5, d = Math.hypot(x, y), path = 1 - ease((Math.abs(x + Math.sin(y * .25) * .8) - .7) / .9), f = r(); gp.setZ(i, d > 9 ? ease((d - 9) / 30) * (Math.sin(x * .13) + Math.cos(y * .11) + 1.2) * 1.5 : 0); gc.set([mix(.16, .36, path) + f * .04 + n * .015, mix(.2, .27, path) + f * .035 + n * .02, mix(.09, .17, path) + f * .02], i * 3); }
    gg.setAttribute('color', new T.BufferAttribute(gc, 3)); gg.computeVertexNormals(); const bump = this.noise.clone(); bump.repeat.set(90, 90); bump.needsUpdate = true; const gr = mesh(gg, new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, bumpMap: bump, bumpScale: 2.2 })); gr.rotation.x = -Math.PI / 2; gr.castShadow = false; w.add(gr);
    const grass = new T.InstancedMesh(new T.ConeGeometry(.018, .2, 3), std(0x4a5f28, 1), 3200), m4 = new T.Matrix4(); for (let i = 0; i < 3200; i++) { const a = r() * 6.28, d = 3.6 + Math.sqrt(r()) * 13, x = Math.cos(a) * d, z = Math.sin(a) * d, on = Math.abs(x + Math.sin(z * .25) * .8) < 1; m4.compose(V(x, on ? -1 : .07, z), new T.Quaternion().setFromEuler(new T.Euler((r() - .5) * .7, r() * 6, (r() - .5) * .7)), V(1, .6 + r() * 1.1, 1)); grass.setMatrixAt(i, m4); } grass.receiveShadow = true; w.add(grass);
    this.moon = new T.DirectionalLight(0xa9bff5, 1.5); this.moon.position.set(-9, 13, 6); this.moon.castShadow = true; Object.assign(this.moon.shadow, { bias: -.0006, normalBias: .03 }); this.moon.shadow.mapSize.set(2048, 2048); Object.assign(this.moon.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 45 }); w.add(this.moon); this.hemi = new T.HemisphereLight(0x5870b0, 0x4a3626, .75); w.add(this.hemi);
    this.lamp = new T.PointLight(0xffa24a, 14, 11, 1.7); this.lamp.castShadow = true; this.lamp.shadow.mapSize.set(1024, 1024); this.lamp.shadow.bias = -.003; this.lamp.shadow.normalBias = .03; this.lamp.shadow.camera.near = .12; w.add(this.lamp);
    this.fill = new T.PointLight(0xffc890, 0, 9, 1.4); w.add(this.fill);
    this.boom = new T.PointLight(0xff8a35, 0, 60, 1.5); w.add(this.boom); this.glow = new T.PointLight(0xff7a2a, 0, 16, 1.6); w.add(this.glow);
    this.puffs = new Puffs(this.noise); w.add(this.puffs.mesh);
    this.sparks = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: new T.Color(9, 3.2, .7) }), 260); this.sparks.frustumCulled = false; w.add(this.sparks);
    const sr = rng(21); this.sp = Array.from({ length: 260 }, () => { const a = sr() * 6.283, e = sr() * 1.35, s = 5 + sr() * 15; return { v: V(Math.cos(a) * Math.cos(e) * s, Math.sin(e) * s * .9 + 1, Math.sin(a) * Math.cos(e) * s), l: .5 + sr() * 1.7, r: .012 + sr() * .02 }; });
    this.bomb = new T.Group(); const ol = std(0x74864e, .38, { metalness: .05 }), pts = [[0, -1], [.1, -.97], [.24, -.78], [.32, -.45], [.33, 0], [.3, .35], [.18, .75], [.1, .98]].map(p => new T.Vector2(...p)); this.bomb.add(mesh(new T.LatheGeometry(pts, 40), ol)); this.bomb.add(mesh(new T.CylinderGeometry(.334, .334, .1, 40), std(0xffc21a, .5), 0, -.12, 0), mesh(new T.CylinderGeometry(.329, .333, .05, 40), std(0xffc21a, .5), 0, .06, 0), mesh(new T.CylinderGeometry(.29, .29, .2, 32, 1, true), std(0x3a4528, .5, { side: T.DoubleSide, metalness: .4 }), 0, 1.02, 0)); for (let i = 0; i < 4; i++) { const f = mesh(new T.BoxGeometry(.62, .42, .022), ol, 0, .92, 0); f.rotation.y = i * Math.PI / 4; if (i % 2 === 0) this.bomb.add(f); } w.add(this.bomb);
    this.rnd = r;
  }
  setup(o) {
    this.stop(); if (this.set) { this.world.remove(this.set); this.set.traverse(x => { if (x.geometry) x.geometry.dispose(); }); }
    const g = this.set = new T.Group(), team = o.team, foe = team === 'a' ? 'b' : 'a', r = rng(31); this.o = o; this.world.add(g);
    this.home = house(team); g.add(this.home);
    // làng xung quanh
    for (const [x, z, s, ry] of [[-11, -7, 1, .3], [10.5, -8, 1.15, -.35], [-15, 5, .9, 1.2], [16, 3, 1, -1.1], [1, -17, 1.2, .1], [-20, -16, 1.3, .4], [19, -19, 1.2, -.4]]) { const h = new T.Group(); h.add(mesh(new T.BoxGeometry(5, 2.6, 4), std(0xa58463, .95), 0, 1.3, 0)); const rf = prism(5.7, 1.8, 4.9, std(TEAM[team].dark, .7)); rf.position.y = 2.55; h.add(rf); for (const wx of [-1.4, 1.4]) h.add(mesh(new T.PlaneGeometry(.75, .8), new T.MeshBasicMaterial({ color: new T.Color(1.9, 1., .35) }), wx, 1.35, 2.02)); h.position.set(x, .1, z); h.scale.setScalar(s); h.rotation.y = ry; g.add(h); }
    for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = 9.5 + r() * 26, x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x) < 4.5 && z > 0) continue; const t = new T.Group(), s = .8 + r() * .9, lf = std(new T.Color().setHSL(.27 + r() * .05, .35, .14 + r() * .06), 1, { flatShading: true }); t.add(mesh(new T.CylinderGeometry(.13, .2, 1.4, 8), std(0x3b2817), 0, .7, 0)); for (const [y, q, X, Z] of [[1.9, 1.05, 0, 0], [2.6, .8, .3, .1], [2.2, .75, -.5, .3]]) { const b = mesh(new T.IcosahedronGeometry(q, 1), lf, X, y, Z); b.rotation.set(r() * 3, r() * 3, 0); t.add(b); } t.position.set(x, 0, z); t.scale.setScalar(s); g.add(t); }
    for (let i = 0; i < 15; i++) for (const s of [-1, 1]) { if (i < 1) continue; const p = mesh(new T.BoxGeometry(.13, .85 + r() * .12, .05), std(0x6b4a2c, .95), s * (1.75 + i * .42), .4, 5); p.rotation.z = (r() - .5) * .09; g.add(p); }
    for (const s of [-1, 1]) g.add(mesh(new T.BoxGeometry(6, .09, .05), std(0x5b3d24), s * 4.95, .55, 4.95));
    // đồ trong nhà: biến mất cùng ngôi nhà
    const inn = this.inn = new T.Group(); g.add(inn); const wd = std(0x77512f, .9), dk = std(0x4b311c, .9);
    inn.add(mesh(new T.BoxGeometry(HX * 2, .04, HZ * 2), std(0x5b3f29, .95), 0, .02, 0)); for (let i = 0; i < 11; i++) inn.add(mesh(new T.BoxGeometry(.02, .045, HZ * 2), std(0x2c1c11), -2.7 + i * .54, .022, 0));
    const crate = (x, y, z, s, ry) => { const c = new T.Group(); c.add(mesh(new T.BoxGeometry(s, s, s), wd)); for (const k of [-1, 1]) for (const j of [-1, 1]) c.add(mesh(new T.BoxGeometry(s * 1.04, s * .13, s * .13), dk, 0, k * s * .44, j * s * .46), mesh(new T.BoxGeometry(s * .13, s * 1.04, s * .13), dk, k * s * .46, 0, j * s * .46)); c.position.set(x, y + s / 2 + .04, z); c.rotation.y = ry; inn.add(c); };
    crate(-2.3, 0, -1.95, .8, .1); crate(-2.35, .8, -1.95, .58, .5); crate(2.35, 0, -1.8, .85, -.2); crate(2.4, 0, -.7, .6, .3);
    const bag = new T.CapsuleGeometry(.15, .34, 6, 14).rotateZ(Math.PI / 2).scale(1, .72, 1.15), bm = std(0xa08a5e, 1); for (let j = 0; j < 3; j++) for (let i = 0; i < 4 - j; i++) { const b = mesh(bag, bm, .95 + i * .5 + j * .25, .14 + j * .2, .75 + (r() - .5) * .05); b.rotation.y = (r() - .5) * .2; inn.add(b); }
    const map = mesh(new T.PlaneGeometry(1.2, .8), std(0xd9c79a, .95), -.75, 1.62, -HZ + .14); map.rotation.z = .03; inn.add(map); for (let i = 0; i < 5; i++) inn.add(mesh(new T.PlaneGeometry(.09, .09), std(i % 2 ? TEAM[foe].main : TEAM[team].main), -1.15 + i * .2, 1.5 + Math.sin(i * 2) * .18, -HZ + .15));
    this.hang = new T.Group(); this.hang.position.set(-.15, WALL - .05, -.2); const lm = std(0x33302c, .4, { metalness: .7 }); this.hang.add(mesh(new T.CylinderGeometry(.008, .008, .62, 6), lm, 0, -.31, 0), mesh(new T.ConeGeometry(.17, .11, 20), lm, 0, -.62, 0)); const bulb = mesh(new T.SphereGeometry(.075, 16, 14), new T.MeshBasicMaterial({ color: new T.Color(7, 3.4, 1.1) }), 0, -.75, 0); bulb.castShadow = false; this.hang.add(bulb); this.hang.children.forEach(c => { c.castShadow = false; }); inn.add(this.hang);
    const win = new T.MeshBasicMaterial({ color: new T.Color(1.7, .85, .3), transparent: true, opacity: .5, side: T.DoubleSide }); this.panes = [[-1.85, 1.4], [1.85, 1.4]].map(([x, y]) => { const p = mesh(new T.PlaneGeometry(.9, 1.05), win, x, y, HZ - .02); p.castShadow = p.receiveShadow = false; g.add(p); return p; });
    // lính
    const n = Math.min(4, o.units.length), gap = n > 2 ? .86 : 1; this.men = o.units.slice(0, n).map((u, i) => { const s = soldier(team, u.leader, i * 1.7); s.home = V(-.75 + (i - (n - 1) / 2) * gap, .04, -1.45 + (i % 2) * .22); s.position.copy(s.home); s.rotation.y = .32 - i * .12; inn.add(s); return s; });
    this.relic = o.units.slice(0, n).map((u, i) => { const h = helmet(team, u.leader), x = (i - (n - 1) / 2) * 1.05 - .15, z = 7.15 - (i % 2) * .4 - (u.leader && n === 1 ? .9 : 0); h.scale.setScalar(1.05); g.add(h); return { h, x, z, y: u.leader ? -.035 : .05, tilt: u.leader ? .05 : (i % 2 ? -.42 : .38), seed: i }; });
    // nền cháy đen
    const sc = new T.Mesh(new T.CircleGeometry(6.4, 48), new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, uniforms: { nz: { value: this.noise }, k: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D nz;uniform float k;varying vec2 v;void main(){float r=length(v)/6.4,n=texture2D(nz,v*.06).r*.6+texture2D(nz,v*.2).r*.4;float a=smoothstep(1.,.35,r+(n-.5)*.9);float e=smoothstep(.62,.72,texture2D(nz,v*.33).r)*smoothstep(.7,.2,r);gl_FragColor=vec4(vec3(.018,.014,.012)+vec3(1.6,.35,.04)*e*.6,a*.9*k);}' })); sc.rotation.x = -Math.PI / 2; sc.position.y = .015; g.add(sc); this.scorch = sc;
    // hạt khói lửa định sẵn
    const q = rng(77), P = this.fx = [], put = (k, f) => { for (let i = 0; i < k; i++) P.push({ rot: q() * 6.28, spin: (q() - .5) * .7, seed: q(), ...f(i, q) }); };
    const dirs = () => { const a = q() * 6.283, e = Math.asin(q()); return V(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)); };
    put(74, () => { const d = dirs(), s = 3 + q() * 9.5; return { t0: q() * .05, life: 1.1 + q() * 1.5, p: V(.2 + d.x * .5, 1.2 + d.y * .6, d.z * .5), v: d.multiplyScalar(s), drag: 3.1, rise: 1 + q() * 1.5, r0: .75, r1: 1.7 + q() * 1.5, heat: 1.55 + q() * .7, cool: 1.5, c: [.13, .12, .12], al: .95 }; });   // cầu lửa
    put(40, i => { const a = i / 40 * 6.283; return { t0: .02 + q() * .05, life: 1.6 + q() * 1.4, p: V(Math.cos(a) * 1.5, .3, Math.sin(a) * 1.5), v: V(Math.cos(a) * (9 + q() * 7), .5 + q(), Math.sin(a) * (9 + q() * 7)), drag: 2.4, rise: .3, r0: .6, r1: 1.9 + q(), heat: 0, cool: 1, c: [.62, .5, .38], al: .62 }; });   // vành bụi
    put(78, i => ({ t0: .35 + i * .045 + q() * .1, life: 3.2 + q() * 2, p: V((q() - .5) * 2.6, .7 + q() * .8, (q() - .5) * 2 - .3), v: V((q() - .5) * 1.4 + .5, 2.2 + q() * 1.6, (q() - .5) * 1), drag: .45, rise: .5, r0: .7, r1: 2.3 + q() * 1.5, heat: i < 34 ? .75 * (1 - i / 34) : 0, cool: 3.2, c: [.12, .115, .12], al: .8 }));   // cột khói
    for (const [x, z, s] of [[-1.5, -.6, 1], [.7, -.9, 1.25], [1.8, .3, .85], [-.3, .5, .8], [-2.3, 1, .6], [2.5, -1.7, .8]]) put(24, i => ({ loop: 1, t0: .5 + i / 24 * 1.05, every: 1.05, life: 1.05, p: V(x + (q() - .5) * .75 * s, .2, z + (q() - .5) * .5 * s), v: V((q() - .5) * .35, 1.5 + q() * .9, 0), drag: .5, rise: .9, r0: .42 * s, r1: .16, heat: 1.25 + q() * .3, cool: .75, c: [.09, .08, .08], al: .78 }));   // lửa cháy trong đống đổ nát
    this.dustIn = Array.from({ length: 46 }, () => ({ x: -2.6 + q() * 5, z: -2 + q() * 3.4, t: q(), s: q(), a: q() * 6 }));
    // chữ
    const $ = s => this.host.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), dn = 'Đội ' + team.toUpperCase(), names = o.units.map(u => esc(u.name)), more = o.units.length - n; this.host.style.setProperty('--sc', TEAM[team].css); this.host.style.setProperty('--fs', [16, 16, 12, 10.5, 8.5][n] + 'cqh');
    $('.s-tags').innerHTML = o.units.slice(0, n).map(u => `<b>${esc(u.name)}</b>`).join(''); this.tags = [...$('.s-tags').children];
    $('.s-low').innerHTML = `<b>${names.slice(0, 4).join(', ')}${more > 0 ? ' và ' + more + ' người nữa' : ''}</b><span>${o.units.length > 1 ? 'Quân ' + dn.toLowerCase().replace(/ ./, x => x.toUpperCase()) : o.units[0].leader ? 'Thủ lĩnh ' + 'đội ' + team.toUpperCase() : 'Lính đội ' + team.toUpperCase()}</span>`;
    $('.s-end').innerHTML = `<b>${names.slice(0, 4).join(', ')}${more > 0 ? ' và ' + more + ' người nữa' : ''}</b><span>đã bị loại</span><small>${dn} ${o.left ? 'còn ' + o.left + ' quân' : 'không còn ai'}</small>`;
    this.low = $('.s-low'); this.fin = $('.s-end'); this.flash = $('.s-flash'); this.bars = $('.s-tags');
  }
  camera(t) {
    const c = this.cam, n = this.men.length, wide = (n - 1) * .33; let p, l, f = 40, sh = .012;
    if (t < CUT.face) { const u = ease(t / CUT.face); p = V(mix(1.75, 1.0, u) + wide * .4, mix(1.75, 1.32, u), mix(2.05, 1.15, u) + wide * .35); l = V(mix(-.55, -.72, u), mix(.95, .86, u), -1.35); f = 50; const k = t - 1.35; if (k > 0) sh += .06 * Math.exp(-k * 3.2); }
    else if (t < CUT.sky) { const u = (t - CUT.face) / (CUT.sky - CUT.face); p = V(mix(.28, .14, u) + wide * .55, mix(1.0, .92, u), mix(.42, .2, u) + wide * 1.05); l = V(-.74, mix(.93, 1.0, u), -1.4); f = 40; sh = .012 + u * .022; }
    else if (t < CUT.hit - .32) { const u = (t - CUT.sky) / (CUT.hit - .32 - CUT.sky), b = this.bomb.position; p = V(b.x - mix(2.3, 1.5, u), b.y + mix(1.5, 2.6, u), b.z + mix(2.5, 2.1, u)); l = V(b.x + .5, b.y - mix(1.7, 2.6, u), b.z + mix(-.2, .15, u)); f = 54; sh = .03; }
    else if (t < CUT.relic) { const e = t - CUT.hit, u = ease((e + .32) / 3.2); p = V(mix(3.9, 4.7, u), mix(1.1, 1.55, u), mix(11.6, 12.9, u)); l = V(mix(.1, .3, u), mix(2.5, 2.2, u), 0); f = 43; sh = e > 0 ? .012 + .34 * Math.exp(-e * 2.1) : .008; }
    else { const u = ease((t - CUT.relic) / (CUT.end - CUT.relic)); p = V(mix(1.0, .5, u) + wide * .5, mix(.62, .5, u), mix(10.5, 9.9, u) + wide * 1.4); l = V(-.1, mix(1.0, 1.1, u), 5.5); f = 40; sh = .006; }
    const s = t * 9; c.position.copy(p).add(V(wob(s, 1) * sh, wob(s, 4) * sh, wob(s, 8) * sh * .6)); c.up.set(wob(s, 6) * sh * .35, 1, 0); if (Math.abs(c.fov - f) > .01) { c.fov = f; c.updateProjectionMatrix(); } c.lookAt(l); c.updateMatrixWorld();
  }
  seek(t) {
    this.t = t = clamp(t, 0, CUT.end); const e = blastTime(t), dead = e >= 0, room = t < CUT.sky, relic = t >= CUT.relic, list = [];
    // người và đèn trong nhà
    const scare = t < 1.35 ? .12 : t < CUT.face ? .45 : mix(.6, 1, ease((t - CUT.face) / .5)), up = ease((t - CUT.face - .1) / .45), look = t < CUT.face ? wob(t * .9, 2) * .9 * (1 - up) : .1 * (1 - up);
    this.men.forEach((m, i) => m.pose(t, scare, clamp(look * (i % 2 ? -1 : 1), -1, 1), up)); this.inn.visible = e < .05; this.panes.forEach(p => { p.visible = !room && e < .02; });
    const sw = Math.sin(t * 2.6) * (.07 + .3 * Math.exp(-Math.max(0, t - 1.35) * .7) * (t > 1.35 ? 1 : 0)); this.hang.rotation.set(sw * .5, 0, sw); const lp = V(0, -.8, 0).applyEuler(this.hang.rotation).add(this.hang.position), dip = t > 1.35 && t < 1.75 ? .35 + .65 * Math.abs(Math.sin(t * 46)) : 1; this.lamp.position.copy(lp); this.lamp.intensity = dead ? 0 : (room ? 11 : 10) * dip * (1 + Math.sin(t * 23) * .03);
    this.home.step(e);
    // bom
    const fall = span(t, CUT.sky, CUT.hit); this.bomb.visible = t >= CUT.sky && !dead; const by = t < CUT.hit - .32 ? mix(31, 11.5, Math.pow(span(t, CUT.sky, CUT.hit - .32), 1.25)) : mix(11.5, 2.6, span(t, CUT.hit - .32, CUT.hit)); this.bomb.position.set(mix(-1.2, .3, fall), by, mix(-1, .1, fall)); this.bomb.rotation.set(Math.sin(t * 9) * .05 - .08, t * 2.2, Math.sin(t * 7) * .05 + .07);
    // ánh lửa
    const fl = dead ? 1 : 0, ex = dead ? Math.exp(-e * 3.4) : 0, fk = .82 + .18 * Math.sin(t * 19) * Math.sin(t * 7.3); this.boom.position.set(.3, 2.4 + e * 1.5, .8); this.boom.intensity = fl * ex * 300; this.glow.position.set(.4, 1.1, .7); this.glow.intensity = fl * span(e, .2, 1) * 38 * fk;
    this.puffs.mat.uniforms.fire.value.set(.3, 1.2, .2); this.puffs.mat.uniforms.fireI.value = fl * (ex * 4 + 1.1 * fk * span(e, .2, .8)); this.scorch.material.uniforms.k.value = span(e, .03, .3); this.moon.intensity = 1.5; this.hemi.intensity = room ? .5 : t < CUT.hit - .32 ? 1.5 : .8; this.fill.intensity = room ? 1.9 : 0; this.fill.position.copy(this.cam.position).add(V(-.2, .35, -.3));
    this.camera(t);
    // khói lửa
    if (dead) for (const p of this.fx) {
      let a = e - p.t0; if (a < 0) continue; if (p.loop) a = a % p.every; if (a > p.life) continue; const u = a / p.life, k = (1 - Math.exp(-p.drag * a)) / p.drag, heat = p.heat * Math.exp(-u * p.cool * 1.6) - u * .25 * (p.heat ? 1 : 0);
      list.push({ x: p.p.x + p.v.x * k, y: Math.max(.05, p.p.y + p.v.y * k + p.rise * a * (p.loop ? 1 : .9)), w: p.p.z + p.v.z * k, r: mix(p.r0, p.r1, 1 - Math.pow(1 - u, 2.2)), rot: p.rot + p.spin * a, seed: p.seed, u, heat: Math.max(0, heat), c: p.c, al: p.al * Math.min(1, a / .04) * Math.pow(1 - u, p.loop ? .6 : 1.15) * (relic && !p.loop ? .75 : 1) });
    }
    if (room) for (const d of this.dustIn) { const s0 = 1.38 + d.t * .35, a = t - s0; if (a < 0 || a > 1.6) continue; list.push({ x: d.x + Math.sin(a * 2 + d.a) * .05, y: WALL - .1 - a * (.75 + d.s * .6), w: d.z, r: .1 + a * .22, rot: d.a + a, seed: d.s, u: a / 1.6, heat: 0, c: [.8, .66, .48], al: .3 * (1 - a / 1.6) }); }
    this.puffs.mat.uniforms.amb.value.setRGB(...(room ? [.75, .5, .28] : [.2, .22, .32])); this.puffs.draw(list, this.cam);
    // tia lửa
    const M = new T.Matrix4(), q = new T.Quaternion(), up3 = V(0, 0, 1); this.sparks.visible = dead; if (dead) this.sp.forEach((s, i) => { const a = e, k = (1 - Math.exp(-1.1 * a)) / 1.1, on = a < s.l, v = V(s.v.x * Math.exp(-1.1 * a), s.v.y * Math.exp(-1.1 * a) - 7 * a, s.v.z * Math.exp(-1.1 * a)), y = 1.4 + s.v.y * k - 3.5 * a * a; if (!on || y < 0) M.makeScale(0, 0, 0); else { const l = v.length(); M.compose(V(.3 + s.v.x * k, y, .1 + s.v.z * k), q.setFromUnitVectors(up3, v.normalize()), V(s.r * (1 - a / s.l * .6), s.r * (1 - a / s.l * .6), .06 + l * .032)); } this.sparks.setMatrixAt(i, M); }); this.sparks.instanceMatrix.needsUpdate = true;
    // mũ lăn tới trước ống kính
    for (const r of this.relic) { r.h.visible = dead; if (!dead) continue; const T1 = 1.55 + r.seed * .13, u = clamp(e / T1), z0 = -1, b = e - T1; let y = 1 + u * 9.6 * (1 - u) * 1.05 + (r.y - 1) * u, roll = (1 - u) * 13; if (b > 0) { y = r.y + Math.abs(Math.sin(b * 6.4)) * .5 * Math.exp(-b * 3.4); roll = Math.sin(b * 8.5) * .5 * Math.exp(-b * 2.2); } r.h.position.set(mix(-.6, r.x, u), y, mix(z0, r.z, u) + (b > 0 ? (1 - Math.exp(-b * 3)) * .22 : 0)); r.h.rotation.set(roll, .4 + r.seed + (b > 0 ? (1 - Math.exp(-b * 1.6)) * .5 : 0) - r.seed * .8, r.tilt + roll * .25); }
    // chữ và ánh chớp
    const w = this.host.clientWidth, h = this.host.clientHeight; this.tags.forEach((el, i) => { const p = this.men[i].home.clone().add(V(0, 1.78, .05)).project(this.cam), up1 = this.men.length > 2 && i % 2 ? h * .085 : 0; el.style.opacity = span(t, .25, .6) * (1 - span(t, CUT.face - .2, CUT.face)); el.style.transform = `translate(${((p.x + 1) / 2 * w).toFixed(1)}px,${((1 - p.y) / 2 * h - up1).toFixed(1)}px) translate(-50%,-100%)`; });
    const lo = span(t, .5, .95) * (1 - span(t, CUT.face - .25, CUT.face)); this.low.style.opacity = lo; this.low.style.transform = `translateX(${(1 - ease(lo)) * -30}px)`; const fi = span(t, CUT.relic + .45, CUT.relic + .95); this.fin.style.opacity = fi; this.fin.style.transform = `scale(${mix(1.14, 1, ease(fi))})`;
    const cut = [CUT.face, CUT.sky, CUT.relic].reduce((m, c) => Math.max(m, t >= c ? 1 - (t - c) / .12 : 0), 0); this.flash.style.opacity = dead && t - CUT.hit < .5 ? Math.max(0, 1 - (t - CUT.hit) / .38) : 0; this.flash.style.background = '#fff4dc'; if (t > CUT.end - .45) { this.flash.style.background = '#000'; this.flash.style.opacity = span(t, CUT.end - .45, CUT.end); } if (cut > 0 && !dead) { this.flash.style.background = '#000'; this.flash.style.opacity = cut * .55; }
    this.film.uniforms.t.value = t % 10; this.film.uniforms.k.value = dead ? Math.exp(-(t - CUT.hit) * 3) : 0; this.bloom.strength = room ? .3 : .34; this.comp.render();
  }
  warm() { this.seek(CUT.hit + 1.6); this.seek(0); }   // biên dịch sẵn để lúc phát không khựng
  play(done, sound) { this.stop(); const s = performance.now(), go = n => { const t = (n - s) / 1000; this.seek(Math.max(0, t)); if (t >= CUT.end) { this.raf = 0; if (done) done(); } else this.raf = requestAnimationFrame(go); }; this.raf = requestAnimationFrame(go); if (sound) this.hush = score(sound.ac, sound.out); }
  stop() { if (this.hush) { this.hush(); this.hush = null; } if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; }
  dispose() { this.stop(); this.ro.disconnect(); this.R.dispose(); this.host.innerHTML = ''; }
}
(globalThis.CTC = globalThis.CTC || {}).Scene = Scene; globalThis.CTC.SCENE_CUT = CUT;
