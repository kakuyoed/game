/* Chất liệu sơn bóng cho đạn: thân kim loại phủ sơn, phản chiếu bầu trời, đường ghép tấm, đinh tán, vết trầy, muội khói ở đuôi. Mặt mũi nổi khối */
import * as T from 'three';
import { weld, solid, INK } from './toon.js';
/* ảnh phản chiếu tự tính: trời sáng, đất ấm, một đèn lớn bên trái, một vệt sáng viền bên phải */
const env = (() => {
  const w = 128, h = 64, d = new Uint16Array(w * h * 4), H = T.DataUtils.toHalfFloat, n = (...v) => new T.Vector3(...v).normalize(), L = [[n(-.75, .7, .75), 30, [10, 9.4, 8.6]], [n(-.3, .15, 1), 90, [1.6, 1.6, 1.8]], [n(1, .25, -.25), 14, [2.6, 3.4, 5]], [n(.8, -.5, .5), 10, [.9, .55, .35]]], v = new T.Vector3();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = (x / w - .5) * 2 * Math.PI, e = ((y + .5) / h - .5) * Math.PI; v.set(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)); const k = Math.min(1, Math.max(0, v.y * 2.4 + .5)), m = .55 - .45 * v.x, c = [(.07 + .36 * k) * m, (.07 + .4 * k) * m, (.09 + .52 * k) * m], z = Math.exp(-Math.pow(v.y * 7, 2)) * .3 * m; for (let i = 0; i < 3; i++) { let s = c[i] + z; for (const [q, p, r] of L) s += r[i] * Math.exp((v.dot(q) - 1) * p); d[(y * w + x) * 4 + i] = H(s); } d[(y * w + x) * 4 + 3] = H(1); }
  const t = new T.DataTexture(d, w, h, T.RGBAFormat, T.HalfFloatType); t.mapping = T.EquirectangularReflectionMapping; t.minFilter = t.magFilter = T.LinearFilter; t.wrapS = T.RepeatWrapping; t.needsUpdate = true; return t;
})();
export const LIT = { env: 1, rim: { value: new T.Color(.55, .75, 1.1) }, heat: { value: 0 }, time: { value: 0 } }, all = [];
export const relight = (k, rim) => { for (const m of all) m.envMapIntensity = k * (m.k || 1); LIT.rim.value.set(...rim); };
/* màu -> [độ kim loại, độ nhám] */
const STEEL = new Set(['#e2ecf6', '#b3bdc9', '#b4c2d1', '#bcc6d1', '#cfd6df', '#8d99a8', '#5e6a7c', '#2b3442', '#d3dae2', '#e0a63c']);
const paint = (rock, seams) => {
  const m = new T.MeshPhysicalMaterial({ vertexColors: true, side: T.DoubleSide, envMap: env, clearcoat: rock ? 0 : 1, clearcoatRoughness: .1, fog: false });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { rimC: LIT.rim, heat: LIT.heat, tm: LIT.time, seams: { value: new T.Vector4(...seams, 9, 9, 9, 9) } });
    s.vertexShader = 'attribute vec3 mr;varying vec3 vMr,vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvMr=mr;vP=position;');
    s.fragmentShader = `varying vec3 vMr,vP;uniform vec3 rimC;uniform float heat,tm;uniform vec4 seams;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*n3(p)+.27*n3(p*2.1+3.)+.15*n3(p*4.3+7.)+.08*n3(p*8.7+1.);}
float groove(float d,float w){return 1.-smoothstep(w*.4,w,abs(d));}
` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
float dirt=fb(vP*vec3(5.,2.2,5.)),chip=0.,lava=0.;${rock ? `
float q=fb(vP*3.1+4.),q2=fb(vP*7.3);lava=pow(1.-abs(q*2.-1.),40.)*1.0+.1*pow(1.-abs(q2*2.-1.),40.);lava*=.45+.8*n3(vP*2.+vec3(0,tm*.8,0));
diffuseColor.rgb*=.4+1.6*dirt*dirt;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.008,.007),smoothstep(.1,.5,lava)*.8);` : `
if(vMr.z>.5){float R=length(vP.xz),a=atan(vP.x,vP.z),k=0.,hi=0.,rv=0.,rh=0.;
 for(int i=0;i<4;i++){float d=vP.y-seams[i];k=max(k,groove(d,.013));hi=max(hi,groove(d+.018,.012));
  float u=(fract(a*28./6.28318)-.5)*6.28318*R/28.,w=abs(d)-.055;float l=length(vec2(u,w));rv=max(rv,1.-smoothstep(.012,.02,l));rh=max(rh,1.-smoothstep(.004,.012,length(vec2(u+.006,w*sign(d)-.007))));}
 float d=(abs(abs(a)-1.75))*R;if(vP.y>seams.x){k=max(k,groove(d,.013));hi=max(hi,groove(d-.016,.011));}
 diffuseColor.rgb*=1.-.72*k;diffuseColor.rgb*=1.-.35*rv;diffuseColor.rgb+=(.16*hi+.4*rh)*(1.-k);}
chip=smoothstep(.655,.69,fb(vP*vec3(9.,6.,9.)+11.))*step(.5,vMr.z);
diffuseColor.rgb*=.8+.34*dirt;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.45,.5),chip*.75);
float soot=smoothstep(.55,1.35,vP.y+(dirt-.5)*.9)*step(.2,heat);diffuseColor.rgb*=1.-.6*soot;`}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vMr.y+(dirt-.5)*.3+chip*.2,.05,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=mix(vMr.x,1.,chip);')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float nv=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));totalEmissiveRadiance+=rimC*pow(nv,4.)*${rock ? '.15' : '.42'};
${rock ? 'totalEmissiveRadiance+=vec3(2.4,.5,.05)*lava+vec3(1.4,.9,.3)*lava*lava;' : 'totalEmissiveRadiance+=vec3(1.5,.42,.08)*heat*smoothstep(.75,1.5,vP.y)*(.8+.2*sin(tm*47.));'}`);
  };
  m.customProgramCacheKey = () => 'dan' + rock; all.push(m); return m;
};
export function forge(parts, { rock = 0, seams = [], w = .85 } = {}) {
  const l = parts.filter(Boolean).map(p => { const c = p[1], f = p[5] || (rock ? [0, .95, 0] : c === INK ? [.2, .5, 0] : STEEL.has(c) ? [.55, .3, 0] : [.12, .32, 0]), g = weld([p]), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(f, i * 3); g.setAttribute('mr', new T.BufferAttribute(a, 3)); return g; });
  return solid(join(l), paint(rock, seams), w);
}
function join(l) { const g = new T.BufferGeometry(); for (const k of ['position', 'normal', 'sn', 'color', 'mr']) { const a = new Float32Array(l.reduce((n, x) => n + x.attributes[k].array.length, 0)); let o = 0; for (const x of l) { a.set(x.attributes[k].array, o); o += x.attributes[k].array.length; } g.setAttribute(k, new T.BufferAttribute(a, 3)); } return g; }
/* mặt mũi: hình vẽ được đùn nổi lên khỏi thân, bóng như men sứ. hot: mắt phát sáng */
export function relief(map, hot, up = .085) {
  const c = map.image, w = c.width >> 1, h = c.height >> 1, k = document.createElement('canvas'); k.width = w; k.height = h; const x = k.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; x.fillRect(0, 0, w, h); const s = document.createElement('canvas'), y = s.getContext('2d'), blur = (r, a) => { s.width = Math.max(4, w / r | 0); s.height = Math.max(4, h / r | 0); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, s.width, s.height); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#fff'; y.fillRect(0, 0, s.width, s.height); y.globalCompositeOperation = 'source-over'; x.globalAlpha = a; x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, w, h); };
  blur(26, .62); blur(11, .4); blur(5, .25); x.globalAlpha = 1; const t = new T.CanvasTexture(k), m = new T.MeshPhysicalMaterial({ map, transparent: true, fog: false, envMap: env, roughness: .3, clearcoat: 1, clearcoatRoughness: .06, displacementMap: t, displacementScale: up, bumpMap: t, bumpScale: up * 1.15, alphaTest: .02 });
  if (hot) { m.emissive.set('#ffffff'); m.emissiveMap = map; m.emissiveIntensity = hot; } m.k = .8; all.push(m); return m;
}
export const lamp = (r, y, c = [5, 2.3, .6]) => { const m = new T.Mesh(new T.CircleGeometry(r, 24).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: new T.Color(...c), fog: false, side: T.DoubleSide })); m.position.y = y; return m; };
