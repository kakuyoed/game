/* Lớp đồ họa WebGL phủ lên bản đồ: lửa và khói cuộn, sóng xung kích bẻ cong mặt đất, hơi nóng,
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
  const QF = HEAD + NOISE + `uniform float time;in vec2 p;flat in vec4 B;flat in vec4 K;out vec4 o;
vec3 ramp(float t){t=max(t,0.);return vec3(1.9*smoothstep(.02,.5,t),1.35*smoothstep(.2,1.1,t),.95*smoothstep(.75,1.6,t));}
void main(){float kind=B.y,u=B.z,sd=B.w,heat=K.x,al=K.y;
 if(kind<.5){float y=(1.-p.y)*.5,x=p.x;float n=fbm(vec2(x*2.4+sd,p.y*2.6+time*5.2)+sd*3.),m=fbm(vec2(x*5.5-sd,p.y*5.+time*9.));
  x+=(n-.5)*2.6*y;float d=1.-abs(x)*(1.5+y*1.5)-y*1.05+(m-.45)*1.7*(.25+y);d*=smoothstep(0.,.07,y);float t=clamp(d,0.,1.3)*heat;
  float e=smoothstep(.02,.34,d)*al;o=vec4(ramp(t*1.25)*e,e*.72);return;}
 if(kind>1.5&&kind<2.5){float x=(p.x+1.)*.5,y=p.y;float n=fbm(vec2(x*20.+time*42.,y*7.+sd)),w=mix(.1,.62,pow(x,1.4));
  float d=1.-abs(y+(n-.5)*.8*(1.-x))/w;d-=(1.-x)*.85*(.5+n);d*=smoothstep(1.,.9,x);float e=smoothstep(0.,.45,d)*al;o=vec4(ramp(d*heat*1.4)*e,e*.45);return;}
 float r=length(p),g=mix(.42,.98,1.-exp(-5.*u));vec2 q=p*(4.6-1.7*u)+sd*17.;q.y+=time*.7;
 vec2 w=vec2(fbm(q*.7+3.),fbm(q*.7+41.))-.5;q+=w*3.4;float f=bil(q),f2=bil(q+vec2(-.32,-.42));
 float d=(g-r)*1.35+(f-.5)*.85;d*=smoothstep(1.,.74,r);float e=smoothstep(.02,.3,d),fade=1.-smoothstep(kind>2.5?.15:.45,1.,u);
 float sh=clamp(.28+(f-.4)*1.1+(f-f2)*1.5-p.y*.16,0.,1.);
 vec3 sm=kind>2.5?mix(vec3(.40,.31,.22),vec3(.93,.82,.64),sh):mix(vec3(.035,.032,.04),vec3(.36,.33,.33),sh);
 float c=(f-.42)*1.7,t=heat*((d*.35+.42+c)*pow(1.-u,1.1)+.35*exp(-u*13.)-u*.36);vec3 fire=ramp(t);
 float a=e*fade*al;o=vec4((sm*(1.-smoothstep(.05,.5,t))+fire)*a,a*(kind>2.5?.78:.92));}`;
  const BRIGHT = HEAD + `uniform sampler2D fire,flat2;in vec2 uv;out vec4 o;void main(){vec3 f=max(texture(fire,uv).rgb-.62,0.);vec4 c=texture(flat2,uv);
 float m=max(c.r,max(c.g,c.b));f+=c.rgb*smoothstep(.72,1.,m)*smoothstep(.16,.42,c.r-c.b)*.8;o=vec4(f,max(texture(fire,uv).r-.5,0.));}`;
  const DOWN = HEAD + `uniform sampler2D t;uniform vec2 px;in vec2 uv;out vec4 o;void main(){o=texture(t,uv)*4.;o+=texture(t,uv+px);o+=texture(t,uv-px);o+=texture(t,uv+vec2(px.x,-px.y));o+=texture(t,uv+vec2(-px.x,px.y));o/=8.;}`;
  const UP = HEAD + `uniform sampler2D t;uniform vec2 px;in vec2 uv;out vec4 o;void main(){o=texture(t,uv+vec2(-px.x*2.,0));o+=texture(t,uv+vec2(px.x*2.,0));o+=texture(t,uv+vec2(0,px.y*2.));o+=texture(t,uv-vec2(0,px.y*2.));o+=2.*(texture(t,uv+px)+texture(t,uv-px)+texture(t,uv+vec2(px.x,-px.y))+texture(t,uv+vec2(-px.x,px.y)));o/=12.;}`;
  const NL = 28, NS = 8;
  const FINAL = HEAD + NOISE + `uniform sampler2D map,flat2,fire,bloom,hot;uniform vec4 view,land,dusk;uniform float time,river,hasMap;uniform int nl,ns;uniform vec4 L[${NL}];uniform vec4 S[${NS}];in vec2 uv;out vec4 o;
vec2 U(vec2 b){return (b-view.xy)/view.zw;}
vec3 ground(vec2 u){vec3 c=texture(map,u).rgb;vec4 f=texture(flat2,u);return f.rgb+c*(1.-f.a);}
void main(){vec2 v=vec2(uv.x,1.-uv.y),b=view.xy+v*view.zw,off=vec2(0);float mask=0.,ca=0.,rim=0.;
 float in0=step(0.,b.x)*step(b.x,land.x)*step(0.,b.y)*step(b.y,land.y)*hasMap;
 for(int i=0;i<ns;i++){vec2 d=b-S[i].xy;float l=length(d)+.001,w=S[i].z*.11+3.5,q=(l-S[i].z)/w,g=exp(-q*q)*S[i].w;off-=d/l*g*9.;ca+=g;mask=max(mask,smoothstep(.03,.2,g));rim+=exp(-q*q*7.)*S[i].w;}
 float h=min(texture(hot,v+vec2(0,.05)).r*1.3,1.);
 if(h>.03){off+=(vec2(vn(b*.42+vec2(0,time*9.)),vn(b*.42+vec2(90,time*8.)))-.5)*h*2.4;mask=max(mask,smoothstep(.03,.2,h));}
 mask*=in0;vec3 base=vec3(0);
 if(mask>0.){vec2 e=clamp(b+off,vec2(1),land.xy-1.);base=vec3(ground(U(mix(e,b+off*1.5,min(ca,1.)))).r,ground(U(e)).g,ground(U(mix(e,b+off*.5,min(ca,1.)))).b);}
 vec3 add=vec3(0);
 if(in0>0.){vec3 alb=texture(map,U(b+off)).rgb;const vec3 lw=vec3(.3,.59,.11);vec2 px=vec2(.8)/view.zw;float c0=dot(alb,lw);
  vec2 gr=vec2(dot(texture(map,U(b+off)+vec2(px.x,0)).rgb,lw)-c0,dot(texture(map,U(b+off)+vec2(0,px.y)).rgb,lw)-c0);vec3 N=normalize(vec3(-gr*2.2,.55));
  vec3 sum=vec3(0);for(int i=0;i<nl;i++){vec2 d=L[i].xy-b;float l=length(d),k=max(0.,1.-l/L[i].z);k*=k;if(k>0.){float df=max(0.,dot(N,normalize(vec3(d/L[i].z*2.4,.5))));sum+=k*L[i].w*(.3+.95*df)*mix(vec3(1.,.4,.1),vec3(1.,.86,.6),k);}}
  sum=sum/(1.+.8*max(sum.r,sum.g));add+=alb*sum*1.5+sum*.04;
  float ry=(b.y-river)/20.;if(ry>.06&&ry<.94){float a=vn(vec2(b.x*1.3+time*7.,b.y*4.-time*3.)),c=vn(vec2(b.x*1.1-time*6.,b.y*4.6+time*4.));float g=pow(1.-abs(a-c),14.);add+=vec3(.5,.95,1.)*g*.42*smoothstep(.06,.25,ry)*smoothstep(.94,.75,ry)*(1.-dusk.a);add+=sum*g*1.4;}
 }
 add+=vec3(1.,.93,.78)*rim*.32*in0;
 vec4 f=texture(fire,v);vec3 fc=1.-exp(-f.rgb*1.15);vec3 bl=1.-exp(-texture(bloom,v).rgb*.34);
 vec3 rgb=base*mask+add;rgb=fc+rgb*(1.-f.a);float al=f.a+mask*(1.-f.a);o=vec4(rgb+bl*(1.-.5*f.a),al);}`;

  CTC.Fx = function (host, after) {
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null;
    const prog = (v, f) => {
      const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const q = gl.createShader(t); gl.shaderSource(q, s); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(q)); gl.attachShader(p, q); }
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a.replace('[0]', '')] = gl.getUniformLocation(p, a); } return { p, u };
    };
    let P; try { P = { quad: prog(QV, QF), bright: prog(FULL, BRIGHT), down: prog(FULL, DOWN), up: prog(FULL, UP), fin: prog(FULL, FINAL) }; } catch (e) { console.warn('Tắt lớp WebGL:', e.message); return null; }
    const texture = (wrap, w, h, fmt, type, data, src = gl.RGBA) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, fmt, w, h, 0, src, type, data); return t; };
    const E = gl.CLAMP_TO_EDGE, UB = gl.UNSIGNED_BYTE, blank = new Uint8Array(4), rand = new Uint8Array(65536).map(() => Math.random() * 256);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    const noise = texture(gl.REPEAT, 256, 256, gl.R8, UB, rand, gl.RED), map = texture(E, 1, 1, gl.RGBA, UB, blank), flat = texture(E, 1, 1, gl.RGBA, UB, blank);
    const vao = gl.createVertexArray(), none = gl.createVertexArray(), buf = gl.createBuffer(), MAX = 700, data = new Float32Array(MAX * 12);
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i, 1); }
    let fb = [], fw = 0, fh = 0, hasMap = 0, lost = false;
    const target = (w, h) => { const t = texture(E, w, h, gl.RGBA16F, gl.HALF_FLOAT, null), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; };
    const fit = (w, h) => {
      if (cv.width === w && cv.height === h) return; cv.width = w; cv.height = h;
      fb.forEach(x => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); }); fw = w >> 1; fh = h >> 1; fb = [target(fw, fh)]; for (let i = 1; i < 6; i++) fb.push(target(Math.max(2, fw >> i), Math.max(2, fh >> i)));
    };
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; cv.style.display = 'none'; });
    after.after(cv);
    const bind = (p, o) => { gl.useProgram(p.p); let n = 0; for (const [k, t] of Object.entries(o)) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u[k], n++); } };
    const pass = (p, o, to, px) => { bind(p, o); if (px) gl.uniform2f(p.u.px, .5 / px.w, .5 / px.h); gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : cv.width, to ? to.h : cv.height); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    return {
      get on() { return !lost; },
      kill() { lost = true; cv.remove(); const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); },
      map(c) { if (lost) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, map); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, UB, c); hasMap = 1; },
      clear() { if (lost) return; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); },
      // f: { src: canvas 2D, view:[x,y,w,h], land:[w,h], river, time, dusk:[r,g,b,a], quads:[[x,y,rx,ry,góc,loại,tuổi,hạt,nhiệt,độ đậm]], lights:[[x,y,r,độ sáng]], shocks:[[x,y,r,lực]] }
      draw(f) {
        if (lost) return; fit(f.src.width, f.src.height);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, flat); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, UB, f.src);
        const n = Math.min(MAX, f.quads.length); for (let i = 0; i < n; i++) data.set(f.quads[i], i * 12);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb[0].f); gl.viewport(0, 0, fw, fh); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        if (n) { gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n * 12); bind(P.quad, { noise }); gl.uniform4fv(P.quad.u.view, f.view); gl.uniform1f(P.quad.u.time, f.time); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.disable(gl.BLEND); }
        gl.bindVertexArray(none); pass(P.bright, { fire: fb[0].t, flat2: flat }, fb[1]);
        for (let i = 2; i < 6; i++) pass(P.down, { t: fb[i - 1].t }, fb[i], fb[i]);
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = 5; i > 1; i--) pass(P.up, { t: fb[i].t }, fb[i - 1], fb[i]); gl.disable(gl.BLEND);
        const p = P.fin; bind(p, { noise, map, flat2: flat, fire: fb[0].t, bloom: fb[1].t, hot: fb[3].t });
        gl.uniform4fv(p.u.view, f.view); gl.uniform4f(p.u.land, f.land[0], f.land[1], 0, 0); gl.uniform4fv(p.u.dusk, f.dusk); gl.uniform1f(p.u.time, f.time); gl.uniform1f(p.u.river, f.river); gl.uniform1f(p.u.hasMap, hasMap);
        const L = f.lights.sort((a, b) => b[3] * b[2] - a[3] * a[2]).slice(0, NL), Z = f.shocks.sort((a, b) => b[3] - a[3]).slice(0, NS); gl.uniform1i(p.u.nl, L.length); gl.uniform1i(p.u.ns, Z.length); if (L.length) gl.uniform4fv(p.u.L, L.flat()); if (Z.length) gl.uniform4fv(p.u.S, Z.flat());
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  };
})(window);
