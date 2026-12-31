/* Pháo hoa Tết trong phim: từng chùm sao màu nở trên trời sau vụ nổ. Tính thẳng từ thời gian nên tua tới đâu cũng y nhau */
import * as T from 'three';
import { rng, TEAM } from './util.js';
const TAIL = 9, HUE = ['#ff2438', '#ffb400', '#ff4fa6', '#a24dff', '#2f8bff', '#2fd05a', '#ffb400'];
/* [lúc nổ, x, y, z, tầm xòe, kiểu] */
const SHOW = [[-5.1, -5, 7.5, -8, 3.8, 0], [-4.3, 5.4, 8.4, -9, 4.2, 2], [-3.4, -7, 6.6, -9, 3.8, 3], [-2.6, 3.6, 7.6, -9, 4.2, 0], [-1.9, -4, 8.4, -9, 4, 1], [-1.35, -7, 24, -13, 6, 0], [-1.15, 8, 19, -14, 6, 2], [-.9, -8, 13, -14, 5.5, 3], [-.62, 7, 8, -12, 5, 0], [-.4, -5.5, 6, -11, 4, 1], [.02, 0, 2, 2.4, 5.4, 0], [.14, 0, 2.4, 2.4, 3.6, 1], [.42, -3.6, 4.6, 1, 3, 0], [.6, 3.8, 5, 1, 3.2, 2], [.8, .2, 6.2, 1.5, 3.6, 3], [1, -.4, 8.6, -6, 4.8, 0], [1.3, -7, 8, -7, 4.4, 2], [1.55, 7.2, 6.4, -6, 4.2, 0], [1.7, -3, 5, 1, 3, 3], [1.9, 2, 9, -7, 4.2, 2], [2.3, -4, 7.6, -6, 3.8, 3], [2.75, 5.4, 8.2, -7, 4, 0], [3.2, -7.4, 6.4, -7, 3.6, 2], [3.6, .6, 8.4, -7, 4.2, 1], [4.1, 6.6, 6.8, -7, 3.8, 3], [4.6, -3.6, 8.4, -7, 4.2, 0], [5.2, 3, 7.8, -7, 4.2, 2], [5.8, -6, 7, -7, 3.8, 0]];
export function pyro() {
  const q = rng(2027), P = [], D = [], A = [], C = [], c = new T.Color(), c2 = new T.Color();
  SHOW.forEach(([t0, x, y, z, r, kind], b) => { const n = kind === 1 ? 60 : kind === 3 ? 100 : 130; c.set(HUE[(b + 4) % 7]); c2.set(HUE[b % 7]); if (kind === 2) c.set('#ffb400');
    for (let i = 0; i < n; i++) { let d; if (kind === 1) { const a = i / n * 6.283; d = [Math.cos(a), Math.sin(a) * .8, Math.sin(a) * .6]; } else if (kind === 3) { const a = i / n * 6.283, k = i % 7 ? .5 + .5 * Math.abs(Math.sin(a * 2.5)) : .2; d = [Math.cos(a) * k, Math.sin(a) * k, 0]; } else { const h = 1 - 2 * (i + .5) / n, a = i * 2.39996, k = Math.sqrt(1 - h * h), s = i % 3 ? 1 : .5; d = [Math.cos(a) * k * s, h * s, Math.sin(a) * k * s]; }
      const life = (kind === 2 ? 2.4 : 1.5) + q() * .6, col = (kind === 0 && i % 3 === 0) || (kind === 3 && i % 7 === 0) ? c2 : c, v = r * (.94 + q() * .1);
      for (let j = 0; j < TAIL; j++) { P.push(x, y, z); D.push(d[0] * v, d[1] * v, d[2] * v); A.push(t0, life, j / TAIL, kind === 2 ? 1 : 0); C.push(col.r, col.g, col.b); } } });
  const g = new T.BufferGeometry(), at = (n, a, s) => g.setAttribute(n, new T.Float32BufferAttribute(a, s)); at('position', P, 3); at('dir', D, 3); at('inf', A, 4); at('col', C, 3);
  const u = { t: { value: -1 }, px: { value: 600 }, k: { value: 1 } }, m = new T.Points(g, new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, vertexShader: `attribute vec3 dir,col;attribute vec4 inf;uniform float t,px;varying vec4 vC;
void main(){float a=t-inf.x-inf.z*(inf.w>.5?.42:.2),u=(t-inf.x)/inf.y;vec3 p=position;float k=1.-exp(-2.6*max(a,0.));p+=dir*k;p.y-=(inf.w>.5?1.15:.35)*a*a;vec4 e=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;
float on=step(0.,a)*step(u,1.),f=pow(1.-u,.6)*(1.-inf.z*.7);if(u>.7)f*=.55+.45*sin(t*60.+dir.x*40.);vC=vec4(mix(col*2.6,vec3(3.2),.4*step(inf.z,.01)*(1.-u)),on*f);gl_PointSize=on*px*(.33-.19*inf.z)*(1.-.35*u)/max(.5,-e.z);if(on<.5)gl_Position=vec4(2.,2.,2.,1.);}`,
    fragmentShader: 'uniform float k;varying vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.1,d);gl_FragColor=vec4(vC.rgb,a*vC.a*k);}' })); m.frustumCulled = false; m.renderOrder = 8; m.visible = false; m.u = u; return m;
}
