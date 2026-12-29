/* Lửa khói của phim, dùng cùng công thức với bàn cờ (js/fx.js): cầu lửa và khói dựng khối, tự đổ bóng, tan vào cảnh vật; tàn lửa, sóng nổ, quầng sáng.
   Mọi hạt đều tính thẳng từ thời gian nên tua tới đâu cũng y nhau. */
import * as T from 'three';
import { V, mix, clamp, ease, rng, span } from './util.js';
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), PI = Math.PI;
export function rain() {
  const n = 520, o = new T.InstancedMesh(new T.BoxGeometry(.01, .62, .01), new T.MeshBasicMaterial({ color: '#e6f3ff', transparent: true, opacity: .55, depthWrite: false }), n), d = new T.InstancedMesh(new T.RingGeometry(.72, 1, 18).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#e8f6ff', transparent: true, opacity: .6, depthWrite: false }), 110), r = rng(3), l = Array.from({ length: n }, () => [r(), r(), r(), r()]), g = new T.Group(); o.frustumCulled = d.frustumCulled = false; g.add(o, d); const f = (x, m) => ((x % m) + m) % m;
  g.draw = (t, c) => { Q.setFromEuler(E.set(0, 0, -.16)); l.forEach((q, i) => { const y = f(q[1] * 11 - t * (15 + q[3] * 4), 11), x = f(q[0] * 15 - t * 2 - c.x + 7.5, 15) - 7.5 + c.x, z = f(q[2] * 13 - c.z + 6.5, 13) - 6.5 + c.z, s = .6 + q[3] * .7; M.compose(V(x, y - 5.5 + Math.max(5.4, c.y), z), Q, V(s, s, s)); o.setMatrixAt(i, M); if (i < 110) { const T1 = t * 2.4 + q[3] * 9, u = f(T1, 1), k = Math.floor(T1) * 1.7; M.makeScale(.03 + .15 * u, 1, .03 + .15 * u).setPosition(f(q[0] * 97 + k * 3.1, 11) - 5.5 + c.x, .03, f(q[2] * 91 + k * 2.3, 9) - 4.5 + c.z); if (u > .85) M.makeScale(0, 0, 0); d.setMatrixAt(i, M); } }); o.instanceMatrix.needsUpdate = d.instanceMatrix.needsUpdate = true; }; return g;
}
/* ---------- Nhiễu dùng chung ---------- */
let N2, N3; const noise = () => { if (N2) return; const r = rng(91), a = new Uint8Array(65536).map(() => r() * 256), b = new Uint8Array(262144).map(() => r() * 256); N2 = new T.DataTexture(a, 256, 256, T.RedFormat); N3 = new T.Data3DTexture(b, 64, 64, 64); N3.format = T.RedFormat; N3.wrapR = T.RepeatWrapping; for (const t of [N2, N3]) { t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = t.magFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; } };
const NOISE = `uniform sampler2D noise;float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(noise,(i+f+.5)/256.).r;}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec3 ramp(float t){t=max(t,0.);return vec3(2.5*smoothstep(.03,.8,t),1.75*pow(smoothstep(.1,1.2,t),1.55),1.3*pow(smoothstep(.55,1.75,t),1.5));}
`;
/* loại 0: ngọn lửa, 1: khối lửa khói, 2: luồng lửa phụt từ động cơ, 3: tàn lửa kéo vệt */
const VS = `in vec4 iA,iB,iC,iD;out vec2 p;flat out vec4 B,C,D;out float vz;flat out float R;
void main(){vec2 q=position.xy;p=q;B=iB;C=iC;D=iD;R=iA.w;vec4 v=viewMatrix*vec4(iA.xyz,1.);
 if(iB.y>1.5){vec4 w=viewMatrix*vec4(iD.xyz,1.);vec2 d=v.xy/max(.1,-v.z)-w.xy/max(.1,-w.z);d=length(d)>1e-5?normalize(d):vec2(0,1);v=mix(w,v,q.x*.5+.5);v.xy+=(d*q.x+vec2(-d.y,d.x)*q.y)*R;}
 else v.xy+=q*R*vec2(iC.w,1.);
 vz=-v.z;gl_Position=projectionMatrix*v;}`;
const FS = `precision highp sampler3D;uniform sampler3D vol;uniform sampler2D depth;uniform vec2 res;uniform vec3 nf,L,amb,sunc;uniform float time;uniform int steps;in vec2 p;flat in vec4 B,C,D;in float vz;flat in float R;out vec4 o;
${NOISE}float n3(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(vol,(i+f+.5)/64.).r;}
/* khói cuộn như bông cải: chỗ phồng tròn, khe hẹp và sâu */
float puff(float n){return abs(n*2.-1.);}
const mat3 RO=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float bil(vec3 p){p=RO*p+.1;float a=n3(p);p+=(a-.5)*.55;vec3 q=RO*p*2.03+3.7,k=RO*q*2.11+9.1;float c=n3(q),d=n3(k);return .3*puff(a)+.27*a+.13*puff(c)+.15*c+.15*d;}
void main(){float kind=B.y,u=B.z,sd=B.w,heat=C.x,al=C.y,zs=nf.x*nf.y/(nf.y-texture(depth,gl_FragCoord.xy/res).r*(nf.y-nf.x));
 if(kind>2.5){if(vz>zs)discard;float d=exp(-p.y*p.y*4.)*smoothstep(1.,.6,abs(p.y))*mix(.12,1.,pow(p.x*.5+.5,1.5))*smoothstep(1.,.7,p.x);o=vec4(ramp(heat)*d*al,0.);return;}
 if(kind>1.5){float x=(1.-p.x)*.5,y=p.y;if(vz-R>zs)discard;float n=fbm(vec2(x*5.-time*13.+sd*7.,y*2.2+sd)),m=fbm(vec2(x*11.-time*21.,y*5.-sd*3.));
  float w=mix(.3,.52,smoothstep(0.,.35,x))*pow(max(0.,1.-x),.55)*(1.+(n-.5)*1.5*x);float d=1.-abs(y+(m-.5)*.34*x)/max(w,.01);d+=(n-.5)*1.5*smoothstep(.15,.9,x);d=clamp(d,0.,1.)*smoothstep(0.,.02,x);
  float core=smoothstep(.35,.95,d)*exp(-x*3.2),dia=pow(.5+.5*cos(x*46.),4.)*smoothstep(.45,.95,d)*exp(-x*4.5);float t=heat*(d*1.15*(1.-x*.62)+.15);
  vec3 c=ramp(t)*smoothstep(0.,.3,d)+vec3(.75,1.15,2.3)*core*1.5+vec3(1.6,1.7,2.)*dia;float f=al*smoothstep(-.15,.25,zs-vz+.25);o=vec4(c*f,smoothstep(0.,.45,d)*.55*(1.-x*.5)*f);return;}
 if(kind<.5){float py=-p.y,y=(1.-py)*.5,x=p.x;float n=fbm(vec2(x*2.4+sd,py*2.6+time*3.6)+sd*3.),m=fbm(vec2(x*5.5-sd,py*5.+time*6.4));
  x+=(n-.5)*2.6*y;float d=1.-abs(x)*(1.5+y*1.5)-y*1.05+(m-.45)*1.7*(.25+y);d*=smoothstep(0.,.07,y);float t=clamp(d,0.,1.3)*heat;
  float e=smoothstep(.02,.34,d)*al*smoothstep(-.1,.25,zs-vz+.1);o=vec4(ramp(t*1.25)*e,e*.72);return;}
 float r2=dot(p,p);if(r2>1.)discard;if(vz-R>zs)discard;
 float rr=mix(.42,.8,1.-exp(-5.5*u)),zz=sqrt(1.-r2),st=2.*zz/float(steps),T=1.,cool=pow(1.-u,1.25),fl=.55*exp(-u*13.);
 vec3 c=vec3(0),sh=vec3(sd*3.1,sd*1.7-time*.22,time*.16);float fr=2.9-.9*u,jit=vn(gl_FragCoord.xy*1.7+sd*9.)*st;
 for(int i=0;i<steps;i++){vec3 q=vec3(p,zz-jit-st*float(i));float w=zs-(vz-q.z*R);if(w<0.)break;vec3 s=q*fr+sh;float n=bil(s),b=n3(s*.62+5.),l=length(q),d=(rr-l)*3.5+(n-.44)*4.6+(b-.5)*1.7;d*=smoothstep(1.,.8,l);
  if(d>0.){d=min(d,1.9)*smoothstep(0.,.22*R,w);vec3 k=q+L*.26;float n2=n3(RO*(k*fr+sh)+.1),lit=exp(-max(0.,(rr-length(k))*2.+(.57*n2+.13-.44+.12)*4.6+(bil((q+L*.09)*fr+sh)-n)*5.)*1.05);float cre=1.-smoothstep(.22,.66,n);
   float t=heat*((.5-l/rr*.34+cre*1.05+(b-.5)*.9)*cool-u*.42+fl*.8);float g=C.z*exp(-max(0.,q.y+.35)*1.5);
   vec3 e=ramp(t)*1.3+D.rgb*(amb*(.62+.34*q.y)*(.5+.62*n)+sunc*2.1*lit+vec3(1.7,.55,.12)*g*(.25+1.1*n))*(1.-smoothstep(.06,.42,t));
   float a=1.-exp(-d*st*D.a);c+=T*a*e;T*=1.-a;if(T<.03)break;}}
 float f=al*smoothstep(.25,1.3,vz/max(R,.4))*(1.-smoothstep(.55,1.,u));o=vec4(c*f,(1.-T)*f);}`;
const MAX = 620;
export class Fire {
  constructor() {
    noise(); const g = this.g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3]); this.b = new T.InstancedInterleavedBuffer(new Float32Array(MAX * 16), 16, 1); this.b.setUsage(T.DynamicDrawUsage); ['iA', 'iB', 'iC', 'iD'].forEach((n, i) => g.setAttribute(n, new T.InterleavedBufferAttribute(this.b, 4, i * 4)));
    this.u = { vol: { value: N3 }, noise: { value: N2 }, depth: { value: null }, res: { value: new T.Vector2() }, nf: { value: V() }, L: { value: V() }, amb: { value: V() }, sunc: { value: V() }, time: { value: 0 }, steps: { value: 18 } };
    const m = this.m = new T.Mesh(g, new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: this.u, vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor })); m.frustumCulled = false; this.w = new T.Scene(); this.w.add(m);
  }
  /* l: [x,y,z,bán kính, 0,loại,tuổi 0..1,hạt giống, nhiệt,độ đậm,ánh lửa hắt,tỉ lệ ngang, r,g,b,độ đặc]; tàn lửa: 3 số màu là vị trí đuôi */
  fill(l, cam) { const e = cam.matrixWorldInverse.elements, z = q => q[5] > 2.5 ? 1e3 : e[2] * q[0] + e[6] * q[1] + e[10] * q[2]; for (const q of l) q.z = z(q); l.sort((a, b) => a.z - b.z); if (l.length > MAX) l.splice(0, l.length - MAX); l.forEach((q, i) => this.b.array.set(q, i * 16)); this.b.needsUpdate = true; this.g.instanceCount = l.length; this.m.visible = l.length > 0; }
}
/* ---------- Kịch bản khói lửa ---------- */
export const DUST = [.86, .74, .57], SOOT = [.5, .46, .46], WHITE = [.95, .96, 1];
export const vol = (x, y, z, r, u, sd, o = {}) => [x, y, z, r, 0, 1, u, sd, o.heat || 0, o.al == null ? 1 : o.al, o.glow || 0, o.wide || 1, ...(o.c || DUST), o.den || 9];
export const flame = (x, y, z, h, sd, al = 1, heat = 1.15, wide = .62) => [x, y + h * .9, z, h, 0, 0, 0, sd, heat, al, 0, wide, 0, 0, 0, 0];
/* luồng phụt từ a về phía b, w: bề ngang */
export const jet = (a, b, w, sd, al = 1, heat = 1.5) => [a.x, a.y, a.z, w, 0, 2, 0, sd, heat, al, 0, 1, b.x, b.y, b.z, 0];
export const spark = (a, b, w, heat, al) => [a.x, a.y, a.z, w, 0, 3, 0, 0, heat, al, 0, 1, b.x, b.y, b.z, 0];
export function plan(spots) {
  const q = rng(77), L = [], put = (n, f) => { for (let i = 0; i < n; i++) L.push({ sd: q() * 7 + .3, ...f(i) }); }, dir = (a = q() * 6.283, y = q()) => { const k = Math.sqrt(1 - y * y); return V(Math.cos(a) * k, y, Math.sin(a) * k); };
  // cầu lửa bùng ra rồi nguội thành khói
  put(13, i => { const d = dir(i * 2.4, .1 + .85 * q()); return { t0: q() * .05, life: 1.5 + q() * .7, p: V(d.x * .6, .9 + d.y * .6, d.z * .6), v: d.multiplyScalar(4.5 + q() * 4.5), drag: 3.1, rise: .75, r0: .9, r1: 1.7 + q() * .7, heat: 1.35, c: SOOT, glow: .5 }; });
  put(9, i => { const d = dir(i * 2.4 + 1, .2 + .7 * q()); return { t0: .1 + q() * .22, life: 1 + q() * .5, p: V(d.x * 1.2, .8 + q(), d.z * .9), v: d.multiplyScalar(5 + q() * 4), drag: 3.4, rise: 1.2, r0: .4, r1: 1 + q() * .5, heat: 1.5, c: SOOT, glow: .6 }; });   // nổ dây chuyền
  put(12, i => ({ t0: .16 + i * .075, life: 2.9 + q() * .5, p: V((q() - .5) * .5, .5, (q() - .5) * .4), v: V(0, 1.2 + i * .62, 0), drag: 1.15, rise: .4, r0: .7, r1: 1.05 + q() * .3, heat: 1.15, c: SOOT, glow: .8 }));   // cuống nấm
  put(10, i => { const a = i / 10 * 6.283; return { t0: .24 + q() * .08, life: 2.5 + q() * .5, p: V(Math.cos(a) * .5, 1.6, Math.sin(a) * .5), v: V(Math.cos(a) * 1.9, 6.6 + q() * .7, Math.sin(a) * 1.9), drag: 1.3, rise: .4, r0: .8, r1: 1.5 + q() * .45, heat: 1.25, c: SOOT, glow: .7 }; });   // mũ nấm
  put(24, i => { const a = i / 24 * 6.283 + q() * .15; return { t0: .03, life: 2 + q() * .7, p: V(Math.cos(a) * 1.6, .3, Math.sin(a) * 1.3), v: V(Math.cos(a) * (9 + q() * 5), .5, Math.sin(a) * (7.5 + q() * 4)), drag: 2.5, rise: .28, r0: .5, r1: 1.15 + q() * .6, c: DUST, glow: .28, den: 6.5 }; });   // vòng bụi quét mặt đất
  put(9, () => ({ t0: .5 + q() * .3, life: 2.8, p: V((q() - .5) * 5, .5, (q() - .5) * 3), v: V((q() - .5) * 1.4, .8, .4), drag: .8, rise: .25, r0: .9, r1: 1.9, c: DUST, glow: .4, den: 4, al: .8 }));   // bụi lắng
  // gạch văng kéo vệt khói
  for (let k = 0; k < 11; k++) { const a = k * 2.4 + q(), d = dir(a, .45 + q() * .45), v = d.clone().multiplyScalar(9 + q() * 5); for (let j = 0; j < 7; j++) { const tt = .06 + j * .085, x = (1 - Math.exp(-.7 * tt)) / .7; L.push({ sd: q() * 7, t0: tt, life: .55 + q() * .45, p: V(v.x * x, 1 + v.y * x - 4 * tt * tt, v.z * x), v: V(), drag: 1, rise: .15, r0: .2, r1: .52 - j * .03, heat: j > 4 ? 1.3 : .75, c: SOOT, glow: .3 }); } }
  // sau đó: lửa cháy trên đống đổ nát, cột khói đen
  for (const [x, z, a] of [[-1.45, -.4, 1.05], [-.9, -.8, 1.3], [-.4, .4, .75], [.35, -.9, 1.5], [.85, -.3, 1.05], [1.55, -.6, 1.3], [1.9, .3, .8], [-1.9, .5, .7], [0, -.3, 1], [-2.4, -.9, .8]]) L.push({ fl: 1, x, z, a: a * .92, sd: q() * 9, t0: .45 + q() * .4 });
  for (const [x, z, s] of [[-.5, -.9, 1], [1.5, -.8, .85]]) put(11, i => ({ loop: 3.3, t0: .9 + i / 11 * 3.3, life: 3.3, p: V(x, 1.1, z), v: V(.5 + q() * .25, 1.75, -.12), drag: .06, rise: .05, r0: .36 * s, r1: 1.35 * s, heat: .72, c: [.27, .25, .27], glow: .55, den: 7, al: .9, sm: 1 }));
  for (const [t0, x, z] of spots || []) { put(7, i => { const d = dir(i * 2.4, .15 + .8 * q()); return { real: t0, t0: q() * .05, life: 1.2 + q() * .5, p: V(x, .4, z), v: d.multiplyScalar(2.6 + q() * 2.6), drag: 3, rise: .9, r0: .45, r1: .95 + q() * .4, heat: 1.35, c: SOOT, glow: .5 }; }); put(10, i => ({ real: t0, t0: .02, life: 1.2 + q() * .4, p: V(x, .2, z), v: V(Math.cos(i * .63) * 5.5, .4, Math.sin(i * .63) * 5), drag: 3, rise: .3, r0: .3, r1: .75, c: DUST, glow: .3, den: 6 })); for (let i = 0; i < 2; i++) L.push({ fl: 1, real: t0, x: x + i * .5 - .25, z, a: .5, sd: q() * 9, t0: .3 }); }
  const SP = []; const sp = (n, x, y, z, real, k) => { for (let i = 0; i < n; i++) SP.push({ real, o: V(x, y, z), v: dir(q() * 6.283, q() * 1.05 - .05).multiplyScalar((6 + q() * 15) * k), l: .6 + q() * 1.5, w: (.014 + q() * .022) * (k > .8 ? 1 : .8), t0: q() * .05 }); }; sp(130, 0, 1, 0, null, 1); for (const [t0, x, z] of spots || []) sp(26, x, .4, z, t0, .55);
  const EM = Array.from({ length: 44 }, () => [q(), q(), q(), q()]), at = (s, a, o) => { const k = (1 - Math.exp(-1.5 * a)) / 1.5; return o.set(s.o.x + s.v.x * k, Math.max(.04, s.o.y + s.v.y * k - 3.4 * a * a), s.o.z + s.v.z * k); };
  return (t, e, dead) => {
    const o = []; for (const p of L) { let a = (p.real != null ? t - p.real : dead ? e : -1) - p.t0; if (a < 0 || p.real != null && dead) continue;
      if (p.fl) { const k = ease(clamp(a / .5)); o.push(flame(p.x, .05, p.z, p.a * (.7 + .3 * k) * (1 + .08 * Math.sin(t * 9 + p.sd)), p.sd, k)); continue; }
      if (p.loop) a %= p.loop; if (a > p.life) continue; const u = a / p.life, k = (1 - Math.exp(-p.drag * a)) / p.drag; let al = p.al == null ? 1 : p.al; if (p.sm) al *= clamp(a / .35); const heat = p.heat ? p.sm ? p.heat * Math.max(0, 1 - u * 4) : p.heat : 0; o.push(vol(p.p.x + p.v.x * k, Math.max(.1, p.p.y + p.v.y * k + p.rise * a), p.p.z + p.v.z * k, mix(p.r0, p.r1, 1 - Math.exp(-4 * u)) * (1 + .15 * u), u, p.sd, { heat, al, c: p.c, den: p.den, glow: (p.glow || 0) * (p.sm ? Math.max(0, 1 - u * 2.2) : Math.exp(-a * 1.3)) })); }
    for (const s of SP) { const a = (s.real != null ? t - s.real : dead ? e : -1) - s.t0; if (a < .01 || a > s.l || s.real != null && dead) continue; const u = a / s.l, A = at(s, a, V()), B = at(s, Math.max(0, a - .035 - .02 * (1 - u)), V()); o.push(spark(A, B, s.w, 1.9 * (1 - u) + .25, 2.2 * (1 - u * u))); }
    if (dead && e > .5) EM.forEach(([a, b, c, d]) => { const l = 1.8 + b * 1.6, u = ((e + a * l) % l) / l, x = (c - .5) * 4.4 + Math.sin(t * 2 + a * 20) * .25 + u * .9, y = .3 + u * (3 + d * 2.6), z = (d - .5) * 2 + Math.cos(t * 1.7 + c * 20) * .2; o.push(spark(V(x, y, z), V(x - .02, y - .06, z), .014 + b * .014, 1.1 * (1 - u) + .3, 2 * Math.sin(u * PI) * clamp((e - .5) * 2))); });
    return o; };
}
/* Đất cháy đen, nứt đỏ còn âm ỉ */
export function scorch() {
  noise(); const m = new T.Mesh(new T.PlaneGeometry(13, 10).rotateX(-PI / 2), new T.ShaderMaterial({ glslVersion: T.GLSL3, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { noise: { value: N2 }, k: { value: 0 }, hot: { value: 0 }, time: { value: 0 } }, vertexShader: 'out vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float k,hot,time;in vec2 p;out vec4 o;${NOISE}void main(){float r=length(p)/max(k,.01),n=fbm(p*5.),m=fbm(p*13.+4.),a=smoothstep(1.,.35,r+(n-.5)*.9+(m-.5)*.35)*.88;vec2 q=p*8.;q+=(vec2(vn(q*.7),vn(q*.7+9.))-.5)*1.6;float c=pow(1.-abs(vn(q)*2.-1.),11.)+.5*pow(1.-abs(vn(q*2.1+5.)*2.-1.),13.);float g=c*smoothstep(.62,.1,r)*hot*(.75+.5*vn(p*4.+time*1.5));vec3 d=mix(vec3(.05,.035,.03),vec3(.13,.09,.07),m);o=vec4(d*(1.-g)+vec3(3.2,.75,.08)*g,max(a,min(1.,g)));}` })); m.position.y = .045; m.renderOrder = 2; return m;
}
/* ---------- Khung hình cuối: cảnh + lửa khói + quầng sáng + sóng nổ bẻ cong + hơi nóng ---------- */
const FULL = 'out vec2 uv0;void main(){uv0=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const mat = (f, u) => new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: u, vertexShader: FULL, fragmentShader: 'in vec2 uv0;out vec4 o;\n' + f, depthTest: false, depthWrite: false }), tex = () => ({ value: null });
export class Post {
  constructor(R) {
    this.R = R; noise(); const h = { type: T.HalfFloatType, depthBuffer: false }; this.S = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4, depthTexture: new T.DepthTexture(4, 4) }); this.F = new T.WebGLRenderTarget(4, 4, h); this.B = Array.from({ length: 6 }, () => new T.WebGLRenderTarget(4, 4, h)); this.A = new T.WebGLRenderTarget(4, 4, h); this.D = new T.WebGLRenderTarget(4, 4, h); this.G = new T.WebGLRenderTarget(4, 4, h); this.lens = { focus: 5, blur: 0, ao: 1, ray: new T.Vector3() }; this.fire = new Fire(); this.q = 0; this.shock = new T.Vector4(); this.cam = new T.OrthographicCamera(); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.quad = new T.Mesh(g); this.quad.frustumCulled = false; this.w = new T.Scene(); this.w.add(this.quad);
    this.bright = mat('uniform sampler2D s,f;void main(){vec3 a=max(texture(s,uv0).rgb-1.3,0.)*1.3,F=texture(f,uv0).rgb;o=vec4(min(a,2.5)+max(F-.62,0.)*smoothstep(.35,.95,F.r-F.b),max(texture(f,uv0).r-1.4*texture(f,uv0).b-.3,0.));}', { s: tex(), f: tex() });
    this.down = mat('uniform sampler2D t;uniform vec2 px;void main(){o=(texture(t,uv0)*4.+texture(t,uv0+px)+texture(t,uv0-px)+texture(t,uv0+vec2(px.x,-px.y))+texture(t,uv0+vec2(-px.x,px.y)))/8.;}', { t: tex(), px: { value: new T.Vector2() } });
    this.up = mat('uniform sampler2D t;uniform vec2 px;void main(){o=(texture(t,uv0+vec2(-px.x*2.,0))+texture(t,uv0+vec2(px.x*2.,0))+texture(t,uv0+vec2(0,px.y*2.))+texture(t,uv0-vec2(0,px.y*2.))+2.*(texture(t,uv0+px)+texture(t,uv0-px)+texture(t,uv0+vec2(px.x,-px.y))+texture(t,uv0+vec2(-px.x,px.y))))/12.;}', { t: tex(), px: { value: new T.Vector2() } }); Object.assign(this.up, { transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor });
    // bóng tiếp xúc ở khe góc, chân tường, nách áo; kênh g: độ nhòe theo khoảng cách tới điểm lấy nét
    this.shade = mat(`uniform sampler2D depth;uniform vec2 nf,tn,res;uniform vec3 lens;uniform int taps;float Z(vec2 p){return nf.x*nf.y/(nf.y-texture(depth,p).r*(nf.y-nf.x));}
vec3 P(vec2 p){float z=Z(p);return vec3((p*2.-1.)*tn*z,-z);}
void main(){vec2 e=1./res;vec3 p=P(uv0),l=P(uv0-vec2(e.x,0)),r=P(uv0+vec2(e.x,0)),d=P(uv0-vec2(0,e.y)),t=P(uv0+vec2(0,e.y));vec3 dx=abs(l.z-p.z)<abs(r.z-p.z)?p-l:r-p,dy=abs(d.z-p.z)<abs(t.z-p.z)?p-d:t-p,n=normalize(cross(dx,dy));float z=-p.z,rad=clamp(.5/(z*tn.y*2.),.004,.12),s=0.,a0=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;
 for(int i=0;i<taps;i++){float k=(float(i)+.5)/float(taps),a=a0+float(i)*2.4;vec2 q=uv0+vec2(cos(a)*res.y/res.x,sin(a))*rad*sqrt(k);vec3 v=P(q)-p;float m=dot(v,v);s+=max(0.,dot(v,n)-.012*z*.4-.01)/(m+.02)*smoothstep(1.1,.2,m);}
 float c=clamp((z-lens.x)/max(lens.x,1.)-.12,0.,1.);c=max(c,clamp((lens.x-z)/lens.x-.35,0.,1.)*1.2);o=vec4(max(0.,1.-s*lens.z*1.5/float(taps)*.42)*step(z,90.)+step(90.,z),min(1.,c*lens.y),0.,1.);}`, { depth: tex(), nf: { value: new T.Vector2() }, tn: { value: new T.Vector2() }, res: { value: new T.Vector2() }, lens: { value: V() }, taps: { value: 12 } });
    // xóa phông: chỉ lấy mẫu từ chỗ cũng đang nhòe nên viền vật đứng gần không bị loang
    this.bokeh = mat(`uniform sampler2D s,a;uniform float asp;void main(){float c=texture(a,uv0).g;vec4 m=vec4(texture(s,uv0).rgb,1.)*.05;for(int i=0;i<26;i++){float k=sqrt((float(i)+.5)/26.),t=float(i)*2.4;vec2 q=uv0+vec2(cos(t)/asp,sin(t))*k*.017*max(c,.35);float w=smoothstep(.02,.3,texture(a,q).g)+.002;vec3 v=min(texture(s,q).rgb,3.);w*=1.+dot(v,vec3(.5));m+=vec4(v*w,w);}o=vec4(m.rgb/m.a,1.);}`, { s: tex(), a: tex(), asp: { value: 1 } });
    this.beam = mat('uniform sampler2D t;uniform vec3 ray;void main(){vec2 d=(ray.xy-uv0)/36.;vec2 p=uv0+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 c=vec3(0);float w=1.;for(int i=0;i<34;i++){c+=min(texture(t,p).rgb,3.)*w;w*=.955;p+=d;}o=vec4(c/34.*ray.z,1.);}', { t: tex(), ray: { value: V() } });
    this.last = mat(`uniform sampler2D s,f,b,hot,ao,dof,beam,depth;uniform vec2 px,nf,lens;uniform float asp,time,vig,ray;uniform vec4 shock;${NOISE}vec3 disp(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));}
void main(){vec2 d=(uv0-shock.xy)*vec2(asp,1.),off=vec2(0);float l=length(d)+1e-4,w=shock.z*.1+.012,q=(l-shock.z)/w,g=exp(-q*q)*shock.w;off-=d/l*g*.045/vec2(asp,1.);
 float h=min(texture(hot,uv0-vec2(0,.05)).a*1.5,1.);off+=(vec2(vn(uv0*vec2(asp,1.)*46.-vec2(0,time*7.)),vn(uv0*vec2(asp,1.)*46.+vec2(90,-time*6.)))-.5)*h*.0085;
 vec2 A=(texture(ao,uv0+off+px*vec2(1,.4)).rg+texture(ao,uv0+off+px*vec2(-1,-.4)).rg+texture(ao,uv0+off+px*vec2(.4,-1)).rg+texture(ao,uv0+off+px*vec2(-.4,1)).rg)*.25;vec3 c=vec3(texture(s,uv0+off*1.45).r,texture(s,uv0+off).g,texture(s,uv0+off*.55).b);float z=nf.x*nf.y/(nf.y-texture(depth,uv0+off).r*(nf.y-nf.x)),cc=max(clamp((z-lens.x)/max(lens.x,1.)-.12,0.,1.),clamp((lens.x-z)/lens.x-.35,0.,1.)*1.2)*lens.y;c=mix(c,texture(dof,uv0+off).rgb,smoothstep(.03,.3,cc));c*=mix(vec3(.3,.22,.34),vec3(1),clamp(A.r,0.,1.));c=c/(1.+max(max(c.r,max(c.g,c.b))-.8,0.)*.55);c=disp(c);vec4 F=texture(f,uv0+off*.5);vec3 bl=1.-exp(-texture(b,uv0).rgb*.27);
 c=(1.-exp(-F.rgb*1.15))+c*(1.-F.a)+bl*(1.-.5*F.a)+vec3(1.,.93,.78)*exp(-q*q*6.)*shock.w*.22;c+=(1.-exp(-texture(beam,uv0).rgb*ray))*(1.-.6*c);c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.16);vec2 v=uv0-.5;c*=1.-vig*dot(v,v);o=vec4(c+(vn(gl_FragCoord.xy*1.37)-.5)/255.,1.);}`, { s: tex(), f: tex(), b: tex(), hot: tex(), ao: tex(), depth: tex(), nf: { value: new T.Vector2() }, lens: { value: new T.Vector2() }, dof: tex(), beam: tex(), px: { value: new T.Vector2() }, ray: { value: 0 }, noise: { value: N2 }, asp: { value: 1 }, time: { value: 0 }, vig: { value: .38 }, shock: { value: this.shock } });
  }
  size(w, h) { this.W = w; this.H = h; this.S.setSize(w, h); const k = [1, .72, .5][this.q] * Math.min(.5, 1000 / w), a = Math.max(2, Math.round(w * k)), b = Math.max(2, Math.round(h * k)); this.F.setSize(a, b); const hw = Math.max(2, w >> 1), hh = Math.max(2, h >> 1); this.A.setSize(hw, hh); this.D.setSize(hw, hh); this.G.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2)); this.shade.uniforms.taps.value = [14, 9, 6][this.q]; this.B.forEach((x, i) => x.setSize(Math.max(2, a >> i + 1), Math.max(2, b >> i + 1))); this.fire.u.steps.value = [20, 15, 11][this.q]; }
  pass(m, to) { this.quad.material = m; this.R.setRenderTarget(to); this.R.render(this.w, this.cam); }
  draw(world, cam, list, t, rect) {
    const R = this.R, f = this.fire, u = f.u; R.setRenderTarget(this.S); R.render(world, cam); f.fill(list, cam); u.depth.value = this.S.depthTexture; u.res.value.set(this.F.width, this.F.height); u.nf.value.set(cam.near, cam.far, 0); u.time.value = t; const c = R.getClearColor(new T.Color()), a = R.getClearAlpha(); R.setClearColor(0, 0); R.setRenderTarget(this.F); R.render(f.w, cam); R.setClearColor(c, a);
    const h = this.lens, q = this.shade.uniforms, tn = Math.tan(cam.fov * Math.PI / 360), l = this.last.uniforms; q.depth.value = this.S.depthTexture; q.nf.value.set(cam.near, cam.far); q.tn.value.set(tn * cam.aspect, tn); q.res.value.set(this.A.width, this.A.height); q.lens.value.set(h.focus, h.blur, h.ao); this.pass(this.shade, this.A);
    if (h.blur > .02 && this.q < 2) { const k = this.bokeh.uniforms; k.s.value = this.S.texture; k.a.value = this.A.texture; k.asp.value = cam.aspect; this.pass(this.bokeh, this.D); }
    this.bright.uniforms.s.value = this.S.texture; this.bright.uniforms.f.value = this.F.texture; this.pass(this.bright, this.B[0]); const px = (m, x) => { m.uniforms.t.value = x.texture; m.uniforms.px.value.set(.5 / x.width, .5 / x.height); }; for (let i = 1; i < 6; i++) { px(this.down, this.B[i - 1]); this.pass(this.down, this.B[i]); }
    if (h.ray.z > .01) { this.beam.uniforms.t.value = this.B[1].texture; this.beam.uniforms.ray.value.copy(h.ray); this.pass(this.beam, this.G); }
    R.autoClear = false; for (let i = 5; i > 0; i--) { px(this.up, this.B[i]); this.pass(this.up, this.B[i - 1]); } R.autoClear = true;
    l.depth.value = this.S.depthTexture; l.nf.value.copy(q.nf.value); l.lens.value.set(h.focus, h.blur); l.ao.value = this.A.texture; l.dof.value = h.blur > .02 && this.q < 2 ? this.D.texture : this.S.texture; l.beam.value = this.G.texture; l.ray.value = h.ray.z > .01 ? 1 : 0; l.px.value.set(1 / this.A.width, 1 / this.A.height); l.s.value = this.S.texture; l.f.value = this.F.texture; l.b.value = this.B[0].texture; l.hot.value = this.B[2].texture; l.asp.value = cam.aspect; l.time.value = t; R.setViewport(...rect); R.setScissor(...rect); R.setScissorTest(true); this.pass(this.last, null); R.setScissorTest(false);
  }
  dispose() { this.S.depthTexture.dispose(); [this.S, this.F, this.A, this.D, this.G, ...this.B].forEach(x => x.dispose()); }
}
