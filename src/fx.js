/* Khói lửa, tia lửa, mưa và phần xử lý hình cuối (bóng khe, nhoè xa gần, hạt phim) */
import * as T from 'three';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { noiseTexture } from './surf.js';
import { V, rng } from './util.js';
export class Puffs {   // mỗi mảng khói tự cháy rồi nguội
  constructor(max = 620) {
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    for (const k of ['A', 'B', 'K']) { this[k] = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4); g.setAttribute(k, this[k]); } this.max = max;
    this.mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor,
      uniforms: { nz: { value: noiseTexture() }, fire: { value: V() }, fireI: { value: 0 }, amb: { value: new T.Color(.2, .22, .32) }, sun: { value: new T.Color(.3, .33, .45) }, sdir: { value: V(-.5, .75, .35) } },
      vertexShader: `attribute vec4 A,B,K;varying vec2 q;varying vec4 b,k;varying vec3 w;void main(){float c=cos(B.x),s=sin(B.x);q=position.xy;b=B;k=K;vec2 p=mat2(c,s,-s,c)*position.xy*A.w;vec4 m=viewMatrix*vec4(A.xyz,1.);w=A.xyz+(vec4(p,0,0)*viewMatrix).xyz;m.xy+=p;gl_Position=projectionMatrix*m;}`,
      fragmentShader: `uniform sampler2D nz;uniform vec3 fire,amb,sun,sdir;uniform float fireI;varying vec2 q;varying vec4 b,k;varying vec3 w;
        float N(vec2 p){vec2 s=b.y*vec2(.37,.71);vec2 wp=(texture2D(nz,p*.09+s*2.).rb-.5)*.35;return texture2D(nz,p*.15+wp+s+vec2(0,-b.z*.12)).r*.55+texture2D(nz,p*.36-s+wp+vec2(b.z*.15,-b.z*.2)).r*.27+texture2D(nz,p*.8+s*2.).b*.18;}
        void main(){float r=length(q);if(r>1.)discard;float n=N(q);float e=(1.-r)*1.55+(n-.5)*3.1-.32-b.z*.35;float d=smoothstep(0.,.62,e);if(d<.004)discard;
        float nx=N(q+vec2(.1,0))-n,ny=N(q+vec2(0,.1))-n;vec3 nor=normalize(vec3(q.x*.7-nx*6.,q.y*.7-ny*6.,.75));float c=cos(b.x),s=sin(b.x);nor.xy=mat2(c,s,-s,c)*nor.xy;
        float dif=clamp(dot(nor,(viewMatrix*vec4(normalize(sdir),0.)).xyz)*.65+.35,0.,1.);vec3 L=fire-w;float dl=length(L);float warm=fireI/(1.+dl*dl*.35)*clamp(dot(nor,vec3(normalize((viewMatrix*vec4(L,0.)).xyz)))*.6+.5,0.,1.);
        vec3 smoke=k.rgb*(amb*(.65+.35*nor.y)+sun*dif*(.6+.5*n)+vec3(1.,.4,.11)*warm)*(.72+.5*n);
        float h=b.w*(e*.95+(n-.42)*2.1);vec3 f=vec3(1.5,.22,.012)*smoothstep(.04,.6,h)+vec3(1.7,.8,.05)*smoothstep(.5,1.25,h)+vec3(1.3,1.5,.7)*smoothstep(1.35,2.5,h);
        float a=d*k.a*smoothstep(0.,.35,w.y+.12);gl_FragColor=vec4(smoke*a+f*a*smoothstep(0.,.25,b.w),a);}` });
    this.mesh = new T.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
  }
  draw(list, cam) {
    const f = cam.getWorldDirection(V()), n = Math.min(this.max, list.length); for (const p of list) p.z = (p.x - cam.position.x) * f.x + (p.y - cam.position.y) * f.y + (p.w - cam.position.z) * f.z;
    list.sort((a, b) => b.z - a.z); if (list.length > n) list.splice(0, list.length - n);
    for (let i = 0; i < n; i++) { const p = list[i], near = Math.min(1, Math.max(0, (p.z - .4) / (1 + p.r))); this.A.setXYZW(i, p.x, p.y, p.w, p.r); this.B.setXYZW(i, p.rot, p.seed, p.u, p.heat); this.K.setXYZW(i, p.c[0], p.c[1], p.c[2], p.al * near); }
    this.A.needsUpdate = this.B.needsUpdate = this.K.needsUpdate = true; this.mesh.geometry.instanceCount = n;
  }
}
export function rain() {   // hạt mưa quanh ống kính + vòng nước dưới đất
  const g = new T.InstancedBufferGeometry(), n = 5200, r = rng(3), a = new Float32Array(n * 4).map(r); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('R', new T.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
  const u = { t: { value: 0 }, c: { value: V() }, k: { value: 1 }, col: { value: new T.Color(.5, .58, .72) } }, base = { transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: u };
  const m = new T.Mesh(g, new T.ShaderMaterial({ ...base, side: T.DoubleSide, vertexShader: `attribute vec4 R;uniform float t;uniform vec3 c;varying float y,al;void main(){vec3 B=vec3(18.,12.,18.);vec3 p=R.xyz*B;p.y-=t*(11.+R.w*4.);p.x-=t*1.6;p=mod(p-c+B*.5,B)-B*.5+c;vec4 v=viewMatrix*vec4(p,1.);vec4 v2=viewMatrix*vec4(p+vec3(.05,.36,0.)*(.7+R.w*.6),1.);vec4 q=mix(v,v2,position.y);float w=.0016+.00055*-v.z;q.x+=position.x*w;y=position.y;al=smoothstep(.5,2.,-v.z)*step(0.,p.y)*(.0036/w);gl_Position=projectionMatrix*q;}`, fragmentShader: 'uniform vec3 col;uniform float k;varying float y,al;void main(){gl_FragColor=vec4(col*al*k*.32*y*(1.-y)*4.,1.);}' })); m.frustumCulled = false; m.renderOrder = 6;
  const g2 = new T.InstancedBufferGeometry(); g2.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3)); g2.setIndex([0, 2, 1, 0, 3, 2]); g2.setAttribute('R', new T.InstancedBufferAttribute(a.slice(0, 900 * 4), 4)); g2.instanceCount = 900;
  const s = new T.Mesh(g2, new T.ShaderMaterial({ ...base, side: T.DoubleSide, vertexShader: `attribute vec4 R;uniform float t;uniform vec3 c;varying vec2 q;varying float a;void main(){float T=t*2.6+R.w*9.;a=fract(T);float i=floor(T);vec2 h=fract(sin(vec2(dot(R.xy,vec2(12.9,78.2)),dot(R.zy,vec2(39.3,11.1)))+i*vec2(1.7,2.3))*4375.5);vec2 p=(h-.5)*13.+c.xz;q=position.xz;float s=.02+.09*a;gl_Position=projectionMatrix*viewMatrix*vec4(p.x+position.x*s,.03,p.y+position.z*s,1.);}`, fragmentShader: 'uniform vec3 col;uniform float k;varying vec2 q;varying float a;void main(){float r=length(q);float w=smoothstep(.28,.0,abs(r-.7));gl_FragColor=vec4(col*w*(1.-a)*k*.5,1.);}' })); s.frustumCulled = false; s.renderOrder = 4;
  const G = new T.Group(); G.add(m, s); G.u = u; return G;
}
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class LensPass extends Pass {   // bóng khe + nhoè hậu cảnh
  constructor(cam) {
    super(); this.cam = cam; const o = { type: T.HalfFloatType, depthBuffer: false }; this.a = new T.WebGLRenderTarget(8, 8, { ...o, type: T.UnsignedByteType }); this.b = this.a.clone();
    const dep = 'uniform sampler2D dep;uniform vec4 P;float Z(vec2 u){float d=texture2D(dep,u).x*2.-1.;return P.w/(d+P.z);}vec3 pos(vec2 u){float z=Z(u);return vec3((u*2.-1.)*P.xy*z,-z);}';
    this.ao = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { dep: { value: null }, P: { value: new T.Vector4() }, R: { value: .4 } }, vertexShader: VS, fragmentShader: `${dep}uniform float R;varying vec2 v;void main(){vec3 p=pos(v);float z=-p.z;if(z>60.){gl_FragColor=vec4(1.);return;}vec2 px=1./vec2(textureSize(dep,0));vec3 a=pos(v+vec2(px.x,0.))-p,a2=p-pos(v-vec2(px.x,0.)),b=pos(v+vec2(0.,px.y))-p,b2=p-pos(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(a2.z)?a:a2,abs(b.z)<abs(b2.z)?b:b2));
      float r0=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,o=0.;float rs=min(R/(z*P.x*2.),.22);vec2 asp=vec2(1.,P.x/P.y);for(int i=0;i<18;i++){float f=(float(i)+.5)/18.;float an=r0+float(i)*2.4;vec2 u=v+vec2(cos(an),sin(an))*asp*rs*f;vec3 d=pos(u)-p;float l=length(d);float c=dot(n,d)/(l+.0001);o+=max(0.,c-.07-z*.005)*smoothstep(R*1.6,R*.25,l);}gl_FragColor=vec4(clamp(1.-o/18.*2.6,0.,1.));}` });
    this.bl = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { dep: { value: null }, P: { value: new T.Vector4() }, s: { value: null }, d: { value: new T.Vector2() } }, vertexShader: VS, fragmentShader: `${dep}uniform sampler2D s;uniform vec2 d;varying vec2 v;void main(){float z=Z(v),o=0.,w=0.;for(int i=-4;i<=4;i++){vec2 u=v+d*float(i);float k=exp(-abs(Z(u)-z)*9./(1.+z*.15))*exp(-float(i*i)*.06);o+=texture2D(s,u).r*k;w+=k;}gl_FragColor=vec4(o/w);}` });
    this.mx = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { dep: { value: null }, P: { value: new T.Vector4() }, c: { value: null }, s: { value: null }, foc: { value: 2 }, ap: { value: 0 }, k: { value: 1 } }, vertexShader: VS, fragmentShader: `${dep}uniform sampler2D c,s;uniform float foc,ap,k;varying vec2 v;float coc(float z){return clamp(ap*abs(z-foc)/max(z,.05),0.,.016);}vec3 C(vec2 u){vec3 q=min(texture2D(c,u).rgb,vec3(7.));float l=dot(q,vec3(.3,.6,.1));return q*mix(mix(1.,texture2D(s,u).r,k),1.,smoothstep(.7,2.,l));}
      void main(){float z=Z(v),R=coc(z);vec3 o=C(v);float w=1.;float mr=max(R,.0);vec2 asp=vec2(1.,P.x/P.y);float r0=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;float big=max(mr,min(ap*.6,.012));if(ap>0.)for(int i=0;i<48;i++){float f=sqrt((float(i)+.5)/48.);float a=r0+float(i)*2.39996;vec2 u=v+vec2(cos(a),sin(a))*asp*big*f;float zs=Z(u),rs=coc(zs);if(zs>z+.1)rs=min(rs,R);float m=smoothstep(big*f-.0012,big*f+.0012,rs);vec3 q=C(u);o+=q*m;w+=m;}gl_FragColor=vec4(o/w,1.);}` });
    this.q = new FullScreenQuad();
  }
  setSize(w, h) { this.a.setSize(w >> 1, h >> 1); this.b.setSize(w >> 1, h >> 1); }
  render(R, out, inp) {
    const c = this.cam, e = c.projectionMatrix.elements, n = c.near, f = c.far, P = new T.Vector4(1 / e[0], 1 / e[5], -(f + n) / (f - n), -2 * f * n / (f - n)), go = (m, t) => { m.uniforms.dep.value = inp.depthTexture; m.uniforms.P.value.copy(P); this.q.material = m; R.setRenderTarget(t); this.q.render(R); };
    go(this.ao, this.a); this.bl.uniforms.s.value = this.a.texture; this.bl.uniforms.d.value.set(1.3 / this.a.width, 0); go(this.bl, this.b); this.bl.uniforms.s.value = this.b.texture; this.bl.uniforms.d.value.set(0, 1.3 / this.a.height); go(this.bl, this.a);
    this.mx.uniforms.c.value = inp.texture; this.mx.uniforms.s.value = this.a.texture; go(this.mx, this.renderToScreen ? null : out);
  }
}
