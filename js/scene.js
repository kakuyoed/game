(()=>{var Pf=0,mh=1,Lf=2;var ls=1,Df=2,cr=3,Bi=0,Ke=1,Oe=2,cs=0,hr=1,gh=2,_h=3,xh=4,hs=5;var us=100,Nf=101,Uf=102,Ff=103,Of=104,Bf=200,fs=201,zf=202,kf=203,Ta=204,zi=205,Gf=206,Vf=207,Hf=208,Wf=209,Xf=210,qf=211,Yf=212,Zf=213,Jf=214,Oo=0,Bo=1,zo=2,Ys=3,ko=4,Go=5,Vo=6,Ho=7,vh=0,$f=1,Kf=2,ri=0,yh=1,Mh=2,bh=3,Sh=4,Th=5,wh=6,Ah=7;var Eh=300,Mi=301,ki=302,ds=303,wa=304,xi=1e3,ti=1001,Wo=1002,De=1003,_l=1004;var Rh=1005;var ke=1006,Qf=1007;var ps=1008;var Mn=1009,Ch=1010,Ih=1011,ur=1012,xl=1013,Zn=1014,vn=1015,un=1016,vl=1017,yl=1018,ms=1020,Ph=35902,Lh=35899,Dh=1021,Nh=1022,In=1023,ni=1026,ai=1027,gs=1028,Ml=1029,Gi=1030,bl=1031;var Sl=1033,Aa=33776,Ea=33777,Ra=33778,Ca=33779,Tl=35840,wl=35841,Al=35842,El=35843,Rl=36196,Cl=37492,Il=37496,Pl=37488,Ll=37489,Ia=37490,Dl=37491,Nl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,zl=37813,kl=37814,Gl=37815,Vl=37816,Hl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Zl=36492,Jl=36494,$l=36495,Kl=36283,Ql=36284,Pa=36285,jl=36286;var Or=2300,Xo=2301,Uo=2302,ih=2303,sh=2400,rh=2401,ah=2402;var jf=3200;var La=0,td=1,bi="",sn="srgb",Br="srgb-linear",zr="linear",xe="srgb";var Fo=7680;var ed=519,nd=512,id=513,sd=514,Uh=515,rd=516,ad=517,Fh=518,Oh=519,Bh=35044,zh=35048;var _s="300 es",Ln=2e3,Zs=2001;function um(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var fm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fm.Float16Array=Float16Array);function dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=kr("canvas");return i.style.display="block",i}var Xu={},Js=null;function Gr(...i){let t="THREE."+i.shift();Js?Js("log",t,...i):console.log(t,...i)}function ld(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=ld(i);let t="THREE."+i.shift();if(Js)Js("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=ld(i);let t="THREE."+i.shift();if(Js)Js("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in Xu||(Xu[t]=!0,Xt(...i))}function cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hd={[Oo]:Oo,[zo]:Vo,[ko]:ko,[Ys]:Go,[Bo]:Bo,[Vo]:zo,[Ho]:Ho,[Go]:Ys},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,qo=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function pm(i,t){return(i%t+t)%t}function Ic(i,t,e){return(1-e)*i+e*t}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ud(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let _=1-o;if(m<.9995){let M=Math.acos(m),S=Math.sin(M);_=Math.sin(_*M)/S,o=Math.sin(o*M)/S,l=l*_+d*o,c=c*_+u*o,h=h*_+p*o,f=f*_+x*o}else{l=l*_+d*o,c=c*_+u*o,h=h*_+p*o,f=f*_+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-o*u,t[e+2]=c*p+h*u+o*d-l*f,t[e+3]=h*p-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new O,qu=new Re,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],x=s[0],m=s[3],_=s[6],M=s[1],S=s[4],v=s[7],T=s[2],y=s[5],g=s[8];return r[0]=a*x+o*M+l*T,r[3]=a*m+o*S+l*y,r[6]=a*_+o*v+l*g,r[1]=c*x+h*M+f*T,r[4]=c*m+h*S+f*y,r[7]=c*_+h*v+f*g,r[2]=d*x+u*M+p*T,r[5]=d*m+u*S+p*y,r[8]=d*_+u*v+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=e*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new Jt,Yu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){let i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var fe=mm();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=kr("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gm=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dc(s[a].image)):r.push(Dc(s[a]))}else r=Dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var _m=0,Nc=new O,_n=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=ke,a=ps,o=In,l=Mn,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Vi(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Eh;_n.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(u+1)/2,T=(_+1)/2,y=(h+d)/4,g=(f+x)/4,b=(p+m)/4;return S>v&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=g/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=y/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Zo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ks=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,p,x,m)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,p,x,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=d,_[3]=u,_[7]=p,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d+x*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d-x*o,e[4]=-a*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=a*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xm,t,vm)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ri.crossVectors(n,Tn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ri.crossVectors(n,Tn)),Ri.normalize(),eo.crossVectors(Tn,Ri),s[0]=Ri.x,s[4]=eo.x,s[8]=Tn.x,s[1]=Ri.y,s[5]=eo.y,s[9]=Tn.y,s[2]=Ri.z,s[6]=eo.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],x=n[6],m=n[10],_=n[14],M=n[3],S=n[7],v=n[11],T=n[15],y=s[0],g=s[4],b=s[8],C=s[12],E=s[1],N=s[5],G=s[9],R=s[13],D=s[2],U=s[6],V=s[10],k=s[14],Y=s[3],L=s[7],H=s[11],it=s[15];return r[0]=a*y+o*E+l*D+c*Y,r[4]=a*g+o*N+l*U+c*L,r[8]=a*b+o*G+l*V+c*H,r[12]=a*C+o*R+l*k+c*it,r[1]=h*y+f*E+d*D+u*Y,r[5]=h*g+f*N+d*U+u*L,r[9]=h*b+f*G+d*V+u*H,r[13]=h*C+f*R+d*k+u*it,r[2]=p*y+x*E+m*D+_*Y,r[6]=p*g+x*N+m*U+_*L,r[10]=p*b+x*G+m*V+_*H,r[14]=p*C+x*R+m*k+_*it,r[3]=M*y+S*E+v*D+T*Y,r[7]=M*g+S*N+v*U+T*L,r[11]=M*b+S*G+v*V+T*H,r[15]=M*C+S*R+v*k+T*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],m=t[11],_=t[15],M=l*u-c*d,S=o*u-c*f,v=o*d-l*f,T=a*u-c*h,y=a*d-l*h,g=a*f-o*h;return e*(x*M-m*S+_*v)-n*(p*M-m*T+_*y)+s*(p*S-x*T+_*g)-r*(p*v-x*y+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],m=t[14],_=t[15],M=e*o-n*a,S=e*l-s*a,v=e*c-r*a,T=n*l-s*o,y=n*c-r*o,g=s*c-r*l,b=h*x-f*p,C=h*m-d*p,E=h*_-u*p,N=f*m-d*x,G=f*_-u*x,R=d*_-u*m,D=M*R-S*G+v*N+T*E-y*C+g*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(o*R-l*G+c*N)*U,t[1]=(s*G-n*R-r*N)*U,t[2]=(x*g-m*y+_*T)*U,t[3]=(d*y-f*g-u*T)*U,t[4]=(l*E-a*R-c*C)*U,t[5]=(e*R-s*E+r*C)*U,t[6]=(m*v-p*g-_*S)*U,t[7]=(h*g-d*v+u*S)*U,t[8]=(a*G-o*E+c*b)*U,t[9]=(n*E-e*G-r*b)*U,t[10]=(p*y-x*v+_*M)*U,t[11]=(f*v-h*y-u*M)*U,t[12]=(o*C-a*N-l*b)*U,t[13]=(e*N-n*C+s*b)*U,t[14]=(x*S-p*T-m*M)*U,t[15]=(h*T-f*S+d*M)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,p=r*f,x=a*h,m=a*f,_=o*f,M=l*c,S=l*h,v=l*f,T=n.x,y=n.y,g=n.z;return s[0]=(1-(x+_))*T,s[1]=(u+v)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(u-v)*y,s[5]=(1-(d+_))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(p+S)*g,s[9]=(m-M)*g,s[10]=(1-(d+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,f=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ln)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Zs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ln)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Zs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new O,zn=new le,xm=new O(0,0,0),vm=new O(1,1,1),Ri=new O,eo=new O,Tn=new O,Ju=new le,$u=new Re,Ne=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $u.setFromEuler(this),this.setFromQuaternion($u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ne.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ym=0,Ku=new O,Is=new Re,ui=new le,no=new O,wr=new O,Mm=new O,bm=new Re,Qu=new O(1,0,0),ju=new O(0,1,0),tf=new O(0,0,1),ef={type:"added"},Sm={type:"removed"},Ps={type:"childadded",child:null},Uc={type:"childremoved",child:null},Fc=!0,Oc=!0,xn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Ne,n=new Re,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Fc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Qu,t)}rotateY(t){return this.rotateOnAxis(ju,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qu,t)}translateY(t){return this.translateOnAxis(ju,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(wr,no,this.up):ui.lookAt(no,wr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(ui),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=t}};xn.DEFAULT_UP=new O(0,1,0);var te=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tm={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=pm(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Bc(a,r,t+1/3),this.g=Bc(a,r,t),this.b=Bc(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return fe.workingToColorSpace(cn.copy(this),t),Math.round(ne(cn.r*255,0,255))*65536+Math.round(ne(cn.g*255,0,255))*256+Math.round(ne(cn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=sn){fe.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Ki),kn.s===0&&(kn.h=Ki.h),Ki.s===0&&(Ki.h=kn.h);let n=Ic(kn.h,Ki.h,e),s=Ic(kn.s,Ki.s,e),r=Ic(kn.l,Ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Et;Et.NAMES=dd;var Wr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Li=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ne,this.environmentIntensity=1,this.environmentRotation=new Ne,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new O,fi=new O,zc=new O,di=new O,Ls=new O,Ds=new O,nf=new O,kc=new O,Gc=new O,Vc=new O,Hc=new ge,Wc=new ge,Xc=new ge,js=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),fi.subVectors(n,e),zc.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(fi),l=Gn.dot(zc),c=fi.dot(fi),h=fi.dot(zc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Hc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hc,r.x),a.addScaledVector(Wc,r.y),a.addScaledVector(Xc,r.z),a}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),fi.subVectors(t,e),Gn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Gn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,n),Ds.subVectors(r,n),kc.subVectors(t,n);let l=Ls.dot(kc),c=Ds.dot(kc);if(l<=0&&c<=0)return e.copy(n);Gc.subVectors(t,s);let h=Ls.dot(Gc),f=Ds.dot(Gc);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ls,a);Vc.subVectors(t,r);let u=Ls.dot(Vc),p=Ds.dot(Vc);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ds,o);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return nf.subVectors(r,s),o=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(nf,o);let _=1/(m+x+d);return a=x*_,o=d*_,e.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),so.subVectors(this.max,Ar),Ns.subVectors(t.a,Ar),Us.subVectors(t.b,Ar),Fs.subVectors(t.c,Ar),!qc(wm,Ns,Us,Fs,so)))return!1;Ci.subVectors(Us,Ns),Ii.subVectors(Fs,Us),Qi.subVectors(Ns,Fs);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-Qi.z,Qi.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,Qi.z,0,-Qi.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-Qi.y,Qi.x,0];return qc(e,Ns,Us,Fs,so)?(ro.crossVectors(Ci,Ii),e=[ro.x,ro.y,ro.z],qc(e,Ns,Us,Fs,so)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new O,new O,new O,new O,new O,new O,new O,new O],Vn=new O,io=new si,Ns=new O,Us=new O,Fs=new O,Ci=new O,Ii=new O,Qi=new O,Ar=new O,so=new O,ro=new O,ji=new O,wm=[1,0,0,0,1,0,0,0,1];function qc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new O,ao=new nt,Am=0,Xe=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Am++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ud(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.array)}};var ns=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var is=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Em=new si,Er=new O,Yc=new O,vi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Em.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(Yc)),this.expandByPoint(Er.copy(t.center).sub(Yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rm=0,Pn=new le,Zc=new xn,Os=new O,wn=new si,Rr=new si,Qn=new O,oo=new O,lo=new O,_e=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(um(t)?is:ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(oo.addVectors(this.boundingBox.min,wn.min),lo.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(oo),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(oo.addVectors(wn.min,Rr.min),lo.addVectors(wn.max,Rr.max),wn.expandByPoint(oo),wn.expandByPoint(lo)):(wn.expandByPoint(Rr.min),wn.expandByPoint(Rr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qn.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(t,c),Qn.add(Os)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new O,l[C]=new O;let h=new O,f=new O,d=new O,u=new nt,p=new nt,x=new nt,m=new O,_=new O;function M(C,E,N){c[C]=c[E]=c[N]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,N),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,N),f.sub(h),d.sub(h),p.sub(u),x.sub(u);let G=1/(p.x*x.y-x.x*p.y);isFinite(G)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(G),_.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(G),o[C].add(m),o[E].add(m),o[N].add(m),l[C].add(_),l[E].add(_),l[N].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,E=S.length;C<E;++C){let N=S[C],G=N.start,R=N.count;for(let D=G,U=Math.min(t.count,G+R);D<U;D+=3)M(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new O,T=new O,y=new O,g=new O;function b(C){y.fromBufferAttribute(s,C),g.copy(y);let E=o[C];v.copy(E),v.sub(y.multiplyScalar(y.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),T.crossVectors(g,E);let G=T.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,G)}for(let C=0,E=n.count;C<E;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let _=0;_<h;_++)d[p++]=c[u++]}return new Xe(d,h,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bh,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new O,Di=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ec(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ud(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.data.array)}},Jc=new O,Cm=new O,Im=new Jt,Hn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Im.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pm=0,Wn=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=hr,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=zi,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},er=class extends Wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bs,Cr=new O,zs=new O,ks=new O,Gs=new nt,Ir=new nt,pd=new le,co=new O,Pr=new O,ho=new O,rf=new nt,$c=new nt,af=new nt,Xr=class extends xn{constructor(t=new er){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tr(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Di(n,3,0,!1)),Bs.setAttribute("uv",new Di(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;uo(co.set(-.5,-.5,0),ks,a,zs,s,r),uo(Pr.set(.5,-.5,0),ks,a,zs,s,r),uo(ho.set(.5,.5,0),ks,a,zs,s,r),rf.set(0,0),$c.set(1,0),af.set(1,1);let o=t.ray.intersectTriangle(co,Pr,ho,!1,Cr);if(o===null&&(uo(Pr.set(-.5,.5,0),ks,a,zs,s,r),$c.set(0,1),o=t.ray.intersectTriangle(co,ho,Pr,!1,Cr),o===null))return;let l=t.ray.origin.distanceTo(Cr);l<t.near||l>t.far||e.push({distance:l,point:Cr.clone(),uv:js.getInterpolation(Cr,co,Pr,ho,rf,$c,af,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function uo(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ir.x=r*Gs.x-s*Gs.y,Ir.y=s*Gs.x+r*Gs.y):Ir.copy(Gs),i.copy(t),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(pd)}var mi=new O,Kc=new O,fo=new O,po=new O,qr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kc.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),po.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),h=Math.abs(1-a*a),f,d,u,p;if(h>0)if(f=a*l-o,d=a*o-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kc).addScaledVector(fo,d),u}intersectSphere(t,e){if(t.radius<0)return null;mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,_=n.x-a.x,M=n.y-a.y,S=n.z-a.z,v=Math.abs(l),T=Math.abs(c),y=Math.abs(h),g,b,C,E,N,G,R,D,U,V,k,Y;if(v>=T&&v>=y?(C=l,G=f,U=p,Y=_,l>=0?(g=c,b=h,E=d,N=u,R=x,D=m,V=M,k=S):(g=h,b=c,E=u,N=d,R=m,D=x,V=S,k=M)):T>=y?(C=c,G=d,U=x,Y=M,c>=0?(g=h,b=l,E=u,N=f,R=m,D=p,V=S,k=_):(g=l,b=h,E=f,N=u,R=p,D=m,V=_,k=S)):(C=h,G=u,U=m,Y=S,h>=0?(g=l,b=c,E=f,N=d,R=p,D=x,V=_,k=M):(g=c,b=l,E=d,N=f,R=x,D=p,V=M,k=_)),C===0)return null;let L=g/C,H=b/C,it=1/C,lt=E-L*G,Nt=N-H*G,J=R-L*U,ct=D-H*U,At=V-L*Y,kt=k-H*Y,ft=At*ct-kt*J,Ct=lt*kt-Nt*At,ve=J*Nt-ct*lt;if(s){if(ft<0||Ct<0||ve<0)return null}else if((ft<0||Ct<0||ve<0)&&(ft>0||Ct>0||ve>0))return null;let Ot=ft+Ct+ve;if(Ot===0)return null;let Qt=it*(ft*G+Ct*U+ve*Y);return(Ot>0?Qt<0:Qt>0)?null:this.at(Qt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ne,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},of=new le,ts=new qr,mo=new vi,lf=new O,go=new O,_o=new O,xo=new O,cf=new O,hf=new O,uf=new O,vo=new nt,yo=new nt,Mo=new nt,Qc=new ge,bo=new ge,ff=new O,So=new O,Wt=class extends xn{constructor(t=new _e,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){bo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Qc.fromBufferAttribute(a[c],e),o?bo.addScaledVector(Qc,f):bo.addScaledVector(Qc.sub(n),f))}n.add(bo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(mo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(mo,lf)===null||ts.origin.distanceToSquared(lf)>(t.far-t.near)**2))&&(of.copy(r).invert(),ts.copy(t.ray).applyMatrix4(of),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],_=a[m.materialIndex],M=Math.max(m.start,u.start),S=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=M,T=S;v<T;v+=3){let y=o.getX(v),g=o.getX(v+1),b=o.getX(v+2);s=To(this,_,t,n,c,h,f,y,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=p,_=x;m<_;m+=3){let M=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=To(this,a,t,n,c,h,f,M,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],_=a[m.materialIndex],M=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=M,T=S;v<T;v+=3){let y=v,g=v+1,b=v+2;s=To(this,_,t,n,c,h,f,y,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,_=x;m<_;m+=3){let M=m,S=m+1,v=m+2;s=To(this,a,t,n,c,h,f,M,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Lm(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bi,o),l===null)return null;So.copy(o),So.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(So);return c<e.near||c>e.far?null:{distance:c,point:So.clone(),object:i}}function To(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,go),i.getVertexAttribute("position",l,_o),i.getVertexAttribute("position",c,xo);let h=Lm(i,t,e,n,go,_o,xo,ff);if(h){let f=new O;js.getBarycoord(ff,go,_o,xo,f),s&&(i.getVertexAttribute("uv",o,vo),i.getVertexAttribute("uv",l,yo),i.getVertexAttribute("uv",c,Mo),h.uv=new nt().addScaledVector(vo,f.x).addScaledVector(yo,f.y).addScaledVector(Mo,f.z)),r&&(i.getVertexAttribute("uv1",o,vo),i.getVertexAttribute("uv1",l,yo),i.getVertexAttribute("uv1",c,Mo),h.uv1=new nt().addScaledVector(vo,f.x).addScaledVector(yo,f.y).addScaledVector(Mo,f.z)),a&&(i.getVertexAttribute("normal",o,cf),i.getVertexAttribute("normal",l,hf),i.getVertexAttribute("normal",c,uf),h.normal=new O().addScaledVector(cf,f.x).addScaledVector(hf,f.y).addScaledVector(uf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};js.getNormal(go,_o,xo,d.normal),h.face=d,h.barycoord=f}return h}var Xn=class extends _n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,h=De,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new le,df=new le,wo=[],pf=new si,Dm=new le,Lr=new Wt,Dr=new vi,qn=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),pf.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Dr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),df.multiplyMatrices(n,Vs),Lr.matrixWorld=df,Lr.raycast(t,wo);for(let a=0,o=wo.length;a<o;a++){let l=wo[a];l.instanceId=r,l.object=this,e.push(l)}wo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xn(new Float32Array(s*this.count),s,this.count,gs,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},es=new vi,Nm=new nt(.5,.5),Ao=new O,Ni=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],m=r[10],_=r[11],M=r[12],S=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,_-p,T-M).normalize(),s[1].setComponents(c+a,u+h,_+p,T+M).normalize(),s[2].setComponents(c+o,u+f,_+x,T+S).normalize(),s[3].setComponents(c-o,u-f,_-x,T-S).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,u-d,_-m,T-v).normalize();else if(s[4].setComponents(c-l,u-d,_-m,T-v).normalize(),e===Ln)s[5].setComponents(c+l,u+d,_+m,T+v).normalize();else if(e===Zs)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=Nm.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mf=new le,Jo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $o=class extends Wn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gf=new le,oh=new qr,Eo=new vi,Ro=new O,Yr=class extends xn{constructor(t=new _e,e=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;gf.copy(s).invert(),oh.copy(t.ray).applyMatrix4(gf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=d,x=u;p<x;p++){let m=c.getX(p);Ro.fromBufferAttribute(f,m),_f(Ro,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,x=u;p<x;p++)Ro.fromBufferAttribute(f,p),_f(Ro,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _f(i,t,e,n,s,r,a){let o=oh.distanceSqToPoint(i);if(o<e){let l=new O;oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zr=class extends _n{constructor(t=[],e=Mi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yi=class extends _n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends _n{constructor(t,e,n=Zn,s,r,a,o=De,l=De,c,h=ni,f=1){if(h!==ni&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends Yn{constructor(t,e=Zn,n=Mi,s,r,a=De,o=De,l,c=ni){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$r=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Nn=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function p(x,m,_,M,S,v,T,y,g,b,C){let E=v/g,N=T/b,G=v/2,R=T/2,D=y/2,U=g+1,V=b+1,k=0,Y=0,L=new O;for(let H=0;H<V;H++){let it=H*N-R;for(let lt=0;lt<U;lt++){let Nt=lt*E-G;L[x]=Nt*M,L[m]=it*S,L[_]=D,c.push(L.x,L.y,L.z),L[x]=0,L[m]=0,L[_]=y>0?1:-1,h.push(L.x,L.y,L.z),f.push(lt/g),f.push(1-H/b),k+=1}}for(let H=0;H<b;H++)for(let it=0;it<g;it++){let lt=d+it+U*H,Nt=d+it+U*(H+1),J=d+(it+1)+U*(H+1),ct=d+(it+1)+U*H;l.push(lt,Nt,ct),l.push(Nt,J,ct),Y+=6}o.addGroup(u,Y,C),u+=Y,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var An=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],m=n/2,_=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(u,2));function M(){let v=new O,T=new O,y=0,g=(e-t)/n;for(let b=0;b<=r;b++){let C=[],E=b/r,N=E*(e-t)+t;for(let G=0;G<=s;G++){let R=G/s,D=R*l+o,U=Math.sin(D),V=Math.cos(D);T.x=N*U,T.y=-E*n+m,T.z=N*V,f.push(T.x,T.y,T.z),v.set(U,g,V).normalize(),d.push(v.x,v.y,v.z),u.push(R,1-E),C.push(p++)}x.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let E=x[C][b],N=x[C+1][b],G=x[C+1][b+1],R=x[C][b+1];(t>0||C!==0)&&(h.push(E,N,R),y+=3),(e>0||C!==r-1)&&(h.push(N,G,R),y+=3)}c.addGroup(_,y,0),_+=y}function S(v){let T=p,y=new nt,g=new O,b=0,C=v===!0?t:e,E=v===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,m*E,0),d.push(0,E,0),u.push(.5,.5),p++;let N=p;for(let G=0;G<=s;G++){let D=G/s*l+o,U=Math.cos(D),V=Math.sin(D);g.x=C*V,g.y=m*E,g.z=C*U,f.push(g.x,g.y,g.z),d.push(0,E,0),y.x=U*.5+.5,y.y=V*.5*E+.5,u.push(y.x,y.y),p++}for(let G=0;G<s;G++){let R=T+G,D=N+G;v===!0?h.push(D,D+1,R):h.push(D+1,D,R),b+=3}c.addGroup(_,b,v===!0?1:2),_+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class i extends yn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let S=new O,v=new O,T=new O;for(let y=0;y<e.length;y+=3)u(e[y+0],S),u(e[y+1],v),u(e[y+2],T),l(S,v,T,M)}function l(M,S,v,T){let y=T+1,g=[];for(let b=0;b<=y;b++){g[b]=[];let C=M.clone().lerp(v,b/y),E=S.clone().lerp(v,b/y),N=y-b;for(let G=0;G<=N;G++)G===0&&b===y?g[b][G]=C:g[b][G]=C.clone().lerp(E,G/N)}for(let b=0;b<y;b++)for(let C=0;C<2*(y-b)-1;C++){let E=Math.floor(C/2);C%2===0?(d(g[b][E+1]),d(g[b+1][E]),d(g[b][E])):(d(g[b][E+1]),d(g[b+1][E+1]),d(g[b+1][E]))}}function c(M){let S=new O;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(M),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let M=new O;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let v=m(M)/2/Math.PI+.5,T=_(M)/Math.PI+.5;a.push(v,1-T)}p(),f()}function f(){for(let M=0;M<a.length;M+=6){let S=a[M+0],v=a[M+2],T=a[M+4],y=Math.max(S,v,T),g=Math.min(S,v,T);y>.9&&g<.1&&(S<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,S){let v=M*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){let M=new O,S=new O,v=new O,T=new O,y=new nt,g=new nt,b=new nt;for(let C=0,E=0;C<r.length;C+=9,E+=6){M.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),y.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),T.copy(M).add(S).add(v).divideScalar(3);let N=m(T);x(y,E+0,M,N),x(g,E+2,S,N),x(b,E+4,v,N)}}function x(M,S,v,T){T<0&&M.x===1&&(a[S]=M.x-1),v.x===0&&v.z===0&&(a[S]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ss=class i extends Qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new nt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new le;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ne(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ne(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ko=class extends ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var xf=new O,vf=new O,jc=new kh,th=new kh,eh=new kh,sr=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vf.subVectors(s[0],s[1]).add(s[0]),c=vf);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),jc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,x,m),th.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,x,m),eh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),th.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),eh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(jc.calc(l),th.calc(l),eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Um(i,t){let e=1-i;return e*e*t}function Fm(i,t){return 2*(1-i)*i*t}function Om(i,t){return i*i*t}function Ur(i,t,e,n){return Um(i,t)+Fm(i,e)+Om(i,n)}function Bm(i,t){let e=1-i;return e*e*e*t}function zm(i,t){let e=1-i;return 3*e*e*i*t}function km(i,t){return 3*(1-i)*i*i*t}function Gm(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return Bm(i,t)+zm(i,e)+km(i,n)+Gm(i,s)}var jr=class extends En{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends En{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y),Fr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends En{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends En{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends En{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends En{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y),Ur(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(yf(o,l.x,c.x,h.x,f.x),yf(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},tl=Object.freeze({__proto__:null,ArcCurve:Ko,CatmullRomCurve3:sr,CubicBezierCurve:jr,CubicBezierCurve3:Qo,EllipseCurve:ir,LineCurve:ta,LineCurve3:jo,QuadraticBezierCurve:ea,QuadraticBezierCurve3:na,SplineCurve:ia}),el=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},sa=class extends el{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ea(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new jr(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ir(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rn=class extends sa{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new sa().fromJSON(s))}return this}};function Vm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=md(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ym(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let u=i[d],p=i[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ra(r,a,e,o,l,c,0),a}function md(i,t,e,n,s){let r;if(s===s0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Mf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Mf(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(oa(r),r=r.next),r}function rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||Le(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ra(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wm(i,n,s,r):Hm(i)){t.push(l.i,i.i,c.i),oa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xm(rs(i),t),ra(i,t,e,n,s,r,2)):a===2&&qm(i,t,e,n,s,r):ra(rs(i),t,e,n,s,r,1);break}}}function Hm(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Nr(s,o,r,l,a,c,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(h,f,d),x=Math.max(o,l,c),m=Math.max(h,f,d),_=lh(u,p,t,e,n),M=lh(x,m,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=_&&v&&v.z<=M;){if(S.x>=u&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Nr(o,h,l,f,c,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=u&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Nr(o,h,l,f,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=_;){if(S.x>=u&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Nr(o,h,l,f,c,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=u&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Nr(o,h,l,f,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Xm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&_d(n,e,e.next,s)&&aa(n,s)&&aa(s,n)&&(t.push(n.i,e.i,s.i),oa(e),oa(e.next),e=i=s),e=e.next}while(e!==i);return rs(e)}function qm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&e0(a,o)){let l=xd(a,o);a=rs(a,a.next),l=rs(l,l.next),ra(a,t,e,n,s,r,0),ra(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ym(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=md(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(t0(c))}s.sort(Zm);for(let r=0;r<s.length;r++)e=Jm(s[r],e);return e}function Zm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Jm(i,t){let e=$m(i,t);if(!e)return t;let n=xd(e,i);return rs(n,n.next),rs(e,e.next)}function $m(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);aa(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Km(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Km(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function Qm(i,t,e,n){let s=i;do s.z===0&&(s.z=lh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jm(s)}function jm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function lh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function t0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Nr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&gd(i,t,e,n,s,r,a,o)}function e0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!n0(i,t)&&(aa(i,t)&&aa(t,i)&&i0(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||rr(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function _d(i,t,e,n){let s=Io(Le(i,t,e)),r=Io(Le(i,t,n)),a=Io(Le(e,n,i)),o=Io(Le(e,n,t));return!!(s!==r&&a!==o||s===0&&Co(i,e,t)||r===0&&Co(i,n,t)||a===0&&Co(e,i,n)||o===0&&Co(e,t,n))}function Co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function n0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_d(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function aa(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function i0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xd(i,t){let e=ch(i.i,i.x,i.y),n=ch(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mf(i,t,e,n){let s=ch(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ch(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var hh=class{static triangulate(t,e,n=2){return Vm(t,e,n)}},ei=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bf(t),Sf(n,t);let a=t.length;e.forEach(bf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Sf(n,e[l]);let o=hh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var as=class i extends _e{constructor(t=new Rn([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:r0,S,v=!1,T,y,g,b;if(_){S=_.getSpacedPoints(h),v=!0,d=!1;let et=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(h,et),y=new O,g=new O,b=new O}d||(m=0,u=0,p=0,x=0);let C=o.extractPoints(c),E=C.shape,N=C.holes;!ei.isClockWise(E)&&(E=E.reverse());for(let et=0,dt=N.length;et<dt;et++){let ut=N[et];ei.isClockWise(ut)&&(N[et]=ut.reverse())}function R(et){let ut=10000000000000001e-36,Rt=et[0];for(let yt=1;yt<=et.length;yt++){let jt=yt%et.length,zt=et[jt],re=zt.x-Rt.x,he=zt.y-Rt.y,pe=re*re+he*he,z=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Ve=ut*z*z;if(pe<=Ve){et.splice(jt,1),yt--;continue}Rt=zt}}R(E),N.forEach(R);let D=N.length,U=E;for(let et=0;et<D;et++){let dt=N[et];E=E.concat(dt)}function V(et,dt,ut){return dt||Ht("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,ut)}let k=E.length;function Y(et,dt,ut){let Rt,yt,jt,zt=et.x-dt.x,re=et.y-dt.y,he=ut.x-et.x,pe=ut.y-et.y,z=zt*zt+re*re,Ve=zt*pe-re*he;if(Math.abs(Ve)>Number.EPSILON){let ae=Math.sqrt(z),Te=Math.sqrt(he*he+pe*pe),pt=dt.x-re/ae,Ue=dt.y+zt/ae,Vt=ut.x-pe/Te,$t=ut.y+he/Te,I=((Vt-pt)*pe-($t-Ue)*he)/(zt*pe-re*he);Rt=pt+zt*I-et.x,yt=Ue+re*I-et.y;let w=Rt*Rt+yt*yt;if(w<=2)return new nt(Rt,yt);jt=Math.sqrt(w/2)}else{let ae=!1;zt>Number.EPSILON?he>Number.EPSILON&&(ae=!0):zt<-Number.EPSILON?he<-Number.EPSILON&&(ae=!0):Math.sign(re)===Math.sign(pe)&&(ae=!0),ae?(Rt=-re,yt=zt,jt=Math.sqrt(z)):(Rt=zt,yt=re,jt=Math.sqrt(z/2))}return new nt(Rt/jt,yt/jt)}let L=[];for(let et=0,dt=U.length,ut=dt-1,Rt=et+1;et<dt;et++,ut++,Rt++)ut===dt&&(ut=0),Rt===dt&&(Rt=0),L[et]=Y(U[et],U[ut],U[Rt]);let H=[],it,lt=L.concat();for(let et=0,dt=D;et<dt;et++){let ut=N[et];it=[];for(let Rt=0,yt=ut.length,jt=yt-1,zt=Rt+1;Rt<yt;Rt++,jt++,zt++)jt===yt&&(jt=0),zt===yt&&(zt=0),it[Rt]=Y(ut[Rt],ut[jt],ut[zt]);H.push(it),lt=lt.concat(it)}let Nt;if(m===0)Nt=ei.triangulateShape(U,N);else{let et=[],dt=[];for(let ut=0;ut<m;ut++){let Rt=ut/m,yt=u*Math.cos(Rt*Math.PI/2),jt=p*Math.sin(Rt*Math.PI/2)+x;for(let zt=0,re=U.length;zt<re;zt++){let he=V(U[zt],L[zt],jt);Ct(he.x,he.y,-yt),Rt===0&&et.push(he)}for(let zt=0,re=D;zt<re;zt++){let he=N[zt];it=H[zt];let pe=[];for(let z=0,Ve=he.length;z<Ve;z++){let ae=V(he[z],it[z],jt);Ct(ae.x,ae.y,-yt),Rt===0&&pe.push(ae)}Rt===0&&dt.push(pe)}}Nt=ei.triangulateShape(et,dt)}let J=Nt.length,ct=p+x;for(let et=0;et<k;et++){let dt=d?V(E[et],lt[et],ct):E[et];v?(g.copy(T.normals[0]).multiplyScalar(dt.x),y.copy(T.binormals[0]).multiplyScalar(dt.y),b.copy(S[0]).add(g).add(y),Ct(b.x,b.y,b.z)):Ct(dt.x,dt.y,0)}for(let et=1;et<=h;et++)for(let dt=0;dt<k;dt++){let ut=d?V(E[dt],lt[dt],ct):E[dt];v?(g.copy(T.normals[et]).multiplyScalar(ut.x),y.copy(T.binormals[et]).multiplyScalar(ut.y),b.copy(S[et]).add(g).add(y),Ct(b.x,b.y,b.z)):Ct(ut.x,ut.y,f/h*et)}for(let et=m-1;et>=0;et--){let dt=et/m,ut=u*Math.cos(dt*Math.PI/2),Rt=p*Math.sin(dt*Math.PI/2)+x;for(let yt=0,jt=U.length;yt<jt;yt++){let zt=V(U[yt],L[yt],Rt);Ct(zt.x,zt.y,f+ut)}for(let yt=0,jt=N.length;yt<jt;yt++){let zt=N[yt];it=H[yt];for(let re=0,he=zt.length;re<he;re++){let pe=V(zt[re],it[re],Rt);v?Ct(pe.x,pe.y+S[h-1].y,S[h-1].x+ut):Ct(pe.x,pe.y,f+ut)}}}At(),kt();function At(){let et=s.length/3;if(d){let dt=0,ut=k*dt;for(let Rt=0;Rt<J;Rt++){let yt=Nt[Rt];ve(yt[2]+ut,yt[1]+ut,yt[0]+ut)}dt=h+m*2,ut=k*dt;for(let Rt=0;Rt<J;Rt++){let yt=Nt[Rt];ve(yt[0]+ut,yt[1]+ut,yt[2]+ut)}}else{for(let dt=0;dt<J;dt++){let ut=Nt[dt];ve(ut[2],ut[1],ut[0])}for(let dt=0;dt<J;dt++){let ut=Nt[dt];ve(ut[0]+k*h,ut[1]+k*h,ut[2]+k*h)}}n.addGroup(et,s.length/3-et,0)}function kt(){let et=s.length/3,dt=0;ft(U,dt),dt+=U.length;for(let ut=0,Rt=N.length;ut<Rt;ut++){let yt=N[ut];ft(yt,dt),dt+=yt.length}n.addGroup(et,s.length/3-et,1)}function ft(et,dt){let ut=et.length;for(;--ut>=0;){let Rt=ut,yt=ut-1;yt<0&&(yt=et.length-1);for(let jt=0,zt=h+m*2;jt<zt;jt++){let re=k*jt,he=k*(jt+1),pe=dt+Rt+re,z=dt+yt+re,Ve=dt+yt+he,ae=dt+Rt+he;Ot(pe,z,Ve,ae)}}}function Ct(et,dt,ut){l.push(et),l.push(dt),l.push(ut)}function ve(et,dt,ut){Qt(et),Qt(dt),Qt(ut);let Rt=s.length/3,yt=M.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);ce(yt[0]),ce(yt[1]),ce(yt[2])}function Ot(et,dt,ut,Rt){Qt(et),Qt(dt),Qt(Rt),Qt(dt),Qt(ut),Qt(Rt);let yt=s.length/3,jt=M.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);ce(jt[0]),ce(jt[1]),ce(jt[3]),ce(jt[1]),ce(jt[2]),ce(jt[3])}function Qt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function ce(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return a0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tl[s.type]().fromJSON(s)),new i(n,t.options)}},r0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-f),new nt(d,1-p),new nt(x,1-_)]:[new nt(o,1-l),new nt(h,1-f),new nt(u,1-p),new nt(m,1-_)]}};function a0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var la=class i extends Qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ca=class i extends _e{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new O,d=new nt,u=new O,p=new O,x=new O,m=0,_=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,u.x=_*1,u.y=-m,u.z=_*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,u.x=_*1,u.y=-m,u.z=_*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let M=0;M<=e;M++){let S=n+M*h*s,v=Math.sin(S),T=Math.cos(S);for(let y=0;y<=t.length-1;y++){f.x=t[y].x*v,f.y=t[y].y,f.z=t[y].x*T,a.push(f.x,f.y,f.z),d.x=M/e,d.y=y/(t.length-1),o.push(d.x,d.y);let g=l[3*y+0]*v,b=l[3*y+1],C=l[3*y+0]*T;c.push(g,b,C)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let v=S+M*t.length,T=v,y=v+t.length,g=v+t.length+1,b=v+1;r.push(T,y,b),r.push(g,b,y)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var $e=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],p=[],x=[],m=[];for(let _=0;_<h;_++){let M=_*d-a;for(let S=0;S<c;S++){let v=S*f-r;p.push(v,-M,0),x.push(0,0,1),m.push(S/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<o;M++){let S=M+c*_,v=M+c*(_+1),T=M+1+c*(_+1),y=M+1+c*_;u.push(S,v,y),u.push(v,T,y)}this.setIndex(u),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ha=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new O,p=new nt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let _=r+m/n*a;u.x=f*Math.cos(_),u.y=f*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let _=0;_<n;_++){let M=_+m,S=M,v=M+n+1,T=M+n+2,y=M+1;o.push(S,v,y),o.push(v,T,y)}}this.setIndex(o),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ua=class i extends _e{constructor(t=new Rn([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(a,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;ei.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,_=p.length;m<_;m++){let M=p[m];ei.isClockWise(M)===!0&&(p[m]=M.reverse())}let x=ei.triangulateShape(u,p);for(let m=0,_=p.length;m<_;m++){let M=p[m];u=u.concat(M)}for(let m=0,_=u.length;m<_;m++){let M=u[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,_=x.length;m<_;m++){let M=x[m],S=M[0]+f,v=M[1]+f,T=M[2]+f;n.push(S,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return o0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function o0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var rn=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new O,d=new O,u=[],p=[],x=[],m=[];for(let _=0;_<=n;_++){let M=[],S=_/n,v=a+S*o,T=t*Math.cos(v),y=Math.sqrt(t*t-T*T),g=0;_===0&&a===0?g=.5/e:_===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let C=b/e,E=s+C*r;f.x=-y*Math.cos(E),f.y=T,f.z=y*Math.sin(E),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(C+g,1-S),M.push(c++)}h.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let S=h[_][M+1],v=h[_][M],T=h[_+1][M],y=h[_+1][M+1];(_!==0||a>0)&&u.push(S,v,y),(_!==n-1||l<Math.PI)&&u.push(v,T,y)}this.setIndex(u),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fa=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new O,u=new O,p=new O;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let _=0;_<=s;_++){let M=_/s*r;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(_/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let _=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,v=(s+1)*x+m;l.push(_,M,v),l.push(M,S,v)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var da=class i extends _e{constructor(t=new na(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new nt,h=new O,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(u,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),M(),_()}function m(S){h=t.getPointAt(S/e,h);let v=a.normals[S],T=a.binormals[S];for(let y=0;y<=s;y++){let g=y/s*Math.PI*2,b=Math.sin(g),C=-Math.cos(g);l.x=C*v.x+b*T.x,l.y=C*v.y+b*T.y,l.z=C*v.z+b*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function _(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){let T=(s+1)*(S-1)+(v-1),y=(s+1)*S+(v-1),g=(s+1)*S+v,b=(s+1)*(S-1)+v;p.push(T,y,b),p.push(y,g,b)}}function M(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)c.x=S/e,c.y=v/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new tl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Tf(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Tf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function l0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var vd={clone:xs,merge:fn},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=l0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nl=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},il=class extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ne,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ar=class extends il{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var pa=class extends Wn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Et(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sl=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rh:r=t,o=2*e-n;break;case ah:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:a=t,l=2*n-e;break;case ah:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,_=-d*m+2*d*x-d*p,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-u)*m+(1.5+u)*x+.5*p,v=u*m-u*x;for(let T=0;T!==o;++T)r[T]=_*a[h+T]+M*a[c+T]+S*a[l+T]+v*a[f+T];return r}},ol=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},ll=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends Ui{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],_=u*d+p*2,M=f[_],S=f[_+1],v=t*d+p*2,T=h[v],y=h[v+1],g=f0(n,e,M,T,s);r[p]=yd(g,x,S,y,m)}return r}};function yd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function u0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function f0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=yd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=u0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Po(t.settings)&&(n.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case Xo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Po(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Po(this.settings)&&(Af(this.settings.inTangents,t),Af(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Xo;var Fi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Or;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="color";var ul=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="number";var fl=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Re.slerpFlat(r,0,a,c-o,a,c,l);return r}},ma=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Or;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new pl,ml=class{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var nh=new le,Ef=new O,Rf=new O,ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ef),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lo=new O,Do=new Re,jn=new O,_a=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lo,Do,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Lo,Do,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new O,Cf=new nt,If=new nt,hn=class extends _a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,If),e.subVectors(If,Cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uh=class extends ga{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},xa=class extends or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},os=class extends _a{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fh=class extends ga{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ya=class extends or{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ma=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},ba=class extends tr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ws=-90,Xs=1,lr=class extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new hn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let a=new hn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let o=new hn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let l=new hn(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new hn(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gl=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",d0=new RegExp("["+Vh+"]","g"),Hh="[^"+Vh+"]",p0="[^"+Vh.replace("\\.","")+"]",m0=/((?:WC+[\/:])*)/.source.replace("WC",Hh),g0=/(WCOD+)?/.source.replace("WCOD",p0),_0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),v0=new RegExp("^"+m0+g0+_0+x0+"$"),y0=["material","materials","bones","map"],No=["__proto__","constructor","prototype"],dh=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(t){let e=v0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(No.includes(n)||No.includes(e.objectIndex)||No.includes(s)||No.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=dh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);var ph=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var gi=M0();function M0(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function b0(i){Math.abs(i)>65504&&Xt("DataUtils.toHalfFloat(): Value out of range."),i=ne(i,-65504,65504),gi.floatView[0]=i;let t=gi.uint32View[0],e=t>>23&511;return gi.baseTable[e]+((t&8388607)>>gi.shiftTable[e])}function S0(i){let t=i>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[t]+(i&1023)]+gi.exponentTable[t],gi.floatView[0]}var Sa=class{static toHalfFloat(t){return b0(t)}static fromHalfFloat(t){return S0(t)}};function Wh(i,t,e,n){let s=T0(n);switch(e){case Dh:return i*t;case gs:return i*t/s.components*s.byteLength;case Ml:return i*t/s.components*s.byteLength;case Gi:return i*t*2/s.components*s.byteLength;case bl:return i*t*2/s.components*s.byteLength;case Nh:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Sl:return i*t*4/s.components*s.byteLength;case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:case El:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Al:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Cl:case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:case Ia:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Jl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pa:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T0(i){switch(i){case Mn:case Ch:return{byteLength:1,components:1};case ur:case Ih:case un:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case Zn:case xl:case vn:return{byteLength:4,components:1};case Ph:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function I0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let x=d[u],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++u,d[u]=m)}d.length=u+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,B0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,W0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,X0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,eg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,bg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Cg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,t1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,a1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,m1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,w1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,C1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,O1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,B1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,z1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,W1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,X1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,J1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,K1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Q1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,e_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,r_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:N0,alphatest_fragment:U0,alphatest_pars_fragment:F0,aomap_fragment:O0,aomap_pars_fragment:B0,batching_pars_vertex:z0,batching_vertex:k0,begin_vertex:G0,beginnormal_vertex:V0,bsdfs:H0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:J0,color_fragment:$0,color_pars_fragment:K0,color_pars_vertex:Q0,color_vertex:j0,common:tg,defaultnormal_vertex:eg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:ag,colorspace_pars_fragment:og,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:bg,envmap_vertex:fg,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:xg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:Mg,lights_toon_fragment:Sg,lights_toon_pars_fragment:Tg,lights_phong_fragment:wg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Eg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Ig,lights_fragment_end:Pg,lightprobes_pars_fragment:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Fg,map_fragment:Og,map_pars_fragment:Bg,map_particle_fragment:zg,map_particle_pars_fragment:kg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:qg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:$g,normal_pars_vertex:Kg,normal_vertex:Qg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:t1,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:s1,packing:r1,premultiplied_alpha_fragment:a1,project_vertex:o1,dithering_fragment:l1,dithering_pars_fragment:c1,roughnessmap_fragment:h1,roughnessmap_pars_fragment:u1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:d1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:_1,skinning_vertex:x1,skinnormal_vertex:v1,specularmap_fragment:y1,specularmap_pars_fragment:M1,tonemapping_fragment:b1,tonemapping_pars_fragment:S1,transmission_fragment:T1,transmission_pars_fragment:w1,uv_pars_fragment:A1,uv_pars_vertex:E1,uv_vertex:R1,worldpos_vertex:C1,background_vert:I1,background_frag:P1,backgroundCube_vert:L1,backgroundCube_frag:D1,cube_vert:N1,cube_frag:U1,depth_vert:F1,depth_frag:O1,distance_vert:B1,distance_frag:z1,equirect_vert:k1,equirect_frag:G1,linedashed_vert:V1,linedashed_frag:H1,meshbasic_vert:W1,meshbasic_frag:X1,meshlambert_vert:q1,meshlambert_frag:Y1,meshmatcap_vert:Z1,meshmatcap_frag:J1,meshnormal_vert:$1,meshnormal_frag:K1,meshphong_vert:Q1,meshphong_frag:j1,meshphysical_vert:t_,meshphysical_frag:e_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:r_,shadow_vert:a_,shadow_frag:o_,sprite_vert:l_,sprite_frag:c_},Ua=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Nn(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:cs});r.uniforms.tEquirect.value=e;let a=new Wt(s,r),o=e.minFilter;return e.minFilter===ps&&(e.minFilter=ke),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},sc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new Wt(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rc(i,t,e){return new Ua(i,{minFilter:ps,generateMipmaps:t,type:un,colorSpace:Br,depthBuffer:e})}function dr(i,t,e){return new Ye({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Ke,blending:cs,depthTest:!1,depthWrite:!1})}function bd(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sd(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var h_=256,Td=256,u_=512,Yh=class{constructor(t){this._cubeMapGenerator=new sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tc(6/r),16),h_),o=Math.min(2*a,Td),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rc(a,!1,!1),n.texture.minFilter=ke);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=f_());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Mi||t.mapping===ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tc(s),Td),u_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function f_(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Tt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},li={basic:{uniforms:fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:fn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:fn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Et(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:fn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:fn([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:fn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:fn([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:fn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:fn([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:fn([Tt.common,Tt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:fn([Tt.lights,Tt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};li.physical={uniforms:fn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var nc={r:0,b:0,g:0},d_=new le,Wd=new Jt;Wd.set(-1,0,0,0,1,0,0,0,1);function p_(i,t,e,n,s,r){let a=new Et(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,p=null;function x(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Mi||g===ki||g===ds||g===wa)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(T):y=t.get(y)}return y}function m(T){let y=T.background,g=u.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(T,g));let b=T.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==b){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Yh(i)),g.renderTarget=p.fromTexture(y,b,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function _(T){let y=!1,g=x(T);g===null?S(a,o):g&&g.isColor&&(S(g,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,y){let g=x(y);g&&g.isCubeTexture?(c===void 0&&(c=new Wt(new Nn(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:xs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wd),c.material.toneMapped=fe.getTransfer(g.colorSpace)!==xe,(h!==g||f!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Wt(new $e(2,2),new Ye({name:"BackgroundMaterial",uniforms:xs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=fe.getTransfer(g.colorSpace)!==xe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,y){T.getRGB(nc,Gh(i)),e.buffers.color.setClear(nc.r,nc.g,nc.b,y,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:_,addToRenderList:M,dispose:v}}function m_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,G,R,D,U){let V=!1,k=f(N,D,R,G);r!==k&&(r=k,c(r.object)),V=u(N,D,R,U),V&&p(N,D,R,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(N,G,R,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,G,R,D){let U=D.wireframe===!0,V=n[G.id];V===void 0&&(V={},n[G.id]=V);let k=N.isInstancedMesh===!0?N.id:0,Y=V[k];Y===void 0&&(Y={},V[k]=Y);let L=Y[R.id];L===void 0&&(L={},Y[R.id]=L);let H=L[U];return H===void 0&&(H=d(l()),L[U]=H),H}function d(N){let G=[],R=[],D=[];for(let U=0;U<e;U++)G[U]=0,R[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:R,attributeDivisors:D,object:N,attributes:{},index:null}}function u(N,G,R,D){let U=r.attributes,V=G.attributes,k=0,Y=R.getAttributes();for(let L in Y)if(Y[L].location>=0){let it=U[L],lt=V[L];if(lt===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor)),it===void 0||it.attribute!==lt||lt&&it.data!==lt.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function p(N,G,R,D){let U={},V=G.attributes,k=0,Y=R.getAttributes();for(let L in Y)if(Y[L].location>=0){let it=V[L];it===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(it=N.instanceColor));let lt={};lt.attribute=it,it&&it.data&&(lt.data=it.data),U[L]=lt,k++}r.attributes=U,r.attributesNum=k,r.index=D}function x(){let N=r.newAttributes;for(let G=0,R=N.length;G<R;G++)N[G]=0}function m(N){_(N,0)}function _(N,G){let R=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;R[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),U[N]!==G&&(i.vertexAttribDivisor(N,G),U[N]=G)}function M(){let N=r.newAttributes,G=r.enabledAttributes;for(let R=0,D=G.length;R<D;R++)G[R]!==N[R]&&(i.disableVertexAttribArray(R),G[R]=0)}function S(N,G,R,D,U,V,k){k===!0?i.vertexAttribIPointer(N,G,R,U,V):i.vertexAttribPointer(N,G,R,D,U,V)}function v(N,G,R,D){x();let U=D.attributes,V=R.getAttributes(),k=G.defaultAttributeValues;for(let Y in V){let L=V[Y];if(L.location>=0){let H=U[Y];if(H===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(H=N.instanceColor)),H!==void 0){let it=H.normalized,lt=H.itemSize,Nt=t.get(H);if(Nt===void 0)continue;let J=Nt.buffer,ct=Nt.type,At=Nt.bytesPerElement,kt=ct===i.INT||ct===i.UNSIGNED_INT||H.gpuType===xl;if(H.isInterleavedBufferAttribute){let ft=H.data,Ct=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,ve=H.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Ot=0;Ot<L.locationSize;Ot++)_(L.location+Ot,ft.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ot=0;Ot<L.locationSize;Ot++)m(L.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ot=0;Ot<L.locationSize;Ot++)S(L.location+Ot,lt/L.locationSize,ct,it,Ct*At,(ve+lt/L.locationSize*Ot)*At,kt)}else{if(H.isInstancedBufferAttribute){for(let ft=0;ft<L.locationSize;ft++)_(L.location+ft,H.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ft=0;ft<L.locationSize;ft++)m(L.location+ft);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ft=0;ft<L.locationSize;ft++)S(L.location+ft,lt/L.locationSize,ct,it,lt*At,lt/L.locationSize*ft*At,kt)}}else if(k!==void 0){let it=k[Y];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(L.location,it);break;case 3:i.vertexAttrib3fv(L.location,it);break;case 4:i.vertexAttrib4fv(L.location,it);break;default:i.vertexAttrib1fv(L.location,it)}}}}M()}function T(){C();for(let N in n){let G=n[N];for(let R in G){let D=G[R];for(let U in D){let V=D[U];for(let k in V)h(V[k].object),delete V[k];delete D[U]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let R in G){let D=G[R];for(let U in D){let V=D[U];for(let k in V)h(V[k].object),delete V[k];delete D[U]}}delete n[N.id]}function g(N){for(let G in n){let R=n[G];for(let D in R){let U=R[D];if(U[N.id]===void 0)continue;let V=U[N.id];for(let k in V)h(V[k].object),delete V[k];delete U[N.id]}}}function b(N){for(let G in n){let R=n[G],D=N.isInstancedMesh===!0?N.id:0,U=R[D];if(U!==void 0){for(let V in U){let k=U[V];for(let Y in k)h(k[Y].object),delete k[Y];delete U[V]}delete R[D],Object.keys(R).length===0&&delete n[G]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function g_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function __(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==In&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Mn&&g!==vn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,maxSamples:T,samples:y}}function x_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,_=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,S=M*4,v=_.clippingState||null;l.value=v,v=h(p,d,S,u);for(let T=0;T!==S;++T)v[T]=e[T];_.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let _=u+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<_)&&(m=new Float32Array(_));for(let S=0,v=u;S!==x;++S,v+=4)a.copy(f[S]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var wd=256,v_=3,y_=20,Xd=256,qd=16,M_=3,b_=new O,S_=new Et,ac=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=b_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(S_));let m=new lr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wd,tc(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===ki?this._setSize(t.image.length===0?wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rc(t,!1,!1),n=Math.log2(t)-v_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T_(),this._integrationMaterial=w_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-M_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function T_(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function w_(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function A_(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function E_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===ds||u===wa)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ua(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===ds||u===wa,x=u===Mi||u===ki;if(p||x){let m=e.get(d),_=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new ac(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new ac(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===ds?d.mapping=Mi:u===wa&&(d.mapping=ki),d}function l(d){let u=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function R_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function C_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,S=m.count>=65535?is:ns,v=new S(Math.ceil(M/3)*6,1),T=v.array;if(x!==null){let g=x.array;_=x.version;for(let b=0,C=0;b<M;b+=3){let E=g[b+0],N=g[b+1],G=g[b+2];T[C++]=E,T[C++]=N,T[C++]=N,T[C++]=G,T[C++]=G,T[C++]=E}}else{_=m.version;for(let g=0,b=0;g<M;g+=3){let C=g+0,E=g+1,N=g+2;T[b++]=C,T[b++]=E,T[b++]=E,T[b++]=N,T[b++]=N,T[b++]=C}}v.version=_;let y=r.get(p);y&&t.remove(y),r.set(p,v)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function I_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function P_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L_(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let v=o.attributes.position.count*S,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*T*4*f),g=new Vr(y,v,T,f);g.type=vn,g.needsUpdate=!0;let b=S*4;for(let E=0;E<f;E++){let N=m[E],G=_[E],R=M[E],D=v*T*4*E;for(let U=0;U<N.count;U++){let V=U*b;u===!0&&(s.fromBufferAttribute(N,U),y[D+V+0]=s.x,y[D+V+1]=s.y,y[D+V+2]=s.z,y[D+V+3]=0),p===!0&&(s.fromBufferAttribute(G,U),y[D+V+4]=s.x,y[D+V+5]=s.y,y[D+V+6]=s.z,y[D+V+7]=0),x===!0&&(s.fromBufferAttribute(R,U),y[D+V+8]=s.x,y[D+V+9]=s.y,y[D+V+10]=s.z,y[D+V+11]=R.itemSize===4?s.w:1)}}d={count:f,texture:g,size:new nt(v,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function D_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var N_={[yh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function U_(i,t,e,n,s,r){let a=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let f=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Wt(h,f),u=new os(-1,1,1,-1,0,1),p=null,x=null,m=!1,_,M=null,S=[],v=!1,T=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(y,g)}},this.setEffects=function(y){S=y,v=S.length>0&&S[0].isRenderPass===!0;let g=a.width,b=a.height;S.length>0&&o===null&&(o=new qe(g,b,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new qe(g,b,{type:un,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Yn(g,b),r===!0&&(c.format=ai,c.type=ms)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<S.length;E++){let N=S[E];N.setSize&&N.setSize(g,b),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===ri&&S.length===0)return!1;if(M=g,g!==null){let b=g.width,C=g.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return v===!1&&y.setRenderTarget(a),_=y.toneMapping,y.toneMapping=ri,!0},this.hasRenderPass=function(){return v},this.end=function(y){y.toneMapping=_,m=!0;let g=performance.now(),b=(g-T)/1e3;T=g;let C=a,E=o;for(let N=0;N<S.length;N++){let G=S[N];G.enabled!==!1&&(G.render(y,E,C,b),G.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,f.defines={},fe.getTransfer(p)===xe&&(f.defines.SRGB_TRANSFER="");let N=N_[x];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(M),y.render(d,u),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Yd=new _n,Zd=new Yn(1,1),Jd=new Jr(1),$d=new Vr,Kd=new Ks,Qd=new Zr,Ad=[],Ed=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Id=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lc(i,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function k_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),je(e,n)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),je(e,n)}}function V_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),je(e,n)}}function H_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function cc(i){return i.version===0&&(i.compareFunction=Oh,i.needsUpdate=!0),i}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(Zd):r=Yd,e.setTexture2D(t||r,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kd,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(Jd):r=Qd,e.setTextureCube(t||r,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$d,s)}function ex(i){switch(i){case 5126:return F_;case 35664:return O_;case 35665:return B_;case 35666:return z_;case 35674:return k_;case 35675:return G_;case 35676:return V_;case 5124:case 35670:return H_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return J_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(i,t){i.uniform1fv(this.addr,t)}function ix(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function sx(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function rx(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function ax(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ox(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lx(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cx(i,t){i.uniform1iv(this.addr,t)}function hx(i,t){i.uniform2iv(this.addr,t)}function ux(i,t){i.uniform3iv(this.addr,t)}function fx(i,t){i.uniform4iv(this.addr,t)}function dx(i,t){i.uniform1uiv(this.addr,t)}function px(i,t){i.uniform2uiv(this.addr,t)}function mx(i,t){i.uniform3uiv(this.addr,t)}function gx(i,t){i.uniform4uiv(this.addr,t)}function _x(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cc(Zd):a=Yd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function xx(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kd,r[a])}function vx(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cc(Jd):a=Qd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function yx(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$d,r[a])}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}var Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}},Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mx(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Pd(i,t){i.seq.push(t),i.map[t.id]=t}function bx(i,t,e){let n=i.name,s=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),a=Xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pd(e,c===void 0?new Zh(o,i,t):new Jh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new $h(o),Pd(e,f)),e=f}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);bx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sx=37297,Tx=0;function wx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Dd=new Jt;function Ax(i){fe._getMatrix(Dd,fe.workingColorSpace,i);let t=`mat3( ${Dd.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wx(i.getShaderSource(t),o)}else return r}function Ex(i,t){let e=Ax(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rx={[yh]:"Linear",[Mh]:"Reinhard",[bh]:"Cineon",[Sh]:"ACESFilmic",[wh]:"AgX",[Ah]:"Neutral",[Th]:"Custom"};function Cx(i,t){let e=Rx[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ic=new O;function Ix(){fe.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function Lx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Na(i){return i!==""}function Ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(i){return i.replace(Nx,Ux)}function Ux(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kh(e)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(Fx,Ox)}function Ox(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Bx={[ls]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function zx(i){return Bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kx={[ki]:"ENVMAP_MODE_REFRACTION"};function Gx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vx={[vh]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function Hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Wx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=zx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gx(e),f=Hx(e),d=Px(e),u=Lx(r),p=s.createProgram(),x,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Na).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(x=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?se.tonemapping_pars_fragment:"",e.toneMapping!==ri?Cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Ex("linearToOutputTexel",e.outputColorSpace),Ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),a=Kh(a),a=Ud(a,e),a=Fd(a,e),o=Kh(o),o=Ud(o,e),o=Fd(o,e),a=Od(a),o=Od(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===_s?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_s?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=_+x+a,S=_+m+o,v=Ld(s,s.VERTEX_SHADER,M),T=Ld(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(E){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(v)||"",R=s.getShaderInfoLog(T)||"",D=N.trim(),U=G.trim(),V=R.trim(),k=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,T);else{let L=Nd(s,v,"vertex"),H=Nd(s,T,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+L+`
`+H)}else D!==""?Xt("WebGLProgram: Program Info Log:",D):(U===""||V==="")&&(Y=!1);Y&&(E.diagnostics={runnable:k,programLog:D,vertexShader:{log:U,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(v),s.deleteShader(T),g=new fr(s,p),b=Dx(s,p)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Sx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var Xx=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=Xx++,this.code=t,this.usedTimes=0}};function qx(i){return i===Gi||i===Ia||i===Pa}function Yx(i,t,e,n,s,r){let a=new Hr,o=new Qh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,b,C,E,N,G){let R=E.fog,D=N.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||U,V),Y=d[g.type],L=n.precision;g.precision!==null&&(L=n.getMaxPrecision(g.precision),L!==g.precision&&Xt("WebGLProgram.getParameters:",g.precision,"not supported, using",L,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,it=H!==void 0?H.length:0,lt=0;D.morphAttributes.position!==void 0&&(lt=1),D.morphAttributes.normal!==void 0&&(lt=2),D.morphAttributes.color!==void 0&&(lt=3);let Nt,J,ct,At;if(Y){let St=li[Y];Nt=St.vertexShader,J=St.fragmentShader}else{Nt=g.vertexShader,J=g.fragmentShader;let St=o.getVertexShaderStage(g),ie=o.getFragmentShaderStage(g);o.update(g,St,ie),ct=St.id,At=ie.id}let kt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Ct=N.isInstancedMesh===!0,ve=N.isBatchedMesh===!0,Ot=!!g.map,Qt=!!g.matcap,ce=!!k,et=ce&&k.isPMREMTexture===!0,dt=!!g.aoMap,ut=!!g.lightMap,Rt=!!g.bumpMap&&g.wireframe===!1,yt=!!g.normalMap,jt=!!g.displacementMap,zt=!!g.emissiveMap,re=!!g.metalnessMap,he=!!g.roughnessMap,pe=g.anisotropy>0,z=g.clearcoat>0,Ve=g.diffuseRoughness>0,ae=g.dispersion>0,Te=g.retroreflectivity>0,pt=g.iridescence>0,Ue=g.sheen>0,Vt=g.transmission>0,$t=pe&&!!g.anisotropyMap,I=z&&!!g.clearcoatMap,w=z&&!!g.clearcoatNormalMap,W=z&&!!g.clearcoatRoughnessMap,st=Ve&&!!g.diffuseRoughnessMap,tt=pt&&!!g.iridescenceMap,mt=pt&&!!g.iridescenceThicknessMap,_t=Ue&&!!g.sheenColorMap,Q=Ue&&!!g.sheenRoughnessMap,j=!!g.specularMap,gt=!!g.specularColorMap,It=!!g.specularIntensityMap,F=Vt&&!!g.transmissionMap,$=Vt&&!!g.thicknessMap,rt=!!g.gradientMap,ht=!!g.alphaMap,Mt=g.alphaTest>0,bt=!!g.alphaHash,qt=!!g.extensions,at=ri;g.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(at=i.toneMapping);let ee=et?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ft={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Nt,fragmentShader:J,defines:g.defines,customVertexShaderID:ct,customFragmentShaderID:At,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:L,batching:ve,batchingColor:ve&&N._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&N.instanceColor!==null,instancingMorph:Ct&&N.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ot,matcap:Qt,envMap:ce,envMapMode:ce&&k.mapping,envMapPMREM:et,envMapMaxLod:et?ee.length-1:null,envMapSize:et?ee[0].width:null,aoMap:dt,lightMap:ut,bumpMap:Rt,normalMap:yt,displacementMap:jt,emissiveMap:zt,normalMapObjectSpace:yt&&g.normalMapType===td,normalMapTangentSpace:yt&&g.normalMapType===La,packedNormalMap:yt&&g.normalMapType===La&&qx(g.normalMap.format),metalnessMap:re,roughnessMap:he,anisotropy:pe,anisotropyMap:$t,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Ve,diffuseRoughnessMap:st,dispersion:ae,retroreflection:Te,iridescence:pt,iridescenceMap:tt,iridescenceThicknessMap:mt,sheen:Ue,sheenColorMap:_t,sheenRoughnessMap:Q,specularMap:j,specularColorMap:gt,specularIntensityMap:It,transmission:Vt,transmissionMap:F,thicknessMap:$,gradientMap:rt,opaque:g.transparent===!1&&g.blending===hr&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:bt,combine:g.combine,mapUv:Ot&&u(g.map.channel),aoMapUv:dt&&u(g.aoMap.channel),lightMapUv:ut&&u(g.lightMap.channel),bumpMapUv:Rt&&u(g.bumpMap.channel),normalMapUv:yt&&u(g.normalMap.channel),displacementMapUv:jt&&u(g.displacementMap.channel),emissiveMapUv:zt&&u(g.emissiveMap.channel),metalnessMapUv:re&&u(g.metalnessMap.channel),roughnessMapUv:he&&u(g.roughnessMap.channel),anisotropyMapUv:$t&&u(g.anisotropyMap.channel),clearcoatMapUv:I&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&u(g.sheenRoughnessMap.channel),specularMapUv:j&&u(g.specularMap.channel),specularColorMapUv:gt&&u(g.specularColorMap.channel),specularIntensityMapUv:It&&u(g.specularIntensityMap.channel),transmissionMapUv:F&&u(g.transmissionMap.channel),thicknessMapUv:$&&u(g.thicknessMap.channel),alphaMapUv:ht&&u(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(yt||pe),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Ot||ht),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&yt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:lt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Ot&&g.map.isVideoTexture===!0&&fe.getTransfer(g.map.colorSpace)===xe,decodeVideoTextureEmissive:zt&&g.emissiveMap.isVideoTexture===!0&&fe.getTransfer(g.emissiveMap.colorSpace)===xe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Oe,flipSided:g.side===Ke,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&g.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function x(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)b.push(C),b.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(m(b,g),_(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function _(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let b=d[g.type],C;if(b){let E=li[b];C=vd.clone(E.uniforms)}else C=g.uniforms;return C}function S(g,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new Wx(i,b,g,s),c.push(C),h.set(b,C)),C}function v(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:S,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:y}}function Zx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,x,m,_){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:_},i[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=p,M.materialVariant=a(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=_),t++,M}function l(d,u,p,x,m,_,M){M.reversedDepth===!0&&(m=-m);let S=o(d,u,p,x,m,_);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,u,p,x,m,_){let M=o(d,u,p,x,m,_);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,u){e.length>1&&e.sort(d||Jx),n.length>1&&n.sort(u||zd),s.length>1&&s.sort(u||zd)}function f(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function $x(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new kd,i.set(n,[a])):s>=r.length?(a=new kd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Et};break;case"SpotLight":e={position:new O,direction:new O,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jx=0;function tv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ev(i){let t=new Kx,e=Qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new le,a=new le;function o(c){let h=0,f=0,d=0,u=0,p=0,x=0,m=0,_=0,M=0,S=0,v=0,T=0,y=0,g=0,b=0,C=0;c.sort(tv);for(let N=0,G=c.length;N<G;N++){let R=c[N],D=R.color,U=R.intensity,V=R.distance,k=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Gi?k=R.shadow.map.texture:k=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=D.r*U,f+=D.g*U,d+=D.b*U;else if(R.isSunLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let L=R.shadow,H=e.get(R);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=k;let it=L.getViewportCount();for(let lt=0;lt<it;lt++)n.sunShadowMatrix[x+lt]=L.getMatrix(lt),n.sunShadowCascade[x+lt]=L._cascadeData[lt];x+=it,p++}n.sun[u]=Y,u++}else if(R.isDirectionalLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let L=R.shadow,H=e.get(R);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=R.shadow.matrix,T++}n.directional[m]=Y,m++}else if(R.isSpotLight){let Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(D).multiplyScalar(U),Y.distance=V,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,n.spot[M]=Y;let L=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,L.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[M]=L.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,n.spotShadow[M]=H,n.spotShadowMap[M]=k,g++}M++}else if(R.isRectAreaLight){let Y=t.get(R);Y.color.copy(D).multiplyScalar(U),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=Y,S++}else if(R.isPointLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let L=R.shadow,H=e.get(R);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,H.shadowCameraNear=L.camera.near,H.shadowCameraFar=L.camera.far,n.pointShadow[_]=H,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=R.shadow.matrix,y++}n.point[_]=Y,_++}else if(R.isHemisphereLight){let Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(U),Y.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[v]=Y,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==u||E.directionalLength!==m||E.pointLength!==_||E.spotLength!==M||E.rectAreaLength!==S||E.hemiLength!==v||E.numSunShadows!==p||E.numDirectionalShadows!==T||E.numPointShadows!==y||E.numSpotShadows!==g||E.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=m,n.spot.length=M,n.rectArea.length=S,n.point.length=_,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,E.sunLength=u,E.directionalLength=m,E.pointLength=_,E.spotLength=M,E.rectAreaLength=S,E.hemiLength=v,E.numSunShadows=p,E.numDirectionalShadows=T,E.numPointShadows=y,E.numSpotShadows=g,E.numSpotMaps=b,n.version=jx++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,m=0,_=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let v=c[M];if(v.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(_),f++}else if(v.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),d++}else if(v.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),p++}else if(v.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(_),a.identity(),r.copy(v.matrixWorld),r.premultiply(_),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function Gd(i){let t=new ev(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function nv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gd(i),t.set(s,[o])):r>=a.length?(o=new Gd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],av=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Vd=new le,Da=new O,qh=new O;function ov(i,t,e){let n=new Ni,s=new nt,r=new nt,a=new ge,o=new sl,l=new rl,c={},h=e.maxTextureSize,f={[Bi]:Ke,[Ke]:Bi,[Oe]:Oe},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Wt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let _=this.type;this.render=function(y,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Df&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(cs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let R=_!==this.type;R&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=y.length;D<U;D++){let V=y[D],k=V.shadow;if(k===void 0){Xt("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=L,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===cr){if(V.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new qe(s.x,s.y,{format:Gi,type:un,minFilter:ke,magFilter:ke,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Yn(s.x,s.y,vn),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=ni,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De}else V.isPointLight?(k.map=new Ua(s.x),k.map.depthTexture=new Jr(s.x,Zn)):(k.map=new qe(s.x,s.y),k.map.depthTexture=new Yn(s.x,s.y,Zn)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=ni,this.type===ls?(k.map.depthTexture.compareFunction=L?Fh:Uh,k.map.depthTexture.minFilter=ke,k.map.depthTexture.magFilter=ke):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let H=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,b);let it=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let lt=0;lt<H;lt++){let Nt=k.getCamera(lt);if(V.isPointLight){let J=k.camera,ct=k.matrix,At=V.distance||J.far;At!==J.far&&(J.far=At,J.updateProjectionMatrix()),Da.setFromMatrixPosition(V.matrixWorld),J.position.copy(Da),qh.copy(J.position),qh.add(rv[lt]),J.up.copy(av[lt]),J.lookAt(qh),J.updateMatrixWorld(),ct.makeTranslation(-Da.x,-Da.y,-Da.z),Vd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Vd,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(lt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),G.viewport(a)}n=k.getFrustum(lt),v(g,b,Nt,V,it,this.type)}k.isPointLightShadow!==!0&&this.type===cr&&M(k,b),k.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(C,E,N)};function M(y,g){let b=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new qe(s.x,s.y,{format:Gi,type:un}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,x,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,b,u,x,null)}function S(y,g,b,C){let E=null,N=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)E=N;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let G=E.uuid,R=g.uuid,D=c[G];D===void 0&&(D={},c[G]=D);let U=D[R];U===void 0&&(U=E.clone(),D[R]=U,g.addEventListener("dispose",T)),E=U}if(E.visible=g.visible,E.wireframe=g.wireframe,C===cr?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let G=i.properties.get(E);G.light=b}return E}function v(y,g,b,C,E,N){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===cr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let D=t.update(y),U=y.material;if(Array.isArray(U)){let V=D.groups;for(let k=0,Y=V.length;k<Y;k++){let L=V[k],H=U[L.materialIndex];if(H&&H.visible){let it=S(y,H,C,N);y.onBeforeShadow(i,y,g,b,D,it,L),i.renderBufferDirect(b,null,D,it,y,L),y.onAfterShadow(i,y,g,b,D,it,L)}}}else if(U.visible){let V=S(y,U,C,N);y.onBeforeShadow(i,y,g,b,D,V,null),i.renderBufferDirect(b,null,D,V,y,null),y.onAfterShadow(i,y,g,b,D,V,null)}}let R=y.children;for(let D=0,U=R.length;D<U;D++)v(R[D],g,b,C,E,N)}function T(y){y.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],E=y.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function lv(i,t){function e(){let F=!1,$=new ge,rt=null,ht=new ge(0,0,0,0);return{setMask:function(Mt){rt!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),rt=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,bt,qt,at,ee){ee===!0&&(Mt*=at,bt*=at,qt*=at),$.set(Mt,bt,qt,at),ht.equals($)===!1&&(i.clearColor(Mt,bt,qt,at),ht.copy($))},reset:function(){F=!1,rt=null,ht.set(-1,0,0,0)}}}function n(){let F=!1,$=!1,rt=null,ht=null,Mt=null;return{setReversed:function(bt){if($!==bt){let qt=t.get("EXT_clip_control");bt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),$=bt;let at=Mt;Mt=null,this.setClear(at)}},getReversed:function(){return $},setTest:function(bt){bt?ft(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(bt){rt!==bt&&!F&&(i.depthMask(bt),rt=bt)},setFunc:function(bt){if($&&(bt=hd[bt]),ht!==bt){switch(bt){case Oo:i.depthFunc(i.NEVER);break;case Bo:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Go:i.depthFunc(i.GEQUAL);break;case Vo:i.depthFunc(i.GREATER);break;case Ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=bt}},setLocked:function(bt){F=bt},setClear:function(bt){Mt!==bt&&(Mt=bt,$&&(bt=1-bt),i.clearDepth(bt))},reset:function(){F=!1,rt=null,ht=null,Mt=null,$=!1}}}function s(){let F=!1,$=null,rt=null,ht=null,Mt=null,bt=null,qt=null,at=null,ee=null;return{setTest:function(Ft){F||(Ft?ft(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(Ft){$!==Ft&&!F&&(i.stencilMask(Ft),$=Ft)},setFunc:function(Ft,St,ie){(rt!==Ft||ht!==St||Mt!==ie)&&(i.stencilFunc(Ft,St,ie),rt=Ft,ht=St,Mt=ie)},setOp:function(Ft,St,ie){(bt!==Ft||qt!==St||at!==ie)&&(i.stencilOp(Ft,St,ie),bt=Ft,qt=St,at=ie)},setLocked:function(Ft){F=Ft},setClear:function(Ft){ee!==Ft&&(i.clearStencil(Ft),ee=Ft)},reset:function(){F=!1,$=null,rt=null,ht=null,Mt=null,bt=null,qt=null,at=null,ee=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,_=null,M=null,S=null,v=null,T=null,y=null,g=null,b=new Et(0,0,0),C=0,E=!1,N=null,G=null,R=null,D=null,U=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(L)[1]),k=Y>=1):L.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),k=Y>=2);let H=null,it={},lt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),J=new ge().fromArray(lt),ct=new ge().fromArray(Nt);function At(F,$,rt,ht){let Mt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(F,bt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<rt;qt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D($+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return bt}let kt={};kt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Ys),yt(!1),jt(mh),ft(i.CULL_FACE),ut(cs);function ft(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ct(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ve(F,$){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[F]===$?!1:(i.bindFramebuffer(F,$),d[F]=$,!0)}function Ot(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function Qt(F,$){let rt=p,ht=!1;if(F){rt=u.get($),rt===void 0&&(rt=[],u.set($,rt));let Mt=F.textures;if(rt.length!==Mt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,qt=Mt.length;bt<qt;bt++)rt[bt]=i.COLOR_ATTACHMENT0+bt;rt.length=Mt.length,ht=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ht=!0);ht&&i.drawBuffers(rt)}function ce(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let et={[us]:i.FUNC_ADD,[Nf]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};et[Ff]=i.MIN,et[Of]=i.MAX;let dt={[Bf]:i.ZERO,[fs]:i.ONE,[zf]:i.SRC_COLOR,[Ta]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[Gf]:i.DST_ALPHA,[kf]:i.ONE_MINUS_SRC_COLOR,[zi]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[qf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Zf]:i.CONSTANT_ALPHA,[Jf]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(F,$,rt,ht,Mt,bt,qt,at,ee,Ft){if(F===cs){m===!0&&(Ct(i.BLEND),m=!1);return}if(m===!1&&(ft(i.BLEND),m=!0),F!==hs){if(F!==_||Ft!==E){if((M!==us||T!==us)&&(i.blendEquation(i.FUNC_ADD),M=us,T=us),Ft)switch(F){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gh:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",F);break}else switch(F){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",F);break}S=null,v=null,y=null,g=null,b.set(0,0,0),C=0,_=F,E=Ft}return}Mt=Mt||$,bt=bt||rt,qt=qt||ht,($!==M||Mt!==T)&&(i.blendEquationSeparate(et[$],et[Mt]),M=$,T=Mt),(rt!==S||ht!==v||bt!==y||qt!==g)&&(i.blendFuncSeparate(dt[rt],dt[ht],dt[bt],dt[qt]),S=rt,v=ht,y=bt,g=qt),(at.equals(b)===!1||ee!==C)&&(i.blendColor(at.r,at.g,at.b,ee),b.copy(at),C=ee),_=F,E=!1}function Rt(F,$){F.side===Oe?Ct(i.CULL_FACE):ft(i.CULL_FACE);let rt=F.side===Ke;$&&(rt=!rt),yt(rt),F.blending===hr&&F.transparent===!1?ut(cs):ut(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ht=F.stencilWrite;o.setTest(ht),ht&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),re(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(F){N!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),N=F)}function jt(F){F!==Pf?(ft(i.CULL_FACE),F!==G&&(F===mh?i.cullFace(i.BACK):F===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),G=F}function zt(F){F!==R&&(k&&i.lineWidth(F),R=F)}function re(F,$,rt){F?(ft(i.POLYGON_OFFSET_FILL),(D!==$||U!==rt)&&(D=$,U=rt,a.getReversed()&&($=-$,rt=-rt),i.polygonOffset($,rt))):Ct(i.POLYGON_OFFSET_FILL)}function he(F){F?ft(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function pe(F){F===void 0&&(F=i.TEXTURE0+V-1),H!==F&&(i.activeTexture(F),H=F)}function z(F,$,rt){rt===void 0&&(H===null?rt=i.TEXTURE0+V-1:rt=H);let ht=it[rt];ht===void 0&&(ht={type:void 0,texture:void 0},it[rt]=ht),(ht.type!==F||ht.texture!==$)&&(H!==rt&&(i.activeTexture(rt),H=rt),i.bindTexture(F,$||kt[F]),ht.type=F,ht.texture=$)}function Ve(){let F=it[H];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function pt(){try{i.texSubImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function I(){try{i.texStorage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function st(){try{i.texImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function tt(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function mt(F,$){f[F]!==$&&(i.pixelStorei(F,$),f[F]=$)}function _t(F){J.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),J.copy(F))}function Q(F){ct.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ct.copy(F))}function j(F,$){let rt=c.get($);rt===void 0&&(rt=new WeakMap,c.set($,rt));let ht=rt.get(F);ht===void 0&&(ht=i.getUniformBlockIndex($,F.name),i.uniformBlockBinding($,ht,ht),rt.set(F,ht))}function gt(F,$,rt){let Mt=c.get($).get(F);l[Mt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},H=null,it={},d={},l={},u=new WeakMap,p=[],x=null,m=!1,_=null,M=null,S=null,v=null,T=null,y=null,g=null,b=new Et(0,0,0),C=0,E=!1,N=null,G=null,R=null,D=null,U=null,J.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Ct,bindFramebuffer:ve,getBoundFramebuffer:Ot,drawBuffers:Qt,useProgram:ce,setBlending:ut,setMaterial:Rt,setFlipSided:yt,setCullFace:jt,setLineWidth:zt,setPolygonOffset:re,setScissorTest:he,activeTexture:pe,bindTexture:z,unbindTexture:Ve,compressedTexImage2D:ae,compressedTexImage3D:Te,texImage2D:W,texImage3D:st,pixelStorei:mt,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:gt,texStorage2D:I,texStorage3D:w,texSubImage2D:pt,texSubImage3D:Ue,compressedTexSubImage2D:Vt,compressedTexSubImage3D:$t,scissor:_t,viewport:Q,reset:It}}function cv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,w){return m?new OffscreenCanvas(I,w):kr("canvas")}function M(I,w,W){let st=1,tt=$t(I);if((tt.width>W||tt.height>W)&&(st=W/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let mt=Math.floor(st*tt.width),_t=Math.floor(st*tt.height);d===void 0&&(d=_(mt,_t));let Q=w?_(mt,_t):d;return Q.width=mt,Q.height=_t,Q.getContext("2d").drawImage(I,0,0,mt,_t),Xt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+mt+"x"+_t+")."),Q}else return"data"in I&&Xt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function S(I){return I.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,w,W,st,tt,mt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;st&&(_t=t.get("EXT_texture_norm16"),_t||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&_t&&(Q=_t.R16_EXT),W===i.SHORT&&_t&&(Q=_t.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),w===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&_t&&(Q=_t.RG16_EXT),W===i.SHORT&&_t&&(Q=_t.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&_t&&(Q=_t.RGB16_EXT),W===i.SHORT&&_t&&(Q=_t.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let j=mt?zr:fe.getTransfer(tt);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=j===xe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&_t&&(Q=_t.RGBA16_EXT),W===i.SHORT&&_t&&(Q=_t.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(I,w){let W;return I?w===null||w===Zn||w===ms?W=i.DEPTH24_STENCIL8:w===vn?W=i.DEPTH32F_STENCIL8:w===ur&&(W=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zn||w===ms?W=i.DEPTH_COMPONENT24:w===vn?W=i.DEPTH_COMPONENT32F:w===ur&&(W=i.DEPTH_COMPONENT16),W}function b(I,w){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==De&&I.minFilter!==ke?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function C(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),x.register(I,w,w)}function E(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function N(I){R(I.target)}function G(I){D(I.target)}function R(I){I.removeEventListener("dispose",N),E(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function D(I){I.removeEventListener("dispose",G),E(I),Y(I)}function U(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):R(w))}p.clear(),f.clear()}function V(I){let w=n.get(I);if(w.__webglInit===void 0)return;let W=I.source,st=u.get(W);if(st){let tt=st[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&k(I),Object.keys(st).length===0&&u.delete(W)}n.remove(I)}function k(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let W=I.source,st=u.get(W);delete st[w.__cacheKey],a.memory.textures--}function Y(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&R(W),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let mt=0;mt<w.__webglFramebuffer[tt].length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[tt][mt]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=I.textures;for(let tt=0,mt=st.length;tt<mt;tt++){let _t=n.get(st[tt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(st[tt])}n.remove(I)}let L=0;function H(){L=0}function it(){return L}function lt(I){L=I}function Nt(){let I=L;return I>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function J(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ct(I,w){let W=n.get(I);if(I.isVideoTexture&&Ue(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let st=I.image;if(st===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(W,I,w);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function At(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ut(W,I,w);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function kt(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ut(W,I,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function ft(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Rt(W,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Ct={[xi]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},ve={[De]:i.NEAREST,[_l]:i.NEAREST_MIPMAP_NEAREST,[Rh]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[Qf]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},Ot={[nd]:i.NEVER,[Oh]:i.ALWAYS,[id]:i.LESS,[Uh]:i.LEQUAL,[sd]:i.EQUAL,[Fh]:i.GEQUAL,[rd]:i.GREATER,[ad]:i.NOTEQUAL};function Qt(I,w){let W=w.magFilter,st=w.minFilter;if(w.type===vn&&w.format!==ni&&w.format!==ai&&t.has("OES_texture_float_linear")===!1&&((W!==De||st!==De&&st!==_l)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=De,st=st!==De&&st!==ke&&w.mipmaps.length>0?_l:De),i.texParameteri(I,i.TEXTURE_WRAP_S,Ct[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ct[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ct[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ve[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ve[st]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===De||w.minFilter!==Rh&&w.minFilter!==ps||w.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ce(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",N),C(w));let st=w.source,tt=u.get(st);tt===void 0&&(tt={},u.set(st,tt));let mt=J(w);if(mt!==I.__cacheKey){tt[mt]===void 0&&(tt[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),tt[mt].usedTimes++;let _t=tt[I.__cacheKey];_t!==void 0&&(tt[I.__cacheKey].usedTimes--,_t.usedTimes===0&&k(w)),I.__cacheKey=mt,I.__webglTexture=tt[mt].texture}return W}function et(I,w,W){return Math.floor(Math.floor(I/W)/w)}function dt(I,w,W,st){let mt=I.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,st,w.data);else{mt.sort((It,F)=>It.start-F.start);let _t=0;for(let It=1;It<mt.length;It++){let F=mt[_t],$=mt[It],rt=F.start+F.count,ht=et($.start,w.width,4),Mt=et(F.start,w.width,4);$.start<=rt+1&&ht===Mt&&et($.start+$.count-1,w.width,4)===ht?F.count=Math.max(F.count,$.start+$.count-F.start):(++_t,mt[_t]=$)}mt.length=_t+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let It=0,F=mt.length;It<F;It++){let $=mt[It],rt=Math.floor($.start/4),ht=Math.ceil($.count/4),Mt=rt%w.width,bt=Math.floor(rt/w.width),qt=ht,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,bt,qt,at,W,st,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function ut(I,w,W){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);let tt=ce(I,w),mt=w.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+W);let _t=n.get(mt);if(mt.version!==_t.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let at=fe.getPrimaries(fe.workingColorSpace),ee=w.colorSpace===bi?null:fe.getPrimaries(w.colorSpace),Ft=w.colorSpace===bi||at===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=M(w.image,!1,s.maxTextureSize);j=Vt(w,j);let gt=r.convert(w.format,w.colorSpace),It=r.convert(w.type),F=y(w.internalFormat,gt,It,w.normalized,w.colorSpace,w.isVideoTexture);Qt(st,w);let $,rt=w.mipmaps,ht=w.isVideoTexture!==!0,Mt=_t.__version===void 0||tt===!0,bt=mt.dataReady,qt=b(w,j);if(w.isDepthTexture)F=g(w.format===ai,w.type),Mt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,F,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,F,j.width,j.height,0,gt,It,null));else if(w.isDataTexture)if(rt.length>0){ht&&Mt&&e.texStorage2D(i.TEXTURE_2D,qt,F,rt[0].width,rt[0].height);for(let at=0,ee=rt.length;at<ee;at++)$=rt[at],ht?bt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,gt,It,$.data):e.texImage2D(i.TEXTURE_2D,at,F,$.width,$.height,0,gt,It,$.data);w.generateMipmaps=!1}else ht?(Mt&&e.texStorage2D(i.TEXTURE_2D,qt,F,j.width,j.height),bt&&dt(w,j,gt,It)):e.texImage2D(i.TEXTURE_2D,0,F,j.width,j.height,0,gt,It,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ht&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,F,rt[0].width,rt[0].height,j.depth);for(let at=0,ee=rt.length;at<ee;at++)if($=rt[at],w.format!==In)if(gt!==null)if(ht){if(bt)if(w.layerUpdates.size>0){let Ft=Wh($.width,$.height,w.format,w.type);for(let St of w.layerUpdates){let ie=$.data.subarray(St*Ft/$.data.BYTES_PER_ELEMENT,(St+1)*Ft/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,St,$.width,$.height,1,gt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,j.depth,gt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,F,$.width,$.height,j.depth,0,$.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,j.depth,gt,It,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,F,$.width,$.height,j.depth,0,gt,It,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ht&&Mt&&e.texStorage2D(i.TEXTURE_2D,qt,F,rt[0].width,rt[0].height);for(let at=0,ee=rt.length;at<ee;at++)$=rt[at],w.format!==In?gt!==null?ht?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,gt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,at,F,$.width,$.height,0,$.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?bt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,gt,It,$.data):e.texImage2D(i.TEXTURE_2D,at,F,$.width,$.height,0,gt,It,$.data)}else if(w.isDataArrayTexture)if(ht){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,F,j.width,j.height,j.depth),bt)if(w.layerUpdates.size>0){let at=Wh(j.width,j.height,w.format,w.type);for(let ee of w.layerUpdates){let Ft=j.data.subarray(ee*at/j.data.BYTES_PER_ELEMENT,(ee+1)*at/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,j.width,j.height,1,gt,It,Ft)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,gt,It,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,j.width,j.height,j.depth,0,gt,It,j.data);else if(w.isData3DTexture)ht?(Mt&&e.texStorage3D(i.TEXTURE_3D,qt,F,j.width,j.height,j.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,gt,It,j.data)):e.texImage3D(i.TEXTURE_3D,0,F,j.width,j.height,j.depth,0,gt,It,j.data);else if(w.isFramebufferTexture){if(Mt)if(ht)e.texStorage2D(i.TEXTURE_2D,qt,F,j.width,j.height);else{let at=j.width,ee=j.height;for(let Ft=0;Ft<qt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,F,at,ee,0,gt,It,null),at>>=1,ee>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==at){at.appendChild(j),f.add(w),at.onpaint=ie=>{let He=ie.changedElements;for(let On of f)He.includes(On.image)&&(On.needsUpdate=!0)},at.requestPaint();return}let ee;try{ee=at.getElementImageDefaultSize(j)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;at.requestPaint();return}let Ft=Math.ceil(ee.width),St=Math.ceil(ee.height);if(Ft===0||St===0)return;(Mt||I.__width!==Ft||I.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,St,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ft,I.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ft,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&Mt){let at=$t(rt[0]);e.texStorage2D(i.TEXTURE_2D,qt,F,at.width,at.height)}for(let at=0,ee=rt.length;at<ee;at++)$=rt[at],ht?bt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,gt,It,$):e.texImage2D(i.TEXTURE_2D,at,F,gt,It,$);w.generateMipmaps=!1}else if(ht){if(Mt){let at=$t(j);e.texStorage2D(i.TEXTURE_2D,qt,F,at.width,at.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,It,j)}else e.texImage2D(i.TEXTURE_2D,0,F,gt,It,j);S(w)&&w.mipmapsAutoUpdate===!0&&v(st),_t.__version=mt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Rt(I,w,W){if(w.image.length!==6)return;let st=ce(I,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let mt=n.get(tt);if(tt.version!==mt.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let _t=fe.getPrimaries(fe.workingColorSpace),Q=w.colorSpace===bi?null:fe.getPrimaries(w.colorSpace),j=w.colorSpace===bi||_t===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,It=w.image[0]&&w.image[0].isDataTexture,F=[];for(let St=0;St<6;St++)!gt&&!It?F[St]=M(w.image[St],!0,s.maxCubemapSize):F[St]=It?w.image[St].image:w.image[St],F[St]=Vt(w,F[St]);let $=F[0],rt=r.convert(w.format,w.colorSpace),ht=r.convert(w.type),Mt=y(w.internalFormat,rt,ht,w.normalized,w.colorSpace),bt=w.isVideoTexture!==!0,qt=mt.__version===void 0||st===!0,at=tt.dataReady,ee=b(w,$);Qt(i.TEXTURE_CUBE_MAP,w);let Ft;if(w.isDepthTexture){if(Mt=g(w.format===ai,w.type),qt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,$.width,$.height,0,rt,ht,null)}else if(gt){bt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Mt,$.width,$.height);for(let St=0;St<6;St++){Ft=F[St].mipmaps;for(let ie=0;ie<Ft.length;ie++){let He=Ft[ie];w.format!==In?rt!==null?bt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,He.width,He.height,rt,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,Mt,He.width,He.height,0,He.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,He.width,He.height,rt,ht,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,Mt,He.width,He.height,0,rt,ht,He.data)}}}else{if(Ft=w.mipmaps,bt&&qt){Ft.length>0&&ee++;let St=$t(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Mt,St.width,St.height)}for(let St=0;St<6;St++)if(It){bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,F[St].width,F[St].height,rt,ht,F[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,F[St].width,F[St].height,0,rt,ht,F[St].data);for(let ie=0;ie<Ft.length;ie++){let On=Ft[ie].image[St].image;bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,On.width,On.height,rt,ht,On.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,Mt,On.width,On.height,0,rt,ht,On.data)}}else{bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,rt,ht,F[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,rt,ht,F[St]);for(let ie=0;ie<Ft.length;ie++){let He=Ft[ie];bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,rt,ht,He.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,Mt,rt,ht,He.image[St])}}}S(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),mt.__version=tt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function yt(I,w,W,st,tt,mt){let _t=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),j=y(W.internalFormat,_t,Q,W.normalized,W.colorSpace),gt=n.get(w),It=n.get(W);if(It.__renderTarget=w,!gt.__hasExternalTextures){let F=Math.max(1,w.width>>mt),$=Math.max(1,w.height>>mt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,mt,j,F,$,w.depth,0,_t,Q,null):e.texImage2D(tt,mt,j,F,$,0,_t,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),pt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,It.__webglTexture,0,Te(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,It.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(I,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let st=w.depthTexture,tt=st&&st.isDepthTexture?st.type:null,mt=g(w.stencilBuffer,tt),_t=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(w),mt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(w),mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,I)}else{let st=w.textures;for(let tt=0;tt<st.length;tt++){let mt=st[tt],_t=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),j=y(mt.internalFormat,_t,Q,mt.normalized,mt.colorSpace);pt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(w),j,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(I,w,W){let st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(w.depthTexture);tt.__renderTarget=w;let mt=st?w.depthTexture.image[0]:w.depthTexture.image;(!tt.__webglTexture||mt.width!==w.width||mt.height!==w.height)&&(mt.width=w.width,mt.height=w.height,w.depthTexture.needsUpdate=!0),st?ft(w.depthTexture,0):ct(w.depthTexture,0);let _t=tt.__webglTexture,Q=Te(w),j=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,gt=w.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ni)pt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,j,_t,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,gt,j,_t,0);else if(w.depthTexture.format===ai)pt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,j,_t,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,gt,j,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(I){let w=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=st}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)zt(w.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?zt(w.__webglFramebuffer[0],I,0):zt(w.__webglFramebuffer,I,0);else if(W){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),jt(w.__webglDepthbuffer[st],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),jt(w.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(I,w,W){let st=n.get(I);w!==void 0&&yt(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&re(I)}function pe(I){let w=I.texture,W=n.get(I),st=n.get(w);I.addEventListener("dispose",G),C(I);let tt=I.textures,mt=I.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,a.memory.textures++),mt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let j=0;j<w.mipmaps.length;j++)W.__webglFramebuffer[Q][j]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_t)for(let Q=0,j=tt.length;Q<j;Q++){let gt=n.get(tt[Q]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&pt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<tt.length;Q++){let j=tt[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let gt=r.convert(j.format,j.colorSpace),It=r.convert(j.type),F=y(j.internalFormat,gt,It,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),$=Te(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,F,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)yt(W.__webglFramebuffer[Q][j],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else yt(W.__webglFramebuffer[Q],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let Q=0,j=tt.length;Q<j;Q++){let gt=tt[Q],It=n.get(gt),F=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,It.__webglTexture),Qt(F,gt),yt(W.__webglFramebuffer,I,gt,i.COLOR_ATTACHMENT0+Q,F,0),S(gt)&&v(F)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),Qt(Q,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)yt(W.__webglFramebuffer[j],I,w,i.COLOR_ATTACHMENT0,Q,j);else yt(W.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,Q,0);S(w)?v(Q):w.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&re(I)}function z(I){let w=I.textures;for(let W=0,st=w.length;W<st;W++){let tt=w[W];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let mt=T(I),_t=n.get(tt).__webglTexture;e.bindTexture(mt,_t),v(mt),e.unbindTexture()}}}let Ve=[];function ae(I){if(I.samples>0){if(pt(I)===!1){let w=I.textures,W=I.width,st=I.height,tt=i.COLOR_BUFFER_BIT,mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(I),Q=w.length>1;if(Q)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let It=n.get(w[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,W,st,0,0,W,st,tt,i.NEAREST),l===!0&&(Ve.length=0,Ve.push(i.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ve.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let It=n.get(w[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Te(I){return Math.min(s.maxSamples,I.samples)}function pt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ue(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Vt(I,w){let W=I.colorSpace,st=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Br&&W!==bi&&(fe.getTransfer(W)===xe?(st!==In||tt!==Mn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",W)),w}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=H,this.getTextureUnits=it,this.setTextureUnits=lt,this.setTexture2D=ct,this.setTexture2DArray=At,this.setTexture3D=kt,this.setTextureCube=ft,this.rebindTextures=he,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=pt,this.dispose=U}function hv(i,t){function e(n,s=bi){let r,a=fe.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===Ih)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===xl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Nh)return i.RGB;if(n===In)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===gs)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Aa||n===Ea||n===Ra||n===Ca)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===wl||n===Al||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Ia||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return r.COMPRESSED_R11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===Ql||n===Pa||n===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:uv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new tu,_={},M=e.getContextAttributes(),S=null,v=null,T=[],y=[],g=new nt,b=null,C=null,E=new hn;E.viewport=new ge;let N=new hn;N.viewport=new ge;let G=[E,N],R=new gl,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=T[J];return ct===void 0&&(ct=new Qs,T[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=T[J];return ct===void 0&&(ct=new Qs,T[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=T[J];return ct===void 0&&(ct=new Qs,T[J]=ct),ct.getHandSpace()};function V(J){let ct=y.indexOf(J.inputSource);if(ct===-1)return;let At=T[ct];At!==void 0&&(At.update(J.inputSource,J.frame,c||a),At.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<T.length;J++){let ct=y[J];ct!==null&&(y[J]=null,T[J].disconnect(ct))}D=null,U=null,m.reset();for(let J in _)delete _[J];if(t.setRenderTarget(S),u=null,d=null,f=null,s=null,v=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,kt=null,ft=null;M.depth&&(ft=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=M.stencil?ai:ni,kt=M.stencil?ms:Zn);let Ct={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new qe(d.textureWidth,d.textureHeight,{format:In,type:Mn,depthTexture:new Yn(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new qe(u.framebufferWidth,u.framebufferHeight,{format:In,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let ct=0;ct<J.removed.length;ct++){let At=J.removed[ct],kt=y.indexOf(At);kt>=0&&(y[kt]=null,T[kt].disconnect(At))}for(let ct=0;ct<J.added.length;ct++){let At=J.added[ct],kt=y.indexOf(At);if(kt===-1){for(let Ct=0;Ct<T.length;Ct++)if(Ct>=y.length){y.push(At),kt=Ct;break}else if(y[Ct]===null){y[Ct]=At,kt=Ct;break}if(kt===-1)break}let ft=T[kt];ft&&ft.connect(At)}}function L(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ct=J.near,At=J.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(At=m.depthFar)),R.near=N.near=E.near=ct,R.far=N.far=E.far=At,(D!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,U=R.far),R.layers.mask=J.layers.mask|6,E.layers.mask=R.layers.mask&-5,N.layers.mask=R.layers.mask&-3;let kt=J.parent,ft=R.cameras;L(R,kt);for(let Ct=0;Ct<ft.length;Ct++)L(ft[Ct],kt);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),H(J,R,kt)};function H(J,ct,At){At===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(J){return _[J]};let it=null;function lt(J,ct){if(h=ct.getViewerPose(c||a),p=ct,h!==null){let At=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let kt=!1;At.length!==R.cameras.length&&(R.cameras.length=0,kt=!0);for(let Ot=0;Ot<At.length;Ot++){let Qt=At[Ot],ce=null;if(u!==null)ce=u.getViewport(Qt);else{let dt=f.getViewSubImage(d,Qt);ce=dt.viewport,Ot===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let et=G[Ot];et===void 0&&(et=new hn,et.layers.enable(Ot),et.viewport=new ge,G[Ot]=et),et.matrix.fromArray(Qt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Qt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ce.x,ce.y,ce.width,ce.height),Ot===0&&(R.matrix.copy(et.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),kt===!0&&R.cameras.push(et)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Ot=f.getDepthInformation(At[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<At.length;Ot++){let Qt=At[Ot].camera;if(Qt){let ce=_[Qt];ce||(ce=new $r,_[Qt]=ce);let et=f.getCameraImage(Qt);ce.sourceTexture=et}}}}for(let At=0;At<T.length;At++){let kt=y[At],ft=T[At];kt!==null&&ft!==void 0&&ft.update(kt,ct,c||a)}it&&it(J,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let Nt=new Hd;Nt.setAnimationLoop(lt),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},dv=new le,jd=new Jt;jd.set(-1,0,0,0,1,0,0,0,1);function pv(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Gh(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,M,S,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),f(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),d(m,_),_.isMeshPhysicalMaterial&&u(m,_,v)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),x(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,M,S):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Ke&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Ke&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let M=t.get(_),S=M.envMap,v=M.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jd),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,M,S){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*M,m.scale.value=S*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function f(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function d(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function u(m,_,M){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Ke&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){let M=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mv(i,t,e,n){let s={},r={};function a(M,S){let v=S.program;n.uniformBlockBinding(M,v,s[M.id])}function o(M,S){let v=s[M.id];v===void 0&&(p(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(M,T);let y=t.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let S=i.createBuffer(),v=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],v=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,g=v.length;y<g;y++){let b=v[y];if(Array.isArray(b))for(let C=0,E=b.length;C<E;C++)h(b[C],y,C,T);else h(b,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,S,v,T){if(d(M,S,v,T)===!0){let y=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let C=0;C<g.length;C++){let E=g[C],N=x(E,!0);f(E,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function f(M,S,v){typeof M=="number"||typeof M=="boolean"?S[v]=M:M.isMatrix3?(S[v]=M.elements[0],S[v+1]=M.elements[1],S[v+2]=M.elements[2],S[v+3]=0,S[v+4]=M.elements[3],S[v+5]=M.elements[4],S[v+6]=M.elements[5],S[v+7]=0,S[v+8]=M.elements[6],S[v+9]=M.elements[7],S[v+10]=M.elements[8],S[v+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-v),v):M.toArray(S,v)}function d(M,S,v,T){let y=M.value,g=S+"_"+v;if(Array.isArray(y)){T[g]===void 0&&(T[g]=[]);let b=T[g],C=!1;for(let E=0;E<y.length;E++)u(y[E],b,E)===!0&&(C=!0);return C}return u(y,T,g)}function u(M,S,v){if(S[v]===void 0)return typeof M=="number"||typeof M=="boolean"?S[v]=M:ArrayBuffer.isView(M)?S[v]=M.slice():S[v]=M.clone(),!0;{let T=S[v];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return S[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function p(M){let S=M.uniforms,v=0,T=16;for(let g=0,b=S.length;g<b;g++){let C=Array.isArray(S[g])?S[g]:[S[g]];for(let E=0,N=C.length;E<N;E++){let G=C[E],R=Array.isArray(G.value)?G.value:[G.value],D=Array.isArray(S[g])||Array.isArray(G.value),U=v;for(let k=0,Y=R.length;k<Y;k++){let L=R[k],H=x(L,D),it=v%T,lt=it%H.boundary,Nt=it+lt;v+=lt,Nt!==0&&T-Nt<H.storage&&(v+=T-Nt),k===0&&(U=v),v+=H.storage}let V=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new V((v-U)/Float32Array.BYTES_PER_ELEMENT),G.__offset=U}}let y=v%T;return y>0&&(v+=T-y),M.__size=v,M.__cache={},this}function x(M,S){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(M){let S=M.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:_}}var gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function _v(){return oi===null&&(oi=new Xn(gv,16,16,Gi,un),oi.name="DFG_LUT",oi.minFilter=ke,oi.magFilter=ke,oi.wrapS=ti,oi.wrapT=ti,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var oc=class{constructor(t={}){let{canvas:e=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Mn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=u,m=new Set([Sl,bl,Ml]),_=new Set([Mn,Zn,ur,ms,vl,yl]),M=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,g=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,G=null,R=null,D=null,U=null;this._outputColorSpace=sn;let V=0,k=0,Y=null,L=-1,H=null,it=new ge,lt=new ge,Nt=null,J=new Et(0),ct=0,At=e.width,kt=e.height,ft=1,Ct=null,ve=null,Ot=new ge(0,0,At,kt),Qt=new ge(0,0,At,kt),ce=!1,et=new Ni,dt=new Jo,ut=!1,Rt=!1,yt=new le,jt=new O,zt=new ge,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function pe(){return Y===null?ft:1}let z=n;function Ve(A,B){return e.getContext(A,B)}let ae,Te,pt,Ue,Vt,$t,I,w,W,st,tt,mt,_t,Q,j,gt,It,F,$,rt,ht,Mt,bt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",St,!1),z===null){let B="webgl2";if(z=Ve(B,A),z===null)throw Ve(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ht("WebGLRenderer: "+A.message),A}function qt(){ae=new R_(z),ae.init(),ht=new hv(z,ae),Te=new __(z,ae,t,ht),pt=new lv(z,ae),Te.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),R=z.createFramebuffer(),D=z.createFramebuffer(),U=z.createFramebuffer(),Ue=new P_(z),Vt=new Zx,$t=new cv(z,ae,pt,Vt,Te,ht,Ue),I=new E_(E),w=new I0(z),Mt=new m_(z,w),W=new C_(z,w,Ue,Mt),st=new D_(z,W,w,Mt,Ue),F=new L_(z,Te,$t),j=new x_(Vt),tt=new Yx(E,I,ae,Te,Mt,j),mt=new pv(E,Vt),_t=new $x,Q=new nv(ae),It=new p_(E,I,pt,st,p,l),gt=new ov(E,st,Te),bt=new mv(z,Ue,Te,pt),$=new g_(z,ae,Ue),rt=new I_(z,ae,Ue),Ue.programs=tt.programs,E.capabilities=Te,E.extensions=ae,E.properties=Vt,E.renderLists=_t,E.shadowMap=gt,E.state=pt,E.info=Ue}x!==Mn&&(C=new U_(x,e.width,e.height,o,s,r));let at=new eu(E,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(A){A===void 0||A===ft||(ft=A,this.setSize(At,kt,!1))},this.getSize=function(A){return A.set(At,kt)},this.setSize=function(A,B,Z=!0){if(at.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=A,kt=B,e.width=Math.floor(A*ft),e.height=Math.floor(B*ft),Z===!0&&(e.style.width=A+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(At*ft,kt*ft).floor()},this.setDrawingBufferSize=function(A,B,Z){At=A,kt=B,ft=Z,e.width=Math.floor(A*Z),e.height=Math.floor(B*Z),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===Mn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(it)},this.getViewport=function(A){return A.copy(Ot)},this.setViewport=function(A,B,Z,X){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,B,Z,X),pt.viewport(it.copy(Ot).multiplyScalar(pe()).round())},this.getScissor=function(A){return A.copy(Qt)},this.setScissor=function(A,B,Z,X){A.isVector4?Qt.set(A.x,A.y,A.z,A.w):Qt.set(A,B,Z,X),pt.scissor(lt.copy(Qt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){pt.setScissorTest(ce=A)},this.setOpaqueSort=function(A){Ct=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Z=!0){let X=0;if(A){let q=!1;if(Y!==null){let xt=Y.texture.format;q=m.has(xt)}if(q){let xt=Y.texture.type,Lt=_.has(xt),vt=It.getClearColor(),wt=It.getClearAlpha(),Gt=vt.r,Zt=vt.g,ue=vt.b;Lt?(M[0]=Gt,M[1]=Zt,M[2]=ue,M[3]=wt,z.clearBufferuiv(z.COLOR,0,M)):(S[0]=Gt,S[1]=Zt,S[2]=ue,S[3]=wt,z.clearBufferiv(z.COLOR,0,S))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),G=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),It.dispose(),_t.dispose(),Q.dispose(),$t.dispose(),Vt.dispose(),I.dispose(),st.dispose(),W.dispose(),Mt.dispose(),bt.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Uu),at.removeEventListener("sessionend",Fu),Zi.stop()};function ee(A){A.preventDefault(),Gr("WebGLRenderer: Context Lost."),N=!0}function Ft(){Gr("WebGLRenderer: Context Restored."),N=!1;let A=Ue.autoReset,B=gt.enabled,Z=gt.autoUpdate,X=gt.needsUpdate,q=gt.type;qt(),Ue.autoReset=A,gt.enabled=B,gt.autoUpdate=Z,gt.needsUpdate=X,gt.type=q}function St(A){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){let B=A.target;B.removeEventListener("dispose",ie),He(B)}function He(A){On(A),Vt.remove(A)}function On(A){let B=Vt.get(A).programs;B!==void 0&&(B.forEach(function(Z){tt.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Z,X,q,xt){B===null&&(B=re);let Lt=q.isMesh&&q.matrixWorld.determinantAffine()<0,vt=lm(A,B,Z,X,q);pt.setMaterial(X,Lt);let wt=Z.index,Gt=1;if(X.wireframe===!0){if(wt=W.getWireframeAttribute(Z),wt===void 0)return;Gt=2}let Zt=Z.drawRange,ue=Z.attributes.position,Ut=Zt.start*Gt,oe=(Zt.start+Zt.count)*Gt;xt!==null&&(Ut=Math.max(Ut,xt.start*Gt),oe=Math.min(oe,(xt.start+xt.count)*Gt)),wt!==null?(Ut=Math.max(Ut,0),oe=Math.min(oe,wt.count)):ue!=null&&(Ut=Math.max(Ut,0),oe=Math.min(oe,ue.count));let Fe=oe-Ut;if(Fe<0||Fe===1/0)return;Mt.setup(q,X,vt,Z,wt);let Ee,we=$;if(wt!==null&&(Ee=w.get(wt),we=rt,we.setIndex(Ee)),q.isMesh)X.wireframe===!0?(pt.setLineWidth(X.wireframeLinewidth*pe()),we.setMode(z.LINES)):we.setMode(z.TRIANGLES);else if(q.isLine){let an=X.linewidth;an===void 0&&(an=1),pt.setLineWidth(an*pe()),q.isLineSegments?we.setMode(z.LINES):q.isLineLoop?we.setMode(z.LINE_LOOP):we.setMode(z.LINE_STRIP)}else q.isPoints?we.setMode(z.POINTS):q.isSprite&&we.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))we.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let an=q._multiDrawStarts,Dt=q._multiDrawCounts,mn=q._multiDrawCount,me=wt?w.get(wt).bytesPerElement:1,Ji=Vt.get(X).currentProgram.getUniforms();for(let on=0;on<mn;on++)Ji.setValue(z,"_gl_DrawID",on),we.render(an[on]/me,Dt[on])}else if(q.isInstancedMesh)we.renderInstances(Ut,Fe,q.count);else if(Z.isInstancedBufferGeometry){let an=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Dt=Math.min(Z.instanceCount,an);we.renderInstances(Ut,Fe,Dt)}else we.render(Ut,Fe)};function Nu(A,B,Z,X){G!==null&&A.isNodeMaterial&&G.setObject(X,A),ut===!0&&j.setState(A,Z,!1),A.transparent===!0&&A.side===Oe&&A.forceSinglePass===!1?(A.side=Ke,A.needsUpdate=!0,Tr(A,B,X),A.side=Bi,A.needsUpdate=!0,Tr(A,B,X),A.side=Oe):Tr(A,B,X)}this.compile=function(A,B,Z=null){Z===null&&(Z=A),G!==null&&G.renderStart(A,B,Z),y=Q.get(Z),y.init(B),b.push(y),Z.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),A!==Z&&A.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),G!==null&&G.updateLights(y.state.lightsArray),Rt=this.localClippingEnabled,ut=j.init(this.clippingPlanes,Rt),ut===!0&&j.setGlobalState(this.clippingPlanes,B),G!==null&&gt.render(y.state.shadowsArray,Z,B);let X=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Lt=0;Lt<xt.length;Lt++){let vt=xt[Lt];Nu(vt,Z,B,q),X.add(vt)}else Nu(xt,Z,B,q),X.add(xt)}),y=b.pop(),G!==null&&G.renderEnd(),X},this.compileAsync=function(A,B,Z=null){let X=this.compile(A,B,Z);return new Promise(q=>{function xt(){if(X.forEach(function(Lt){let wt=Vt.get(Lt).currentProgram;(wt===void 0||wt.isReady())&&X.delete(Lt)}),X.size===0){q(A);return}setTimeout(xt,10)}ae.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Ec=null;function am(A){Ec&&Ec(A)}function Uu(){Zi.stop()}function Fu(){Zi.start()}let Zi=new Hd;Zi.setAnimationLoop(am),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(A){Ec=A,at.setAnimationLoop(A),A===null?Zi.stop():Zi.start()},at.addEventListener("sessionstart",Uu),at.addEventListener("sessionend",Fu),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(A,B);let Z=at.enabled===!0&&at.isPresenting===!0,X=C!==null&&(Y===null||Z)&&C.begin(E,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,B,Y),y=Q.get(A,b.length),y.init(B),y.state.textureUnits=$t.getTextureUnits(),b.push(y),yt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?dt.setFromArrayCamera(B):et.setFromProjectionMatrix(yt,Ln,B.reversedDepth),Rt=this.localClippingEnabled,ut=j.init(this.clippingPlanes,Rt),T=_t.get(A,g.length),T.init(),g.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Lt=E.xr.getDepthSensingMesh();Lt!==null&&Rc(Lt,B,-1/0,E.sortObjects)}Rc(A,B,0,E.sortObjects),T.finish(),G!==null&&G.updateLights(y.state.lightsArray),E.sortObjects===!0&&T.sort(Ct,ve),he=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,he&&It.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ut===!0&&j.beginShadows();let q=y.state.shadowsArray;if(gt.render(q,A,B),ut===!0&&j.endShadows(),(X&&C.hasRenderPass())===!1){let Lt=T.opaque,vt=T.transmissive;if(y.setupLights(),B.isArrayCamera){let wt=B.cameras;if(vt.length>0)for(let Gt=0,Zt=wt.length;Gt<Zt;Gt++){let ue=wt[Gt];Bu(Lt,vt,A,ue)}he&&It.render(A);for(let Gt=0,Zt=wt.length;Gt<Zt;Gt++){let ue=wt[Gt];Ou(T,A,ue,ue.viewport)}}else vt.length>0&&Bu(Lt,vt,A,B),he&&It.render(A),Ou(T,A,B)}Y!==null&&k===0&&($t.updateMultisampleRenderTarget(Y),$t.updateRenderTargetMipmap(Y)),X&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,B),Mt.resetDefaultState(),L=-1,H=null,b.pop(),b.length>0?(y=b[b.length-1],$t.setTextureUnits(y.state.textureUnits),ut===!0&&j.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,G!==null&&G.renderEnd()};function Rc(A,B,Z,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Lt=B.isArrayCamera?dt:et;if(!A.frustumCulled||A.intersectsFrustum(Lt)){X&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(yt);let vt=st.update(A),wt=A.material;wt.visible&&T.push(A,vt,wt,Z,zt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Lt=B.isArrayCamera?dt:et;if(!A.frustumCulled||A.intersectsFrustum(Lt)){let vt=st.update(A),wt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),zt.copy(vt.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(yt)),Array.isArray(wt)){let Gt=vt.groups;for(let Zt=0,ue=Gt.length;Zt<ue;Zt++){let Ut=Gt[Zt],oe=wt[Ut.materialIndex];oe&&oe.visible&&T.push(A,vt,oe,Z,zt.z,Ut,B)}}else wt.visible&&T.push(A,vt,wt,Z,zt.z,null,B)}}}let xt=A.children;for(let Lt=0,vt=xt.length;Lt<vt;Lt++)Rc(xt[Lt],B,Z,X)}function Ou(A,B,Z,X){let{opaque:q,transmissive:xt,transparent:Lt}=A;y.setupLightsView(Z),ut===!0&&j.setGlobalState(E.clippingPlanes,Z),X&&pt.viewport(it.copy(X)),q.length>0&&ja(q,B,Z),xt.length>0&&ja(xt,B,Z),Lt.length>0&&ja(Lt,B,Z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Bu(A,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){let Ut=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new qe(1,1,{generateMipmaps:!0,type:Ut?un:Mn,minFilter:ps,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let xt=y.state.transmissionRenderTarget[X.id],Lt=X.viewport||it;xt.setSize(Lt.z*E.transmissionResolutionScale,Lt.w*E.transmissionResolutionScale);let vt=E.getRenderTarget(),wt=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(xt),E.getClearColor(J),ct=E.getClearAlpha(),ct<1&&E.setClearColor(16777215,.5),E.clear(),he&&It.render(Z);let Zt=E.toneMapping;E.toneMapping=ri;let ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),ut===!0&&j.setGlobalState(E.clippingPlanes,X),ja(A,Z,X),$t.updateMultisampleRenderTarget(xt),$t.updateRenderTargetMipmap(xt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let oe=0,Fe=B.length;oe<Fe;oe++){let Ee=B[oe],{object:we,geometry:an,material:Dt,group:mn}=Ee;if(Dt.side===Oe&&we.layers.test(X.layers)){let me=Dt.side;Dt.side=Ke,Dt.needsUpdate=!0,zu(we,Z,X,an,Dt,mn),Dt.side=me,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&($t.updateMultisampleRenderTarget(xt),$t.updateRenderTargetMipmap(xt))}E.setRenderTarget(vt,wt,Gt),E.setClearColor(J,ct),ue!==void 0&&(X.viewport=ue),E.toneMapping=Zt}function ja(A,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,xt=A.length;q<xt;q++){let Lt=A[q],{object:vt,geometry:wt,group:Gt}=Lt,Zt=Lt.material;Zt.allowOverride===!0&&X!==null&&(Zt=X),vt.layers.test(Z.layers)&&zu(vt,B,Z,wt,Zt,Gt)}}function zu(A,B,Z,X,q,xt){G!==null&&q.isNodeMaterial&&G.setObject(A,q),A.onBeforeRender(E,B,Z,X,q,xt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,B,Z,X,A,xt),q.transparent===!0&&q.side===Oe&&q.forceSinglePass===!1?(q.side=Ke,q.needsUpdate=!0,E.renderBufferDirect(Z,B,X,q,A,xt),q.side=Bi,q.needsUpdate=!0,E.renderBufferDirect(Z,B,X,q,A,xt),q.side=Oe):E.renderBufferDirect(Z,B,X,q,A,xt),A.onAfterRender(E,B,Z,X,q,xt)}function ku(A){let B=0;for(let Z of A)Z.texture!==null&&B++;return B}function Tr(A,B,Z){B.isScene!==!0&&(B=re);let X=Vt.get(A),q=y.state.lights,xt=y.state.shadowsArray,Lt=q.state.version,vt=tt.getParameters(A,q.state,xt,B,Z,y.state.lightProbeGridArray),wt=tt.getProgramCacheKey(vt),Gt=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Zt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=I.get(A.envMap||X.environment,Zt),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",ie),Gt=new Map,X.programs=Gt,X.programVariants=new Map);let ue=Gt.get(wt);if(ue!==void 0){if(X.currentProgram===ue&&X.lightsStateVersion===Lt)return Vu(A,vt),ue}else vt.uniforms=tt.getUniforms(A),G!==null&&A.isNodeMaterial&&G.build(A,Z,vt),A.onBeforeCompile(vt,E),ue=tt.acquireProgram(vt,wt),Gt.set(wt,ue),X.uniforms=vt.uniforms;let Ut=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=j.uniform),Vu(A,vt),X.needsLights=hm(A),X.lightsStateVersion=Lt,X.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.sunLights.value=q.state.sun,Ut.sunLightShadows.value=q.state.sunShadow,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.sunShadowMatrix.value=q.state.sunShadowMatrix,Ut.sunShadowCascade.value=q.state.sunShadowCascade,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=ku(y.state.lightProbeGridArray),X.currentProgram=ue,X.uniformsList=null,ue}function om(A,B,Z,X,q){let xt=Vt.get(A),Lt=xt.currentProgram.id+","+X+","+q,vt=xt.programVariants.get(Lt);return vt===void 0?(vt=Tr(A,B,Z),xt.programVariants.set(Lt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=X,xt.toneMapping=q),vt}function Gu(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=fr.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Vu(A,B){let Z=Vt.get(A);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function lm(A,B,Z,X,q){B.isScene!==!0&&(B=re),$t.resetTextureUnits();let xt=B.fog,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,vt=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:fe.workingColorSpace,wt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Gt=I.get(X.envMap||Lt,wt),Zt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ue=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!Z.morphAttributes.position,oe=!!Z.morphAttributes.normal,Fe=!!Z.morphAttributes.color,Ee=ri;X.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ee=E.toneMapping);let we=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,an=we!==void 0?we.length:0,Dt=Vt.get(X),mn=y.state.lights;if(ut===!0&&(Rt===!0||A!==H)){let Ce=A===H&&X.id===L;j.setState(X,A,Ce)}let me=!1,Ji=!1;X.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==mn.state.version||q.isBatchedMesh&&Dt.batching===!1||!q.isBatchedMesh&&Dt.batching===!0||q.isBatchedMesh&&Dt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Dt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Dt.instancing===!1||!q.isInstancedMesh&&Dt.instancing===!0||q.isSkinnedMesh&&Dt.skinning===!1||!q.isSkinnedMesh&&Dt.skinning===!0||q.isInstancedMesh&&Dt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Dt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Dt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Dt.instancingMorph===!1&&q.morphTexture!==null||Dt.envMap!==Gt||X.fog===!0&&Dt.fog!==xt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==j.numPlanes||Dt.numIntersection!==j.numIntersection)||Dt.vertexAlphas!==Zt||Dt.vertexTangents!==ue||Dt.morphTargets!==Ut||Dt.morphNormals!==oe||Dt.morphColors!==Fe||Dt.morphTargetsCount!==an||Dt.numLightProbeGrids!==ku(y.state.lightProbeGridArray)?me=!0:(Dt.outputColorSpace!==vt||Dt.toneMapping!==Ee)&&(Ji=!0):(me=!0,Dt.__version=X.version);let on=Dt.currentProgram;(me===!0||Ji===!0)&&(on=Ji===!0?om(X,B,q,vt,Ee):Tr(X,B,q),G&&X.isNodeMaterial&&G.onUpdateProgram(X,on,Dt));let to=!1,Ei=!1,$i=!1,de=on.getUniforms(),en=Dt.uniforms;if(pt.useProgram(on.program)&&(to=!0,Ei=!0,$i=!0),X.id!==L&&(L=X.id,Ei=!0),to||H!==A){pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),de.setValue(z,"projectionMatrix",A.projectionMatrix),de.setValue(z,"viewMatrix",A.matrixWorldInverse);let Je=de.map.cameraPosition;Je!==void 0&&Je.setValue(z,jt.setFromMatrixPosition(A.matrixWorld)),Te.logarithmicDepthBuffer&&de.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&de.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,Ei=!0,$i=!0)}if(Dt.needsLights&&(mn.state.sunShadowMap.length>0&&de.setValue(z,"sunShadowMap",mn.state.sunShadowMap,$t),mn.state.directionalShadowMap.length>0&&de.setValue(z,"directionalShadowMap",mn.state.directionalShadowMap,$t),mn.state.spotShadowMap.length>0&&de.setValue(z,"spotShadowMap",mn.state.spotShadowMap,$t),mn.state.pointShadowMap.length>0&&de.setValue(z,"pointShadowMap",mn.state.pointShadowMap,$t)),q.isSkinnedMesh){de.setOptional(z,q,"bindMatrix"),de.setOptional(z,q,"bindMatrixInverse");let Ce=q.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),de.setValue(z,"boneTexture",Ce.boneTexture,$t))}q.isBatchedMesh&&(de.setOptional(z,q,"batchingTexture"),de.setValue(z,"batchingTexture",q._matricesTexture,$t),de.setOptional(z,q,"batchingIdTexture"),de.setValue(z,"batchingIdTexture",q._indirectTexture,$t),de.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&de.setValue(z,"batchingColorTexture",q._colorsTexture,$t));let Bn=Z.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&F.update(q,Z,on),(Ei||Dt.receiveShadow!==q.receiveShadow)&&(Dt.receiveShadow=q.receiveShadow,de.setValue(z,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(en.envMapIntensity.value=B.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=_v()),Ei){if(de.setValue(z,"toneMappingExposure",E.toneMappingExposure),Dt.needsLights&&cm(en,$i),xt&&X.fog===!0&&mt.refreshFogUniforms(en,xt),mt.refreshMaterialUniforms(en,X,ft,kt,y.state.transmissionRenderTarget[A.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ce=v,Je=0;for(let Kn of y.state.lightProbeGridArray)Kn.texture!==null&&(Ce.textures[Je]=Kn.texture,Ce.min[Je]=Kn.boundingBox.min,Ce.max[Je]=Kn.boundingBox.max,Ce.resolution[Je]=Kn.resolution,Ce.intensity[Je]=Kn.intensity,Je++);for(let Kn in Ce)Ce[Kn].length=Je;en.probesSH.value=Ce.textures,en.probesMin.value=Ce.min,en.probesMax.value=Ce.max,en.probesResolution.value=Ce.resolution,en.probesIntensity.value=Ce.intensity}fr.upload(z,Gu(Dt),en,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(fr.upload(z,Gu(Dt),en,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&de.setValue(z,"center",q.center),de.setValue(z,"modelViewMatrix",q.modelViewMatrix),de.setValue(z,"normalMatrix",q.normalMatrix),de.setValue(z,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Ce=X.uniformsGroups;for(let Je=0,Kn=Ce.length;Je<Kn;Je++){let Wu=Ce[Je];bt.update(Wu,on),bt.bind(Wu,on)}}return on}function cm(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function hm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,B,Z){let X=Vt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Vt.get(A.texture).__webglTexture=B,Vt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Z=Vt.get(A);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Z=0){Y=A,V=B,k=Z;let X=null,q=!1,xt=!1;if(A){let vt=Vt.get(A);if(vt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(z.FRAMEBUFFER,vt.__webglFramebuffer),it.copy(A.viewport),lt.copy(A.scissor),Nt=A.scissorTest,pt.viewport(it),pt.scissor(lt),pt.setScissorTest(Nt),L=-1;return}else if(vt.__webglFramebuffer===void 0)$t.setupRenderTarget(A);else if(vt.__hasExternalTextures)$t.rebindTextures(A,Vt.get(A.texture).__webglTexture,Vt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Zt=A.depthTexture;if(vt.__boundDepthTexture!==Zt){if(Zt!==null&&Vt.has(Zt)&&(A.width!==Zt.image.width||A.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(A)}}let wt=A.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(xt=!0);let Gt=Vt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[B])?X=Gt[B][Z]:X=Gt[B],q=!0):A.samples>0&&$t.useMultisampledRTT(A)===!1?X=Vt.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?X=Gt[Z]:X=Gt,it.copy(A.viewport),lt.copy(A.scissor),Nt=A.scissorTest}else it.copy(Ot).multiplyScalar(ft).round(),lt.copy(Qt).multiplyScalar(ft).round(),Nt=ce;if(Z!==0&&(X=R),pt.bindFramebuffer(z.FRAMEBUFFER,X)&&pt.drawBuffers(A,X),pt.viewport(it),pt.scissor(lt),pt.setScissorTest(Nt),q){let vt=Vt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,vt.__webglTexture,Z)}else if(xt){let vt=B;for(let wt=0;wt<A.textures.length;wt++){let Gt=Vt.get(A.textures[wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+wt,Gt.__webglTexture,Z,vt)}}else if(A!==null&&Z!==0){let vt=Vt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,Z)}L=-1};function Hu(A){let B=Vt.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Te.textureFormatReadable(A.format),B.__typeReadable=Te.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Z,X,q,xt,Lt,vt=0){if(!(A&&A.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(wt=wt[Lt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Gt=pt.getBoundFramebuffer(z.READ_FRAMEBUFFER);pt.bindFramebuffer(z.READ_FRAMEBUFFER,wt);try{let Zt=A.textures[vt],ue=Zt.format,Ut=Zt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+vt);let oe=Hu(Zt);if(oe.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&Z>=0&&Z<=A.height-q&&z.readPixels(B,Z,X,q,ht.convert(ue),ht.convert(Ut),xt)}finally{pt.bindFramebuffer(z.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,B,Z,X,q,xt,Lt,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(wt=wt[Lt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(B>=0&&B<=A.width-X&&Z>=0&&Z<=A.height-q){let Gt=pt.getBoundFramebuffer(z.READ_FRAMEBUFFER);pt.bindFramebuffer(z.READ_FRAMEBUFFER,wt);let Zt=A.textures[vt],ue=Zt.format,Ut=Zt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+vt);let oe=Hu(Zt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Fe),z.bufferData(z.PIXEL_PACK_BUFFER,xt.byteLength,z.STREAM_READ),z.readPixels(B,Z,X,q,ht.convert(ue),ht.convert(Ut),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(z.READ_FRAMEBUFFER,Gt);let Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await cd(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Fe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Fe),z.deleteSync(Ee),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Z=0){let X=Math.pow(2,-Z),q=Math.floor(A.image.width*X),xt=Math.floor(A.image.height*X),Lt=B!==null?B.x:0,vt=B!==null?B.y:0;$t.setTexture2D(A,0),pt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Lt,vt,q,xt),pt.unbindTexture()},this.copyTextureToTexture=function(A,B,Z=null,X=null,q=0,xt=0){let Lt,vt,wt,Gt,Zt,ue,Ut,oe,Fe,Ee=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(Z!==null)Lt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,wt=Z.isBox3?Z.max.z-Z.min.z:1,Gt=Z.min.x,Zt=Z.min.y,ue=Z.isBox3?Z.min.z:0;else{let de=Math.pow(2,-q);Lt=Math.floor(A.width*de),vt=Math.floor(A.height*de),A.isDataArrayTexture?wt=Ee.depth:A.isData3DTexture?wt=Math.floor(Ee.depth*de):wt=1,Gt=0,Zt=0,ue=0}X!==null?(Ut=X.x,oe=X.y,Fe=X.z):(Ut=0,oe=0,Fe=0);let we=ht.convert(B.format),an=ht.convert(B.type),Dt;B.isData3DTexture?($t.setTexture3D(B,0),Dt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($t.setTexture2DArray(B,0),Dt=z.TEXTURE_2D_ARRAY):($t.setTexture2D(B,0),Dt=z.TEXTURE_2D),pt.activeTexture(z.TEXTURE0),pt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),pt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let mn=pt.getParameter(z.UNPACK_ROW_LENGTH),me=pt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ji=pt.getParameter(z.UNPACK_SKIP_PIXELS),on=pt.getParameter(z.UNPACK_SKIP_ROWS),to=pt.getParameter(z.UNPACK_SKIP_IMAGES);pt.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),pt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),pt.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),pt.pixelStorei(z.UNPACK_SKIP_ROWS,Zt),pt.pixelStorei(z.UNPACK_SKIP_IMAGES,ue);let Ei=A.isDataArrayTexture||A.isData3DTexture,$i=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let de=Vt.get(A),en=Vt.get(B),Bn=Vt.get(de.__renderTarget),Ce=Vt.get(en.__renderTarget);pt.bindFramebuffer(z.READ_FRAMEBUFFER,Bn.__webglFramebuffer),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Je=0;Je<wt;Je++)Ei&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.get(A).__webglTexture,q,ue+Je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.get(B).__webglTexture,xt,Fe+Je)),z.blitFramebuffer(Gt,Zt,Gt+Lt,Zt+vt,Ut,oe,Ut+Lt,oe+vt,z.DEPTH_BUFFER_BIT,z.NEAREST);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Vt.has(A)){let de=Vt.get(A),en=Vt.get(B);pt.bindFramebuffer(z.READ_FRAMEBUFFER,D),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let Bn=0;Bn<wt;Bn++)Ei?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.__webglTexture,q,ue+Bn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,de.__webglTexture,q),$i?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,en.__webglTexture,xt,Fe+Bn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,en.__webglTexture,xt),q!==0?z.blitFramebuffer(Gt,Zt,Gt+Lt,Zt+vt,Ut,oe,Ut+Lt,oe+vt,z.COLOR_BUFFER_BIT,z.NEAREST):$i?z.copyTexSubImage3D(Dt,xt,Ut,oe,Fe+Bn,Gt,Zt,Lt,vt):z.copyTexSubImage2D(Dt,xt,Ut,oe,Gt,Zt,Lt,vt);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $i?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Dt,xt,Ut,oe,Fe,Lt,vt,wt,we,an,Ee.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Dt,xt,Ut,oe,Fe,Ee.width,Ee.height,wt,we,Ee.data):z.texSubImage3D(Dt,xt,Ut,oe,Fe,Lt,vt,wt,we,an,Ee):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,Ut,oe,Lt,vt,we,an,Ee.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,Ut,oe,Ee.width,Ee.height,we,Ee.data):z.texSubImage2D(z.TEXTURE_2D,xt,Ut,oe,Lt,vt,we,an,Ee);pt.pixelStorei(z.UNPACK_ROW_LENGTH,mn),pt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,me),pt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ji),pt.pixelStorei(z.UNPACK_SKIP_ROWS,on),pt.pixelStorei(z.UNPACK_SKIP_IMAGES,to),xt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Dt),pt.unbindTexture()},this.initRenderTarget=function(A){Vt.get(A).__webglFramebuffer===void 0&&$t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$t.setTextureCube(A,0):A.isData3DTexture?$t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$t.setTexture2DArray(A,0):$t.setTexture2D(A,0),pt.unbindTexture()},this.resetState=function(){V=0,k=0,Y=null,pt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var K=(i=0,t=0,e=0)=>new O(i,t,e),Ze=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ot=(i,t,e)=>i+(t-i)*e,be=i=>(i=Ze(i),i*i*(3-2*i)),Pt=(i,t,e)=>Ze((i-t)/(e-t)),vs=(i,t,e)=>be((e-i)/(t-i)),dn=i=>{i=Ze(i);let t=1.9;return 1+(t+1)*(i-1)**3+t*(i-1)**2},bn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Fa=(i,t)=>Math.sin(i*1.7+t)*.5+Math.sin(i*2.9+t*2.3)*.3+Math.sin(i*5.3+t*4.1)*.2,Be={a:{main:"#1f5fe0",light:"#86b6ff",mid:"#3f7cf0",dark:"#123f9e",land:"#7ab8e6",land2:"#639fd0",css:"#5d97ff"},b:{main:"#d92b2b",light:"#ff9f8a",mid:"#ee5146",dark:"#941616",land:"#f0a283",land2:"#dd8468",css:"#ff6a5c"}};function ip(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=tp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][d]);let p=tp(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function tp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?vn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Xe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+f,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var sp=new Float64Array(1),ep=new Int32Array(sp.buffer);function rp(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let y of n)s+=y.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),f=0;for(let y of n){let g=y.itemSize;for(let b=0;b<r;b++)for(let C=0;C<g;C++){let E=Math.trunc(y.getComponent(b,C)*l+c)+0;h[b*s+f+C]=E===E?E:.5}f+=g}let d=1;for(;d<r*2;)d<<=1;let u=d-1,p=new Uint32Array(d).fill(4294967295),x=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),_=new Uint32Array(a),M=0;for(let y=0;y<a;y++){let g=e?e.getX(y):y,b=x[g];if(b===4294967295){let C=g*s,E=-2128831035;for(let G=0;G<s;G++)sp[0]=h[C+G],E^=ep[0]^ep[1],E=Math.imul(E,2654435761),E^=E>>>16;E=Math.imul(E,2246822507),E^=E>>>13,E=Math.imul(E,3266489909),E^=E>>>16;let N=E&u;for(;;){let G=p[N];if(G===4294967295){m[M]=g,b=M++,p[N]=g;break}let R=G*s,D=!0;for(let U=0;U<s;U++)if(h[R+U]!==h[C+U]){D=!1;break}if(D){b=x[G];break}N=N+1&u}x[g]=b}_[y]=b}let S=m.subarray(0,M),v=new Map,T=i.clone();for(let y in i.attributes)T.setAttribute(y,np(i.attributes[y],S,v));for(let y in i.morphAttributes)T.morphAttributes[y]=i.morphAttributes[y].map(g=>np(g,S,v));return T.setIndex(M>65535?new is(_.buffer,1):new ns(_,1)),T}function np(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var Bt="#14181f",ci={asp:{value:16/9},fogC:{value:new Et},fn:{value:new nt(20,80)}},xv=(()=>{let t=new Uint8Array(256);for(let n=0;n<64;n++){let s=n/63*2-1,r=(l,c)=>Math.min(1,Math.max(0,(s-l)/(c-l))),a=(l,c)=>{let h=r(l,c);return h*h*(3-2*h)},o=255*(.1+.46*a(-.3,.14)+.44*a(.12,.72));t.set([o,o,o,255],n*4)}let e=new Xn(t,64,1);return e.minFilter=e.magFilter=ke,e.needsUpdate=!0,e})(),uc={value:new Et(.2,.2,.25)},Sn=(i={})=>{let t=new pa({gradientMap:xv,...i});return t.onBeforeCompile=e=>{e.uniforms.rimC=uc,e.fragmentShader=`uniform vec3 rimC;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{vec3 N=normalize(vNormal);float k=1.-abs(dot(N,normalize(vViewPosition)));totalEmissiveRadiance+=rimC*pow(k,3.)*(.35+.65*smoothstep(-.3,.7,N.y))*(.25+diffuseColor.rgb);}`)},t.customProgramCacheKey=()=>"toon",t},vv=Sn({vertexColors:!0}),yv=Sn({vertexColors:!0,side:Oe}),ap={},op=(i=1,t=Bt)=>ap[i+t]=ap[i+t]||new Ye({side:Ke,uniforms:{...ci,w:{value:i*.0052},c:{value:new Et(t)}},vertexShader:`attribute vec3 sn;uniform float w,asp;uniform vec2 fn;varying float f;void main(){vec4 p=vec4(position,1.);vec3 n=sn;
#ifdef USE_INSTANCING
p=instanceMatrix*p;mat3 m=mat3(instanceMatrix);n=m*(n/max(vec3(1e-9),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
#endif
vec4 v=modelViewMatrix*p;vec4 q=projectionMatrix*v;vec2 d=normalMatrix*n==vec3(0.)?vec2(0.):normalize((normalMatrix*n).xy+1e-6);q.xy+=d/vec2(asp,1.)*w*q.w*clamp(4.5/q.w,.2,1.15);q.z+=.0004*q.w;f=smoothstep(fn.x,fn.y,-v.z);gl_Position=q;}`,fragmentShader:`uniform vec3 c,fogC;varying float f;void main(){gl_FragColor=vec4(mix(c,fogC,f),1.);
#include <colorspace_fragment>
}`});function iu(i){if(i.attributes.sn)return i;let t=i.attributes.position,e=i.attributes.normal,n=new Map,s=o=>Math.round(t.getX(o)*2e3)+"_"+Math.round(t.getY(o)*2e3)+"_"+Math.round(t.getZ(o)*2e3),r=new Float32Array(t.count*3),a=new O;for(let o=0;o<t.count;o++){let l=s(o),c=n.get(l)||n.set(l,[]).get(l);a.fromBufferAttribute(e,o),c.some(h=>h.dot(a)>.98)||c.push(a.clone())}for(let o=0;o<t.count;o++){a.set(0,0,0);for(let l of n.get(s(o)))a.add(l);a.normalize(),r.set([a.x,a.y,a.z],o*3)}return i.setAttribute("sn",new Xe(r,3)),i}var P={box:(i=1,t=1,e=1)=>new Nn(i,t,e),ball:(i=1,t=20,e=14)=>new rn(i,t,e),cyl:(i,t,e,n=20,s)=>new yn(i,t,e,n,1,!!s),cone:(i,t,e=20)=>new Kr(i,t,e),tor:(i,t,e=Math.PI*2,n=32)=>new fa(i,t,8,n,e),lathe:(i,t=28)=>new ca(i.map(e=>new nt(...e)),t),ext:(i,t,e=0)=>{let n=new Rn;i.forEach(([r,a],o)=>n[o?"lineTo":"moveTo"](r,a));let s=new as(n,{depth:t,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:2});return s.translate(0,0,-t/2),s},star:(i=5,t=1,e=.48)=>Array.from({length:i*2},(n,s)=>{let r=s*Math.PI/i,a=s%2?t*e:t;return[Math.sin(r)*a,Math.cos(r)*a]})},nu=new le,Mv=new Jt,hc=new Et;function mr(i){return ip(i.filter(Boolean).map(([t,e,n=[0,0,0],s=[0,0,0],r=1])=>{iu(t);let a=t.index?t.toNonIndexed():t.clone(),o=a.attributes.position.count,l=new Float32Array(o*3);for(let c of Object.keys(a.attributes))["position","normal","sn"].includes(c)||a.deleteAttribute(c);nu.compose(new O(...n),new Re().setFromEuler(new Ne(...s)),typeof r=="number"?new O(r,r,r):new O(...r)),a.applyMatrix4(nu),a.attributes.sn.applyNormalMatrix(Mv.getNormalMatrix(nu)),hc.set(e);for(let c=0;c<o;c++)l.set([hc.r,hc.g,hc.b],c*3);return a.setAttribute("color",new Xe(l,3)),a}))}function ys(i,t,e=1,n=Bt){let s=new Wt(i,t);if(s.castShadow=s.receiveShadow=!0,e){iu(i);let r=new Wt(i,op(e,n));s.add(r)}return s}var Kt=(i,t=1,e,n)=>ys(mr(i),e?yv:vv,t,n);function lp(i,t,e=1,n=Bt,s=Sn()){iu(i);let r=new qn(i,s,t),a=new qn(i,op(e,n),t);return a.instanceMatrix=r.instanceMatrix,r.castShadow=r.receiveShadow=!0,r.frustumCulled=a.frustumCulled=!1,r.setColorAt(0,new Et),r.add(a),r.show=o=>{r.count=a.count=o,r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0},r}var nn=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new yi(n);return s.colorSpace=sn,s.anisotropy=8,s},fc=(i,t,e)=>new Wt(new $e(i,t),new ye({map:e,transparent:!0,side:Oe,fog:!1})),Si=(i,t)=>{let e=new Xr(new er({map:t,depthTest:!1,fog:!1}));return e.scale.set(...Array.isArray(i)?i:[i,i],1),e.renderOrder=9,e.base=e.scale.clone(),e.pop=n=>{e.visible=n>.01,e.scale.copy(e.base).multiplyScalar(Math.max(.001,n))},e};var cp=(()=>{let e=new Uint16Array(32768),n=Sa.toHalfFloat,s=(...l)=>new O(...l).normalize(),r=[[s(-.75,.7,.75),30,[10,9.4,8.6]],[s(-.3,.15,1),90,[1.6,1.6,1.8]],[s(1,.25,-.25),14,[2.6,3.4,5]],[s(.8,-.5,.5),10,[.9,.55,.35]]],a=new O;for(let l=0;l<64;l++)for(let c=0;c<128;c++){let h=(c/128-.5)*2*Math.PI,f=((l+.5)/64-.5)*Math.PI;a.set(Math.cos(h)*Math.cos(f),Math.sin(f),Math.sin(h)*Math.cos(f));let d=Math.min(1,Math.max(0,a.y*2.4+.5)),u=.55-.45*a.x,p=[(.07+.36*d)*u,(.07+.4*d)*u,(.09+.52*d)*u],x=Math.exp(-Math.pow(a.y*7,2))*.3*u;for(let m=0;m<3;m++){let _=p[m]+x;for(let[M,S,v]of r)_+=v[m]*Math.exp((a.dot(M)-1)*S);e[(l*128+c)*4+m]=n(_)}e[(l*128+c)*4+3]=n(1)}let o=new Xn(e,128,64,In,un);return o.mapping=ds,o.minFilter=o.magFilter=ke,o.wrapS=xi,o.needsUpdate=!0,o})(),Ms={env:1,rim:{value:new Et(.55,.75,1.1)},heat:{value:0},time:{value:0}},su=[],hp=(i,t)=>{for(let e of su)e.envMapIntensity=i*(e.k||1);Ms.rim.value.set(...t)},bv=new Set(["#e2ecf6","#b3bdc9","#b4c2d1","#bcc6d1","#cfd6df","#8d99a8","#5e6a7c","#2b3442","#d3dae2","#e0a63c"]),Sv=(i,t)=>{let e=new ar({vertexColors:!0,side:Oe,envMap:cp,clearcoat:i?0:1,clearcoatRoughness:.1,fog:!1});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,{rimC:Ms.rim,heat:Ms.heat,tm:Ms.time,seams:{value:new ge(...t,9,9,9,9)}}),n.vertexShader=`attribute vec3 mr;varying vec3 vMr,vP;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMr=mr;vP=position;`),n.fragmentShader=`varying vec3 vMr,vP;uniform vec3 rimC;uniform float heat,tm;uniform vec4 seams;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*n3(p)+.27*n3(p*2.1+3.)+.15*n3(p*4.3+7.)+.08*n3(p*8.7+1.);}
float groove(float d,float w){return 1.-smoothstep(w*.4,w,abs(d));}
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float dirt=fb(vP*vec3(5.,2.2,5.)),chip=0.,lava=0.;${i?`
float q=fb(vP*3.1+4.),q2=fb(vP*7.3);lava=pow(1.-abs(q*2.-1.),40.)*1.0+.1*pow(1.-abs(q2*2.-1.),40.);lava*=.45+.8*n3(vP*2.+vec3(0,tm*.8,0));
diffuseColor.rgb*=.4+1.6*dirt*dirt;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.008,.007),smoothstep(.1,.5,lava)*.8);`:`
if(vMr.z>.5){float R=length(vP.xz),a=atan(vP.x,vP.z),k=0.,hi=0.,rv=0.,rh=0.;
 for(int i=0;i<4;i++){float d=vP.y-seams[i];k=max(k,groove(d,.013));hi=max(hi,groove(d+.018,.012));
  float u=(fract(a*28./6.28318)-.5)*6.28318*R/28.,w=abs(d)-.055;float l=length(vec2(u,w));rv=max(rv,1.-smoothstep(.012,.02,l));rh=max(rh,1.-smoothstep(.004,.012,length(vec2(u+.006,w*sign(d)-.007))));}
 float d=(abs(abs(a)-1.75))*R;if(vP.y>seams.x){k=max(k,groove(d,.013));hi=max(hi,groove(d-.016,.011));}
 diffuseColor.rgb*=1.-.72*k;diffuseColor.rgb*=1.-.35*rv;diffuseColor.rgb+=(.16*hi+.4*rh)*(1.-k);}
chip=smoothstep(.655,.69,fb(vP*vec3(9.,6.,9.)+11.))*step(.5,vMr.z);
diffuseColor.rgb*=.8+.34*dirt;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.45,.5),chip*.75);
float soot=smoothstep(.55,1.35,vP.y+(dirt-.5)*.9)*step(.2,heat);diffuseColor.rgb*=1.-.6*soot;`}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vMr.y+(dirt-.5)*.3+chip*.2,.05,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(vMr.x,1.,chip);").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float nv=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));totalEmissiveRadiance+=rimC*pow(nv,4.)*${i?".15":".42"};
${i?"totalEmissiveRadiance+=vec3(2.4,.5,.05)*lava+vec3(1.4,.9,.3)*lava*lava;":"totalEmissiveRadiance+=vec3(1.5,.42,.08)*heat*smoothstep(.75,1.5,vP.y)*(.8+.2*sin(tm*47.));"}`)},e.customProgramCacheKey=()=>"dan"+i,su.push(e),e};function up(i,{rock:t=0,seams:e=[],w:n=.85}={}){let s=i.filter(Boolean).map(r=>{let a=r[1],o=r[5]||(t?[0,.95,0]:a===Bt?[.2,.5,0]:bv.has(a)?[.55,.3,0]:[.12,.32,0]),l=mr([r]),c=l.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set(o,f*3);return l.setAttribute("mr",new Xe(h,3)),l});return ys(Tv(s),Sv(t,e),n)}function Tv(i){let t=new _e;for(let e of["position","normal","sn","color","mr"]){let n=new Float32Array(i.reduce((r,a)=>r+a.attributes[e].array.length,0)),s=0;for(let r of i)n.set(r.attributes[e].array,s),s+=r.attributes[e].array.length;t.setAttribute(e,new Xe(n,3))}return t}function Oa(i,t,e=.085){let n=i.image,s=n.width>>1,r=n.height>>1,a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0});o.fillStyle="#000",o.fillRect(0,0,s,r);let l=document.createElement("canvas"),c=l.getContext("2d"),h=(u,p)=>{l.width=Math.max(4,s/u|0),l.height=Math.max(4,r/u|0),c.imageSmoothingQuality="high",c.drawImage(n,0,0,l.width,l.height),c.globalCompositeOperation="source-in",c.fillStyle="#fff",c.fillRect(0,0,l.width,l.height),c.globalCompositeOperation="source-over",o.globalAlpha=p,o.imageSmoothingQuality="high",o.drawImage(l,0,0,s,r)};h(26,.62),h(11,.4),h(5,.25),o.globalAlpha=1;let f=new yi(a),d=new ar({map:i,transparent:!0,fog:!1,envMap:cp,roughness:.3,clearcoat:1,clearcoatRoughness:.06,displacementMap:f,displacementScale:e,bumpMap:f,bumpScale:e*1.15,alphaTest:.02});return t&&(d.emissive.set("#ffffff"),d.emissiveMap=i,d.emissiveIntensity=t),d.k=.8,su.push(d),d}var ru=(i,t,e=[5,2.3,.6])=>{let n=new Wt(new An(i,24).rotateX(-Math.PI/2),new ye({color:new Et(...e),fog:!1,side:Oe}));return n.position.y=t,n};var Fn=Math.PI,Jn="#d3202a",wv="#a3141c",Ge="#ffc928",cu=["#ffd21f","#ffe15a","#f7b500"],hu=["#ff8fb5","#ffb3cc","#f2608f"],uu={night:{top:"#120a3c",hor:"#8e2f6e",cloud:"#41246b",sun:"#ffdcb8",sunI:1.5,amb:"#c993dc",ambI:1.75,pos:K(-7,13,9),star:1},storm:{top:"#081540",hor:"#35509e",cloud:"#2b3a7c",sun:"#ffd6c4",sunI:1.45,amb:"#b59ae6",ambI:1.75,pos:K(6,13,9),star:1},dusk:{top:"#2c0a34",hor:"#c04a3c",cloud:"#6d2546",sun:"#ffc98c",sunI:1.75,amb:"#e0a0b0",ambI:1.6,pos:K(8,9,9),star:1},dawn:{top:"#190f4e",hor:"#a4548f",cloud:"#4d3079",sun:"#ffdcb0",sunI:1.7,amb:"#dfa6cf",ambI:1.6,pos:K(-9,9,9),star:1},day:{top:"#0c1c50",hor:"#b0567a",cloud:"#3e3474",sun:"#ffe2b4",sunI:1.75,amb:"#cfaad6",ambI:1.7,pos:K(7,12,9),star:1}},fp='"Charm","Be Vietnam Pro",serif',Av=Sn({vertexColors:!0,emissive:"#6a1006"}),pc=i=>{let t=ys(mr(i),Av,.8);return t.castShadow=!1,t},za=(i,t,e,n=1)=>[[P.ball(.2,18,12),Jn,[i,t,e],[0,0,0],[n,.84*n,n]],...[0,1,2].map(s=>[P.tor(.2,.008,Fn*2,24),Ge,[i,t,e],[0,s*1.05,0],[n,.84*n,n]]),...[-1,1].map(s=>[P.cyl(.1,.1,.05,14),Ge,[i,t+s*.165*n,e],[0,0,0],n]),[P.cyl(.012,.012,.1,5),Ge,[i,t-.23*n,e],[0,0,0],n],[P.cone(.05,.2,8),Ge,[i,t-.34*n,e],[0,0,0],n],[P.cyl(.006,.006,.16,4),"#5a3a1e",[i,t+.25*n,e],[0,0,0],n]],Ev=(i,t,e,n,s)=>[[P.ball(1,6,5),s,[i,t,e],[0,0,0],[n,n,n*.7]],[P.ball(1,5,4),s==="#fff"?Ge:"#d9480f",[i,t,e+n*.6],[0,0,0],n*.38]],dp=(i,t,e,n,s)=>{let r=n?cu:hu,a=[[P.cyl(.08,.15,.9,8),"#6b4327",[i,.4*e,t],[0,0,0],e]];for(let[o,l,c,h]of[[0,1.3,0,.62],[-.48,1,.15,.46],[.5,1.05,.1,.45],[.05,.92,.45,.4],[.12,1.75,-.05,.34]]){a.push([P.ball(1,14,10),r[Math.floor(s()*2)],[i+o*e,l*e,t+c*e],[0,0,0],h*e]);for(let f=0;f<5;f++){let d=s()*2.6-1.3,u=s()*1.6-.5;a.push([P.ball(1,6,5),f%2?"#fff6d8":r[2],[i+(o+Math.sin(d)*Math.cos(u)*h)*e,(l+Math.sin(u)*h)*e,t+(c+Math.cos(d)*Math.cos(u)*h)*e],[0,0,0],.07*e])}}return a},pp=(i,t,e)=>[[P.lathe([[0,0],[.2,0],[.3,.2],[.33,.36],[.36,.4],[.28,.4],[0,.34]],18),Jn,[i,0,t],[0,0,0],e],[P.tor(.31,.02,Fn*2,20),Ge,[i,.26*e,t],[Fn/2,0,0],e],[P.ball(.07,8,6),Ge,[i,.19*e,t+.29*e],[0,0,0],[e,e,.4*e]]],au=(i,t,e,n,s)=>{let r=pp(i,t,e),a=n?cu:hu,o=[[-.5,1.35,.05],[.45,1.5,0],[-.15,1.85,-.05],[.62,1.05,.12],[-.68,.95,.1],[.12,1.3,.25]],l=K(0,.35,0);for(let c of o){let h=K(...c),f=h.clone().sub(l),d=new Ne().setFromQuaternion(new Re().setFromUnitVectors(K(0,1,0),f.clone().normalize())),u=l.clone().addScaledVector(f,.5);r.push([P.cyl(.018,.035,f.length(),6),"#6b4327",[i+u.x*e,u.y*e,t+u.z*e],[d.x,d.y,d.z],e]);for(let p=0;p<9;p++){let x=.42+.62*p/8,m=l.clone().addScaledVector(f,x).add(K(s()-.5,s()-.5,s()-.5).multiplyScalar(.3));r.push(...Ev(i+m.x*e,m.y*e,t+m.z*e+.05,(.055+s()*.035)*e,a[p%3]))}}for(let c of[-.35,.4])r.push([P.box(.1,.16,.01),Jn,[i+c*e,1.05*e,t+.2*e],[0,0,c*.3],e],[P.box(.04,.04,.014),Ge,[i+c*e,1.05*e,t+.2*e],[0,0,.78],e]);return r},ou=(i,t,e,n)=>{let s=pp(i,t,e);for(let[r,a]of[[.72,.42],[1.02,.34],[1.3,.22]]){s.push([P.ball(1,14,10),"#2f7a3b",[i,r*e,t],[0,0,0],a*e]);for(let o=0;o<9;o++){let l=o*2.4+r*5,c=n()-.4;s.push([P.ball(1,8,6),"#ff9a1a",[i+Math.cos(l)*Math.cos(c)*a*e,(r+Math.sin(c)*a)*e,t+Math.sin(l)*Math.cos(c)*a*e],[0,0,0],.062*e])}}return s},Ba=(i,t,e,n=1,s=0)=>{let r=(a,o,l,c)=>{let h=K(a,0,o).applyAxisAngle(K(0,1,0),s);return[P.box(l,.155,c),"#f2dfa0",[i+h.x*n,t,e+h.z*n],[0,s,0],n]};return[[P.box(.36,.14,.36),"#3f8a3a",[i,t,e],[0,s,0],n],r(-.07,0,.022,.375),r(.07,0,.022,.375),r(0,-.07,.375,.022),r(0,.07,.375,.022),[P.box(.12,.16,.12),Jn,[i,t,e],[0,s+.78,0],n]]},lu=(i,t,e)=>[[P.ball(1,18,14),"#2b7a35",[i,.24*e,t],[0,0,0],[.28*e,.24*e,.24*e]],...[0,1,2,3].map(n=>[P.tor(.243,.012,Fn*2,24),"#1c5426",[i,.24*e,t],[n*.78,Fn/2,0],[e,e,1.12*e]]),[P.box(.16,.16,.02),Jn,[i,.28*e,t+.24*e],[0,0,.78],e],[P.box(.07,.07,.03),Ge,[i,.28*e,t+.245*e],[0,0,.78],e]],mp=(i,t,e,n)=>{let r=Math.round(220*t/i),a=new Wt(new $e(i,t),Sn({map:nn(220,r,o=>{o.fillStyle="#c8161f",o.fillRect(0,0,220,r),o.strokeStyle=Ge,o.lineWidth=9,o.strokeRect(12,12,196,r-24),o.fillStyle="#ffe07a",o.textAlign="center",o.textBaseline="middle",e.forEach((l,c)=>{let h=n||82;do o.font=`800 ${h}px ${fp}`,h-=4;while(o.measureText(l).width>176);o.fillText(l,220/2,r*(c+.5+.04)/e.length*.94+r*.03)})}),emissive:"#3a0a06"}));return a.receiveShadow=!0,a},gp=(i,t,e)=>{let s=Math.round(200*i/t);return new Wt(new $e(i,t),Sn({map:nn(s,200,r=>{r.fillStyle="#c8161f",r.fillRect(0,0,s,200),r.strokeStyle=Ge,r.lineWidth=10,r.strokeRect(11,11,s-22,178);let a=120;do r.font=`800 ${a}px ${fp}`,a-=4;while(r.measureText(e).width>s-70);r.fillStyle="#ffe07a",r.textAlign="center",r.textBaseline="middle",r.fillText(e,s/2,200/2+6)}),emissive:"#3a0a06"}))},_p=[["Xu\xE2n","an","khang"],["T\u1EBFt","ph\xE1t","t\xE0i"]],dc=(i,t,e,n,s,r=0)=>(t.position.set(e,n,s),t.rotation.y=r,i.add(t),t);function fu(i,t){let e=new te;dc(e,gp(1.9,.34,"Ch\xFAc m\u1EEBng n\u0103m m\u1EDBi"),0,t-.2,i+.11);for(let n of[-1,1])dc(e,mp(.3,1.12,_p[n<0?0:1]),n*.74,.98,i+.08);return e.add(pc([...za(-1.75,1.72,i+.34,.8),...za(1.75,1.72,i+.34,.8)])),e}function xp(){let i=new te,t=bn(88),e=[],n=3.35,s=3.25,r=3.3;for(let h of[-1,1])e.push([P.cyl(.06,.08,s,10),wv,[h*r,s/2,n]],[P.ball(.11,12,8),Ge,[h*r,s+.05,n]],...[.7,1.5,2.3].map(f=>[P.cyl(.085,.085,.07,10),Ge,[h*r,f,n]]));e.push(...au(-2.35,4.55,.92,1,t),...au(2.35,4.55,.92,0,t),...ou(-3.45,5,.8,t),...ou(3.45,5,.8,t),...lu(2.95,5.6,.8),...Ba(-2.95,.07,5.65,.95,.3),...Ba(-2.9,.21,5.65,.8,-.2));let a=[[-4.6,0],[-4.62,1.6],[-4.6,3.2],[-4.5,4.7],[-4.2,5.8],[-3.6,6.3],[-3.05,6.1]];for(let h=0;h<6;h++){let[f,d]=a[h],[u,p]=a[h+1],x=Math.hypot(u-f,p-d);e.push([P.cyl(.05-h*.006,.058-h*.006,x+.03,8),h%2?"#7fae3c":"#6b9a30",[(f+u)/2,(d+p)/2,1.6],[0,0,-Math.atan2(u-f,p-d)]],[P.cyl(.064-h*.006,.064-h*.006,.04,8),"#4f7a22",[u,p,1.6]])}for(let h=0;h<9;h++)e.push([P.cone(.05,.42,5),"#5e9a35",[-3.05-h*.13,6.12+(h>3?.12:.06)-Math.max(0,h-5)*.06,1.6+(h%3-1)*.12],[.3*(h%3-1),0,-1.2-h*.25]]);e.push([P.tor(.24,.02),Ge,[-3.05,5.5,1.6],[Fn/2,0,0]],[P.cyl(.008,.008,.6,4),"#5a3a1e",[-3.05,5.8,1.6]],...[0,1,2,3,4].map(h=>[P.box(.07,.75,.01),[Jn,Ge,"#2fae5a",Jn,"#ff8fb5"][h],[-3.05+Math.cos(h*1.257)*.24,5.1,1.6+Math.sin(h*1.257)*.24],[0,h,.06*(h-2)]])),i.add(Kt(e));let o=i.str=new te,l=[],c=h=>.62*(h*h/r/r-1);for(let h=0;h<16;h++){let f=-r+h*r/8,d=f+r/8,u=Math.hypot(d-f,c(d)-c(f));l.push([P.cyl(.012,.012,u,4),"#5a3a1e",[(f+d)/2,(c(f)+c(d))/2,0],[0,0,Math.atan2(c(d)-c(f),d-f)+Fn/2]]),h%2&&l.push([P.cone(.11,.2,3),[Ge,Jn,"#ff8fb5","#2fae5a"][(h>>1)%4],[(f+d)/2,(c(f)+c(d))/2-.11,0],[Fn,0,0],[1,1,.15]])}return o.add(Kt(l,.6)),o.add(pc([-2.62,-1.75,-.88,0,.88,1.75,2.62].flatMap(h=>za(h,c(h)-.3,0,1.05)))),o.position.set(0,s,n),i.add(o),i}function vp(i){let t=new te,e=bn(31),n=-1.6;(i?[-2.2,.52]:[-2.12,-1.66]).forEach((a,o)=>dc(t,mp(.36,1.42,_p[o]),a,1.66,n)),dc(t,gp(1.36,.32,"V\u1EA1n s\u1EF1 nh\u01B0 \xFD"),1.55,2.5,n),t.add(pc([-2.6,-1.05,.5,2.6].flatMap((a,o)=>za(a,2.72+o%2*.08,-1.25,1.05)))),t.add(Kt([...au(-2.55,-.95,.95,1,e),...ou(2.5,-1.15,.92,e),...lu(2.05,-.35,.95),...lu(2.5,-.15,.8),...Ba(1.72,.07,-.95,1,.2),...Ba(1.7,.215,-.95,.95,-.3),...Ba(1.72,.355,-.95,.8,.5)]));let r=["#ffd21f","#ff5c8a","#7be0ff"].map((a,o)=>{let l=new Wt(new $e(.5,.5),new ye({transparent:!0,depthWrite:!1,map:nn(128,128,c=>{c.translate(64,64),c.strokeStyle=c.fillStyle=a,c.lineCap="round";for(let h=0;h<16;h++)c.rotate(Fn/8),c.lineWidth=4,c.beginPath(),c.moveTo(0,20),c.lineTo(0,h%2?42:52),c.stroke(),c.beginPath(),c.arc(0,h%2?50:59,4,0,7),c.fill()})}));return l.position.set(1.55+[-.28,.3,.02][o],1.62+[.14,.18,.06][o],-1.612+o*.001),t.add(l),l});return t.act=a=>r.forEach((o,l)=>{let c=(a*.62+l/3)%1;o.scale.setScalar(.15+.85*(1-Math.pow(1-c,3))),o.material.opacity=Math.max(0,1-c*c*1.1)}),t}var mc=()=>{let i=new te;return i.add(Kt([[P.cyl(.012,.012,.26,6),"#5a3a1e",[0,-.13,0]]]),pc(za(0,-.5,0,1.1))),i},yp=i=>{let t=Be[i];return Kt([[P.lathe([[.35,.06],[.415,.06],[.445,.12],[.44,.22],[.4,.28],[.345,.27],[.35,.06]],32),t.main],...[.115,.17,.225].map((e,n)=>[P.tor([.438,.447,.434][n],.017,Fn*2,32),n===1?Ge:t.dark,[0,e,0],[Fn/2,0,0]]),[P.ext(P.star(5,.085,.62),.02,.008),Ge,[0,.18,.455]],[P.ball(.028,8,6),Jn,[0,.18,.475]]],1,!0)};function Mp(){let i=new te,t=bn(909),e=110,n=150,s=44,r=(g,b,C)=>{let E=new qn(g,C,b);return E.frustumCulled=!1,i.add(E),E},a=()=>new ye({side:Oe,fog:!1}),o=new An(.055,6);o.scale(1,.68,1);let l=r(o,e,a()),c=r(new $e(.09,.06),n,a()),h=r(mr([[P.box(.26,.42,.02),Jn],[P.box(.26,.025,.026),Ge,[0,.12,0]],[P.ball(.065,10,6),Ge,[0,-.03,0],[0,0,0],[1,1,.3]]]),s,Sn({vertexColors:!0,emissive:"#3a0a06"})),f=new Et;h.castShadow=!0;let d=Array.from({length:e},(g,b)=>(l.setColorAt(b,f.set(b%2?hu[b%3]:cu[b%3])),[t(),t(),t(),t()])),u=(g,b)=>Array.from({length:g},()=>{let C=t()*6.283,E=.25+t()*.75;return{x:Math.cos(C)*E*b,z:Math.sin(C)*E*b*.7+2.2,y:3.4+t()*4.6,a:t(),b:t(),w:.55+t()*.6}}),p=u(n,6.4),x=u(s,5.2).map((g,b)=>({...g,z:g.z+b%3*2.2}));p.forEach((g,b)=>c.setColorAt(b,f.set([Ge,Jn,"#ff8fb5","#2fd05a","#ffffff","#4fa8ff"][b%6])));let m=new le,_=K(),M=new Re,S=new Ne,v=K(),T=K(12,8,12),y=(g,b)=>(g%b+b)%b;return i.act=(g,b,C,E,N)=>{if(l.visible=E,E&&(d.forEach(([G,R,D,U],V)=>{_.set(G*T.x+g*(.35+U*.3)+Math.sin(g*1.3+V)*.3,R*T.y-g*(.45+U*.4)*N,D*T.z+Math.cos(g*1.1+V)*.3),_.set(y(_.x-C.x,T.x)-T.x/2+C.x,y(_.y-C.y,T.y)-T.y/2+C.y,y(_.z-C.z,T.z)-T.z/2+C.z),_.y<.03&&(_.y=-5),l.setMatrixAt(V,m.compose(_,M.setFromEuler(S.set(g*(1+U)+V,g*.8+V*2,V)),v.setScalar(.8+U*.6)))}),l.instanceMatrix.needsUpdate=!0),c.visible=h.visible=E&&b>0,c.visible)for(let[G,R,D,U]of[[c,p,1,.02],[h,x,.8,.03]])R.forEach((V,k)=>{let Y=Math.max(0,b-V.a*.12),L=1-Math.exp(-Y*1.9),H=1.2+V.y*L-V.w*Y*(1-Math.exp(-Y*1.2)),it=H<U;_.set(V.x*L*D+(it?0:Math.sin(Y*3+k)*.14),Math.max(U,H),V.z*L*D),it?S.set(Fn/2,0,k):S.set(Y*(4+V.b*4),k+Y*3,Y*2),G.setMatrixAt(k,m.compose(_,M.setFromEuler(S),v.setScalar(1)))}),G.instanceMatrix.needsUpdate=!0},i}var _c=Math.PI,Ga={night:{top:"#1a2c78",hor:"#a3aef0",cloud:"#8f9ff0",sun:"#cfd9ff",sunI:1.35,amb:"#8c9cf5",ambI:1.7,pos:K(-7,13,9),star:1,disc:"#fff6c8",at:K(-22,27,-60),r:5},storm:{top:"#40566f",hor:"#a9bfd0",cloud:"#66788c",sun:"#dbe9f7",sunI:1.2,amb:"#a8bcd2",ambI:1.75,pos:K(6,13,9),wet:1},dusk:{top:"#4a3f9c",hor:"#ffb48a",cloud:"#f79aa6",sun:"#ffbd8c",sunI:1.75,amb:"#bba2e6",ambI:1.6,pos:K(8,9,9),disc:"#ffd27a",at:K(25,9,-60),r:7},dawn:{top:"#5b7fe0",hor:"#ffdcae",cloud:"#ffd9c2",sun:"#ffdca8",sunI:1.9,amb:"#ffc4b0",ambI:1.55,pos:K(-9,9,9),disc:"#fff0a8",at:K(-24,10,-60),r:7},day:{top:"#2f9bf0",hor:"#d2f1ff",cloud:"#ffffff",sun:"#fff4d8",sunI:1.95,amb:"#c4dcff",ambI:1.5,pos:K(7,12,9),disc:"#fff7b0",at:K(26,28,-60),r:5}};for(let i in uu)Ga["tet-"+i]=uu[i];function wp(i){let t=Ga[i],e=new te,n=new Wt(new rn(110,24,16),new Ye({side:Ke,depthWrite:!1,fog:!1,uniforms:{a:{value:new Et(t.top)},b:{value:new Et(t.hor)},f:{value:0},st:{value:t.star||0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;uniform float f,st;varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=mix(b,a,smoothstep(-.02,.6,n.y));vec2 q=vec2(atan(n.x,-n.z)*14.,n.y*16.),i=floor(q),r=fract(q)-.5;float h=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5);r+=(vec2(h,fract(h*57.))-.5)*.5;float w=.05+.09*fract(h*91.);float s=smoothstep(w,w*.4,abs(r.x)+abs(r.y)+4.*abs(r.x*r.y)/w);c+=st*step(.55,h)*s*smoothstep(.05,.3,n.y)*vec3(1.,.95,.75);c=mix(c,vec3(1.),f*.75);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));if(e.add(n),e.flash=n.material.uniforms.f,t.disc){let o=new Wt(new An(t.r,40),new ye({color:new Et(t.disc).multiplyScalar(t.star?1.25:1.7),fog:!1})),l=new Wt(new An(t.r*1.45,40),new ye({color:t.disc,fog:!1,transparent:!0,opacity:.25}));o.position.copy(t.at),l.position.copy(t.at).add(K(0,0,-.5));for(let c of[o,l])c.lookAt(0,2,10),e.add(c);if(t.star)for(let[c,h,f]of[[-1.4,1,1.1],[1.6,-1.2,.8],[.8,2,.6]]){let d=new Wt(new An(f,20),new ye({color:"#e9d99a",fog:!1}));d.position.set(c,h,.1),o.add(d)}}let s=bn(12),r=new ye({color:t.cloud,fog:!1}),a=[];for(let o=0;o<11;o++){let l=(o/11-.5)*4.2+s()*.2,c=13+s()*17,h=new te,f=1.2+s()*1.1;for(let d=0;d<5;d++){let u=new Wt(new An(1,26),r),p=[1.5,2.3,2.8,2,1.3][d];u.position.set((d-2)*2.1,p*.42,d*.01),u.scale.setScalar(p),h.add(u)}h.scale.set(f,f*.8,f),h.position.set(Math.sin(l)*70,c,-Math.cos(l)*70),h.lookAt(0,c*.8,0),e.add(h),a.push([h,l,c])}return e.drift=o=>a.forEach(([l,c,h])=>{let f=c+o*.006;l.position.set(Math.sin(f)*70,h,-Math.cos(f)*70)}),e}var xc="#f7ecd4",vc="#d9d1bd";function Ap(i,t,e){let n=t/2,s=i/2,r=Math.max(.01,s-n),a=[[-s,0,n],[s,0,n],[s,0,-n],[-s,0,-n],[-r,e,0],[r,e,0]],o=[[0,1,5],[0,5,4],[1,2,5],[2,3,4],[2,4,5],[3,0,4],[0,3,2],[0,2,1]],l=new _e;return l.setAttribute("position",new Yt(o.flat().flatMap(c=>a[c]),3)),l.computeVertexNormals(),l}var du=(i,t,e,n)=>{let s=K(...i),r=K(...t),a=r.clone().sub(s),o=new Ne().setFromQuaternion(new Re().setFromUnitVectors(K(0,1,0),a.clone().normalize()));return[P.cyl(e,e,a.length(),8),n,s.addScaledVector(a,.5).toArray(),[o.x,o.y,o.z]]};function Rv(i,t,e,n,s){let r=Be[i],a=e/2,o=t/2,l=o-a,c=[[Ap(t,e,n),r.main,[0,s,0]],[P.box(t+.1,.11,e+.1),"#fff3da",[0,s-.03,0]]],h=(f,d)=>du(f,d,.045,r.light);for(let f of[-1,1]){c.push(h([f*o,s,a],[f*l,s+n,0]),h([f*o,s,-a],[f*l,s+n,0]));for(let d=-o+.35;d<o-.1;d+=.35){let u=Math.min(a,o-Math.abs(d));c.push(du([d,s+.02,f*(a+.005)],[d,s+n*u/a*.96+.02,f*(a-u*.96)],.018,r.dark))}for(let d=-a+.35;d<a-.1;d+=.35){let u=a-Math.abs(d);c.push(du([f*(o+.005),s+.02,d],[f*(o-u*.96),s+n*u/a*.96+.02,d],.018,r.dark))}}return c.push(h([-l,s+n,0],[l,s+n,0])),c}var bp=(i,t,e,n,s=.62,r=.66)=>[[P.box(s+.16,r+.16,.1),"#fffaf0",[i,t,e]],[P.box(s,r,.06),n?"#ffe27a":"#8fd3f5",[i,t,e+.035]],[P.box(.05,r,.05),"#fffaf0",[i,t,e+.06]],[P.box(s,.05,.05),"#fffaf0",[i,t,e+.06]],[P.box(s+.26,.08,.2),"#c98f56",[i,t-r/2-.1,e+.05]]],Cv=(i,t,e=1.42)=>[[P.box(.98,e+.12,.12),"#fffaf0",[i,e/2+.04,t]],[P.box(.8,e,.1),"#a5673a",[i,e/2,t+.04]],[P.box(.04,e*.95,.03),"#7d4a28",[i-.13,e/2,t+.085]],[P.box(.04,e*.95,.03),"#7d4a28",[i+.13,e/2,t+.085]],[P.ball(.045,10,8),"#ffd21f",[i+.29,e*.48,t+.11]]],ka=4.6,hi=3.4,Ti=2,Ep=1.5,Rp=(i,t,e=ka,n=hi)=>[[P.box(e,Ti,n),xc,[0,Ti/2,0]],[P.box(e+.12,.26,n+.12),vc,[0,.13,0]],...bp(-e/2+.85,1.15,n/2,t),...bp(e/2-.85,1.15,n/2,t),...Cv(0,n/2),[P.box(.42,1.1,.42),"#e9dcc4",[e*.27,Ti+1.1,-.35]],[P.box(.52,.12,.52),"#4a3b32",[e*.27,Ti+1.66,-.35]],...Rv(i,e+.6,n+.6,Ep,Ti)];function Cp(i,t,e=1.7,n){let s=new te,r=Kt(Rp(i,t));s.add(r),n&&r.add(fu(hi/2,Ti));let a=bn(7),o=[],l=Be[i],c=(T,y,g,b,C,E={})=>o.push({p:K(T,y,g),s:K(...b),c:new Et(C),a:a(),b:a(),...E}),h=.34,f=.58;for(let T=0;T<6;T++)for(let[y,g]of[[ka,0],[ka,1],[hi,2],[hi,3]]){let b=Math.round(y/f);for(let C=0;C<b;C++){let E=(C+.5)/b*y-y/2+(T%2?.1:-.1),N=(T+.5)*h;if(g===0&&Math.abs(E)<.55&&N<1.5)continue;let G=T?[xc,"#efdfbd","#fff7e6"][Math.floor(a()*3)]:vc,R=g<2?E:(g===2?1:-1)*ka/2,D=g<2?(g?-1:1)*hi/2:E;c(R,N,D,[f*.97,h*.96,.26],G,{ry:g<2?0:_c/2,keep:N<.3+1.05*Math.abs(Math.sin(R*1.7+D*2.3+1.2))*(D>0&&g===0?.45:1.15)})}}for(let T of[-1,1])for(let y=0;y<8;y++)for(let g=0;g<4;g++){let b=(g+.5)/4,C=T*(hi/2+.3)*(1-b),E=(y-3.5)*.66*(1-b*.55);c(E,Ti+Ep*b,C,[.62,.11,.56],[l.main,l.mid,l.light,l.dark][(y+g)%4===3?2:Math.floor(a()*2)],{rx:T*.72})}for(let T=0;T<12;T++)c((T%6-2.5)*.8,Ti+.2+(T>5?.6:0),(a()-.5)*2,[.14,.14,1.5+a()],"#a5673a",{rx:a()-.5});for(let T=0;T<70;T++){let y=.07+a()*.13;c((a()-.5)*ka,a()*2.6,(a()-.5)*hi,[y*1.3,y,y],[xc,l.main,"#a5673a",vc][T%4],{hid:1})}c(0,.7,hi/2,[.8,1.4,.1],"#a5673a");for(let T of[-1.45,1.45])c(T,1.15,hi/2,[.78,.82,.1],"#fffaf0");c(1.24,3.1,-.35,[.42,.9,.42],"#e9dcc4");let d=lp(P.box(),o.length,1);o.forEach((T,y)=>d.setColorAt(y,T.c)),s.add(d);let u=K(.1,.6,-.1),p=9;for(let T of o){let y=T.p.clone().sub(u),g=y.length();T.q0=new Re().setFromEuler(new Ne(T.rx||0,T.ry||0,0)),T.t0=g*.015;let b=(T.hid?10:7.5)/(.7+g*.22)*(.6+T.a*.8);T.v=y.normalize().multiplyScalar(b).add(K((a()-.5)*2,2.6+a()*3.4,(a()-.5)*2)),T.rest=Math.min(T.s.x,T.s.y,T.s.z)*.5+a()*.02,T.tl=(T.v.y+Math.sqrt(T.v.y**2+2*p*Math.max(0,T.p.y-T.rest)))/p,T.vb=(p*T.tl-T.v.y)*(.28+a()*.16),T.tb=2*T.vb/p;for(let C=0;C<24;C++){let E=T.tl+.25,N=T.p.x+T.v.x*E;if(T.p.z+T.v.z*E>5&&Math.abs(N)<e+1.6)T.v.z*=.82;else break}T.ax=K(a()-.5,a()-.5,a()-.5).normalize(),T.w=5+a()*8,T.end=new Re().setFromEuler(new Ne(0,a()*6.28,0)),T.s.y>.5&&(T.end=new Re().setFromEuler(new Ne(_c/2,0,a()*6)))}let x=new le,m=K(),_=new Re,M=K(),S=new Re,v=null;return s.step=(T,y=0)=>{r.visible=T<0,d.visible=T>=0,r.scale.set(1+y*.16,1-y*.1,1+y*.16),!(T<0||T===v)&&(v=T,o.forEach((g,b)=>{let C=T-g.t0;if(m.copy(g.p),_.copy(g.q0),M.copy(g.s),g.hid&&C<=0&&M.set(0,0,0),C>0&&!g.keep){let E=Math.min(C,g.tl);if(m.x+=g.v.x*E,m.z+=g.v.z*E,m.y+=g.v.y*E-p/2*E*E,C>g.tl){let N=C-g.tl,G=(1-Math.exp(-4*N))/4*.5;m.x+=g.v.x*G,m.z+=g.v.z*G,m.y=g.rest+(N<g.tb?g.vb*N-p/2*N*N:0)}_.premultiply(S.setFromAxisAngle(g.ax,g.w*E)),C>g.tl&&_.slerp(g.end,be((C-g.tl)/(g.tb+.1)))}d.setMatrixAt(b,x.compose(m,_,M))}),d.show(o.length))},s.step(-1),s}var Sp=(i,t,e,n)=>[[P.cyl(.1,.15,.8,10),"#8a5a35",[i,.35*e,t],[0,0,0],e],...[[0,1.25,0,.68],[-.45,.95,.15,.48],[.48,1,.1,.46],[.05,.9,.45,.42]].map(([s,r,a,o])=>[P.ball(1,16,12),n,[i+s*e,r*e,t+a*e],[0,0,0],o*e]),[P.ball(1,12,8),"#8fc765",[i-.18*e,1.55*e,t+.38*e],[0,0,0],[.27*e,.2*e,.2*e]]],gc=(i,t,e,n,s=1)=>[[P.cyl(.85,.95,n,20),"#efe8d6",[t,n/2*s,e],[0,0,0],s],[P.cyl(1.02,.95,.35,20),vc,[t,n*s,e],[0,0,0],s],[P.cone(1.15,1.5,20),Be[i].main,[t,(n+.95)*s,e],[0,0,0],s],[P.box(.3,.5,.1),"#4a3b32",[t,n*.62*s,e+.86*s],[0,0,0],s]],Tp=(i,t,e,n)=>[[P.cyl(.04,.04,1.3,8),"#4a3b32",[t,e+.6,n]],[P.ext([[0,0],[.42,.08],[.85,0],[.7,.28],[.85,.55],[.42,.62],[0,.55]],.03),Be[i].main,[t+.03,e+.65,n]]];function Ip(i,t,e){let n=Ga[t].wet,s=t!=="day",r=new te,a=Be[i],o=Be[i==="a"?"b":"a"],l=bn(5),c=(S,v,T)=>{let y=new Wt(new ua(S,24),Sn({color:v}));return y.rotation.x=-_c/2,y.position.y=T,y.receiveShadow=!0,r.add(y),y},h=(S,v,T,y,g,b)=>{let C=new Rn;return C.absellipse(S,-v,T,y,0,_c*2),c(C,g,b)};h(0,40,100,58,a.land,0);for(let S=0;S<22;S++)h((l()-.5)*46,-11+l()*30,1.6+l()*2.6,.7+l()*.9,a.land2,.004+S*2e-4);let f=(S,v,T)=>{let y=new Rn,g=[],b=[];for(let C=0;C<=40;C++){let E=1.8+C*.75,N=Math.sin((E-1.8)*.22)*1.1,G=S*(1+.08*Math.sin(E*2.1));g.push([N-G,-E]),b.push([N+G,-E])}[...g,...b.reverse()].forEach(([C,E],N)=>y[N?"lineTo":"moveTo"](C,E)),c(y,v,T)};f(.98,"#c9a77c",.012),f(.88,"#fbe9c4",.016);let d=(S,v,T,y,g=.35)=>{let b=new Rn;for(let C=0;C<=60;C++){let E=-75+C*2.5;b[C?"lineTo":"moveTo"](E,-(v+Math.sin(E*.5)*g))}for(let C=60;C>=0;C--){let E=-75+C*2.5;b.lineTo(E,-(S+Math.sin(E*.45+1)*g))}return c(b,T,y)};d(-90,-10,"#f6e2ac",.02),d(-90,-11,"#1fb4d6",.03).material.color.set(n?"#3f97b5":"#1fb4d6"),d(-90,-21,"#f6e2ac",.04),d(-90,-22,o.land,.05);let u=[];for(let S=0;S<26;S++)u.push([P.box(.7+l()*.9,.02,.07),"#e2fbff",[(l()-.5)*50,.05,-12-l()*8]]);r.add(Kt(u,0));let p=[],x=[];for(let[S,v,T]of[[-5.5,-2.5,1.2],[5.6,-3.5,1.3],[-7.5,3.5,1],[7.6,2.4,1.1],[-4.6,-7,1],[4.2,-8,.9],[-10,-4,1.4],[11,-6,1.4],[-9,9,1.1],[9.5,8,1.2],[6.6,6.3,.8],[-6.2,6.8,.85]]){let y=["#2f7a4b","#3b8a4a","#4d8f3c"][Math.floor(l()*3)];p.push(...e?dp(S,v,T*1.12,S<0!=v>5,l):Sp(S,v,T,y))}for(let S=0;S<90;S++){let v=l()*6.28,T=3.4+l()*11,y=Math.cos(v)*T,g=Math.sin(v)*T,b=.5+l()*.7;if(!(Math.abs(y-Math.sin((g-1.8)*.22)*1.1)<1.3&&g>0||Math.abs(y)<2.4&&g>4||g<-9))if(S%3)for(let C=-1;C<2;C++)p.push([P.cone(.05,.3,5),C?"#4d8f3c":"#62a84a",[y+C*.07*b,.13*b,g],[0,0,-C*.35],b]);else{let C=["#ffffff","#ffd21f","#ff8fb0"][S%9/3|0];p.push([P.cyl(.012,.012,.2,5),"#4d8f3c",[y,.1,g]],[P.ball(.06,8,6),C,[y,.22,g],[0,0,0],[1,.7,1]],[P.ball(.028,6,5),"#e08a00",[y,.25,g+.02]])}}for(let[S,v,T]of[[1.9,4.4,.2],[-2.2,3.4,.16],[3.4,8,.24],[-3.1,7.4,.2],[2.6,9.6,.13]])p.push([new ss(1,0),"#c3bcab",[S,T*.4,v],[S,v,0],[T*1.2,T*.8,T]]);for(let S of[-1,1])for(let v=0;v<6;v++)p.push([P.ext([[-.13,0],[.13,0],[.13,.62],[0,.78],[-.13,.62]],.07),"#fff3da",[S*(1.7+v*.42),0,3.6],[0,0,(l()-.5)*.1]]);for(let S of[-1,1])p.push([P.box(2.6,.09,.05),"#ead9b4",[S*2.75,.42,3.54]]);r.add(Kt(p));for(let[S,v,T,y]of[[-8.6,-5.5,.35,.95],[8.8,-6,-.4,1],[-12.5,1.5,1,.9],[13,1,-1,.95]]){let g=Kt(Rp(i,s));g.position.set(S,0,v),g.rotation.y=T,g.scale.setScalar(y),e&&g.add(fu(hi/2,Ti)),r.add(g)}e&&r.add(r.yard=xp());let m=-9;for(let[S,v]of[[-4.2,3.4],[-1.2,3],[2.2,3.2],[5.2,3.6]])x.push(...gc(i,S-14,m,v),...gc(i,S+15,m,v));for(let S of[-13.5,15.5]){x.push([P.box(9.6,2.1,.7),"#e2dac6",[S,1.05,m]]);for(let v=0;v<12;v++)x.push([P.box(.42,.4,.72),"#d0c7b1",[S-4.4+v*.8,2.25,m]]);x.push(...Tp(i,S-4.7,5.6,m),...Tp(i,S+4.8,5.8,m))}let _=i==="a"?"b":"a";for(let S=0;S<9;S++){let v=-34+S*8.5+l()*2;x.push([P.box(3.6,1.7,2.4),xc,[v,.85,-26]],[Ap(4.2,3,1.4),o.main,[v,1.7,-26]]),S%2&&x.push(...Sp(v+3.6,-25,1.5,"#3b8a4a"))}x.push(...gc(_,-3,-30,5,1.3),...gc(_,3,-30,5,1.3),[P.box(7,4,1),"#e2dac6",[0,2,-30]]),r.add(Kt(x,.9));let M=r.boat=Kt([[P.ext([[-1.5,.5],[1.5,.5],[1,-.05],[-1,-.05]],.8,.05),"#8a5632",[0,.05,0]],[P.box(2.7,.1,.95),"#c58a52",[0,.55,0]],[P.cyl(.06,.06,2.4,8),"#5f3d25",[0,1.6,0]],[P.ext([[.1,.75],[1.35,.85],[.1,2.6]],.05),"#ffffff",[0,.1,0]],[P.ext([[-.1,.75],[-.9,.85],[-.1,2.2]],.05),a.light,[0,.1,0]]]);return M.position.set(5,.02,-15.5),r.add(M),r}function Pp(i,t,e){let n=Be[i],s=new te,r=[],a=Ga[t];for(let u=0;u<14;u++)r.push([P.box(.44,.08,4.6),u%2?"#d39a5f":"#c98f56",[-2.86+u*.44,-.04,.6]]);r.push([P.box(6.4,4.4,.16),"#fbeccb",[0,2.2,-1.72]],[P.box(6.4,.75,.06),n.light,[0,.375,-1.62]],[P.box(6.4,.09,.1),"#fff7e6",[0,.79,-1.61]],[P.box(6.4,.12,.1),"#a5673a",[0,.06,-1.6]]);for(let u of[-1,1])r.push([P.box(.16,4.4,4.6),"#f3dfb6",[u*3.1,2.2,.55]],[P.box(.06,.75,4.6),n.mid,[u*3,.375,.55]]);s.add(Kt(r));{let u=Kt([0,1,2,3].map(p=>[P.box(.2,.22,4.6),"#b57a42",[-2.4+p*1.6,3.05,.5]]));u.castShadow=!1,s.add(u)}let o=1.55,l=1.62,c=new te;c.add(new Wt(new $e(1.15,.98),new ye({color:new Et(a.top).lerp(new Et(a.hor),.45)})));let h=(u,p,x,m,_=1)=>{let M=new Wt(new An(x,26),new ye({color:m}));M.position.set(u,p,.004),M.scale.x=_,c.add(M)};if(a.disc&&h(-.28,.2,.14,a.disc),a.star)for(let[u,p]of[[.1,.3],[.35,.15],[.22,-.02],[-.05,.05],[-.42,-.05]])h(u,p,.018,"#fff6c8");if(a.wet)for(let u=0;u<3;u++)h(-.35+u*.35,.33,.2,a.cloud,1.4);{let u=new Wt(new $e(1.15,.2),new ye({color:new Et(n.land).multiply(new Et(a.amb))}));u.position.set(0,-.39,.005),c.add(u)}c.position.set(o,l,-1.62),s.add(c),s.add(Kt([[P.box(1.4,.13,.14),"#fffaf0",[o,l+.54,-1.6]],[P.box(1.56,.13,.24),"#c98f56",[o,l-.55,-1.56]],[P.box(.13,1.1,.14),"#fffaf0",[o-.63,l,-1.6]],[P.box(.13,1.1,.14),"#fffaf0",[o+.63,l,-1.6]],[P.box(.07,1,.1),"#fffaf0",[o,l,-1.6]],[P.box(1.2,.07,.1),"#fffaf0",[o,l,-1.6]]]));let f=(u,p,x,m,_=0)=>Va(x).map(M=>{let S=K(...M[2]).multiplyScalar(1).applyAxisAngle(K(0,1,0),m);return[M[0],M[1],[S.x+u,S.y+_+x/2,S.z+p],[0,m,0]]});if(e)return s;let d=[...f(-2.45,-1.05,.82,.12),...f(-2.42,-1.1,.58,-.25,.82),...f(2.5,-1,.7,-.15)];for(let u=0;u<2;u++)for(let p=0;p<3-u;p++)d.push([P.ball(1,16,12),u?"#d8c08a":"#cbb27a",[2.05+p*.42+u*.2-.1,.14+u*.22,.15],[0,.1*p,0],[.27,.14,.2]]);return s.add(Kt(d)),s}var Va=i=>{let t=[[P.box(i*.94,i*.94,i*.94),"#d9a566",[0,0,0]]],e="#b57a42",n=i*.47,s=i*.13;for(let r of[-1,1])for(let a of[-1,1])t.push([P.box(i,s,s),e,[0,r*n,a*n]],[P.box(s,i,s),e,[r*n,0,a*n]],[P.box(s,s,i),e,[r*n,a*n,0]]);return t},yc=()=>{let i=new te;i.add(Kt([[P.cyl(.014,.014,.5,6),"#4a3b32",[0,-.25,0]],[P.cone(.24,.2,22),"#44532c",[0,-.52,0]]]));let t=ys(P.ball(.09,14,10),new ye({color:new Et("#fff3b0").multiplyScalar(2)}),.8);return t.castShadow=!1,t.position.y=-.64,i.add(t),i},Lp=i=>{let t=Ga[i];return ci.fogC.value.set(t.hor),ci.fn.value.set(26,95),t};var Ha=new le,Dp=new Re,Iv=new Ne,gu=Math.PI;function Np(){let t=new qn(new Nn(.01,.62,.01),new ye({color:"#e6f3ff",transparent:!0,opacity:.55,depthWrite:!1}),520),e=new qn(new ha(.72,1,18).rotateX(-gu/2),new ye({color:"#e8f6ff",transparent:!0,opacity:.6,depthWrite:!1}),110),n=bn(3),s=Array.from({length:520},()=>[n(),n(),n(),n()]),r=new te;t.frustumCulled=e.frustumCulled=!1,r.add(t,e);let a=(o,l)=>(o%l+l)%l;return r.draw=(o,l)=>{Dp.setFromEuler(Iv.set(0,0,-.16)),s.forEach((c,h)=>{let f=a(c[1]*11-o*(15+c[3]*4),11),d=a(c[0]*15-o*2-l.x+7.5,15)-7.5+l.x,u=a(c[2]*13-l.z+6.5,13)-6.5+l.z,p=.6+c[3]*.7;if(Ha.compose(K(d,f-5.5+Math.max(5.4,l.y),u),Dp,K(p,p,p)),t.setMatrixAt(h,Ha),h<110){let x=o*2.4+c[3]*9,m=a(x,1),_=Math.floor(x)*1.7;Ha.makeScale(.03+.15*m,1,.03+.15*m).setPosition(a(c[0]*97+_*3.1,11)-5.5+l.x,.03,a(c[2]*91+_*2.3,9)-4.5+l.z),m>.85&&Ha.makeScale(0,0,0),e.setMatrixAt(h,Ha)}}),t.instanceMatrix.needsUpdate=e.instanceMatrix.needsUpdate=!0},r}var gr,Wa,_u=()=>{if(gr)return;let i=bn(91),t=new Uint8Array(65536).map(()=>i()*256),e=new Uint8Array(262144).map(()=>i()*256);gr=new Xn(t,256,256,gs),Wa=new Ks(e,64,64,64),Wa.format=gs,Wa.wrapR=xi;for(let n of[gr,Wa])n.wrapS=n.wrapT=xi,n.minFilter=n.magFilter=ke,n.unpackAlignment=1,n.needsUpdate=!0},xu=`uniform sampler2D noise;float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(noise,(i+f+.5)/256.).r;}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec3 ramp(float t){t=max(t,0.);return vec3(2.5*smoothstep(.03,.8,t),1.75*pow(smoothstep(.1,1.2,t),1.55),1.3*pow(smoothstep(.55,1.75,t),1.5));}
`,Pv=`in vec4 iA,iB,iC,iD;out vec2 p;flat out vec4 B,C,D;out float vz;flat out float R;
void main(){vec2 q=position.xy;p=q;B=iB;C=iC;D=iD;R=iA.w;vec4 v=viewMatrix*vec4(iA.xyz,1.);
 if(iB.y>1.5){vec4 w=viewMatrix*vec4(iD.xyz,1.);vec2 d=v.xy/max(.1,-v.z)-w.xy/max(.1,-w.z);d=length(d)>1e-5?normalize(d):vec2(0,1);v=mix(w,v,q.x*.5+.5);v.xy+=(d*q.x+vec2(-d.y,d.x)*q.y)*R;}
 else v.xy+=q*R*vec2(iC.w,1.);
 vz=-v.z;gl_Position=projectionMatrix*v;}`,Lv=`precision highp sampler3D;uniform sampler3D vol;uniform sampler2D depth;uniform vec2 res;uniform vec3 nf,L,amb,sunc;uniform float time;uniform int steps;in vec2 p;flat in vec4 B,C,D;in float vz;flat in float R;out vec4 o;
${xu}float n3(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(vol,(i+f+.5)/64.).r;}
/* kh\xF3i cu\u1ED9n nh\u01B0 b\xF4ng c\u1EA3i: ch\u1ED7 ph\u1ED3ng tr\xF2n, khe h\u1EB9p v\xE0 s\xE2u */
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
 float f=al*smoothstep(.25,1.3,vz/max(R,.4))*(1.-smoothstep(.55,1.,u));o=vec4(c*f,(1.-T)*f);}`,pu=620,mu=class{constructor(){_u();let t=this.g=new Ma;t.setAttribute("position",new Yt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,2,1,3]),this.b=new ba(new Float32Array(pu*16),16,1),this.b.setUsage(zh),["iA","iB","iC","iD"].forEach((n,s)=>t.setAttribute(n,new Di(this.b,4,s*4))),this.u={vol:{value:Wa},noise:{value:gr},depth:{value:null},res:{value:new nt},nf:{value:K()},L:{value:K()},amb:{value:K()},sunc:{value:K()},time:{value:0},steps:{value:18}};let e=this.m=new Wt(t,new Ye({glslVersion:_s,uniforms:this.u,vertexShader:Pv,fragmentShader:Lv,transparent:!0,depthTest:!1,depthWrite:!1,blending:hs,blendSrc:fs,blendDst:zi,blendSrcAlpha:fs,blendDstAlpha:zi}));e.frustumCulled=!1,this.w=new Li,this.w.add(e)}fill(t,e){let n=e.matrixWorldInverse.elements,s=r=>r[5]>2.5?1e3:n[2]*r[0]+n[6]*r[1]+n[10]*r[2];for(let r of t)r.z=s(r);t.sort((r,a)=>r.z-a.z),t.length>pu&&t.splice(0,t.length-pu),t.forEach((r,a)=>this.b.array.set(r,a*16)),this.b.needsUpdate=!0,this.g.instanceCount=t.length,this.m.visible=t.length>0}},_r=[.86,.74,.57],Hi=[.5,.46,.46],Ss=[.95,.96,1],wi=(i,t,e,n,s,r,a={})=>[i,t,e,n,0,1,s,r,a.heat||0,a.al==null?1:a.al,a.glow||0,a.wide||1,...a.c||_r,a.den||9],Xa=(i,t,e,n,s,r=1,a=1.15,o=.62)=>[i,t+n*.9,e,n,0,0,0,s,a,r,0,o,0,0,0,0],Up=(i,t,e,n,s=1,r=1.5)=>[i.x,i.y,i.z,e,0,2,0,n,r,s,0,1,t.x,t.y,t.z,0],xr=(i,t,e,n,s)=>[i.x,i.y,i.z,e,0,3,0,0,n,s,0,1,t.x,t.y,t.z,0];function Fp(i){let t=bn(77),e=[],n=(c,h)=>{for(let f=0;f<c;f++)e.push({sd:t()*7+.3,...h(f)})},s=(c=t()*6.283,h=t())=>{let f=Math.sqrt(1-h*h);return K(Math.cos(c)*f,h,Math.sin(c)*f)};n(13,c=>{let h=s(c*2.4,.1+.85*t());return{t0:t()*.05,life:1.5+t()*.7,p:K(h.x*.6,.9+h.y*.6,h.z*.6),v:h.multiplyScalar(4.5+t()*4.5),drag:3.1,rise:.75,r0:.9,r1:1.7+t()*.7,heat:1.35,c:Hi,glow:.5}}),n(9,c=>{let h=s(c*2.4+1,.2+.7*t());return{t0:.1+t()*.22,life:1+t()*.5,p:K(h.x*1.2,.8+t(),h.z*.9),v:h.multiplyScalar(5+t()*4),drag:3.4,rise:1.2,r0:.4,r1:1+t()*.5,heat:1.5,c:Hi,glow:.6}}),n(12,c=>({t0:.16+c*.075,life:2.9+t()*.5,p:K((t()-.5)*.5,.5,(t()-.5)*.4),v:K(0,1.2+c*.62,0),drag:1.15,rise:.4,r0:.7,r1:1.05+t()*.3,heat:1.15,c:Hi,glow:.8})),n(10,c=>{let h=c/10*6.283;return{t0:.24+t()*.08,life:2.5+t()*.5,p:K(Math.cos(h)*.5,1.6,Math.sin(h)*.5),v:K(Math.cos(h)*1.9,6.6+t()*.7,Math.sin(h)*1.9),drag:1.3,rise:.4,r0:.8,r1:1.5+t()*.45,heat:1.25,c:Hi,glow:.7}}),n(24,c=>{let h=c/24*6.283+t()*.15;return{t0:.03,life:2+t()*.7,p:K(Math.cos(h)*1.6,.3,Math.sin(h)*1.3),v:K(Math.cos(h)*(9+t()*5),.5,Math.sin(h)*(7.5+t()*4)),drag:2.5,rise:.28,r0:.5,r1:1.15+t()*.6,c:_r,glow:.28,den:6.5}}),n(9,()=>({t0:.5+t()*.3,life:2.8,p:K((t()-.5)*5,.5,(t()-.5)*3),v:K((t()-.5)*1.4,.8,.4),drag:.8,rise:.25,r0:.9,r1:1.9,c:_r,glow:.4,den:4,al:.8}));for(let c=0;c<11;c++){let h=c*2.4+t(),f=s(h,.45+t()*.45),d=f.clone().multiplyScalar(9+t()*5);for(let u=0;u<7;u++){let p=.06+u*.085,x=(1-Math.exp(-.7*p))/.7;e.push({sd:t()*7,t0:p,life:.55+t()*.45,p:K(d.x*x,1+d.y*x-4*p*p,d.z*x),v:K(),drag:1,rise:.15,r0:.2,r1:.52-u*.03,heat:u>4?1.3:.75,c:Hi,glow:.3})}}for(let[c,h,f]of[[-1.45,-.4,1.05],[-.9,-.8,1.3],[-.4,.4,.75],[.35,-.9,1.5],[.85,-.3,1.05],[1.55,-.6,1.3],[1.9,.3,.8],[-1.9,.5,.7],[0,-.3,1],[-2.4,-.9,.8]])e.push({fl:1,x:c,z:h,a:f*.92,sd:t()*9,t0:.45+t()*.4});for(let[c,h,f]of[[-.5,-.9,1],[1.5,-.8,.85]])n(11,d=>({loop:3.3,t0:.9+d/11*3.3,life:3.3,p:K(c,1.1,h),v:K(.5+t()*.25,1.75,-.12),drag:.06,rise:.05,r0:.36*f,r1:1.35*f,heat:.72,c:[.27,.25,.27],glow:.55,den:7,al:.9,sm:1}));for(let[c,h,f]of i||[]){n(7,d=>{let u=s(d*2.4,.15+.8*t());return{real:c,t0:t()*.05,life:1.2+t()*.5,p:K(h,.4,f),v:u.multiplyScalar(2.6+t()*2.6),drag:3,rise:.9,r0:.45,r1:.95+t()*.4,heat:1.35,c:Hi,glow:.5}}),n(10,d=>({real:c,t0:.02,life:1.2+t()*.4,p:K(h,.2,f),v:K(Math.cos(d*.63)*5.5,.4,Math.sin(d*.63)*5),drag:3,rise:.3,r0:.3,r1:.75,c:_r,glow:.3,den:6}));for(let d=0;d<2;d++)e.push({fl:1,real:c,x:h+d*.5-.25,z:f,a:.5,sd:t()*9,t0:.3})}let r=[],a=(c,h,f,d,u,p)=>{for(let x=0;x<c;x++)r.push({real:u,o:K(h,f,d),v:s(t()*6.283,t()*1.05-.05).multiplyScalar((6+t()*15)*p),l:.6+t()*1.5,w:(.014+t()*.022)*(p>.8?1:.8),t0:t()*.05})};a(130,0,1,0,null,1);for(let[c,h,f]of i||[])a(26,h,.4,f,c,.55);let o=Array.from({length:44},()=>[t(),t(),t(),t()]),l=(c,h,f)=>{let d=(1-Math.exp(-1.5*h))/1.5;return f.set(c.o.x+c.v.x*d,Math.max(.04,c.o.y+c.v.y*d-3.4*h*h),c.o.z+c.v.z*d)};return(c,h,f)=>{let d=[];for(let u of e){let p=(u.real!=null?c-u.real:f?h:-1)-u.t0;if(p<0||u.real!=null&&f)continue;if(u.fl){let S=be(Ze(p/.5));d.push(Xa(u.x,.05,u.z,u.a*(.7+.3*S)*(1+.08*Math.sin(c*9+u.sd)),u.sd,S));continue}if(u.loop&&(p%=u.loop),p>u.life)continue;let x=p/u.life,m=(1-Math.exp(-u.drag*p))/u.drag,_=u.al==null?1:u.al;u.sm&&(_*=Ze(p/.35));let M=u.heat?u.sm?u.heat*Math.max(0,1-x*4):u.heat:0;d.push(wi(u.p.x+u.v.x*m,Math.max(.1,u.p.y+u.v.y*m+u.rise*p),u.p.z+u.v.z*m,ot(u.r0,u.r1,1-Math.exp(-4*x))*(1+.15*x),x,u.sd,{heat:M,al:_,c:u.c,den:u.den,glow:(u.glow||0)*(u.sm?Math.max(0,1-x*2.2):Math.exp(-p*1.3))}))}for(let u of r){let p=(u.real!=null?c-u.real:f?h:-1)-u.t0;if(p<.01||p>u.l||u.real!=null&&f)continue;let x=p/u.l,m=l(u,p,K()),_=l(u,Math.max(0,p-.035-.02*(1-x)),K());d.push(xr(m,_,u.w,1.9*(1-x)+.25,2.2*(1-x*x)))}return f&&h>.5&&o.forEach(([u,p,x,m])=>{let _=1.8+p*1.6,M=(h+u*_)%_/_,S=(x-.5)*4.4+Math.sin(c*2+u*20)*.25+M*.9,v=.3+M*(3+m*2.6),T=(m-.5)*2+Math.cos(c*1.7+x*20)*.2;d.push(xr(K(S,v,T),K(S-.02,v-.06,T),.014+p*.014,1.1*(1-M)+.3,2*Math.sin(M*gu)*Ze((h-.5)*2)))}),d}}function Op(){_u();let i=new Wt(new $e(13,10).rotateX(-gu/2),new Ye({glslVersion:_s,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{noise:{value:gr},k:{value:0},hot:{value:0},time:{value:0}},vertexShader:"out vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float k,hot,time;in vec2 p;out vec4 o;${xu}void main(){float r=length(p)/max(k,.01),n=fbm(p*5.),m=fbm(p*13.+4.),a=smoothstep(1.,.35,r+(n-.5)*.9+(m-.5)*.35)*.88;vec2 q=p*8.;q+=(vec2(vn(q*.7),vn(q*.7+9.))-.5)*1.6;float c=pow(1.-abs(vn(q)*2.-1.),11.)+.5*pow(1.-abs(vn(q*2.1+5.)*2.-1.),13.);float g=c*smoothstep(.62,.1,r)*hot*(.75+.5*vn(p*4.+time*1.5));vec3 d=mix(vec3(.05,.035,.03),vec3(.13,.09,.07),m);o=vec4(d*(1.-g)+vec3(3.2,.75,.08)*g,max(a,min(1.,g)));}`}));return i.position.y=.045,i.renderOrder=2,i}var Dv="out vec2 uv0;void main(){uv0=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",bs=(i,t)=>new Ye({glslVersion:_s,uniforms:t,vertexShader:Dv,fragmentShader:`in vec2 uv0;out vec4 o;
`+i,depthTest:!1,depthWrite:!1}),pn=()=>({value:null}),vr=class{constructor(t){this.R=t,_u();let e={type:un,depthBuffer:!1};this.S=new qe(4,4,{type:un,samples:4,depthTexture:new Yn(4,4)}),this.F=new qe(4,4,e),this.B=Array.from({length:6},()=>new qe(4,4,e)),this.A=new qe(4,4,e),this.D=new qe(4,4,e),this.G=new qe(4,4,e),this.lens={focus:5,blur:0,ao:1,ray:new O},this.fire=new mu,this.q=0,this.shock=new ge,this.cam=new os;let n=new _e;n.setAttribute("position",new Yt([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new Wt(n),this.quad.frustumCulled=!1,this.w=new Li,this.w.add(this.quad),this.bright=bs("uniform sampler2D s,f;void main(){vec3 a=max(texture(s,uv0).rgb-1.3,0.)*1.3,F=texture(f,uv0).rgb;o=vec4(min(a,2.5)+max(F-.62,0.)*smoothstep(.35,.95,F.r-F.b),max(texture(f,uv0).r-1.4*texture(f,uv0).b-.3,0.));}",{s:pn(),f:pn()}),this.down=bs("uniform sampler2D t;uniform vec2 px;void main(){o=(texture(t,uv0)*4.+texture(t,uv0+px)+texture(t,uv0-px)+texture(t,uv0+vec2(px.x,-px.y))+texture(t,uv0+vec2(-px.x,px.y)))/8.;}",{t:pn(),px:{value:new nt}}),this.up=bs("uniform sampler2D t;uniform vec2 px;void main(){o=(texture(t,uv0+vec2(-px.x*2.,0))+texture(t,uv0+vec2(px.x*2.,0))+texture(t,uv0+vec2(0,px.y*2.))+texture(t,uv0-vec2(0,px.y*2.))+2.*(texture(t,uv0+px)+texture(t,uv0-px)+texture(t,uv0+vec2(px.x,-px.y))+texture(t,uv0+vec2(-px.x,px.y))))/12.;}",{t:pn(),px:{value:new nt}}),Object.assign(this.up,{transparent:!0,blending:hs,blendSrc:fs,blendDst:fs}),this.shade=bs(`uniform sampler2D depth;uniform vec2 nf,tn,res;uniform vec3 lens;uniform int taps;float Z(vec2 p){return nf.x*nf.y/(nf.y-texture(depth,p).r*(nf.y-nf.x));}
vec3 P(vec2 p){float z=Z(p);return vec3((p*2.-1.)*tn*z,-z);}
void main(){vec2 e=1./res;vec3 p=P(uv0),l=P(uv0-vec2(e.x,0)),r=P(uv0+vec2(e.x,0)),d=P(uv0-vec2(0,e.y)),t=P(uv0+vec2(0,e.y));vec3 dx=abs(l.z-p.z)<abs(r.z-p.z)?p-l:r-p,dy=abs(d.z-p.z)<abs(t.z-p.z)?p-d:t-p,n=normalize(cross(dx,dy));float z=-p.z,rad=clamp(.5/(z*tn.y*2.),.004,.12),s=0.,a0=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;
 for(int i=0;i<taps;i++){float k=(float(i)+.5)/float(taps),a=a0+float(i)*2.4;vec2 q=uv0+vec2(cos(a)*res.y/res.x,sin(a))*rad*sqrt(k);vec3 v=P(q)-p;float m=dot(v,v);s+=max(0.,dot(v,n)-.012*z*.4-.01)/(m+.02)*smoothstep(1.1,.2,m);}
 float c=clamp((z-lens.x)/max(lens.x,1.)-.12,0.,1.);c=max(c,clamp((lens.x-z)/lens.x-.35,0.,1.)*1.2);o=vec4(max(0.,1.-s*lens.z*1.5/float(taps)*.42)*step(z,90.)+step(90.,z),min(1.,c*lens.y),0.,1.);}`,{depth:pn(),nf:{value:new nt},tn:{value:new nt},res:{value:new nt},lens:{value:K()},taps:{value:12}}),this.bokeh=bs("uniform sampler2D s,a;uniform float asp;void main(){float c=texture(a,uv0).g;vec4 m=vec4(texture(s,uv0).rgb,1.)*.05;for(int i=0;i<26;i++){float k=sqrt((float(i)+.5)/26.),t=float(i)*2.4;vec2 q=uv0+vec2(cos(t)/asp,sin(t))*k*.017*max(c,.35);float w=smoothstep(.02,.3,texture(a,q).g)+.002;vec3 v=min(texture(s,q).rgb,3.);w*=1.+dot(v,vec3(.5));m+=vec4(v*w,w);}o=vec4(m.rgb/m.a,1.);}",{s:pn(),a:pn(),asp:{value:1}}),this.beam=bs("uniform sampler2D t;uniform vec3 ray;void main(){vec2 d=(ray.xy-uv0)/36.;vec2 p=uv0+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec3 c=vec3(0);float w=1.;for(int i=0;i<34;i++){c+=min(texture(t,p).rgb,3.)*w;w*=.955;p+=d;}o=vec4(c/34.*ray.z,1.);}",{t:pn(),ray:{value:K()}}),this.last=bs(`uniform sampler2D s,f,b,hot,ao,dof,beam,depth;uniform vec2 px,nf,lens;uniform float asp,time,vig,ray;uniform vec4 shock;${xu}vec3 disp(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));}
void main(){vec2 d=(uv0-shock.xy)*vec2(asp,1.),off=vec2(0);float l=length(d)+1e-4,w=shock.z*.1+.012,q=(l-shock.z)/w,g=exp(-q*q)*shock.w;off-=d/l*g*.045/vec2(asp,1.);
 float h=min(texture(hot,uv0-vec2(0,.05)).a*1.5,1.);off+=(vec2(vn(uv0*vec2(asp,1.)*46.-vec2(0,time*7.)),vn(uv0*vec2(asp,1.)*46.+vec2(90,-time*6.)))-.5)*h*.0085;
 vec2 A=(texture(ao,uv0+off+px*vec2(1,.4)).rg+texture(ao,uv0+off+px*vec2(-1,-.4)).rg+texture(ao,uv0+off+px*vec2(.4,-1)).rg+texture(ao,uv0+off+px*vec2(-.4,1)).rg)*.25;vec3 c=vec3(texture(s,uv0+off*1.45).r,texture(s,uv0+off).g,texture(s,uv0+off*.55).b);float z=nf.x*nf.y/(nf.y-texture(depth,uv0+off).r*(nf.y-nf.x)),cc=max(clamp((z-lens.x)/max(lens.x,1.)-.12,0.,1.),clamp((lens.x-z)/lens.x-.35,0.,1.)*1.2)*lens.y;c=mix(c,texture(dof,uv0+off).rgb,smoothstep(.03,.3,cc));c*=mix(vec3(.3,.22,.34),vec3(1),clamp(A.r,0.,1.));c=c/(1.+max(max(c.r,max(c.g,c.b))-.8,0.)*.55);c=disp(c);vec4 F=texture(f,uv0+off*.5);vec3 bl=1.-exp(-texture(b,uv0).rgb*.27);
 c=(1.-exp(-F.rgb*1.15))+c*(1.-F.a)+bl*(1.-.5*F.a)+vec3(1.,.93,.78)*exp(-q*q*6.)*shock.w*.22;c+=(1.-exp(-texture(beam,uv0).rgb*ray))*(1.-.6*c);c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.16);vec2 v=uv0-.5;c*=1.-vig*dot(v,v);o=vec4(c+(vn(gl_FragCoord.xy*1.37)-.5)/255.,1.);}`,{s:pn(),f:pn(),b:pn(),hot:pn(),ao:pn(),depth:pn(),nf:{value:new nt},lens:{value:new nt},dof:pn(),beam:pn(),px:{value:new nt},ray:{value:0},noise:{value:gr},asp:{value:1},time:{value:0},vig:{value:.38},shock:{value:this.shock}})}size(t,e){this.W=t,this.H=e,this.S.setSize(t,e);let n=[1,.72,.5][this.q]*Math.min(.5,1e3/t),s=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));this.F.setSize(s,r);let a=Math.max(2,t>>1),o=Math.max(2,e>>1);this.A.setSize(a,o),this.D.setSize(a,o),this.G.setSize(Math.max(2,t>>2),Math.max(2,e>>2)),this.shade.uniforms.taps.value=[14,9,6][this.q],this.B.forEach((l,c)=>l.setSize(Math.max(2,s>>c+1),Math.max(2,r>>c+1))),this.fire.u.steps.value=[20,15,11][this.q]}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.w,this.cam)}draw(t,e,n,s,r){let a=this.R,o=this.fire,l=o.u;a.setRenderTarget(this.S),a.render(t,e),o.fill(n,e),l.depth.value=this.S.depthTexture,l.res.value.set(this.F.width,this.F.height),l.nf.value.set(e.near,e.far,0),l.time.value=s;let c=a.getClearColor(new Et),h=a.getClearAlpha();a.setClearColor(0,0),a.setRenderTarget(this.F),a.render(o.w,e),a.setClearColor(c,h);let f=this.lens,d=this.shade.uniforms,u=Math.tan(e.fov*Math.PI/360),p=this.last.uniforms;if(d.depth.value=this.S.depthTexture,d.nf.value.set(e.near,e.far),d.tn.value.set(u*e.aspect,u),d.res.value.set(this.A.width,this.A.height),d.lens.value.set(f.focus,f.blur,f.ao),this.pass(this.shade,this.A),f.blur>.02&&this.q<2){let m=this.bokeh.uniforms;m.s.value=this.S.texture,m.a.value=this.A.texture,m.asp.value=e.aspect,this.pass(this.bokeh,this.D)}this.bright.uniforms.s.value=this.S.texture,this.bright.uniforms.f.value=this.F.texture,this.pass(this.bright,this.B[0]);let x=(m,_)=>{m.uniforms.t.value=_.texture,m.uniforms.px.value.set(.5/_.width,.5/_.height)};for(let m=1;m<6;m++)x(this.down,this.B[m-1]),this.pass(this.down,this.B[m]);f.ray.z>.01&&(this.beam.uniforms.t.value=this.B[1].texture,this.beam.uniforms.ray.value.copy(f.ray),this.pass(this.beam,this.G)),a.autoClear=!1;for(let m=5;m>0;m--)x(this.up,this.B[m]),this.pass(this.up,this.B[m-1]);a.autoClear=!0,p.depth.value=this.S.depthTexture,p.nf.value.copy(d.nf.value),p.lens.value.set(f.focus,f.blur),p.ao.value=this.A.texture,p.dof.value=f.blur>.02&&this.q<2?this.D.texture:this.S.texture,p.beam.value=this.G.texture,p.ray.value=f.ray.z>.01?1:0,p.px.value.set(1/this.A.width,1/this.A.height),p.s.value=this.S.texture,p.f.value=this.F.texture,p.b.value=this.B[0].texture,p.hot.value=this.B[2].texture,p.asp.value=e.aspect,p.time.value=s,a.setViewport(...r),a.setScissor(...r),a.setScissorTest(!0),this.pass(this.last,null),a.setScissorTest(!1)}dispose(){this.S.depthTexture.dispose(),[this.S,this.F,this.A,this.D,this.G,...this.B].forEach(t=>t.dispose())}};var vu=[{skin:"#ffd3a6",hair:"#4a2f22"},{skin:"#f8c493",hair:"#1f1b20"},{skin:"#ecb284",hair:"#2d2019"},{skin:"#ffdcb6",hair:"#7a4a28"}],Nv="#57693a",$n="#ffd21f",Mc=(i=1)=>{let e=[];for(let s=0;s<5;s++){let r=s/5*6.283;e.push([P.cone(.075,.17,4),$n,[Math.sin(r)*.16,.15,Math.cos(r)*.16],[0,r,0]],[P.ball(.03,10,8),"#fff3b8",[Math.sin(r)*.165,.245,Math.cos(r)*.165]],[P.ball(.026,10,8),s%2?"#e2352f":"#2f7bff",[Math.sin(r+.63)*.205,.045,Math.cos(r+.63)*.205]])}let n=Kt([[P.cyl(.2,.19,.11,24),$n,[0,.05,0]],[P.cyl(.205,.205,.025,24),"#e0a800",[0,.005,0]],...e]);return n.scale.setScalar(i),n},yu=(i,t)=>t?yp(i):Kt([[new rn(.405,30,14,0,6.2832,0,1.5),Nv,[0,0,0],[0,0,0],[1.05,.93,1.05]],[P.tor(.415,.034),"#44532c",[0,.03,0],[Math.PI/2,0,0],[1.04,1.04,1]],[P.cyl(.405,.422,.06,30,1),Be[i].main,[0,.1,0],[0,0,0],[1.045,1,1.045]],[P.cyl(.4,.1,.02,28),"#39452c",[0,.035,0]],[P.ext(P.star(5,.072),.02,.006),$n,[0,.2,.383],[-.42,0,0]]],1,!0);function Uv(i,t,e){i.clearRect(0,0,512,400),i.lineCap=i.lineJoin="round",i.strokeStyle=i.fillStyle=Bt;let l=(u,p,x,m,_,M)=>{i.beginPath(),i.ellipse(u,p,x,m,0,0,7),_&&(i.fillStyle=_,i.fill()),M&&i.stroke()},c=(...u)=>{i.beginPath(),u.forEach((p,x)=>p.length>2?i.quadraticCurveTo(...p):i[x?"lineTo":"moveTo"](...p)),i.stroke()};if(t.gloom){i.globalAlpha=t.gloom*.75,i.strokeStyle="#5a6fb5",i.lineWidth=6;for(let u=0;u<6;u++)c([284+u*17,78],[284+u*17,118+u%2*18]);i.globalAlpha=1,i.strokeStyle=Bt}i.globalAlpha=t.blush==null?.6:t.blush;for(let u of[-1,1])l(256+u*138,238,34,21,"#ff8f80");if(i.globalAlpha=1,t.soot){i.globalAlpha=.55;for(let[u,p,x]of[[150,260,42],[345,130,46],[300,290,30],[190,110,30]])l(u,p,x,x*.7,"#3a3232");i.globalAlpha=1}for(let u of[-1,1]){let p=256+u*88,x=(t.px||0)*15,m=-(t.py||0)*15;i.lineWidth=13;let _=t.eye||"dot";if(_==="dot"&&t.lid>.6&&(_="calm"),_==="dot"||_==="cry"){let v=1-(t.lid||0)*.8;l(p+x,178+m,30,45*v,Bt),l(p+x-9,178+m-17*v,12,14*v,"#fff"),l(p+x+11,178+m+17*v,6,7*v,"#fff"),_==="cry"&&(l(p+x,214,25,13,"#a9dcff"),l(p+x-8,212,6,5,"#fff"))}else if(_==="wide")l(p,178,50,60,"#fff",1),l(p+x*1.4,178+m*1.6,13,15,Bt),l(p+x*1.4-4,178+m*1.6-5,4,4,"#fff");else if(_==="shut")i.lineWidth=15,c([p-u*30,152],[p+u*26,178],[p-u*30,204]),i.lineWidth=13,u<0;else if(_==="calm")c([p-34,174],[p,212,p+34,174]);else if(_==="happy")c([p-34,194],[p,144,p+34,194]);else if(_==="dizzy"){i.lineWidth=9,i.beginPath();for(let v=0;v<40;v++){let T=v*.42+(t.spin||0)*u,y=v*1.15;i[v?"lineTo":"moveTo"](p+Math.cos(T)*y,178+Math.sin(T)*y)}i.stroke()}let M=t.brow||0,S=178-(_==="wide"?84:72)-(t.lift||0)*14;if(i.lineWidth=e.thick?16:11,i.strokeStyle=e.hair,c([p-u*24,S-M*15],[p,S-8,p+u*28,S+M*13]),i.strokeStyle=Bt,t.tear){i.globalAlpha=Math.min(1,t.tear*2),i.lineWidth=5;let v=40+70*t.tear;i.fillStyle="#8fd0ff",i.beginPath(),i.moveTo(p-15,214),i.lineTo(p-20,178+v),i.quadraticCurveTo(p,178+v+28,p+20,178+v),i.lineTo(p+15,214),i.fill(),i.strokeStyle="#4c9fe0",i.stroke(),i.strokeStyle=Bt,i.globalAlpha=1}}let h=268,f=t.mouth||"smile",d=t.m==null?1:t.m;if(i.lineWidth=11,f==="smile")c([226,h-4],[256,h+24,286,h-4]);else if(f==="sad")c([228,h+14],[256,h-16,284,h+14]);else if(f==="flat")c([234,h],[278,h]);else if(f==="wavy")c([212,h],[223,h-16,234,h],[245,h+16,256,h],[267,h-16,278,h],[289,h+16,300,h]);else if(f==="grin")i.beginPath(),i.moveTo(212,h-14),i.quadraticCurveTo(256,h-4,300,h-14),i.quadraticCurveTo(286,h+42,256,h+42),i.quadraticCurveTo(226,h+42,212,h-14),i.fillStyle="#8e1f2c",i.fill(),i.save(),i.clip(),l(256,h+42,30,20,"#ff7b86"),i.fillStyle="#fff",i.fillRect(210,h-20,92,17),i.restore(),i.beginPath(),i.moveTo(212,h-14),i.quadraticCurveTo(256,h-4,300,h-14),i.quadraticCurveTo(286,h+42,256,h+42),i.quadraticCurveTo(226,h+42,212,h-14),i.stroke();else{let u=ot(20,f==="scream"?58:27,d),p=ot(14,f==="scream"?68:32,d),x=h+p*.55,m=()=>{i.beginPath(),f==="scream"?(i.moveTo(256-u*.72,x-p*.8),i.quadraticCurveTo(256,x-p*1.05,256+u*.72,x-p*.8),i.quadraticCurveTo(256+u*1.25,x+p,256,x+p),i.quadraticCurveTo(256-u*1.25,x+p,256-u*.72,x-p*.8)):i.ellipse(256,x,u,p,0,0,7)};i.save(),m(),i.fillStyle="#8e1f2c",i.fill(),i.clip(),l(256,x+p*.95,u*.85,p*.55,"#ff7b86"),f==="scream"&&(i.fillStyle="#fff",i.fillRect(256-u,x-p*1.1,u*2,p*.32)),i.restore(),m(),i.stroke()}if(t.sweat)for(let[u,p,x]of[[428,128,1],[80,160,.75]])i.globalAlpha=Math.min(1,t.sweat),i.lineWidth=6,i.beginPath(),i.moveTo(u,p-30*x),i.quadraticCurveTo(u+26*x,p+10*x,u,p+22*x),i.quadraticCurveTo(u-26*x,p+10*x,u,p-30*x),i.fillStyle="#bfe6ff",i.fill(),i.strokeStyle="#3f8fd0",i.stroke(),i.globalAlpha=1}function Fv(i,t=.366){let e=document.createElement("canvas");e.width=512,e.height=400;let n=e.getContext("2d"),s=new yi(e);s.colorSpace=sn,s.anisotropy=8;let r=new Wt(new rn(t,32,24,Math.PI/2-.95,1.9,.95,1.484),new ye({map:s,transparent:!0,fog:!1})),a="";return r.renderOrder=2,r.express=o=>{let l={};for(let h in o)l[h]=typeof o[h]=="number"?Math.round(o[h]*25)/25:o[h];let c=JSON.stringify(l);c!==a&&(a=c,Uv(n,l,i),s.needsUpdate=!0)},r.express({}),r.tex=s,r}var Ov=(i,t,e)=>{let n=[];if(e){n.push([new rn(.392,26,14,0,6.2832,0,1.32),i.hair,[0,.02,-.03]]),n.push([P.ball(.35,22,14),i.hair,[0,.02,-.085]]);for(let s=0;s<5;s++)n.push([P.cone(.09,.2,8),i.hair,[(s-2)*.125,.17-Math.abs(s-2)*.03,.33-Math.abs(s-2)*.05],[Math.PI+.25,0,(s-2)*.16]])}else{n.push([P.ball(.345,22,14),i.hair,[0,-.01,-.07]]);for(let s of[-1,1])n.push([P.ball(.075,12,8),i.hair,[s*.345,-.03,.06],[0,0,0],[.6,1.5,1]]);for(let s=0;s<3;s++)n.push([P.cone(.075,.15,8),i.hair,[(s-1)*.13+(t%2?.05:-.05),.1,.335],[Math.PI+.2,0,(s-1)*.2]])}return n},kp=(i,t)=>{let e=vu[i%4],n=new te;return n.add(Kt([[P.ball(.36,32,22),e.skin],...[-1,1].map(s=>[P.ball(.07,12,10),e.skin,[s*.355,-.045,0],[0,0,0],[.7,1,1]]),[P.ball(.022,10,8),"#f0a07c",[0,-.075,.362]],...Ov(e,i,t)])),n.children[0].receiveShadow=!1,n.add(n.face=Fv({...e,thick:i===2})),n},Bp=(i,t)=>Kt([[P.cyl(i,i*1.08,1,14),t]],.9),zp=(i,t,e)=>{let n=e.clone().sub(t),s=Math.max(.001,n.length());i.position.copy(t).addScaledVector(n,.5),i.scale.set(1,s,1),i.quaternion.setFromUnitVectors(K(0,1,0),n.divideScalar(s))};function Gp({team:i,leader:t,v:e=0,tet:n}){let s=Be[i],r=vu[e%4],a=new te,o=new te;a.add(o),n?o.add(Kt([[P.lathe([[0,.1],[.2,.1],[.215,.2],[.212,.28],[.195,.37],[.145,.47],[.1,.53],[0,.53]]),s.main],...[-1,1].map(m=>[new yn(.205,.285,.2,14,1,!0,m<0?Math.PI-1.25:-1.25,2.5),s.main,[0,.12,0]]),[P.cyl(.112,.125,.07,24),$n,[0,.515,0]],...[[0,.3,.213],[-.115,.4,.16],[.115,.4,.16],[-.13,.2,.19],[.13,.2,.19],[0,.15,.245]].flatMap(([m,_,M])=>[[P.tor(.034,.009,6.283,16),$n,[m,_,M],[0,m*4,0]],[P.ball(.014,6,5),$n,[m,_,M]]]),[P.ball(.018,8,6),$n,[.055,.46,.145]]],1,!0)):o.add(Kt([[P.lathe([[0,.1],[.15,.1],[.205,.16],[.222,.25],[.2,.37],[.145,.47],[.09,.52],[0,.53]]),s.main],[P.cyl(.226,.228,.06,28),"#6b4427",[0,.235,0]],[P.box(.09,.075,.03),$n,[0,.235,.222]],[P.tor(.115,.052),t?"#fff6e0":s.light,[0,.485,0],[Math.PI/2,0,0]],...t?[-1,1].map(m=>[P.ball(.075,14,8),$n,[m*.185,.435,0],[0,0,0],[1.1,.55,1]]):[[P.box(.25,.27,.13),"#8f8052",[0,.34,-.235]],[P.cyl(.055,.055,.3,14),"#6f6a3e",[0,.5,-.24],[0,0,Math.PI/2]]],...t?[[P.ball(.022,8,6),$n,[0,.4,.19]],[P.ball(.022,8,6),$n,[0,.33,.212]]]:[]])),t&&(a.cape=Kt([[P.cyl(.15,.36,.46,20,1),s.dark,[0,0,0]].map((m,_)=>_?m:new yn(.15,.36,.46,20,3,!0,Math.PI*.56,Math.PI*.88))],1,!0),a.cape.position.set(0,.28,-.03),o.add(a.cape));let l=a.head=kp(e,t||n);l.position.y=.84;let c=new te;c.position.y=.5,l.position.y=.34,c.add(l),o.add(c),a.neck=c;let h=a.hat=t?Mc(1.15):yu(i,n);h.position.y=t?.35:.06,h.rotation.x=t?-.06:-.1,l.add(h);let f=[0,1].map(()=>Bp(.066,s.mid)),d=[0,1].map(()=>Bp(.082,n?"#fff3dd":"#5b6b3f")),u=[0,1].map(()=>Kt([[P.ball(.086,16,12),r.skin]])),p=[0,1].map(()=>Kt([[P.ball(.1,16,12),"#4b3325",[0,0,.03],[0,0,0],[1,.8,1.35]],[P.cyl(.09,.09,.06,16),"#4b3325",[0,.06,0]]])),x=[0,1].map(m=>{let _=Kt([[P.ball(.085,14,10),s.mid]],.9);return _.position.set(m?-.185:.185,.41,0),o.add(_),_});return o.add(...f,...d,...u,...p),a.hands=u,a.body=o,a.pose=m=>{let _=m.sq||0;o.scale.set(1+_*.5,1-_,1+_*.5),o.rotation.set(m.lean||0,m.twist||0,m.tilt||0),c.rotation.set(-(m.look||0),m.yaw||0,m.roll||0,"YXZ"),h.position.y=(t?.35:.06)+(m.hop||0),[m.L||[.3,.2,.05],m.R||[-.3,.2,.05]].forEach((M,S)=>{u[S].position.set(...M),zp(f[S],x[S].position,u[S].position)}),[m.FL||[.11,.07,0],m.FR||[-.11,.07,0]].forEach((M,S)=>{p[S].position.set(M[0],M[1],M[2]),p[S].rotation.x=M[3]||0,zp(d[S],K(S?-.1:.1,.17,0),K(M[0],M[1]+.04,M[2]))}),a.cape&&(a.cape.rotation.x=m.cape||.08),m.face&&l.face.express(m.face)},a.pose({}),a}function Vp({v:i=0,leader:t}){let e=vu[i%4],n=new te,s=56,r=[[0,.47],[.09,.45],[.16,.38],[.2,.25],[.235,.1],[.27,-.05],[.26,-.1]],a=P.lathe(r,s),o=a.attributes.position,l="#5d7fb8";for(let p=0;p<o.count;p++){let x=o.getY(p),m=Math.atan2(o.getX(p),o.getZ(p));x<.08&&o.setY(p,x+Math.sin(m*6)*.045*(.08-x)/.18)}a.computeVertexNormals(),n.add(Kt([[a,"#fdfeff"]],1,!0,l));let c=kp(i,!0);c.position.y=.74,c.scale.setScalar(.92),c.children[0].material=Sn({vertexColors:!0,emissive:"#4a4038"}),n.add(c),n.head=c,n.children[0].material=Sn({vertexColors:!0,side:Oe,emissive:"#3a4260"}),n.children[0].receiveShadow=!1;let h=Kt([[P.tor(.2,.03),"#ffe45c",[0,0,0],[Math.PI/2,0,0]]],.8,!1,"#b98300");h.material=Sn({vertexColors:!0,emissive:"#7a5a00"}),n.add(h);let f=p=>{let x=Kt([[P.ball(1,14,10),"#ffffff",[p*.13,.05,0],[0,0,p*.5],[.15,.07,.035]],[P.ball(1,14,10),"#ffffff",[p*.12,-.02,0],[0,0,p*.15],[.12,.055,.035]],[P.ball(1,14,10),"#ffffff",[p*.09,-.075,0],[0,0,-p*.2],[.085,.045,.035]]],.8,!1,l);return x.position.set(p*.13,.27,-.17),n.add(x),x},d=[f(1),f(-1)],u=[1,-1].map(p=>{let x=new te;return x.add(Kt([[P.ball(1,14,10),"#fdfeff",[p*.1,0,0],[0,0,0],[.13,.062,.062]]],.9,!1,l)),x.position.set(p*.16,.3,.05),n.add(x),x});return n.act=(p,x={})=>{let m=Math.sin(p*9)*.5;d[0].rotation.y=-.3-m,d[1].rotation.y=.3+m,h.position.set(0,1.21+Math.sin(p*2.6+i)*.025,0),h.rotation.set(.16,0,Math.sin(p*2)*.08),u[0].rotation.z=x.wave?.9+Math.sin(p*9+i)*.45:-.5+Math.sin(p*3+i)*.15,u[1].rotation.z=x.hug?-.1:.5-Math.sin(p*3+i)*.15,c.rotation.z=Math.sin(p*2.2+i)*.09,c.face.express(x.face||{eye:"happy",mouth:"grin"})},n.leader=t,n.act(0),n}var Se=Math.PI,yr="#ffc21f",Sc=[.45,.24,0],wu="#fff0c4",tn=[.05,.5,0],Bv="#d9a75a",zv="#e9dcc0",ze=(i,t,e,n)=>[i,yr,t,e,n,Sc],Ts=(i,t,e)=>ze(P.lathe([[i-.01,-t/2],[i+.025,-t/2+.012],[i+.025,t/2-.012],[i-.01,t/2]],56),[0,e,0]),Wp=(i,t,e)=>[P.cyl(i+.008,i+.008,e-t,60,1),wu,[0,(t+e)/2,0],,,tn],kv=(i,t,e,n,s=.09)=>[P.lathe([[0,t],[i-s,t],[i-s*.3,t+s*.3],[i,t+s],[i,e-s],[i-s*.3,e-s*.3],[i-s,e],[0,e]],60),n,,,,tn],Gv=(i,t=.42,e=1)=>{let n=new sr([[0,0,0],[.03,t*.4,0],[.14,t*.75,.03],[.1,t,.05]].map(s=>new O(s[0]*e,s[1],s[2]*e)));return[[new da(n,18,.035*e,10),zv,[0,i,0],,,tn],ze(new as(Vv(.2*e),{depth:.04,bevelEnabled:!1}),[.1*e,i+t,.05])]},Vv=i=>{let t=new Rn;return P.star(8,i,.42).forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e,n)),t},Hv=(i,t,e,n,s=0)=>[[P.cyl(.075,.075,.3,16),n,[i,t,e],[0,0,s],,tn],ze(P.cyl(.08,.08,.05,16),[i-Math.sin(s)*.14,t+.14*Math.cos(s),e],[0,0,s]),ze(P.cyl(.08,.08,.05,16),[i+Math.sin(s)*.14,t-.14*Math.cos(s),e],[0,0,s])],Wv=(i,t,e,n)=>Array.from({length:e},(s,r)=>[-1,1].flatMap(a=>Hv(i+a*.09,t-r*.2,.02*a,n,a*.55))).flat(),Mu=(i,t=1.95)=>[[P.cyl(.055,.055,t+.3,12),Bv,[0,(t-.3)/2,-i-.05],,,tn],ze(P.tor(i+.045,.035,6.284,48),[0,.92,0],[Se/2,0,0])],Xv=(i,t,e,n)=>[[P.lathe([[0,-e],[i*.16,-e+.05],[i*1.12,-t-.02],[i*1.12,-t+.03],[i,-t+.04]],60),n,,,,tn],Ts(i,.09,-t+.06)],bc=(i,t,e,n,s)=>[...Xv(i,t,e,s),[P.lathe([[i,-t],[i,1.02],[i*.92,1.12],[i*.6,1.14]],60),n,,,,tn],Ts(i,.12,1),Ts(i,.07,.36),Wp(i,-t+.1,.32),[P.cyl(i*.55,i*.7,.16,36,1),Bt,[0,1.18,0]]],bu=(i,t,e,n,s)=>{let r=[[0,0]];for(let o=0;o<=n*4;o++){let l=t+(e-t)*o/(n*4),c=i*(.94+.06*Math.abs(Math.sin(o/4*Se)));r.push([Math.cos(l)*c,Math.sin(l)*c])}let a=Array.from({length:n+1},(o,l)=>{let c=t+(e-t)*l/n;return[P.box(i*.92,.035,.1),s,[Math.cos(c)*i*.47,Math.sin(c)*i*.47,0],[0,0,c],,tn]});return[ze(P.ext(r,.05,.015)),...a]},Su=(i,t,e,n)=>i.map(([s,r,a=[0,0,0],o=[0,0,0],l,c])=>[s,r,[n*(a[0]+t),a[1]+e,a[2]-.06],[0,n<0?Se:0,o[2]],l,c]),qv=(i,t)=>Array.from({length:4},(e,n)=>[P.ext([[i-.06,.5],[i+.4,.84],[i+.46,1.2],[i+.24,1.1],[i-.06,1.06]],.05,.02),t,[0,0,0],[0,n*Se/2+Se/4,0],,tn]),qa=(i,t,e,n,s,r)=>{let a=r/Math.max(i,t),o=new Wt(new yn(i+.02,t+.02,e,72,44,!0,-a/2,a),s);return o.position.y=n,o},Tu=(i,t,e,n,s,r)=>{let a=new Wt(new rn(i*1.015,72,48,Se/2-n/2,n,r-s/2,s),e);return a.scale.y=t,a},Yv=(i,t,e)=>Array.from({length:e},(n,s)=>ze(P.tor(i,.022,Se*2,64),[0,0,0],[0,s*Se/e+Se/e/2,0],[1,t,1])).filter((n,s)=>{let r=(s+.5)*Se/e;return Math.abs(Math.cos(r))<2}),Xp=(i,t,e,n)=>[ze(P.ball(t*.9,20,14),[0,i,0]),...Array.from({length:9},(s,r)=>{let a=r*2*Se/9;return[P.cyl(.05,.03,e,8),r%3?n:yr,[Math.cos(a)*t*(.6+r%2*.5),i+e/2,Math.sin(a)*t*.8],[Math.sin(a)*.25,0,-Math.cos(a)*.25],,tn]})],Zv=()=>nn(240,240,i=>{i.translate(120,120);let t=(e,n,s)=>{i.fillStyle=s;for(let r=0;r<5;r++){let a=r*1.2566-Se/2;i.beginPath(),i.arc(Math.cos(a)*n,Math.sin(a)*n,e,0,7),i.fill()}};t(54,58,Bt),t(44,58,"#ffd83a"),t(26,34,"#ffd83a"),i.strokeStyle="#c4521a",i.lineWidth=8,i.lineCap="round";for(let e=0;e<5;e++){let n=e*1.2566-Se/2;i.beginPath(),i.moveTo(0,0),i.lineTo(Math.cos(n)*46,Math.sin(n)*46),i.stroke()}i.fillStyle="#c4521a",i.beginPath(),i.arc(0,0,18,0,7),i.fill()});function Hp(i,t,[e,n],s,r){let a=i*t,o=new Wt(new rn(i*1.03,24,18,Se/2-.4,.8,Se/2-.95,.62),Oa(Zv(),0,.04));o.scale.y=t;let l=[P.lathe(Array.from({length:15},(c,h)=>{let f=-.56+h/14*.74;return[Math.sqrt(1-f*f)*i*1.006,f*a*1.006]}),72),wu,,,,tn];return[[[P.ball(i,72,48),e,[0,0,0],[0,0,0],[1,t,1],tn],l,...[-.56,.18].map(c=>ze(P.tor(Math.sqrt(1-c*c)*i*1.01,.035,6.284,64),[0,c*a,0],[Se/2,0,0])),ze(P.ball(i*.26,32,20),[0,-a+.02,0],void 0,[1,.6,1]),...[0,1,2,3,4,5].map(c=>{let h=c*Se/3+Se/6;return[P.ext(P.star(5,i*.13,.5),.03,.01),yr,[Math.sin(h)*i*.8,a*.62,Math.cos(h)*i*.8],[-.65,h,0,"YXZ"],,Sc]}).filter((c,h)=>h!==5&&h!==0),[P.cyl(i*.5,i*.62,.26,48,1),n,[0,a*.93,0],,,tn],ze(P.tor(i*.5,.045,6.284,48),[0,a+.13,0],[Se/2,0,0]),ze(P.tor(i*.63,.045,6.284,48),[0,a*.82,0],[Se/2,0,0]),...r?[...[-1,1].flatMap(c=>Su(bu(i*.95,.1,1.25,4,n),i*.45,a*.62,c)),[P.cyl(i*.36,i*.44,.2,36,1),Bt,[0,a+.2,0]]]:[...Xp(a+.16,i*.2,.5,e),...[-1,1].flatMap(c=>Su(bu(i*.7,.15,1.2,4,n),i*.42,a*.72,c))]],Tu(i*1.012,t,s,1.5,.92,Se/2+.28),o]}var qp={shell:([i,t],e)=>[[kv(.46,-1.05,1,i),Ts(.46,.14,-.86),Ts(.46,.14,.82),Ts(.46,.06,.34),Wp(.46,-.62,.3),ze(P.cyl(.36,.36,.06,40),[0,1.01,0]),ze(P.cyl(.36,.36,.06,40),[0,-1.06,0]),...Gv(1.02)],qa(.46,.46,.84,-.15,e,1.32)],rocket:([i,t],e)=>[[...bc(.44,.66,1.5,i,t),...Mu(.44),...qv(.44,yr)],qa(.44,.44,.82,-.13,e,1.28)],twin:([i,t],e)=>[[...bc(.44,.68,1.55,t,i),...Mu(.44),...[-1,1].flatMap(n=>[[P.cyl(.17,.17,1.05,32),i,[n*.64,.55,0],,,tn],ze(P.cone(.21,.36,32),[n*.64,-.14,0],[Se,0,0]),...[.95,.25].map(s=>ze(P.cyl(.185,.185,.08,32),[n*.64,s,0])),[P.cyl(.1,.13,.1,20),Bt,[n*.64,1.12,0]]]),ze(P.box(1.2,.08,.1),[0,.72,.3])],qa(.44,.44,.82,-.15,e,1.28)],cruise:([i,t],e)=>[[...bc(.44,.68,1.5,i,t),...Mu(.44),...[-1,1].flatMap(n=>Su(bu(1.4,-.15,1.05,6,i),.36,.12,n))],qa(.44,.44,.82,-.14,e,1.28)],heavy:([i,t],e)=>[[...bc(.62,.6,1.5,i,t),Ts(.62,.1,.72),...[-1,1].flatMap(n=>[...Wv(n*.86,.78,6,i),ze(P.ball(.12,20,14),[n*.84,1,0]),ze(P.box(.4,.06,.06),[n*.72,1,0])]),...Array.from({length:8},(n,s)=>[P.ext(P.star(5,.13,.5),.03,.01),yr,[Math.sin(s*Se/4)*.63,.55,Math.cos(s*Se/4)*.63],[0,s*Se/4,0],,Sc])],qa(.62,.62,.84,-.1,e,1.3)],bomb:([i,t],e)=>[[[P.ball(.68,64,44),i,[0,-.12,0],,[1,.92,1],tn],[P.lathe(Array.from({length:13},(n,s)=>{let r=-.6+s/12*.86;return[Math.sqrt(1-r*r)*.686,r*.632-.12]}),64),wu,,,,tn],...[-.6,.26].map(n=>ze(P.tor(Math.sqrt(1-n*n)*.69,.03,6.284,56),[0,n*.63-.12,0],[Se/2,0,0])),ze(P.cyl(.32,.4,.16,40),[0,.5,0]),ze(P.cyl(.4,.3,.14,40),[0,-.74,0]),[P.ball(.13,24,16),t,[0,-.86,0],,,tn],...Xp(.62,.17,.62,i)],(()=>{let n=Tu(.69,.92,e,1.7,1.02,Se/2+.16);return n.position.y=-.12,n})()],nuke:(i,t)=>Hp(.8,1.2,i,t,1),mega:(i,t)=>Hp(.98,1.12,i,t),meteor:([i,t],e)=>[[[P.ball(.92,72,48),t,,,,tn],...Yv(.925,1,5),...Array.from({length:34},(n,s)=>{let r=1-2*(s+.5)/34,a=s*2.39996,o=Math.sqrt(1-r*r),l=new O(Math.cos(a)*o,r,Math.sin(a)*o);if(l.z>.42)return null;let c=new Ne().setFromQuaternion(new Re().setFromUnitVectors(new O(0,1,0),l)),h=.26+s%3*.07;return[P.cone(.15,h,14),s%2?yr:i,l.multiplyScalar(.88+h/2).toArray(),[c.x,c.y,c.z],,s%2?Sc:tn]})],Tu(.95,1,e,1.5,1.2,Se/2+.12)]};var Pe=Math.PI,Ru=[.35,.3,1],Yp="#d3dae2",Au="#2b3442",Ai={shot:["B\u1EAFn t\u1EC9a","shell",0,"wink"],r4:["\u0110\u1EA1n l\u1EA1c","rocket",3,"dizzy"],r6:["Cu\u1ED3ng phong","twin",3,"blow"],r8:["B\xE3o l\u1EEDa","cruise",3,"fire"],s4:["M\u1EAFt di\u1EC1u h\xE2u","rocket",3,"hawk"],s6:["S\xE1t th\u1EE7 b\xF3ng \u0111\xEAm","twin",3,"ninja"],s8:["T\u1EED th\u1EA7n g\u1ECDi t\xEAn","cruise",3,"skull"],p33:["B\xFAa tr\u1EDDi","heavy",0,"grit"],m33:["\u0110\u1ECBa ch\u1EA5n","heavy",2,"quake"],p66:["San ph\u1EB3ng","mega",0,"smug"],rain:["Tr\u1EF1c th\u0103ng oanh t\u1EA1c","bomb",3,"pilot"],arrow:["Bom r\u1EA3i th\u1EA3m","bomb",7,"tongue"],doom:["K\u1EBFt th\xFAc m\u1ECDi th\u1EE9","meteor",4,"lava"],cannon:["Th\u1EA3m h\u1ECDa h\u1EA1t nh\xE2n","nuke",0,"mad"]},$p={rocket:[1.22,.5],twin:[1.24,.5],cruise:[1.24,.5],heavy:[1.26,.5],nuke:[1.22,.42],mega:[1.2,.3],meteor:[1.2,.45]},As={rocket:[1.36,.8,.44],twin:[1.36,.95,.46],cruise:[1.36,.85,.44],heavy:[1.36,1.05,.6],nuke:[1.4,.8,.5]},Zp={_:i=>{let t={};return i.lineCap=i.lineJoin="round",t.oval=(e,n,s,r,a,o=9)=>{i.beginPath(),i.ellipse(e,n,s,r,0,0,7),a&&(i.fillStyle=a,i.fill()),o&&(i.lineWidth=o,i.strokeStyle=Bt,i.stroke())},t.line=(e,n=9,s=Bt)=>{i.beginPath(),e.forEach((r,a)=>i[a?"lineTo":"moveTo"](...r)),i.lineWidth=n,i.strokeStyle=s,i.stroke()},t.poly=(e,n,s=9,r=Bt)=>{i.beginPath(),e.forEach((a,o)=>i[o?"lineTo":"moveTo"](...a)),i.closePath(),i.fillStyle=n,i.fill(),s&&(i.lineWidth=s,i.strokeStyle=r,i.stroke())},t.both=e=>{e(-1),e(1)},t.eye=(e,n=36,s=-8,r=8,a=13)=>{let o=160+e*62;t.oval(o,80,n,n*1.1,"#fff"),t.oval(o+e*s,80+r,a,a,Bt,0),t.oval(o+e*s-4,76+r,a*.35,a*.35,"#fff",0)},t.brow=(e,n=22,s=52,r=17,a=Bt)=>t.line([[160+e*108,n],[160+e*28,s]],r,a),t.teeth=(e=142,n=34,s=5,r=0)=>{i.beginPath(),i.moveTo(92,e),i.quadraticCurveTo(160,e+n-r,228,e),i.quadraticCurveTo(160,e+n+32,92,e),i.fillStyle="#fff",i.fill(),i.lineWidth=9,i.strokeStyle=Bt,i.stroke();for(let a=1;a<s;a++){let o=92+136*a/s,l=Math.sin(Pe*a/s)*.5;t.line([[o,e+(n-r)*l+2],[o,e+(n+30)*l]],5)}},t},wink:(i,t)=>{t.line([[62,66],[104,84],[62,102]],13),t.eye(1,42,0,0,10),t.oval(222,80,27,29,null,5),t.line([[222,26],[222,58]],6,"#e2352f"),t.line([[222,102],[222,134]],6,"#e2352f"),t.line([[168,80],[200,80]],6,"#e2352f"),t.line([[244,80],[276,80]],6,"#e2352f"),t.line([[118,156],[160,164],[208,146]],12)},dizzy:(i,t)=>{t.both(e=>{let n=160+e*64;t.oval(n,78,42,44,"#fff"),i.beginPath();for(let s=0;s<44;s++){let r=s*.4*e,a=s*.78;i[s?"lineTo":"moveTo"](n+Math.cos(r)*a,78+Math.sin(r)*a)}i.lineWidth=6,i.strokeStyle=Bt,i.stroke()}),t.line([[98,158],[120,144],[142,160],[164,144],[186,160],[208,144],[226,156]],11)},blow:(i,t)=>{t.both(e=>{t.line([[160+e*96,84],[160+e*64,60],[160+e*34,84]],13),t.brow(e,26,42,15),t.oval(160+e*74,142,38,30,"#ff9aa8",8)}),t.oval(160,146,22,25,"#5a1722"),t.both(e=>t.line([[160+e*112,124],[160+e*140,112]],8,"#fff"))},fire:(i,t)=>{t.both(e=>{let n=160+e*62;t.poly([[n+e*48,34],[n+e*34,4],[n+e*18,28],[n,4],[n-e*12,38],[n-e*34,58],[n+e*10,52]],"#ff7a1a",7),t.oval(n,88,34,34,"#ffe45c"),t.oval(n-e*8,92,13,16,"#d91f11",0)}),t.teeth(146,28,6)},hawk:(i,t)=>{t.both(e=>{let n=160+e*70;t.poly([[n+e*56,38],[n-e*40,78],[n-e*26,106],[n+e*22,110],[n+e*52,78]],"#ffd21f"),t.oval(n-e*2,84,16,18,Bt,0),t.oval(n-e*6,78,5,5,"#fff",0),t.line([[n+e*70,22],[n-e*46,72]],19)}),t.poly([[128,104],[160,92],[192,104],[178,138],[160,182],[142,138]],"#ff9f1c"),t.line([[132,124],[160,134],[188,124]],7)},ninja:(i,t)=>{i.fillStyle="#181d26",i.fillRect(0,30,320,92),i.fillStyle="#d92b2b",i.fillRect(0,22,320,13),t.both(e=>{let n=160+e*62;t.poly([[n+e*44,56],[n-e*38,78],[n-e*20,100],[n+e*34,94]],"#fff",0),t.oval(n-e*2,84,11,12,Bt,0)}),t.line([[128,154],[160,146],[192,154]],11)},skull:(i,t)=>{t.oval(160,86,122,84,"#f7f3e6"),t.poly([[104,140],[216,140],[206,194],[114,194]],"#f7f3e6"),i.fillStyle="#f7f3e6",i.fillRect(110,120,100,30),t.both(e=>{t.oval(160+e*54,88,34,36,Bt,0),t.oval(160+e*50,92,11,11,"#ff3b2f",0)}),t.poly([[160,112],[146,138],[174,138]],Bt,0);for(let e of[132,151,169,188])t.line([[e,158],[e,192]],7)},grit:(i,t)=>{t.both(e=>{t.eye(e,32,-8,8,12),t.brow(e,18,60,25)}),t.line([[146,18],[154,30]],8),t.line([[174,18],[166,30]],8),i.beginPath(),i.roundRect(88,136,144,44,14),i.fillStyle="#fff",i.fill(),i.lineWidth=10,i.strokeStyle=Bt,i.stroke(),t.line([[90,158],[230,158]],6);for(let e=1;e<6;e++)t.line([[88+e*24,138],[88+e*24,178]],6)},quake:(i,t)=>{t.line([[8,20],[34,48],[20,74],[48,104],[30,140]],9),t.line([[312,34],[286,62],[304,92],[276,122],[296,168]],9),t.both(e=>{t.eye(e,38,0,0,9),t.brow(e,20,44,15)}),t.poly([[90,144],[108,134],[126,146],[146,134],[166,146],[186,134],[206,146],[230,136],[226,176],[206,168],[186,180],[166,168],[146,180],[126,168],[106,180],[92,170]],"#fff",9)},smug:(i,t)=>{t.both(e=>{let n=160+e*62;t.oval(n,84,38,36,"#fff"),i.save(),i.beginPath(),i.ellipse(n,84,38,36,0,0,7),i.clip(),i.fillStyle="#7d8a9b",i.fillRect(n-44,40,88,42),i.restore(),t.line([[n-40,82],[n+40,82]],10),t.oval(n-e*8,96,12,12,Bt,0),t.brow(e,20,40,15)}),t.teeth(138,46,7)},pilot:(i,t)=>{i.fillStyle="#4a3326",i.fillRect(0,60,320,26),t.both(e=>{let n=160+e*58;t.oval(n,76,50,46,"#ffd21f"),t.oval(n,76,36,33,"#bfeaff",6),t.oval(n-e*6,82,13,14,Bt,0),t.line([[n-20,62],[n-6,54]],8,"#fff")}),t.teeth(144,32,5)},tongue:(i,t)=>{t.both(e=>{t.eye(e,36,-10,2,14),t.brow(e,30,38,14)}),i.beginPath(),i.moveTo(88,134),i.quadraticCurveTo(160,156,232,134),i.quadraticCurveTo(216,178,160,178),i.quadraticCurveTo(104,178,88,134),i.fillStyle="#5a1722",i.fill(),i.lineWidth=9,i.strokeStyle=Bt,i.stroke(),i.beginPath(),i.roundRect(164,156,42,40,20),i.fillStyle="#ff6f86",i.fill(),i.lineWidth=7,i.stroke()},lava:(i,t)=>{t.both(e=>{let n=160+e*66;t.poly([[n+e*54,34],[n-e*40,82],[n-e*6,104],[n+e*44,86]],"#ffe45c",10,"#ff5a0a"),t.oval(n-e*2,82,8,15,"#7a1200",0)}),t.poly([[78,132],[104,146],[122,134],[142,150],[160,136],[178,150],[198,134],[216,146],[242,132],[216,180],[190,168],[160,186],[130,168],[104,180]],"#ffd84a",10,"#ff5a0a")},mad:(i,t)=>{t.oval(94,74,46,48,"#fff"),t.oval(98,78,8,8,Bt,0),t.oval(224,80,33,34,"#fff"),t.oval(220,82,12,12,Bt,0),t.line([[46,14],[124,30]],16),t.line([[272,28],[196,44]],16),i.beginPath(),i.moveTo(74,128),i.quadraticCurveTo(160,148,246,128),i.quadraticCurveTo(230,194,160,194),i.quadraticCurveTo(90,194,74,128),i.fillStyle="#5a1722",i.fill(),i.save(),i.clip(),i.fillStyle="#fff",i.fillRect(70,124,180,26),i.fillStyle="#ff6f86",i.beginPath(),i.ellipse(160,196,44,20,0,0,7),i.fill(),i.restore(),i.lineWidth=10,i.strokeStyle=Bt,i.stroke();for(let e=1;e<7;e++)t.line([[74+e*24.5,134],[74+e*24.5,150]],5)}},Jv={fire:.7,hawk:.25,skull:.3,lava:2.2},$v=i=>Oa(nn(960,600,t=>{t.scale(3,3),Zp[i](t,Zp._(t))}),Jv[i]),Ya=(i,t,e,n,s,r=1.05)=>{let a=r/Math.max(i,t),o=new Wt(new yn(i+.014,t+.014,e,72,44,!0,-a/2,a),s);return o.position.y=n,o},Kp=(i,t,e,n,s=1.5,r=1.05,a=Pe/2+.12)=>{let o=new Wt(new rn(i*1.012,72,48,Pe/2-s/2,s,a-r/2,r),n);return o.scale.y=t,o.position.y=e,o},ws=(i,t,e,n=Pe/t)=>Array.from({length:t},(s,r)=>[P.ext(i,.05,.022),e,[0,0,0],[0,r*2*Pe/t+n,0]]),Wi=(i,t,e,n)=>[P.lathe([[i,-t/2],[i+.02,-t/2+.012],[i+.02,t/2-.012],[i,t/2]],56),n,[0,e,0]],Tc=(i,t,e=14,n=.026)=>Array.from({length:e},(s,r)=>{let a=(r+.5)*2*Pe/e;return[P.ball(n,10,7),"#cfd6df",[Math.sin(a)*i,t,Math.cos(a)*i]]}),Cu=(i,t,e=.3)=>[P.lathe([[i*.62,0],[i*.55,e*.3],[i*.66,e*.7],[i*.86,e],[i*.78,e],[i*.55,e*.62],[i*.42,e*.25]],36),"#5e6a7c",[0,t,0],[0,0,0],1,[.9,.32,0]],Za=(i,t,e,n,s)=>[[P.lathe([[0,-t],[i*.4,-t+(t-e)*.1],[i*.74,-t+(t-e)*.4],[i*.94,-t+(t-e)*.75],[i,-e]].map(r=>r),60),s,,,,[.15,.22,0]],[P.lathe([[i,-e],[i,1],[i*.95,1.08],[i*.82,1.14],[i*.5,1.16]],60),n,,,,Ru],Cu(i,1.12)],Kv=()=>nn(200,200,i=>{i.translate(100,100);let t=(e,n)=>{i.beginPath(),i.arc(0,0,e,0,7),i.fillStyle=n,i.fill()};t(98,Bt),t(86,"#ffd21f"),i.fillStyle=Bt;for(let e=0;e<3;e++){let n=e*2*Pe/3+Pe/2;i.beginPath(),i.moveTo(0,0),i.arc(0,0,74,n-.52,n+.52),i.fill()}t(25,"#ffd21f"),t(15,Bt)}),Qv={shell:([i],t)=>[[...Za(.46,1.2,.55,"#7d8a5a","#3a4152").slice(0,2),Wi(.46,.12,.82,"#e0a63c"),Wi(.46,.1,.28,i),[P.cyl(.4,.4,.06,26),"#e0a63c",[0,1.13,0]]],Ya(.46,.46,.84,-.12,t,1.32)],rocket:([i,t],e)=>[[...Za(.44,1.45,.62,Yp,i),Wi(.44,.2,.52,i),...Tc(.46,.52),...ws([[.36,.5],[1.02,1.12],[1.02,1.42],[.36,1.1]],4,t)],Ya(.44,.44,.82,-.18,e,1.28)],twin:([i,t],e)=>[[...Za(.45,1.55,.72,"#b3bdc9","#222936"),...Tc(.47,.82),Wi(.45,.07,.3,"#222936"),Wi(.45,.26,.62,i),...ws([[.38,.45],[1.2,.95],[1.2,1.4],[.38,1.1]],4,t),...ws([[.4,-.72],[.92,-.46],[.92,-.34],[.4,-.42]],4,i)],Ya(.45,.45,.82,-.24,e,1.28)],cruise:([i,t],e)=>[[...Za(.44,1.5,.66,"#b4c2d1",i),Wi(.44,.09,.3,i),...ws([[.36,.02],[1.95,.5],[1.95,.82],[.36,.52]],2,"#8d99a8",0),...ws([[.36,.72],[.92,1.14],[.92,1.4],[.36,1.12]],4,t),[P.ball(.3,16,12),Au,[0,.55,-.32],[0,0,0],[.8,1.3,.7]]],Ya(.44,.44,.82,-.2,e,1.28)],heavy:([i,t],e)=>[[...Za(.62,1.5,.55,Yp,i),Wi(.62,.22,.78,i),...Tc(.64,.78,20),Wi(.62,.2,.4,"#ffd21f"),...Array.from({length:10},(n,s)=>[P.box(.13,.19,.03),Bt,[Math.sin(s*Pe/5)*.632,.4,Math.cos(s*Pe/5)*.632],[0,s*Pe/5,0]]),...ws([[.5,.5],[1.25,1.16],[1.25,1.5],[.5,1.12]],4,t),...[-1,1].flatMap(n=>[[P.cyl(.2,.2,1.05,36),"#cfd6df",[n*.84,.55,0]],[P.ball(.2,32,20),i,[n*.84,.03,0],[0,0,0],[1,1.5,1]],[P.cyl(.212,.212,.07,36),i,[n*.84,.86,0]],[P.box(.12,.1,.1),Au,[n*.66,.3,0]],[P.box(.12,.1,.1),Au,[n*.66,.86,0]],(s=>(s[2]=[n*.84,1.05,0],s))(Cu(.2,1.05,.2))])],Ya(.62,.62,.82,-.14,e,1.3)],bomb:([i],t)=>[[[P.lathe([[0,-1],[.22,-.95],[.46,-.7],[.6,-.32],[.6,.02],[.48,.4],[.28,.72],[.17,.9],[0,.92]],60),"#6f8248",,,,Ru],[P.cyl(.565,.6,.1,60,1),"#ffd21f",[0,.16,0]],[P.tor(.1,.028),"#5e6a7c",[0,.3,-.6],[0,Pe/2,0]],[P.ball(.16,28,18),i,[0,-1,0],[0,0,0],[1,.7,1]],[P.cyl(.06,.06,.16,18),"#e0a63c",[0,-1.13,0]],[P.cyl(.4,.4,.26,48,1),"#4c5a31",[0,1.08,0]],[P.tor(.4,.022,6.284,48),"#6f8248",[0,1.21,0],[Pe/2,0,0]],[P.tor(.4,.022,6.284,48),"#6f8248",[0,.95,0],[Pe/2,0,0]],...[0,1,2,3].map(e=>[P.box(.42,.55,.05),"#4c5a31",[Math.cos(e*Pe/2+Pe/4)*.3,.85,-Math.sin(e*Pe/2+Pe/4)*.3],[0,e*Pe/2+Pe/4,0]])],(()=>{let e=new Wt(new yn(.632,.545,.62,72,44,!0,-.8,1.6),t);return e.position.y=-.36,e})()],nuke:([i,t],e)=>Jp(.78,1.42,[i,t],e),mega:([i,t],e)=>Jp(.95,1.36,[i,t],e),meteor:(i,t)=>{let e=new la(.98,14);e.deleteAttribute("normal"),e.deleteAttribute("uv"),e=rp(e,1e-4);let n=e.attributes.position,s=new O;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let a=1-.16*Math.abs(Math.sin(s.x*5+1)*Math.sin(s.y*6))-.1*Math.abs(Math.sin(s.z*7+s.x*3))-.035*Math.sin(s.x*17+s.y*9)*Math.sin(s.y*15-s.z*13),o=Math.min(1,Math.max(0,s.z-.2)*3);s.multiplyScalar(a+(1-a)*o),n.setXYZ(r,s.x,s.y,s.z)}return e.computeVertexNormals(),[[[e,"#54392e"]],Kp(1,1,0,t,1.5,1.2)]}};function Jp(i,t,[e,n],s){let r=new Wt(new rn(i*1.02,20,14,Pe/2-.36,.72,Pe/2-.86,.52),Oa(Kv(),0,.03));r.scale.y=t;let a=i*t;return[[[P.ball(i,72,48),"#bcc6d1",[0,0,0],[0,0,0],[1,t,1],Ru],[P.ball(i*.3,32,20),e,[0,-a+.03,0],[0,0,0],[1,.6,1]],[P.cyl(i*.42,i*.62,.3,48,1),"#5e6a7c",[0,a*.9,0]],[P.cyl(i*.72,i*.72,.26,52,1),n,[0,a+.22,0]],[P.tor(i*.72,.025,6.284,52),e,[0,a+.35,0],[Pe/2,0,0]],[P.tor(i*.72,.025,6.284,52),e,[0,a+.09,0],[Pe/2,0,0]],Cu(i*.42,a+.1),...Tc(i*.63,a*.78,18,.024),...ws([[i*.3,a*.55],[i*.98,a*.9],[i*.98,a+.34],[i*.3,a+.2]],4,n)],Kp(i,t,0,s,1.5,.92,Pe/2+.28),r]}var jv={shell:[.5,-.55],rocket:[.36,-.62,.92],twin:[.42,-.72,.96],cruise:[.42,-.66,.7],heavy:[.58,-.55,.98],bomb:[.34,-.72,.62],nuke:[.62,-.86,.3],mega:[.7,-.95,.3]},Eu={};function Qp(i,t,e=!1){let[,n,,s]=Ai[i]||Ai.rain,r=i+t+(e?"t":"");if(!Eu[r]){let a=Be[t],[o,...l]=(e?qp:Qv)[n]([a.main,a.dark],$v(s)),c=new te,h=As[n];if(c.add(up(o,{rock:n==="meteor"&&!e?1:0,seams:e?[]:jv[n]}),...l),h&&(c.add(ru(n==="nuke"?.2:.26,n==="nuke"?1.3:1.24)),n==="heavy"&&!e))for(let f of[-1,1]){let d=ru(.1,1.13);d.position.x=f*.84,c.add(d)}Eu[r]=c}return Eu[r].clone()}var Me=Math.PI,Ja=(i,t)=>(i*.5+t)%1.4<.055?1:0,Mr=(i,t)=>(t.far||[]).reduce((e,n)=>e+(i>n?.045*Math.exp(-(i-n)*3):0),0),$a=(i,t)=>Math.sin(i*62)*t,Ae=(i,t,e)=>i.map((n,s)=>ot(n,t[s],e)),Iu=(i,t,e)=>{let n=e.far[0],s=t>n?Math.exp(-(t-n)*.8):0;i.bulb.rotation.z=Math.sin(t*5)*(.05+.5*s)},Ka=(i,t)=>nn(128,160,e=>{e.font='900 150px "Saira Condensed","Arial Narrow",sans-serif',e.textAlign="center",e.lineJoin="round",e.lineWidth=22,e.strokeStyle=Bt,e.strokeText(i,64,134),e.fillStyle=t,e.fillText(i,64,134)}),br=(i,t,e,n,s,r,a)=>{i.lineWidth=n*.16,i.strokeStyle=Bt;let o=(l,c,h,f,d)=>{i.beginPath(),i.ellipse(l,c,h,f,0,0,7),i.fillStyle=d,i.fill(),i.stroke()};o(t,e+n*1.25,n*.8,n*.75,r),a&&o(t,e+n*.2,n*1.12,n*1.15,s),o(t,e,n,n*.95,"#ffd3a6"),i.beginPath(),i.arc(t,e-n*.05,n*1.02,Me*1.02,Me*1.98),i.quadraticCurveTo(t,e-n*.35,t-n,e-n*.1),i.fillStyle=s,i.fill(),i.stroke(),i.fillStyle=Bt;for(let l of[-1,1])i.beginPath(),i.ellipse(t+l*n*.38,e+n*.15,n*.11,n*.17,0,0,7),i.fill();i.beginPath(),i.arc(t,e+n*.35,n*.22,.2,Me-.2),i.stroke(),i.fillStyle="#ff9c8c";for(let l of[-1,1])i.beginPath(),i.ellipse(t+l*n*.65,e+n*.42,n*.16,n*.1,0,0,7),i.fill()},ty=(i,t,e)=>{i.fillStyle="#bfe8ff",i.fillRect(0,0,t,e),i.fillStyle="#8fc765",i.fillRect(0,e*.72,t,e),i.fillStyle="#f7ecd4",i.strokeStyle=Bt,i.lineWidth=5,i.fillRect(t*.62,e*.34,t*.27,e*.4),i.strokeRect(t*.62,e*.34,t*.27,e*.4),i.beginPath(),i.moveTo(t*.56,e*.36),i.lineTo(t*.755,e*.12),i.lineTo(t*.95,e*.36),i.closePath(),i.fillStyle="#e0644a",i.fill(),i.stroke(),br(i,t*.2,e*.44,t*.11,"#3a2a22","#ffd21f",1),br(i,t*.44,e*.44,t*.11,"#5b3a26","#3f7cf0"),br(i,t*.32,e*.66,t*.08,"#3a2a22","#ff8fb0")},ey=()=>{let i=Kt([[P.box(.34,.28,.015),"#fffdf5"]],.8),t=fc(.29,.2,nn(290,200,ty));return t.position.set(0,.015,.009),i.add(t),i},ny=()=>nn(640,520,(i,t,e)=>{let n=[[320,230,215,170],[150,210,110,100],[490,220,115,105],[230,110,120,85],[410,110,120,85],[240,350,130,80],[410,350,130,80]];i.fillStyle=Bt;for(let[r,a,o,l]of n)i.beginPath(),i.ellipse(r,a,o+9,l+9,0,0,7),i.fill();for(let[r,a,o]of[[170,460,26],[120,502,14]])i.beginPath(),i.arc(r,a,o+7,0,7),i.fill();i.fillStyle="#fff";for(let[r,a,o,l]of n)i.beginPath(),i.ellipse(r,a,o,l,0,0,7),i.fill();for(let[r,a,o]of[[170,460,26],[120,502,14]])i.beginPath(),i.arc(r,a,o,0,7),i.fill();br(i,215,215,62,"#3a2a22","#ffd21f",1),br(i,365,215,62,"#5b3a26","#3f7cf0"),br(i,290,300,44,"#3a2a22","#ff8fb0"),i.fillStyle="#ff4f6d",i.strokeStyle=Bt,i.lineWidth=7;let s=(r,a,o)=>{i.beginPath(),i.moveTo(r,a+o),i.bezierCurveTo(r-o*1.7,a-o*.3,r-o*.7,a-o*1.3,r,a-o*.4),i.bezierCurveTo(r+o*.7,a-o*1.3,r+o*1.7,a-o*.3,r,a+o),i.stroke(),i.fill()};s(290,115,27),s(480,190,20)}),iy=(i,t,e)=>nn(96,136,(n,s,r)=>{n.fillStyle="#fff",n.fillRect(0,0,s,r),n.strokeStyle=Bt,n.lineWidth=8,n.strokeRect(4,4,s-8,r-8),n.fillStyle=e,n.font="800 36px sans-serif",n.fillText(i,14,44),n.font="64px sans-serif",n.textAlign="center",n.fillText(t,50,110)}),sy=()=>Kt([[P.cyl(.1,.12,.06),"#4a3b32",[0,.03,0]],[P.cyl(.085,.085,.2),"#ffe98f",[0,.16,0]],[P.cyl(.05,.11,.08),"#4a3b32",[0,.3,0]],[P.tor(.08,.012),"#4a3b32",[0,.37,0]]]),ry=i=>{let t=Be[i],e=14,n=new $e(1.2,.78,e,6),s=new ye({side:Oe,map:nn(480,312,(l,c,h)=>{l.fillStyle=t.main,l.fillRect(0,0,c,h),l.strokeStyle="#fff6e0",l.lineWidth=14,l.strokeRect(18,18,c-36,h-36),l.fillStyle="#ffd21f",l.strokeStyle=Bt,l.lineWidth=8,l.beginPath(),[[-78,46],[-92,-44],[-42,2],[0,-66],[42,2],[92,-44],[78,46]].forEach(([f,d],u)=>l[u?"lineTo":"moveTo"](c/2+f,h/2+d)),l.closePath(),l.stroke(),l.fill(),l.strokeStyle=Bt,l.lineWidth=10,l.strokeRect(5,5,c-10,h-10)})});n.translate(.6,0,0);let r=new Wt(n,s),a=n.attributes.position,o=a.array.slice();return r.wave=(l,c=.09)=>{for(let h=0;h<a.count;h++){let f=o[h*3];a.setZ(h,Math.sin(f*5.5-l*7)*c*f),a.setY(h,o[h*3+1]+Math.sin(f*4-l*6)*c*.35*f)}a.needsUpdate=!0},r.wave(0),r},jp=(i,t)=>{let e=Pt(i,t.sky,t.hit);return K(ot(-1.6,.1,e),ot(34,3.2,Math.pow(e,1.2)),ot(1.2,0,e))},tm=(i,t,e)=>{let n=Pt(t,e.sky,e.hit),s=i.bomb.position,[r,a]=$p[i.art]||[1,0];return{p:K(s.x+ot(-1.9,1.5,n)*r,s.y+ot(1.5,2.3,n)*r,s.z+ot(4.6,3.7,n)*r),l:K(s.x+ot(.55,-.35,n),s.y-ot(.9,.75,n)+a,s.z),f:52,sh:.03+n*.05}},Xi={FL:[.12,.15,.3,-.5],FR:[-.12,.13,.3,-.4]},Qa=(i,t)=>i.o.units.slice(0,t.length).map((e,n)=>Gp({team:i.o.team,v:t[n],tet:i.tet})),Es=(i,t,e={})=>({eye:t>.5?"wide":"dot",py:t*.9,mouth:t>.5?"scream":"o",m:t>.5?.55+.45*Math.abs(Math.sin(i*9)):.4,brow:.9,lift:t,sweat:t,gloom:t,blush:.6-.5*t,...e}),qi={solo:{name:"M\u1ED9t m\xECnh",sky:"night",vs:[0],cut:{face:3.1,sky:4.5,hit:5.8,relic:8.7,end:12,far:[1.7]},stage(i){i.men=Qa(i,this.vs);let t=Kt(Va(.5));t.position.set(-.35,.25,-.62),i.inn.add(t,i.bulb=i.tet?mc():yc()),i.bulb.position.set(-.5,2.7,-.3),i.ph=ey(),i.men[0].body.add(i.ph),i.dr=Si([1.3,1.06],ny()),i.dr.center.set(.12,0),i.bang=Si([.34,.42],Ka("!","#ffd21f")),i.inn.add(i.dr,i.bang)},act(i,t,e){let n=i.men[0],s=be(Pt(t,1.7,1.95)),r=dn(Pt(t,e.face-.3,e.face+.15)),a=Math.sin(t*3.2),o=Math.sin(Pt(t,1.7,2.05)*Me)*.16;n.position.set(-.35,.4+o+(r>.5?Math.abs($a(t,.012)):0),-.55),n.rotation.y=.22,Iu(i,t,e),n.pose({...Xi,FL:[.12,.15+.03*a*(1-s),.3,-.5-.25*a*(1-s)],FR:[-.12,.13-.03*a*(1-s),.3,-.4+.25*a*(1-s)],L:Ae([.15,.3,.33],[.4,.62,.16],r),R:Ae([-.15,.3,.33],[-.4,.62,.16],r),roll:.1*Math.sin(t*1.8)*(1-s),look:ot(-.18*(1-s),.5,r),yaw:.5*Math.sin((t-1.9)*6)*s*(1-Pt(t,2.7,2.9)),sq:-.1*o*6+.04*Math.sin(t*3)*(1-s),hop:.16*Math.sin(Pt(t,e.face-.1,e.face+.35)*Me)+o*.5,tilt:r>.5?$a(t,.02):0,face:r>.1?Es(t,r):s>.2?{eye:"wide",px:Math.sin((t-1.9)*6),mouth:"o",m:.2,sweat:s,brow:.6,lift:.5}:{eye:"happy",mouth:"smile",blush:1}});let l=Pt(t,e.face-.15,e.sky);i.ph.position.set(.02,.37+.5*l-1.6*l*l,.37+.25*l),i.ph.rotation.set(-.35+l*5,Me+.1,l*3),i.dr.position.set(0,1.42,-.4),i.dr.pop(dn(Pt(t,.35,.75))*(1-Pt(t,1.68,1.78))),i.bang.position.set(-.3,2.02,-.3),i.bang.pop(dn(Pt(t,1.75,1.95))*(1-Pt(t,2.6,2.7)))},shot(i,t,e){if(t<e.face){let s=be(t/e.face);return{p:K(ot(1.7,.7,s),ot(1.65,1.3,s),ot(4.3,3.1,s)),l:K(ot(.05,-.1,s),ot(1.25,1.2,s),-.6),f:36,sh:.006+Mr(t,e)}}let n=be(Pt(t,e.face,e.sky));return{p:K(-.1,.95,ot(1.75,1.35,n)),l:K(-.33,ot(1.22,1.25,n),-.5),f:40,sh:.012+.02*n}}},duo:{name:"Hai ng\u01B0\u1EDDi chung nh\xE0",sky:"storm",vs:[1,3],cut:{face:3.2,sky:4.9,hit:6.1,relic:9,end:12.3,far:[2.3]},stage(i){i.men=Qa(i,this.vs);let t=(n,s,r,a)=>{let o=Kt(Va(r));return o.position.set(n,r/2,s),o.rotation.y=a,i.inn.add(o),o};t(-.92,-.5,.46,.2),t(.92,-.5,.46,-.2),t(0,-.35,.56,0),i.lan=sy(),i.lan.position.set(0,.56,-.5),i.inn.add(i.lan),i.bulb=new te;let e=[["A","\u2660",Bt],["K","\u2665","#d92b2b"],["7","\u2663",Bt],["Q","\u2666","#d92b2b"],["J","\u2660",Bt],["9","\u2665","#d92b2b"],["3","\u2663",Bt],["2","\u2666","#d92b2b"]];i.cards=e.map(n=>{let s=fc(.17,.24,iy(...n));return i.inn.add(s),s}),i.bang=[0,1].map(()=>{let n=Si([.3,.38],Ka("!","#ffd21f"));return i.inn.add(n),n}),i.heart=Si([.42,.52],Ka("\u2665","#ff5c7a")),i.inn.add(i.heart)},act(i,t,e){let[n,s]=i.men,r=be(Pt(t,2.3,2.5)),a=dn(Pt(t,2.7,3.1)),o=be(Pt(t,4,4.32)),l=a>.5?$a(t,.012):0,c=Math.sin(Pt(t,.6,1.3)*Me),h=Math.sin(Pt(t,2.3,2.6)*Me)*.15,f=Math.sin(o*Me)*.5;n.position.set(ot(-.92,.22,o)+l,.37+h+f+.1*o,ot(-.42,-.28,o)),n.rotation.y=ot(.85,.55,o),s.position.set(.92-.02*o-l,.37+h*.8,-.42),s.rotation.y=ot(-.85,-.5,o);let d=a>.1?null:r>.3?{eye:"wide",mouth:"o",m:.2,sweat:1,brow:.5,lift:.5}:0;n.pose({...Xi,L:Ae(Ae([.13,.36,.32],[.4,.66,.12],a),[.24,.4,.36],o),R:Ae(Ae([-.13,.36-.1*c,.32+.16*c],[-.4,.66,.12],a),[-.06,.46,.42],o),look:ot(-.12,.4,a)*(1-o)-.1*o,yaw:ot(0,-.3,a)*(1-o),roll:.22*o,lean:.22*o,tilt:-.1*o,FL:Ae(Xi.FL,[.16,.22,.2,.3],o),FR:Ae(Xi.FR,[-.14,.3,-.12,.8],o),hop:.12*Math.sin(Pt(t,3.1,3.5)*Me),face:o>.4?{eye:"shut",mouth:"wavy",tear:.7+.3*Math.sin(t*12),brow:1,sweat:1}:d||(a>.1?Es(t,a,{gloom:a*.6}):{eye:"dot",lid:Ja(t,.3),mouth:"grin",px:.3,brow:-.5})}),s.pose({...Xi,L:Ae(Ae([.13,.36,.32],[.4,.66,.12],a),[.1,.42,.42],o),R:Ae(Ae([-.13,.36,.32],[-.4,.66,.12],a),[-.24,.42,.34],o),look:ot(-.14,.4,a)*(1-o)-.06*o,yaw:ot(0,.3,a)*(1-o),roll:-.2*o+.06*Math.sin(t*5)*(1-r),sq:.1*Math.sin(Pt(t,4.2,4.5)*Me),hop:.12*Math.sin(Pt(t,3.1,3.5)*Me),face:o>.4?{eye:"cry",mouth:"wavy",tear:.5+.5*Math.abs(Math.sin(t*7)),brow:1,blush:1}:d||(a>.1?Es(t,a,{gloom:a*.6}):{eye:"dot",lid:Ja(t,.9),mouth:"flat",sweat:vs(1.1,1.4,t),px:-.2,py:-.3,brow:.5})});let u=Math.max(0,t-2.72);i.cards.forEach((p,x)=>{let m=x<3?0:x<6?1:2,_=x*2.4,M,S;if(m<2){let v=m?s:n,T=x%3-1,y=m?-1:1;M=K(v.position.x+y*.3+T*.05*y,v.position.y+.47+(1-Math.abs(T))*.02,v.position.z+.3+T*.02),S=[-.25,y*.55,-T*.35*1]}else M=K(.12*(x%2?1:-1),.575+x*.001,-.14),S=[-Me/2,0,x];u>0&&(M.x+=Math.sin(_)*.7*u,M.y+=2.1*u-1.5*u*u,M.z+=.35*u+Math.cos(_)*.3*u,S=[S[0]+u*(4+x),S[1]+u*5,S[2]+u*3]),M.y<.02&&(M.y=.02,S=[-Me/2,0,x]),p.position.copy(M),p.rotation.set(...S)}),i.lan.rotation.z=Math.sin(t*24)*.12*Math.exp(-Math.max(0,t-2.3)*2.5)*r,i.bang.forEach((p,x)=>{let m=i.men[x].position;p.position.set(m.x,m.y+1.6,m.z),p.pop(dn(Pt(t,2.35+x*.06,2.55+x*.06))*(1-Pt(t,3,3.1)))}),i.heart.position.set(.6,1.86+.06*Math.sin(t*6),-.2),i.heart.pop(dn(Pt(t,4.35,4.6))*(1+.1*Math.sin(t*14)))},shot(i,t,e){if(t<e.face){let r=be(t/e.face);return{p:K(ot(-1.3,.1,r),ot(1.7,1.35,r),ot(4.7,3.5,r)),l:K(0,ot(1.05,1.1,r),-.5),f:37,sh:.006+Mr(t,e)}}let n=Pt(t,e.face,e.sky),s=be(Pt(t,4,4.35));return{p:K(ot(0,.35,s),ot(1,1.15,s),ot(2.6,2.3,s)),l:K(ot(0,.57,s),ot(1.2,1.24,s),-.45),f:42,sh:.012+.015*n}}},trio:{name:"Ba ng\u01B0\u1EDDi",sky:"dusk",vs:[3,2,1],cut:{face:3.3,sky:5.1,hit:6.3,relic:9.2,end:12.5,far:[2.4]},lamp:[0,.4,.5,1.3],stage(i){i.men=Qa(i,this.vs),i.inn.add(i.bulb=i.tet?mc():yc()),i.bulb.position.set(-1.3,2.7,-.2);let t=(n,s,r,a)=>{let o=Kt(Va(r));o.position.set(n,r/2,s),o.rotation.y=a,i.inn.add(o)};t(-1,-.42,.44,.3),t(1,-.42,.44,-.3),t(0,-1.12,.5,0),i.inn.add(Kt([...[0,1,2,3,4,5,6].map(n=>[new ss(.085,0),n%2?"#a9a298":"#8f887d",[Math.cos(n*.9)*.3,.05,-.12+Math.sin(n*.9)*.3],[n,n*2,0]]),...[0,1,2].map(n=>[P.cyl(.035,.035,.5,8),"#8a5a35",[0,.06,-.12],[Me/2,0,n*1.05]])])),i.pot=Kt([[P.cyl(.29,.25,.26,26,1),"#5d6675",[0,.13,0]],[P.tor(.29,.02),"#8892a3",[0,.26,0],[Me/2,0,0]],[P.cyl(.27,.27,.02,26),"#f0a23c",[0,.21,0]],...[-1,1].map(n=>[P.tor(.055,.016),"#3a414d",[n*.33,.2,0]]),[P.ball(.06,12,8),"#fff6e0",[.1,.22,.05],[0,0,0],[1,.4,1]],[P.ball(.035,10,8),"#ffb02e",[.1,.24,.05],[0,0,0],[1,.5,1]],...[0,1,2,3].map(n=>[P.tor(.07,.012),"#ffe08a",[Math.cos(n*1.7)*.13-.03,.222,Math.sin(n*1.7)*.13],[Me/2,0,n]])],1,!0),i.inn.add(i.pot),i.lid=Kt([[P.lathe([[0,.085],[.12,.075],[.25,.04],[.33,0],[.33,-.02],[0,-.02]],28),"#8e9aad"],[P.ball(.045,12,8),"#e2352f",[0,.12,0]]],1,!0),i.inn.add(i.lid);let e=()=>Kt([-1,1].map(n=>[P.cyl(.009,.006,.46,6),"#c98f56",[n*.02,0,0],[0,0,n*.05]]),.6);i.st=[e(),e()],i.nd=[0,1].map(()=>{let n=new te;for(let s=0;s<5;s++){let r=Kt([[P.cyl(.012,.012,1,6),"#ffe08a",[0,-.5,0]]],.5);r.position.x=(s-2)*.021,n.add(r)}return n}),i.inn.add(...i.st,...i.nd),i.bang=[0,1,2].map(()=>{let n=Si([.3,.38],Ka("!","#ffd21f"));return i.inn.add(n),n})},act(i,t,e){let[n,s,r]=i.men,a=be(Pt(t,2.4,2.6)),o=dn(Pt(t,2.85,3.2)),l=be(Pt(t,3.95,4.2)),c=be(Pt(t,4.15,4.45)),h=Math.sin(Pt(t,2.4,2.7)*Me)*.15,f=Math.sin(c*Me)*.45,d=o>.5?$a(t,.011):0;Iu(i,t,e),n.position.set(ot(-1,-.68,c)+d,.35+h+f,ot(-.42,-.78,c)),n.rotation.y=ot(.85,.5,c),r.position.set(ot(1,.68,c)-d,.35+h*.8+f,ot(-.42,-.78,c)),r.rotation.y=ot(-.85,-.5,c),s.position.set(-d*.6,.41+h*.7+.13*c,-1.06),s.rotation.y=0;let u=C=>{let E=(t+C*.75)%1.5/1.5;return t<2.4?be(Pt(E,.15,.55))*(1-be(Pt(E,.82,1))):ot(.6,0,a)},p=u(0),x=u(1),m=[-.12,ot(.34,.62,p),.42],_=[.12,ot(.34,.62,x),.42],M=a>.3?{eye:"wide",mouth:"o",m:.25,sweat:1,brow:.5,lift:.5}:null,S=Math.abs(Math.sin(t*8));n.pose({...Xi,L:Ae(Ae([.16,.3,.32],[.4,.68,.12],o),[.16,.44,.4],c),R:Ae(Ae(m,[-.4,.68,.12],o),[-.2,.52,.36],c),look:ot(-.16+.1*p,.42,o)*(1-c),roll:.2*c,yaw:-.1*o*(1-c),hop:.12*Math.sin(Pt(t,3.15,3.5)*Me),face:c>.4?{eye:"cry",mouth:"wavy",tear:.5+.5*S,brow:1,blush:1}:o>.1?Es(t,o,{gloom:o*.6}):M||{eye:p>.6?"happy":"dot",mouth:p>.6?"o":"smile",m:.25,blush:1,lid:Ja(t,.2)}}),r.pose({...Xi,R:Ae(Ae([-.16,.3,.32],[-.4,.68,.12],o),[-.16,.44,.4],c),L:Ae(Ae(_,[.4,.68,.12],o),[.2,.52,.36],c),look:ot(-.16+.1*x,.42,o)*(1-c),roll:-.2*c,yaw:.1*o*(1-c),hop:.12*Math.sin(Pt(t,3.15,3.5)*Me),face:c>.4?{eye:"shut",mouth:"scream",m:.4+.3*S,tear:1,brow:1}:o>.1?Es(t,o,{gloom:o*.6}):M||{eye:x>.6?"happy":"dot",mouth:x>.6?"o":"grin",m:.25,blush:1,lid:Ja(t,.8)}});let v=Math.sin(t*7)*(1-a),T=[.24,.3+.04*v,.36];s.pose({...Xi,L:Ae(Ae(T,[.42,.7,.12],o*(1-l)),[.36,.98,.08],l),R:Ae(Ae([-.24,.3-.04*v,.36],[-.42,.7,.12],o*(1-l)),[-.36,.98,.08],l),look:ot(ot(-.2,.42,o),-.05,l),roll:.07*Math.sin(t*2.4)*(1-a),sq:.1*Math.sin(Pt(t,4.2,4.5)*Me),hop:.12*Math.sin(Pt(t,3.15,3.5)*Me),face:l>.5?{eye:"shut",mouth:"wavy",sweat:1,brow:1,gloom:.5}:o>.1?Es(t,o):M||{eye:"happy",mouth:"grin",blush:1}});let y=K(.02,s.position.y+.27+.04*v,s.position.z+.5),g=K(s.position.x,s.position.y+1.2+.02*Math.sin(t*30)*l,s.position.z+.02);i.lid.position.lerpVectors(y,g,l),i.lid.position.y+=.25*Math.sin(l*Me),i.lid.rotation.set(ot(.75+.25*v,.06,l),0,d*2*l),i.lid.scale.setScalar(ot(1,1.5,l));let b=t>2.4?Math.exp(-(t-2.4)*2.2):0;i.pot.position.set(0,.2+Math.abs(Math.sin(t*19))*.07*b+.006*Math.sin(t*40),-.12),i.pot.rotation.z=Math.sin(t*23)*.1*b,[n,r].forEach((C,E)=>{let N=E?x:p,G=E?_:m,R=K(...G).applyAxisAngle(K(0,1,0),C.rotation.y).add(C.position),D=Math.max(0,t-2.9),U=i.st[E],V=i.nd[E],k=K(R.x+(E?-.13:.13),R.y-.02,R.z+.1);U.position.set(R.x+(E?-1:1)*(.09+.5*D),Math.max(.03,R.y+.03+2.2*D-5*D*D),R.z+.07+.3*D),U.rotation.set(.5+D*9,E?-.6:.6,(E?1:-1)*(1.15+D*5)),V.visible=N>.05&&a<.5,V.position.copy(k),V.children.forEach((Y,L)=>{let H=Math.max(.02,(k.y-.4)*(.85+.1*Math.sin(L*2)));Y.scale.set(1,H,1),Y.rotation.z=(E?-1:1)*.12+.05*Math.sin(t*9+L)})}),i.bang.forEach((C,E)=>{let N=i.men[E].position;C.position.set(N.x,N.y+1.62,N.z),C.pop(dn(Pt(t,2.45+E*.06,2.65+E*.06))*(1-Pt(t,3.1,3.2)))})},fx(i,t,e,n){if(!(t>=e.sky)){for(let s=0;s<5;s++)n.push(Xa(Math.cos(s*1.26)*.15,.03,-.08+Math.sin(s*1.26)*.12,.15+.04*Math.sin(t*8+s*2),s*1.7+1,1,1.15,.8));for(let s=0;s<9;s++){let r=(t*.42+s/9)%1;n.push(wi(Math.sin(s*2.1+t*.6)*.1*(1+r)+r*.1,.5+r*1.15,-.16,.11+.26*r,.2+r*.78,s+Math.floor(t*.42+s/9)*.7,{c:Ss,al:.3*Math.min(1,r*6)*(1-.75*Pt(t,2.9,3.3)),den:2.4}))}for(let s=0;s<7;s++){let r=(t*.7+s*.37)%1,a=Math.sin(s*3.3)*.2+Math.sin(t*3+s)*.05,o=.15+r*.9;n.push(xr(K(a,o,.05),K(a,o-.025,.05),.006,1-r*.6,1.8*Math.sin(r*Me)))}}},shot(i,t,e){if(t<e.face){let r=be(t/e.face);return{p:K(ot(1.7,.25,r),ot(1.9,1.5,r),ot(4.6,3.5,r)),l:K(0,ot(.9,1.02,r),-.6),f:38,sh:.006+Mr(t,e)}}let n=Pt(t,e.face,e.sky),s=be(Pt(t,4.05,4.45));return{p:K(ot(-.1,.15,n),ot(1.05,1.2,s),ot(2.75,2.05,s)),l:K(0,ot(1.15,1.28,s),-.75),f:44,sh:.012+.015*n}}},king:{name:"B\xEAn b\xE0n b\u1EA3n \u0111\u1ED3",sky:"dawn",vs:[2],cut:{face:3.1,sky:5.2,hit:6.5,relic:9.3,end:12.8,far:[2.4]},stage(i){i.men=Qa(i,this.vs);let t=i.o.team,e=Be[t],n=Be[t==="a"?"b":"a"];i.inn.add(i.bulb=i.tet?mc():yc()),i.bulb.position.set(-1.2,2.7,.1);let s=Kt([[P.box(1.9,.09,.95),"#c98f56",[0,.5,0]],...[-1,1].flatMap(l=>[-1,1].map(c=>[P.box(.13,.48,.13),"#a5673a",[l*.8,.24,c*.36]]))]);s.position.set(-.2,0,-.12),i.inn.add(s);let r=fc(1.6,.78,nn(1024,500,(l,c,h)=>{l.fillStyle=n.land,l.fillRect(0,0,c,h/2),l.fillStyle=e.land,l.fillRect(0,h/2,c,h/2),l.fillStyle="#f3dfa9",l.fillRect(0,h/2-44,c,88),l.fillStyle="#17b3d3",l.fillRect(0,h/2-32,c,64),l.strokeStyle="#0f223644",l.lineWidth=4;for(let d=0;d<=c;d+=64)l.beginPath(),l.moveTo(d,0),l.lineTo(d,h),l.stroke();for(let d=0;d<=h;d+=62)l.beginPath(),l.moveTo(0,d),l.lineTo(c,d),l.stroke();let f=(d,u,p)=>{l.fillStyle=p.main,l.strokeStyle="#fff3da",l.lineWidth=6,l.fillRect(d,u,56,50),l.strokeRect(d,u,56,50),l.beginPath(),l.moveTo(d,u),l.lineTo(d+56,u+50),l.moveTo(d+56,u),l.lineTo(d,u+50),l.strokeStyle=p.light,l.stroke()};for(let[d,u]of[[70,30],[330,90],[580,24],[840,110]])f(d,u,n),f(d,h-u-50,e);l.strokeStyle=Bt,l.lineWidth=12,l.strokeRect(6,6,c-12,h-12)}));r.rotation.x=-Me/2,r.position.set(-.2,.552,-.12),i.inn.add(r);let a=(l,c,h)=>[[P.cyl(.014,.014,.22,6),Bt,[l,.66,c]],[P.ext([[0,0],[.13,.045],[0,.09]],.015),h,[l,.68,c]],[P.cyl(.04,.05,.03,12),"#a5673a",[l,.565,c]]];i.inn.add(Kt([...a(-.75,.06,e.main),...a(-.3,.1,e.main),...a(.3,.04,e.main),...a(-.6,-.36,n.main),...a(.15,-.38,n.main)],.8));let o=i.fl=ry(t);o.position.set(-1.55,1.75,-1.6),o.scale.setScalar(1.35),i.inn.add(o),i.stick=Kt([[P.cyl(.016,.022,.62,8),"#a5673a",[0,.22,0]],[P.ball(.03,8,6),"#e2352f",[0,.53,0]]]),i.men[0].body.add(i.stick),i.bang=Si([.34,.42],Ka("!","#ffd21f")),i.inn.add(i.bang)},act(i,t,e){let n=i.men[0],s=be(Pt(t,2.4,2.6)),r=dn(Pt(t,2.75,3.1)),a=dn(Pt(t,4,4.3)),o=be(Pt(t,3.75,4)),l=Math.sin(Pt(t,2.4,2.72)*Me)*.16,c=Math.sin(t*4.2);n.position.set(-.2+(r>.5&&a<.5?$a(t,.01):0),.12+l,-.95),n.rotation.y=.08,Iu(i,t,e),i.fl.wave(t*.35,.03);let h=[-.3+.22*Math.sin(t*2.1),.5+.05*c,.34];n.pose({L:Ae([.33,.47,.28],[.36,.22,.05],Math.max(s*.5,a)),R:Ae(Ae(h,[-.42,.62,.1],r*(1-o)),[-.31,.94,.33],a),look:ot(ot(-.2,.4,r),.04,o),yaw:.25*Math.sin(t*2.1)*(1-s),sq:-.05*a+.03*c*(1-s),cape:.1+.1*l*6,hop:.2*Math.sin(Pt(t,2.75,3.2)*Me),face:a>.3?{eye:"cry",mouth:"wavy",brow:-.35,tear:Pt(t,4.45,5.1),blush:.8}:o>.5?{eye:"calm",mouth:"flat",brow:0}:r>.1?Es(t,r):s>.3?{eye:"wide",mouth:"o",m:.2,sweat:1,lift:.5,brow:.5}:{eye:"dot",lid:Ja(t,.6),mouth:"grin",brow:-.8,py:-.3}}),i.stick.visible=s<.5,i.stick.position.set(...h),i.stick.rotation.set(1.05,0,.25*Math.sin(t*2.1)),i.bang.position.set(-.2,2,-.8),i.bang.pop(dn(Pt(t,2.45,2.65))*(1-Pt(t,3,3.1)))},shot(i,t,e){if(t<e.face){let s=be(t/e.face);return{p:K(ot(1.5,.6,s),ot(2.2,1.65,s),ot(4.2,3,s)),l:K(ot(-.1,-.2,s),ot(.95,1.15,s),-.7),f:37,sh:.006+Mr(t,e)}}let n=be(Pt(t,e.face,e.sky));return{p:K(ot(.25,-.05,n),1.08,ot(1.75,1.3,n)),l:K(-.24,ot(1.12,1.1,n),-.95),f:38,sh:.006+.012*n*(1-Pt(t,4,4.3))}}},squad:{name:"C\u1EA3 nh\xF3m",sky:"day",vs:[0,1,2,3],cut:{face:2.7,sky:4.1,hit:5.3,relic:8.3,end:11.8,far:[.8,2.1,3.3]},spots:[[.8,-4.6,1.5],[2.1,4.8,3],[3.3,-3.6,5.4]],stage(i){i.men=Qa(i,this.vs),i.bulb=new te,this.X=[0,-.95,.95,.05],this.D=[0,.85,1.15,1.9]},act(i,t,e){i.men.forEach((n,s)=>{let r=15+s,a=t*r+s*1.9,o=Math.sin(a),l=Math.cos(a),c=3.1-this.D[s]+1.55*Math.min(t,e.hit),h=this.X[s]*vs(1.7,3.2,c)+Math.sin((c-1.8)*.22)*1.1*vs(2,5,c),f=m=>[0,.09+Math.max(0,Math.cos(m))*.2,Math.sin(m)*.26,-Math.sin(m)*.7],d=f(a),u=f(a+Me);d[0]=.11,u[0]=-.11,n.position.set(h,.06+Math.abs(l)*.1,c),n.rotation.y=.12*Math.sin(t*2+s);let p=s===1||s===2?vs(1.5,1.8,t)*(1-vs(2.5,2.7,t)):0,x=Math.sin(t*21+s*2);n.pose({FL:d,FR:u,lean:.16,tilt:o*.09,L:[.36,.82+x*.1,.06],R:[-.36,.82-x*.1,.06],yaw:p*(s%2?-1:1)*.8,look:.12+.12*vs(2.7,3,t),hop:Math.max(0,l)*.05,roll:-o*.08,face:[{eye:"wide",mouth:"scream",m:.6+.4*Math.abs(x),sweat:1,brow:1,lift:1,py:.5},{eye:"shut",mouth:"scream",m:.8,tear:.6+.4*Math.abs(x),brow:1},{eye:"wide",mouth:"wavy",sweat:1,gloom:1,brow:.8,px:p,blush:.2},{eye:"cry",mouth:"scream",m:.5+.3*x,tear:1,brow:1}][s]})})},shot(i,t,e){let n=i.men[0].position;if(t<e.face){let r=t/e.face;return{p:K(n.x+ot(.9,1.3,r),ot(.85,1.15,r),n.z+ot(3.6,3.3,r)),l:K(n.x*.8,ot(1.1,.95,r),n.z-.6),f:42,sh:.012+Mr(t,e)}}let s=Pt(t,e.face,e.sky);return{p:K(n.x+ot(-.7,-.45,s),.85,n.z+ot(2.5,2.05,s)),l:K(n.x,.92,n.z-.6),f:44,sh:.02+Mr(t,e)}},boom:(i,t)=>({p:K(ot(-1.6,-2.1,t),ot(1.3,1.9,t),ot(16.4,17.6,t)),l:K(.4,ot(2.1,3.1,t),2),f:43,sh:i>0?.012+.35*Math.exp(-i*2.2):.012})}},Pu=i=>[...String(i)].reduce((t,e)=>Math.imul(t^e.codePointAt(0),16777619)>>>0,2166136261)>>>9,wc=(i,t=0)=>i.length===1?(Pu(i[0].name)+t)%2?"king":"solo":i.length===2?"duo":i.length===3?"trio":"squad";var em=9,nm=["#ff2438","#ffb400","#ff4fa6","#a24dff","#2f8bff","#2fd05a","#ffb400"],ay=[[-5.1,-5,7.5,-8,3.8,0],[-4.3,5.4,8.4,-9,4.2,2],[-3.4,-7,6.6,-9,3.8,3],[-2.6,3.6,7.6,-9,4.2,0],[-1.9,-4,8.4,-9,4,1],[-1.35,-7,24,-13,6,0],[-1.15,8,19,-14,6,2],[-.9,-8,13,-14,5.5,3],[-.62,7,8,-12,5,0],[-.4,-5.5,6,-11,4,1],[.02,0,2,2.4,5.4,0],[.14,0,2.4,2.4,3.6,1],[.42,-3.6,4.6,1,3,0],[.6,3.8,5,1,3.2,2],[.8,.2,6.2,1.5,3.6,3],[1,-.4,8.6,-6,4.8,0],[1.3,-7,8,-7,4.4,2],[1.55,7.2,6.4,-6,4.2,0],[1.7,-3,5,1,3,3],[1.9,2,9,-7,4.2,2],[2.3,-4,7.6,-6,3.8,3],[2.75,5.4,8.2,-7,4,0],[3.2,-7.4,6.4,-7,3.6,2],[3.6,.6,8.4,-7,4.2,1],[4.1,6.6,6.8,-7,3.8,3],[4.6,-3.6,8.4,-7,4.2,0],[5.2,3,7.8,-7,4.2,2],[5.8,-6,7,-7,3.8,0]];function im(){let i=bn(2027),t=[],e=[],n=[],s=[],r=new Et,a=new Et;ay.forEach(([f,d,u,p,x,m],_)=>{let M=m===1?60:m===3?100:130;r.set(nm[(_+4)%7]),a.set(nm[_%7]),m===2&&r.set("#ffb400");for(let S=0;S<M;S++){let v;if(m===1){let b=S/M*6.283;v=[Math.cos(b),Math.sin(b)*.8,Math.sin(b)*.6]}else if(m===3){let b=S/M*6.283,C=S%7?.5+.5*Math.abs(Math.sin(b*2.5)):.2;v=[Math.cos(b)*C,Math.sin(b)*C,0]}else{let b=1-2*(S+.5)/M,C=S*2.39996,E=Math.sqrt(1-b*b),N=S%3?1:.5;v=[Math.cos(C)*E*N,b*N,Math.sin(C)*E*N]}let T=(m===2?2.4:1.5)+i()*.6,y=m===0&&S%3===0||m===3&&S%7===0?a:r,g=x*(.94+i()*.1);for(let b=0;b<em;b++)t.push(d,u,p),e.push(v[0]*g,v[1]*g,v[2]*g),n.push(f,T,b/em,m===2?1:0),s.push(y.r,y.g,y.b)}});let o=new _e,l=(f,d,u)=>o.setAttribute(f,new Yt(d,u));l("position",t,3),l("dir",e,3),l("inf",n,4),l("col",s,3);let c={t:{value:-1},px:{value:600},k:{value:1}},h=new Yr(o,new Ye({uniforms:c,transparent:!0,depthWrite:!1,blending:hs,blendSrc:Ta,blendDst:zi,vertexShader:`attribute vec3 dir,col;attribute vec4 inf;uniform float t,px;varying vec4 vC;
void main(){float a=t-inf.x-inf.z*(inf.w>.5?.42:.2),u=(t-inf.x)/inf.y;vec3 p=position;float k=1.-exp(-2.6*max(a,0.));p+=dir*k;p.y-=(inf.w>.5?1.15:.35)*a*a;vec4 e=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;
float on=step(0.,a)*step(u,1.),f=pow(1.-u,.6)*(1.-inf.z*.7);if(u>.7)f*=.55+.45*sin(t*60.+dir.x*40.);vC=vec4(mix(col*2.6,vec3(3.2),.4*step(inf.z,.01)*(1.-u)),on*f);gl_PointSize=on*px*(.33-.19*inf.z)*(1.-.35*u)/max(.5,-e.z);if(on<.5)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:"uniform float k;varying vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.1,d);gl_FragColor=vec4(vC.rgb,a*vC.a*k);}"}));return h.frustumCulled=!1,h.renderOrder=8,h.visible=!1,h.u=c,h}var Yi=Math.PI,oy=i=>{if(i<=0)return-1;if(i<.5)return i*.4;if(i<1.1){let t=i-.5;return .2+t*.4+t*t*.5}return .62+(i-1.1)},ly=i=>i.traverse(t=>{t.geometry&&t.geometry.dispose();for(let e of[].concat(t.material||[]))e.map&&(e.map.dispose(),e.dispose())}),Lu=i=>{let t=new oc({canvas:i,antialias:!1,powerPreference:"high-performance"});return t.shadowMap.enabled=!0,t.shadowMap.type=ls,t},Sr=class{constructor(t,e){this.own=!e,this.host=t,t.classList.add("ctc-scene"),t.innerHTML=`${e?"":"<canvas></canvas>"}<div class="s-rays"></div><div class="s-gun"></div><div class="s-end"></div><div class="s-flash"></div>`,this.R=e?e.R:Lu(t.querySelector("canvas")),this.cam=new hn(40,16/9,.08,220);let n=this.world=new Li;n.fog=new Wr(0,26,95),this.sun=new va(16777215,1),this.sun.castShadow=!0,Object.assign(this.sun.shadow,{bias:-6e-4,normalBias:.025,radius:2}),this.sun.shadow.mapSize.set(2048,2048),this.amb=new ya(16777215,1),this.glow=new xa(16752704,0,26,1.2),n.add(this.sun,this.sun.target,this.amb,this.glow),this.own&&(this.post=new vr(this.R)),this.rain=Np(),n.add(this.rain,this.arms=new te),n.add(this.scar=Op(),this.pyro=im()),n.add(this.leaves=Mp());let s=nn(200,200,r=>{r.translate(100,100),r.beginPath(),P.star(4,92,.2).forEach(([a,o],l)=>r[l?"lineTo":"moveTo"](a,o)),r.closePath(),r.lineJoin="round",r.lineWidth=10,r.strokeStyle="#ffb000",r.stroke(),r.fillStyle="#fffbe0",r.fill()});this.twinks=Array.from({length:4},()=>{let r=Si(2.1,s);return n.add(r),r}),this.streaks=Array.from({length:22},(r,a)=>{let o=new Wt(new Nn(.016,1.3,.016),new ye({color:"#ffffff",transparent:!0,opacity:.5,fog:!1}));return o.k=[a*2.39996%6.283,1.3+a*.618%1*2.6,a*.377%1],n.add(o),o}),this.ro=new ResizeObserver(()=>{this.size(),!this.raf&&this.t!=null&&this.seek(this.t)}),this.own&&(this.ro.observe(t),this.size())}size(){let t=Math.max(2,this.host.clientWidth),e=Math.max(2,this.host.clientHeight),n=Math.min(devicePixelRatio||1,2,2560/t);this.own&&(this.R.setPixelRatio(n),this.R.setSize(t,e,!1),this.post.size(Math.round(t*n),Math.round(e*n)),this.rect=[0,0,t,e]),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.fit()}fit(){if(!this.chars)return;let[t,e]=this.chars,n=Math.min(1,this.cam.aspect/1.78);((r,a)=>this.host.style.setProperty(r,a.toFixed(1)+"cqh"))("--fs",Math.min([16,16,14,10.5,8.5][Math.min(4,e)],(e>2?640:240)*n/t))}setup(t){this.clear(),this.o=t;let e=this.tet=t.tet!=null?!!t.tet:!!(globalThis.CTC&&CTC.festive),n=this.kind=qi[t.film]?t.film:wc(t.units),s=this.F={...qi[n],key:n,sky:(e?"tet-":"")+(t.sky||qi[n].sky),vs:qi[n].vs.map(v=>(v+(t.alt||0))%4)},r=this.cut=s.cut,a=this.S=Lp(s.sky),o=this.set=new te;this.world.add(o),this.world.fog.color.set(a.hor),o.add(this.sky=wp(s.sky),this.out=new te,this.inn=new te),this.out.add(this.land=Ip(t.team,s.sky,e),this.home=Cp(t.team,s.sky!=="day",n==="squad"?2.4:1.7,e)),this.inside=n!=="squad",this.inside&&(this.inn.add(Pp(t.team,s.sky,e)),e&&this.inn.add(this.parlor=vp(n==="king"))),s.stage(this),o.add(...this.men),this.smoke=Fp(s.spots);let l=this.men.length,c=[0,0,1.15,.95,.84][l];this.hats=this.men.map((v,T)=>{let y=t.units[T].leader,g=new te,b=y?Mc(1.15):yu(t.team,e);return b.position.y=y?.02:.03,g.add(b),g.scale.setScalar(l>2?.6:.74),g.X=(T-(l-1)/2)*c-(l<2?.52:(l<3,.3)),g.Z=7.3+(l>2?T%2*.12:0),g.leader=y,o.add(g),g}),this.souls=this.men.map((v,T)=>{let y=Vp({v:s.vs[T],leader:t.units[T].leader});return y.X=(T-(l-1)/2)*c+(l<2?.16:l<3?.22:.06),y.scale.setScalar(l>2?.68:.78),o.add(y),y});let h=t.gun&&Ai[t.gun.id]?t.gun:{id:"rain"},f=t.team==="a"?"b":"a",d=()=>Qp(h.id,f,e);this.art=Ai[h.id][1],this.arms.clear(),this.bomb=d(),this.bombs=Array.from({length:t.gun?Ai[h.id][2]:n==="squad"?3:0},d),this.arms.add(this.bomb,...this.bombs);let u=v=>this.host.querySelector(v),p=v=>String(v).replace(/[&<>"']/g,T=>`&#${T.charCodeAt(0)};`),x="\u0111\u1ED9i "+t.team.toUpperCase(),m=t.units.map(v=>p(v.name).replace(/ /g,"&nbsp;")),_=m.length-4,M=m.slice(0,4).join(", ")+(_>0?` v\xE0&nbsp;${_}&nbsp;ng\u01B0\u1EDDi&nbsp;n\u1EEFa`:""),S=M.replace(/&[^;]+;/g," ").length;this.host.style.setProperty("--sc",Be[t.team].main),this.chars=[S,m.length],this.fit(),u(".s-end").innerHTML=`<b>${M}</b><span>\u0111\xE3 oanh li\u1EC7t hi sinh</span><small>\u0110${x.slice(1)} ${t.left?(t.units.some(v=>v.leader)?"m\u1EA5t th\u1EE7 l\u0129nh, ":"")+"c\xF2n "+t.left+" qu\xE2n":"kh\xF4ng c\xF2n ai"}</small>`,this.gun=u(".s-gun"),this.gun.innerHTML=t.gun?`${window.CTC&&CTC.glyph&&CTC.WEAPONS[h.id]?`<i><svg viewBox="0 0 24 24">${CTC.glyph(h.id)}</svg></i>`:""}<div><span>\u0110\u1ED9i ${f.toUpperCase()} b\u1EAFn</span><b>${p(h.name||Ai[h.id][0])}</b></div>`:"",this.host.style.setProperty("--gc",Be[f].main),this.fin=u(".s-end"),this.flash=u(".s-flash"),this.rays=u(".s-rays")}launch(t){let e=this.men.length;this.men.forEach((n,s)=>{let r=s-(e-1)/2,a=t-.32-s*.06,o=Ze(a/1.3),l=this.twinks[s],c=n.from||(n.from=n.position.clone()),h=K(3.3+r*1.5,6.3+s%2*.5,-2);this.kind==="squad"&&h.set(r*2.6+.6,7.4+s%2*.6,-1),n.visible=a>0&&o<1||a<=0&&this.kind==="squad",a>0&&(this.fly(c,h,a,n.position),n.trail=[c,h,a],n.scale.setScalar(ot(1.1,.42,o*o)),n.rotation.set(-a*7,r*.4,a*5+s),n.pose({L:[.42,.6,.1],R:[-.42,.6,.1],FL:[.24,.12,.12,0],FR:[-.24,.12,.12,0],face:{eye:"dizzy",mouth:"scream",m:.8,soot:1,spin:a*6}})),l.position.copy(h);let f=(a-1.3)/.5;l.pop(f>0&&f<1?Math.sin(f*Yi):0),l.material.rotation=f*.8})}seek(t){let e=this.cut,n=this.F,s=this.S;this.t=t=Ze(t,0,e.end+(this.free?4:0)),ci.asp.value=this.cam.aspect,ci.fogC.value.set(s.hor);let r=oy(t-e.hit),a=r>=0,o=this.inside&&t<e.sky,l=t>=e.relic;this.inn.visible=o,this.out.visible=!o,this.sky.visible=!o,this.twinks.forEach(L=>{L.visible=!1}),this.men.forEach(L=>{L.visible=o||this.kind==="squad"&&!a,L.rotation.set(0,L.rotation.y,0)}),a?(this.men[0].from||(n.act(this,e.hit,e),this.men.forEach(L=>{L.from=this.inside?K(0,1.2,0):L.position.clone()})),l?this.men.forEach(L=>{L.visible=!1}):this.launch(r)):(n.act(this,Math.min(t,e.hit),e),this.men.forEach(L=>{L.from=null,L.scale.setScalar(1)}));let c=Pt(t,e.hit-.16,e.hit);this.home.step(r,c*Math.sin(c*9)),this.scar.visible=a;let h=this.scar.material.uniforms;h.k.value=be(Pt(r,0,.2)),h.hot.value=1.1*Math.exp(-Math.max(0,r)*.55)+.28,h.time.value=t;let f=jp(t,e),d=t>=e.sky&&!a;this.bomb.visible=d,this.bomb.position.copy(f),this.bomb.rotation.set(-.62+.4*Pt(t,e.hit-.5,e.hit)+Math.sin(t*11)*.07,Math.sin(t*5)*.25,Math.sin(t*9)*.09),this.bombs.forEach((L,H)=>{L.visible=d,L.position.copy(f).add(K([2.9,-3,1.5,-1.7,4,-4.4,.2][H],[-1.9,-3,-6,-7.5,-6.5,-7,-10][H]+Math.sin(t*3+H)*.15,[-1.6,-2,-3.8,-4.6,-5,-5.4,-6][H])),L.rotation.set(-.55,.3*Math.sin(t*4+H),.1*Math.sin(t*8+H))}),this.streaks.forEach(L=>{if(L.visible=d&&Math.sin(L.k[0])<.1,!L.visible)return;let[H,it,lt]=L.k,Nt=((lt+t*2.6)%1-.5)*12;L.position.set(f.x+Math.cos(H)*it,f.y+Nt,f.z+Math.sin(H)*it),L.scale.y=1+lt*1.2}),this.land.boat.position.x=5-t*.25,this.land.boat.rotation.z=Math.sin(t*2)*.05,this.sky.drift(t);let u;if(t<e.sky)u=n.shot(this,t,e);else if(t<e.hit-.34)u=tm(this,t,e);else if(l){let L=be(Pt(t,e.relic,e.end)),H=this.men.length;u={p:K(ot(.55,.15,L),ot(1,.95,L),ot(11.6,11.1,L)+(H>2?.35:0)),l:K(0,.98,6.8),f:34,sh:.003}}else{let L=t-e.hit,H=be((L+.34)/3);u=n.boom?n.boom(L,H):{p:K(ot(3.3,3.9,H),ot(1.2,1.7,H),ot(12.2,13.6,H)),l:K(ot(.1,.5,H),ot(1.9,3.1,H),0),f:43,sh:L>0?.012+.38*Math.exp(-L*2.2):.01}}this.cam.aspect<1.5&&(u.f=Math.atan(Math.tan(u.f*Yi/360)*Math.min(1.45,1.5/this.cam.aspect))*360/Yi);let p=this.cam,x=t*9;p.position.copy(u.p).add(K(Fa(x,1)*u.sh,Fa(x,4)*u.sh,Fa(x,8)*u.sh*.5)),Math.abs(p.fov-u.f)>.01&&(p.fov=u.f,p.updateProjectionMatrix()),p.lookAt(u.l),p.rotateZ(Fa(x,6)*u.sh*.3),p.updateMatrixWorld(),ci.fn.value.set(d?60:26,d?180:95),this.world.fog.near=ci.fn.value.x,this.world.fog.far=ci.fn.value.y;let m=s.wet?[.95,e.sky+.5,e.relic+.7,e.relic+.85].reduce((L,H)=>L+(t>H?Math.exp(-(t-H)*10):0),0):0;this.sky.flash.value=Math.min(1,m),o?(this.sun.color.set(n.sky==="dawn"?"#ffe9c4":"#ffe6bd"),this.sun.intensity=Yi*.72,this.sun.position.set(-2.4,5.2,5.4),this.amb.color.set(n.sky==="night"?"#c9b8e8":n.sky==="storm"?"#c3c8e0":"#ffd9c0"),this.amb.intensity=Yi*.52):(this.sun.color.set(s.sun),this.sun.intensity=s.sunI*(1+m),this.sun.position.copy(s.pos),this.amb.color.set(s.amb),this.amb.intensity=s.ambI);let _=s.star?1:0,M=s.wet?1:0;hp(this.tet?.95:_?.8:M?.85:1,this.tet?[1.05,.55,.6]:_?[.5,.62,1.1]:M?[.5,.6,.8]:n.sky==="day"?[.4,.55,.8]:[1.1,.55,.35]),Ms.heat.value=As[this.art]?.85+.15*Math.sin(t*31):0,Ms.time.value=t,uc.value.setRGB(...o?[.34,.24,.15]:this.tet?[.5,.3,.3]:_?[.3,.36,.6]:M?[.3,.35,.45]:n.sky==="day"?[.3,.36,.45]:[.6,.34,.24]),a&&uc.value.lerp(new Et(1.5,.6,.16),Math.exp(-r*1.4)*.8);let S=this.sun.shadow.camera,v=o?4:15;S.right!==v&&(Object.assign(S,{left:-v,right:v,top:v,bottom:-v,near:.5,far:45}),S.updateProjectionMatrix()),o?this.sun.target.position.set(0,.5,0):(this.sun.target.position.set(0,0,l?4:2),this.sun.position.add(this.sun.target.position));let T=.85+.15*Math.sin(t*17)*Math.sin(t*7);if(this.glow.position.set(.2,1.6,1.4),this.glow.intensity=a?56*Math.exp(-r*3)+10*T:0,!a&&n.lamp){let[L,H,it,lt]=n.lamp;this.glow.position.set(L,H,it),this.glow.intensity=o?lt*T:0}for(let[L,H,it]of n.spots||[])!a&&t>L&&t<L+1.2&&(this.glow.position.set(H,1.2,it),this.glow.intensity=60*Math.exp(-(t-L)*3.5));this.rain.visible=!!s.wet&&!o,this.rain.visible&&this.rain.draw(t,K().copy(p.position).addScaledVector(p.getWorldDirection(K()),5));let y=t-e.relic,g=this.men.length;this.hats.forEach((L,H)=>{L.visible=l;let it=y+.12-H*.09,lt=Ze(it/.5),Nt=it-.5,J=ot(4.5,.02,lt*lt),ct=(1-lt)*6;Nt>0&&(J=.02+Math.abs(Math.sin(Nt*7.5))*.4*Math.exp(-Nt*4.2),ct=Math.sin(Nt*11)*.45*Math.exp(-Nt*3)),L.position.set(L.X,J,L.Z),L.rotation.set(ct*.6,-.25+H*.3+(1-lt)*5,(L.leader?-.12:-.16)+ct)}),this.souls.forEach((L,H)=>{let it=y-.75-H*.13,lt=dn(Ze(it/.7)),Nt=Ze((y-1.5)/1.8);if(L.visible=l&&it>0,!L.visible)return;let J=(g>2?.68:.78)*Ze(lt,.01,1.2),ct=this.kind==="duo";L.scale.set(J*(2-Ze(it/.5,.6,1)),J,J),L.position.set(L.X*(ct?.8:1)+Math.sin(t*1.6+H*2)*.035,ot(-.1,.26,lt)+.12*Nt+Math.sin(t*2.4+H*1.3)*.035,6.95-(g>2?H%2*.25:0)),L.rotation.set(0,ct?H?-.35:.35:.12*Math.sin(t*1.3+H),Math.sin(t*1.9+H)*.05);let At=it>.9&&(!ct||H===1);L.act(t,{wave:At,hug:ct&&H===0,face:it<.75?{eye:"dot",mouth:"o",m:.1,blush:1,lift:.6}:this.kind==="king"?{eye:"happy",mouth:"smile",blush:1}:{eye:H%2?"calm":"happy",mouth:H%3?"smile":"grin",blush:1}})});let b=Pt(t,e.sky+.08,e.sky+.3)*(1-Pt(t,e.hit-.14,e.hit));this.gun.style.opacity=b?1:0,this.gun.style.transform=`translateX(${((1-dn(b))*-110).toFixed(1)}%)`;let C=Pt(t,e.relic+.5,e.relic+.85);this.fin.style.opacity=Math.min(1,C*2),this.fin.style.transform=`scale(${ot(.6,1,dn(C)).toFixed(3)})`;let E=t>=e.face&&t<e.sky&&!(this.kind==="king"&&t>3.75)&&!(this.kind==="duo"&&t>4.2)||d&&t>e.hit-.34;this.rays.style.opacity=E?.85:0,this.rays.style.transform=`rotate(${Math.floor(t*14)*37}deg)`;let N=this.flash.style,G=[e.sky,e.relic].reduce((L,H)=>Math.max(L,t>=H?1-(t-H)/.14:0),0);N.background="#fff",N.opacity=a&&t-e.hit<.4?1-(t-e.hit)/.3:G*.8,!this.free&&t>e.end-.4&&(N.background=Bt,N.opacity=Pt(t,e.end-.4,e.end));let R=o?[]:this.smoke(t,r,a),D=this.post.fire.u,U=L=>K(L.r,L.g,L.b).multiplyScalar(1/Math.max(L.r,L.g,L.b)).lerp(K(1,1,1),.5);n.fx&&n.fx(this,t,e,R),this.extra(t,e,r,o,d,a,l,R),D.L.value.copy(this.sun.position).sub(this.sun.target.position).normalize().transformDirection(p.matrixWorldInverse),D.amb.value.copy(U(this.amb.color)).multiplyScalar(o?.95:s.star&&!this.tet?.62:.85),D.sunc.value.copy(U(this.sun.color)).multiplyScalar(s.star&&!o&&!this.tet?.5:s.wet&&!o?.55:.8);let V=this.post.shock,k=t-e.hit;if(V.w=0,k>0&&k<1){let L=K(0,1,0),H=-L.clone().applyMatrix4(p.matrixWorldInverse).z;L.project(p),V.set(L.x/2+.5,L.y/2+.5,(.6+13*(1-Math.exp(-k*2.4)))/H/Math.tan(p.fov*Yi/360)/2,1.15*Math.pow(1-k,1.4))}let Y=this.post.lens;if(Y.focus=d&&t<e.hit-.34?p.position.distanceTo(f)+.3:p.position.distanceTo(u.l),Y.blur=o?.55:d&&t<e.hit-.34?1:l?1.1:0,Y.ray.z=0,a&&k<2.4){let L=K(0,1.4+Math.min(3,k*2.2),0).project(p);Y.ray.set(L.x/2+.5,L.y/2+.5,1.5*Math.exp(-k*1.3)*Ze(k*6))}else if(d&&As[this.art]){let L=K(0,1.6,0).applyQuaternion(this.bomb.quaternion).add(f).project(p);L.z<1&&Y.ray.set(L.x/2+.5,L.y/2+.5,.55)}if(this.tet&&a){for(let L of R)if(L[5]===1){let H=[[1,.6,.68],[1,.84,.42],[.97,.93,.95]][Math.floor(L[7]*7)%3],it=r>.35?1:r/.35;for(let lt=0;lt<3;lt++)L[12+lt]=ot(L[12+lt],H[lt],.85*it);L[9]*=1-.5*it}}if(this.pyro.visible=this.tet&&!o,o&&this.tet&&this.parlor.act(t),this.leaves.visible=this.tet&&!o,this.leaves.visible){this.leaves.act(t,t-e.hit,d&&t<e.hit-.34?f:u.l,!0,d?-9:1);let L=Math.max(0,t-e.hit);this.land.yard.str.rotation.x=.05*Math.sin(t*1.7)+(a?.75*Math.sin(L*6.5)*Math.exp(-L*1.1):0)}this.pyro.visible&&(this.pyro.u.t.value=a?r:t-e.hit,this.pyro.u.px.value=this.post.H),this.post.draw(this.world,p,R,t,this.rect)}extra(t,e,n,s,r,a,o,l){let c=h=>{let f=Math.sin(h*91.7)*4375.5;return f-Math.floor(f)};if(s)for(let h of[...e.far,e.face+.35]){let f=t-h;if(f>0&&f<1.9)for(let d=0;d<9;d++){let u=f-c(d+h)*.3,p=u/1.5;u>0&&p<1&&l.push(wi(-2.3+d*.58,2.85-1.5*u-.5*u*u,-1.1+c(d*3)*.9,.16+.42*p,.25+p*.7,d+h,{c:_r,al:.5,den:5}))}}if(r)for(let[h,f]of[this.bomb,...this.bombs].entries()){let d=f.position,u=As[this.art],p=K(0,1,0).applyQuaternion(f.quaternion),x=h?2:4;if(u){let m=(v,T,y)=>{let g=K(v,u[0],0).applyQuaternion(f.quaternion).add(d),b=T*2.7*(.92+.16*c(Math.floor(t*30)+h));l.push(Up(g,K().copy(p).multiplyScalar(b).add(g),y*(.94+.12*c(Math.floor(t*40))),h*1.7+v,1,1.6))};m(0,u[1],u[2]),this.art==="heavy"&&(m(-.84,.55,.24),m(.84,.55,.24));let _=u[1]*2.1,M=h?7:15,S=t*11%1;for(let v=0;v<M;v++){let T=_+(v+S)*.42,y=v-Math.floor(t*11),g=(v+S)/M;l.push(wi(d.x+p.x*(u[0]+T)+(c(y)-.5)*.3*g-T*.05,d.y+p.y*(u[0]+T),d.z+p.z*(u[0]+T)+(c(y+7)-.5)*.3*g-T*.05,.2+.52*g,.12+g*.72,c(y)*7+h,{c:Ss,al:.85*Ze((v+S)*.7),den:6,heat:v<3?.8:0,glow:1.3*Math.exp(-(v+S)*.45)}))}}if(this.tet)for(let m=0;m<(h?10:26);m++){let _=m*7+h*31,M=(c(_)+t*(1.6+c(_+1)))%1,S=K(Math.cos(_)*.5*M,(u?u[0]:1.35)+M*(1.6+1.8*c(_+2)),Math.sin(_*1.7)*.5*M).applyQuaternion(f.quaternion).add(d);l.push(xr(S,K().copy(p).multiplyScalar(-.16-.1*M).add(S),.02+.02*c(_+3),1.7-M,2.4*(1-M)))}if(this.art==="meteor")for(let m=0;m<x+3;m++){let _=m*2.4+h;l.push(Xa(d.x+Math.cos(_)*.72,d.y+.5+m%3*.3,d.z+Math.sin(_)*.4-.6,.95+.35*c(Math.floor(t*20)+m),m*1.9+h+t*3,.9,1.3,.7))}}if(r){for(let h=0;h<(As[this.art]?0:12);h++){let f=h*.34+t*9%1*.34;l.push(wi(this.bomb.position.x-f*.1,this.bomb.position.y+(As[this.art]?2.3:1.3)+f,this.bomb.position.z-f*.12,.16+f*.1,.3+f/4.2*.5,h-Math.floor(t*9),{c:Ss,al:.5,den:5}))}for(let h=0;h<12;h++){let f=c(h)*6.28,d=2.6+c(h+40)*3.4;l.push(wi(-1.4+Math.cos(f)*d,29-c(h+9)*13,.8-1.6*c(h+70)+Math.sin(f)*d*.8-2.4,1.2+c(h+5)*1.4,.3,h*1.3,{c:Ss,al:.85,den:4,wide:1.25}))}}a&&!o&&this.men.forEach((h,f)=>{if(!h.visible||!h.trail)return;let[d,u,p]=h.trail;for(let x=1;x<13;x++){let m=p-x*.05;if(m<=0)continue;let _=this.fly(d,u,m,K()),M=x/13;l.push(wi(_.x,_.y+.4,_.z,.2+.32*M,.25+M*.55,f*3+Math.floor(m*20)*.37,{c:x<4?Hi:Ss,heat:x<5?1.1:0,al:.75,den:7}))}})}fly(t,e,n,s){let r=Ze(n/1.3),a=1-Math.pow(1-r,1.7);return s.set(ot(t.x,e.x,a),ot(t.y,e.y,a)+Math.sin(a*Yi)*.8,ot(t.z,e.z,a)+Math.sin(a*Yi)*(this.inside?7.5:0))}clear(){this.set&&(this.world.remove(this.set),ly(this.set),this.set=null)}dispose(){this.clear(),this.ro.disconnect(),this.own&&(this.post.dispose(),this.R.dispose()),this.host.innerHTML=""}};var cy={a:[880,1350,2800],o:[560,980,2600],u:[370,820,2500],e:[600,1850,2700]},hy=[{k:1,s:1.12},{k:1.26,s:1.22},{k:.8,s:1},{k:1.12,s:1.17}],Du={k:.74,s:.95};function uy(i,t,e,n,s,r,a,o){let l=i.createGain(),c=i.createDelay(.5),h=i.createGain(),f=i.createBiquadFilter();l.gain.value=1.9,l.connect(t),l.connect(c),c.delayTime.value=.085,h.gain.value=.22,c.connect(h).connect(t),f.type="lowpass",f.frequency.setValueAtTime(900,e+n.sky),f.frequency.exponentialRampToValueAtTime(4200,e+n.hit),f.connect(l);let d=i.createBuffer(1,i.sampleRate,i.sampleRate),u=d.getChannelData(0);for(let y=0;y<u.length;y++)u[y]=Math.random()*2-1;let p=(y,g,b,{p:C,v:E=[[0,"a"]],g:N=.5,air:G=.25,vib:R=9,att:D=.04,hold:U=.6,to:V=l})=>{let k=e+Math.max(0,g),Y=i.createGain(),L=i.createGain(),H=i.createGain(),it=i.createOscillator(),lt=i.createGain(),Nt=i.createBufferSource(),J=i.createBiquadFilter(),ct=i.createGain(),At=i.createBufferSource(),kt=k+b+.03;Y.gain.setValueAtTime(1e-4,k),Y.gain.linearRampToValueAtTime(N,k+D),Y.gain.setValueAtTime(N,k+Math.max(D,b*U)),Y.gain.exponentialRampToValueAtTime(8e-4,k+b),Y.connect(V),it.frequency.value=6.4+y.k,lt.gain.value=R*y.k,it.connect(lt),Nt.buffer=At.buffer=d,Nt.loop=At.loop=!0,J.type="lowpass",J.frequency.value=40,ct.gain.value=130*y.k,Nt.connect(J).connect(ct),L.gain.value=.5,H.gain.value=G,At.connect(H).connect(L);for(let ft of[-9,8]){let Ct=i.createOscillator();Ct.type="sawtooth",Ct.detune.value=ft,C.forEach(([ve,Ot],Qt)=>Ct.frequency[Qt?"exponentialRampToValueAtTime":"setValueAtTime"](Ot*y.k,k+ve*b)),lt.connect(Ct.frequency),ct.connect(Ct.frequency),Ct.connect(L),Ct.start(k),Ct.stop(kt),o.push(Ct)}[[4.5,1.5],[7,1.15],[8,.7]].forEach(([ft,Ct],ve)=>{let Ot=i.createBiquadFilter(),Qt=i.createGain();Ot.type="bandpass",Ot.Q.value=ft,E.forEach(([ce,et],dt)=>Ot.frequency[dt?"exponentialRampToValueAtTime":"setValueAtTime"](cy[et][ve]*y.s,k+ce*b)),Qt.gain.value=Ct,L.connect(Ot).connect(Qt).connect(Y)});for(let ft of[it,Nt,At])ft.start(k,...ft===it?[]:[Math.random()*.9]),ft.stop(kt),o.push(ft)},x=(y,g)=>y+Math.random()*(g-y),m=y=>s==="king"?Du:hy[(a+y)%4],_=y=>{for(let g=0;g<Math.min(r,4);g++)y(m(g),g)},M=1/Math.sqrt(Math.min(r,4)),S=(y,g)=>p(y,g,.34,{p:[[0,250],[.35,470],[1,400]],v:[[0,"o"],[.3,"a"]],g:.5*M,air:.9,vib:0,att:.015,hold:.4}),v=(y,g,b,C=.8,E)=>p(y,g,b,{p:[[0,300],[Math.min(.3,.1/b),540],[.45,610],[.8,540],[1,350]],v:[[0,"o"],[Math.min(.3,.09/b),"a"],[.8,"a"],[1,"o"]],g:C*M,air:.3,vib:16,hold:.72,to:E}),T=(y,g,b,C=.5)=>{for(let E=0;g<b-.1;g+=.25+x(-.02,.03),E++){if(E%4===3){p(y,g,.2,{p:[[0,300],[1,420]],v:[[0,"e"]],g:.16*M,air:4,vib:0,att:.1,hold:.7});continue}p(y,g,.21,{p:[[0,470-E%4*34],[1,350-E%4*26]],v:[[0,"u"],[.4,"o"],[1,"u"]],g:C*M,air:.7,vib:14,att:.02,hold:.35})}};s==="squad"?_((y,g)=>{for(let b=.12+g*.21;b<n.sky-.3;){let C=Math.min(x(.45,.95),n.sky-b);g===2?T(y,b,b+C):v(y,b,C,.75),b+=C+x(.1,.3)}}):(_((y,g)=>S(y,n.far[0]+.08+g*.09)),s==="solo"&&v(m(0),2.88,n.sky-2.9,.85),s==="duo"&&_((y,g)=>{v(y,2.82+g*.09,1.12,.85),T(y,4.12+g*.11,n.sky)}),s==="trio"&&_((y,g)=>{v(y,2.95+g*.07,.98,.85),g===1?v(y,4.3,.8,.5):T(y,4.24+g*.06,n.sky)}),s==="king"&&(v(Du,2.86,.84,.8),T(Du,4.36,n.sky,.55))),_((y,g)=>{let b=n.sky+.2+g*.06;v(y,b,n.hit-b,1,f),p(y,n.hit+.62+g*.1,1.5,{p:[[0,480],[.3,660],[1,1050]],g:.75*M,air:.2,vib:22,att:.12,hold:.3}),p(y,n.relic+1.35+g*.16,1,{p:[[0,430],[.4,600],[1,480]],v:[[0,"u"]],g:.24*M,air:.5,vib:18,att:.2,hold:.4})})}var fy=i=>Math.min(1,Math.max(0,i));function sm(i,t,e,n,s=0,r=1,a=1,o=0,l="bomb",c=!1){let h=i.currentTime+.02+s,f=i.createGain(),d=[];f.gain.value=r,f.connect(t);let u=i.createBuffer(1,i.sampleRate*3,i.sampleRate),p=u.getChannelData(0);for(let R=0;R<p.length;R++)p[R]=Math.random()*2-1;let x=(R,D,U)=>{R.gain.setValueAtTime(1e-4,h+D);for(let[V,k]of U)R.gain.linearRampToValueAtTime(Math.max(1e-4,k),h+D+V)},m=(R,D,U,V,k,Y="lowpass",L=.7)=>{let H=i.createBufferSource(),it=i.createBiquadFilter(),lt=i.createGain();H.buffer=u,H.loop=!0,it.type=Y,it.Q.value=L,it.frequency.setValueAtTime(U,h+R),it.frequency.exponentialRampToValueAtTime(V,h+R+D),x(lt,R,k),H.connect(it).connect(lt).connect(f),H.start(h+R,Math.random()*2),H.stop(h+R+D),d.push(H)},_=(R,D,U,V,k,Y="sine")=>{let L=i.createOscillator(),H=i.createGain();L.type=Y,L.frequency.setValueAtTime(U,h+R),L.frequency.exponentialRampToValueAtTime(V,h+R+D),x(H,R,k),L.connect(H).connect(f),L.start(h+R),L.stop(h+R+D),d.push(L)},M=(R,D,U=1)=>{m(R,4.5*U,5200*(D>.6?1:.2),55,[[.006,1.1*D],[.18,.8*D],[1.1*U,.4*D],[4.4*U,0]]),_(R,2.4*U,96,21,[[.008,1.1*D],[.5*U,.75*D],[2.3*U,0]]),D>.6&&_(R,.3,190,40,[[.004,.8],[.28,0]],"triangle")},S=(R,D,U,V=1,k=0)=>{let Y=globalThis.CTC&&CTC.noises&&CTC.noises[R];if(!Y||!Y.length){M(D,U*.5,.4);return}let L=i.createBufferSource(),H=i.createGain();L.buffer=Y[d.length%Y.length],L.playbackRate.value=V,H.gain.setValueAtTime(U,h+D),k&&(H.gain.setValueAtTime(U,h+D+k*.6),H.gain.linearRampToValueAtTime(0,h+D+k)),L.connect(H).connect(f),L.start(h+D),k&&L.stop(h+D+k),d.push(L)},v=(R,D,U=92)=>{_(R,.3,U,U*.42,[[.003,D],[.28,0]]),m(R,.06,1100,300,[[.002,D*.45],[.055,0]])},T=(R,D)=>{[523,787,1181,1646].forEach(U=>_(R,.4,U,U,[[.002,D*.12],[.38,0]],"square")),m(R,.4,6e3,5200,[[.002,D*.5],[.38,0]],"highpass")},y=(R,D,U=.17,V=.9)=>{let k=440*Math.pow(2,(D-69)/12);_(R,V,k*.97,k,[[.004,U],[.12,U*.5],[V-.02,0]],"triangle"),_(R,V*.5,k*2,k*2.002,[[.003,U*.35],[V*.45,0]])},g=[67,69,72,69,72,74,76,0,76,79,76,74,72,0,74,0,69,72,74,72,69,67,69,0,74,76,74,72,74];if(c){let R=e.far[0];if(n!=="squad")for(let U=0;.15+U*.2<R-.1;U++)g[U]&&y(.15+U*.2,g[U],.15);for(let U=n==="squad"?.1:R+.3,V=0;U<e.hit-.12;V++){let k=fy(U/e.hit);V%8!==3&&v(U,(V%4?.22:.38)*(.6+.5*k),V%4?108:86),V%4===0&&T(U,.1+.16*k),U+=U<e.face?.17:U<e.sky?.14:.095}for(let U of e.far)S("hoa",U,.42,.9,1.6),S("bang",U+.25,.16,1.1,.9);S("hoa",e.hit,1.8,.78),S("bang",e.hit+.3,.6,1);for(let[U,V]of[.42,.6,.8,1,1.3,1.55,1.9,2.3,2.75,3.2,3.6,4.1,4.6,5.2].entries())e.hit+V<e.end-.5&&S(U%3?"hoa":"phao",e.hit+V+(V<.6?.1:.35),.5-U*.022,.92+U*37%10*.03,1.7);let D=e.relic+.15;[72,74,76,79,76,74,72,69,72,74,76,0,79,81,79,0,84].forEach((U,V)=>{U&&D+V*.19<e.end-.5&&(y(D+V*.19,U,.2,1),y(D+V*.19,U-12,.08,.7)),V%2===0&&v(D+V*.19,V%4?.22:.36,V%4?104:82),V%8===0&&T(D+V*.19,.2)})}if(m(0,e.sky,320,420,[[.4,.05],[e.sky-.5,.05],[e.sky-.05,0]]),!c)for(let R=.3;R<e.hit-.1;R+=R<e.face?.82:R<e.sky?.5:.34)_(R,.16,62,42,[[.012,.5],[.15,0]]),_(R+.17,.14,54,38,[[.012,.34],[.13,0]]);if(!c)for(let R of e.far||[])M(R,.3,.45);let b=l==="meteor"?2:/shell|bomb|mega/.test(l)?0:1,C=[1,.4,.15][b],E=e.hit-e.sky;if(b&&(m(e.sky,E,b>1?160:900,b>1?700:2600,[[.12,.35],[E-.08,.75],[E-.01,0]]),_(e.sky,E,b>1?40:75,b>1?62:150,[[.12,.2],[E-.08,.4],[E-.01,0]],"sawtooth")),c)for(let R of[1,1.013])_(e.sky,E,620*R,2700*R,[[.1,.09],[E*.75,.12],[E-.02,0]]);else _(e.face,e.hit-e.face,2300,640,[[.5,.05*C],[(e.hit-e.face)*.55,.11*C],[e.hit-e.face-.06,.2*C],[e.hit-e.face-.01,0]]);m(e.sky,e.hit-e.sky,700,2600,[[.2,.14],[e.hit-e.sky-.1,.3],[e.hit-e.sky-.01,0]],"bandpass",.8),M(e.hit,c?.85:1,c?.7:1);for(let R=0;R<26;R++){let D=e.hit+1.2+Math.random()*2.1,U=.05+Math.random()*.13;m(D,.13,500+Math.random()*1900,160,[[.004,U],[.12,0]],"bandpass",2)}m(e.hit+1,e.end-e.hit-1,900,700,[[.8,.09],[e.end-e.hit-2,.08],[e.end-e.hit-1.1,0]],"bandpass",.5);for(let R=0;R<46;R++)m(e.hit+1.4+Math.random()*4.2,.03,2600+Math.random()*3e3,1500,[[.002,.04+Math.random()*.1],[.028,0]],"bandpass",3);if(!c){let R=e.end-e.relic;({king:[146.8,220,174.6],squad:[98,146.8,185],trio:[123.5,185,146.8]}[n]||[110,164.8,196]).forEach((U,V)=>_(e.relic,R,U,U*.995,[[.7,.1-V*.022],[R-1,.1-V*.022],[R-.1,0]],"triangle"))}if(n==="duo"&&!c){m(0,e.end,5200,5e3,[[.3,.06],[e.face,.06],[e.sky,.16],[e.end-.5,.15],[e.end-.02,0]],"highpass",.3);for(let R of[.9,e.relic+.7])m(R,2.6,260,60,[[.05,.4],[.5,.2],[2.5,0]])}if(n==="squad")for(let R=.1;R<e.sky;R+=.12+Math.random()*.05)m(R,.07,300+Math.random()*200,120,[[.004,.22],[.06,0]]);if(n==="trio"){m(0,e.sky,700,900,[[.3,.05],[e.sky-.1,.05],[e.sky-.01,0]],"bandpass",.8);for(let R=.1;R<e.sky;R+=.07+Math.random()*.12)_(R,.06,180+Math.random()*160,420+Math.random()*200,[[.006,.035],[.05,0]]);for(let R=0;R<7;R++)_(e.far[0]+.05+R*.09,.16,1250-R*40,1190,[[.002,.07/(1+R*.5)],[.15,0]],"square");_(4.05,.5,980,940,[[.003,.12],[.48,0]],"triangle")}if(n==="king"){m(0,e.face,1700,1500,[[.1,.025],[e.face-.1,.03],[e.face-.01,0]],"bandpass",4);for(let R=.4;R<e.face-.3;R+=.55)for(let D=0;D<3;D++)Math.random()>.35&&_(R+D*.11,.07,760,755,[[.005,.035],[.06,0]],"square")}let N=(R,D=500,U=.16)=>_(R,.13,D,D*2.1,[[.006,U],[.12,0]],"triangle"),G=(R,D,U=.11)=>{_(R,.9,D,D*.999,[[.005,U],[.85,0]]),_(R,.5,D*2.01,D*2,[[.004,U*.4],[.45,0]])};n!=="squad"&&(N(e.far[0]+.06,420),N(e.far[0]+.16,640)),_(e.hit+.75,1.35,420,2300,[[.05,.1],[1.1,.07],[1.33,0]],"triangle"),[1568,2093,2637].forEach((R,D)=>G(e.hit+2.12+D*.07,R,.09));for(let R=0;R<4;R++)_(e.relic+.42+R*.24,.09,330-R*25,190,[[.003,.2/(R+1)],[.08,0]],"square");return N(e.relic+.8,380,.2),[659,784,988,1319].forEach((R,D)=>G(e.relic+1.05+D*.13,R)),uy(i,f,h,e,n,a,o,d),()=>{f.gain.cancelScheduledValues(0),f.gain.setTargetAtTime(0,i.currentTime,.05),setTimeout(()=>{d.forEach(R=>{try{R.stop()}catch{}}),f.disconnect()},300)}}var rm={1:[1],2:[2],4:[2,2],5:[2,3],6:[3,3],7:[3,4],8:[4,4]},dy=i=>{if(i===3)return[[0,0,.5,1],[.5,0,.5,.5],[.5,.5,.5,.5]];let t=rm[i]||rm[8],e=[];return t.forEach((n,s)=>{for(let r=0;r<n;r++)e.push([r/n,s/t.length,1/n,1/t.length])}),e},py=(i,t=0)=>{let e=i.filter(s=>!s.leader),n=i.find(s=>s.leader);return n&&e.splice((Pu(n.name)+t)%Math.min(4,i.length),0,n),e},Ac=class{constructor(t){this.host=t,t.classList.add("ctc-show"),t.innerHTML='<canvas></canvas><div class="w-veil"></div>',this.veil=t.lastChild,this.R=Lu(t.firstChild),this.posts=new Map,this.pool=[],this.on=[],this.q=0,this.ro=new ResizeObserver(()=>{this.layout(),!this.raf&&this.t!=null&&this.host.clientWidth>40&&this.seek(this.t)}),this.ro.observe(t)}layout(){if(this.host.clientWidth<40||this.host.clientHeight<40)return;let t=Math.max(2,this.host.clientWidth),e=Math.max(2,this.host.clientHeight),n=Math.min(devicePixelRatio||1,2,2560/t),s=this.on.length;if(this.R.setPixelRatio(n),this.R.setSize(t,e,!1),!s)return;let r=s>1?Math.max(3,Math.round(Math.min(t,e)*.012)):0,a=new Set;this.host.style.setProperty("--gap",r+"px"),dy(s).forEach(([o,l,c,h],f)=>{let d=this.on[f];if(!d)return;let u=Math.round(r/2+o*(t-r)+r/2),p=Math.round(r/2+l*(e-r)+r/2),x=Math.round((t-r)*c-r),m=Math.round((e-r)*h-r),_=Math.round(x*n),M=Math.round(m*n),S=_+"x"+M;Object.assign(d.host.style,{left:u+"px",top:p+"px",width:x+"px",height:m+"px"});let v=this.posts.get(S);v||(v=new vr(this.R),v.q=this.q,v.size(_,M),this.posts.set(S,v)),a.add(S),d.post=v,d.rect=[u,e-p-m,x,m],d.size()});for(let[o,l]of this.posts)a.has(o)||(l.dispose(),this.posts.delete(o))}setup(t){for(let e of this.steps(t));}*steps(t){this.halt();let e=t.groups.map((a,o)=>({u:py(a,t.left),i:o})).sort((a,o)=>o.u.length-a.u.length).slice(0,8),n=new Set,s={},r=e.length>1;for(;this.pool.length<e.length;){let a=document.createElement("div");this.host.insertBefore(a,this.veil),this.pool.push(new Sr(a,{R:this.R}))}this.pool.forEach((a,o)=>{a.host.hidden=o>=e.length,o>=e.length&&a.clear()}),this.on=this.pool.slice(0,e.length),this.layout(),this.host.classList.toggle("many",r),this.at=[],this.len=0;for(let[a,{u:o}]of e.entries()){let l=t.film||wc(o,(t.left||0)+a),c=s[l]=(s[l]||0)+1,h=[qi[l].sky,"night","dusk","storm","day","dawn"].find(d=>!n.has(d))||qi[l].sky;n.add(h);let f=this.on[a];f.free=r,f.setup({team:t.team,units:o,left:t.left,gun:t.gun,film:l,sky:h,alt:c-1}),f.alt=a,this.at[a]=a*.27,this.len=Math.max(this.len,this.at[a]+f.cut.end),yield}this.t=0}seek(t){this.t=t,this.on.forEach((e,n)=>e.seek(Math.max(0,t-this.at[n]))),this.veil.style.opacity=this.on.length>1?Ze((t-this.len+.45)/.4):0}sync(){let t=this.R.getContext();t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4))}warm(){for(let t of this.heat());}*heat(){let t=new Set;for(let e of this.on){let n=e.cut,s=e.F.key;for(let r of t.has(s)?[n.hit+.8]:[0,n.sky+.1,n.hit+.8,n.relic+1.6])e.seek(r),this.sync(),yield;t.add(s)}this.seek(0)}prime(){this.setup({team:"a",left:1,groups:[[{name:" "}]]}),this.warm(),this.t=null}*make(t){yield*this.steps(t),yield*this.heat()}prepare(t){this.stop();let e=this.job={o:t,it:this.make(t)},n=()=>{if(!(this.job!==e||e.done)){try{e.done=e.it.next().done}catch{this.job=null;return}e.done||(e.id=setTimeout(()=>requestAnimationFrame(n),24))}};e.id=setTimeout(n,30)}play(t,e,n,s){let r=this.job;if(r&&r.o===t){if(clearTimeout(r.id),!r.done)for(let h of r.it);this.job=null,this.halt()}else this.setup(t),this.warm();let a=0,o=0,l=0,c=()=>{if(!a){this.seek(0),this.sync(),s&&s(),a=performance.now(),n&&(this.hush=this.on.slice(0,4).map((f,d,u)=>sm(n.ac,n.out,f.cut,f.F.key,this.at[d],.8/Math.sqrt(u.length),f.men.length,f.alt,f.art,f.tet))),this.raf=requestAnimationFrame(c);return}let h=(performance.now()-a)/1e3;if(this.seek(h),o&&h-o>.03){if(++l>14&&this.q<2){l=0,this.q++;for(let f of this.posts.values())f.q=this.q,f.size(f.W,f.H)}}else l=Math.max(0,l-.5);o=h,h>=this.len?(this.raf=0,e&&e()):this.raf=requestAnimationFrame(c)};this.raf=requestAnimationFrame(c)}stop(){this.job&&(clearTimeout(this.job.id),this.job=null),this.halt()}halt(){this.hush&&(this.hush.forEach(t=>t()),this.hush=null),this.raf&&cancelAnimationFrame(this.raf),this.raf=0}};Object.assign(globalThis.CTC=globalThis.CTC||{},{Scene:Sr,Show:Ac,GUNS:Ai});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
