/* Vẽ bản đồ bằng SVG, vẽ đạn và vụ nổ bằng Canvas phủ lên trên. Mỗi ô là 20 đơn vị. */
(function (root) {
  const CTC = root.CTC, M = CTC.map, R = CTC.rules, C = 20, PX = 16, PY = 13;
  const calm = root.matchMedia('(prefers-reduced-motion:reduce)').matches;
  const f1 = n => Math.round(n * 10) / 10;
  const rc = (x, y, w, h, f, e = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}" ${e}/>`;
  const pa = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
  const ci = (x, y, r, f, e = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${e}/>`;
  const SH = '#0b1a2a';

  /* ---------- Biểu tượng vũ khí, khung 24 × 24 ---------- */
  const dots = (n, r = 2.1) => { const k = n / 2, g = Math.min(6, 17 / k); let q = ''; for (let i = 0; i < n; i++) q += ci(12 + (i % k - (k - 1) / 2) * g, 12 + (i < k ? -3.2 : 3.2), r, 'currentColor'); return q; };
  CTC.glyph = id => {
    const w = CTC.WEAPONS[id], st = 'stroke="currentColor" stroke-width="1.8" stroke-linecap="round"';
    if (id === 'shot') return ci(12, 12, 3, 'currentColor') + ci(12, 12, 7, 'none', st) + pa('M12 2v5M12 17v5M2 12h5M17 12h5', 'none', st);
    if (w.type === 'random') return rc(1.8, 4, 20.4, 16, 'none', 'rx="4" ' + st) + dots(w.n, w.n > 6 ? 1.6 : 1.9);
    if (w.type === 'target') return pa('M2 7V3h4M18 3h4v4M22 17v4h-4M6 21H2v-4', 'none', st) + dots(w.n, w.n > 6 ? 1.7 : 2.1);
    if (w.type === 'scatter') return rc(1.6, 1.6, 20.8, 20.8, 'none', 'rx="4" ' + st) + [[4.6, 5], [13, 4.2], [5.4, 13.4], [13.6, 12.8]].map(([x, y]) => [0, 1, 2, 3].map(i => rc(x + (i % 2) * 3.2, y + (i >> 1) * 3.2, 2.7, 2.7, 'currentColor')).join('')).join('');
    if (w.type === 'rain') return pa('M3 4h18M12 4v3', 'none', st) + pa('M6 10a5 3.4 0 0 1 5-3.2h3a4.5 4.5 0 0 1 4.4 5H9L6 10zM6 11L1.5 8.5v4z', 'currentColor') + pa('M8 16v5M13 15v5M18 16v5', 'none', st);
    if (w.type === 'multi') return pa('M3 13L17 3l4 5.4L8.5 18z', 'currentColor') + ci(8, 17, 4.8, 'currentColor', 'stroke="#fff" stroke-width="1.2"');
    let q = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) q += rc(2 + i * 6.9, 2 + j * 6.9, 5.9, 5.9, 'currentColor'); return q;
  };
  const crate = (id, x, y, z) => rc(x + 1.2, y + 1.6, z, z, '#000', 'rx="3" fill-opacity=".4"') + rc(x, y, z, z, '#ffd21f', 'rx="3" stroke="#14181f"') + `<svg x="${x + z * .1}" y="${y + z * .1}" width="${z * .8}" height="${z * .8}" viewBox="0 0 24 24" color="#14181f">${CTC.glyph(id)}</svg>`;

  /* ---------- Công trình ---------- */
  function roof(x, y, w, h, t, sh = 3, cap = `var(--${t}l)`) {
    const q = Math.min(w, h) / 2, v = w < h, a = x + q, b = y + q, c = v ? a : x + w - q, d = v ? y + h - q : b;
    let s = rc(x + sh, y + sh, w, h, SH, 'rx="1.5" fill-opacity=".38"') + rc(x - .8, y - .8, w + 1.6, h + 1.6, '#f1e6cf', 'rx="1"');
    const poly = (...p) => 'M' + p.map(n => f1(n)).join(' ') + 'z', L = `var(--${t}l)`;
    s += pa(v ? poly(x, y, x + w, y, a, b) : poly(x, y, x + w, y, c, d, a, b), v ? L : `url(#${t}1)`);
    s += pa(v ? poly(x, y + h, x + w, y + h, c, d) : poly(x, y + h, x + w, y + h, c, d, a, b), `url(#${t}2)`);
    s += pa(v ? poly(x, y, x, y + h, c, d, a, b) : poly(x, y, x, y + h, a, b), v ? `url(#${t}1)` : L);
    s += pa(v ? poly(x + w, y, x + w, y + h, c, d, a, b) : poly(x + w, y, x + w, y + h, c, d), `var(--${t}d)`);
    let l = ''; if (v) for (let i = 3; i < h; i += 3) l += `M${f1(x)} ${f1(y + i)}h${f1(w)}`; else for (let i = 3; i < w; i += 3) l += `M${f1(x + i)} ${f1(y)}v${f1(h)}`;
    s += pa(l, 'none', 'stroke="#000" stroke-opacity=".17" stroke-width=".6"');
    const r = v ? `M${x} ${y}L${a} ${b}L${c} ${d}L${x + w} ${y + h}M${x + w} ${y}L${a} ${b}M${x} ${y + h}L${c} ${d}` : `M${x} ${y}L${a} ${b}L${c} ${d}L${x + w} ${y + h}M${x} ${y + h}L${a} ${b}M${x + w} ${y}L${c} ${d}`;
    return s + pa(r, 'none', `stroke="${cap}" stroke-width="1.1" stroke-linejoin="round"`);
  }
  const chim = (x, y) => rc(x + 1.5, y + 1.5, 4, 4, SH, 'fill-opacity=".4"') + rc(x, y, 4, 4, '#e9dcc4') + rc(x + 1, y + 1, 2, 2, '#4a3b32');
  function house(b) {
    const t = b.team, X = b.x * C + 2.5, Y = b.y * C + 2.5, W = b.w * C - 5, H = b.h * C - 5;
    if (b.kind === 'small') return roof(X, Y, W, H, t);
    if (b.kind === 'long') return roof(X, Y + 1, W, H - 2, t) + chim(X + W - 13, Y + 3);
    if (b.kind === 'big') return roof(X, Y, W, H, t) + roof(X + W / 2 - 6, Y - 1, 12, H + 2, t, 1) + chim(X + 9, Y + 2.5) + chim(X + W - 14, Y + 2.5);
    if (b.kind === 'barr') return rc(X + 2.5, Y + 2.5, W, H, SH, 'rx="2" fill-opacity=".35"') + rc(X, Y, W, H, '#d8c49a', 'rx="2"') + rc(X + 1, Y + 1, W - 2, H - 2, 'none', 'stroke="#8d7447" stroke-width="1.4" stroke-dasharray="2.5 1.5"')
      + roof(X + 4, Y + 3.5, W - 8, 11, t, 2) + roof(X + 4, Y + H - 14.5, W - 8, 11, t, 2);
    let s = rc(X + 4, Y + 4, W, H, SH, 'rx="3" fill-opacity=".4"') + rc(X, Y, W, H, '#77705f', 'rx="2"') + rc(X, Y, W - 1.5, H - 1.5, '#d9d1bd', 'rx="2"')
      + rc(X + 2, Y + 2, W - 5.5, H - 5.5, 'none', 'stroke="#8b8371" stroke-width="2.4" stroke-dasharray="3 2"') + rc(X + 5.5, Y + 5.5, W - 11, H - 11, '#7d745f') + rc(X + 7, Y + 7, W - 14, H - 14, '#b9a67e');
    s += b.kind === 'fort' ? roof(X + 15, Y + 8.5, 25, 18, t) + roof(X + 21, Y + 12, 13, 11, t, 2, '#ffe08a')
      : roof(X + 10, Y + 9, 13, 17, t, 2) + roof(X + W - 23, Y + 9, 13, 17, t, 2) + roof(X + 26, Y + 6, 23, 23, t, 4) + roof(X + 30.5, Y + 10.5, 14, 14, t, 2.5, '#ffe08a') + ci(X + 37.5, Y + 17.5, 2, '#ffd21f');
    for (const a of [X + 4, X + W - 5]) for (const c of [Y + 4, Y + H - 5]) s += ci(a + 1.8, c + 1.8, 5.6, SH, 'fill-opacity=".35"') + ci(a, c, 5.6, '#8b8371') + ci(a - .5, c - .5, 4.7, '#efe8d6') + pa(`M${a - .5} ${c - 4.2}l3.6 5.5h-7.2z`, `var(--${t})`) + pa(`M${a - .5} ${c - 4.2}l-3.6 5.5h3.6z`, `var(--${t}l)`);
    return s;
  }
  const lump = (x, y, r, k, n = 9) => { let p = ''; for (let i = 0; i < n; i++) { const a = i / n * 6.283, d = k * (.72 + r() * .5); p += (i ? 'L' : 'M') + f1(x + Math.cos(a) * d) + ' ' + f1(y + Math.sin(a) * d); } return p + 'z'; };
  // Xác nhà: nền cháy xém lởm chởm, chân tường còn sót, xà gỗ cháy, mảng mái và gạch vụn
  function ruin(b) {
    const r = M.rng(b.x * 97 + b.y * 13 + 5), rr = (a, z) => a + r() * (z - a), X = b.x * C, Y = b.y * C, W = b.w * C, H = b.h * C, t = b.team, cs = M.cells(b); let s = '';
    const box = (x, y, w, h, a, f, e = '') => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${Math.round(a)})">${rc(-w / 2 + .9, -h / 2 + 1.1, w, h, '#0d0907', 'fill-opacity=".55"')}${rc(-w / 2, -h / 2, w, h, f)}${e}</g>`;
    for (const c of cs) s += pa(lump(c[0] * C + 10, c[1] * C + 10, r, 13.5, 11), '#b79a72', 'fill-opacity=".55"');
    for (const c of cs) s += pa(lump(c[0] * C + 10, c[1] * C + 10, r, 11.4, 11), '#3a2f28');
    s += rc(X + 4, Y + 4, W - 8, H - 8, '#3a2f28', 'rx="3"'); for (const c of cs) s += pa(lump(c[0] * C + rr(7, 13), c[1] * C + rr(7, 13), r, rr(4, 7)), '#1f1815', 'fill-opacity=".8"');
    const wall = (x, y, w, h) => rc(x + 1, y + 1.4, w, h, '#0d0907', 'fill-opacity=".5"') + rc(x, y, w, h, '#a4977f') + rc(x, y, w, Math.min(h, 1), '#d8ccb2');
    for (let x = X + 3; x < X + W - 5; x += rr(5, 11)) { const l = Math.min(rr(3, 7), X + W - 3 - x); if (r() < .5) s += wall(x, Y + 2.2, l, 2.2); if (r() < .5) s += wall(x, Y + H - 4.4, l, 2.2); }
    for (let y = Y + 3; y < Y + H - 5; y += rr(5, 11)) { const l = Math.min(rr(3, 7), Y + H - 3 - y); if (r() < .5) s += wall(X + 2.2, y, 2.2, l); if (r() < .5) s += wall(X + W - 4.4, y, 2.2, l); }
    for (const c of cs) { const x = c[0] * C, y = c[1] * C;
      for (let i = 0; i < 2; i++) s += box(x + rr(6, 14), y + rr(6, 14), rr(9, 15), 1.7, rr(0, 180), ['#4b3324', '#2a1d16', '#6b4a32'][Math.floor(r() * 3)]);
      for (let i = 0; i < 3; i++) { const w = rr(3.4, 6.4), h = rr(2.6, 4.4); s += box(x + rr(4, 16), y + rr(4, 16), w, h, rr(0, 180), `var(--${t}${['d', 'd', 'm'][Math.floor(r() * 3)]})`, rc(-w / 2, -h / 2, w, h, '#1a120d', 'fill-opacity=".38"') + rc(-w / 6, -h / 2, .5, h, '#000', 'fill-opacity=".4"')); }
      for (let i = 0; i < 9; i++) s += pa(lump(x + rr(2.5, 17.5), y + rr(2.5, 17.5), r, rr(.7, 1.9), 5), ['#a49a88', '#6a5f54', '#c4b9a2', '#5a3d2c', '#7d7263'][Math.floor(r() * 5)]);
    }
    return s;
  }
  function hurt(c) {   // lỗ thủng trên mái, viền gạch vỡ và vết nứt
    const X = c[0] * C + 10, Y = c[1] * C + 10, r = M.rng(c[0] * 31 + c[1] * 7 + 3); let k = '', q = '';
    for (let i = 0; i < 5; i++) { const a = i * 1.257 + r() * .9; k += `M${f1(X + Math.cos(a) * 5)} ${f1(Y + Math.sin(a) * 5)}L${f1(X + Math.cos(a + .25) * 7.6)} ${f1(Y + Math.sin(a + .25) * 7.6)}L${f1(X + Math.cos(a) * 9.6)} ${f1(Y + Math.sin(a) * 9.6)}`; }
    for (let i = 0; i < 6; i++) q += pa(lump(X + r() * 15 - 7.5, Y + r() * 15 - 7.5, r, .7 + r(), 5), r() < .5 ? '#c4b9a2' : '#5a3d2c');
    return ci(X, Y, 12, 'url(#glow)') + pa(k, 'none', 'stroke="#1a110c" stroke-width=".9"') + pa(lump(X, Y, r, 7.4, 12), '#7a6450') + pa(lump(X, Y + .4, r, 6, 12), '#17100c') + q
      + (!calm ? '' : pa(`M${X} ${Y + 6}c-6-1-5-6-2-8 0 2 1 2 1 2 0-3 1-5 3-7 0 3 4 5 4 9 0 3-3 4-6 4z`, '#ff6a13') + pa(`M${X} ${Y + 6}c-3-1-2-4 0-6 1 2 3 2 3 4s-1 2-3 2z`, '#ffe15a'));
  }
  // Quân luôn vẽ đúng tâm ô, nhỏ hơn ô nên không lấn sang ô bên cạnh
  function token(u, dead) {
    const x = u.cell[0] * C + 10, y = u.cell[1] * C + 10;
    return `<g>${dead ? '' : rc(x - 9.5, y - 9.5, 19, 19, '#fff', 'rx="4" fill-opacity=".55"')}<g ${dead ? 'style="filter:grayscale(1)" opacity=".85"' : ''}><use href="#${u.type === 'leader' ? 'lead' : 'sol'}" x="${x - 8.5}" y="${y - 8.5}" width="17" height="17" style="--t:var(--${u.team})"/></g>${dead ? pa(`M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12`, 'none', 'stroke="#ff3b30" stroke-width="2.6" stroke-linecap="round"') : ''}</g>`;
  }

  /* ---------- Nền đất, sông, cây ---------- */
  const DEFS = '<defs>' + ['a', 'b'].map(t => `<linearGradient id="${t}1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--${t})"/><stop offset="1" stop-color="var(--${t}m)"/></linearGradient><linearGradient id="${t}2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--${t})"/><stop offset="1" stop-color="var(--${t}d)"/></linearGradient>`).join('')
    + '<linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6fa8dc"/><stop offset="1" stop-color="#a9d3ea"/></linearGradient><linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f6c3a2"/><stop offset="1" stop-color="#e58a78"/></linearGradient><linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0c86b4"/><stop offset=".5" stop-color="#17b3d3"/><stop offset="1" stop-color="#0c86b4"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffb02e" stop-opacity=".9"/><stop offset="1" stop-color="#ff6a13" stop-opacity="0"/></radialGradient></defs>';
  function ground(s) {
    const n = s.cfg.cols, d = s.cfg.depth, rows = M.rows(s.cfg), W = n * C, H = rows * C, m = d * C, r = M.rng(s.seed ^ 77), rr = (a, b) => a + r() * (b - a);
    let o = rc(0, 0, W, m + 10, 'url(#gA)') + rc(0, m + 10, W, m + 10, 'url(#gB)');
    const free = []; for (let y = 0; y < d; y++) for (let x = 0; x < n; x++) if (!M.at(s, [x, y])) free.push([x, y]);
    for (let i = free.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [free[i], free[j]] = [free[j], free[i]]; }
    free.slice(0, n / 2).forEach(([x, y]) => { const a = rr(20, 38), b = rr(10, 15); for (const [Y, f] of [[y, '#3c7fb8'], [rows - 1 - y, '#c65f4c']]) o += `<ellipse cx="${Math.min(W - a, Math.max(a, x * C + 10))}" cy="${Math.min(H - b, Math.max(b, Y * C + 10))}" rx="${f1(a)}" ry="${f1(b)}" fill="${f}" fill-opacity=".16"/>`; });
    for (const y0 of [m * .6, H - m * .6]) { let p = `M0 ${f1(y0)}`; for (let x = 0; x < W; x += 80) p += `q40 ${x % 160 ? 13 : -13} ${Math.min(80, W - x)} 0`; o += pa(p, 'none', 'stroke="#fff1d0" stroke-opacity=".5" stroke-width="8"') + pa(p, 'none', 'stroke="#a9835a" stroke-opacity=".35" stroke-width="1" stroke-dasharray="4 5"'); }
    const band = (a, f) => { let p = `M0 ${m + a}`, q = ''; for (let i = 0; i < n; i++) { p += `q10 ${i % 2 ? 2.6 : -1.6} 20 0`; q += `q-10 ${i % 2 ? 2.6 : -1.6} -20 0`; } return pa(p + `V${m + 20 - a}` + q + 'z', f); };
    o += band(-1, '#f3dfa9') + band(2, 'url(#riv)');
    for (let i = 0; i < n * 1.4; i++) o += pa(`M${f1(rr(4, W - 20))} ${f1(rr(m + 5.5, m + 16))}q3-2.4 6 0t6 0`, 'none', `stroke="#d6fbff" stroke-opacity="${f1(rr(.4, .9))}" stroke-width="1" stroke-linecap="round"`);
    for (const k of [.31, .74]) { const a = W * k, y = m; o += pa(`M${a} ${y + 11}q14 6 28 0l-4-3.5h-20z`, '#7a4a2a') + pa(`M${a + 3} ${y + 10.5}q11 3 22 0l-3-2h-16z`, '#c58a52') + pa(`M${a + 14} ${y + 9}V${y + 1}l7 7z`, '#fff'); }
    free.slice(-Math.round(free.length * .3)).forEach(([x, y]) => {
      const ps = Array.from({ length: 1 + Math.floor(r() * 3) }, () => [rr(5, 14), rr(5, 13), rr(3.2, 5)]), f = ['#2f7a4b', '#3b8a4a', '#4d8f3c'][Math.floor(r() * 3)];
      for (const Y of [y, rows - 1 - y]) for (const [a, b, z] of ps) { const p = x * C + a, q = Y * C + b;
        o += `<ellipse cx="${f1(p + 2.4)}" cy="${f1(q + 2.8)}" rx="${f1(z)}" ry="${f1(z * .85)}" fill="${SH}" fill-opacity=".3"/>` + ci(p, q, z * .85, f) + ci(p - z * .42, q + z * .3, z * .53, f) + ci(p + z * .45, q + z * .25, z * .5, f) + ci(p - z * .28, q - z * .3, z * .45, '#8fc765', 'fill-opacity=".85"'); }
    });
    let g = ''; for (let x = 0; x <= n; x++) g += `M${x * C} 0V${H}`; for (let y = 0; y <= rows; y++) g += `M0 ${y * C}H${W}`;
    o += pa(g, 'none', 'stroke="#0f2236" stroke-opacity=".36" stroke-width=".7"');
    for (let x = 0; x < n; x++) o += `<text x="${x * C + 10}" y="-3.5" class="ax">${x + 1}</text>`;
    for (let y = 0; y < rows; y++) o += `<text x="-8" y="${y * C + 13.4}" class="ax row">${String.fromCharCode(65 + y)}</text>`;
    return o;
  }

  /* ---------- Bàn cờ ---------- */
  CTC.Board = function (host, sound) {
    host.innerHTML = '<svg class="board" role="img" aria-label="Bản đồ chiến trường: đội A ở trên, sông ở giữa, đội B ở dưới"><g class="g-land"></g><g class="g-scar"></g><g class="g-build"></g><g class="g-unit"></g><g class="g-aim"></g></svg><canvas></canvas>';
    const svg = host.querySelector('svg'), cv = host.querySelector('canvas'), cx = cv.getContext('2d'), G = n => svg.querySelector('.g-' + n);
    let S = null, opt = {}, land = '', pend = new Map(), busy = null, W = 640, H = 260;
    const memo = {}, set = (n, h) => { if (memo[n] !== h) { memo[n] = h; G(n).innerHTML = h; } };

    // Trạng thái đang hiển thị: bỏ qua các phát chưa chạm đất
    const shown = b => { const hit = { ...b.hit }; for (const [k, n] of pend) if (hit[k]) { hit[k] -= n; if (hit[k] <= 0) delete hit[k]; } return { ...b, hit }; };
    function paint() {
      if (!S) return;
      let h = '', un = '';
      const gone = new Set(), bodies = new Set(S.units.filter(u => !u.alive && u.cell).map(u => M.key(u.cell)));
      burn = []; tags = [];
      for (const raw of S.buildings) {
        const b = shown(raw), max = R.maxHp(S, b), hp = R.hp(S, b);
        if (hp <= 0) {
          gone.add(b.id); h += ruin(b);
          // nhà vừa sập còn cháy, nhà sập từ trước chỉ còn khói; không che xác lính
          const hot = S.last && S.last.razed.includes(b.id); M.cells(b).forEach((c, i) => { const k = M.key(c); if (!bodies.has(k) && (hot || i % 2 === 0)) burn.push([c[0] * C + 10, c[1] * C + 12, hot ? .8 : 0, b.id]); });
          continue;
        }
        h += house(b);
        if (raw.skill && opt.skills && opt.skills()) h += crate(raw.skill, R.skillCell(raw)[0] * C + 3, R.skillCell(raw)[1] * C + 3, 14);
        for (const k in b.hit) { const c = k.split(',').map(Number); h += hurt(c); burn.push([c[0] * C + 10, c[1] * C + 14, 1]); }
        if (hp < max) { const x = b.x * C - 1, y = Math.max(-1, b.y * C - 6); tags.push([x, y, hp + '/' + max]); h += rc(x, y, 24, 11, '#14181f', 'rx="3"') + `<text x="${x + 12}" y="${y + 8.5}" class="hp">${hp}/${max}</text>`; }
      }
      set('build', h);
      set('scar', S.scars.filter(c => !pend.has(M.key(c))).map(c => { const x = c[0] * C + 10, y = c[1] * C + 10; return ci(x, y, 6.5, '#2b1d14', 'fill-opacity=".35"') + ci(x, y, 3.8, '#1a110c', 'fill-opacity=".5"'); }).join(''));
      for (const u of S.units) if (u.cell) {
        const cellHit = !u.alive && !(S.last && S.last.killed.includes(u.id) && pend.size);
        if (cellHit) un += token(u, true); else if (opt.show && opt.show(u)) un += token(u, false);
      }
      set('unit', un);
    }
    function aim() {
      if (!S) return; let h = ''; const d = S.cfg.depth * C, veil = t => rc(0, t === 'a' ? 0 : d + C, W, d, '#14181f', 'fill-opacity=".5"');
      // vạch ô đè lên nhà, để thấy rõ từng ô khi giấu quân và ngắm bắn
      const lines = t => S.buildings.filter(b => b.team === t && b.w * b.h > 1 && !R.dead(S, b)).map(b => { let p = ''; for (let x = 1; x < b.w; x++) p += `M${(b.x + x) * C} ${b.y * C + 2}v${b.h * C - 4}`; for (let y = 1; y < b.h; y++) p += `M${b.x * C + 2} ${(b.y + y) * C}h${b.w * C - 4}`; return pa(p, 'none', 'stroke="#fff" stroke-opacity=".9" stroke-width="1" stroke-dasharray="2.5 2"'); }).join('');
      if (S.phase === 'setup' && opt.setup) {
        const o = R.other(S.setupTeam), y = o === 'a' ? 0 : d + C;
        h = rc(0, y, W, d, '#14181f', 'fill-opacity=".86"') + `<text x="${W / 2}" y="${y + d / 2 + 8}" class="fog">Đội ${o.toUpperCase()} đang được che</text>` + lines(S.setupTeam);
      }
      if (S.attack) {
        const w = CTC.WEAPONS[S.attack.weapon]; h = veil(S.attack.team) + lines(R.other(S.attack.team));
        const box = (c, n, o) => rc(c[0] * C + 1, c[1] * C + 1, 18, 18, '#ffd21f', `rx="2" fill-opacity="${o}" stroke="#ffe11f" stroke-width="2"`) + (n ? ci(c[0] * C + 10, c[1] * C + 10, 6.2, '#14181f') + `<text x="${c[0] * C + 10}" y="${c[1] * C + 13}" class="hp" style="fill:#ffe11f">${n}</text>` : '');
        const pick = new Set(S.attack.cells.map(M.key));
        if (opt.hover && M.teamAt(S.cfg, opt.hover) === R.other(S.attack.team)) for (const c of R.auto(w) ? [] : w.w ? R.area(S, w, opt.hover) : w.type !== 'target' ? [] : R.targetable(S, opt.hover) ? [opt.hover] : []) if (!pick.has(M.key(c))) h += box(c, 0, .18);
        if (w.type === 'multi') { [...new Map(S.attack.cells.map(c => [M.key(c), c])).values()].forEach(c => { h += box(c, 0, .4); }); S.attack.spots.forEach((z, i) => { const c = z[z.length >> 1]; h += ci(c[0] * C + 10, c[1] * C + 10, 9, '#14181f', 'stroke="#ffe11f" stroke-width="1.5"') + `<text x="${c[0] * C + 10}" y="${c[1] * C + 14}" class="hp" style="fill:#ffe11f;font-size:12px">${i + 1}</text>`; }); }
        else S.attack.cells.forEach((c, i) => { h += box(c, w.type === 'area' ? 0 : i + 1, .45); });
      }
      set('aim', h);
    }

    /* ---------- Đạn, tên lửa, nổ ---------- */
    let rockets = [], parts = [], burn = [], tags = [], falls = [], heli = null, raf = 0, prev = 0, shake = 0;
    const add = (n, f) => { for (let i = 0; i < (calm ? n / 3 : n); i++) parts.push({ age: 0, ...f(i) }); };
    const rnd = (a, b) => a + Math.random() * (b - a);
    function size() {
      const w = host.clientWidth, h = host.clientHeight, k = Math.min(devicePixelRatio || 1, 3200 / Math.max(1, w));
      if (cv.width !== Math.round(w * k) || cv.height !== Math.round(h * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
      return cv.width / (W + PX);
    }
    const at = (q, t) => { const u = 1 - t; return [u * u * q.s[0] + 2 * u * t * q.m[0] + t * t * q.e[0], u * u * q.s[1] + 2 * u * t * q.m[1] + t * t * q.e[1]]; };
    /* Khói và lửa: mỗi cụm là một ảnh mây vẽ sẵn, nhuộm màu theo tuổi của hạt */
    const tex = {};
    const puff = c => tex[c] = tex[c] || Array.from({ length: 5 }, () => {
      const v = document.createElement('canvas'), g = v.getContext('2d'); v.width = v.height = 96;
      const dot = (x, y, r, a, rgb) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(.55, `rgba(${rgb},${a * .55})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(0, 0, 96, 96); };
      dot(48, 48, 30, .7, c); for (let i = 0; i < 16; i++) { const a = rnd(0, 6.3), d = rnd(8, 27); dot(48 + Math.cos(a) * d, 48 + Math.sin(a) * d, rnd(9, 19), rnd(.3, .65), c); }
      g.globalCompositeOperation = 'source-atop'; if (!HEAT.includes(c)) for (let i = 0; i < 7; i++) { const a = rnd(0, 6.3), d = rnd(4, 24), x = 48 + Math.cos(a) * d, y = 48 + Math.sin(a) * d; dot(x - 3, y - 4, rnd(7, 13), .26, '255,255,255'); dot(x + 4, y + 5, rnd(7, 13), .24, '0,0,0'); }
      return v;
    });
    const HEAT = ['255,236,140', '255,186,34', '255,112,8', '222,48,6', '120,26,8'], SOOT = '46,42,42', ASH = '104,98,96', DUST = '196,170,130';
    const cloud = (c, v, x, y, r, a, rot, tall = 1) => { if (a <= .01) return; cx.globalAlpha = Math.min(1, a); cx.translate(x, y); cx.rotate(rot); cx.drawImage(puff(c)[v], -r * 1.6, -r * 1.6 * tall, r * 3.2, r * 3.2 * tall); cx.rotate(-rot); cx.translate(-x, -y); };
    const blob = o => ({ v: Math.floor(rnd(0, 5)), rot: rnd(0, 6.3), spin: rnd(-.5, .5), ...o });
    const spray = (v0, v1, up) => { const a = rnd(0, 6.3), v = rnd(v0, v1); return { vx: Math.cos(a) * v, vy: Math.sin(a) * v - up }; };
    function fires(dt) {   // cháy âm ỉ trên các ô đã trúng
      if (calm || !burn.length) return; const k = Math.min(1, 34 / burn.length);
      const wait = new Set(falls.map(f => f.b.id));   // nhà đang đổ thì chưa cháy trên nền
      for (const [x, y, hot, id] of burn) { if (id && wait.has(id)) continue;
        if (hot && Math.random() < dt * 17 * k * hot) parts.push(blob({ t: 'flame', x: x + rnd(-5, 5), y: y + rnd(-2, 2), vx: rnd(-2, 2), vy: rnd(-22, -12), r: rnd(3.4, 5.8), life: rnd(.45, .85), age: 0 }));
        if (Math.random() < dt * (hot ? 2.6 : 1.5) * k) parts.push(blob({ t: 'smoke', x: x + rnd(-4, 4), y: y - (hot ? 9 : 2), vx: rnd(2, 7), vy: rnd(-19, -11), wind: 6, r: rnd(3.5, 6), life: rnd(1.7, 2.9), age: 0, c: hot ? SOOT : ASH, a: hot ? .42 : .3 }));
        if (hot && Math.random() < dt * .9 * k) parts.push({ t: 'spark', x: x + rnd(-4, 4), y: y - 6, vx: rnd(-7, 12), vy: rnd(-44, -24), r: .8, life: rnd(.6, 1.2), age: 0 });
      }
    }
    function boom(x, y, big, hit, soft) {
      const k = big ? 1.35 : 1; shake = Math.max(shake, calm ? 0 : big ? 5 : hit ? 2.4 : 1);
      if (!soft) parts.push({ t: 'flash', x, y, r: (hit ? 34 : 20) * k, life: .2, age: 0 }, { t: 'ring', x, y, r: 34 * k, life: .45, age: 0, c: hit ? '#fff2b8' : '#e9d9b8' });
      if (hit) {
        add(13 * k, () => blob({ t: 'hot', x: x + rnd(-3, 3), y: y + rnd(-3, 3), ...spray(6, 44 * k, 12), wind: 8, r: rnd(5, 9.5) * k, life: rnd(.8, 1.7), c: SOOT }));
        add(5, i => blob({ t: 'smoke', age: -.15 - i * .09, x: x + rnd(-4, 4), y, vx: rnd(-3, 5), vy: rnd(-42, -26), wind: 9, r: rnd(6, 9) * k, life: rnd(1.6, 2.6), c: SOOT, a: .6 }));
        add(14, () => ({ t: 'spark', x, y, ...spray(50, 135, 30), g: 150, r: rnd(.8, 1.5), life: rnd(.35, .8) }));
      } else add(11, () => blob({ t: 'smoke', x, y, ...spray(8, 34, 16), r: rnd(4, 8), life: rnd(.7, 1.4), c: DUST, a: .75 }));
      add(hit ? 11 : 7, () => ({ t: 'bit', x, y, ...spray(30, 95, 45), g: 190, r: rnd(1, 2.8), rot: rnd(0, 6), life: rnd(.5, .95), c: hit ? ['#4a3b32', '#8b6f55', '#c9bda6', '#2b2420'][Math.floor(rnd(0, 4))] : '#8d7048' }));
      if (hit || !big) parts.push({ t: 'text', x, y: y - 8, vy: -16, life: 1.15, age: 0, s: hit ? '−1' : 'Trượt', c: hit ? '#ffe11f' : '#fff', z: hit ? 15 : 10 });
    }
    function fireball([x, y]) {   // tên lửa hạng nặng
      shake = calm ? 0 : 8; parts.push({ t: 'flash', x, y, r: 80, life: .35, age: 0 }, { t: 'ring', x, y, r: 95, life: .7, age: 0, c: '#fff2b8' });
      add(30, () => blob({ t: 'hot', x: x + rnd(-10, 10), y: y + rnd(-10, 10), ...spray(10, 95, 18), wind: 8, r: rnd(9, 17), life: rnd(1.1, 2.2), c: SOOT }));
      add(12, i => blob({ t: 'smoke', age: -.3 - i * .08, x: x + rnd(-14, 14), y: y + rnd(-6, 6), vx: rnd(-5, 8), vy: rnd(-52, -30), wind: 10, r: rnd(11, 17), life: rnd(1.8, 3), c: SOOT, a: .65 }));
    }
    function mushroom([x, y]) {   // bom nguyên tử: chớp trắng, sóng xung kích, cột lửa rồi mũ nấm cuộn ra
      const up = Math.max(26, Math.min(66, y - 34)); shake = calm ? 0 : 13;
      if (!calm) parts.push({ t: 'white', life: .6, age: 0 });
      parts.push({ t: 'flash', x, y, r: 150, life: .6, age: 0 }, { t: 'ring', x, y, r: 190, life: 1.1, age: 0, c: '#fff' }, { t: 'ring', x, y, r: 110, life: 1.3, age: -.12, c: '#ffd98a' });
      add(24, () => { const a = rnd(0, 6.3), v = rnd(60, 105); return blob({ t: 'smoke', x, y: y + 5, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .55, r: rnd(7, 12), life: rnd(1.1, 1.9), c: DUST, a: .6 }); });
      add(22, () => blob({ t: 'hot', x, y, ...spray(8, 62, 8), r: rnd(11, 18), life: rnd(1, 1.8), c: SOOT }));
      add(26, i => blob({ t: 'hot', age: -i * .035, x: x + rnd(-5, 5), y: y + 2, vx: rnd(-3, 3), vy: -up * rnd(1.2, 1.7), r: rnd(7, 11), life: rnd(1.7, 2.5), c: ASH }));
      add(38, i => { const s = i % 2 ? 1 : -1; return blob({ t: 'hot', age: -.4 - rnd(0, .5), x: x + s * rnd(0, 9), y: y - up + rnd(-7, 6), vx: s * rnd(6, 66), vy: rnd(-26, 2), curl: s * rnd(.5, 1.3), r: rnd(11, 18), life: rnd(1.9, 2.8), c: ASH }); });
    }
    function land1(q) {
      sound[q.art === 'nuke' ? 'nuke' : 'boom'](q.big);
      if (q.art === 'nuke') mushroom(q.e); else if (q.big) fireball(q.e);
      q.cells.forEach((c, i) => setTimeout(() => { if (busy === q.job) strike(c, q.big); }, q.big ? 70 * i : 0));
    }
    function cries(k, bid) {   // lính vừa trúng đạn thì kêu
      const l = S.last; if (!l || !busy) return; const done = busy.cried = busy.cried || new Set(); let n = 0;
      for (const id of l.killed) { const u = S.units.find(x => x.id === id); if (!u || !u.cell || done.has(id) || (u.bid !== bid && M.key(u.cell) !== k)) continue;
        if (S.cfg.death !== 'cell' && u.bid !== bid) continue;
        done.add(id); const w = (bid ? .9 : .22) + n++ * .26; if (u.type === 'leader' && l.bonus && opt.loot) opt.loot(l.bonus, u.cell, l.team); sound.scream(u.type === 'leader', w);
        parts.push({ t: 'text', x: u.cell[0] * C + 10, y: Math.min(H - 4, u.cell[1] * C + 34), vy: -5, life: 1.5, age: -w, s: u.type === 'leader' ? 'Á á á á!' : 'Á á!', c: '#fff', z: u.type === 'leader' ? 20 : 14 }); }
    }
    function strike(c, big) {
      const k = M.key(c); if (!pend.has(k)) return; const hit = S.last && S.last.hits.some(x => M.key(x) === k), b = hit && M.at(S, c), was = b && R.hp(S, shown(b)) > 0;
      pend.delete(k); boom(c[0] * C + 10, c[1] * C + 10, big, hit, big);
      const g = S.last && (S.last.got || []).find(x => M.key(x.cell) === k);
      if (g) { sound.good(); parts.push({ t: 'ring', x: c[0] * C + 10, y: c[1] * C + 10, r: 60, life: .9, age: 0, c: '#ffd21f' }); if (opt.loot) opt.loot(g.item, c, S.last.team); }
      if (hit && b) cries(k, R.hp(S, shown(b)) <= 0 ? b.id : null);
      if (was && R.hp(S, shown(b)) <= 0) {
        const X = (b.x + b.w / 2) * C, Y = (b.y + b.h / 2) * C; sound.collapse(b.w * b.h); shake = calm ? 0 : 5; fell(b, c);
        parts.push({ t: 'text', x: X, y: Math.max(14, b.y * C - 7), vy: -5, life: 1.6, age: calm ? 0 : -.55, s: 'Sập!', c: '#fff', z: 22 });
      }
      paint();
    }
    /* Sập nhà: ảnh ngôi nhà rung và nứt, rồi vỡ thành từng mảng rơi xuống, bụi tràn ra chân tường */
    const tiles = {}, SHAKE = .55, DROP = .95;
    function tile(b) {
      const key = b.team + b.kind; if (tiles[key]) return tiles[key];
      const css = getComputedStyle(document.documentElement), z = { ...b, x: 0, y: 0 }, w = b.w * C + 14, h = b.h * C + 14, img = tiles[key] = new Image();
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 ${w} ${h}" width="${w * 5}" height="${h * 5}">${DEFS}${house(z)}<g opacity=".5">${M.cells(z).map(hurt).join('')}</g></svg>`.replace(/var\((--\w+)\)/g, (_, n) => css.getPropertyValue(n).trim());
      img.src = 'data:image/svg+xml,' + encodeURIComponent(svg); return img;
    }
    function fell(b, c) {
      const img = tile(b); if (calm || !img.complete || !img.naturalWidth) return;
      const w = b.w * C + 14, h = b.h * C + 14, nx = Math.max(3, Math.round(w / 8)), ny = Math.max(3, Math.round(h / 8)), P = [], shards = [], hx = (c[0] - b.x) * C + 16, hy = (c[1] - b.y) * C + 16;
      for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) P.push([(x + (x && x < nx ? rnd(-.36, .36) : 0)) * w / nx, (y + (y && y < ny ? rnd(-.36, .36) : 0)) * h / ny]);
      for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
        const i = y * (nx + 1) + x, p = [P[i], P[i + 1], P[i + nx + 2], P[i + nx + 1]], mx = p.reduce((n, q) => n + q[0], 0) / 4, my = p.reduce((n, q) => n + q[1], 0) / 4, a = Math.atan2(my - h / 2, mx - w / 2);
        // mảng gần chỗ trúng đạn rơi trước; mảng ngoài đổ ra, mảng giữa lún xuống
        const out = Math.hypot((mx - w / 2) / w, (my - h / 2) / h) * 2;
        shards.push({ p, mx, my, d: SHAKE + Math.min(.85, Math.hypot(mx - hx, my - hy) / 85) + rnd(0, .2), dx: Math.cos(a) * out * rnd(4, 13), dy: Math.sin(a) * out * rnd(3, 9) + rnd(3, 8), r: rnd(-1.5, 1.5), z: rnd(.4, .6) });
      }
      const cracks = Array.from({ length: 3 + b.w * b.h }, () => { let x = hx, y = hy, a = rnd(0, 6.3); const q = [[x, y]]; for (let i = 0; i < 9; i++) { a += rnd(-.7, .7); x += Math.cos(a) * rnd(3, 8); y += Math.sin(a) * rnd(3, 8); if (x < 9 || y < 9 || x > w - 11 || y > h - 11) break; q.push([x, y]); } return q; });
      falls.push({ b, img, w, h, x: b.x * C - 6, y: b.y * C - 6, shards, cracks, age: 0 });
    }
    function skirt(b, n, v0, v1, a) {   // bụi tràn ra từ chân tường
      const w = b.w * C, h = b.h * C, X = b.x * C, Y = b.y * C;
      add(n, () => { const s = rnd(0, 2 * (w + h)), p = s < w ? [s, 0, 0, -1] : s < w + h ? [w, s - w, 1, 0] : s < 2 * w + h ? [s - w - h, h, 0, 1] : [0, s - 2 * w - h, -1, 0], v = rnd(v0, v1);
        return blob({ t: 'smoke', x: X + p[0], y: Y + p[1], vx: p[2] * v + rnd(-9, 9), vy: p[3] * v * .7 + rnd(-9, 4), wind: 4, r: rnd(6, 12), life: rnd(1.2, 2.6), c: Math.random() < .7 ? DUST : ASH, a }); });
    }
    function crumble(f, dt) {
      const was = f.age, b = f.b; f.age += dt; const { x, y, w, h, img } = f, k = Math.min(1, f.age / SHAKE); let live = false;
      if (f.age < SHAKE) { if (Math.random() < dt * 30) skirt(b, 2, 6, 18, .5); }
      else if (was < SHAKE) { shake = Math.max(shake, 5 + b.w * b.h * .5); skirt(b, 14 + 7 * (b.w + b.h), 22, 72, .85); add(3 * b.w * b.h, () => blob({ t: 'smoke', age: -rnd(.3, 1.2), x: x + rnd(8, w - 8), y: y + rnd(8, h - 8), vx: rnd(-8, 10), vy: rnd(-38, -14), wind: 8, r: rnd(8, 14), life: rnd(1.5, 2.8), c: Math.random() < .6 ? DUST : SOOT, a: .65 })); }
      const jx = rnd(-1.5, 1.5) * k, jy = rnd(-1.2, 1.2) * k;
      for (const s of f.shards) {
        const t = (f.age - s.d) / DROP; if (t >= 1) { if (!s.hit) { s.hit = true; add(1, () => blob({ t: 'smoke', x: x + s.mx + s.dx, y: y + s.my + s.dy, vx: rnd(-14, 14), vy: rnd(-16, 0), r: rnd(4, 8), life: rnd(.7, 1.5), c: DUST, a: .6 })); add(2, () => ({ t: 'bit', x: x + s.mx, y: y + s.my, ...spray(14, 52, 34), g: 190, r: rnd(.8, 2.2), rot: rnd(0, 6), life: rnd(.4, .8), c: ['#c9bda6', '#8b6f55', '#4a3b32', b.team === 'a' ? '#123f9e' : '#941616'][Math.floor(rnd(0, 4))] })); } continue; }
        live = true; const u = Math.max(0, t), e = u * u, z = 1 - (1 - s.z) * e;
        cx.save(); cx.globalAlpha = u > .8 ? (1 - u) * 5 : 1; cx.translate(x + s.mx + (u ? s.dx * u : jx), y + s.my + (u ? s.dy * e : jy)); cx.rotate(s.r * e); cx.scale(z, z); cx.translate(-s.mx, -s.my);
        cx.beginPath(); s.p.forEach((q, i) => { const X = q[0] + (u ? 0 : Math.sign(q[0] - s.mx) * .35), Y = q[1] + (u ? 0 : Math.sign(q[1] - s.my) * .35); i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }); cx.closePath();
        if (u) { cx.fillStyle = 'rgba(12,9,7,.55)'; cx.translate(2.4 * (1 - e), 3 * (1 - e)); cx.fill(); cx.translate(-2.4 * (1 - e), -3 * (1 - e)); }   // bề dày của mảng vỡ
        cx.clip(); cx.drawImage(img, 0, 0, w, h); if (u) { cx.fillStyle = `rgba(28,20,15,${.5 * e})`; cx.fillRect(0, 0, w, h); } cx.restore();
      }
      if (f.age < SHAKE + .12) { cx.save(); cx.translate(x + jx, y + jy); cx.strokeStyle = '#120c09'; cx.lineJoin = 'round'; for (const q of f.cracks) { const n = Math.ceil(q.length * k); cx.lineWidth = .6 + 1.2 * k; cx.beginPath(); q.slice(0, n).forEach((p, i) => i ? cx.lineTo(...p) : cx.moveTo(...p)); cx.stroke(); } cx.restore(); }
      return live;
    }
    /* Hình viên đạn, đầu hướng về +x. L: nửa chiều dài, w: nửa bề ngang, fl: độ dài lửa đuôi (0 là không có động cơ) */
    const ART = {
      shell: { L: 7, w: 3.3, fl: 0, sp: .72 }, rocket: { L: 11, w: 3.1, fl: 1, sp: 1 }, twin: { L: 13.5, w: 3.6, fl: 1.15, sp: 1 }, cruise: { L: 16, w: 3.8, fl: 1, sp: 1.05 },
      heavy: { L: 21, w: 6, fl: 1.25, sp: 1 }, bomb: { L: 9, w: 4.4, fl: 0, sp: 1 }, nuke: { L: 17, w: 9, fl: .8, sp: 1.15 },
    };
    const steel = (w, a, b, c) => { const g = cx.createLinearGradient(0, -w, 0, w); g.addColorStop(0, a); g.addColorStop(.5, b); g.addColorStop(1, c); return g; };
    const poly = (p, f) => { cx.fillStyle = f; cx.beginPath(); p.forEach((q, i) => i ? cx.lineTo(...q) : cx.moveTo(...q)); cx.closePath(); cx.fill(); cx.stroke(); };
    function sprite(q, x, y, a, z) {
      const A = ART[q.art], { L, w } = A, [hot, dark] = q.c; cx.save(); cx.translate(x, y); cx.rotate(a); cx.scale(z, z); cx.strokeStyle = '#14181f'; cx.lineWidth = .9; cx.lineJoin = 'round';
      const both = f => { f(1); cx.scale(1, -1); f(-1); cx.scale(1, -1); };
      const jet = (X, Y, r, len) => { const g = cx.createLinearGradient(X - len, 0, X, 0); g.addColorStop(0, 'rgba(255,80,0,0)'); g.addColorStop(.45, 'rgba(255,120,20,.9)'); g.addColorStop(.8, '#ffd667'); g.addColorStop(1, '#fffbe6'); cx.fillStyle = g; cx.beginPath(); cx.moveTo(X, Y - r); cx.quadraticCurveTo(X - len * .4, Y - r * 1.15, X - len, Y); cx.quadraticCurveTo(X - len * .4, Y + r * 1.15, X, Y + r); cx.fill(); };
      const tube = (fill, nose, tip) => {   // thân ống, mũi nhọn
        cx.fillStyle = fill; cx.beginPath(); cx.moveTo(-L, -w); cx.lineTo(L * tip, -w); cx.quadraticCurveTo(L * .85, -w * .75, L, 0); cx.quadraticCurveTo(L * .85, w * .75, L * tip, w); cx.lineTo(-L, w); cx.closePath(); cx.fill(); cx.stroke();
        cx.fillStyle = nose; cx.beginPath(); cx.moveTo(L * tip, -w); cx.quadraticCurveTo(L * .85, -w * .75, L, 0); cx.quadraticCurveTo(L * .85, w * .75, L * tip, w); cx.closePath(); cx.fill();
      };
      const band = (X, W2, f) => { cx.fillStyle = f; cx.fillRect(X, -w + .4, W2, w * 2 - .8); }, white = steel(w, '#fff', '#e3e8ef', '#8792a3');
      if (A.fl) jet(-L, 0, w * .75, L * A.fl * rnd(.9, 1.5));
      if (q.art === 'shell') { tube(steel(w, '#c9d1a8', '#7d8a5a', '#3f4a2b'), '#3a4152', .1); band(-L * .75, 2, '#e0a63c'); band(-L * .2, 1.6, hot); }
      else if (q.art === 'rocket') { both(() => poly([[-L * .5, w], [-L - 3, w * 2.5], [-L, w * .6]], dark)); tube(white, hot, .4); band(-L * .5, 2.6, hot); }
      else if (q.art === 'twin') { both(() => { poly([[-L * .5, w], [-L * .85, w * 2.7], [-L - 3, w * 2.7], [-L, w * .6]], dark); poly([[L * .45, w], [L * .2, w * 2], [L * .1, w]], hot); }); tube(steel(w, '#eef1f5', '#aeb8c6', '#5e6a7c'), '#14181f', .5); band(-L * .1, 1.6, '#14181f'); band(-L * .7, 3.4, hot); }
      else if (q.art === 'cruise') { both(() => { poly([[L * .2, w], [-L * .3, w * 4.2], [-L * .5, w * 4.2], [-L * .15, w]], '#aab4c2'); poly([[-L * .7, w], [-L - 2, w * 2.4], [-L - 3, w * .6]], dark); }); tube(steel(w, '#dfe7ef', '#9fb0c2', '#4f6074'), hot, .62); cx.fillStyle = '#2b3442'; cx.beginPath(); cx.ellipse(-L * .55, 0, L * .22, w * .5, 0, 0, 6.3); cx.fill(); band(L * .3, 1.6, hot); }
      else if (q.art === 'heavy') {
        both(() => { poly([[-L * .45, w], [-L - 5, w * 2.4], [-L, w * .6]], dark); cx.fillStyle = steel(w * 1.7, '#cfd6df', '#e8ecf1', '#7f8a9a'); cx.beginPath(); cx.moveTo(-L - 1, w * .8); cx.lineTo(-L * .1, w * .8); cx.quadraticCurveTo(L * .12, w * 1.2, -L * .1, w * 1.55); cx.lineTo(-L - 1, w * 1.55); cx.closePath(); cx.fill(); cx.stroke(); jet(-L - 1, w * 1.17, w * .3, L * rnd(.5, .8)); });
        tube(white, hot, .35); band(-L * .72, 4, hot); band(L * .1, 4, '#ffd21f'); cx.fillStyle = '#14181f'; for (let i = -1; i < 2; i++) cx.fillRect(L * .1, i * 4 - 1, 4, 2);
      }
      else {   // bom: thân tròn, đuôi hộp
        const n = q.art === 'nuke', fat = n ? 1 : .9; both(() => poly([[-L * .45, w * .55], [-L * .95, w * 1.05], [-L * 1.3, w * 1.05], [-L * 1.2, w * .3], [-L * .6, w * .2]], n ? dark : '#39452c'));
        cx.fillStyle = steel(w, n ? '#e6ebf1' : '#8fa06a', n ? '#9aa6b5' : '#58673c', n ? '#454f5e' : '#28311b'); cx.beginPath(); cx.moveTo(-L, -w * .28); cx.bezierCurveTo(-L * .5, -w * 1.25, L * .55 * fat, -w * 1.35, L, 0); cx.bezierCurveTo(L * .55 * fat, w * 1.35, -L * .5, w * 1.25, -L, w * .28); cx.closePath(); cx.fill(); cx.stroke();
        cx.fillStyle = '#14181f'; cx.fillRect(-L * 1.3, -w * .16, L * .5, w * .32);
        if (n) { cx.fillStyle = '#ffd21f'; cx.beginPath(); cx.arc(L * .08, 0, w * .66, 0, 6.3); cx.fill(); cx.stroke(); cx.fillStyle = '#14181f'; for (let i = 0; i < 3; i++) { const t = i * 2.094; cx.beginPath(); cx.moveTo(L * .08, 0); cx.arc(L * .08, 0, w * .54, t - .52, t + .52); cx.fill(); } cx.fillStyle = '#ffd21f'; cx.beginPath(); cx.arc(L * .08, 0, w * .17, 0, 6.3); cx.fill(); cx.fillStyle = hot; cx.beginPath(); cx.arc(L * .86, 0, w * .2, 0, 6.3); cx.fill(); }
        else { cx.strokeStyle = '#ffd21f'; cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(L * .5, -w * .78); cx.quadraticCurveTo(L * .62, 0, L * .5, w * .78); cx.stroke(); cx.fillStyle = hot; cx.beginPath(); cx.arc(L * .9, 0, 1.5, 0, 6.3); cx.fill(); }
      }
      cx.restore();
    }
    function chopper(now) {   // trực thăng nhìn từ trên xuống, bay từ trái sang phải
      const h = heli, t = (now - h.t0) / h.dur; if (t > 1) { heli = null; return; } if (t < 0) return;
      const x = h.x0 + (h.x1 - h.x0) * t, y = h.y + Math.sin(now / 420) * 3; if (now - h.snd > 85) { h.snd = now; sound.chop(); }
      const body = c => { cx.fillStyle = c || h.c[1]; cx.fillRect(-46, -2.4, 34, 4.8); cx.beginPath(); cx.moveTo(-50, -9); cx.lineTo(-42, -9); cx.lineTo(-39, 9); cx.lineTo(-47, 9); cx.fill(); cx.fillStyle = c || '#3a4350'; cx.fillRect(-9, -13, 20, 3); cx.fillRect(-9, 10, 20, 3); cx.fillStyle = c || h.c[0]; cx.beginPath(); cx.ellipse(2, 0, 21, 9.5, 0, 0, 6.3); cx.fill(); };
      cx.save(); cx.translate(x + 12, y + 22); cx.globalAlpha = .28; body('#06101c'); cx.beginPath(); cx.arc(0, 0, 32, 0, 6.3); cx.globalAlpha = .1; cx.fill(); cx.restore();
      cx.save(); cx.translate(x, y); cx.rotate(.05); body(); cx.strokeStyle = '#14181f'; cx.lineWidth = 1.2; cx.beginPath(); cx.ellipse(2, 0, 21, 9.5, 0, 0, 6.3); cx.stroke();
      cx.fillStyle = '#bfeaff'; cx.beginPath(); cx.ellipse(14, 0, 7, 6.2, 0, 0, 6.3); cx.fill(); cx.stroke();
      cx.fillStyle = 'rgba(255,255,255,.2)'; cx.beginPath(); cx.arc(0, 0, 34, 0, 6.3); cx.fill(); cx.rotate(now / 38);
      cx.strokeStyle = '#14181f'; cx.lineWidth = 3; for (let i = 0; i < 4; i++) { cx.rotate(Math.PI / 2); cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(34, 0); cx.stroke(); }
      cx.fillStyle = '#ffd21f'; cx.beginPath(); cx.arc(0, 0, 3.4, 0, 6.3); cx.fill(); cx.restore();
    }
    function frame(now) {
      const act = heli || falls.length || rockets.length || shake > .2; if (!act && now - prev < 30) { raf = requestAnimationFrame(frame); return; }   // chỉ còn đám cháy thì vẽ thưa cho nhẹ máy
      const dt = Math.min(.05, (now - prev) / 1000 || .016); prev = now; const k = size();
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
      shake *= Math.pow(.02, dt); const sx = shake > .2 ? rnd(-shake, shake) : 0, sy = shake > .2 ? rnd(-shake, shake) : 0;
      host.style.transform = shake > .2 ? `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px)` : '';
      cx.setTransform(k, 0, 0, k, PX * k, PY * k);
      for (const q of rockets) {   // tâm ngắm trên ô sắp trúng
        if (q.late && now < q.t0 - 200) continue;
        const p = .5 + .5 * Math.sin(now / 90), r = (q.big ? 26 : 8.5) + p * 2;
        cx.strokeStyle = '#fff'; cx.lineWidth = 3.4; const x = q.e[0], y = q.e[1];
        for (const [c, w] of [['#fff', 3.6], ['#ff2d1f', 1.9]]) { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.arc(x, y, r, 0, 6.3); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { cx.moveTo(x + a * (r - 4), y + b * (r - 4)); cx.lineTo(x + a * (r + 4), y + b * (r + 4)); } cx.stroke(); }
      }
      for (const q of rockets) if (q.pad && now > q.t0 - 350) {   // bệ phóng dã chiến
        const [x, y] = q.s, r = q.big ? 9 : 7; cx.fillStyle = 'rgba(8,16,28,.35)'; cx.beginPath(); cx.arc(x + 1.5, y + 2, r, 0, 6.3); cx.fill();
        cx.fillStyle = '#3a4350'; cx.strokeStyle = '#fff'; cx.lineWidth = 1.2; cx.beginPath(); cx.arc(x, y, r, 0, 6.3); cx.fill(); cx.stroke(); cx.fillStyle = q.c[0]; cx.beginPath(); cx.arc(x, y, r * .45, 0, 6.3); cx.fill();
      }
      cx.lineCap = 'round';
      for (const q of rockets) {
        const t = (now - q.t0) / q.dur; if (t < 0) continue;
        if (!q.fired) { q.fired = true; sound.launch(q.big); if (q.pad) { if (q.art === 'shell') parts.push({ t: 'flash', x: q.s[0], y: q.s[1], r: 24, life: .18, age: 0 }); add(q.big ? 14 : 8, () => blob({ t: 'smoke', x: q.s[0], y: q.s[1], vx: rnd(-30, 30), vy: rnd(-18, 12), r: rnd(4, 8), life: rnd(.7, 1.4), c: '226,222,216', a: .7 })); } }
        if (t >= 1) { q.done = true; land1(q); continue; }
        const e = t * t * (3 - 2 * t) * .45 + t * .55, [x, y] = at(q, e), [x2, y2] = at(q, Math.min(1, e + .01)), up = Math.sin(Math.PI * e), A = ART[q.art], z = q.art === 'bomb' ? 1.7 - e * .8 : 1 + up * .55;
        // đường bay còn lại (đứt) và vệt lửa phía sau
        cx.setLineDash([5, 5]); cx.strokeStyle = 'rgba(255,255,255,.75)'; cx.lineWidth = 1.3; cx.beginPath(); for (let i = 0; i <= 24; i++) { const p = at(q, e + (1 - e) * i / 24); i ? cx.lineTo(...p) : cx.moveTo(...p); } cx.stroke(); cx.setLineDash([]);
        const from = Math.max(0, e - .42), n = 18;
        if (A.fl) for (let i = 0; i < n; i++) { const u = i / n, a = at(q, from + (e - from) * u), b = at(q, from + (e - from) * (i + 1) / n); for (const [w, c] of [[q.big ? 11 : 6.5, `rgba(255,96,16,${u * .55})`], [q.big ? 5 : 2.8, `rgba(255,236,150,${u * .95})`]]) { cx.strokeStyle = c; cx.lineWidth = w * (.3 + u * .7); cx.beginPath(); cx.moveTo(...a); cx.lineTo(...b); cx.stroke(); } }
        const g = [q.s[0] + (q.e[0] - q.s[0]) * e, q.s[1] + (q.e[1] - q.s[1]) * e];
        cx.fillStyle = 'rgba(8,16,28,.34)'; cx.beginPath(); cx.ellipse(g[0], g[1], q.big ? 15 : 8, q.big ? 6 : 3.4, 0, 0, 6.3); cx.fill();
        if (Math.random() < dt * (A.fl ? 55 : q.pad ? 22 : 0)) { const b = at(q, Math.max(0, e - .05)); parts.push(blob({ t: 'smoke', x: b[0], y: b[1], vx: rnd(-4, 4), vy: rnd(-5, 2), wind: 3, r: rnd(2.4, 4) * (q.big ? 1.9 : 1) * (A.fl ? 1 : .6), life: rnd(.7, 1.5), age: 0, c: '232,228,222', a: .6 })); }
        sprite(q, x, y, Math.atan2(y2 - y, x2 - x), z);
      }
      if (heli) chopper(now);
      rockets = rockets.filter(q => !q.done);
      falls = falls.filter(f => crumble(f, dt));
      fires(dt); const top = { flame: 1, spark: 1, flash: 1, white: 2, text: 3 }; parts.sort((a, b) => (top[a.t] || 0) - (top[b.t] || 0));
      for (const p of parts) {
        p.age += dt; const u = p.age / p.life; if (u >= 1 || u < 0) continue;
        p.vy = (p.vy || 0) + (p.g || 0) * dt; p.x += (p.vx || 0) * dt; p.y += p.vy * dt; if (p.t === 'smoke' || p.t === 'hot') { p.vx += (p.wind || 0) * dt; p.vx *= 1 - 1.8 * dt; p.vy *= 1 - 1.4 * dt; p.rot += (p.curl || p.spin) * dt; }
        cx.globalAlpha = 1;
        if (p.t === 'flash') { const g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, `rgba(255,255,240,${1 - u})`); g.addColorStop(1, 'rgba(255,170,40,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3); cx.fill(); }
        else if (p.t === 'ring') { cx.globalAlpha = 1 - u; cx.strokeStyle = p.c; cx.lineWidth = 4 * (1 - u) + .5; cx.beginPath(); cx.arc(p.x, p.y, p.r * Math.sqrt(u), 0, 6.3); cx.stroke(); }
        else if (p.t === 'white') { cx.globalAlpha = .6 * (1 - u) * (1 - u); cx.fillStyle = '#fffdf2'; cx.fillRect(-PX, -PY, W + PX, H + PY); }
        else if (p.t === 'flame') { const s = u * 4, i = Math.floor(s), r = p.r * (1.05 - u * .6), a = Math.min(1, u * 8) * (1 - u * u); const sw = Math.sin(p.rot + p.age * 9) * .3; cloud(HEAT[Math.min(4, i + 1)], p.v, p.x, p.y, r * 1.15, a, sw, 1.6); if (u < .6) cloud(HEAT[0], p.v, p.x, p.y + r * .3, r * .55, a * (1 - u / .6), sw, 1.4); }
        else if (p.t === 'hot') {   // lửa nguội dần thành khói
          const r = p.r * (.55 + .95 * Math.sqrt(u)), h = u / .42, i = Math.min(4, Math.floor(h * 4.2));
          cloud(p.c, p.v, p.x, p.y, r, .72 * Math.min(1, h) * (1 - u), p.rot); if (h < 1) { cloud(HEAT[Math.min(4, i + 1)], p.v, p.x, p.y, r * 1.05, (1 - h * h) * .95, p.rot); if (h < .55) cloud(HEAT[0], p.v, p.x, p.y, r * .6, 1 - h / .55, p.rot); }
        }
        else if (p.t === 'smoke') cloud(p.c, p.v || 0, p.x, p.y, p.r * (.6 + 1.3 * Math.sqrt(u)), (p.a || .55) * Math.min(1, u * 7) * (1 - u), p.rot || 0);
        else if (p.t === 'spark') { cx.globalAlpha = 1 - u * u; cx.strokeStyle = u < .5 ? '#ffe9a0' : '#ff9a3c'; cx.lineWidth = p.r; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * .045, p.y - p.vy * .045); cx.stroke(); }
        else if (p.t === 'bit') { cx.fillStyle = p.c; cx.globalAlpha = 1 - u * u; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot + p.age * 9); cx.fillRect(-p.r, -p.r * .7, p.r * 2, p.r * 1.4); cx.restore(); }
        else { cx.globalAlpha = Math.min(1, 2.4 * (1 - u)); cx.font = `800 ${p.z}px "Saira Condensed","Arial Narrow",sans-serif`; cx.textAlign = 'center'; cx.lineWidth = 4; cx.lineJoin = 'round'; cx.strokeStyle = '#14181f'; cx.strokeText(p.s, p.x, p.y); cx.fillStyle = p.c; cx.fillText(p.s, p.x, p.y); }
      }
      cx.globalAlpha = 1; cx.textAlign = 'center';   // số máu luôn nằm trên lửa và khói
      if (!pend.size) for (const [x, y, t] of tags) { cx.fillStyle = '#14181f'; cx.beginPath(); cx.roundRect(x, y, 24, 11, 3); cx.fill(); cx.font = '700 8px "Be Vietnam Pro",sans-serif'; cx.fillStyle = '#fff'; cx.fillText(t, x + 12, y + 8.5); }
      parts = parts.filter(p => p.age < p.life);
      if (heli || falls.length || rockets.length || parts.length || (burn.length && !calm) || shake > .2) raf = requestAnimationFrame(frame);
      else { raf = 0; host.style.transform = ''; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); }
    }

    this.busy = () => !!busy;
    this.falling = () => falls.length;
    this.stop = () => { if (busy) busy.end(); rockets = []; heli = null; parts = []; burn = []; falls = []; };
    this.update = (s, o) => {
      S = s; opt = o || opt;
      const key = s.seed + '|' + s.cfg.cols + '|' + s.cfg.depth + '|' + s.cfg.randomMap;
      if (key !== land) {
        land = key; W = s.cfg.cols * C; H = M.rows(s.cfg) * C;
        svg.setAttribute('viewBox', `${-PX} ${-PY} ${W + PX} ${H + PY}`); svg.style.aspectRatio = (W + PX) / (H + PY);
        host.parentElement.style.setProperty('--ratio', (W + PX) / (H + PY));
        if (!svg.querySelector('defs')) svg.insertAdjacentHTML('afterbegin', DEFS);
        set('land', ground(s)); if (!calm) s.buildings.forEach(tile);
      }
      paint(); aim(); if (burn.length && !calm && !raf) { prev = performance.now(); raf = requestAnimationFrame(frame); }
    };
    // Phát hoạt cảnh của s.last. Khi mọi viên đã chạm đất thì gọi done().
    this.play = (s, o, done) => {
      if (busy) busy.end();
      const l = s.last, w = CTC.WEAPONS[l.weapon], big = !!w.w, rain = w.type === 'rain', job = busy = {};
      pend = new Map(l.cells.map(c => [M.key(c), l.hits.some(h => M.key(h) === M.key(c)) ? 1 : 0]));
      const col = l.team === 'a' ? ['#1f5fe0', '#123f9e'] : ['#e02f2f', '#941616'], mid = c => [c[0] * C + 10, c[1] * C + 10];
      const groups = l.groups, gap = w.w && w.n ? 1150 : Math.min(320, 3400 / groups.length), t0 = performance.now() + 150; let last = 0;
      rockets = groups.map((g, i) => {
        const a = mid(g[0]), z = mid(g[g.length - 1]), e = [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2], src = mid(l.from[i]);
        const dx = e[0] - src[0], side = dx < 0 ? -1 : 1, bow = Math.abs(dx) < 60 ? 70 * side : 0, dur = ((big ? 2100 : 1500) + Math.hypot(dx, e[1] - src[1]) * 1.3) * ART[w.art].sp;
        last = Math.max(last, i * gap + dur + (big ? g.length * 70 : 0));
        return { pad: !rain, s: src, e, m: [src[0] + dx * .5 + bow, (src[1] + e[1]) / 2 - 62], cells: g, big, art: w.art, c: col, t0: t0 + i * gap, dur, job };
      });
      if (rain) {   // mỗi quả rời trực thăng khi máy bay ngang qua cột mục tiêu
        const d = s.cfg.depth * C, y = l.team === 'a' ? d + C + d * .45 : d * .45, dur = 5600, x0 = -60, x1 = W + 60;
        heli = { t0, dur, x0, x1, y, c: col, snd: 0 }; last = 0;
        rockets.forEach(q => { const x = Math.max(6, q.e[0] - 14), t = (x - x0) / (x1 - x0) * dur; q.t0 = t0 + t; q.dur = 850; q.s = [x, y]; q.m = [q.e[0] + 4, (y + q.e[1]) / 2 - 12]; last = Math.max(last, t + 850); });
        last = Math.max(last, dur - 900);
      }
      if (R.auto(w)) rockets.forEach(q => { q.late = true; });
      let over = false;
      job.end = () => { if (over) return; over = true; busy = null; pend.clear(); rockets = []; paint(); done(); };
      setTimeout(() => job.end(), last + (l.items.length || l.bonus ? 3000 : w.art === 'nuke' ? 2400 : l.razed.length ? 2800 : l.killed.length ? 1700 : 1100));   // vẫn chạy xong nếu cửa sổ đang bị che
      this.update(s, o); prev = performance.now(); if (!raf) raf = requestAnimationFrame(frame);
    };
    this.spot = c => { const r = svg.getBoundingClientRect(), k = r.width / (W + PX); return { x: r.left + (PX + c[0] * C + 10) * k, y: r.top + (PY + c[1] * C + 10) * k }; };
    this.cell = e => { const r = svg.getBoundingClientRect(), k = (W + PX) / r.width, c = [Math.floor(((e.clientX - r.left) * k - PX) / C), Math.floor(((e.clientY - r.top) * k - PY) / C)]; return S && M.teamAt(S.cfg, c) ? c : null; };
  };

  /* ---------- Âm thanh ---------- */
  CTC.Sound = function () {
    let ac = null, out = null; this.on = true;
    const start = () => { if (!ac) { const A = root.AudioContext || root.webkitAudioContext; if (A) { ac = new A(); out = ac.createDynamicsCompressor(); out.connect(ac.destination); } } if (ac && ac.state === 'suspended') ac.resume(); };
    const noise = (dur, f0, f1, vol) => {
      if (!this.on || !ac || ac.state !== 'running') return;
      const n = ac.sampleRate * dur, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = b; f.type = 'lowpass';
      f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      s.connect(f).connect(g).connect(out); s.start();
    };
    const tone = (f, dur, vol, when = 0, type = 'triangle') => {
      if (!this.on || !ac || ac.state !== 'running') return;
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur);
    };
    this.unlock = start; this.launch = big => noise(big ? 1.3 : .7, 700, 3200, big ? .22 : .12); this.boom = big => { noise(big ? 1.5 : .7, big ? 900 : 1500, 60, big ? .7 : .4); tone(big ? 46 : 70, big ? .9 : .4, .5, 0, 'sine'); };
    this.nuke = () => { noise(.25, 6000, 900, .6); noise(3.6, 700, 35, 1); tone(38, 2.6, .7, 0, 'sine'); tone(27, 3.2, .6, .15, 'sine'); };
    // Tiếng kêu: giọng răng cưa đi qua ba dải cộng hưởng của nguyên âm "a", cao vọt lên rồi tụt xuống
    this.scream = (lead, when = 0) => {
      if (!this.on || !ac || ac.state !== 'running') return;
      const t = ac.currentTime + when, d = lead ? 1.35 : .5 + Math.random() * .3, p = lead ? .78 : .9 + Math.random() * .5, g = ac.createGain(), vib = ac.createOscillator(), dep = ac.createGain();
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(lead ? 1 : .8, t + .05); g.gain.setValueAtTime(lead ? 1 : .8, t + d * .5); g.gain.exponentialRampToValueAtTime(.001, t + d); g.connect(out);
      vib.frequency.value = 7.5; dep.gain.value = 13 * p; vib.connect(dep); vib.start(t); vib.stop(t + d);
      const mix = ac.createGain(); mix.gain.value = .55;
      for (const det of [0, 14]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.detune.value = det; o.frequency.setValueAtTime(230 * p, t); o.frequency.exponentialRampToValueAtTime(430 * p, t + .09); o.frequency.setValueAtTime(420 * p, t + d * .35); o.frequency.exponentialRampToValueAtTime(130 * p, t + d); dep.connect(o.frequency); o.connect(mix); o.start(t); o.stop(t + d); }
      for (const [f, q, v] of [[820, 5, 1.6], [1250, 7, 1.1], [2700, 8, .5]]) { const b = ac.createBiquadFilter(), k = ac.createGain(); b.type = 'bandpass'; b.frequency.value = f * (lead ? .92 : 1); b.Q.value = q; k.gain.value = v; mix.connect(b).connect(k).connect(g); }
      tone(75, .22, .5, when + d * .9, 'sine');   // ngã xuống
    };
    this.collapse = z => { noise(1.9, 520, 45, .75); tone(34, 1.5, .5, .4, 'sine'); for (let i = 0; i < 5 + z * 2; i++) setTimeout(() => noise(.12 + Math.random() * .2, 900 + Math.random() * 1800, 120, .28), 350 + Math.random() * 1100); };
    this.chop = () => noise(.07, 420, 120, .16);
    this.good = () => [523, 659, 784].forEach((f, i) => tone(f, .3, .2, i * .1)); this.bad = () => [220, 165].forEach((f, i) => tone(f, .35, .2, i * .16)); this.win = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, .45, .22, i * .15)); this.tick = () => tone(880, .06, .1);
  };
})(window);
