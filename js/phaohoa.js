/* Pháo hoa Tết trên bản đồ: chùm sao nổ, vệt đuôi đạn, vòi pháo bông trên ô đang cháy, xác pháo đỏ rơi xuống đất.
   Chỉ là hình ảnh. board.js gọi khi bật Trang trí Tết. */
(function (root) {
  const CTC = root.CTC, rnd = (a, b) => a + Math.random() * (b - a), pick = l => l[Math.floor(Math.random() * l.length)], TAU = 6.2832;
  // [màu thân, màu lõi sáng]
  const HUE = { do: ['#ff2438', '#ffd0c4'], vang: ['#ffb800', '#fffbd0'], hong: ['#ff3d9a', '#ffe0f0'], tim: ['#9b3dff', '#eedcff'], xanh: ['#1f7bff', '#d4ecff'], luc: ['#12b84a', '#dcffd6'], cam: ['#ff7a12', '#ffeec2'] }, ALL = Object.keys(HUE); HUE.vien = ['#b30f14', '#b30f14'];   // viền đỏ của chữ số
  const PAPER = ['#e3231b', '#e3231b', '#c4161c', '#ff4a3d', '#ffc21f', '#ff8fb8'];
  CTC.Pyro = function () {
    let stars = [], bits = [], plan = [], halos = [], words = {}; const MAX = 3000;
    this.q = 1; this.size = () => stars.length + bits.length + plan.length + halos.length; this.live = () => stars.length + plan.length + halos.length > 0; this.clear = () => { stars = []; bits = []; plan = []; halos = []; };
    const put = s => { if (stars.length < MAX) stars.push({ age: 0, g: 16, drag: 2.7, w: 1.5, tail: .1, ...s }); };
    const num = (n, r) => Math.max(8, Math.round(n * this.q * (stars.length > 1500 ? .5 : 1)));
    const glow = (x, y, r, c, life = .55) => halos.push({ x, y, r, c, life, age: 0 });
    /* Các kiểu nổ. r: tầm xòe, c: tên màu */
    const KIND = {
      cuc(x, y, r, c) { const c2 = pick(ALL), n = num(30 + r * 1.05); for (let i = 0; i < n; i++) { const a = i * 2.39996, k = Math.sqrt((i + .5) / n), v = r * 2.7 * k * rnd(.93, 1.05); put({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: k < .45 ? c2 : c, life: rnd(.95, 1.45) + r / 260, w: 1 + r / 190, snap: i % 6 === 0 }); } },
      vong(x, y, r, c) { const n = num(24 + r * .45), t = rnd(.45, 1), b = rnd(0, 3); for (let i = 0; i < n; i++) { const a = i / n * TAU, X = Math.cos(a) * r * 2.7, Y = Math.sin(a) * r * 2.7 * t; put({ x, y, vx: X * Math.cos(b) - Y * Math.sin(b), vy: X * Math.sin(b) + Y * Math.cos(b), c, life: rnd(1, 1.25) + r / 260, w: 1.2 + r / 180, tail: .09 }); } },
      lieu(x, y, r) { const n = num(20 + r * .42); for (let i = 0; i < n; i++) { const a = rnd(0, TAU), v = r * 2.1 * rnd(.55, 1); put({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - r * .35, c: 'vang', life: rnd(1.5, 2.3) + r / 260, w: 1.1 + r / 150, g: 30 + r * .22, drag: 2.1, tail: .3, snap: i % 4 === 0 }); } },
      mai(x, y, r, c = 'vang') { const n = num(56 + r * .9), b = rnd(0, 1); for (let i = 0; i < n; i++) { const a = i / n * TAU, k = .5 + .5 * Math.abs(Math.sin(a * 2.5)), v = r * 2.7 * k; put({ x, y, vx: Math.cos(a + b) * v, vy: Math.sin(a + b) * v, c, life: rnd(1.2, 1.4) + r / 240, w: 1.25 + r / 180, g: 8, tail: .085 }); } for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; put({ x, y, vx: Math.cos(a) * r * .5, vy: Math.sin(a) * r * .5, c: c === 'vang' ? 'do' : 'vang', life: 1.3 + r / 240, w: 1.4 + r / 180, g: 8, tail: .05 }); } }
    };
    const NAMES = ['cuc', 'cuc', 'vong', 'lieu', 'mai'];
    this.burst = (x, y, r, o = {}) => { const c = o.c || pick(ALL); if (o.wait) { plan.push({ t: o.wait, f: () => this.burst(x, y, r, { ...o, c, wait: 0 }) }); return; } glow(x, y, r * .95, c); KIND[o.kind || pick(NAMES)](x, y, r, c); if (o.ring) KIND.vong(x, y, r * .62, pick(ALL)); if (o.on) o.on(); };
    /* chữ xếp bằng sao, nở ra từ một điểm */
    this.word = (s, x, y, w, wait = 0) => { plan.push({ t: wait, f: () => { const l = words[s] = words[s] || dots(s); glow(x, y, w * .5, 'vang', .8); for (const [c, z] of [['vien', 34], ['vang', 58]]) for (const [a, b] of l) put({ x, y, vx: a * w * 4, vy: b * w * 4, c, life: 2.7 + (a + .5) * .3, w: w / z, g: 0, drag: 4, tail: .03, still: true }); } }); };
    const dots = s => { const c = document.createElement('canvas'), W = 300, H = 110; c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.font = '800 120px "Saira Condensed","Arial Narrow",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.letterSpacing = '9px'; g.fillText(s, W / 2 + 4, H / 2 + 6, W - 8); const d = g.getImageData(0, 0, W, H).data, o = []; for (let y = 3; y < H; y += 6) for (let x = 3; x < W; x += 6) if (d[(y * W + x) * 4 + 3] > 130) o.push([(x - W / 2) / W, (y - H / 2) / W]); return o; };
    /* tia hoa cà hoa cải: đuôi đạn, vòi pháo bông */
    this.trail = (x, y, a, z = 1) => { for (let i = 0; i < 2; i++) { const b = a + Math.PI + rnd(-.5, .5), v = rnd(20, 75) * z; put({ x: x + rnd(-1.5, 1.5) * z, y: y + rnd(-1.5, 1.5) * z, vx: Math.cos(b) * v, vy: Math.sin(b) * v, c: Math.random() < .7 ? 'vang' : pick(ALL), life: rnd(.35, .85), w: rnd(.8, 1.5) * z, g: 34, drag: 1.6, tail: .05 }); } };
    this.fount = (x, y) => put({ x: x + rnd(-1, 1), y: y - 1, vx: rnd(-15, 15), vy: rnd(-66, -34), c: Math.random() < .8 ? 'vang' : pick(['do', 'hong', 'cam']), life: rnd(.5, .95), w: rnd(.8, 1.3), g: 95, drag: .6, tail: .055 });
    this.paper = (x, y, n, v) => { n = Math.round(n * this.q); for (let i = 0; i < n && bits.length < 520; i++) { const a = rnd(0, TAU), k = rnd(.2, 1) * v; bits.push({ x, y, h: 2, vh: rnd(40, 95), vx: Math.cos(a) * k, vy: Math.sin(a) * k * .8, r: rnd(.8, 1.7), a: rnd(0, 6), s: rnd(-9, 9), c: pick(PAPER), age: 0, life: rnd(4, 7.5) }); } };
    const lamp = {}; const halo = c => { if (lamp[c]) return lamp[c]; const v = document.createElement('canvas'), g = v.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); v.width = v.height = 128; q.addColorStop(0, HUE[c][1]); q.addColorStop(.28, HUE[c][0] + 'aa'); q.addColorStop(1, HUE[c][0] + '00'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return lamp[c] = v; };
    this.ground = (g, dt) => {   // xác pháo: nằm dưới đạn và chữ
      for (const b of bits) { b.age += dt; if (b.h > 0) { b.vh -= 110 * dt; b.vh *= 1 - 1.4 * dt; b.h = Math.max(0, b.h + b.vh * dt); b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= 1 - 1.3 * dt; b.vy *= 1 - 1.3 * dt; b.a += b.s * dt; } const flip = b.h > 0 ? Math.abs(Math.cos(b.a * 2)) * .8 + .2 : .8, c = Math.cos(b.a) * b.r, s = Math.sin(b.a) * b.r; g.globalAlpha = Math.min(1, (b.life - b.age) * 1.2); if (g.globalAlpha <= 0) continue; g.fillStyle = b.c; const y = b.y - b.h; g.beginPath(); g.moveTo(b.x - c - s * flip, y - s + c * flip); g.lineTo(b.x + c - s * flip, y + s + c * flip); g.lineTo(b.x + c + s * flip, y + s - c * flip); g.lineTo(b.x - c + s * flip, y - s - c * flip); g.fill(); }
      bits = bits.filter(b => b.age < b.life); g.globalAlpha = 1;
    };
    this.sky = (g, dt) => {
      for (const p of plan) p.t -= dt; const due = plan.filter(p => p.t <= 0); if (due.length) { plan = plan.filter(p => p.t > 0); due.forEach(p => p.f()); }
      for (const h of halos) { h.age += dt; const u = h.age / h.life; if (u >= 1) continue; const r = h.r * (.6 + .5 * u); g.globalAlpha = .75 * (1 - u) * (1 - u); g.drawImage(halo(h.c), h.x - r, h.y - r, r * 2, r * 2); } halos = halos.filter(h => h.age < h.life);
      // gom sao cùng màu, cùng độ mờ, cùng cỡ vào một nét vẽ cho nhẹ máy
      const box = new Map(), pop = [];
      for (const s of stars) {
        s.age += dt; const u = s.age / s.life; if (u >= 1) { if (s.snap) pop.push(s); continue; } const d = Math.exp(-s.drag * dt); s.vx *= d; s.vy = s.vy * d + s.g * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (u > .72 && !s.still && Math.random() < .35) continue;   // sắp tắt thì nhấp nháy
        const w = Math.max(.7, Math.round(s.w * (1 - u * .5) * 2) / 2), k = s.c + '|' + w + '|' + (u < .6 ? 1 : u < .82 ? .75 : .4); let l = box.get(k); if (!l) box.set(k, l = []); l.push(s);
      }
      g.lineCap = 'round'; const draw = core => { for (const [k, l] of box) { const [c, w, a] = k.split('|'); if (core && c === 'vien') continue; g.globalAlpha = +a; g.strokeStyle = HUE[c][core]; g.lineWidth = core ? w * .6 : w * 1.6; g.beginPath(); for (const s of l) { const t = core ? .25 : 1; g.moveTo(s.x, s.y); g.lineTo(s.x - s.vx * s.tail * t - .01, s.y - s.vy * s.tail * t); } g.stroke(); } };
      draw(0); draw(1); stars = stars.filter(s => s.age < s.life); for (const s of pop) for (let i = 0; i < 3; i++) { const a = rnd(0, TAU), v = rnd(20, 60); put({ x: s.x, y: s.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: 'vang', life: rnd(.12, .3), w: 1, tail: .05 }); }   // nổ lách tách
      g.globalAlpha = 1;
    };
  };
  /* Băng rôn đỏ kéo sau trực thăng */
  let cloth = null; CTC.Pyro.banner = (g, x, y, now) => {
    if (!cloth) { cloth = document.createElement('canvas'); cloth.width = 720; cloth.height = 96; const c = cloth.getContext('2d'); c.fillStyle = '#d3181b'; c.fillRect(0, 0, 720, 96); c.strokeStyle = '#ffd21f'; c.lineWidth = 7; c.strokeRect(6, 6, 708, 84); c.fillStyle = '#ffd21f'; c.font = '700 66px Charm,"Be Vietnam Pro",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(CTC.tet.hello, 360, 50, 660); }
    const L = 176, H = 23, n = 44; g.strokeStyle = '#3a2a22'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 18, y - H * .4); g.moveTo(x, y); g.lineTo(x - 18, y + H * .4); g.stroke();
    for (let i = 0; i < n; i++) { const u = i / n, d = Math.sin(now / 130 - (1 - u) * 7) * 3.4 * (1 - u); g.drawImage(cloth, u * 720, 0, 720 / n + 1, 96, x - 18 - L + u * L, y - H / 2 + d, L / n + .5, H); }
  };
})(window);
