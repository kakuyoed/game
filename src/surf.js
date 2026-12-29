/* Chất liệu: màu, độ nhám và độ gồ ghề đều tính theo vị trí trên bề mặt nên không cần file ảnh */
import * as T from 'three';
import { rng, ease, mix } from './util.js';

let NZ = null;
export function noiseTexture() {   // R: mây mềm, G: hạt mịn, B: vân nứt, A: đốm
  if (NZ) return NZ; const n = 512, d = new Uint8Array(n * n * 4), r = rng(7);
  const lay = k => { const a = new Float32Array(k * k).map(r), o = new Float32Array(n * n); for (let y = 0; y < n; y++) { const Y = y / n * k, j = Math.floor(Y), v = ease(Y - j), j1 = (j + 1) % k; for (let x = 0; x < n; x++) { const X = x / n * k, i = Math.floor(X), u = ease(X - i), i1 = (i + 1) % k; o[y * n + x] = mix(mix(a[j * k + i], a[j * k + i1], u), mix(a[j1 * k + i], a[j1 * k + i1], u), v); } } return o; };
  const L = [8, 16, 32, 64, 128, 256].map(lay), M = [12, 24, 48].map(lay);
  for (let i = 0; i < n * n; i++) { const soft = (L[0][i] * .5 + L[1][i] * .25 + L[2][i] * .125 + L[3][i] * .0625) / .9375, fine = L[3][i] * .3 + L[4][i] * .35 + L[5][i] * .35; let cr = 0, a = .6; for (const m of M) { cr += (1 - Math.abs(m[i] * 2 - 1)) * a; a *= .5; } d[i * 4] = soft * 255; d[i * 4 + 1] = fine * 255; d[i * 4 + 2] = Math.min(255, cr / 1.05 * 255); d[i * 4 + 3] = (L[2][i] * .5 + L[4][i] * .5) * 255; }
  NZ = new T.DataTexture(d, n, n); NZ.wrapS = NZ.wrapT = T.RepeatWrapping; NZ.magFilter = T.LinearFilter; NZ.minFilter = T.LinearMipmapLinearFilter; NZ.generateMipmaps = true; NZ.anisotropy = 8; NZ.needsUpdate = true; return NZ;
}
/* Mỗi loại viết hàm surf(p, n, c, r, h): p vị trí (mét), c màu, r độ nhám, h độ cao (mét) */
const KIND = {
  brick: `vec4 a=tri(p*1.7+sd*7.,n),b=tri(p*7.+sd*3.,n);c*=.55+.75*a.r+.3*(b.g-.5);c=mix(c,vec3(.5,.44,.37),smoothstep(.62,.8,a.r)*.22);float pit=smoothstep(.66,.78,texture2D(nz,p.xy*3.1+p.z*2.7+sd).a);c*=1.-.35*pit;r=.86+.12*b.g;h=.003*a.r+.0024*b.g-.0022*pit;`,
  mortar: `vec4 a=tri(p*2.,n),b=tri(p*9.,n);c*=.6+.7*a.r+.25*b.g;r=1.;h=.003*b.g;`,
  tile: `vec4 a=tri(p*1.9+sd*5.,n),b=tri(p*8.+sd,n);c*=.5+.8*a.r+.25*(b.g-.5);c=mix(c,vec3(.12,.13,.08),smoothstep(.55,.72,a.r)*.45);r=.6+.35*a.r;h=.003*a.r+.0012*b.g;`,
  wood: `vec3 q=p*AX;vec4 a=tri(vec3(q.x*9.,q.y*.55,q.z*9.)+sd*5.,n),b=tri(p*1.3+sd,n);float g=smoothstep(.35,.75,a.r*.6+a.b*.4);c*=.5+.75*g+.4*(b.r-.5);r=.62+.3*(1.-g);h=.0016*g+.0006*a.g;`,
  wood2: `vec4 a=tri(vec3(p.x*9.,p.y*9.,p.z*.55)+sd*5.,n),b=tri(p*1.3+sd,n);float g=smoothstep(.35,.75,a.r*.6+a.b*.4);c*=.5+.75*g+.4*(b.r-.5);r=.6+.3*(1.-g);h=.0016*g+.0006*a.g;`,
  cloth: `vec4 a=tri(p*1.6+sd,n),b=tri(p*6.,n);vec3 w=p*900.;float wv=(sin(w.x)*sin(w.y)+sin(w.z)*sin(w.y))*.5;c*=.72+.42*a.r+.22*(b.g-.5)+.06*wv;c=mix(c,vec3(.2,.15,.1),smoothstep(.56,.74,a.r)*.32);r=.93;h=.0045*b.r+.0012*b.g+.00012*wv;`,
  canvas: `vec4 a=tri(p*2.+sd,n),b=tri(p*8.,n);vec3 w=p*620.;float wv=(sin(w.x)*sin(w.y)+sin(w.z)*sin(w.y))*.5;c*=.65+.5*a.r+.2*b.g+.09*wv;r=.95;h=.003*b.r+.00025*wv;`,
  leather: `vec4 a=tri(p*3.+sd,n),b=tri(p*16.,n);c*=.55+.7*a.r;c=mix(c,vec3(.17,.125,.085),smoothstep(.45,.75,a.r)*.4);r=.45+.4*a.r;h=.0011*b.b+.0009*b.r;`,
  steel: `vec4 a=tri(p*3.+sd,n),b=tri(p*13.,n);float s=smoothstep(.62,.78,b.g*.55+a.r*.5);c*=.78+.36*a.r+.1*b.g;c=mix(c,vec3(.32,.3,.28),s*.75);c=mix(c,vec3(.2,.09,.04),smoothstep(.62,.8,a.r)*.22);r=mix(.62+.2*a.r,.35,s);h=.0009*b.g-.0006*s;`,
  net: `vec4 a=tri(p*3.+sd,n),b=tri(p*13.,n);float A=atan(p.x,p.z)*21.,B=p.y*150.;float w=max(smoothstep(.72,.95,abs(sin(A+B))),smoothstep(.72,.95,abs(sin(A-B))));w*=smoothstep(.012,.03,p.y);c*=.7+.5*a.r;c=mix(c,vec3(.17,.14,.085)*(.7+.6*b.g),w*.85);c=mix(c,vec3(.24,.17,.11),smoothstep(.55,.75,a.r)*.3);r=mix(.6+.2*a.r,.95,w);h=.0022*w+.0008*b.g;`,
  ground: `vec4 a=tri(p*.23,n),b=tri(p*1.1,n),e=tri(p*4.3,n);c*=.55+.6*a.r+.45*(b.r-.5)+.5*(e.g-.5);r=WET>0.?mix(.95,.09,smoothstep(.5,.62,a.r*.55+b.r*.45)*WET):.97;h=.05*b.r+.018*e.r+.012*e.g;if(WET>0.)h*=1.-smoothstep(.48,.6,a.r*.55+b.r*.45)*WET*.96;`,
  leaf: `vec4 a=tri(p*1.3+sd,n),b=tri(p*5.,n);c*=.35+1.1*a.r*b.g*1.6;r=.9;h=.05*b.g+.05*a.r;`,
  paper: `vec4 a=tri(p*4.,n),b=tri(p*20.,n);c*=.78+.35*a.r+.1*b.g;c=mix(c,vec3(.42,.3,.16),smoothstep(.55,.8,a.r)*.4);r=.9;h=.0008*a.b;`,
  skin: `vec4 a=tri(p*9.+sd,n),b=tri(p*42.,n);PAINT r=mix(.5,.62,a.r)-sweat*.2;h=.00035*b.g+.00025*b.b+hairH;`
};
export function surf(kind, color, o = {}) {
  const m = new (o.physical ? T.MeshPhysicalMaterial : T.MeshStandardMaterial)({ color, roughness: 1, metalness: o.metal || 0, side: o.side || T.FrontSide, vertexColors: !!o.vc, ...(o.more || {}) }), u = { nz: { value: noiseTexture() }, sd: { value: o.seed || 0 }, wet: { value: 0 }, ...(o.uniforms || {}) }; m.userData.u = u;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vSp,vSn;varying float vSd;uniform float sd;${o.rest ? 'attribute vec3 rest;' : ''}varying float vEx;${o.ex ? `attribute float ${o.ex};` : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvSn=normal;vSd=sd;vEx=${o.ex || '0.'};vSp=${o.rest ? 'rest' : 'position'};\n#ifdef USE_INSTANCING\nvSp*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vSd+=fract(float(gl_InstanceID)*.6180339);\n#endif`);
    let body = KIND[kind].replace('AX', 'vec3(1.)').replace(/WET/g, 'wet').replace('PAINT', o.paint || 'float sweat=0.,hairH=0.;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vSp,vSn;varying float vSd,vEx;uniform sampler2D nz;uniform float wet;${Object.keys(o.uniforms || {}).map(k => `uniform ${o.uniforms[k].type || 'float'} ${k};`).join('')}
      vec4 tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;return texture2D(nz,p.zy)*w.x+texture2D(nz,p.xz)*w.y+texture2D(nz,p.xy)*w.z;}
      float sfR,sfH;void surfn(vec3 p,vec3 n,float sd,inout vec3 c){float r=1.,h=0.;${body} sfR=r;sfH=h;}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\nsurfn(vSp,normalize(vSn),vSd,diffuseColor.rgb);')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(sfR,.05,1.);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;float fd=clamp(1.2-length(vViewPosition)*${(o.fade || .05).toFixed(3)},0.,1.)*${(o.bump || 1).toFixed(2)};vec3 g=sign(dt)*(dFdx(sfH)*r1+dFdy(sfH)*r2)*fd;normal=normalize(abs(dt)*normal+g);}`);
  };
  m.customProgramCacheKey = () => kind + (o.key || '') + (o.rest ? 'r' : '') + (o.bump || '') + (o.fade || ''); return m;
}
