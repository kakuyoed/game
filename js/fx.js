/* Lớp đồ họa WebGL phủ lên bản đồ: khói lửa mô phỏng chất lỏng, cầu lửa dựng khối 3D, sóng xung kích bẻ cong mặt đất, hơi nóng,
   ánh sáng hắt lên mái nhà, quầng rực (bloom), nước lấp lánh. Máy không hỗ trợ thì trả về null, game vẽ kiểu cũ. */
(function (root) {
  const CTC = root.CTC;
  const HEAD = '#version 300 es\nprecision highp float;precision highp sampler2D;\n';
  const NOISE = `uniform sampler2D noise;float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(noise,(i+f+.5)/256.).r;}
float bil(vec2 p){float a=.55,s=0.;for(int i=0;i<5;i++){s+=a*abs(2.*vn(p)-1.);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.46;}return s;}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}`;
  const FULL = HEAD + 'out vec2 uv;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);uv=p*.5+.5;gl_Position=vec4(p,0,1);}';
  // k: 0 ngọn lửa, 1 cầu lửa rồi thành khói, 2 đuôi lửa của tên lửa và thiên thạch, 3 bụi
  const QV = HEAD + `layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in vec4 c;uniform vec4 view;out vec2 p;flat out vec4 B;flat out vec4 K;
void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;p=q;B=b;K=c;float s=sin(b.x),o=cos(b.x);q*=a.zw;q=mat2(o,s,-s,o)*q;vec2 w=(a.xy+q-view.xy)/view.zw;gl_Position=vec4(w*2.-1.,0,1);}`;
  const QF = HEAD + NOISE + `uniform highp sampler3D vol;uniform int steps;uniform float time;in vec2 p;flat in vec4 B;flat in vec4 K;out vec4 o;
float n3(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(vol,(i+f+.5)/64.).r;}
float fb3(vec3 p){return .54*n3(p)+.29*n3(p*2.1+3.7)+.17*n3(p*4.4+9.1);}
vec3 ramp(float t){t=max(t,0.);return vec3(2.1*smoothstep(.04,.85,t),1.55*smoothstep(.24,1.2,t),1.1*smoothstep(.8,1.8,t));}
void main(){float kind=B.y,u=B.z,sd=B.w,heat=K.x,al=K.y;
 if(kind<.5){float y=(1.-p.y)*.5,x=p.x;float n=fbm(vec2(x*2.4+sd,p.y*2.6+time*5.2)+sd*3.),m=fbm(vec2(x*5.5-sd,p.y*5.+time*9.));
  x+=(n-.5)*2.6*y;float d=1.-abs(x)*(1.5+y*1.5)-y*1.05+(m-.45)*1.7*(.25+y);d*=smoothstep(0.,.07,y);float t=clamp(d,0.,1.3)*heat;
  float e=smoothstep(.02,.34,d)*al;o=vec4(ramp(t*1.25)*e,e*.72);return;}
 if(kind>1.5&&kind<2.5){float x=(p.x+1.)*.5,y=p.y;float n=fbm(vec2(x*20.+time*42.,y*7.+sd)),w=mix(.1,.62,pow(x,1.4));
  float d=1.-abs(y+(n-.5)*.8*(1.-x))/w;d-=(1.-x)*.85*(.5+n);d*=smoothstep(1.,.9,x);float e=smoothstep(0.,.45,d)*al;o=vec4(ramp(d*heat*1.4)*e,e*.45);return;}
 if(kind>3.5){float r=length(p);vec2 q=p*7.+sd*9.;float n=vn(q),m=vn(q*2.3+5.);float cr=pow(1.-abs(n*2.-1.),9.)+.6*pow(1.-abs(m*2.-1.),12.);
  float e=smoothstep(1.,.25,r+(m-.5)*.3),t=(cr*1.2+.55*exp(-r*r*5.))*pow(1.-u,1.5);o=vec4(ramp(t*heat)*e*al*smoothstep(0.,.05,u),0.);return;}
 // Cầu lửa dựng khối: bắn tia xuyên qua mây nhiễu 3D, phần nóng tự sáng, phần nguội thành khói và đổ bóng lên chính nó
 float r2=dot(p,p);if(r2>1.)discard;float R=mix(.4,.9,1.-exp(-5.5*u)),zz=sqrt(1.-r2),st=2.*zz/float(steps),T=1.,cool=pow(1.-u,1.25),fl=.55*exp(-u*13.);
 vec3 c=vec3(0),sh=vec3(sd*3.1,sd*1.7+time*.35,-time*.25);float fr=4.4-1.7*u,jit=vn(gl_FragCoord.xy*1.7)*st;
 for(int i=0;i<steps;i++){vec3 q=vec3(p,zz-jit-st*float(i));float n=fb3(q*fr+sh),l=length(q),d=(R-l)*2.2+(n-.52)*4.6;if(d>0.){d=min(d,1.5);
   float n2=n3((q+vec3(-.16,-.22,.2))*fr+sh),lit=exp(-max(0.,(R-length(q+vec3(-.16,-.22,.2)))*1.6+(n2-.5)*4.6)*1.1);
   float t=heat*((.72-l/R*.5+(n-.5)*3.6)*cool-u*.34+fl*.8);vec3 e=ramp(t)*1.25+mix(vec3(.03,.028,.034),vec3(.5,.45,.42),lit)*(1.-smoothstep(.1,.55,t));
   float a=1.-exp(-d*st*8.);c+=T*a*e;T*=1.-a;if(T<.03)break;}}
 float fade=(1.-smoothstep(.5,1.,u))*al;o=vec4(c*fade,(1.-T)*fade);}`;
  /* ---------- Mô phỏng chất lỏng: vận tốc (xy) và nguồn giãn nở (z); chất: r muội, g nhiệt, b bụi, a hơi trắng ---------- */
  const SPV = HEAD + `in vec2 p;flat in vec4 B;flat in vec4 K;out vec4 o;void main(){float g=max(0.,exp(-dot(p,p)*3.)-.05);o=vec4(K.xy*g,K.z*g,0);}`;
  const SPD = HEAD + NOISE + `in vec2 p;flat in vec4 B;flat in vec4 K;out vec4 o;void main(){float n=fbm(p*3.2+B.w*13.),g=max(0.,exp(-dot(p,p)*2.6)-.075)*smoothstep(.22,.72,n)*1.7;o=K*g;}`;
  const CURL = HEAD + `uniform sampler2D vel;uniform vec2 px;uniform float h;in vec2 uv;out vec4 o;void main(){o=vec4((texture(vel,uv+vec2(px.x,0)).y-texture(vel,uv-vec2(px.x,0)).y-texture(vel,uv+vec2(0,px.y)).x+texture(vel,uv-vec2(0,px.y)).x)*.5/h);}`;
  const ADV = HEAD + `uniform sampler2D vel,dye,curl,noise;uniform vec2 px,inv;uniform float dt,time;in vec2 uv;out vec4 o;void main(){vec4 c=texture(vel,uv-dt*texture(vel,uv).xy*inv);vec4 D=texture(dye,uv);
 c.xy*=exp(-1.1*dt);c.z*=exp(-11.*dt);c.y-=dt*(min(D.g,1.2)*120.+min(D.r,2.)*9.+D.a*9.-D.b*3.);c.x+=dt*(D.r+D.a)*9.;
 float l=abs(texture(curl,uv-vec2(px.x,0)).r),r=abs(texture(curl,uv+vec2(px.x,0)).r),t=abs(texture(curl,uv-vec2(0,px.y)).r),b=abs(texture(curl,uv+vec2(0,px.y)).r),w=texture(curl,uv).r;
 vec2 g=vec2(r-l,b-t);g/=length(g)+.02;c.xy+=dt*30.*vec2(g.y,-g.x)*clamp(w,-9.,9.);float den=min(D.r+D.b+D.g+D.a,1.);vec2 nq=uv/inv*.05;vec2 nz=vec2(texture(noise,(nq*3.1+vec2(time*1.3,0))/256.).r-texture(noise,(nq*3.1+vec2(40,time*1.7))/256.).r,texture(noise,(nq*3.1+vec2(80,-time*1.5))/256.).r-texture(noise,(nq*3.1+vec2(120,time))/256.).r);c.xy+=dt*den*nz*120.;vec2 e=smoothstep(vec2(0),vec2(.02),uv)*smoothstep(vec2(0),vec2(.02),1.-uv);c.xy=clamp(c.xy,-420.,420.)*e.x*e.y;o=vec4(c.xyz,0);}`;
  const DIV = HEAD + `uniform sampler2D vel;uniform vec2 px;uniform float h;in vec2 uv;out vec4 o;void main(){o=vec4((texture(vel,uv+vec2(px.x,0)).x-texture(vel,uv-vec2(px.x,0)).x+texture(vel,uv+vec2(0,px.y)).y-texture(vel,uv-vec2(0,px.y)).y)*.5/h-texture(vel,uv).z);}`;
  const JAC = HEAD + `uniform sampler2D prs,dv;uniform vec2 px;uniform float h;in vec2 uv;out vec4 o;void main(){o=vec4((texture(prs,uv+vec2(px.x,0)).r+texture(prs,uv-vec2(px.x,0)).r+texture(prs,uv+vec2(0,px.y)).r+texture(prs,uv-vec2(0,px.y)).r-h*h*texture(dv,uv).r)*.25);}`;
  const GRAD = HEAD + `uniform sampler2D prs,vel;uniform vec2 px;uniform float h;in vec2 uv;out vec4 o;void main(){vec4 v=texture(vel,uv);v.xy-=.5/h*vec2(texture(prs,uv+vec2(px.x,0)).r-texture(prs,uv-vec2(px.x,0)).r,texture(prs,uv+vec2(0,px.y)).r-texture(prs,uv-vec2(0,px.y)).r);o=v;}`;
  const FLOW = HEAD + `uniform sampler2D vel,dye;uniform vec2 inv;uniform float dt;in vec2 uv;out vec4 o;void main(){vec4 c=texture(dye,uv-dt*texture(vel,uv).xy*inv);float T=c.g;c.r+=T*dt*.55;c*=exp(-dt*vec4(.85,2.4,1.1,1.2));c.g=max(0.,c.g-dt*.2);o=clamp(c-vec4(dt*.014),vec4(0),vec4(1.9,1.05,1.7,1.9));}`;
  const BRIGHT = HEAD + `uniform sampler2D fire,flat2,dye;in vec2 uv;out vec4 o;void main(){float T=texture(dye,uv).g;vec3 f=max(texture(fire,uv).rgb-.62,0.)+vec3(1.3,.5,.1)*smoothstep(.35,1.2,T)*.7;vec4 c=texture(flat2,uv);
 float m=max(c.r,max(c.g,c.b));f+=c.rgb*smoothstep(.72,1.,m)*smoothstep(.16,.42,c.r-c.b)*.8;o=vec4(f,max(texture(fire,uv).r-.5,0.)+T*.45);}`;
  const DOWN = HEAD + `uniform sampler2D t;uniform vec2 px;in vec2 uv;out vec4 o;void main(){o=texture(t,uv)*4.;o+=texture(t,uv+px);o+=texture(t,uv-px);o+=texture(t,uv+vec2(px.x,-px.y));o+=texture(t,uv+vec2(-px.x,px.y));o/=8.;}`;
  const UP = HEAD + `uniform sampler2D t;uniform vec2 px;in vec2 uv;out vec4 o;void main(){o=texture(t,uv+vec2(-px.x*2.,0));o+=texture(t,uv+vec2(px.x*2.,0));o+=texture(t,uv+vec2(0,px.y*2.));o+=texture(t,uv-vec2(0,px.y*2.));o+=2.*(texture(t,uv+px)+texture(t,uv-px)+texture(t,uv+vec2(px.x,-px.y))+texture(t,uv+vec2(-px.x,px.y)));o/=12.;}`;
  const NL = 28, NS = 8;
  const FINAL = HEAD + NOISE + `uniform sampler2D map,flat2,fire,bloom,hot,dye;uniform vec2 dpx;uniform vec4 view,land,dusk;uniform float time,river,hasMap;uniform int nl,ns;uniform vec4 L[${NL}];uniform vec4 S[${NS}];in vec2 uv;out vec4 o;
vec2 U(vec2 b){return (b-view.xy)/view.zw;}
vec3 ground(vec2 u){vec3 c=texture(map,u).rgb;vec4 f=texture(flat2,u);return f.rgb+c*(1.-f.a);}
vec3 heat(float t){return vec3(2.*smoothstep(.04,.5,t),1.25*smoothstep(.22,1.05,t),.8*smoothstep(.75,1.7,t));}
void main(){vec2 v=vec2(uv.x,1.-uv.y),b=view.xy+v*view.zw,off=vec2(0);float mask=0.,ca=0.,rim=0.;
 float in0=step(0.,b.x)*step(b.x,land.x)*step(0.,b.y)*step(b.y,land.y)*hasMap;
 for(int i=0;i<ns;i++){vec2 d=b-S[i].xy;float l=length(d)+.001,w=S[i].z*.11+3.5,q=(l-S[i].z)/w,g=exp(-q*q)*S[i].w;off-=d/l*g*9.;ca+=g;mask=max(mask,smoothstep(.03,.2,g));rim+=exp(-q*q*7.)*S[i].w;}
 float h=min(texture(hot,v+vec2(0,.05)).r*1.3,1.);
 if(h>.03){off+=(vec2(vn(b*.42+vec2(0,time*9.)),vn(b*.42+vec2(90,time*8.)))-.5)*h*2.4;mask=max(mask,smoothstep(.03,.2,h));}
 mask*=in0;vec3 base=vec3(0);
 if(mask>0.){vec2 e=clamp(b+off,vec2(1),land.xy-1.);base=vec3(ground(U(mix(e,b+off*1.5,min(ca,1.)))).r,ground(U(e)).g,ground(U(mix(e,b+off*.5,min(ca,1.)))).b);}
 vec3 add=vec3(0),amb=vec3(0);
 if(in0>0.){vec3 alb=texture(map,U(b+off)).rgb;const vec3 lw=vec3(.3,.59,.11);vec2 px=vec2(.8)/view.zw;float c0=dot(alb,lw);
  vec2 gr=vec2(dot(texture(map,U(b+off)+vec2(px.x,0)).rgb,lw)-c0,dot(texture(map,U(b+off)+vec2(0,px.y)).rgb,lw)-c0);vec3 N=normalize(vec3(-gr*2.2,.55));
  vec3 sum=vec3(0);for(int i=0;i<nl;i++){vec2 d=L[i].xy-b;float l=length(d),k=max(0.,1.-l/L[i].z);k*=k;if(k>0.){float df=max(0.,dot(N,normalize(vec3(d/L[i].z*2.4,.5))));vec3 lc=k*L[i].w*mix(vec3(1.,.4,.1),vec3(1.,.86,.6),k);sum+=lc*(.3+.95*df);amb+=lc;}}
  sum=sum/(1.+.8*max(sum.r,sum.g));add+=alb*sum*1.5+sum*.04;
  float ry=(b.y-river)/20.;if(ry>.06&&ry<.94){float a=vn(vec2(b.x*1.3+time*7.,b.y*4.-time*3.)),c=vn(vec2(b.x*1.1-time*6.,b.y*4.6+time*4.));float g=pow(1.-abs(a-c),14.);add+=vec3(.5,.95,1.)*g*.42*smoothstep(.06,.25,ry)*smoothstep(.94,.75,ry)*(1.-dusk.a);add+=sum*g*1.4;}
 }
 add+=vec3(1.,.93,.78)*rim*.32*in0;
 vec4 f=texture(fire,v);vec3 fc=1.-exp(-f.rgb*1.15);vec3 bl=1.-exp(-texture(bloom,v).rgb*.34);
 vec3 rgb=base*mask+add;float al=mask;
 // bóng khói đổ xuống đất, rồi tới lớp khói bụi được chiếu sáng, rồi tới lửa trong khói
 vec4 D=texture(dye,v);float gr=fbm(b*.13+vec2(D.r*1.5,time*.9-D.b)),g2=bil(b*.09+vec2(3.,time*.7+D.g*1.4));vec2 bq=b*.075+vec2(D.b*.6,time*.55);bq+=(vec2(vn(bq*1.3+9.),vn(bq*1.3+31.))-.5)*1.6;float h0=bil(bq),h1=bil(bq+vec2(-.16,-.2));D.rba*=.9+.2*gr;D.g*=.1+1.75*g2;vec4 D2=texture(dye,v-vec2(.011,.034));float sd=(1.-exp(-(D2.r*.9+D2.b*.45+D2.a*.3)))*.42*in0;rgb*=1.-sd;al=al+sd*(1.-al);
 float s0=D.r+D.b+D.a;vec4 Dx=texture(dye,v+vec2(dpx.x*2.,0)),Dy=texture(dye,v+vec2(0,dpx.y*2.)),Dn=texture(dye,v-dpx*7.);
 vec2 gd=vec2(Dx.r+Dx.b+Dx.a,Dy.r+Dy.b+Dy.a)-s0;float occ=exp(-(Dn.r+Dn.b+Dn.a)*.75),dif=clamp(.36+dot(gd,vec2(1.,1.3))+(occ-.5)*.4+((h0-h1)*1.15+(h0-.4)*.6)*smoothstep(.1,.9,s0*.8),.03,1.25);
 vec3 alb2=(D.r*mix(vec3(.36,.34,.34),vec3(.2,.19,.2),clamp(D.r*.6,0.,1.))+D.b*vec3(.80,.68,.50)+D.a*vec3(.93,.94,.97))/max(s0,.001);
 float sa=1.-exp(-s0*1.35);vec3 sc=alb2*((.34+.8*dif)*(1.-dusk.a*.55)+amb/(1.+.7*max(amb.r,amb.g))*.8*(.35+dif));
 rgb=sc*sa+rgb*(1.-sa);al=sa+al*(1.-sa);float fn=D.g*(.85+.3*vn(b*.5+vec2(0,time*14.)));vec3 fh=1.-exp(-heat(fn));float fa=smoothstep(.05,.6,fn)*.85;rgb=fh*fa+rgb*(1.-fa);al=fa+al*(1.-fa);
 rgb=fc+rgb*(1.-f.a);al=f.a+al*(1.-f.a);o=vec4(rgb+bl*(1.-.5*f.a),al);}`;

  CTC.Fx = function (host, after) {
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null;
    const prog = (v, f) => {
      const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const q = gl.createShader(t); gl.shaderSource(q, s); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(q)); gl.attachShader(p, q); }
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a.replace('[0]', '')] = gl.getUniformLocation(p, a); } return { p, u };
    };
    let P; try { P = { quad: prog(QV, QF), bright: prog(FULL, BRIGHT), down: prog(FULL, DOWN), up: prog(FULL, UP), fin: prog(FULL, FINAL), spv: prog(QV, SPV), spd: prog(QV, SPD), curl: prog(FULL, CURL), adv: prog(FULL, ADV), div: prog(FULL, DIV), jac: prog(FULL, JAC), grad: prog(FULL, GRAD), flow: prog(FULL, FLOW) }; } catch (e) { console.warn('Tắt lớp WebGL:', e.message); return null; }
    const texture = (wrap, w, h, fmt, type, data, src = gl.RGBA) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, fmt, w, h, 0, src, type, data); return t; };
    const E = gl.CLAMP_TO_EDGE, UB = gl.UNSIGNED_BYTE, blank = new Uint8Array(4), rand = new Uint8Array(65536).map(() => Math.random() * 256);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    const noise = texture(gl.REPEAT, 256, 256, gl.R8, UB, rand, gl.RED), map = texture(E, 1, 1, gl.RGBA, UB, blank), flat = texture(E, 1, 1, gl.RGBA, UB, blank);
    const vol = gl.createTexture(); gl.bindTexture(gl.TEXTURE_3D, vol); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, k, gl.REPEAT);
    gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, 64, 64, 64, 0, gl.RED, UB, new Uint8Array(262144).map(() => Math.random() * 256));
    const vao = gl.createVertexArray(), none = gl.createVertexArray(), buf = gl.createBuffer(), MAX = 700, data = new Float32Array(MAX * 12);
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i, 1); }
    let fb = [], fw = 0, fh = 0, hasMap = 0, lost = false;
    const target = (w, h) => { const t = texture(E, w, h, gl.RGBA16F, gl.HALF_FLOAT, null), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; };
    const fit = (w, h) => {
      if (cv.width === w && cv.height === h) return; cv.width = w; cv.height = h;
      fb.forEach(x => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); }); fw = Math.min(w >> 1, 1150); fh = Math.max(2, Math.round(fw * h / w)); fb = [target(fw, fh)]; for (let i = 1; i < 6; i++) fb.push(target(Math.max(2, fw >> i), Math.max(2, fh >> i)));
    };
    // Lưới chất lỏng: vận tốc 400 ô ngang, khói 1280 ô ngang
    let V, Y, C1, DV, PR, ratio = 0; const swap = q => { q.reverse(); };
    const pool = r => { if (r === ratio) return; ratio = r; const a = [400, Math.round(400 / r)], b = [1280, Math.round(1280 / r)]; V = [target(...a), target(...a)]; Y = [target(...b), target(...b)]; PR = [target(...a), target(...a)]; C1 = target(...a); DV = target(...a); for (const t of [...V, ...Y, ...PR]) { gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } };
    const sim = (p, o, to, u = {}) => { bind(p, o); for (const k in u) if (p.u[k]) Array.isArray(u[k]) ? gl.uniform2f(p.u[k], ...u[k]) : gl.uniform1f(p.u[k], u[k]); gl.bindFramebuffer(gl.FRAMEBUFFER, to.f); gl.viewport(0, 0, to.w, to.h); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const stamp = (p, list, to, view, blend, extra) => {
      const n = Math.min(MAX, list.length); if (!n) return; for (let i = 0; i < n; i++) data.set(list[i], i * 12);
      gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n * 12); bind(p, { noise }); if (extra) extra(p); gl.uniform4fv(p.u.view, view);
      gl.bindFramebuffer(gl.FRAMEBUFFER, to.f); gl.viewport(0, 0, to.w, to.h); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, blend); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.disable(gl.BLEND); gl.bindVertexArray(none);
    };
    function fluid(f) {
      pool(f.view[2] / f.view[3]); const dt = Math.min(.034, f.dt), h = f.view[2] / V[0].w, px = [1 / V[0].w, 1 / V[0].h], inv = [1 / f.view[2], 1 / f.view[3]];
      stamp(P.spv, f.push, V[0], f.view, gl.ONE); stamp(P.spd, f.dye, Y[0], f.view, gl.ONE);
      sim(P.curl, { vel: V[0].t }, C1, { px, h }); sim(P.adv, { vel: V[0].t, dye: Y[0].t, curl: C1.t, noise }, V[1], { px, inv, dt, time: f.time }); swap(V);
      sim(P.div, { vel: V[0].t }, DV, { px, h }); for (let i = 0; i < 26; i++) { sim(P.jac, { prs: PR[0].t, dv: DV.t }, PR[1], { px, h }); swap(PR); }
      sim(P.grad, { prs: PR[0].t, vel: V[0].t }, V[1], { px, h }); swap(V); sim(P.flow, { vel: V[0].t, dye: Y[0].t }, Y[1], { inv, dt }); swap(Y);
    }
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; cv.style.display = 'none'; });
    after.after(cv);
    const bind = (p, o) => { gl.useProgram(p.p); let n = 0; for (const [k, t] of Object.entries(o)) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u[k], n++); } };
    const pass = (p, o, to, px) => { bind(p, o); if (px) gl.uniform2f(p.u.px, .5 / px.w, .5 / px.h); gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : cv.width, to ? to.h : cv.height); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    return {
      get on() { return !lost; },
      kill() { lost = true; cv.remove(); const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); },
      map(c) { if (lost) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, map); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, UB, c); hasMap = 1; },
      wipe() { if (!lost && Y) for (const t of [...V, ...Y, ...PR]) { gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } },
      clear() { if (lost) return; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); },
      // push, dye: [[x,y,rx,ry,góc,0,0,hạt, vx,vy,giãn nở,0]] và [[…, muội,nhiệt,bụi,hơi]] bơm vào chất lỏng; dt: giây; steps: số bước dựng khối
      // f: { src: canvas 2D, view:[x,y,w,h], land:[w,h], river, time, dusk:[r,g,b,a], quads:[[x,y,rx,ry,góc,loại,tuổi,hạt,nhiệt,độ đậm]], lights:[[x,y,r,độ sáng]], shocks:[[x,y,r,lực]] }
      draw(f) {
        if (lost) return; fit(f.src.width, f.src.height);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, flat); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, UB, f.src);
        gl.bindVertexArray(none); fluid(f);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb[0].f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        stamp(P.quad, f.quads, fb[0], f.view, gl.ONE_MINUS_SRC_ALPHA, p => { gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_3D, vol); gl.uniform1i(p.u.vol, 5); gl.uniform1i(p.u.steps, f.steps); gl.uniform1f(p.u.time, f.time); });
        gl.bindVertexArray(none); pass(P.bright, { fire: fb[0].t, flat2: flat, dye: Y[0].t }, fb[1]);
        for (let i = 2; i < 6; i++) pass(P.down, { t: fb[i - 1].t }, fb[i], fb[i]);
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = 5; i > 1; i--) pass(P.up, { t: fb[i].t }, fb[i - 1], fb[i]); gl.disable(gl.BLEND);
        const p = P.fin; bind(p, { noise, map, flat2: flat, fire: fb[0].t, bloom: fb[1].t, hot: fb[3].t, dye: Y[0].t }); gl.uniform2f(p.u.dpx, 1 / Y[0].w, 1 / Y[0].h);
        gl.uniform4fv(p.u.view, f.view); gl.uniform4f(p.u.land, f.land[0], f.land[1], 0, 0); gl.uniform4fv(p.u.dusk, f.dusk); gl.uniform1f(p.u.time, f.time); gl.uniform1f(p.u.river, f.river); gl.uniform1f(p.u.hasMap, hasMap);
        const L = f.lights.sort((a, b) => b[3] * b[2] - a[3] * a[2]).slice(0, NL), Z = f.shocks.sort((a, b) => b[3] - a[3]).slice(0, NS); gl.uniform1i(p.u.nl, L.length); gl.uniform1i(p.u.ns, Z.length); if (L.length) gl.uniform4fv(p.u.L, L.flat()); if (Z.length) gl.uniform4fv(p.u.S, Z.flat());
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  };
})(window);
