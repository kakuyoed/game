/* Chất liệu hoạt hình: tô bóng theo mảng và viền mực quanh mọi vật, giống nét vẽ của bàn cờ */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const INK = '#14181f', U = { asp: { value: 16 / 9 }, fogC: { value: new T.Color() }, fn: { value: new T.Vector2(20, 80) } };
const ramp = (() => { const n = 64, d = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1, s = (a, b) => Math.min(1, Math.max(0, (x - a) / (b - a))), q = (a, b) => { const u = s(a, b); return u * u * (3 - 2 * u); }, v = 255 * (.1 + .46 * q(-.3, .14) + .44 * q(.12, .72)); d.set([v, v, v, 255], i * 4); } const t = new T.DataTexture(d, n, 1); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t; })();
/* viền sáng ở mép vật, cho thấy khối tròn */
export const RIM = { value: new T.Color(.2, .2, .25) };
export const toon = (o = {}) => { const m = new T.MeshToonMaterial({ gradientMap: ramp, ...o }); m.onBeforeCompile = s => { s.uniforms.rimC = RIM; s.fragmentShader = 'uniform vec3 rimC;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{vec3 N=normalize(vNormal);float k=1.-abs(dot(N,normalize(vViewPosition)));totalEmissiveRadiance+=rimC*pow(k,3.)*(.35+.65*smoothstep(-.3,.7,N.y))*(.25+diffuseColor.rgb);}'); }; m.customProgramCacheKey = () => 'toon'; return m; };
const VC = toon({ vertexColors: true }), VC2 = toon({ vertexColors: true, side: T.DoubleSide });
const inks = {}; export const ink = (w = 1, c = INK) => inks[w + c] = inks[w + c] || new T.ShaderMaterial({ side: T.BackSide, uniforms: { ...U, w: { value: w * .0052 }, c: { value: new T.Color(c) } }, vertexShader: `attribute vec3 sn;uniform float w,asp;uniform vec2 fn;varying float f;void main(){vec4 p=vec4(position,1.);vec3 n=sn;
#ifdef USE_INSTANCING
p=instanceMatrix*p;mat3 m=mat3(instanceMatrix);n=m*(n/max(vec3(1e-9),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
#endif
vec4 v=modelViewMatrix*p;vec4 q=projectionMatrix*v;vec2 d=normalMatrix*n==vec3(0.)?vec2(0.):normalize((normalMatrix*n).xy+1e-6);q.xy+=d/vec2(asp,1.)*w*q.w*clamp(4.5/q.w,.2,1.15);q.z+=.0004*q.w;f=smoothstep(fn.x,fn.y,-v.z);gl_Position=q;}`, fragmentShader: 'uniform vec3 c,fogC;varying float f;void main(){gl_FragColor=vec4(mix(c,fogC,f),1.);\n#include <colorspace_fragment>\n}' });
/* pháp tuyến gộp, để viền không hở ở cạnh hộp */
export function smooth(g) {
  if (g.attributes.sn) return g; const p = g.attributes.position, n = g.attributes.normal, m = new Map(), k = i => Math.round(p.getX(i) * 2e3) + '_' + Math.round(p.getY(i) * 2e3) + '_' + Math.round(p.getZ(i) * 2e3), a = new Float32Array(p.count * 3), v = new T.Vector3();
  for (let i = 0; i < p.count; i++) { const q = k(i), o = m.get(q) || m.set(q, []).get(q); v.fromBufferAttribute(n, i); if (!o.some(x => x.dot(v) > .98)) o.push(v.clone()); }
  for (let i = 0; i < p.count; i++) { v.set(0, 0, 0); for (const x of m.get(k(i))) v.add(x); v.normalize(); a.set([v.x, v.y, v.z], i * 3); } g.setAttribute('sn', new T.BufferAttribute(a, 3)); return g;
}
export const G = { box: (a = 1, b = 1, c = 1) => new T.BoxGeometry(a, b, c), ball: (r = 1, a = 20, b = 14) => new T.SphereGeometry(r, a, b), cyl: (a, b, h, n = 20, o) => new T.CylinderGeometry(a, b, h, n, 1, !!o), cone: (r, h, n = 20) => new T.ConeGeometry(r, h, n), tor: (r, q, a = Math.PI * 2, n = 32) => new T.TorusGeometry(r, q, 8, n, a), lathe: (p, n = 28) => new T.LatheGeometry(p.map(q => new T.Vector2(...q)), n),
  ext: (p, d, b = 0) => { const s = new T.Shape(); p.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 2 }); g.translate(0, 0, -d / 2); return g; },
  star: (n = 5, r = 1, q = .48) => Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n, k = i % 2 ? r * q : r; return [Math.sin(a) * k, Math.cos(a) * k]; }) };
/* Gộp nhiều khối màu thành một vật. part: [hình, màu, [x,y,z], [rx,ry,rz], [sx,sy,sz] hoặc số] */
const M4 = new T.Matrix4(), N3 = new T.Matrix3(), C = new T.Color();
export function weld(parts) {
  return mergeGeometries(parts.filter(Boolean).map(([g, c, p = [0, 0, 0], r = [0, 0, 0], s = 1]) => {
    smooth(g); const q = g.index ? g.toNonIndexed() : g.clone(), n = q.attributes.position.count, a = new Float32Array(n * 3); for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'sn'].includes(k)) q.deleteAttribute(k);
    M4.compose(new T.Vector3(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), typeof s === 'number' ? new T.Vector3(s, s, s) : new T.Vector3(...s)); q.applyMatrix4(M4); q.attributes.sn.applyNormalMatrix(N3.getNormalMatrix(M4)); C.set(c); for (let i = 0; i < n; i++) a.set([C.r, C.g, C.b], i * 3); q.setAttribute('color', new T.BufferAttribute(a, 3)); return q;
  }));
}
export function solid(g, m, w = 1, c = INK) { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; if (w) { smooth(g); const k = new T.Mesh(g, ink(w, c)); o.add(k); } return o; }
export const bake = (parts, w = 1, two, c) => solid(weld(parts), two ? VC2 : VC, w, c);
export function swarm(g, n, w = 1, c = INK, m = toon()) { smooth(g); const o = new T.InstancedMesh(g, m, n), k = new T.InstancedMesh(g, ink(w, c), n); k.instanceMatrix = o.instanceMatrix; o.castShadow = o.receiveShadow = true; o.frustumCulled = k.frustumCulled = false; o.setColorAt(0, new T.Color()); o.add(k); o.show = x => { o.count = k.count = x; o.instanceMatrix.needsUpdate = true; o.instanceColor.needsUpdate = true; }; return o; }
export const pic = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
export const card = (w, h, t) => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true, side: T.DoubleSide, fog: false }));
export const sprite = (s, t) => { const o = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, fog: false })); o.scale.set(...(Array.isArray(s) ? s : [s, s]), 1); o.renderOrder = 9; o.base = o.scale.clone(); o.pop = k => { o.visible = k > .01; o.scale.copy(o.base).multiplyScalar(Math.max(.001, k)); }; return o; };
