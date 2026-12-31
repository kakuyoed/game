/* Người và vật đi lại trên bản đồ, chỉ để trang trí. Đường đi bốc ngẫu nhiên, không dính gì tới chỗ giấu quân. */
(function (root) {
  const CTC = root.CTC, M = CTC.map, C = 20, PX = 16, PY = 13, T = Math.PI * 2;
  const calm = root.matchMedia('(prefers-reduced-motion:reduce)').matches, rnd = (a, b) => a + Math.random() * (b - a), one = l => l[Math.random() * l.length | 0];
  const TEAM = { a: ['#1f5fe0', '#123f9e', '#86b6ff'], b: ['#d92b2b', '#941616', '#ffb3a3'] }, WEAR = ['#8a5a2b', '#6d4aa3', '#3d8b57', '#e0a526', '#c9628f', '#4a5568', '#f0e4c8'], AO = ['#e3231b', '#d6336c', '#f2a516', '#1f9d8a', '#7a3fb8', '#e8590c', '#2f7de0'];

  // Cột bắc cầu: chọn chỗ hai đầu đều là đất trống
  M.bridges = s => { const d = s.cfg.depth, n = s.cfg.cols, ok = x => x > 0 && x < n - 1 && !M.at(s, [x, d - 1]) && !M.at(s, [x, d + 1]), out = []; for (const p of [.17, .62]) { const a = Math.round(n * p); for (let i = 0; i < n; i++) { const x = [a + i, a - i].find(z => ok(z) && !out.some(o => Math.abs(o - z) < 4)); if (x !== undefined) { out.push(x); break; } } } return out; };

  CTC.Life = function (cv, look) {
    const g = cv.getContext('2d'); let S = null, key = '', all = [], fade = { a: 0, b: 0, r: 1 }, prev = 0, birds = null, leaf = [], nextBird = 6, time = 0, joy = { a: 0, b: 0 }, size = [0, 0];
    const shape = (f, ...p) => { g.fillStyle = f; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
    const dot = (x, y, r, f, ry = r) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, T); g.fill(); };
    const line = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
    const box = (x, y, w, h, r, f) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };

    /* ---------- Hình vẽ, gốc tọa độ ở bàn chân, mặt quay sang phải ---------- */
    function person(p, walk, t) {
      const s = walk ? Math.sin(t * 9 * p.pace + p.seed) : 0, up = p.jump ? Math.abs(Math.sin(t * 7 + p.seed)) * 3.4 : walk ? Math.abs(s) * .5 : 0, c = p.team && p.kind !== 'civ' ? TEAM[p.team] : [p.wear, p.wear, '#fff'], z = p.kind === 'kid' ? .74 : 1;
      dot(.6, .3, 3.3 * z, '#0b1a2a55', 1.2); g.save(); g.translate(0, -up); g.scale(z, z);
      line('#2b2420', 1.5, -.9, -3.4, -.9 + s * 1.5, 0); line('#2b2420', 1.5, .9, -3.4, .9 - s * 1.5, 0);
      if (p.kind === 'flag') { line('#4a3423', .8, 2.9, -1.5, 2.9, -17); const w = Math.sin(t * 5 + p.seed); g.fillStyle = c[0]; g.beginPath(); g.moveTo(2.9, -17); g.quadraticCurveTo(6, -18 + w, 9.5, -16.6 - w * .6); g.lineTo(9.5, -12.4 - w * .6); g.quadraticCurveTo(6, -13.4 + w, 2.9, -12.4); g.fill(); dot(6.1, -14.8, 1, '#ffd21f'); }
      box(-2.5, -8, 5, 5.4, 1.6, '#14181f'); box(-2.1, -7.6, 4.2, 4.7, 1.3, c[0]);
      if (p.ao) { shape('#14181f', -2.6, -5, 2.6, -5, 3.500, -.9, -3.500, -.9); shape(c[0], -2.1, -5.200, 2.1, -5.200, 2.900, -1.400, -2.900, -1.400); line('#fff6d8', .5, .3, -5, .7, -1.500); dot(0, -6.300, .65, '#ffd21f'); }
      if (p.kind === 'guard' || p.kind === 'flag') { line('#ffd21f', .7, -2, -4.6, 2, -4.6); }
      if (p.jump) { line(c[1], 1.3, -1.9, -7, -3.6, -10.6); line(c[1], 1.3, 1.9, -7, 3.6, -10.6); }
      else if (p.kind === 'guard') { line(c[1], 1.3, 1.3, -6.6, 2.9, -5.2); line('#5b4230', .85, 3, .2, 3, -13); shape('#e8edf3', 3, -16, 4.1, -13, 1.9, -13); }
      else { line(c[1], 1.3, 1.5, -6.8, 2.3 + s * .8, -4.2); line(c[1], 1.3, -1.5, -6.8, -2.3 - s * .8, -4.2); }
      if (p.prop === 'yoke') { const b = Math.sin(t * 18) * (walk ? .35 : 0); line('#7a5430', .9, -7, -8.2 - b, 0, -8.9, 7, -8.2 - b); for (const x of [-6.8, 6.8]) { line('#5b4230', .4, x, -8, x - 1.4, -4.2); line('#5b4230', .4, x, -8, x + 1.4, -4.2); dot(x, -3.6 - b, 2.1, '#a9773f', 1.4); dot(x, -4.4 - b, 1.7, p.load, 1); } }
      if (p.prop === 'bloom') { line('#6b3f22', .8, 2.500, -4, 3.400, -9, 2.600, -14.500); line('#6b3f22', .7, 3.200, -9, 5.600, -12.500); for (const [x, y] of [[2.600, -14.800], [1.500, -12.800], [3.900, -13], [5.900, -13], [5, -11], [2.200, -10.600], [4.200, -9.600]]) { dot(x, y, 1.250, p.load); dot(x, y, .45, '#c4521a'); } }
      if (p.prop === 'lixi') { const y = -9.500 - Math.abs(Math.sin(t * 5 + p.seed)) * 1.500; line('#f0bd93', 1.100, 1.500, -6.800, 3.600, y); box(2.300, y - 4, 3, 4.400, .4, '#e3231b'); dot(3.800, y - 1.900, .8, '#ffd21f'); }
      if (p.prop === 'drum') { const k = Math.sin(t * 14); dot(4.600, -4, 3.400, '#7a0c12', 3.900); dot(4.300, -4.200, 3, '#d81e16', 3.500); dot(4.900, -4.200, 1.700, '#fff1d6', 2.900); line('#7a5430', .8, 1.600, -7.500, 5, -8.500 + k * 2); line('#7a5430', .8, 1.600, -7, 5.500, -8.500 - k * 2); }
      if (p.prop === 'sack') { dot(-2.6, -7.2, 2.3, '#d9c08c', 2.7); }
      dot(0, -10, 2.75, '#14181f'); dot(0, -10, 2.35, '#f0bd93'); dot(1, -10, .38, '#222'); dot(2, -10, .3, '#222');
      if (p.kind === 'guard' || p.kind === 'flag') { g.fillStyle = c[1]; g.beginPath(); g.arc(0, -10.4, 2.75, Math.PI, 0); g.fill(); line(c[2], .6, -2.9, -10.4, 3.1, -10.4); dot(0, -13.2, .7, '#ffd21f'); }
      else if (p.mask) { dot(0, -10.800, 3.900, '#14181f'); dot(0, -10.800, 3.500, '#ffb39a'); dot(-1, -9.900, .9, '#ff7f7f'); dot(2.800, -9.900, .8, '#ff7f7f'); line('#14181f', .6, -.2, -11.500, .9, -11.900); line('#14181f', .6, 1.900, -11.900, 2.900, -11.500); g.fillStyle = '#7d1f1f'; g.beginPath(); g.arc(1.200, -9.900, 1.500, 0, Math.PI); g.fill(); dot(-.5, -14.300, 1.200, '#14181f'); const k = Math.sin(t * 6); shape('#e0bb4f', 2.500, -5, 6.500, -8.500 + k, 7, -4.500 + k); }
      else if (p.ao && !p.hat) { g.fillStyle = '#1d1512'; g.beginPath(); g.arc(-.2, -10.300, 2.700, Math.PI * .9, Math.PI * 2); g.fill(); dot(0, -12.200, 3.100, '#14181f', 1.150); dot(0, -12.300, 2.700, p.wear, .85); }
      else if (p.hat) { shape('#8d6f3a', -4.2, -10.6, 0, -14.4, 4.2, -10.6); shape('#efd9a0', -3.7, -10.9, 0, -13.9, 3.7, -10.9); }
      else { g.fillStyle = '#2b1d17'; g.beginPath(); g.arc(-.2, -10.5, 2.6, Math.PI * .95, Math.PI * 1.95); g.fill(); }
      g.restore();
    }
    // Lân: đầu to gật gù, mí mắt chớp, mình vải lượn sóng, bốn chân người múa
    function lion(p, walk, t) {
      const s = Math.sin(t * 9 + p.seed), b = Math.abs(Math.sin(t * 4.5 + p.seed)) * 2.2, [m, n, d] = p.skin; dot(-3, .5, 14, '#0b1a2a55', 2.2);
      for (const [x, k] of [[-13.5, s], [-10.8, -s], [2, -s], [4.6, s]]) { line(n, 2.2, x, -4.5, x + (walk ? k * 1.6 : 0), -.8); line('#14181f', 1.8, x + (walk ? k * 1.6 : 0) - .3, -.3, x + (walk ? k * 1.6 : 0) + 1, -.3); }
      const y = i => -9.6 + Math.sin(t * 7 + p.seed - i * .9) * 1.1; g.fillStyle = m; g.strokeStyle = d; g.lineWidth = .7; g.beginPath(); g.moveTo(-17, -4); for (let i = 0; i <= 5; i++) g.lineTo(-17 + i * 4.4, y(i)); g.lineTo(5, -3.4); g.closePath(); g.fill(); g.stroke();
      for (let i = 0; i < 6; i++) { shape(i % 2 ? '#fff' : n, -17 + i * 3.7, -4.3, -13.300 + i * 3.7, -4.2, -15.2 + i * 3.7, -1.6); dot(-14.5 + i * 3.6, y(i * .9) + 2.7, .95, n); } line('#fff', 1.1, -17, y(0) + .3, -9, y(2) + .2, 3, y(4.600) + .2); line(n, 1.500, -17, -6, -19.500, -9 + s, -18.600, -11.500 + s * 1.500); dot(-18.600, -11.800 + s * 1.500, 1.200, '#fff');
      g.save(); g.translate(7.500, -9 - b); g.rotate(s * .1); dot(0, 0, 6.900, d, 6.300); dot(0, -.2, 6.300, m, 5.800); for (let i = 0; i < 9; i++) { const a = 2 + i * .33; dot(Math.cos(a) * 6.600, Math.sin(a) * -6.100 + 1, 1.200, i % 2 ? '#fff' : n); }
      shape(n, -1.400, -5.500, .6, -10.400, 2.200, -5.300); dot(.5, -4, 1.500, '#dff6ff'); for (const x of [-1.500, 3.400]) { dot(x, -1.600, 2, '#fff'); dot(x + .5, -1.500, 1.050, '#14181f'); line(n, .9, x - 2, -3.900, x + 1.800, -3.500); } dot(2.800, 1.100, 1.150, n);
      const o = 1.200 + Math.max(0, s) * 1.900; box(-2.600, 2.200, 8.400, o + 1, 1, '#5a0d14'); box(-1.600, 2.200, 6.400, .8, .3, '#fff'); box(-3, 2.700 + o, 9, 1.500, .7, n); for (let i = 0; i < 5; i++) line('#fff', .8, -2.200 + i * 1.900, 4 + o, -2.500 + i * 1.900 + s * .4, 6.200 + o); g.restore();
    }
    function beast(p, walk, t) {
      if (p.kind === 'lion') return lion(p, walk, t);
      const s = walk ? Math.sin(t * 11 + p.seed) : 0;
      if (p.kind === 'dog') { dot(.4, .2, 3.6, '#0b1a2a50', 1); for (const [x, k] of [[-2.2, s], [-1.2, -s], [1.4, s], [2.2, -s]]) line('#5b3a20', .9, x, -2, x + k, 0); box(-3, -4.3, 6, 2.6, 1.2, '#b5773c'); line('#b5773c', .9, -2.8, -3.8, -4.6, -5.6 + Math.sin(t * 14) * .7); dot(3.4, -4.9, 1.6, '#c98a4b'); shape('#7a4a22', 2.4, -5.6, 2.9, -7.3, 3.6, -6); dot(4.9, -4.6, .5, '#222'); return; }
      if (p.kind === 'hen') { const k = walk ? 0 : Math.max(0, Math.sin(t * 6 + p.seed)); dot(.2, .1, 1.9, '#0b1a2a50', .6); line('#e08a1e', .5, -.3, -1, -.3 + s * .6, 0); line('#e08a1e', .5, .5, -1, .5 - s * .6, 0); dot(0, -2, 1.9, p.wear, 1.4); shape('#7a3b1e', -1.5, -2.4, -3, -4, -1.8, -1.4); dot(1.6, -3.4 + k * 2, .85, p.wear); dot(1.6, -4.3 + k * 2, .45, '#e02f2f'); line('#e08a1e', .5, 2.3, -3.3 + k * 2, 3, -3.1 + k * 2.2); return; }
      if (p.kind === 'cart') { const r = t * 3; dot(1, .6, 9.5, '#0b1a2a50', 1.8); for (const [x, k] of [[4.6, s], [5.8, -s], [8.4, s], [9.6, -s]]) line('#4b4038', 1.2, x, -2.5, x + k * .9, 0); box(3.8, -6.4, 7, 4.4, 1.9, '#8b7765'); dot(11.6, -6.6, 1.9, '#9b8776'); line('#efe8d6', .7, 11.2, -8.2, 12, -9.8); line('#efe8d6', .7, 12, -8, 13.3, -9.2); line('#6b4a2c', .9, -1, -4, 5, -4.6); box(-10, -7, 9.5, 3.6, .7, '#7a5430'); box(-9.4, -6.6, 8.3, .9, .3, '#a9773f'); if (p.bloom) { line('#6b3f22', .9, -8, -7, -8.6, -12.5); line('#6b3f22', .9, -5.200, -7, -5, -14); line('#6b3f22', .9, -2.600, -7, -1.800, -12.500); for (let i = 0; i < 15; i++) dot(-5.200 + Math.cos(i * 2.4) * (1 + i * .34), -12.200 + Math.sin(i * 2.4) * (.8 + i * .25), 1.150, i % 4 ? p.bloom : '#fff3d0'); } else { dot(-7.4, -8, 2, '#e0c07a', 1.7); dot(-4, -8.1, 2.2, '#d9b566', 1.9); dot(-5.6, -9.6, 1.8, '#ecd08d', 1.5); } dot(-5.5, -2.6, 2.7, '#3a2a1c'); dot(-5.5, -2.6, 2, '#a9773f'); for (let i = 0; i < 3; i++) line('#3a2a1c', .5, -5.5 + Math.cos(r + i * 1.05) * 2.2, -2.6 + Math.sin(r + i * 1.05) * 2.2, -5.5 - Math.cos(r + i * 1.05) * 2.2, -2.6 - Math.sin(r + i * 1.05) * 2.2); return; }
      if (p.kind === 'duck') { const b = Math.sin(t * 2.4 + p.seed) * .4; line('#ffffff90', .5, -5, .9, -3, .3, 2, .9); dot(0, -.9 + b, 2.3, p.wear, 1.3); dot(1.9, -2.8 + b, 1.05, p.wear); line('#f08a1c', .7, 2.8, -2.7 + b, 3.9, -2.5 + b); dot(2.2, -3 + b, .25, '#111'); }
    }

    /* ---------- Đường đi ---------- */
    let free = new Set(), nets = { a: [], b: [] };
    const near = c => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => [c[0] + x, c[1] + y]).filter(q => free.has(M.key(q)));
    const spot = c => [c[0] * C + 10 + rnd(-4, 4), c[1] * C + 14 + rnd(-3, 3)];
    function route(from, to) { const seen = new Map([[M.key(from), null]]), q = [from]; for (let i = 0; i < q.length; i++) { if (M.key(q[i]) === M.key(to)) { const o = []; for (let c = q[i]; c; c = seen.get(M.key(c))) o.unshift(c); return o.slice(1); } for (const n of near(q[i])) if (!seen.has(M.key(n))) { seen.set(M.key(n), q[i]); q.push(n); } } return null; }
    const lead = (p, l) => { let t = p.d; for (const c of l) { const q = spot(c), e = p.pts[p.pts.length - 1]; t = e[2] + Math.hypot(q[0] - e[0], q[1] - e[1]); p.pts.push([q[0], q[1], t]); p.cell = c; } while (p.pts.length > 2 && p.pts[1][2] < p.d - 60) p.pts.shift(); };
    const at = (p, d) => { const l = p.pts; let i = l.length - 1; while (i > 0 && l[i][2] > d) i--; const a = l[i], b = l[i + 1]; if (!b || d <= a[2]) return [a[0], a[1], b ? b[0] - a[0] : 0]; const u = (d - a[2]) / (b[2] - a[2] || 1); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, b[0] - a[0]]; };
    const walker = (o, c) => { const q = spot(c), p = { seed: rnd(0, 9), pace: 1, face: Math.random() < .5 ? -1 : 1, wait: rnd(0, 4), d: 0, pts: [[q[0], q[1], 0]], cell: c, speed: 7, rest: [1, 5], near: 9, ...o }; all.push(p); return p; };

    function build(s) {
      all = []; joy = { a: 0, b: 0 }; free = new Set(); const n = s.cfg.cols, d = s.cfg.depth, rows = M.rows(s.cfg), k = Math.min(1.4, n * d / 192), br = M.bridges(s);
      for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) if (y === d ? br.includes(x) : !M.at(s, [x, y])) free.add(M.key([x, y]));
      for (const t of ['a', 'b']) {
        const land = [...free].map(q => q.split(',').map(Number)).filter(c => M.teamAt(s.cfg, c) === t && near(c).length); if (!land.length) continue; nets[t] = land;
        const by = list => land.filter(c => list.some(b => c[0] >= b.x - 1 && c[0] <= b.x + b.w && c[1] >= b.y - 1 && c[1] <= b.y + b.h)), forts = s.buildings.filter(b => b.team === t && ['fort', 'castle', 'barr'].includes(b.kind));
        forts.forEach(b => { const ring = by([b]); if (!ring.length) return; for (let i = 0; i < (b.kind === 'barr' ? 1 : 2); i++) walker({ kind: 'guard', team: t, side: t, only: ring, speed: 6, rest: [2, 6] }, one(ring)); });
        for (const x of br) { const y = t === 'a' ? d - 1 : d + 1; for (const e of [-1, 1]) all.push({ kind: 'guard', team: t, side: t, still: true, seed: rnd(0, 9), pace: 1, face: e, pts: [[x * C + 10 + e * 10.5, y * C + (t === 'a' ? 16.5 : 9), 0]], d: 0 }); }
        const cap = walker({ kind: 'flag', team: t, side: t, speed: 8, near: 14, rest: [1, 3] }, one(land)); for (let i = 1; i <= 3; i++) all.push({ kind: 'guard', team: t, side: t, boss: cap, gap: i * 7.5, seed: i * 1.6, pace: 1, face: 1 });
        const tet = CTC.tet && CTC.tet.on(s), hue = tet && CTC.tet.hue[t];
        if (tet) {   // mỗi miền một đoàn lân: lân, người đánh trống, ông Địa
          const li = walker({ kind: 'lion', side: t, skin: t === 'a' ? ['#ffc21f', '#e3231b', '#8a5200'] : ['#e3231b', '#ffcf33', '#7a0c12'], speed: 9, near: 12, rest: [2, 5] }, one(land)); all.push({ kind: 'civ', side: t, boss: li, gap: 27, seed: 2, pace: 1, face: 1, wear: '#e3231b', prop: 'drum' }, { kind: 'civ', side: t, boss: li, gap: 36, seed: 4, pace: 1, face: 1, wear: '#f2a516', mask: true });
          for (let i = 0; i < 3; i++) walker({ kind: 'kid', side: t, ao: true, wear: one(AO), prop: 'lixi', speed: 10, pace: 1.4, rest: [.5, 3], near: 6 }, one(land));
        }
        for (let i = 0; i < 9 * k; i++) walker({ kind: 'civ', side: t, ao: tet && i > 1, wear: one(tet ? AO : WEAR), hat: Math.random() < (tet ? .3 : .65), prop: i < 2 ? 'yoke' : tet ? i < 7 ? 'bloom' : '' : i < 4 ? 'sack' : '', load: tet && i > 1 ? hue : one(['#e0503c', '#59a83e', '#f2b632']), speed: rnd(4.5, 8), cross: i < 2 }, one(land));
        const kid = walker({ kind: 'kid', side: t, wear: one(WEAR), speed: 12, pace: 1.5, rest: [.3, 2], near: 5 }, one(land)); all.push({ kind: 'dog', side: t, boss: kid, gap: 9, seed: 1, face: 1 });
        walker({ kind: 'cart', side: t, bloom: hue || '', speed: 5, near: 14, rest: [2, 7] }, one(land));
        for (let i = 0; i < 4; i++) walker({ kind: 'hen', side: t, wear: one(['#fff6e6', '#c9702e', '#e8b04a']), speed: 4, near: 2, rest: [2, 7] }, one(land));
      }
      leaf = CTC.tet && CTC.tet.on(s) && !calm ? Array.from({ length: 64 }, (_, i) => ({ t: i % 2 ? 'b' : 'a', x: rnd(0, n * C), y: rnd(0, d * C), v: rnd(6, 12), s: rnd(0, 9), z: rnd(1, 1.7) })) : [];
      for (let i = 0; i < 5; i++) all.push({ kind: 'duck', side: 'r', wear: one(['#fff', '#f3e3b0', '#8a6b4a']), seed: rnd(0, 9), x: rnd(0, n * C), y: d * C + rnd(6, 16), v: one([-1, 1]) * rnd(2, 5) });
    }
    /* ---------- Trúng đạn: đứng ngay ô nổ thì ngã, ở gần thì chạy tán loạn ra xa ---------- */
    const here = p => { const m = p.boss || p; return at(m, p.boss ? Math.max(m.pts[0][2], m.d - p.gap) : p.d); }, under = q => [Math.floor(q[0] / C), Math.floor(q[1] / C)];
    function loose(p) {   // rời hàng, tự đi một mình từ đúng chỗ đang đứng
      const q = here(p), c = under(q); let cell = free.has(M.key(c)) ? c : p.cell; if (!cell) cell = nets[p.side].reduce((a, z) => Math.hypot(z[0] - c[0], z[1] - c[1]) < Math.hypot(a[0] - c[0], a[1] - c[1]) ? z : a);
      Object.assign(p, { boss: null, pts: [[q[0], q[1], 0]], d: 0, cell, speed: p.speed || 7, pace: p.pace || 1, rest: p.rest || [1, 5], near: p.near || 9, wait: 0 }); if (p.still) { p.home = p.home || [q[0], q[1]]; p.still = false; p.post = true; }
    }
    this.blast = (x, y, big) => {
      if (calm || !S || cv.hidden) return; const kill = big ? 15 : 12.5, fear = big ? 150 : 85; let runs = 0;
      for (const p of all) {
        if (p.kind === 'duck') { if (Math.abs(p.x - x) < fear && Math.abs(p.y - y) < fear) { p.v = Math.sign(p.x - x || 1) * 38; p.dash = 2.5; } continue; }
        if (p.dead) continue; const q = here(p), dx = q[0] - x, dy = q[1] - 5 - y, l = Math.hypot(dx, dy); if (l > (M.teamAt(S.cfg, under([x, y])) === p.side ? fear : 55)) continue;
        if (l < kill) { loose(p); p.dead = .001; p.fly = [dx / (l || 1) * rnd(8, 20), dy / (l || 1) * rnd(3, 9)]; p.face = dx < 0 ? 1 : -1; continue; }
        loose(p); p.panic = rnd(3, 5.5); p.lag = l / 260; let best = null, top = -1e9; for (const c of nets[p.side]) { const g1 = Math.abs(c[0] - p.cell[0]) + Math.abs(c[1] - p.cell[1]); if (g1 < 2 || g1 > 8) continue; const v = Math.hypot(c[0] * C + 10 - x, c[1] * C + 10 - y) + rnd(0, 70); if (v > top) { top = v; best = c; } } const r = best && route(p.cell, best); if (r && r.length && r.length < 24) lead(p, r); runs++;
      }
      for (const p of all) if (p.boss && p.boss.dead) loose(p);
      return runs;
    };
    function revive(p) {   // lát sau có người mới từ mép bản đồ đi vào, khỏi vắng tanh
      const y0 = p.side === 'a' ? 0 : M.rows(S.cfg) - 1, l = nets[p.side].filter(c => c[1] === y0), c = one(l.length ? l : nets[p.side]), q = spot(c); Object.assign(p, { dead: 0, panic: 0, cell: c, pts: [[q[0], q[1] + (p.side === 'a' ? -16 : 12), 0], [q[0], q[1], 14]], d: 0, wait: 0, born: 0 });
    }
    function step(p, dt) {
      if (p.dead) { if ((p.dead += dt) > 38) revive(p); return; }
      if (p.born !== undefined) p.born += dt;
      if (p.lag > 0) { p.lag -= dt; return; }
      if (p.panic > 0) { p.panic -= dt; const e = p.pts[p.pts.length - 1][2]; p.d = Math.min(e, p.d + dt * Math.max(26, p.speed * 3.6)); if (p.d < e) return; }
      if (p.post && !(p.panic > 0) && p.d >= p.pts[p.pts.length - 1][2]) { const h = under(p.home), e = p.pts[p.pts.length - 1]; if (Math.hypot(e[0] - p.home[0], e[1] - p.home[1]) < 1) { p.still = true; p.post = false; return; } if (M.key(p.cell) === M.key(h) || !free.has(M.key(h))) { p.pts.push([p.home[0], p.home[1], e[2] + Math.hypot(e[0] - p.home[0], e[1] - p.home[1])]); return; } if ((p.wait -= dt) > 0) return; p.wait = 1.5; const r = route(p.cell, h); if (r) lead(p, r); else { p.home = [e[0], e[1]]; } return; }
      if (p.still || p.boss || p.kind === 'duck') return;
      const end = p.pts[p.pts.length - 1][2]; if (p.d < end) { p.d = Math.min(end, p.d + p.speed * dt); if (p.d >= end) p.wait = rnd(...p.rest); return; }
      if ((p.wait -= dt) > 0) return; p.wait = 1; const l = (p.only || nets[p.cross && Math.random() < .3 ? one(['a', 'b']) : p.side]).filter(c => p.cross || p.only || Math.abs(c[0] - p.cell[0]) + Math.abs(c[1] - p.cell[1]) <= p.near); if (!l.length) return;
      const r = route(p.cell, one(l)); if (r && r.length && r.length < 40) lead(p, r);
    }
    function draw(now) {
      const w = cv.clientWidth, h = cv.clientHeight; if (!w || !S) return; const q = Math.min(2, root.devicePixelRatio || 1, 2400 / w), W = Math.round(w * q), H = Math.round(h * q); if (size[0] !== W || size[1] !== H) { cv.width = W; cv.height = H; size = [W, H]; }
      const dt = Math.min(.12, (now - prev) / 1000); prev = now; time += dt; const v = look(), k = W / (S.cfg.cols * C + PX);
      const foe = v.attack ? v.attack === 'a' ? 'b' : 'a' : '', want = t => v.setup ? 0 : v.show ? .3 : t === foe && v.aim ? .3 : t === 'r' ? 1 : v.aim ? .45 : 1;
      for (const t of ['a', 'b', 'r']) { fade[t] += (want(t) - fade[t]) * (calm ? 1 : Math.min(1, dt * 4)); if (t !== 'r') joy[t] = Math.max(0, joy[t] - dt); }
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(k, 0, 0, k, PX * k, PY * k); g.lineCap = g.lineJoin = 'round';
      const list = []; if (!calm) all.forEach(p => step(p, dt));
      for (const p of all) {
        if (p.kind === 'duck') { if (p.dash > 0 && (p.dash -= dt) <= 0) p.v = Math.sign(p.v) * rnd(2, 5); p.x += p.v * dt; const X = S.cfg.cols * C; if (p.x < -8 || p.x > X + 8) p.v *= -1; list.push([p, p.x, p.y, Math.sign(p.v), true]); continue; }
        const m = p.boss || p, d = p.boss ? Math.max(m.pts[0][2], m.d - p.gap) : p.d, z = at(m, d), go = !p.still && m.d < m.pts[m.pts.length - 1][2] && (!p.boss || m.d - p.gap > m.pts[0][2]);
        if (go && Math.abs(z[2]) > 1) p.face = Math.sign(z[2]); else if (!go && p.kind !== 'cart' && Math.sin(time * .5 + p.seed * 7) > .985) p.face = Math.sin(time * 9 + p.seed) > 0 ? 1 : -1;
        list.push([p, z[0] + (p.boss && !go ? -p.gap * .4 : 0), z[1], p.face, go]);
      }
      list.sort((a, b) => a[2] - b[2]);
      for (const [p, x, y, f, go] of list) { const side = p.cross ? M.teamAt(S.cfg, [Math.floor(x / C), Math.floor(y / C)]) : p.side, a = fade[side === 'river' || !side ? 'r' : side]; if (a < .02) continue; p.jump = !calm && joy[p.team] > 0 && !p.dead; const pic = () => (['dog', 'hen', 'cart', 'duck', 'lion'].includes(p.kind) ? beast : person)(p, go && !calm && !p.dead, time * (p.panic > 0 ? 2 : 1));
        if (p.dead) {   // văng lên, ngã nằm ra, hồn nhỏ bay lên rồi tan
          const u = Math.min(1, p.dead / .55), w = Math.max(0, Math.min(1, 7 - p.dead)); if (!w) continue; g.globalAlpha = a * w; g.save(); g.translate(x + p.fly[0] * u, y + p.fly[1] * u - Math.sin(u * Math.PI) * 13); g.scale(f || 1, 1); g.rotate(-u * Math.PI * (p.kind === 'cart' ? 1 : .5)); pic(); g.restore();
          const s = (p.dead - .8) / 2.4; if (s > 0 && s < 1 && p.kind !== 'cart') { const gx = x + p.fly[0] + Math.sin(p.dead * 4) * 1.6, gy = y + p.fly[1] - 6 - s * 24; g.globalAlpha = a * (1 - s) * .95; g.fillStyle = '#fff'; g.strokeStyle = '#14181f'; g.lineWidth = .7; g.beginPath(); g.arc(gx, gy, 3.2, Math.PI, 0); g.lineTo(gx + 3.2, gy + 4.6); g.quadraticCurveTo(gx + 1.6, gy + 2.8, gx, gy + 4.6); g.quadraticCurveTo(gx - 1.6, gy + 2.8, gx - 3.2, gy + 4.6); g.closePath(); g.fill(); g.stroke(); dot(gx - 1.1, gy, .55, '#14181f', .8); dot(gx + 1.1, gy, .55, '#14181f', .8); g.strokeStyle = '#ffd21f'; g.lineWidth = .8; g.beginPath(); g.ellipse(gx, gy - 4.8, 2.4, .8, 0, 0, T); g.stroke(); }
          continue;
        }
        g.globalAlpha = a; g.save(); g.translate(x, y); g.scale(f || 1, 1); if (p.panic > 0 && !calm) p.jump = p.kind !== 'cart' && Math.sin(time * 6 + p.seed) > -.4; pic(); g.restore();
        if (p.panic > 0 && !calm) { const h = p.kind === 'kid' || p.kind === 'dog' || p.kind === 'hen' ? -11 : -17; line('#14181f', 2.6, x, y + h - 4, x, y + h - 1.2); line('#ffd21f', 1.5, x, y + h - 4, x, y + h - 1.2); dot(x, y + h + 1.2, 1.2, '#14181f'); dot(x, y + h + 1.2, .8, '#ffd21f'); } }
      if (!calm) { if (birds) { birds.x += birds.v * dt; const X = S.cfg.cols * C; if (birds.x < -60 || birds.x > X + 60) { birds = null; nextBird = rnd(8, 18); } else for (let i = 0; i < 5; i++) { const r = Math.ceil(i / 2), x = birds.x - r * 9 * Math.sign(birds.v), y = birds.y + (i % 2 ? -1 : 1) * r * 5, f = Math.sin(time * 9 + i) * 2.2; g.globalAlpha = .22 * fade.r; line('#0b1a2a', 1.3, x + 3 - 4, y + 13 + f * .5, x + 3, y + 14, x + 3 + 4, y + 13 + f * .5); g.globalAlpha = fade.r; line('#fff', 1.4, x - 4.2, y - f, x, y, x + 4.2, y - f); } } else if ((nextBird -= dt) < 0) { const r = Math.random() < .5; birds = { x: r ? -50 : S.cfg.cols * C + 50, y: rnd(20, M.rows(S.cfg) * C - 40), v: (r ? 1 : -1) * rnd(34, 48) }; } }
      for (const l of leaf) {   // cánh đào bay trên đất A, cánh mai trên đất B
        const X = S.cfg.cols * C, h = S.cfg.depth * C; l.y += l.v * dt; l.x += (4 + Math.sin(time * 1.3 + l.s) * 7) * dt; if (l.y > h) { l.y = -4; l.x = rnd(-20, X); } if (l.x > X) l.x -= X; if (l.x < 0) continue;
        g.globalAlpha = Math.max(.25, fade[l.t]) * Math.min(1, (h - l.y) / 14, (l.y + 5) / 10); if (!(g.globalAlpha > 0) || l.y > h) continue; g.fillStyle = CTC.tet.hue[l.t]; g.beginPath(); g.ellipse(l.x, l.y + (l.t === 'b' ? h + C : 0), 1.5 * l.z, (.35 + Math.abs(Math.sin(time * 2.2 + l.s)) * .6) * l.z, time * .9 + l.s, 0, T); g.fill();
      }
      g.globalAlpha = 1;
    }
    this.set = s => { const k = s.seed + '|' + s.cfg.cols + '|' + s.cfg.depth + '|' + s.cfg.randomMap + '|' + s.cfg.tet; S = s; cv.hidden = s.cfg.life === false; if (k !== key) { key = k; build(s); } if (calm && !cv.hidden) draw(performance.now()); };
    this.cheer = (t, s = 3) => { joy[t] = s; };
    this.count = () => all.length; this.toll = () => [all.filter(p => p.dead).length, all.filter(p => p.panic > 0).length]; this.where = () => all.filter(p => p.pts && !p.dead).map(p => [p.kind, p.side, ...at(p, p.d)]);
    // Vẽ khoảng 24 hình mỗi giây, tự nghỉ khi bị che
    if (!calm) { const loop = now => { requestAnimationFrame(loop); if (now - prev < 40 || cv.hidden || !S || look().hide) return; draw(now); }; requestAnimationFrame(loop); }
  };
})(window);
