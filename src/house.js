/* Ngôi nhà: tường gạch, vữa, kèo và ngói rời từng viên để lúc nổ văng thật */
import * as T from 'three';
import { surf } from './surf.js';
import { V, clamp, mix, ease, rng, mesh, TEAM } from './util.js';
export const HX = 3, HZ = 2.5, WALL = 2.66, RIDGE = 4.35;
export function house(team, keepGap = 3.2) {
  const r = rng(11), bricks = [], tiles = [], beams = [], bits = [], bh = .133, bl = .34, bt = .2;
  const wF = [[-.55, .55, 0, 2.13], [-2.35, -1.35, .8, 2.13], [1.35, 2.35, .8, 2.13]], wB = [[.5, 1.7, .8, 2.13]], nr = 20;
  const add = (x, y, z, ry, w) => bricks.push({ p: V(x + (r() - .5) * .006, y, z + (r() - .5) * .012), ry: ry + (r() - .5) * .012, s: V(w - .014, bh - .013, bt), c: r(), c2: r() });
  const wall = (n, len, put, holes, top) => { for (let j = 0; j < n; j++) { const y = (j + .5) * bh, L = top ? Math.min(len, top(y)) : len; if (L < .1) continue; for (let x = -len - (j % 2 ? bl / 2 : 0); x < len; x += bl) { let seg = [[Math.max(-L, x), Math.min(L, x + bl)]]; for (const [a, b, c, d] of holes) if (y > c && y < d) seg = seg.flatMap(([u, v]) => b <= u || a >= v ? [[u, v]] : [[u, a], [b, v]]); for (const [u, v] of seg) if (v - u > .05) put((u + v) / 2, y, v - u); } } };
  wall(nr, HX, (x, y, w) => add(x, y, HZ, 0, w), wF); wall(nr, HX, (x, y, w) => add(x, y, -HZ, 0, w), wB);
  for (const s of [-1, 1]) wall(32, HZ - .1, (z, y, w) => add(s * HX, y, z, Math.PI / 2, w), [], y => y < WALL ? HZ : HZ * (1 - (y - WALL) / (RIDGE - WALL)));
  for (const [hs, z] of [[wF, HZ], [wB, -HZ]]) for (const [a, b, c, d] of hs) { const y0 = c, y1 = d - .02; for (const x of [a + .04, b - .04]) beams.push({ p: V(x, (y0 + y1) / 2, z), rx: Math.PI / 2, s: V(.085, .26, y1 - y0), c: r() }); beams.push({ p: V((a + b) / 2, y1, z), ry: Math.PI / 2, s: V(.29, .1, b - a + .24), c: r() }); if (c) beams.push({ p: V((a + b) / 2, y0 + .02, z), ry: Math.PI / 2, s: V(.36, .07, b - a + .2), c: r() }); if (c) { beams.push({ p: V((a + b) / 2, (y0 + y1) / 2, z), rx: Math.PI / 2, s: V(.035, .05, y1 - y0), c: r() }, { p: V((a + b) / 2, (y0 + y1) / 2 + .12, z), ry: Math.PI / 2, s: V(.05, .035, b - a), c: r() }); } }
  const slope = Math.atan2(RIDGE - WALL, HZ + .02), run = Math.hypot(RIDGE - WALL, HZ) + .42;
  for (const s of [-1, 1]) for (let i = 0; i < 24; i++) for (let j = 0; j < 14; j++) { const d = (j + .5) / 14 * run, z = s * d * Math.cos(slope), y = RIDGE + .12 - d * Math.sin(slope); tiles.push({ p: V((i - 11.5) * .285 + (r() - .5) * .012, y + (r() - .5) * .014, z), rx: s * (slope - .07), ry: (r() - .5) * .03, s: V(.278, .035, run / 14 * 1.3), c: r() }); }
  for (let i = 0; i < 18; i++) tiles.push({ p: V((i - 8.5) * .39, RIDGE + .16, 0), rx: 0, s: V(.4, .1, .26), c: r() * .5 });
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const d = run / 2; beams.push({ p: V((i - 3) * .98, RIDGE - .02 - d * Math.sin(slope), s * d * Math.cos(slope)), rx: s * slope, s: V(.11, .14, run), c: r() }); }
  for (let i = 0; i < 7; i++) beams.push({ p: V((i - 3) * .98, WALL + .02, 0), rx: 0, s: V(.13, .16, HZ * 2), c: r() });
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const d = (i + .5) / 9 * run; beams.push({ p: V(0, RIDGE + .055 - d * Math.sin(slope), s * d * Math.cos(slope)), ry: Math.PI / 2, s: V(.05, .03, HX * 2.2), c: r() }); }
  for (let i = 0; i < 900; i++) { const f = r(), w = i % 4, q = .018 + r() * r() * .085; bits.push({ p: w < 2 ? V((w ? 1 : -1) * HX, r() * 2.6, (r() - .5) * 5) : V((r() - .5) * 6, r() * (w > 2 ? 4 : 2.6), (w > 2 ? 1 : -1) * HZ), rx: r() * 6, ry: r() * 6, s: V(q * (1 + r()), q, q * (.7 + r() * .6)), c: f, c2: r() }); }
  const box = new T.BoxGeometry(1, 1, 1), rock = new T.IcosahedronGeometry(.62, 0), g = new T.Group(), C = new T.Color(), make = (list, m, col, geo = box) => { const o = new T.InstancedMesh(geo, m, list.length); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; list.forEach((b, i) => o.setColorAt(i, col(b))); g.add(o); return { o, list }; };
  const main = new T.Color(TEAM[team].main), deep = new T.Color(TEAM[team].dark), bc = b => C.setRGB(.4, .165, .095).lerp(new T.Color(.21, .085, .06), b.c).lerp(new T.Color(.5, .33, .22), b.c2 * b.c2 * .55);
  const mats = [surf('brick', 0xffffff, { bump: 1.2 }), surf('tile', 0xffffff), surf('wood2', 0xffffff), surf('brick', 0xffffff)];
  const parts = [make(bricks, mats[0], bc), make(tiles, mats[1], b => C.copy(main).lerp(deep, .35 + b.c * .65).multiplyScalar(.62)), make(beams, mats[2], b => C.setRGB(.2, .115, .06).lerp(new T.Color(.12, .07, .04), b.c)), make(bits, mats[3], b => b.c < .55 ? bc(b) : C.setRGB(.42, .37, .31).multiplyScalar(.6 + b.c2 * .5), rock)];
  // vữa: lõi tường liền khối, hiện khi nhà còn nguyên
  const mt = surf('mortar', 0x6e6353), core = new T.Group(); g.add(core); const slab = (len, holes, gable) => { const s = new T.Shape(); s.moveTo(-len, 0); s.lineTo(len, 0); s.lineTo(len, WALL); if (gable) s.lineTo(0, RIDGE); s.lineTo(-len, WALL); for (const [a, b, c, d] of holes) { const h = new T.Path(); const y = Math.max(.001, c); h.moveTo(a, y); h.lineTo(a, d); h.lineTo(b, d); h.lineTo(b, y); s.holes.push(h); } const q = new T.ExtrudeGeometry(s, { depth: bt - .022, bevelEnabled: false }); q.translate(0, 0, -(bt - .022) / 2); return mesh(q, mt); };
  const f1 = slab(HX, wF), f2 = slab(HX, wB); f1.position.z = HZ; f2.position.z = -HZ; core.add(f1, f2); for (const s of [-1, 1]) { const q = slab(HZ - .1, [], 1); q.rotation.y = Math.PI / 2; q.position.x = s * HX; core.add(q); }
  // số phận từng mảnh: hướng bay, lúc rời chỗ, điểm chạm đất
  const O = V(.3, 1.1, .1), G = 9.8;
  parts.forEach(({ list }, kind) => list.forEach(b => {
    const d = b.p.clone().sub(O), l = d.length(); b.q0 = new T.Quaternion().setFromEuler(new T.Euler(b.rx || 0, b.ry || 0, 0)); b.keep = kind === 0 && b.p.y < .26 + 1.2 * Math.abs(Math.sin(b.p.x * 1.3 + b.p.z * 2.1 + 1)) * (Math.abs(b.p.x) > 1.6 || b.p.z < 0 ? 1.25 : .35) + (b.c - .5) * .16; b.hid = kind === 3;
    b.t0 = l * .024 + r() * .03; const sp = (kind === 1 ? 10.5 : kind === 2 ? 7 : kind === 3 ? 13 : 9.5) / (.55 + l * .28) * (.55 + r() * .85); b.v = d.normalize().multiplyScalar(sp).add(V((r() - .5) * 2.4, 1.6 + r() * 3.4, (r() - .5) * 2.4));
    const rest = Math.max(.02, Math.min(b.s.x, b.s.y, b.s.z) * .5 + (kind === 3 ? 0 : r() * .05)), h = b.p.y - rest; b.rest = rest; b.tl = (b.v.y + Math.sqrt(b.v.y * b.v.y + 2 * G * Math.max(0, h))) / G; b.vb = (b.v.y - G * b.tl) * -(.16 + r() * .16); b.tb = 2 * b.vb / G;
    for (let q = 0; q < 16; q++) { const k = (1 - Math.exp(-.32 * b.tl)) / .32 + .2, x = b.p.x + b.v.x * k, z = b.p.z + b.v.z * k; if (z > 5.3 && Math.abs(x) < keepGap && (kind !== 3 || b.s.y > .04)) b.v.z *= .8; else break; }   // chừa chỗ cho kỷ vật
    b.ax = V(r() - .5, r() - .5, r() - .5).normalize(); b.w = (4 + r() * 11) * (kind === 2 ? .5 : 1); b.end = new T.Quaternion().setFromEuler(new T.Euler((r() - .5) * .3, r() * 6.28, (r() - .5) * .3));
  }));
  const M4 = new T.Matrix4(), P = V(), Q = new T.Quaternion(), S = V(1, 1, 1), q1 = new T.Quaternion(); let last = null;
  g.step = e => {   // e < 0: còn nguyên
    e = e < 0 ? -1 : e; if (e === last) return; last = e; core.visible = e < 0;
    for (const { o, list } of parts) { list.forEach((b, i) => {
      const t = e - b.t0; P.copy(b.p); Q.copy(b.q0); S.copy(b.s); if (b.hid && t <= 0) S.set(0, 0, 0);
      if (t > 0 && !b.keep) {
        const f = Math.min(t, b.tl), D = .32, k = (1 - Math.exp(-D * f)) / D; P.x += b.v.x * k; P.z += b.v.z * k; P.y += b.v.y * f - 4.9 * f * f;
        if (t > b.tl) { const u = t - b.tl, vx = b.v.x * Math.exp(-D * b.tl) * .5, vz = b.v.z * Math.exp(-D * b.tl) * .5, s = (1 - Math.exp(-3.2 * u)) / 3.2; P.x += vx * s; P.z += vz * s; P.y = b.rest + (u < b.tb ? Math.max(0, b.vb * u - 4.9 * u * u) : 0); }
        Q.premultiply(q1.setFromAxisAngle(b.ax, b.w * (f + Math.max(0, Math.min(t - b.tl, b.tb)) * .5))); if (t > b.tl) Q.slerp(b.end, ease((t - b.tl) / (b.tb + .12)));
      }
      o.setMatrixAt(i, M4.compose(P, Q, S));
    }); o.instanceMatrix.needsUpdate = true; }
  };
  return g;
}
