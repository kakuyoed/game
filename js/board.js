/* Vẽ bản đồ bằng SVG, vẽ đạn và vụ nổ bằng Canvas phủ lên trên. Mỗi ô là 20 đơn vị. */
(function (root) {
  const CTC = root.CTC, M = CTC.map, R = CTC.rules, C = 20, PX = 16, PY = 13;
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
  function ruin(b) {
    const r = M.rng(b.x * 97 + b.y * 13 + 5), X = b.x * C, Y = b.y * C;
    let s = rc(X - 1, Y - 1, b.w * C + 2, b.h * C + 2, '#1d1714', 'rx="9" fill-opacity=".35"') + rc(X + 1.5, Y + 1.5, b.w * C - 3, b.h * C - 3, '#2e2622', 'rx="6" fill-opacity=".9"');
    for (const c of M.cells(b)) for (let i = 0; i < 7; i++) {
      const x = c[0] * C + 3 + r() * 11, y = c[1] * C + 3 + r() * 11, z = 2.2 + r() * 2.8;
      s += pa(`M${f1(x)} ${f1(y)}l${f1(z)} ${f1(-z / 3)} ${f1(z / 3)} ${f1(z * .8)} ${f1(-z)} ${f1(z / 4)}z`, ['#a49a88', '#6a5f54', '#c4b9a2', '#5a3d2c', '#3f342d'][Math.floor(r() * 5)]);
    }
    return s + '<g class="smoke">' + [[8, 7, 5, .5], [13, 0, 6.5, .38], [19, -7, 8, .24]].map(q => ci(X + q[0], Y + q[1], q[2], '#f2ece4', `fill-opacity="${q[3]}"`)).join('') + '</g>';
  }
  function hurt(c) {
    const X = c[0] * C + 10, Y = c[1] * C + 10;
    return ci(X, Y, 13, 'url(#glow)') + ci(X, Y + 1, 7.5, '#241c18', 'fill-opacity=".85"')
      + pa(`M${X} ${Y + 6}c-6-1-5-6-2-8 0 2 1 2 1 2 0-3 1-5 3-7 0 3 4 5 4 9 0 3-3 4-6 4z`, '#ff6a13') + pa(`M${X} ${Y + 6}c-3-1-2-4 0-6 1 2 3 2 3 4s-1 2-3 2z`, '#ffe15a');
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
      const gone = new Set();
      for (const raw of S.buildings) {
        const b = shown(raw), max = R.maxHp(S, b), hp = R.hp(S, b);
        if (hp <= 0) {
          gone.add(b.id); h += ruin(b);
          continue;
        }
        h += house(b);
        if (raw.skill && opt.skills && opt.skills()) h += crate(raw.skill, R.skillCell(raw)[0] * C + 3, R.skillCell(raw)[1] * C + 3, 14);
        for (const k in b.hit) h += hurt(k.split(',').map(Number));
        if (hp < max) { const x = b.x * C - 1, y = Math.max(-1, b.y * C - 6); h += rc(x, y, 24, 11, '#14181f', 'rx="3"') + `<text x="${x + 12}" y="${y + 8.5}" class="hp">${hp}/${max}</text>`; }
      }
      for (const d of S.drops) { const b = S.buildings.find(x => x.id === d.bid), c = d.cell || R.skillCell(b); if (!pend.has(M.key(c))) h += crate(d.item, c[0] * C + 2, c[1] * C + 2, 16); }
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
        if (opt.hover && M.teamAt(S.cfg, opt.hover) === R.other(S.attack.team)) for (const c of w.w ? R.area(S, w, opt.hover) : w.type !== 'target' ? [] : R.targetable(S, opt.hover) ? [opt.hover] : []) if (!pick.has(M.key(c))) h += box(c, 0, .18);
        if (w.type === 'multi') { [...new Map(S.attack.cells.map(c => [M.key(c), c])).values()].forEach(c => { h += box(c, 0, .4); }); S.attack.spots.forEach((z, i) => { const c = z[z.length >> 1]; h += ci(c[0] * C + 10, c[1] * C + 10, 9, '#14181f', 'stroke="#ffe11f" stroke-width="1.5"') + `<text x="${c[0] * C + 10}" y="${c[1] * C + 14}" class="hp" style="fill:#ffe11f;font-size:12px">${i + 1}</text>`; }); }
        else S.attack.cells.forEach((c, i) => { h += box(c, w.type === 'area' ? 0 : i + 1, .45); });
      }
      set('aim', h);
    }

    /* ---------- Đạn, tên lửa, nổ ---------- */
    let rockets = [], parts = [], heli = null, raf = 0, prev = 0, shake = 0;
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const add = (n, f) => { for (let i = 0; i < (calm ? n / 3 : n); i++) parts.push({ age: 0, ...f(i) }); };
    const rnd = (a, b) => a + Math.random() * (b - a);
    function size() {
      const w = host.clientWidth, h = host.clientHeight, k = Math.min(devicePixelRatio || 1, 3200 / Math.max(1, w));
      if (cv.width !== Math.round(w * k) || cv.height !== Math.round(h * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
      return cv.width / (W + PX);
    }
    const at = (q, t) => { const u = 1 - t; return [u * u * q.s[0] + 2 * u * t * q.m[0] + t * t * q.e[0], u * u * q.s[1] + 2 * u * t * q.m[1] + t * t * q.e[1]]; };
    function boom(x, y, big, hit) {
      const k = big ? 1.5 : 1; shake = Math.max(shake, calm ? 0 : big ? 5 : hit ? 2.2 : 1);
      parts.push({ t: 'flash', x, y, r: 26 * k, life: .22, age: 0 }, { t: 'ring', x, y, r: 34 * k, life: .55, age: 0, c: hit ? '#fff2b8' : '#e9d9b8' });
      if (hit) add(16 * k, () => { const a = rnd(0, 6.3), v = rnd(8, 46) * k; return { t: 'fire', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 10, r: rnd(4, 9) * k, life: rnd(.4, .85) }; });
      add(hit ? 12 : 9, () => { const a = rnd(0, 6.3), v = rnd(4, 24) * k; return { t: 'smoke', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 14, r: rnd(5, 10) * k, life: rnd(.9, 1.7), c: hit ? '60,52,48' : '206,184,146' }; });
      add(hit ? 12 : 6, () => { const a = rnd(0, 6.3), v = rnd(30, 90); return { t: 'bit', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, g: 160, r: rnd(1.2, 3), life: rnd(.5, .9), c: hit ? ['#ffd98a', '#8b6f55', '#e8ddc8', '#ff8b3d'][Math.floor(rnd(0, 4))] : '#a98d63' }; });
      parts.push({ t: 'text', x, y: y - 8, vy: -16, life: 1.15, age: 0, s: hit ? '−1' : 'Trượt', c: hit ? '#ffe11f' : '#fff', z: hit ? 15 : 10 });
    }
    function land1(q) {
      sound.boom(q.big);
      if (q.big) { parts.push({ t: 'flash', x: q.e[0], y: q.e[1], r: 70, life: .35, age: 0 }, { t: 'ring', x: q.e[0], y: q.e[1], r: 90, life: .8, age: 0, c: '#fff2b8' }); shake = calm ? 0 : 8; }
      q.cells.forEach((c, i) => setTimeout(() => { if (busy === q.job) strike(c, q.big); }, q.big ? 70 * i : 0));
    }
    function strike(c, big) {
      const k = M.key(c); if (!pend.has(k)) return; const hit = S.last && S.last.hits.some(x => M.key(x) === k), b = hit && M.at(S, c), was = b && R.hp(S, shown(b)) > 0;
      pend.delete(k); boom(c[0] * C + 10, c[1] * C + 10, big, hit);
      const g = S.last && (S.last.got || []).find(x => M.key(x.cell) === k);
      if (g) { const x = c[0] * C + 10, y = c[1] * C + 10; sound.good(); parts.push({ t: 'ring', x, y, r: 60, life: .9, age: 0, c: '#ffd21f' }, { t: 'text', x: Math.max(60, Math.min(W - 60, x)), y: y + 26, vy: -7, life: 2.2, age: 0, s: 'Nhặt ' + CTC.WEAPONS[g.item].name + '!', c: '#ffe11f', z: 19 }); }
      if (was && R.hp(S, shown(b)) <= 0) {
        sound.boom(true); shake = calm ? 0 : 7;
        const X = (b.x + b.w / 2) * C, Y = (b.y + b.h / 2) * C;
        add(26, () => ({ t: 'smoke', x: X + rnd(-b.w, b.w) * 9, y: Y + rnd(-b.h, b.h) * 9, vx: rnd(-26, 26), vy: rnd(-34, 4), r: rnd(8, 17), life: rnd(1.2, 2.3), c: '188,170,146' }));
        parts.push({ t: 'text', x: X, y: Y - 4, vy: -11, life: 1.9, age: 0, s: 'Sập!', c: '#fff', z: 22 });
      }
      paint();
    }
    function sprite(q, x, y, a, z) {   // thân tên lửa, đầu hướng về +x
      const L = q.big ? 19 : 12, w = q.big ? 6 : 3.7, fl = L * rnd(.9, 1.5);
      cx.save(); cx.translate(x, y); cx.rotate(a); cx.scale(z, z);
      let g = cx.createLinearGradient(-L - fl, 0, -L, 0); g.addColorStop(0, 'rgba(255,90,0,0)'); g.addColorStop(.5, '#ff7a1a'); g.addColorStop(1, '#fff6c9');
      cx.fillStyle = g; cx.beginPath(); cx.moveTo(-L, -w * .8); cx.quadraticCurveTo(-L - fl * .5, -w * .7, -L - fl, 0); cx.quadraticCurveTo(-L - fl * .5, w * .7, -L, w * .8); cx.fill();
      cx.fillStyle = q.c[1]; for (const k of [-1, 1]) { cx.beginPath(); cx.moveTo(-L, k * w * .6); cx.lineTo(-L - 3, k * w * 2.1); cx.lineTo(-L * .35, k * w * .9); cx.fill(); }
      g = cx.createLinearGradient(0, -w, 0, w); g.addColorStop(0, '#fff'); g.addColorStop(.55, '#dfe5ee'); g.addColorStop(1, '#8a94a4');
      cx.fillStyle = g; cx.strokeStyle = '#14181f'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(-L, -w); cx.lineTo(L * .35, -w); cx.quadraticCurveTo(L * .9, -w * .8, L, 0); cx.quadraticCurveTo(L * .9, w * .8, L * .35, w); cx.lineTo(-L, w); cx.closePath(); cx.fill(); cx.stroke();
      cx.fillStyle = q.c[0]; cx.beginPath(); cx.moveTo(L * .35, -w); cx.quadraticCurveTo(L * .9, -w * .8, L, 0); cx.quadraticCurveTo(L * .9, w * .8, L * .35, w); cx.closePath(); cx.fill(); cx.fillRect(-L * .55, -w, L * .28, w * 2);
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
        if (!q.fired) { q.fired = true; sound.launch(q.big); add(8, () => ({ t: 'smoke', x: q.s[0], y: q.s[1], vx: rnd(-24, 24), vy: rnd(-16, 16), r: rnd(4, 8), life: rnd(.5, 1), c: '240,236,228' })); }
        if (t >= 1) { q.done = true; land1(q); continue; }
        const e = t * t * (3 - 2 * t) * .45 + t * .55, [x, y] = at(q, e), [x2, y2] = at(q, Math.min(1, e + .01)), up = Math.sin(Math.PI * e), z = 1 + up * .55;
        // đường bay còn lại (đứt) và vệt lửa phía sau
        cx.setLineDash([5, 5]); cx.strokeStyle = 'rgba(255,255,255,.75)'; cx.lineWidth = 1.3; cx.beginPath(); for (let i = 0; i <= 24; i++) { const p = at(q, e + (1 - e) * i / 24); i ? cx.lineTo(...p) : cx.moveTo(...p); } cx.stroke(); cx.setLineDash([]);
        const from = Math.max(0, e - .42), n = 18;
        for (let i = 0; i < n; i++) { const u = i / n, a = at(q, from + (e - from) * u), b = at(q, from + (e - from) * (i + 1) / n); for (const [w, c] of [[q.big ? 11 : 6.5, `rgba(255,96,16,${u * .55})`], [q.big ? 5 : 2.8, `rgba(255,236,150,${u * .95})`]]) { cx.strokeStyle = c; cx.lineWidth = w * (.3 + u * .7); cx.beginPath(); cx.moveTo(...a); cx.lineTo(...b); cx.stroke(); } }
        const g = [q.s[0] + (q.e[0] - q.s[0]) * e, q.s[1] + (q.e[1] - q.s[1]) * e];
        cx.fillStyle = 'rgba(8,16,28,.34)'; cx.beginPath(); cx.ellipse(g[0], g[1], q.big ? 15 : 8, q.big ? 6 : 3.4, 0, 0, 6.3); cx.fill();
        if (Math.random() < dt * 45) parts.push({ t: 'smoke', x, y, vx: rnd(-4, 4), vy: rnd(-4, 4), r: rnd(2.5, 4.5) * (q.big ? 1.8 : 1), life: rnd(.6, 1.1), age: 0, c: '245,240,232' });
        sprite(q, x, y, Math.atan2(y2 - y, x2 - x), z);
      }
      if (heli) chopper(now);
      rockets = rockets.filter(q => !q.done);
      for (const p of parts) {
        p.age += dt; const u = p.age / p.life; if (u >= 1) continue;
        p.vy = (p.vy || 0) + (p.g || 0) * dt; p.x += (p.vx || 0) * dt; p.y += p.vy * dt; if (p.t === 'smoke' || p.t === 'fire') { p.vx *= 1 - 1.8 * dt; p.vy *= 1 - 1.4 * dt; }
        cx.globalAlpha = 1;
        if (p.t === 'flash') { const g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, `rgba(255,255,240,${1 - u})`); g.addColorStop(1, 'rgba(255,170,40,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3); cx.fill(); }
        else if (p.t === 'ring') { cx.globalAlpha = 1 - u; cx.strokeStyle = p.c; cx.lineWidth = 4 * (1 - u) + .5; cx.beginPath(); cx.arc(p.x, p.y, p.r * Math.sqrt(u), 0, 6.3); cx.stroke(); }
        else if (p.t === 'fire') { cx.fillStyle = `rgba(255,${Math.round(225 - u * 165)},${Math.round(110 - u * 100)},${1 - u})`; cx.beginPath(); cx.arc(p.x, p.y, p.r * (1 - u * .4), 0, 6.3); cx.fill(); }
        else if (p.t === 'smoke') { cx.fillStyle = `rgba(${p.c},${.55 * (1 - u)})`; cx.beginPath(); cx.arc(p.x, p.y, p.r * (.7 + u), 0, 6.3); cx.fill(); }
        else if (p.t === 'bit') { cx.fillStyle = p.c; cx.globalAlpha = 1 - u * u; cx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
        else { cx.globalAlpha = Math.min(1, 2.4 * (1 - u)); cx.font = `800 ${p.z}px "Saira Condensed","Arial Narrow",sans-serif`; cx.textAlign = 'center'; cx.lineWidth = 4; cx.lineJoin = 'round'; cx.strokeStyle = '#14181f'; cx.strokeText(p.s, p.x, p.y); cx.fillStyle = p.c; cx.fillText(p.s, p.x, p.y); }
      }
      cx.globalAlpha = 1; parts = parts.filter(p => p.age < p.life);
      if (heli || rockets.length || parts.length || shake > .2) raf = requestAnimationFrame(frame);
      else { raf = 0; host.style.transform = ''; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); }
    }

    this.busy = () => !!busy;
    this.stop = () => { if (busy) busy.end(); rockets = []; heli = null; parts = []; };
    this.update = (s, o) => {
      S = s; opt = o || opt;
      const key = s.seed + '|' + s.cfg.cols + '|' + s.cfg.depth + '|' + s.cfg.randomMap;
      if (key !== land) {
        land = key; W = s.cfg.cols * C; H = M.rows(s.cfg) * C;
        svg.setAttribute('viewBox', `${-PX} ${-PY} ${W + PX} ${H + PY}`); svg.style.aspectRatio = (W + PX) / (H + PY);
        host.parentElement.style.setProperty('--ratio', (W + PX) / (H + PY));
        if (!svg.querySelector('defs')) svg.insertAdjacentHTML('afterbegin', DEFS);
        set('land', ground(s));
      }
      paint(); aim();
    };
    // Phát hoạt cảnh của s.last. Khi mọi viên đã chạm đất thì gọi done().
    this.play = (s, o, done) => {
      if (busy) busy.end();
      const l = s.last, w = CTC.WEAPONS[l.weapon], big = !!w.w, rain = w.type === 'rain', job = busy = {};
      pend = new Map(l.cells.map(c => [M.key(c), l.hits.some(h => M.key(h) === M.key(c)) ? 1 : 0]));
      const col = l.team === 'a' ? ['#1f5fe0', '#123f9e'] : ['#e02f2f', '#941616'], mid = c => [c[0] * C + 10, c[1] * C + 10];
      const groups = l.groups, gap = w.type === 'multi' ? 750 : Math.min(320, 3400 / groups.length), t0 = performance.now() + 150; let last = 0;
      rockets = groups.map((g, i) => {
        const a = mid(g[0]), z = mid(g[g.length - 1]), e = [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2], src = mid(l.from[i]);
        const dx = e[0] - src[0], side = dx < 0 ? -1 : 1, bow = Math.abs(dx) < 60 ? 70 * side : 0, dur = (big ? 2100 : 1500) + Math.hypot(dx, e[1] - src[1]) * 1.3;
        last = Math.max(last, i * gap + dur + (big ? g.length * 70 : 0));
        return { pad: !rain, s: src, e, m: [src[0] + dx * .5 + bow, (src[1] + e[1]) / 2 - 62], cells: g, big, c: col, t0: t0 + i * gap, dur, job };
      });
      if (rain) {   // mỗi quả rời trực thăng khi máy bay ngang qua cột mục tiêu
        const d = s.cfg.depth * C, y = l.team === 'a' ? d + C + d * .45 : d * .45, dur = 5600, x0 = -60, x1 = W + 60;
        heli = { t0, dur, x0, x1, y, c: col, snd: 0 }; last = 0;
        rockets.forEach(q => { const x = Math.max(6, q.e[0] - 14), t = (x - x0) / (x1 - x0) * dur; q.t0 = t0 + t; q.dur = 850; q.s = [x, y]; q.m = [q.e[0] + 4, (y + q.e[1]) / 2 - 12]; last = Math.max(last, t + 850); });
        last = Math.max(last, dur - 900);
      }
      if (rain || w.type === 'random') rockets.forEach(q => { q.late = true; });
      let over = false;
      job.end = () => { if (over) return; over = true; busy = null; pend.clear(); rockets = []; paint(); done(); };
      setTimeout(() => job.end(), last + 1100);   // vẫn chạy xong nếu cửa sổ đang bị che
      this.update(s, o); prev = performance.now(); if (!raf) raf = requestAnimationFrame(frame);
    };
    this.cell = e => { const r = svg.getBoundingClientRect(), k = (W + PX) / r.width, c = [Math.floor(((e.clientX - r.left) * k - PX) / C), Math.floor(((e.clientY - r.top) * k - PY) / C)]; return S && M.teamAt(S.cfg, c) ? c : null; };
  };

  /* ---------- Âm thanh ---------- */
  CTC.Sound = function () {
    let ac = null; this.on = true;
    const start = () => { if (!ac) { const A = root.AudioContext || root.webkitAudioContext; if (A) ac = new A(); } if (ac && ac.state === 'suspended') ac.resume(); };
    const noise = (dur, f0, f1, vol) => {
      if (!this.on || !ac || ac.state !== 'running') return;
      const n = ac.sampleRate * dur, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = b; f.type = 'lowpass';
      f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      s.connect(f).connect(g).connect(ac.destination); s.start();
    };
    const tone = (f, dur, vol, when = 0, type = 'triangle') => {
      if (!this.on || !ac || ac.state !== 'running') return;
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur);
    };
    this.unlock = start; this.launch = big => noise(big ? 1.3 : .7, 700, 3200, big ? .22 : .12); this.boom = big => { noise(big ? 1.5 : .7, big ? 900 : 1500, 60, big ? .7 : .4); tone(big ? 46 : 70, big ? .9 : .4, .5, 0, 'sine'); };
    this.chop = () => noise(.07, 420, 120, .16);
    this.good = () => [523, 659, 784].forEach((f, i) => tone(f, .3, .2, i * .1)); this.bad = () => [220, 165].forEach((f, i) => tone(f, .35, .2, i * .16)); this.win = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, .45, .22, i * .15)); this.tick = () => tone(880, .06, .1);
  };
})(window);
