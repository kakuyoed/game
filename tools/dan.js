/* Chụp 14 loại đạn 3D thành hai file: img/dan.webp (bảng Các loại đạn) và js/sprites.js (đạn bay trên bàn cờ, mỗi loại hai màu đội).
   Bản Tết: node tools/dan.js tet, ra img/phao.webp và js/phao.js.
   Chạy lại sau khi sửa src/missile.js hoặc src/gloss.js: node tools/dan.js (cần playwright) */
const { chromium } = require('playwright'), es = require('esbuild'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const TET = process.argv[2] === 'tet', PIC = TET ? 'img/phao.webp' : 'img/dan.webp', OUT = TET ? 'js/phao.js' : 'js/sprites.js';
const code = `import * as T from 'three';import {missile,GUNS} from './src/missile.js';import {U} from './src/toon.js';import {relight,LIT} from './src/gloss.js';
const ids=Object.keys(GUNS),shoot=(W,H,cols,list,cam,q)=>{const c=document.createElement('canvas'),rows=Math.ceil(list.length/cols),R=new T.WebGLRenderer({canvas:c,alpha:true,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W*cols*2,H*rows*2,false);R.setClearColor(0,0);R.setScissorTest(true);U.asp.value=W/H;U.fn.value.set(500,900);relight(1,[.35,.5,.75]);
list.forEach(([id,team],i)=>{const s=new T.Scene(),m=missile(id,team,${TET}),l=new T.DirectionalLight(0xfff4e2,2.5);l.position.set(-3,4,6);s.add(m,l,new T.AmbientLight(0xdfe8ff,.75));const k=cam(m,W/H,id),x=i%cols*W*2,y=(rows-1-(i/cols|0))*H*2;R.setViewport(x,y,W*2,H*2);R.setScissor(x,y,W*2,H*2);R.render(s,k)});
const o=document.createElement('canvas');o.width=W*cols;o.height=H*rows;const g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,o.width,o.height);const d=o.toDataURL('image/webp',q);R.dispose();R.forceContextLoss();return d};
const box=m=>{m.updateMatrixWorld(true);const b=new T.Box3(),v=new T.Vector3();m.traverse(x=>{if(x.isMesh){const p=x.geometry.attributes.position;for(let i=0;i<p.count;i+=3)b.expandByPoint(v.fromBufferAttribute(p,i).applyMatrix4(x.matrixWorld))}});return b};
window.big=shoot(300,312,7,ids.map(i=>[i,'b']),(m,a)=>{m.rotation.set(.16,-.38,-.34);const b=box(m),q=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3()),d=Math.max(z.y,z.x/a)*.5/Math.tan(.2618)*1.1+z.z/2,k=new T.PerspectiveCamera(30,a,.1,100);k.position.set(q.x,q.y+.2,q.z+d);k.lookAt(q);return k},.9);
window.unit={};window.small=shoot(192,120,7,['a','b'].flatMap(t=>ids.map(i=>[i,t])),(m,a,id)=>{m.rotation.set(0,0,Math.PI/2);const g=new T.Group();m.parent.add(g);g.add(m);g.rotation.x=.42;const b=box(g),z=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3()),h=Math.max(z.x/a,z.y)*.52;const k=new T.OrthographicCamera(-h*a,h*a,h,-h,.1,50);k.position.set(c.x,c.y,20);k.lookAt(c.x,c.y,0);unit[id]=[+(z.x).toFixed(2),+(h*a*2).toFixed(3)];return k},.88);`;
(async () => {
  const out = es.buildSync({ stdin: { contents: code, resolveDir: root }, bundle: true, format: 'iife', write: false }).outputFiles[0].text, b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('LỖI', e.message)); p.on('console', c => { if (c.type() === 'error') console.log(c.text().slice(0, 900)); });
  await p.setContent('<p></p>'); await p.addScriptTag({ content: out }); const r = await p.evaluate(() => ({ big, small, unit, ids: Object.keys(unit) })); await b.close();
  fs.writeFileSync(path.join(root, PIC), Buffer.from(r.big.split(',')[1], 'base64'));
  // nhúng thẳng dữ liệu ảnh, vì ảnh đọc từ file sẽ bị trình duyệt chặn khi đưa vào WebGL
  fs.writeFileSync(path.join(root, OUT), `/* Tạo bởi tools/dan.js${TET ? ' tet' : ''}, đừng sửa tay. fit: [chiều dài đạn, bề ngang ô ảnh] */\n(function (g) { (g.CTC = g.CTC || {}).${TET ? 'PHAO' : 'SPRITES'} = { w: 192, h: 120, cols: 7, ids: ${JSON.stringify(r.ids)}, fit: ${JSON.stringify(r.unit)}, src: '${r.small}' }; })(window);\n`);
  console.log(PIC, fs.statSync(path.join(root, PIC)).size, OUT, fs.statSync(path.join(root, OUT)).size, JSON.stringify(r.unit));
})();
