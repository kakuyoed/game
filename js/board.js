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
    if (w.type === 'random' && w.art === 'bomb') return [[5, 6.5], [12, 11], [19, 6]].map(([x, y]) => pa(`M${x - 2.6} ${y - 5}h5.2l-1.2 2.6h-2.8z`, 'currentColor') + `<ellipse cx="${x}" cy="${y + 1.4}" rx="2.7" ry="4.2" fill="currentColor"/>`).join('') + pa('M2 21.5h20M6 21l-1.500-4M18 21l1.500-4M12 21v-2', 'none', st);
    if (w.type === 'random') return rc(1.8, 4, 20.4, 16, 'none', 'rx="4" ' + st) + dots(w.n, w.n > 6 ? 1.6 : 1.9);
    if (w.type === 'target') return pa('M2 7V3h4M18 3h4v4M22 17v4h-4M6 21H2v-4', 'none', st) + dots(w.n, w.n > 6 ? 1.7 : 2.1);
    if (w.art === 'meteor') return ci(8.5, 15.5, 5.6, 'currentColor') + pa('M12 9L19 2M15.5 12L22 5.5M8 8L12.5 3.5', 'none', st) + ci(7, 14.5, 1.4, '#fff') + ci(10.3, 17.2, 1, '#fff');
    if (w.type === 'scatter') return rc(1.6, 1.6, 20.8, 20.8, 'none', 'rx="4" ' + st) + [[4.6, 5], [13, 4.2], [5.4, 13.4], [13.6, 12.8]].map(([x, y]) => [0, 1, 2, 3].map(i => rc(x + (i % 2) * 3.2, y + (i >> 1) * 3.2, 2.7, 2.7, 'currentColor')).join('')).join('');
    if (w.type === 'rain') return pa('M3 4h18M12 4v3', 'none', st) + pa('M6 10a5 3.4 0 0 1 5-3.2h3a4.5 4.5 0 0 1 4.4 5H9L6 10zM6 11L1.5 8.5v4z', 'currentColor') + pa('M8 16v5M13 15v5M18 16v5', 'none', st);
    if (w.type === 'multi') return pa('M3 13L17 3l4 5.4L8.5 18z', 'currentColor') + ci(8, 17, 4.8, 'currentColor', 'stroke="#fff" stroke-width="1.2"');
    const n = w.w, z = 20.7 / n; let q = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) q += rc(1.8 + i * z, 1.8 + j * z, z * .84, z * .84, 'currentColor'); return q;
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
  // Tháp tròn, khẩu pháo, lều: dùng chung cho các công trình
  const turret = (x, y, r, t) => ci(x + 1.6, y + 1.8, r, SH, 'fill-opacity=".38"') + ci(x, y, r, '#746c5a') + ci(x - .3, y - .3, r * .9, '#e6ddc8') + ci(x - .3, y - .3, r * .72, 'none', 'stroke="#8b8371" stroke-width="1.3" stroke-dasharray="1.6 1.3"') + pa(`M${f1(x)} ${f1(y - r * .85)}L${f1(x + r * .62)} ${f1(y + r * .4)}L${f1(x)} ${f1(y + r * .62)}z`, `var(--${t}d)`) + pa(`M${f1(x)} ${f1(y - r * .85)}L${f1(x - r * .62)} ${f1(y + r * .4)}L${f1(x)} ${f1(y + r * .62)}z`, `var(--${t})`);
  const gun = (x, y, t, z = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${z} ${t === 'a' ? z : -z})">` + rc(-2.6, -2.4, 7, 9, SH, 'rx="2" fill-opacity=".35"') + rc(-3.6, -3.4, 2, 5.4, '#3a2a1c', 'rx=".8"') + rc(1.6, -3.4, 2, 5.4, '#3a2a1c', 'rx=".8"') + rc(-2, -4, 4, 6, '#a9773f', 'rx=".8"') + rc(-1.6, -3.4, 3.2, 10.6, '#2d333d', 'rx="1.4"') + rc(-.9, -3, .9, 9.6, '#7d8796', 'rx=".4"') + rc(-2.1, 5.6, 4.2, 2.1, '#14181f', 'rx=".8"') + '</g>';
  const tent = (x, y, w, h, t) => rc(x + 2, y + 2, w, h, SH, 'fill-opacity=".34"') + pa(`M${x} ${y}h${w}l${-w / 2} ${h / 2}z`, '#f3ead2') + pa(`M${x} ${y + h}h${w}l${-w / 2} ${-h / 2}z`, '#c9b98f') + pa(`M${x} ${y}v${h}l${w / 2} ${-h / 2}z`, `var(--${t})`) + pa(`M${x + w} ${y}v${h}l${-w / 2} ${-h / 2}z`, `var(--${t}d)`) + pa(`M${x} ${y}l${w} ${h}M${x + w} ${y}l${-w} ${h}`, 'none', 'stroke="#fff8e4" stroke-width=".9"') + ci(x + w / 2, y + h / 2, 1.5, '#ffd21f');
  const bags = (x, y, w, h) => rc(x + 1.5, y + 1.8, w, h, SH, 'rx="3" fill-opacity=".34"') + rc(x, y, w, h, '#a58a56', 'rx="3"') + rc(x + 1.5, y + 1.5, w - 3, h - 3, '#8f7a50', 'rx="2" stroke="#e4d09c" stroke-width="2.6" stroke-dasharray="3.4 .8"') + rc(x + 3.4, y + 3.4, w - 6.8, h - 6.8, '#b99a68', 'rx="1.5"');
  const crates = (x, y) => [[0, 0], [5.2, .8], [2.4, 4.6]].map(([a, b]) => rc(x + a + .9, y + b + 1, 4.4, 4.2, SH, 'fill-opacity=".35"') + rc(x + a, y + b, 4.4, 4.2, '#b98246') + pa(`M${f1(x + a)} ${f1(y + b)}l4.4 4.2M${f1(x + a + 4.4)} ${f1(y + b)}l-4.4 4.2`, 'none', 'stroke="#7a5128" stroke-width=".6"')).join('');
  const pole = (x, y, t) => pa(`M${f1(x)} ${f1(y)}v-11`, 'none', 'stroke="#2b2420" stroke-width="1.1" stroke-linecap="round"') + `<g class="flag">` + pa(`M${f1(x + .4)} ${f1(y - 11)}q3-1.6 5.5 0t5.5 0v5.2q-3 1.6-5.5 0t-5.5 0z`, `var(--${t})`, 'stroke="#fff" stroke-width=".7"') + '</g>';
  function house(b) {
    const t = b.team, X = b.x * C + 2.5, Y = b.y * C + 2.5, W = b.w * C - 5, H = b.h * C - 5, n = +String(b.id).slice(1) || 0, foe = t === 'a' ? 1 : -1;   // n chọn kiểu vẽ, số ô vẫn như nhau
    if (b.kind === 'small') {
      const k = n % 5, x = X + W / 2, y = Y + H / 2;
      if (k === 1) return turret(x, y, 8.4, t) + ci(x, y + .5, 1.3, '#ffd21f');
      if (k === 2) return tent(X, Y + .5, W, H - 1, t);
      if (k === 3) return ci(x + 2, y + 2.2, 7.2, SH, 'fill-opacity=".36"') + ci(x, y, 7.2, '#8b7a62') + ci(x, y, 6.2, '#efe6d2') + ci(x, y, 4.6, `var(--${t})`) + ci(x - 1, y - 1, 2.6, `var(--${t}l)`) + `<g class="mill">` + [0, 90, 180, 270].map(a => `<g transform="rotate(${a + 20} ${x} ${y})">${rc(x - .6, y - 9.2, 1.2, 9.2, '#5b4230')}${rc(x + .5, y - 9, 3.1, 6.6, '#fffaf0', 'stroke="#8d7447" stroke-width=".6"')}</g>`).join('') + '</g>' + ci(x, y, 1.5, '#3a2a1c');
      if (k === 4) { let q = ''; for (let i = 0; i < 12; i++) { const a = i * .5236; q += `M${f1(x)} ${f1(y)}L${f1(x + Math.cos(a) * 7.6)} ${f1(y + Math.sin(a) * 7.6)}`; } return ci(x + 2.2, y + 2.4, 8, SH, 'fill-opacity=".36"') + ci(x, y, 8, '#a87b35') + ci(x - .5, y - .5, 7.3, '#dcb565') + ci(x - 1.4, y - 1.6, 4.6, '#efd08a') + pa(q, 'none', 'stroke="#8d6428" stroke-width=".6"') + ci(x, y, 2.1, `var(--${t})`, 'stroke="#fff" stroke-width=".7"'); }
      return roof(X, Y, W, H, t) + chim(X + W - 6, Y + 2);
    }
    if (b.kind === 'tower') {   // chòi canh gỗ bốn chân
      const x = X + W / 2, y = Y + H / 2; return ci(x + 2.5, y + 3, 8, SH, 'fill-opacity=".36"') + pa(`M${x - 7.5} ${y - 7.5}L${x + 7.5} ${y + 7.5}M${x + 7.5} ${y - 7.5}L${x - 7.5} ${y + 7.5}`, 'none', 'stroke="#5b4230" stroke-width="2.2" stroke-linecap="round"') + rc(x - 6.2, y - 6.2, 12.4, 12.4, '#a8763f', 'rx="1" stroke="#4a3322" stroke-width="1.1"') + pa(`M${x - 6} ${y - 2}h12M${x - 6} ${y + 2}h12`, 'none', 'stroke="#7a5430" stroke-width=".8"') + roof(x - 4.4, y - 4.4, 8.8, 8.8, t, 4) + pole(x, y, t);
    }
    if (b.kind === 'forge') {   // lò rèn: mái đá, lò lửa, đe
      const x = X + W - 8, y = Y + H / 2; return rc(X + 2, Y + 3, W, H - 2, SH, 'rx="2" fill-opacity=".36"') + rc(X, Y + 1, W, H - 2, '#6f675c', 'rx="2" stroke="#3b352e" stroke-width="1"') + roof(X + 1, Y + 1.8, 18, H - 3.6, t) + chim(X + 4, Y + 3.5) + ci(x, y, 7.6, 'url(#glow)') + ci(x, y, 5.4, '#38302a') + ci(x, y, 3.9, '#ff7a1a') + ci(x - .4, y - .4, 2.1, '#ffe08a') + pa(`M${X + 20.5} ${y - 3.4}h4.6v2h-1.300v2.6h1.300v2h-4.600v-2h1.300v-2.600h-1.300z`, '#20252c', 'stroke="#b9c0c8" stroke-width=".5"');
    }
    if (b.kind === 'barn') {   // kho thóc: mái rơm lớn và hai đụn lúa
      let q = ''; for (let i = 1; i < 9; i++) q += `M${f1(X + i * 2.7)} ${Y + 1.6}v${H - 3.2}`; return rc(X + 2, Y + 2.6, W - 9, H - 2, SH, 'rx="2" fill-opacity=".36"') + rc(X, Y + 1, W - 10.5, H - 2, '#d9a93f', 'rx="2" stroke="#7a5a1c" stroke-width="1"') + rc(X + .8, Y + H / 2, W - 12, H / 2 - 1.8, '#a87820', 'fill-opacity=".55"') + pa(q, 'none', 'stroke="#8d6428" stroke-width=".6"') + rc(X, Y + H / 2 - 1.2, W - 10.500, 2.4, `var(--${t})`, 'stroke="#fff" stroke-width=".5"') + [[W - 4.8, 4.4], [W - 4.8, H - 4.2]].map(([a, c]) => ci(X + a + 1, Y + c + 1.3, 4.3, SH, 'fill-opacity=".35"') + ci(X + a, Y + c, 4.2, '#c9962f') + ci(X + a - .6, Y + c - .7, 2.7, '#f0cf6a') + ci(X + a - .6, Y + c - .7, .9, '#8d6428')).join('');
    }
    if (b.kind === 'market') {   // chợ: ba sạp mái vải sọc, thúng hàng
      return rc(X + 2, Y + 3, W, H - 3, SH, 'rx="2" fill-opacity=".3"') + rc(X, Y + 1, W, H - 2, '#c9a877', 'rx="2" stroke="#8d6b40" stroke-width=".8"') + [`var(--${t})`, '#e8a21c', `var(--${t})`].map((c, i) => { const x = X + 1.6 + i * 18.2; let q = rc(x + .8, Y + 1.8, 15.500, 9, '#14181f', 'fill-opacity=".35"'); for (let k = 0; k < 5; k++) q += rc(x + k * 3.1, Y + .8, 3.1, 8.8, k % 2 ? '#fff6e4' : c); q += rc(x, Y + .8, 15.500, 8.8, 'none', 'stroke="#3a2a1c" stroke-width=".7"'); for (let k = 0; k < 3; k++) q += ci(x + 3 + k * 4.8, Y + 12.4, 1.9, ['#e0503c', '#5aa845', '#f0b429'][(k + i) % 3], 'stroke="#6b4a2c" stroke-width=".8"'); return q; }).join('');
    }
    if (b.kind === 'temple') {   // đền thờ: thềm đá, hai tầng mái, bốn đèn lồng, bậc thềm quay về phía sông
      const x = X + W / 2, y = Y + H / 2, gy = foe > 0 ? Y + H - 4 : Y - 1; return rc(X + 3, Y + 3.5, W, H, SH, 'rx="3" fill-opacity=".38"') + rc(X, Y, W, H, '#8b8371', 'rx="3"') + rc(X + 1, Y + 1, W - 2, H - 2, '#e2dac6', 'rx="2.500"') + rc(x - 5, gy, 10, 5, '#b9b09a', 'stroke="#77705f" stroke-width=".6"') + pa(`M${x - 5} ${gy + 1.7}h10M${x - 5} ${gy + 3.4}h10`, 'none', 'stroke="#77705f" stroke-width=".6"')
        + roof(X + 4.5, Y + 4.500, W - 9, H - 9, t, 5) + [[4.5, 4.5, -1, -1], [W - 4.5, 4.5, 1, -1], [4.5, H - 4.5, -1, 1], [W - 4.5, H - 4.5, 1, 1]].map(([a, c, i, j]) => pa(`M${f1(X + a - i * 3)} ${f1(Y + c - j * 3)}L${f1(X + a + i * 2.6)} ${f1(Y + c + j * 2.6)}`, 'none', 'stroke="#ffd21f" stroke-width="1.6" stroke-linecap="round"') + ci(X + a + i * 2.6, Y + c + j * 2.6, 1.5, '#ff5a2e', 'stroke="#fff0a0" stroke-width=".5"')).join('') + roof(x - 7.5, y - 7.5, 15, 15, t, 4, '#ffe08a') + ci(x, y, 2.3, '#ffd21f', 'stroke="#8d6428" stroke-width=".7"');
    }
    if (b.kind === 'long') {
      if (n % 3 === 1) return bags(X, Y, W, H) + rc(X + W / 2 - 5, Y + 3.6, 10, H - 7.2, '#6b5a40', 'rx="1"') + pa(`M${X + W / 2 - 4} ${Y + 5}h8M${X + W / 2 - 4} ${Y + 7.5}h8M${X + W / 2 - 4} ${Y + 10}h8`, 'none', 'stroke="#c9a86a" stroke-width="1.2"') + gun(X + 8, Y + H / 2 - foe * 1.5, t) + gun(X + W - 8, Y + H / 2 - foe * 1.5, t);
      if (n % 3 === 2) return roof(X, Y + 1, W - 12, H - 2, t) + ci(X + W - 4.5, Y + 9, 6, SH, 'fill-opacity=".35"') + ci(X + W - 6, Y + 7.5, 6, '#8d7447') + ci(X + W - 6, Y + 7.5, 5.2, '#e2cf9f') + pa(`M${X + W - 11} ${Y + 7.5}h10M${X + W - 6} ${Y + 2.5}v10`, 'none', 'stroke="#8d7447" stroke-width=".8"') + ci(X + W - 6, Y + 7.5, 1.7, `var(--${t})`);
      return roof(X, Y + 1, W, H - 2, t) + chim(X + W - 13, Y + 3);
    }
    if (b.kind === 'big') {
      if (n % 4 === 3) return roof(X, Y, W, H, t) + roof(X + W / 2 - 6, Y - 1, 12, H + 2, t, 1) + chim(X + 9, Y + 2.5) + chim(X + W - 14, Y + 2.5);
      return rc(X + 3, Y + 3.4, W, H - 2, SH, 'rx="2" fill-opacity=".38"') + rc(X, Y + 1, W, H - 2, '#77705f', 'rx="2"') + rc(X, Y + 1, W - 1, H - 3, '#ddd5c1', 'rx="2"') + rc(X + 1.6, Y + 2.6, W - 4.200, H - 6.200, 'none', 'stroke="#8b8371" stroke-width="2" stroke-dasharray="2.6 1.8"') + rc(X + 8, Y + 4, W - 16, H - 8, '#a8946b')
        + roof(X + 17, Y + 1.8, W - 34, H - 3.6, t, 2, '#ffe08a') + turret(X + 6, Y + H / 2, 7.2, t) + turret(X + W - 6.5, Y + H / 2, 7.2, t) + gun(X + 14.6, Y + H / 2 - foe, t, .72) + gun(X + W - 15, Y + H / 2 - foe, t, .72);
    }
    if (b.kind === 'barr') {
      if (n % 3 === 1) return bags(X, Y, W, H) + [[9, 9], [W - 9, 9], [9, H - 9], [W - 9, H - 9]].map(([x, y]) => ci(X + x, Y + y, 6.6, '#8f7a50', 'stroke="#e4d09c" stroke-width="1.8" stroke-dasharray="2.8 .7"') + gun(X + x, Y + y - foe * 1.6, t, .92)).join('') + crates(X + W / 2 - 4.6, Y + H / 2 - 4) + pole(X + W / 2 - 1, Y + 11, t);
      if (n % 3 === 2) return rc(X + 2.5, Y + 2.5, W, H, SH, 'rx="2" fill-opacity=".3"') + rc(X, Y, W, H, '#cdb07a', 'rx="3" stroke="#7a5430" stroke-width="1.6" stroke-dasharray="2.200 1"') + tent(X + 3, Y + 3, 13, 13, t) + tent(X + W - 16, Y + 3, 13, 13, t) + tent(X + 3, Y + H - 16, 13, 13, t) + crates(X + W - 13.5, Y + H - 13) + ci(X + W / 2, Y + H / 2, 4.8, 'url(#glow)') + ci(X + W / 2, Y + H / 2, 2.8, '#5a4a3c') + ci(X + W / 2, Y + H / 2, 1.8, '#ff9a1e') + ci(X + W / 2, Y + H / 2 - .3, .9, '#fff0a0');
      return rc(X + 2.5, Y + 2.5, W, H, SH, 'rx="2" fill-opacity=".35"') + rc(X, Y, W, H, '#d8c49a', 'rx="2"') + rc(X + 1, Y + 1, W - 2, H - 2, 'none', 'stroke="#8d7447" stroke-width="1.4" stroke-dasharray="2.5 1.5"')
        + roof(X + 4, Y + 3.5, W - 8, 11, t, 2) + roof(X + 4, Y + H - 14.5, W - 8, 11, t, 2);
    }
    let s = rc(X + 4, Y + 4, W, H, SH, 'rx="3" fill-opacity=".4"') + rc(X, Y, W, H, '#77705f', 'rx="2"') + rc(X, Y, W - 1.5, H - 1.5, '#d9d1bd', 'rx="2"')
      + rc(X + 2, Y + 2, W - 5.5, H - 5.5, 'none', 'stroke="#8b8371" stroke-width="2.4" stroke-dasharray="3 2"') + rc(X + 5.5, Y + 5.5, W - 11, H - 11, '#7d745f') + rc(X + 7, Y + 7, W - 14, H - 14, '#b9a67e');
    s += b.kind === 'fort' ? roof(X + 15, Y + 8.5, 25, 18, t) + roof(X + 21, Y + 12, 13, 11, t, 2, '#ffe08a')
      : roof(X + 10, Y + 9, 13, 17, t, 2) + roof(X + W - 23, Y + 9, 13, 17, t, 2) + roof(X + 26, Y + 6, 23, 23, t, 4) + roof(X + 30.5, Y + 10.5, 14, 14, t, 2.5, '#ffe08a') + ci(X + 37.5, Y + 17.5, 2, '#ffd21f');
    const gy = foe > 0 ? Y + H - 4.5 : Y - 1, mx = X + W / 2 - 1;   // cổng gỗ quay về phía sông
    s += rc(mx - 5, gy - .5, 10, 6.4, '#5f5645', 'rx="1.5"') + rc(mx - 3.6, gy, 7.2, 5.4, '#7a4a24', 'rx="1"') + pa(`M${mx} ${gy}v5.4`, 'none', 'stroke="#3a2413" stroke-width=".8"');
    for (const x of b.kind === 'fort' ? [X + 11, X + W - 12] : [X + 25, X + W - 26]) s += gun(x, foe > 0 ? Y + H - 9 : Y + 8, t, .82);
    for (const a of [X + 4, X + W - 5]) for (const c of [Y + 4, Y + H - 5]) s += turret(a, c, 6.2, t);
    for (const x of b.kind === 'fort' ? [X + W / 2] : [X + 16.5, X + W - 16.5]) s += pole(x, Y + H / 2 - 1, t);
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
  const TET = CTC.tet, DEFS = '<defs>' + (TET ? TET.defs : '') + ['a', 'b'].map(t => `<linearGradient id="${t}1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--${t})"/><stop offset="1" stop-color="var(--${t}m)"/></linearGradient><linearGradient id="${t}2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--${t})"/><stop offset="1" stop-color="var(--${t}d)"/></linearGradient>`).join('')
    + '<linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6fa8dc"/><stop offset="1" stop-color="#a9d3ea"/></linearGradient><linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f6c3a2"/><stop offset="1" stop-color="#e58a78"/></linearGradient><linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0c86b4"/><stop offset=".5" stop-color="#17b3d3"/><stop offset="1" stop-color="#0c86b4"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffb02e" stop-opacity=".9"/><stop offset="1" stop-color="#ff6a13" stop-opacity="0"/></radialGradient></defs>';
  function ground(s) {
    const n = s.cfg.cols, d = s.cfg.depth, rows = M.rows(s.cfg), W = n * C, H = rows * C, m = d * C, r = M.rng(s.seed ^ 77), rr = (a, b) => a + r() * (b - a);
    const tet = TET && TET.on(s); let o = rc(0, 0, W, m + 10, 'url(#gA)') + rc(0, m + 10, W, m + 10, 'url(#gB)');
    const free = []; for (let y = 0; y < d; y++) for (let x = 0; x < n; x++) if (!M.at(s, [x, y])) free.push([x, y]);
    for (let i = free.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [free[i], free[j]] = [free[j], free[i]]; }
    free.slice(0, n / 2).forEach(([x, y]) => { const a = rr(20, 38), b = rr(10, 15); for (const [Y, f] of [[y, '#3c7fb8'], [rows - 1 - y, '#c65f4c']]) o += `<ellipse cx="${Math.min(W - a, Math.max(a, x * C + 10))}" cy="${Math.min(H - b, Math.max(b, Y * C + 10))}" rx="${f1(a)}" ry="${f1(b)}" fill="${f}" fill-opacity=".16"/>`; });
    for (const y0 of [m * .6, H - m * .6]) { let p = `M0 ${f1(y0)}`; for (let x = 0; x < W; x += 80) p += `q40 ${x % 160 ? 13 : -13} ${Math.min(80, W - x)} 0`; o += pa(p, 'none', 'stroke="#fff1d0" stroke-opacity=".5" stroke-width="8"') + pa(p, 'none', 'stroke="#a9835a" stroke-opacity=".35" stroke-width="1" stroke-dasharray="4 5"'); }
    if (tet) o += TET.petals(W, H, m, M.rng(s.seed ^ 303));
    const band = (a, f) => { let p = `M0 ${m + a}`, q = ''; for (let i = 0; i < n; i++) { p += `q10 ${i % 2 ? 2.6 : -1.6} 20 0`; q += `q-10 ${i % 2 ? 2.6 : -1.6} -20 0`; } return pa(p + `V${m + 20 - a}` + q + 'z', f); };
    o += band(-1, '#f3dfa9') + band(2, 'url(#riv)');
    const wv = ['', '']; for (let i = 0; i < n * 1.4; i++) wv[i % 2] += pa(`M${f1(rr(4, W - 20))} ${f1(rr(m + 5.5, m + 16))}q3-2.4 6 0t6 0`, 'none', `stroke="#d6fbff" stroke-opacity="${f1(rr(.4, .9))}" stroke-width="1" stroke-linecap="round"`);
    o += `<g class="wave">${wv[0]}</g><g class="wave w2">${wv[1]}</g>`;
    for (const k of [.27, .8]) { const a = W * k, y = m; o += tet ? TET.boat(a, y) : '<g class="boat">' + pa(`M${a} ${y + 11}q14 6 28 0l-4-3.5h-20z`, '#7a4a2a') + pa(`M${a + 3} ${y + 10.5}q11 3 22 0l-3-2h-16z`, '#c58a52') + pa(`M${a + 14} ${y + 9}V${y + 1}l7 7z`, '#fff') + '</g>'; }
    free.slice(-Math.round(free.length * .3)).forEach(([x, y], n0) => {
      const ps = Array.from({ length: 1 + Math.floor(r() * 3) }, () => [rr(5, 14), rr(5, 13), rr(3.2, 5)]), f = ['#2f7a4b', '#3b8a4a', '#4d8f3c'][Math.floor(r() * 3)];
      if (tet && n0 % 5 < 3) { const q = M.rng(n0 * 17 + 3); for (const [Y, t] of [[y, 'a'], [rows - 1 - y, 'b']]) o += TET.tree(x * C + 10, Y * C + 9.6, 5.6 + q() * 1.2, t, q); return; }
      for (const Y of [y, rows - 1 - y]) for (const [a, b, z] of ps) { const p = x * C + a, q = Y * C + b;
        o += `<ellipse cx="${f1(p + 2.4)}" cy="${f1(q + 2.8)}" rx="${f1(z)}" ry="${f1(z * .85)}" fill="${SH}" fill-opacity=".3"/>` + ci(p, q, z * .85, f) + ci(p - z * .42, q + z * .3, z * .53, f) + ci(p + z * .45, q + z * .25, z * .5, f) + ci(p - z * .28, q - z * .3, z * .45, '#8fc765', 'fill-opacity=".85"'); }
    });
    // Vật nhỏ trên đất trống: ruộng, vườn hoa, đống rơm, giếng, bao cát, đá, ao. Không có gì giống nhà, để khỏi lầm là chỗ trốn
    free.slice(Math.ceil(n / 2), Math.ceil(n / 2) + Math.round(free.length * .24)).forEach(([x, y], i) => { const a0 = [rr(4, 9), rr(4, 9), r()], a1 = Array.from({ length: 9 }, () => [rr(3, 17), rr(3, 17), r()]);
      for (const Y of [y, rows - 1 - y]) { const X = x * C, Z = Y * C, k = i % 8, tp = tet && TET.prop(X, Z, i, Y === y ? 'a' : 'b');
        if (tp) o += tp;
        else if (k < 3) { const c = [['#7fb54a', '#4f8a34'], ['#e0bb4f', '#b98a2c'], ['#8fc765', '#5d9a45']][k]; o += rc(X + 1.5, Z + 1.5, 17, 17, '#7d5f3a', 'rx="2" fill-opacity=".8"'); for (let j = 0; j < 5; j++) o += rc(X + 2.6, Z + 2.9 + j * 3, 14.8, 2, c[0], 'rx="1"') + pa(`M${X + 3.4} ${f1(Z + 3.9 + j * 3)}h13.4`, 'none', `stroke="${c[1]}" stroke-width=".9" stroke-dasharray="1 1.2"`); }
        else if (k === 3) o += a1.map(([a, b, c]) => ci(X + a, Z + b, 1.9, '#5d9a45') + ci(X + a, Z + b, 1.15, ['#ff7ab0', '#ffd21f', '#fff', '#c58bff'][c * 4 | 0])).join('');
        else if (k === 4) o += [[6, 7], [13, 12]].map(([a, b]) => ci(X + a + 1.2, Z + b + 1.4, 3.8, SH, 'fill-opacity=".3"') + ci(X + a, Z + b, 3.8, '#b98a2c') + ci(X + a - .4, Z + b - .5, 3, '#efcf72') + ci(X + a - .8, Z + b - 1, 1.3, '#fff0b8')).join('');
        else if (k === 5) o += ci(X + 11, Z + 11.4, 5.4, SH, 'fill-opacity=".32"') + ci(X + 10, Z + 10, 5.4, '#8b8371') + ci(X + 10, Z + 10, 5, 'none', 'stroke="#e6ddc8" stroke-width="1.6" stroke-dasharray="2 .7"') + ci(X + 10, Z + 10, 3.2, '#1a7da3') + ci(X + 9, Z + 9, 1, '#bdf2ff') + rc(X + 3.4, Z + 9.2, 13.2, 1.5, '#7a5430');
        else if (k === 6) o += a1.slice(0, 5).map(([a, b, c]) => pa(lump(X + a + .9, Z + b + 1.1, M.rng(i * 9 + a), 1.8 + c * 1.6, 7), SH, 'fill-opacity=".3"') + pa(lump(X + a, Z + b, M.rng(i * 9 + a), 1.8 + c * 1.6, 7), '#9aa0a8') + pa(lump(X + a - .4, Z + b - .5, M.rng(i * 9 + a), 1 + c, 7), '#cfd4da')).join('');
        else o += `<ellipse cx="${X + 10}" cy="${Z + 10}" rx="8.4" ry="6.6" fill="#e8d6a2"/><ellipse cx="${X + 10}" cy="${Z + 10}" rx="7.2" ry="5.4" fill="#2ba4c6"/>` + pa(`M${X + 6} ${Z + 9}q2-1.6 4 0t4 0`, 'none', 'stroke="#d6fbff" stroke-width=".9" stroke-linecap="round"') + ci(X + 13, Z + 12, 1.5, '#5d9a45') + ci(X + 7, f1(Z + 12.4), 1.1, '#6fb052');
      } });
    // Tường thành dọc hai bờ, cầu gỗ có tháp canh, đồn đá giữa sông
    const brs = M.bridges(s);
    for (const [y, t] of [[m - 2.6, 'a'], [m + 18.4, 'b']]) { let x0 = 0; for (const e of [...brs].sort((a, b) => a - b).map(x => x * C).concat(W + 12)) { const x1 = Math.min(W, e + 1.5); if (x1 > x0) o += rc(x0, y + 2, x1 - x0, 4.2, SH, 'fill-opacity=".3"') + rc(x0, y, x1 - x0, 4.2, '#7d745f') + rc(x0, y, x1 - x0, 3.4, '#d9d1bd') + pa(`M${x0} ${f1(y + 1.1)}H${x1}`, 'none', 'stroke="#8b8371" stroke-width="1.5" stroke-dasharray="2.4 2"'); x0 = e + 18.5; } for (let x = 2; x < n; x += 4) if (!brs.some(q => Math.abs(q - x) < 2 || Math.abs(q + 1 - x) < 2)) o += turret(x * C, y + 1.8, 4.2, t); }
    if (tet) o += TET.river(W, m, brs, M.rng(s.seed ^ 909));
    for (const q of brs) { const x = q * C + 4; o += rc(x + 2.5, m - 2, 12, 26, SH, 'fill-opacity=".35"') + rc(x, m - 4, 12, 28, '#a9773f') + Array.from({ length: 14 }, (_, i) => rc(x, m - 4 + i * 2, 12, .6, '#7a5128')).join('') + rc(x - 1, m - 4, 1.8, 28, '#6b4524') + rc(x + 11.2, m - 4, 1.8, 28, '#6b4524') + turret(x - 2.4, m - 1, 4.6, 'a') + turret(x + 14.4, m - 1, 4.6, 'a') + turret(x - 2.4, m + 21, 4.6, 'b') + turret(x + 14.4, m + 21, 4.6, 'b'); }
    if (n >= 24) { const x = W * .43, y = m + 10; o += `<ellipse cx="${x}" cy="${y + 1}" rx="33" ry="8.6" fill="#f3dfa9"/><ellipse cx="${x}" cy="${y + .4}" rx="30" ry="7" fill="#8fb56a"/>` + rc(x - 20, y - 4, 42, 10, SH, 'rx="2" fill-opacity=".35"') + rc(x - 21, y - 5.500, 42, 10, '#6f675a', 'rx="2"') + rc(x - 20.4, y - 5.200, 40.8, 8.8, '#cfc8b6', 'rx="2" stroke="#8b8371" stroke-width="1.4" stroke-dasharray="2.4 1.6"') + [-20, 20].map(a => ci(x + a + 1.4, y + .8, 5.8, SH, 'fill-opacity=".35"') + ci(x + a, y - .6, 5.8, '#746c5a') + ci(x + a, y - .8, 5, '#e6ddc8') + ci(x + a, y - .8, 2.6, '#5f5645')).join('') + ci(x, y - .8, 6.4, '#746c5a') + ci(x, y - 1, 5.6, '#efe8d6') + ci(x, y - 1, 3.4, '#ffd21f') + gun(x - 10, y, 'a', .62) + gun(x + 10, y - 1, 'b', .62) + (tet ? TET.pole(x, y - 1) : pa(`M${x} ${y - 1}v-10`, 'none', 'stroke="#2b2420" stroke-width="1"') + '<g class="flag">' + pa(`M${x + .4} ${y - 11}q3-1.600 5.500 0t5.500 0v5q-3 1.600-5.500 0t-5.500 0z`, '#ffd21f', 'stroke="#14181f" stroke-width=".6"') + '</g>'); }
    let g = ''; for (let x = 0; x <= n; x++) g += `M${x * C} 0V${H}`; for (let y = 0; y <= rows; y++) g += `M0 ${y * C}H${W}`;
    o += pa(g, 'none', 'stroke="#0f2236" stroke-opacity=".36" stroke-width=".7"');
    for (let x = 0; x < n; x++) o += `<text x="${x * C + 10}" y="-3.5" class="ax">${x + 1}</text>`;
    for (let y = 0; y < rows; y++) o += `<text x="-8" y="${y * C + 13.4}" class="ax row">${String.fromCharCode(65 + y)}</text>`;
    return o;
  }

  /* ---------- Bàn cờ ---------- */
  CTC.Board = function (host, sound) {
    host.innerHTML = '<svg class="board" role="img" aria-label="Bản đồ chiến trường: đội A ở trên, sông ở giữa, đội B ở dưới"><g class="g-land"></g><g class="g-scar"></g><g class="g-build"></g><g class="g-unit"></g><g class="g-cross"></g><g class="g-aim"></g></svg><div class="sky" aria-hidden="true"><i></i><i></i><i></i></div><canvas class="life"></canvas><canvas></canvas><canvas></canvas>';
    const svg = host.querySelector('svg'), [lv, cv, tv] = host.querySelectorAll('canvas'), ground2 = cv.getContext('2d'), sky2 = tv.getContext('2d'), G = n => svg.querySelector('.g-' + n);
    let cx = ground2, fx = calm || !CTC.Fx ? null : CTC.Fx(host, cv);
    const life = CTC.Life ? new CTC.Life(lv, () => ({ setup: !S || S.phase === 'setup', attack: S && S.attack ? S.attack.team : busy && S.last ? S.last.team : '', aim: !!(S && S.attack), show: !!(opt.skills && opt.skills()) && S.phase !== 'over', hide: document.hidden || !lv.clientWidth || !!(opt.film && opt.film()) })) : null;
    let S = null, opt = {}, land = '', pend = new Map(), busy = null, W = 640, H = 260;
    const memo = {}, set = (n, h) => { if (memo[n] !== h) { memo[n] = h; if (n !== 'aim' && n !== 'unit' && n !== 'cross') stale = true; G(n).innerHTML = h; } };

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
        h += house(b) + (TET && TET.on(S) ? TET.trim(b) : '');
        for (const k in b.hit) { const c = k.split(',').map(Number); h += hurt(c); if (!bodies.has(k)) burn.push([c[0] * C + 10, c[1] * C + 14, 1]); }
        if (hp < max) { const x = b.x * C - 1, y = Math.max(-1, b.y * C - 6); tags.push([x, y, hp + '/' + max]); h += rc(x, y, 24, 11, '#14181f', 'rx="3"') + `<text x="${x + 12}" y="${y + 8.5}" class="hp">${hp}/${max}</text>`; }
      }
      if (opt.skills && opt.skills()) for (const o of S.loot || []) h += crate(o.item, o.cell[0] * C + 3, o.cell[1] * C + 3, 14);
      set('build', h);
      set('scar', S.scars.filter(c => !pend.has(M.key(c))).map(c => {
        const x = c[0] * C + 10, y = c[1] * C + 10, r = M.rng(c[0] * 53 + c[1] * 17 + 9); let q = '';
        for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = 7 + r() * 3; q += `M${f1(x + Math.cos(a) * 5)} ${f1(y + Math.sin(a) * 5)}L${f1(x + Math.cos(a) * d)} ${f1(y + Math.sin(a) * d)}`; }
        return pa(q, 'none', 'stroke="#2b1d14" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"') + pa(lump(x, y, r, 7.6, 12), '#2b1d14', 'fill-opacity=".34"') + pa(lump(x, y - .3, r, 5.6, 11), '#8d6a48') + pa(lump(x, y + .3, r, 4.6, 11), '#3b2a1e') + pa(lump(x, y + 1, r, 2.9, 9), '#1d130d');
      }).join(''));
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
    let last0 = 0, eye = [0, 0], rockets = [], parts = [], burn = [], tags = [], falls = [], tops = [], low = false, punch = 0, Q = 1, slow = 0, heli = null, gas = [], stale = true, shotAt = 0, hell = 0, raf = 0, prev = 0, shake = 0;
    const add = (n, f) => { n = calm ? n / 3 : n <= 2 ? n : Math.ceil(n * Q * (parts.length > 1100 ? .4 : 1)); for (let i = 0; i < n; i++) parts.push({ age: 0, ...f(i) }); };
    const rnd = (a, b) => a + Math.random() * (b - a);
    function size() {
      const w = host.clientWidth, h = host.clientHeight, k = Math.min(devicePixelRatio || 1, (fx ? 3000 : 2600) / Math.max(1, w)) * (low ? .62 : 1);
      if (cv.width !== Math.round(w * k) || cv.height !== Math.round(h * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); tv.width = cv.width; tv.height = cv.height; }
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
    /* Tết: đạn là pháo, nổ thành pháo hoa (js/phaohoa.js) */
    const py = CTC.Pyro && !calm ? new CTC.Pyro() : null, tet = () => !!py && CTC.tet.on(S), few = () => tet() ? .4 : 1;
    const HEAT = ['255,236,140', '255,186,34', '255,112,8', '222,48,6', '120,26,8'], SOOT = '46,42,42', ASH = '104,98,96', DUST = '196,170,130';
    const cloud = (c, v, x, y, r, a, rot, tall = 1) => { if (a <= .01) return; cx.globalAlpha = Math.min(1, a); cx.translate(x, y); cx.rotate(rot); cx.drawImage(puff(c)[v], -r * 1.6, -r * 1.6 * tall, r * 3.2, r * 3.2 * tall); cx.rotate(-rot); cx.translate(-x, -y); };
    const blob = o => ({ v: Math.floor(rnd(0, 5)), rot: rnd(0, 6.3), spin: rnd(-.5, .5), ...o });
    const spray = (v0, v1, up) => { const a = rnd(0, 6.3), v = rnd(v0, v1); return { vx: Math.cos(a) * v, vy: Math.sin(a) * v - up }; };
    // Quầng sáng cộng màu: để lửa và vụ nổ thật sự rực lên
    const lamp = document.createElement('canvas'); { lamp.width = lamp.height = 128; const g = lamp.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,214,130,1)'); q.addColorStop(.25, 'rgba(255,150,50,.55)'); q.addColorStop(.6, 'rgba(255,90,20,.16)'); q.addColorStop(1, 'rgba(255,60,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }
    const glow = (x, y, r, a) => { if (a <= .01) return; cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = Math.min(1, a); cx.drawImage(lamp, x - r, y - r, r * 2, r * 2); cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over'; };
    const chunks = (x, y, n, v, tint) => add(n, () => { const a = rnd(0, 6.3), s = rnd(v * .35, v); return { t: 'chunk', x, y, h: rnd(0, 6), vh: rnd(45, 105), vx: Math.cos(a) * s, vy: Math.sin(a) * s * .75, r: rnd(1.6, 3.6), rot: rnd(0, 6), spin: rnd(-12, 12), hot: Math.random() < .55, life: 3, c: tint || ['#4a3b32', '#7d6a55', '#c9bda6', '#2b2420'][Math.floor(rnd(0, 4))] }; });
    /* Khối lửa, khói, bụi cho lớp WebGL. x,y: tâm; r: bán kính lúc nở hết; heat: độ nóng; k: 1 lửa, 3 bụi */
    // Bơm khói vào mô phỏng: amt = [muội, nhiệt, bụi, hơi trắng]; push: đẩy theo hướng và giãn nở
    let dyes = [], pushes = [];
    const dye = (x, y, r, amt) => { if (fx) dyes.push([x, y, r, r, 0, 0, 0, rnd(0, 50), ...(tet() ? [amt[0] * .22, amt[1] * .7, amt[2] * .5, amt[3]] : amt)]); }, push = (x, y, r, vx, vy, out = 0) => { if (fx) pushes.push([x, y, r, r, 0, 0, 0, 0, vx, vy, out, 0]); };
    const pour = p => {   // hạt khói kiểu cũ biến thành khói thật
      const a = (p.a || .55) * .5, r = p.r * 2; if (p.t === 'hot') dye(p.x, p.y, r, [.12, .16, 0, 0]); else dye(p.x, p.y, r, p.c === SOOT ? [a, 0, 0, 0] : p.c === ASH ? [a * .5, 0, 0, a * .4] : p.c === DUST ? [0, 0, a, 0] : [0, 0, 0, a * .8]);
      push(p.x, p.y, r * 1.2, p.vx * .8, p.vy * .8);
    };
    const puffs = (n, f) => { n = Math.ceil(n * few()); if (fx) for (let i = 0; i < n; i++) gas.push({ k: 1, vx: 0, vy: -6, heat: 1.15, al: 1, age: 0, life: 1.5, seed: rnd(0, 50), rot: rnd(0, 6.3), spin: rnd(-.25, .25), ...f(i) }); };
    // Chụp bản đồ thành ảnh để lớp WebGL bẻ cong và chiếu sáng
    function snap(now) {
      if (!fx || !stale || now - shotAt < 220 || !memo.land) return; stale = false; shotAt = now;
      const css = getComputedStyle(document.documentElement), w = 2048, h = Math.round(w * (H + PY) / (W + PX)), img = new Image();
      const src = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-PX} ${-PY} ${W + PX} ${H + PY}" width="${w}" height="${h}">${DEFS}${memo.land}${memo.scar || ''}${memo.build || ''}</svg>`.replace(/<rect[^>]*#14181f[^>]*\/><text[^>]*"hp"[^>]*>[^<]*<\/text>/g, '').replace(/<text[^>]*>[^<]*<\/text>/g, '').replace(/var\((--\w+)\)/g, (_, n) => css.getPropertyValue(n).trim());
      img.onload = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#14181f'; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h); if (fx) fx.map(c); };
      img.src = 'data:image/svg+xml,' + encodeURIComponent(src);
    }
    function shine(now, dt) {   // gom mọi nguồn lửa, sáng, sóng nổ rồi giao cho lớp WebGL vẽ
      if (!fx) return; if (!fx.on) { fx = null; return; }
      const under = [], quads = [], lights = [], shocks = [], wait = new Set(falls.map(f => f.b.id)), step = Math.max(1, Math.ceil(burn.length / 150));
      burn.forEach(([x, y, hot, id], i) => {
        if (!hot || i % step || (id && wait.has(id))) return; const s = x * 7.3 + y * 3.1, b = .9 + .1 * Math.sin(now / 90 + s);
        const v = (s * 7.77) % 1; if (!tet()) for (const [dx, dy, z] of [[-3.5 + v * 3, 1, .8 + v * .35], [3 - v * 2, 4, 1.3 - v * .3]]) quads.push([x + dx, y + dy - 13 * z, 11 * z, 17 * z * b, 0, 0, 0, (s + dx * 9) % 50, .95 * Math.min(1, hot + .15), .95, 0, 0]);
        if (!tet()) dye(x + rnd(-4, 4), y - 12, 11, [dt * 1.1 * hot, dt * .4, 0, 0]);
        if (i % Math.max(1, Math.ceil(burn.length / 14)) === 0) lights.push([x, y - 3, 46, .45 * b]);
      });
      for (const g of gas) { g.age += dt; if (g.age < 0) continue; const u = g.age / g.life; if (u >= 1) continue;
        if (!g.born) { g.born = true; if (g.k === 3) { dye(g.x, g.y, g.r * .95, [0, 0, .75 * g.al, 0]); push(g.x, g.y, g.r, g.vx, g.vy, 2); g.age = g.life; continue; } if (g.k === 1) { dye(g.x, g.y, g.r, [.15, .2 * g.heat, 0, 0]); push(g.x, g.y, g.r * 1.3, g.vx * 1.2, g.vy, 5); } }
        if (g.k === 1 && u > .3 && u < .8 && !tet()) dye(g.x, g.y, g.r * .9, [dt * 1.1, dt * .35 * (1 - u), 0, 0]);
        if (g.k === 4) { under.push([g.x, g.y, g.r, g.r * .85, g.rot, 4, u, g.seed, g.heat, g.al, 0, 0]); continue; } g.x += g.vx * dt; g.y += g.vy * dt; g.vx *= 1 - 1.5 * dt; g.vy *= 1 - .9 * dt; g.rot += g.spin * dt; quads.push([g.x, g.y, g.r, g.r, g.rot, g.k, u, g.seed, g.k === 3 ? 0 : g.heat, g.al, 0, 0]); }
      gas = gas.filter(g => g.age < g.life);
      for (const q of rockets) if (q.now && !q.done) { const [x, y, a, z] = q.now, A = ART[q.art], v = q.art === 'meteor' ? 130 : 60; push(x, y, A.w * z * 2.2, Math.cos(a) * v * dt * 9, Math.sin(a) * v * dt * 9); if (q.art === 'meteor') dye(x - Math.cos(a) * 22, y - Math.sin(a) * 22, 14 * z, [dt * 5, dt * 4, 0, 0]); if (!A.tail) continue; const len = A.tail * z, back = len + (q.art === 'meteor' ? -A.L * .1 : A.L * .55) * z, X = x - Math.cos(a) * back, Y = y - Math.sin(a) * back; quads.push([X, Y, len, A.w * (A.hug || 1.9) * z, a, 2, 0, q.seed, A.heat || 1.1, A.al || 1, 0, 0]); lights.push([x, y, q.art === 'meteor' ? 95 : q.big ? 80 : 48, 1.1]); }
      for (const p of parts) if (p.age >= 0 && p.age < p.life) { const u = p.age / p.life;
        if (p.t === 'light') lights.push([p.x, p.y, p.r * 1.15, 1.5 * (1 - u) * (1 - u) * rnd(.9, 1)]);
        else if (p.t === 'wave' && p.r > 34) shocks.push([p.x, p.y, p.r * 1.35 * (1 - Math.pow(1 - u, 2.2)) + 2, Math.pow(1 - u, 1.4) * Math.min(1.15, .3 + p.r / 150)]); }
      fx.draw({ src: cv, view: [-PX, -PY, W + PX, H + PY], land: [W, H], river: (S ? S.cfg.depth : 6) * C, time: now / 1000 % 1000, dt, steps: Math.round(8 + 12 * Q), push: pushes, dye: dyes, dusk: [.035 + hell * .2, .05 - hell * .03, .15 - hell * .12, 0], quads: under.concat(quads), lights, shocks }); dyes = []; pushes = [];
    }
    function fires(dt) {   // cháy âm ỉ trên các ô đã trúng
      if (calm || !burn.length) return; const k = Math.min(1, 34 / burn.length);
      const wait = new Set(falls.map(f => f.b.id));   // nhà đang đổ thì chưa cháy trên nền
      for (const [x, y, hot, id] of burn) { if (id && wait.has(id)) continue;
        if (tet()) { if (hot && Math.random() < dt * Math.min(20, 330 / burn.length) * hot) py.fount(x, y); continue; }   // vòi pháo bông thay cho lửa
        if (!fx && hot && Math.random() < dt * 17 * k * hot) parts.push(blob({ t: 'flame', x: x + rnd(-5, 5), y: y + rnd(-2, 2), vx: rnd(-2, 2), vy: rnd(-22, -12), r: rnd(3.4, 5.8), life: rnd(.45, .85), age: 0 }));
        if (Math.random() < dt * (fx && hot ? 0 : hot ? 2.6 : 1.5) * k) parts.push(blob({ t: 'smoke', x: x + rnd(-4, 4), y: y - (hot ? 9 : 2), vx: rnd(2, 7), vy: rnd(-19, -11), wind: 6, r: rnd(3.5, 6), life: rnd(1.7, 2.9), age: 0, c: hot ? SOOT : ASH, a: hot ? .42 : .3 }));
        if (hot && Math.random() < dt * .9 * k) parts.push({ t: 'spark', x: x + rnd(-4, 4), y: y - 6, vx: rnd(-7, 12), vy: rnd(-44, -24), r: .8, life: rnd(.7, 1.6), age: 0 });
        if (hot && Math.random() < dt * .10 * k) { add(5, () => ({ t: 'spark', x: x + rnd(-3, 3), y: y - 4, ...spray(8, 34, 34), g: 40, r: .9, life: rnd(.5, 1.1) })); }
      }
    }
    /* Pháo hoa lớn. n: số chùm phụ nở quanh, mỗi chùm kèm một tiếng nổ nhỏ */
    function gala(x, y, r, n, kind) {
      const rim = r * .7, top = Math.max(r * .32, 18); py.burst(x, y, r, { kind: kind || 'cuc', ring: true }); py.paper(x, y, 26 + r * .35, r * 1.5);
      for (let i = 0; i < n; i++) { const a = i * 2.39996 + rnd(-.3, .3), k = r * (.55 + .5 * (i % 3) / 2); py.burst(Math.max(12, Math.min(W - 12, x + Math.cos(a) * k)), Math.max(top, Math.min(H - 12, y + Math.sin(a) * k * .8)), rim * rnd(.6, .95), { wait: .18 + i * .17 + rnd(0, .08), on: () => { if (i % 2 === 0) sound.pop(); } }); }
    }
    const bang = (r, life = .3) => (x, y) => { parts.push({ t: 'flash', x, y, r: r * .8, life, age: 0 }, { t: 'light', x, y, r: r * 1.6, life: 1.2, age: 0 }, { t: 'ring', x, y, r, life: .5, age: 0, c: '#fff2b8' }, { t: 'wave', x, y, r, life: 1, age: 0 }); };
    function boom(x, y, big, hit, soft, quiet) {
      if (tet()) {
        shake = Math.max(shake, big ? 5 : hit ? 3 : 1.4);
        if (!soft) { bang(hit ? 46 : 28, .2)(x, y); punch = Math.max(punch, hit ? .008 : .003); py.burst(x, y, hit ? 46 : 27, { kind: hit ? null : 'vong', c: hit ? null : 'vang' }); if (hit) { py.burst(x + rnd(-14, 14), Math.max(12, y - 16), 27, { wait: .22 }); sound.crackle(.7); } }
        py.paper(x, y, soft ? 4 : hit ? 26 : 9, hit ? 62 : 36);
        if (hit) { puffs(soft ? 1 : 2, i => ({ x: x + rnd(-4, 4), y: y - i * 5, vy: -12, r: soft ? 15 : 23, life: rnd(.7, 1.1) })); chunks(x, y, soft ? 1 : 4, 58); } else if (!soft) puffs(1, () => ({ k: 3, x, y, vy: -8, r: 18, life: 1, al: .7 }));
        add(hit ? 5 : 2, () => ({ t: 'bit', x, y, ...spray(30, 105, 45), g: 190, r: rnd(1, 2.6), rot: rnd(0, 6), life: rnd(.5, .95), c: hit ? '#8b6f55' : '#8d7048' }));
        if (!hit && !big && !quiet) parts.push({ t: 'text', x, y: y - 8, vy: -16, life: 1.15, age: 0, s: 'Trượt', c: '#fff', z: 10 }); return;
      }
      const k = big ? 1.3 : 1, n = soft ? .55 : 1, g = fx ? .4 : 1;
      if (hit && !soft) puffs(1, () => ({ k: 4, x, y: y + 2, vy: 0, r: 17, life: 4, heat: 1.1, spin: 0 }));
      if (hit) puffs(soft ? 1 : 3, i => ({ x: x + rnd(-5, 5) * i, y: y - i * 5 + rnd(-3, 3), vx: rnd(-7, 7), vy: rnd(-20, -8), r: soft ? rnd(20, 27) : [34, 25, 28][i], life: rnd(1.3, 1.9) + i * .3, age: -i * .07 }));
      else puffs(soft ? 1 : 2, i => ({ k: 3, x: x + rnd(-4, 4), y: y - i * 6, vy: -9, r: rnd(18, 25), life: rnd(1, 1.5), age: -i * .05, al: .9 }));
      shake = Math.max(shake, calm ? 0 : big ? 5 : hit ? 3 : 1.4);
      if (!soft) { parts.push({ t: 'flash', x, y, r: hit ? 46 : 26, life: .2, age: 0 }, { t: 'light', x, y, r: hit ? 95 : 50, life: hit ? .9 : .45, age: 0 }, { t: 'ring', x, y, r: 38, life: .4, age: 0, c: hit ? '#fff2b8' : '#e9d9b8' }, { t: 'wave', x, y, r: hit ? 44 : 30, life: .8, age: 0 }); punch = Math.max(punch, hit ? .008 : .003); }
      if (hit) {
        if (!soft) add(7, () => blob({ t: 'core', x, y, ...spray(4, 26, 4), r: rnd(6, 10), life: rnd(.16, .34) }));
        add(15 * k * n * g, () => blob({ t: 'hot', x: x + rnd(-3, 3), y: y + rnd(-3, 3), ...spray(6, 50 * k, 14), wind: 8, r: rnd(5, 10.5) * k, life: rnd(.8, 1.9), c: SOOT }));
        add(7 * n * g, i => blob({ t: 'smoke', age: -.15 - i * .1, x: x + rnd(-4, 4), y, vx: rnd(-3, 6), vy: rnd(-52, -28), wind: 11, r: rnd(6, 10) * k, life: rnd(1.8, 3.2), c: SOOT, a: .6 }));
        add(22 * n, () => ({ t: 'spark', x, y, ...spray(50, 175, 34), g: 170, r: rnd(.8, 1.7), life: rnd(.35, .95) }));
        chunks(x, y, 5 * n, 62);
      } else { add(13 * n, () => blob({ t: 'smoke', x, y, ...spray(8, 38, 22), r: rnd(4, 9), life: rnd(.8, 1.6), c: DUST, a: .8 })); add(9 * n, () => ({ t: 'bit', x, y, vx: rnd(-26, 26), vy: rnd(-120, -55), g: 230, r: rnd(1, 2.6), rot: rnd(0, 6), life: rnd(.6, 1), c: ['#8d7048', '#6b5334', '#a98a5e'][Math.floor(rnd(0, 3))] })); if (!soft) chunks(x, y, 2, 40, '#7d6242'); }
      add((hit ? 9 : 4) * n, () => ({ t: 'bit', x, y, ...spray(30, 105, 45), g: 190, r: rnd(1, 2.8), rot: rnd(0, 6), life: rnd(.5, .95), c: hit ? ['#4a3b32', '#8b6f55', '#c9bda6', '#2b2420'][Math.floor(rnd(0, 4))] : '#8d7048' }));
      if (!hit && !big && !quiet) parts.push({ t: 'text', x, y: y - 8, vy: -16, life: 1.15, age: 0, s: 'Trượt', c: '#fff', z: 10 });
    }
    function fireball([x, y]) {   // tên lửa hạng nặng
      if (tet()) { shake = 10; punch = .022; bang(105, .35)(x, y); puffs(2, () => ({ x, y, vy: -10, r: 46, life: .75, heat: 1.6 })); puffs(8, i => { const a = i * .785; return { k: 3, x: x + Math.cos(a) * 18, y: y + Math.sin(a) * 13, vx: Math.cos(a) * 80, vy: Math.sin(a) * 56, r: 26, life: 1.2, al: .5 }; }); chunks(x, y, 10, 110); gala(x, y, 105, 5); sound.crackle(1.6); return; }
      shake = calm ? 0 : 10; punch = .022; const g = fx ? .35 : 1;
      puffs(1, () => ({ k: 4, x, y, vy: 0, r: 46, life: 6, heat: 1.3, spin: 0 }));
      puffs(9, i => { const a = i * .7 + rnd(-.3, .3), v = i ? rnd(18, 46) : 0; return { x: x + Math.cos(a) * v * .35, y: y + Math.sin(a) * v * .3, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .7 - 12, r: i ? rnd(30, 44) : 62, life: rnd(1.7, 2.8), age: -(i ? .03 + i * .02 : 0), heat: 1.3 }; });
      puffs(10, i => { const a = i * .628; return { k: 3, x: x + Math.cos(a) * 24, y: y + Math.sin(a) * 18, vx: Math.cos(a) * 85, vy: Math.sin(a) * 60, r: rnd(24, 34), life: rnd(1.1, 1.7), al: .7 }; });
      parts.push({ t: 'flash', x, y, r: 105, life: .35, age: 0 }, { t: 'light', x, y, r: 210, life: 1.6, age: 0 }, { t: 'ring', x, y, r: 105, life: .6, age: 0, c: '#fff2b8' }, { t: 'wave', x, y, r: 105, life: 1.2, age: 0 });
      add(14, () => blob({ t: 'core', x: x + rnd(-8, 8), y: y + rnd(-8, 8), ...spray(8, 60, 8), r: rnd(10, 17), life: rnd(.2, .48) }));
      add(34 * g, () => blob({ t: 'hot', x: x + rnd(-10, 10), y: y + rnd(-10, 10), ...spray(10, 100, 20), wind: 8, r: rnd(9, 18), life: rnd(1.2, 2.5), c: SOOT }));
      add(16 * g, i => blob({ t: 'smoke', age: -.3 - i * .08, x: x + rnd(-14, 14), y: y + rnd(-6, 6), vx: rnd(-5, 8), vy: rnd(-62, -32), wind: 12, r: rnd(11, 18), life: rnd(2, 3.6), c: SOOT, a: .65 }));
      add(34, () => ({ t: 'spark', x, y, ...spray(90, 260, 40), g: 170, r: rnd(1, 2), life: rnd(.5, 1.2) })); chunks(x, y, 14, 110);
    }
    function mushroom([x, y], z = 1) {   // bom nguyên tử: chớp trắng, sóng xung kích, cột lửa rồi mũ nấm cuộn ra. z: cỡ
      if (tet()) {   // đại pháo hoa: chùm khổng lồ, hoa mai, liễu rủ rồi số năm mới hiện ra bằng sao
        shake = 13 * z; punch = .04 * z; bang(175 * z, .6)(x, y); parts.push({ t: 'white', life: .4, age: 0 }); puffs(2, () => ({ x, y, vy: -10, r: 52 * z, life: .75, heat: 1.6 })); puffs(8, i => { const a = i * .785; return { k: 3, x: x + Math.cos(a) * 18, y: y + Math.sin(a) * 13, vx: Math.cos(a) * 80, vy: Math.sin(a) * 56, r: 26, life: 1.2, al: .5 }; }); chunks(x, y, 12 * z, 150 * z);
        const X = Math.max(130, Math.min(W - 130, x)), Y = Math.max(52, y - 34 * z); gala(x, y, 165 * z, rockets.length > 1 ? 6 : 13, 'cuc'); py.burst(x, y, 120 * z, { kind: 'mai', c: 'vang', wait: .3 }); py.burst(x, y, 150 * z, { kind: 'lieu', wait: .75 }); if (rockets.every(q => q.done)) py.word(CTC.tet.num, X, Y, 200, 1.9); sound.crackle(3.4); return;
      }
      const up = Math.max(26, Math.min(66 * z, y - 30 * z)); shake = calm ? 0 : 13 * z; punch = .04 * z; const g = fx ? .3 : 1;
      puffs(1, () => ({ k: 4, x, y, vy: 0, r: 82 * z, life: 8, heat: 1.5, spin: 0 }));
      puffs(16, i => { const a = i / 16 * 6.283; return { k: 3, x: x + Math.cos(a) * 20 * z, y: y + Math.sin(a) * 14 * z, vx: Math.cos(a) * 150 * z, vy: Math.sin(a) * 100 * z, r: rnd(34, 50) * z, life: rnd(1.6, 2.5) * z, al: .75 }; });
      puffs(6, i => ({ x: x + rnd(-14, 14) * z, y: y + rnd(-8, 8) * z, vy: -14, r: (i ? rnd(44, 60) : 88) * z, life: rnd(1.8, 2.6) * z, heat: 1.5, age: -i * .04 }));
      puffs(9, i => ({ x: x + rnd(-4, 4) * z, y: y - up * i / 9, vy: -up * .34, r: rnd(19, 25) * z, life: rnd(2.6, 3.4) * z, heat: 1.35, age: -.12 - i * .05 }));
      puffs(15, i => { const s = (i % 5 - 2) / 2, l = Math.floor(i / 5); return { x: x + s * 16 * z, y: y - up * (.72 + l * .16), vx: s * (34 - l * 6) * z, vy: (-16 - l * 7 + Math.abs(s) * 13) * z, r: rnd(33, 44) * z * (1 - l * .12), life: rnd(2.9, 3.9) * z, heat: 1.45 - l * .08, age: -.38 - l * .1, spin: s * .9 }; });
     
      if (!calm) parts.push({ t: 'white', life: .6 * z, age: 0 });
      parts.push({ t: 'flash', x, y, r: 150 * z, life: .6 * z, age: 0 }, { t: 'light', x, y, r: 330 * z, life: 3 * z, age: 0 }, { t: 'light', x, y: y - up, r: 190 * z, life: 2.8 * z, age: -.35 }, { t: 'ring', x, y, r: 200 * z, life: 1.1 * z, age: 0, c: '#fff' }, { t: 'ring', x, y, r: 115 * z, life: 1.3, age: -.12, c: '#ffd98a' }, { t: 'wave', x, y, r: 180 * z, life: 1.9 * z, age: 0 });
      add(16 * z, () => blob({ t: 'core', x, y, ...spray(6, 60 * z, 4), r: rnd(12, 20) * z, life: rnd(.3, .65) }));
      add(30 * z * g, () => { const a = rnd(0, 6.3), v = rnd(70, 125) * z; return blob({ t: 'smoke', x, y: y + 5, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .6, r: rnd(8, 14) * z, life: rnd(1.2, 2.4), c: DUST, a: .65 }); });
      add(24 * z * g, () => blob({ t: 'hot', x, y, ...spray(8, 66 * z, 8), r: rnd(11, 19) * z, life: rnd(1.1, 2) * z, c: SOOT }));
      add(30 * z * g, i => blob({ t: 'hot', age: -i * .035 / z, x: x + rnd(-6, 6) * z, y: y + 2, vx: rnd(-3, 3), vy: -up * rnd(1.2, 1.7), r: rnd(7, 12) * z, life: rnd(1.8, 2.7) * z, c: ASH }));
      add(44 * z * g, i => { const s = i % 2 ? 1 : -1; return blob({ t: 'hot', age: -.4 - rnd(0, .5), x: x + s * rnd(0, 10) * z, y: y - up + rnd(-8, 7) * z, vx: s * rnd(6, 72) * z, vy: rnd(-28, 3), curl: s * rnd(.5, 1.3), r: rnd(11, 19) * z, life: rnd(2, 3) * z, c: ASH }); });
      add(20 * z * g, () => blob({ t: 'hot', age: -.4 - rnd(0, .7), x: x + rnd(-10, 10) * z, y: y - up + rnd(-10, 4) * z, vx: rnd(-20, 20) * z, vy: rnd(-24, -4), r: rnd(13, 20) * z, life: rnd(2, 3) * z, c: ASH }));   // lõi mũ nấm
      add(40 * z, () => ({ t: 'spark', x, y, ...spray(90, 300 * z, 40), g: 150, r: rnd(1, 2.2), life: rnd(.6, 1.5) })); chunks(x, y, 12 * z, 150 * z);
      add(46 * z, () => ({ t: 'ash', age: -rnd(.8, 3), x: x + rnd(-120, 120) * z, y: y - up + rnd(-50, 40), vx: rnd(-3, 9), vy: rnd(7, 18), r: rnd(.6, 1.4), sw: rnd(0, 6), life: rnd(2.5, 5) }));
    }
    function impact([x, y]) {   // thiên thạch cắm xuống: cầu lửa, vành bụi, đá nóng văng tung tóe
      if (tet()) { shake = 9; punch = Math.max(punch, .016); bang(80)(x, y); puffs(2, () => ({ x, y, vy: -10, r: 38, life: .75, heat: 1.6 })); puffs(8, i => { const a = i * .785; return { k: 3, x: x + Math.cos(a) * 18, y: y + Math.sin(a) * 13, vx: Math.cos(a) * 80, vy: Math.sin(a) * 56, r: 26, life: 1.2, al: .5 }; }); chunks(x, y, 7, 110); gala(x, y, 78, 2, ['cuc', 'mai', 'lieu'][Math.floor(rnd(0, 3))]); sound.crackle(.9); return; }
      shake = calm ? 0 : 9; punch = Math.max(punch, .016); parts.push({ t: 'flash', x, y, r: 80, life: .28, age: 0 }, { t: 'light', x, y, r: 170, life: 1.3, age: 0 }, { t: 'ring', x, y, r: 78, life: .5, age: 0, c: '#ffd98a' }, { t: 'wave', x, y, r: 84, life: 1, age: 0 });
      puffs(1, () => ({ k: 4, x, y, vy: 0, r: 36, life: 6, heat: 1.4, spin: 0 }));
      puffs(6, i => { const a = i * 1.05, v = i ? rnd(16, 40) : 0; return { x: x + Math.cos(a) * v * .3, y: y + Math.sin(a) * v * .3, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .6 - 16, r: i ? rnd(24, 36) : 52, life: rnd(1.5, 2.4), heat: 1.4, age: -i * .025 }; });
      puffs(8, i => { const a = i * .785; return { k: 3, x: x + Math.cos(a) * 18, y: y + Math.sin(a) * 13, vx: Math.cos(a) * 70, vy: Math.sin(a) * 48, r: rnd(20, 28), life: rnd(.9, 1.5), al: .7 }; });
      if (!fx) add(22, () => blob({ t: 'hot', x, y, ...spray(10, 80, 18), wind: 8, r: rnd(8, 15), life: rnd(1.1, 2.1), c: SOOT }));
      add(30, () => ({ t: 'spark', x, y, ...spray(80, 230, 50), g: 170, r: rnd(1, 2), life: rnd(.5, 1.2) })); chunks(x, y, 11, 115, '#3a2a22');
    }
    function blast([x, y]) {   // bom rải: quả nào cũng nổ thành cầu lửa, kể cả khi rơi xuống đất trống
      if (tet()) { shake = Math.max(shake, 5); punch = Math.max(punch, .007); bang(50, .22)(x, y); puffs(3, i => ({ x: x + rnd(-6, 6), y: y - i * 4, vy: -12, r: 21, life: 1, heat: 1.3 })); chunks(x, y, 3, 80); py.burst(x, Math.max(14, y - 4), rnd(38, 54)); py.paper(x, y, 14, 60); if (Math.random() < .5) sound.crackle(.5); return; }
      shake = Math.max(shake, calm ? 0 : 5); punch = Math.max(punch, .007);
      parts.push({ t: 'flash', x, y, r: 58, life: .22, age: 0 }, { t: 'light', x, y, r: 125, life: .9, age: 0 }, { t: 'ring', x, y, r: 46, life: .4, age: 0, c: '#ffd98a' }, { t: 'wave', x, y, r: 54, life: .8, age: 0 });
      puffs(1, () => ({ k: 4, x, y, vy: 0, r: 22, life: 5, heat: 1.3, spin: 0 }));
      puffs(low ? 2 : 4, i => { const a = i * 2.1 + rnd(-.4, .4), v = i ? rnd(12, 26) : 0; return { x: x + Math.cos(a) * v * .35, y: y + Math.sin(a) * v * .3, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .6 - 12, r: i ? rnd(16, 23) : 34, life: rnd(1, 1.6), heat: 1.35, age: -i * .025 }; });
      puffs(low ? 2 : 4, i => { const a = i * 1.57 + .5; return { k: 3, x: x + Math.cos(a) * 11, y: y + Math.sin(a) * 8, vx: Math.cos(a) * 46, vy: Math.sin(a) * 32, r: rnd(13, 19), life: rnd(.7, 1.1), al: .6 }; });
      if (!fx) add(10, () => blob({ t: 'hot', x, y, ...spray(8, 52, 14), wind: 8, r: rnd(5, 10), life: rnd(.8, 1.5), c: SOOT }));
      add(16, () => ({ t: 'spark', x, y, ...spray(60, 180, 40), g: 170, r: rnd(.9, 1.7), life: rnd(.4, 1) })); chunks(x, y, 5, 80, '#3a2a22');
    }
    /* Đồng hồ riêng của bản đồ: chạy chậm lại rồi đứng hẳn lúc chuyển sang phim, hết phim thì chạy tiếp đúng chỗ cũ */
    let base = 0, ref = 0, rate = 1, cam = null; const tasks = new Set(), clock = () => base + (performance.now() - ref) * rate;
    const arm = q => { clearTimeout(q.id); if (rate) q.id = setTimeout(() => { tasks.delete(q); q.fn(); }, Math.max(0, (q.at - clock()) / rate)); }, later = (fn, ms) => { const q = { fn, at: clock() + ms }; tasks.add(q); arm(q); };
    const tempo = r => { base = clock(); ref = performance.now(); rate = r; tasks.forEach(arm); }, wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
    /* Máy quay: zoom vào chỗ sắp trúng (kèm quay chậm), hết phim thì lùi ra. Cửa sổ bị che thì khung hình không chạy, nên có hẹn giờ dự phòng */
    const DIVE = 700, SLOWED = DIVE * .56, ZOOM = 1.7;
    function move(c, out, end) { const m = cam = { x: c[0] * C + 10, y: c[1] * C + 10, out, t0: performance.now(), dur: out ? 950 : DIVE }; m.end = () => { if (cam !== m || m.over) return; m.over = true; clearTimeout(m.id); end(); }; m.id = setTimeout(m.end, m.dur + 160); host.parentElement.style.overflow = 'hidden'; tempo(out ? .4 : .56); wake(); }
    function level() { if (cam) clearTimeout(cam.id); cam = null; host.parentElement.style.overflow = ''; host.style.transform = ''; if (rate !== 1) tempo(1); }
    const side = p => (p[0] / W - .5) * 1.3;   // nổ bên nào loa bên đó to hơn
    function scope(x, y, r, n) {   // tâm ngắm tròn đỏ viền trắng, dùng chung cho mọi loại đạn
      for (const [c, w] of [['#fff', 3.6], ['#ff2d1f', 1.9]]) { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.arc(x, y, r, 0, 6.3); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { cx.moveTo(x + a * (r - n), y + b * (r - n)); cx.lineTo(x + a * (r + n), y + b * (r + n)); } cx.stroke(); }
    }
    function land1(q) {
      const nuke = q.art === 'nuke' || q.art === 'mega'; eye = q.e;
      if (q.mark) { q.mark.hit = clock(); sound.boom(false, side(q.e), 'bomb'); blast(q.e); q.cells.forEach(c => { if (busy === q.job) strike(c, false, true); }); return; }
      if (nuke) sound.nuke(); else sound.boom(q.big, side(q.e), q.art === 'bomb' ? 'bomb' : 'shell');
      if (nuke) mushroom(q.e, q.art === 'mega' ? 1.55 : 1); else if (q.art === 'meteor') impact(q.e); else if (q.big) fireball(q.e);
      q.cells.forEach((c, i) => later(() => { if (busy === q.job) strike(c, q.big); }, q.big ? 60 + Math.hypot(c[0] * C + 10 - q.e[0], c[1] * C + 10 - q.e[1]) * 9 : 0));   // sóng nổ lan từ tâm ra
    }
    function cries(k, bid) {   // lính vừa trúng đạn thì kêu
      const l = S.last; if (!l || !busy) return; const done = busy.cried = busy.cried || new Set(); let n = 0;
      for (const id of l.killed) { const u = S.units.find(x => x.id === id); if (!u || !u.cell || done.has(id) || (u.bid !== bid && M.key(u.cell) !== k)) continue;
        if (S.cfg.death !== 'cell' && u.bid !== bid) continue;
        done.add(id); const w = (bid ? .9 : .22) + n++ * .26; if (u.type === 'leader' && l.bonus && opt.loot) { const job = busy; later(() => { if (busy === job) opt.loot(l.bonus, u.cell, l.team, true); }, 900); } if (busy.quiet) continue; sound.scream(u.type === 'leader', w);
        parts.push({ t: 'text', x: u.cell[0] * C + 10, y: Math.min(H - 4, u.cell[1] * C + 34), vy: -5, life: 1.5, age: -w, s: u.type === 'leader' ? 'Á á á á!' : 'Á á!', c: '#fff', z: u.type === 'leader' ? 20 : 14 }); }
    }
    function strike(c, big, light) {
      if (!big) eye = [c[0] * C + 10, c[1] * C + 10];
      const k = M.key(c); if (!pend.has(k)) return; const hit = S.last && S.last.hits.some(x => M.key(x) === k), b = hit && M.at(S, c), was = b && R.hp(S, shown(b)) > 0;
      if (life) life.blast(c[0] * C + 10, c[1] * C + 10, big);
      pend.delete(k); boom(c[0] * C + 10, c[1] * C + 10, big, hit, big || light, S.last && light || (S.last.got || []).some(x => M.key(x.cell) === k));
      const g = S.last && (S.last.got || []).find(x => M.key(x.cell) === k);
      if (g) { sound.good(); parts.push({ t: 'ring', x: c[0] * C + 10, y: c[1] * C + 10, r: 60, life: .9, age: 0, c: '#ffd21f' }); if (opt.loot) { const job = busy; later(() => { if (busy === job) opt.loot(g.item, c, S.last.team, big); }, big ? 1500 : 350); } }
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
      const key = b.id + b.kind; if (tiles[key]) return tiles[key];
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
      else if (was < SHAKE) { shake = Math.max(shake, 5 + b.w * b.h * .5); skirt(b, 16 + 8 * (b.w + b.h), 26, 84, .85); const X = x + w / 2, Y = y + h / 2; eye = [X, Y]; punch = Math.max(punch, .006 + b.w * b.h * .002); parts.push({ t: 'wave', x: X, y: Y, r: Math.max(w, h) * 1.25, life: 1.3, age: 0 }, { t: 'light', x: X, y: Y, r: Math.max(w, h) * 1.6, life: 1.1, age: 0 }); chunks(X, Y, 5 + b.w * b.h * 1.6, 70, null); puffs(8 + b.w * b.h * 2, i => { const a = rnd(0, 6.3), v = rnd(18, 58); return { k: 3, x: X + Math.cos(a) * w * .3, y: Y + Math.sin(a) * h * .3, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .7 - 6, r: rnd(22, 36), life: rnd(1.6, 2.7), al: .85, age: -rnd(0, .25) }; }); add(8 + 4 * b.w * b.h, () => ({ t: 'spark', x: X + rnd(-w, w) * .4, y: Y + rnd(-h, h) * .4, ...spray(15, 80, 55), g: 90, r: rnd(.8, 1.6), life: rnd(.6, 1.5) })); add(2 * b.w * b.h, () => blob({ t: 'hot', age: -rnd(.2, 1.1), x: X + rnd(-w, w) * .36, y: Y + rnd(-h, h) * .36, vx: rnd(-10, 10), vy: rnd(-44, -14), wind: 8, r: rnd(6, 11), life: rnd(.8, 1.6), c: SOOT })); add(3 * b.w * b.h, () => blob({ t: 'smoke', age: -rnd(.3, 1.2), x: x + rnd(8, w - 8), y: y + rnd(8, h - 8), vx: rnd(-8, 10), vy: rnd(-38, -14), wind: 8, r: rnd(8, 14), life: rnd(1.5, 2.8), c: Math.random() < .6 ? DUST : SOOT, a: .65 })); }
      const jx = rnd(-1.5, 1.5) * k, jy = rnd(-1.2, 1.2) * k;
      for (const s of f.shards) {
        const t = (f.age - s.d) / DROP; if (t >= 1) { if (!s.hit) { s.hit = true; add(1, () => blob({ t: 'smoke', x: x + s.mx + s.dx, y: y + s.my + s.dy, vx: rnd(-14, 14), vy: rnd(-16, 0), r: rnd(4, 8), life: rnd(.7, 1.5), c: DUST, a: .6 })); add(2, () => ({ t: 'bit', x: x + s.mx, y: y + s.my, ...spray(14, 52, 34), g: 190, r: rnd(.8, 2.2), rot: rnd(0, 6), life: rnd(.4, .8), c: ['#c9bda6', '#8b6f55', '#4a3b32', b.team === 'a' ? '#123f9e' : '#941616'][Math.floor(rnd(0, 4))] })); } continue; }
        live = true; const u = Math.max(0, t), e = u * u, z = 1 - (1 - s.z) * e;
        cx.save(); cx.globalAlpha = u > .8 ? (1 - u) * 5 : 1; cx.translate(x + s.mx + (u ? s.dx * u : jx), y + s.my + (u ? s.dy * e : jy)); cx.rotate(s.r * e); cx.scale(z, z); cx.translate(-s.mx, -s.my);
        cx.beginPath(); s.p.forEach((q, i) => { const X = q[0] + (u ? 0 : Math.sign(q[0] - s.mx) * .35), Y = q[1] + (u ? 0 : Math.sign(q[1] - s.my) * .35); i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }); cx.closePath();
        if (u) { cx.fillStyle = 'rgba(12,9,7,.55)'; cx.translate(2.4 * (1 - e), 3 * (1 - e)); cx.fill(); cx.translate(-2.4 * (1 - e), -3 * (1 - e)); }   // bề dày của mảng vỡ
        cx.clip(); cx.drawImage(img, 0, 0, w, h); if (u) { cx.fillStyle = `rgba(28,20,15,${.5 * e})`; cx.fillRect(0, 0, w, h); } cx.restore();
      }
      if (f.age < SHAKE + .12) { cx.save(); cx.translate(x + jx, y + jy); cx.lineJoin = 'round'; for (const [col, lw] of [[`rgba(255,120,20,${.55 * k})`, 4.6], ['#120c09', 1.8], [`rgba(255,214,110,${.9 * k})`, .6]]) { cx.strokeStyle = col; for (const q of f.cracks) { const n = Math.ceil(q.length * k); cx.lineWidth = lw * (.35 + .65 * k); cx.beginPath(); q.slice(0, n).forEach((p, i) => i ? cx.lineTo(...p) : cx.moveTo(...p)); cx.stroke(); } } cx.restore(); glow(x + w / 2, y + h / 2, Math.max(w, h) * .75, .5 * k); }   // lửa hắt ra từ khe nứt
      return live;
    }
    /* Hình viên đạn, đầu hướng về +x. L: nửa chiều dài, w: nửa bề ngang, fl: độ dài lửa đuôi (0 là không có động cơ) */
    const ART = {
      shell: { L: 7, w: 3.3, fl: 0, sp: .72 }, rocket: { L: 11, w: 3.1, fl: 1, sp: 1, tail: 20 }, twin: { L: 13.5, w: 3.6, fl: 1.15, sp: 1, tail: 26 }, cruise: { L: 16, w: 3.8, fl: 1, sp: 1.05, tail: 28 },
      heavy: { L: 21, w: 6, fl: 1.25, sp: 1, tail: 44 }, bomb: { L: 9, w: 4.4, fl: 0, sp: 1 }, nuke: { L: 17, w: 9, fl: .8, sp: 1.15, tail: 40 }, mega: { L: 23, w: 12, fl: 0, sp: 1 },
      meteor: { L: 13, w: 11, fl: 0, sp: 1, tail: 62, hug: 1.9, heat: 1.35 },
    };
    const steel = (w, a, b, c) => { const g = cx.createLinearGradient(0, -w, 0, w); g.addColorStop(0, a); g.addColorStop(.5, b); g.addColorStop(1, c); return g; };
    const poly = (p, f) => { cx.fillStyle = f; cx.beginPath(); p.forEach((q, i) => i ? cx.lineTo(...q) : cx.moveTo(...q)); cx.closePath(); cx.fill(); cx.stroke(); };
    const art = {}; for (const [skin, SP] of [['', CTC.SPRITES], ['tet', CTC.PHAO]]) if (SP) { const sheet = new Image(); sheet.onload = () => {   // viền đậm quanh viên đạn và màu tươi hơn, làm sẵn một lần
      const w = sheet.naturalWidth, h = sheet.naturalHeight, mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, [ink, a] = mk(), [out, b] = mk();
      a.drawImage(sheet, 0, 0); a.globalCompositeOperation = 'source-in'; a.fillStyle = '#10141c'; a.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++) b.drawImage(ink, Math.cos(i * Math.PI / 8) * 2.6, Math.sin(i * Math.PI / 8) * 2.6); b.filter = 'saturate(1.35) contrast(1.12)'; b.drawImage(sheet, 0, 0); art[skin] = { ...SP, img: out };
    }; sheet.src = SP.src; }   // hình đạn 3D chụp sẵn (tools/dan.js); chưa nạp xong thì dùng hình vẽ bên dưới
    function sprite(q, x, y, a, z) {
      const A = ART[q.art], { L, w } = A, [hot, dark] = q.c; cx.save(); cx.translate(x, y); cx.rotate(a); cx.scale(z, z); cx.strokeStyle = '#14181f'; cx.lineWidth = .9; cx.lineJoin = 'round';
      const both = f => { f(1); cx.scale(1, -1); f(-1); cx.scale(1, -1); };
      const jet = (X, Y, r, len) => { const g = cx.createLinearGradient(X - len, 0, X, 0); g.addColorStop(0, 'rgba(255,80,0,0)'); g.addColorStop(.45, 'rgba(255,120,20,.9)'); g.addColorStop(.8, '#ffd667'); g.addColorStop(1, '#fffbe6'); cx.fillStyle = g; cx.beginPath(); cx.moveTo(X, Y - r); cx.quadraticCurveTo(X - len * .4, Y - r * 1.15, X - len, Y); cx.quadraticCurveTo(X - len * .4, Y + r * 1.15, X, Y + r); cx.fill(); };
      const tube = (fill, nose, tip) => {   // thân ống, mũi nhọn
        cx.fillStyle = fill; cx.beginPath(); cx.moveTo(-L, -w); cx.lineTo(L * tip, -w); cx.quadraticCurveTo(L * .85, -w * .75, L, 0); cx.quadraticCurveTo(L * .85, w * .75, L * tip, w); cx.lineTo(-L, w); cx.closePath(); cx.fill(); cx.stroke();
        cx.fillStyle = nose; cx.beginPath(); cx.moveTo(L * tip, -w); cx.quadraticCurveTo(L * .85, -w * .75, L, 0); cx.quadraticCurveTo(L * .85, w * .75, L * tip, w); cx.closePath(); cx.fill();
      };
      const SP = tet() && art.tet || art[''], tt = SP && SP === art.tet, at = SP ? SP.ids.indexOf(q.id) : -1;
      if (at >= 0) {
        const n = at + (q.team === 'b' ? SP.ids.length : 0), [len, wide] = SP.fit[q.id], sky = q.art === 'meteor', k = (sky ? w * (tt ? 3.1 : 2.5) : L * (tt ? A.fl && len > 3.2 ? 3.1 : 2.6 : 2.35)) / len, W2 = wide * k, H2 = W2 * SP.h / SP.w; if (sky) cx.rotate(clock() / 260 + q.seed);
        if (A.fl) { jet(tt ? -k * (1.22 - (len > 3.2 ? .22 : 0)) : -L * 1.02, 0, w * .75, L * A.fl * rnd(1, 1.6)); if (q.art === 'heavy' && !tt) both(() => jet(-L * .95, w * 1.35, w * .3, L * rnd(.5, .8))); }
        cx.imageSmoothingQuality = 'high'; cx.drawImage(SP.img, n % SP.cols * SP.w, Math.floor(n / SP.cols) * SP.h, SP.w, SP.h, -W2 / 2, -H2 / 2, W2, H2); cx.restore(); return;
      }
      if (q.art === 'meteor') {   // tảng đá nứt nẻ rực lửa, vừa bay vừa xoay
        cx.rotate(clock() / 260 + q.seed); const R0 = M.rng(Math.floor(q.seed * 99)), pts = Array.from({ length: 11 }, (_, i) => { const a2 = i / 11 * 6.283, d = w * (.78 + R0() * .4); return [Math.cos(a2) * d, Math.sin(a2) * d]; });
        const g = cx.createRadialGradient(w * .3, 0, 1, 0, 0, w * 1.2); g.addColorStop(0, '#8a5a3c'); g.addColorStop(.6, '#4a3026'); g.addColorStop(1, '#ff7a1a'); poly(pts, g);
        cx.lineCap = 'round'; for (const [c, w2] of [['#ff6a10', 2.2], ['#ffe08a', .8]]) { cx.strokeStyle = c; cx.lineWidth = w2; cx.beginPath(); for (let i = 0; i < 11; i += 2) { cx.moveTo(pts[i][0] * .12, pts[i][1] * .12); cx.lineTo(pts[i][0] * .5 + pts[(i + 3) % 11][0] * .12, pts[i][1] * .5); cx.lineTo(pts[i][0] * .86, pts[i][1] * .86); } cx.stroke(); }
        cx.restore(); return;
      }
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
        const n = q.art !== 'bomb', fat = n ? 1 : .9; both(() => poly([[-L * .45, w * .55], [-L * .95, w * 1.05], [-L * 1.3, w * 1.05], [-L * 1.2, w * .3], [-L * .6, w * .2]], n ? dark : '#39452c'));
        cx.fillStyle = steel(w, n ? '#e6ebf1' : '#8fa06a', n ? '#9aa6b5' : '#58673c', n ? '#454f5e' : '#28311b'); cx.beginPath(); cx.moveTo(-L, -w * .28); cx.bezierCurveTo(-L * .5, -w * 1.25, L * .55 * fat, -w * 1.35, L, 0); cx.bezierCurveTo(L * .55 * fat, w * 1.35, -L * .5, w * 1.25, -L, w * .28); cx.closePath(); cx.fill(); cx.stroke();
        cx.fillStyle = '#14181f'; cx.fillRect(-L * 1.3, -w * .16, L * .5, w * .32);
        if (n) { cx.fillStyle = '#ffd21f'; cx.beginPath(); cx.arc(L * .08, 0, w * .66, 0, 6.3); cx.fill(); cx.stroke(); cx.fillStyle = '#14181f'; for (let i = 0; i < 3; i++) { const t = i * 2.094; cx.beginPath(); cx.moveTo(L * .08, 0); cx.arc(L * .08, 0, w * .54, t - .52, t + .52); cx.fill(); } cx.fillStyle = '#ffd21f'; cx.beginPath(); cx.arc(L * .08, 0, w * .17, 0, 6.3); cx.fill(); cx.fillStyle = hot; cx.beginPath(); cx.arc(L * .86, 0, w * .2, 0, 6.3); cx.fill(); }
        else { cx.strokeStyle = '#ffd21f'; cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(L * .5, -w * .78); cx.quadraticCurveTo(L * .62, 0, L * .5, w * .78); cx.stroke(); cx.fillStyle = hot; cx.beginPath(); cx.arc(L * .9, 0, 1.5, 0, 6.3); cx.fill(); }
      }
      cx.restore();
    }
    const grad = (y, stops) => { const g = cx.createLinearGradient(0, -y, 0, y); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; };
    const path = (d, f, st) => { const p = new Path2D(d); if (f) { cx.fillStyle = f; cx.fill(p); } if (st) { cx.strokeStyle = st; cx.stroke(p); } };
    function chopperBody(c, flat) {   // trực thăng vũ trang, đầu hướng +x
      const f = x => flat || x; cx.lineWidth = 1.1; const k = flat ? null : '#14181f';
      path('M-14-3.6L-62-1.7V1.7L-14 3.6z', f(grad(3.6, [c[0], c[1]])), k); path('M-60-1L-69-11h6l8 10zM-60 1L-69 11h6l8-10z', f(c[1]), k);
      path('M-4-19h11l5 19-5 19h-11l-3-19z', f(grad(19, ['#6b7686', '#3a4350', '#2b323d'])), k);
      for (const s of [-1, 1]) { path(`M-7 ${s * 15 - 3}h19q4 3 0 6h-19z`, f('#4b5563'), k); if (!flat) for (let i = 0; i < 3; i++) path(`M12.5 ${s * 15 - 2 + i * 2}h2`, null, '#ffd21f'); }
      path('M-22-7Q-18-11-4-11.5H12Q30-10 34 0Q30 10 12 11.5H-4Q-18 11-22 7z', f(grad(11, [c[0], c[0], c[1]])), k);
      if (flat) return; path('M13-8.6Q26-8 30.5 0Q26 8 13 8.6Q17 0 13-8.6z', grad(8, ['#e9fbff', '#7cc7ea', '#2a6f96']), k); path('M21.5-7.5V7.5', null, '#14181f'); path('M15-6.5Q22-6.4 26-3', null, 'rgba(255,255,255,.9)');
      path('M-16-5h16v10h-16z', '#2b323d', k); path('M-14-3h5v2.4h-5zM-14 .6h5v2.4h-5z', '#ff9a3c'); path('M3-11.3h4V11.3h-4z', '#fff'); path('M-46-2.2h5v4.4h-5z', '#fff');
    }
    function jetBody(c, flat) {   // máy bay ném bom bốn động cơ
      const k = flat ? null : '#14181f', f = x => flat || x; cx.lineWidth = 1.3;
      for (const s of [-1, 1]) for (const [x, y] of [[4, 30], [-10, 54]]) { path(`M${x} ${s * y - 4}h17q4 4 0 8h-17z`, f(grad(60, ['#9aa6b5', '#5a6676', '#39424f'])), k); }
      path('M22-7L-26-84h-15L-14-7zM22 7L-26 84h-15L-14 7z', f(grad(84, ['#c3ccd8', '#8894a5', '#5f6b7b'])), k); path('M-62-5L-82-31h-11L-82-5zM-62 5L-82 31h-11L-82 5z', f('#7b8798'), k);
      path('M-88-3Q-60-8.5-20-9H42Q66-8 74 0Q66 8 42 9H-20Q-60 8.5-88 3z', f(grad(9, ['#eef2f6', '#a9b5c3', '#5c6878'])), k);
      if (flat) return; path('M-92-1.5H-60V1.5H-92z', c[0], k); path('M54-6Q64-5 67 0Q64 5 54 6Q57 0 54-6z', grad(6, ['#dff6ff', '#5fb3d9', '#1f5877']), k); path('M-24-65l-9-14h-8l8 14zM-24 65l-9 14h-8l8-14z', c[0], k); path('M26-9h5V9h-5z', c[0]); path('M-14-4.5H20V4.5H-14z', 'rgba(20,24,31,.35)', k);
    }
    function plane(now, dt) {
      const h = heli, t = (now - h.t0) / h.dur; if (t > 1) { heli = null; return; } if (t < 0) return;
      const jet = h.kind === 'jet', x = h.x0 + (h.x1 - h.x0) * t, y = h.y + (jet ? 0 : Math.sin(now / 420) * 3), z = jet ? 1.15 : 1.3, tilt = jet ? 0 : .06 + Math.sin(now / 600) * .02, d = jet ? [34, 58] : [16, 32];
      if (!jet && now - h.snd > 85) { h.snd = now; sound.chop(); }
      if (jet) push(x, y, 40, 900 * dt, 0); else push(x + 6, y + 12, 52, 60 * dt, 90 * dt, 26 * dt);
      const body = jet ? jetBody : chopperBody, pt = (a, b) => [x + (a * Math.cos(tilt) - b * Math.sin(tilt)) * z, y + (a * Math.sin(tilt) + b * Math.cos(tilt)) * z];
      cx.save(); cx.translate(x + d[0], y + d[1]); cx.rotate(tilt); cx.scale(z * .92, z * .92); cx.globalAlpha = jet ? .26 : .3; body(h.c, '#050b16'); if (!jet) { cx.globalAlpha = .12; cx.beginPath(); cx.arc(2, 0, 46, 0, 6.3); cx.fill(); } cx.restore();
      if (jet) { for (const [a, b] of [[2, 30], [2, -30], [-12, 54], [-12, -54]]) { const p = pt(a, b); glow(p[0] - 5, p[1], 15 + rnd(0, 4), .9); if (Math.random() < .75) parts.push(blob({ t: 'smoke', x: p[0] - 14, y: p[1], vx: rnd(-9, -2), vy: rnd(-2, 2), r: rnd(3, 5), life: rnd(1, 2), age: 0, c: '238,242,248', a: .5 })); } }
      else if (Math.random() < .5) { const a = rnd(0, 6.3); parts.push(blob({ t: 'smoke', x: x + 14 + Math.cos(a) * 26, y: y + 30 + Math.sin(a) * 14, vx: Math.cos(a) * rnd(30, 60), vy: Math.sin(a) * rnd(18, 36), r: rnd(4, 8), life: rnd(.5, 1), age: 0, c: DUST, a: .32 })); }   // gió cánh quạt thổi bụi
      cx.save(); cx.translate(x, y); cx.rotate(tilt); cx.scale(z, z); body(h.c);
      if (!jet) {
        cx.save(); cx.translate(-66, 0); cx.fillStyle = 'rgba(230,240,250,.35)'; cx.beginPath(); cx.ellipse(0, -4, 9, 2.4, 0, 0, 6.3); cx.fill(); cx.restore();
        cx.translate(2, 0); const g = cx.createRadialGradient(0, 0, 6, 0, 0, 48); g.addColorStop(0, 'rgba(230,240,250,.05)'); g.addColorStop(.8, 'rgba(230,240,250,.22)'); g.addColorStop(1, 'rgba(230,240,250,.42)'); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, 48, 0, 6.3); cx.fill();
        cx.rotate(now / 46); for (let i = 0; i < 4; i++) { cx.rotate(Math.PI / 2); for (let j = 0; j < 5; j++) { cx.fillStyle = `rgba(20,24,31,${.5 - j * .1})`; cx.beginPath(); cx.moveTo(0, 0); cx.arc(0, 0, 48, -j * .1 - .1, -j * .1); cx.fill(); } cx.fillStyle = '#ffd21f'; cx.fillRect(43, -1.6, 4, 2.4); }
        cx.fillStyle = '#2b323d'; cx.strokeStyle = '#14181f'; cx.beginPath(); cx.arc(0, 0, 5, 0, 6.3); cx.fill(); cx.stroke(); cx.fillStyle = '#c9d1dc'; cx.beginPath(); cx.arc(-1, -1, 2, 0, 6.3); cx.fill();
      }
      cx.restore();
      if (now % 700 < 170) for (const [a, b] of jet ? [[-32, -82], [-32, 82]] : [[4, -18], [-62, 0]]) glow(...pt(a, b), 13, 1);   // đèn hiệu nháy
    }
    function frame(now) {
      if (!rate) { raf = 0; return; } const real = now; now = Math.max(prev, base + (real - ref) * rate); let zoom = 1;
      if (cam) { const u = Math.max(0, Math.min(1, (real - cam.t0) / cam.dur)), e = u * u * (3 - 2 * u); zoom = 1 + ZOOM * (cam.out ? 1 - e : e * e * .35 + e * .65); tempo(cam.out ? .4 + .6 * Math.min(1, u * 1.7) : 1 - .88 * e); if (u >= 1) queueMicrotask(cam.end); }
      cx = ground2; cx.globalAlpha = 1; snap(now);
      if (py) py.q = Q * (low ? .55 : 1); const act = heli || py && py.live() && !(burn.length && py.size() < 260 && !busy) || gas.length || falls.length || rockets.length || shake > .2; if (!act && now - prev < 30) { raf = requestAnimationFrame(frame); return; }   // chỉ còn đám cháy thì vẽ thưa cho nhẹ máy
      const dt = Math.min(.05, (now - prev) / 1000 || .016); prev = now; const k = size();
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
      if (act) { slow += ((now - last0) - slow) * .06; Q = Math.max(.4, Math.min(1, Q + (slow > 30 ? -.02 : slow < 21 ? .01 : 0))); if (slow > 38 && !CTC.fxForce) { if (!low) { low = true; slow = 25; } else if (fx && slow > 45) { fx.kill(); fx = null; } } } else slow = Math.min(slow, 25); last0 = now;   // máy yếu thì tự bớt hạt
      punch *= Math.pow(.004, dt); hell += ((busy && busy.hell ? 1 : 0) - hell) * Math.min(1, dt * 2.5); tops = [];
      shake *= Math.pow(.02, dt); const sx = shake > .2 ? rnd(-shake, shake) : 0, sy = shake > .2 ? rnd(-shake, shake) : 0;
      const eye1 = cam ? [cam.x, cam.y] : eye; host.style.transformOrigin = punch > .001 || cam ? `${((eye1[0] + PX) / (W + PX) * 100).toFixed(1)}% ${((eye1[1] + PY) / (H + PY) * 100).toFixed(1)}%` : '';
      host.style.transform = shake > .2 || punch > .001 || cam ? `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(${((1 + (calm ? 0 : punch)) * zoom).toFixed(4)})` : '';
      cx.setTransform(k, 0, 0, k, PX * k, PY * k);
      for (const p of parts) if (p.age >= 0) { const u = p.age / p.life; if (p.t === 'light') glow(p.x, p.y, p.r * (.75 + .25 * u), (1 - u) * (1 - u) * .75 * rnd(.88, 1) * (fx ? .45 : 1)); else if (p.t === 'wave' && u < 1) { const r = p.r * (1 - Math.pow(1 - u, 2.4)), g = cx.createRadialGradient(p.x, p.y, r * .55, p.x, p.y, r); g.addColorStop(0, `rgba(${DUST},0)`); g.addColorStop(.75, `rgba(${DUST},${.5 * (1 - u)})`); g.addColorStop(.93, `rgba(255,240,214,${.6 * (1 - u)})`); g.addColorStop(1, `rgba(${DUST},0)`); cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, r, 0, 6.3); cx.fill(); } }
      for (const [x, y, hot] of burn) if (hot) glow(x, y - 4, 27 + rnd(-2, 2), (.44 + rnd(-.05, .05)) * (fx ? .4 : 1));
      for (const q of rockets) {   // tâm ngắm trên ô sắp trúng
        if (q.mark) continue;
        if (q.late && now < q.t0 - 200) continue;
        const p = .5 + .5 * Math.sin(now / 90), r = (q.art === 'mega' ? 54 : q.art === 'meteor' ? 18 : q.big ? 26 : 8.5) + p * 2;
        scope(q.e[0], q.e[1], r, 4);
      }
      for (const q of rockets) if (q.pad && now > q.t0 - 350) {   // bệ phóng dã chiến
        const [x, y] = q.s, r = q.big ? 9 : 7; cx.fillStyle = 'rgba(8,16,28,.35)'; cx.beginPath(); cx.arc(x + 1.5, y + 2, r, 0, 6.3); cx.fill();
        cx.fillStyle = '#3a4350'; cx.strokeStyle = '#fff'; cx.lineWidth = 1.2; cx.beginPath(); cx.arc(x, y, r, 0, 6.3); cx.fill(); cx.stroke(); cx.fillStyle = q.c[0]; cx.beginPath(); cx.arc(x, y, r * .45, 0, 6.3); cx.fill();
      }
      cx.lineCap = 'round';
      for (const q of rockets) {
        const t = (now - q.t0) / q.dur; if (t < 0) continue;
        if (!q.fired) { q.fired = true; if (q.mark) { if (Math.random() < .5) sound.whistle(q.dur / 1000); } else if (q.art === 'meteor') sound.roar(q.dur / 1000); else if (q.art === 'bomb' || q.art === 'mega') sound.whistle(q.dur / 1000, q.art === 'mega'); else { sound.launch(q.big); if (tet()) sound.whee(Math.min(1.3, q.dur / 1000)); } if (q.pad) { if (q.art === 'shell') parts.push({ t: 'flash', x: q.s[0], y: q.s[1], r: 24, life: .18, age: 0 }); add(q.big ? 14 : 8, () => blob({ t: 'smoke', x: q.s[0], y: q.s[1], vx: rnd(-30, 30), vy: rnd(-18, 12), r: rnd(4, 8), life: rnd(.7, 1.4), c: '226,222,216', a: .7 })); } }
        if (t >= 1) { q.done = true; land1(q); continue; }
        const e = t * t * (3 - 2 * t) * .45 + t * .55, [x, y] = at(q, e), [x2, y2] = at(q, Math.min(1, e + .01)), up = Math.sin(Math.PI * e), A = ART[q.art], sky = q.art === 'meteor', fall = q.art === 'bomb' || q.art === 'mega', z = sky ? 1.9 - e * .9 : fall ? (q.art === 'mega' ? 2 - e * 1.15 : 1.9 - e * 1.05) : 1 + up * .55;
        if (A.fl) glow(x, y, (q.big ? 52 : 30) * z, .55);
        q.now = [x, y, Math.atan2(y2 - y, x2 - x), z]; if (q.mark) { cx.fillStyle = `rgba(8,16,28,${(.12 + e * .3).toFixed(2)})`; cx.beginPath(); cx.ellipse(q.e[0] + (1 - e) * 30, q.e[1] + (1 - e) * 12, 9 - e * 3, 4 - e, 0, 0, 6.3); cx.fill(); tops.push([q, x, y, q.now[2], z]); continue; }
        // đường bay còn lại (đứt) và vệt lửa phía sau
        if (!sky) cx.setLineDash([5, 5]); cx.strokeStyle = sky ? 'rgba(255,150,60,0)' : 'rgba(255,255,255,.75)'; cx.lineWidth = 1.3; cx.beginPath(); for (let i = 0; i <= 24; i++) { const p = at(q, e + (1 - e) * i / 24); i ? cx.lineTo(...p) : cx.moveTo(...p); } cx.stroke(); cx.setLineDash([]);
        const from = Math.max(0, e - .42), n = 18;
        if (A.fl || (sky && !fx)) for (let i = 0; i < n; i++) { const u = i / n, a = at(q, from + (e - from) * u), b = at(q, from + (e - from) * (i + 1) / n); for (const [w, c] of [[q.big ? 11 : 6.5, `rgba(255,96,16,${u * .55})`], [q.big ? 5 : 2.8, `rgba(255,236,150,${u * .95})`]]) { cx.strokeStyle = c; cx.lineWidth = w * (.3 + u * .7); cx.beginPath(); cx.moveTo(...a); cx.lineTo(...b); cx.stroke(); } }
        const g = [q.s[0] + (q.e[0] - q.s[0]) * e, q.s[1] + (q.e[1] - q.s[1]) * e];
        if (fall || sky) { const r = (q.art === 'mega' ? 26 : sky ? 15 : 8) * (.35 + .65 * e); cx.fillStyle = `rgba(6,10,20,${.12 + .42 * e})`; cx.beginPath(); cx.ellipse(q.e[0], q.e[1], r, r * .8, 0, 0, 6.3); cx.fill(); }   // bóng bom đậm và rõ dần khi sắp chạm đất
        else { cx.fillStyle = 'rgba(8,16,28,.34)'; cx.beginPath(); cx.ellipse(g[0], g[1], q.big ? 15 : 8, q.big ? 6 : 3.4, 0, 0, 6.3); cx.fill(); }
        if (Math.random() < dt * (A.fl || sky ? 55 : q.pad ? 22 : 0)) { const b = at(q, Math.max(0, e - .05)); parts.push(blob({ t: 'smoke', x: b[0], y: b[1], vx: rnd(-4, 4), vy: rnd(-5, 2), wind: 3, r: rnd(2.4, 4) * (q.big ? 1.9 : 1) * (A.fl ? 1 : .6), life: rnd(.7, 1.5), age: 0, c: '232,228,222', a: .6 })); }
        tops.push([q, x, y, Math.atan2(y2 - y, x2 - x) + (q.art === 'bomb' ? Math.sin(now / 70 + q.e[0]) * .16 * (1 - e) : 0), z]);
        if (fall) for (let i = 1; i < 4; i++) { const b = at(q, Math.max(0, e - i * .05)), w = ART[q.art].w * z; cx.strokeStyle = `rgba(255,255,255,${.34 - i * .09})`; cx.lineWidth = 1; for (const s of [-1, 1]) { cx.beginPath(); cx.moveTo(b[0] + s * w, b[1] - 4); cx.lineTo(b[0] + s * w * .8, b[1] - 13 * z); cx.stroke(); } }
      }
      rockets = rockets.filter(q => !q.done);
      falls = falls.filter(f => crumble(f, dt));
      fires(dt); if (py) py.ground(cx, dt); const top = { chunk: .5, flame: 1, core: 1.2, spark: 1.4, flash: 1.5, ash: 1.6, white: 2, text: 3 }; parts.sort((a, b) => (top[a.t] || 0) - (top[b.t] || 0));
      for (const p of parts) {
        p.age += dt; const u = p.age / p.life; if (u >= 1 || u < 0) continue;
        p.vy = (p.vy || 0) + (p.g || 0) * dt; p.x += (p.vx || 0) * dt; p.y += p.vy * dt; if (p.t === 'smoke' || p.t === 'hot' || p.t === 'core') { p.vx += (p.wind || 0) * dt; p.vx *= 1 - 1.8 * dt; p.vy *= 1 - 1.4 * dt; p.rot += (p.curl || p.spin) * dt; }
        if (fx && (p.t === 'smoke' || p.t === 'hot')) { pour(p); p.age = p.life; continue; }
        cx.globalAlpha = 1;
        if (p.t === 'flash') { const g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, `rgba(255,255,240,${1 - u})`); g.addColorStop(1, 'rgba(255,170,40,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3); cx.fill(); }
        else if (p.t === 'ring') { cx.globalAlpha = 1 - u; cx.strokeStyle = p.c; cx.lineWidth = 4 * (1 - u) + .5; cx.beginPath(); cx.arc(p.x, p.y, p.r * Math.sqrt(u), 0, 6.3); cx.stroke(); }
        else if (p.t === 'light' || p.t === 'wave') continue;
        else if (p.t === 'core') { cx.globalCompositeOperation = 'lighter'; cloud(HEAT[u < .5 ? 0 : 1], p.v, p.x, p.y, p.r * (.7 + u * .6), .8 * (1 - u), p.rot); cx.globalCompositeOperation = 'source-over'; }
        else if (p.t === 'ash') { cx.globalAlpha = .7 * Math.min(1, u * 6) * (1 - u); cx.fillStyle = u < .3 ? '#ffb45a' : '#d8d2cb'; cx.fillRect(p.x + Math.sin(p.sw + p.age * 2) * 4, p.y, p.r * 1.6, p.r); }
        else if (p.t === 'chunk') {   // mảnh văng có độ cao, bóng trên đất và vệt khói
          p.vh -= 190 * dt; p.h += p.vh * dt; if (p.h < 0) { p.h = 0; if (p.vh < -45) { p.vh *= -.32; p.vx *= .5; p.vy *= .5; add(1, () => blob({ t: 'smoke', x: p.x, y: p.y, vx: 0, vy: -4, r: rnd(2, 4), life: .7, c: DUST, a: .5 })); } else { p.vh = p.vx = p.vy = p.spin = 0; if (p.age < 2.2) p.age = 2.2; } }
          const fly = p.h > 0; p.rot += p.spin * dt; if (fly && Math.random() < dt * 26 * Q) parts.push(blob({ t: p.hot ? 'hot' : 'smoke', x: p.x, y: p.y - p.h, vx: 0, vy: -3, r: p.r * rnd(.7, 1.1), life: rnd(.4, .9), age: 0, c: SOOT, a: .45 }));
          cx.globalAlpha = .35; cx.fillStyle = '#070b14'; cx.beginPath(); cx.ellipse(p.x, p.y, p.r * 1.2, p.r * .7, 0, 0, 6.3); cx.fill(); cx.globalAlpha = Math.min(1, (p.life - p.age) * 2);
          const z = 1 + p.h / 60; cx.save(); cx.translate(p.x, p.y - p.h); cx.rotate(p.rot); cx.scale(z, z); cx.fillStyle = p.c; cx.beginPath(); cx.moveTo(-p.r, -p.r * .5); cx.lineTo(p.r * .4, -p.r); cx.lineTo(p.r, p.r * .3); cx.lineTo(-p.r * .3, p.r * .9); cx.closePath(); cx.fill(); cx.fillStyle = 'rgba(255,255,255,.22)'; cx.fillRect(-p.r * .5, -p.r * .6, p.r, p.r * .5); cx.restore(); if (p.hot && fly) glow(p.x, p.y - p.h, p.r * 5, .55);
        }
        else if (p.t === 'white') { cx.globalAlpha = .6 * (1 - u) * (1 - u); cx.fillStyle = '#fffdf2'; cx.fillRect(-PX, -PY, W + PX, H + PY); }
        else if (p.t === 'flame') { const s = u * 4, i = Math.floor(s), r = p.r * (1.05 - u * .6), a = Math.min(1, u * 8) * (1 - u * u); const sw = Math.sin(p.rot + p.age * 9) * .3; cloud(HEAT[Math.min(4, i + 1)], p.v, p.x, p.y, r * 1.15, a, sw, 1.6); if (u < .6) cloud(HEAT[0], p.v, p.x, p.y + r * .3, r * .55, a * (1 - u / .6), sw, 1.4); }
        else if (p.t === 'hot') {   // lửa nguội dần thành khói
          const r = p.r * (.55 + .95 * Math.sqrt(u)), h = u / .42, i = Math.min(4, Math.floor(h * 4.2));
          cloud(p.c, p.v, p.x, p.y, r, .72 * Math.min(1, h) * (1 - u), p.rot); if (h < 1) { cloud(HEAT[Math.min(4, i + 1)], p.v, p.x, p.y, r * 1.05, (1 - h * h) * .95, p.rot); if (h < .55) cloud(HEAT[0], p.v, p.x, p.y, r * .6, 1 - h / .55, p.rot); }
        }
        else if (p.t === 'smoke') cloud(p.c, p.v || 0, p.x, p.y, p.r * (.6 + 1.3 * Math.sqrt(u)), (p.a || .55) * Math.min(1, u * 7) * (1 - u), p.rot || 0);
        else if (p.t === 'spark') { cx.globalAlpha = 1 - u * u; cx.strokeStyle = u < .5 ? '#ffe9a0' : '#ff9a3c'; cx.lineWidth = p.r; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * .045, p.y - p.vy * .045); cx.stroke(); }
        else if (p.t === 'bit') { cx.fillStyle = p.c; cx.globalAlpha = 1 - u * u; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot + p.age * 9); cx.fillRect(-p.r, -p.r * .7, p.r * 2, p.r * 1.4); cx.restore(); }
      }
      shine(now, dt); cx = sky2; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, tv.width, tv.height); cx.setTransform(k, 0, 0, k, PX * k, PY * k); cx.lineCap = 'round';
      if (py) py.sky(cx, dt); cx.globalAlpha = 1; for (const q of tops) { if (tet() && Math.random() < dt * 60) { const L = ART[q[0].art].L * q[4]; py.trail(q[1] - Math.cos(q[3]) * L, q[2] - Math.sin(q[3]) * L, q[3], q[0].big ? 1.5 : 1); } sprite(...q); } if (heli) { if (heli.kind === 'heli' && tet()) { const h = heli, t = (now - h.t0) / h.dur; if (t >= 0 && t <= 1) CTC.Pyro.banner(cx, h.x0 + (h.x1 - h.x0) * t - 84, h.y + Math.sin(now / 420) * 3, now); } plane(now, dt); }   // đạn vẽ trên cùng, khói và ánh sáng không phủ mờ được
      if (busy && busy.marks) busy.marks.list.forEach((m, i) => {   // bom rải: tâm ngắm lần lượt khóa vào từng ô, trúng rồi thì tắt
        const u = Math.min(1, (now - busy.marks.t0 - i * 14) / 260); if (u <= 0 || m.hit) return; cx.globalAlpha = u; scope(m.x, m.y, 7.6 + (.5 + .5 * Math.sin(now / 90 + i)) * 1.6 + (1 - u) * 16, 3.2);
      });
      for (const p of parts) if (p.t === 'text' && p.age >= 0 && p.age < p.life) { const u = p.age / p.life; cx.globalAlpha = Math.min(1, 2.4 * (1 - u)); const z = p.z * (1 + .5 * Math.max(0, 1 - p.age * 7)); cx.font = `800 ${z}px "Saira Condensed","Arial Narrow",sans-serif`; cx.textAlign = 'center'; cx.lineWidth = 4; cx.lineJoin = 'round'; cx.strokeStyle = '#14181f'; cx.strokeText(p.s, p.x, p.y); cx.fillStyle = p.c; cx.fillText(p.s, p.x, p.y); }
      cx.globalAlpha = 1; cx.textAlign = 'center';   // số máu luôn nằm trên lửa và khói
      if (!pend.size) for (const [x, y, t] of tags) { cx.fillStyle = '#14181f'; cx.beginPath(); cx.roundRect(x, y, 24, 11, 3); cx.fill(); cx.font = '700 8px "Be Vietnam Pro",sans-serif'; cx.fillStyle = '#fff'; cx.fillText(t, x + 12, y + 8.5); }
      cx = ground2; parts = parts.filter(p => p.age < p.life);
      if (heli || busy || cam || fx || py && py.size() || gas.length || falls.length || rockets.length || parts.length || (burn.length && !calm) || shake > .2) raf = requestAnimationFrame(frame);
      else { raf = 0; sky2.setTransform(1, 0, 0, 1, 0, 0); sky2.clearRect(0, 0, tv.width, tv.height); host.style.transform = ''; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); }
    }

    this.busy = () => !!busy;
    this.life = life; this.falling = () => falls.length;
    this.stop = () => { if (busy) busy.end(); tasks.forEach(q => clearTimeout(q.id)); tasks.clear(); level(); rockets = []; heli = null; parts = []; gas = []; if (py) py.clear(); if (fx && fx.wipe) fx.wipe(); burn = []; falls = []; };
    this.update = (s, o) => {
      S = s; opt = o || opt;
      const key = s.seed + '|' + s.cfg.cols + '|' + s.cfg.depth + '|' + s.cfg.randomMap + '|' + s.cfg.tet;
      if (key !== land) {
        land = key; W = s.cfg.cols * C; H = M.rows(s.cfg) * C;
        svg.setAttribute('viewBox', `${-PX} ${-PY} ${W + PX} ${H + PY}`); svg.style.aspectRatio = (W + PX) / (H + PY);
        host.parentElement.style.setProperty('--ratio', (W + PX) / (H + PY));
        if (!svg.querySelector('defs')) svg.insertAdjacentHTML('afterbegin', DEFS);
        set('land', ground(s)); if (!calm) s.buildings.forEach(tile);
      }
      if (life) life.set(s);
      paint(); aim(); if ((burn.length || fx) && !calm && !raf && rate) { prev = clock(); raf = requestAnimationFrame(frame); }
    };
    // Phát hoạt cảnh của s.last. Khi mọi viên đã chạm đất thì gọi done().
    const ULT = ['rain', 'p66', 'arrow', 'doom', 'cannon'];   // siêu phẩm: có màn giới thiệu trước khi bắn
    this.play = (s, o, done) => {
      if (busy) busy.end(); level();
      const l = s.last, w = CTC.WEAPONS[l.weapon], ult = ULT.includes(l.weapon) && !calm ? 1500 : 0, big = !!w.w, rain = w.type === 'rain', carpet = w.type === 'random' && w.art === 'bomb', job = busy = {};
      pend = new Map(l.cells.map(c => [M.key(c), l.hits.some(h => M.key(h) === M.key(c)) ? 1 : 0]));
      const col = l.team === 'a' ? ['#1f5fe0', '#123f9e'] : ['#e02f2f', '#941616'], mid = c => [c[0] * C + 10, c[1] * C + 10];
      const groups = l.groups, gap = w.art === 'meteor' ? 430 : w.w && w.n ? 1150 : Math.min(320, 3400 / groups.length), t0 = clock() + 150 + ult; let last = 0;
      rockets = groups.map((g, i) => {
        const a = mid(g[0]), z = mid(g[g.length - 1]), e = [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2], src = mid(l.from[i]);
        const dx = e[0] - src[0], side = dx < 0 ? -1 : 1, bow = Math.abs(dx) < 60 ? 70 * side : 0, dur = ((big ? 2100 : 1500) + Math.hypot(dx, e[1] - src[1]) * 1.3) * ART[w.art].sp;
        last = Math.max(last, i * gap + dur + (big ? 900 : 0));
        return { seed: Math.random() * 50, pad: !rain, s: src, e, m: [src[0] + dx * .5 + bow, (src[1] + e[1]) / 2 - 62], cells: g, big, art: w.art, id: l.weapon, team: l.team, c: col, t0: t0 + i * gap, dur, job };
      });
      if (rain) {   // mỗi quả rời trực thăng khi máy bay ngang qua cột mục tiêu
        const d = s.cfg.depth * C, y = l.team === 'a' ? d + C + d * .45 : d * .45, dur = 6200, x0 = -100, x1 = W + 110;
        heli = { kind: 'heli', t0, dur, x0, x1, y, c: col, snd: 0 }; last = 0;
        rockets.forEach(q => { const x = Math.max(6, q.e[0] - 14), t = (x - x0) / (x1 - x0) * dur; q.t0 = t0 + t; q.dur = 1000; q.s = [x, y]; q.m = [q.e[0] + 6, (y + q.e[1]) / 2 - 16]; last = Math.max(last, t + 1000); });
        last = Math.max(last, dur - 900);
      }
      if (w.art === 'mega') {   // máy bay ném bom lướt qua, thả một quả rồi bay thoát trước khi nổ
        const q = rockets[0], x0 = -130, x1 = W + 170, dur = 3600, x = Math.max(24, q.e[0] - 96), t = (x - x0) / (x1 - x0) * dur;
        heli = { kind: 'jet', t0, dur, x0, x1, y: Math.max(40, q.e[1] - 34), c: col, snd: 0 }; later(() => { if (busy === job) sound.jet(dur / 1000); }, ult); Object.assign(q, { pad: false, t0: t0 + t, dur: 2300, s: [x, heli.y], m: [q.e[0] - 6, heli.y - 4] }); last = Math.max(t + 2300 + 900, dur);
      }
      if (w.art === 'meteor') {   // thiên thạch lao chéo từ góc trời xuống
        job.hell = true; const s = l.team === 'a' ? 1 : -1;
        rockets.forEach((q, i) => { const e = q.e; Object.assign(q, { pad: false, dur: 1500, t0: t0 + 500 + i * gap + rnd(-90, 90), s: [e[0] + 210 * s, e[1] - 300], m: [e[0] + 105 * s, e[1] - 150] }); last = Math.max(last, 500 + i * gap + 90 + 1500 + 700); });
      }
      if (carpet) {   // rải khắp đất địch, mỗi ô một quả, nổ dồn dập
        const k2 = l.team === 'b' ? 1 : -1; job.marks = { t0, list: rockets.map(q => q.mark = { x: q.e[0], y: q.e[1], hit: 0 }) }; last = 0;
        rockets.forEach((q, i) => { const [x, y] = q.e, t = 650 + i * 95 + rnd(-40, 40); Object.assign(q, { pad: false, s: [x + 70 * k2, y - 260], m: [x + 12 * k2, y - 170], t0: t0 + t, dur: 1000 }); last = Math.max(last, t + 1000); });
      }
      if (R.auto(w)) rockets.forEach(q => { q.late = true; });
      if (ult) { sound.ult(); if (o.ult) o.ult(l.weapon, l.team, ult); }
      let over = false;
      // Viên đạn sắp trúng người: dừng hình lúc còn đang bay, giao cho bên ngoài chiếu phim, chiếu xong mới cho chạm đất
      if (l.killed.length && o.cut) {
        const land = q => q.t0 + q.dur, tKill = l.killed.map(id => { const u = s.units.find(x => x.id === id), own = u && u.cell && rockets.find(q => q.cells.some(c => M.key(c) === M.key(u.cell))); if (s.cfg.death === 'cell' && own) return own; return rockets.filter(q => q.cells.some(c => { const h = M.at(s, c); return h && u && h.id === u.bid; })).sort((a, b) => land(b) - land(a))[0]; }).filter(Boolean).sort((a, b) => land(a) - land(b))[0];
if (tKill) {
          const goal = tKill.cells.find(c => l.killed.some(id => { const u = s.units.find(x => x.id === id), h = M.at(s, c); return u && (M.key(u.cell || []) === M.key(c) || h && h.id === u.bid); })) || tKill.cells[0];
          const cut = () => { if (busy !== job || over) return; tempo(0); o.cut(shown => { if (busy !== job) return; job.quiet = shown; if (o.dive && shown) { sound.dive(true); move(goal, true, level); } else level(); wake(); }, goal); };
          later(() => { if (busy !== job || over) return; if (o.dive) { sound.dive(); move(goal, false, cut); } else later(cut, SLOWED); }, land(tKill) - tKill.dur * .14 - SLOWED - clock());
        }
      }
      job.end = () => { if (over) return; over = true; busy = null; pend.clear(); rockets = []; paint(); done(); };
      later(() => job.end(), ult + last + (l.items.length || l.bonus ? (big ? 4800 : 3700) : w.art === 'mega' ? 4200 : w.art === 'meteor' ? 3400 : carpet ? 2800 : w.art === 'nuke' ? 2400 : l.razed.length ? 2800 : l.killed.length ? 1700 : 1100));   // vẫn chạy xong nếu cửa sổ đang bị che
      this.update(s, o); prev = clock(); if (!raf) raf = requestAnimationFrame(frame);
    };
    // Dóng hàng ngang và hàng dọc của ô đang rê chuột, tô sáng số cột và chữ hàng
    this.cross = c => {
      if (!c) { set('cross', ''); return; }
      const x = c[0] * C, y = c[1] * C, name = M.label(c), w = name.length * 5.4 + 7, line = 'stroke="#ffd21f" stroke-width="1.1"', tx = Math.min(W - w - 1, x + C + 3), ty = y > 14 ? y - 14 : y + C + 3;
      set('cross', rc(0, y, W, C, '#fff', 'fill-opacity=".26"') + rc(x, 0, C, H, '#fff', 'fill-opacity=".26"') + pa(`M0 ${y}H${W}M0 ${y + C}H${W}M${x} 0V${H}M${x + C} 0V${H}`, 'none', line)
        + rc(x, -11.5, C, 11, '#ffd21f', 'rx="2"') + `<text x="${x + 10}" y="-3" class="ax" style="fill:#14181f;font-size:9px;font-weight:700">${c[0] + 1}</text>`
        + rc(-15, y + 3, 14, 14, '#ffd21f', 'rx="2"') + `<text x="-8" y="${y + 13.6}" class="ax row" style="fill:#14181f">${name[0]}</text>`
        + rc(tx, ty, w, 12, '#14181f', 'rx="3"') + `<text x="${tx + w / 2}" y="${ty + 9}" class="hp" style="fill:#ffd21f;font-size:9px">${name}</text>`);
    };
    this.spot = c => { const r = svg.getBoundingClientRect(), k = r.width / (W + PX); return { x: r.left + (PX + c[0] * C + 10) * k, y: r.top + (PY + c[1] * C + 10) * k }; };
    this.cell = e => { const r = svg.getBoundingClientRect(), k = (W + PX) / r.width, c = [Math.floor(((e.clientX - r.left) * k - PX) / C), Math.floor(((e.clientY - r.top) * k - PY) / C)]; return S && M.teamAt(S.cfg, c) ? c : null; };
  };

  /* ---------- Âm thanh ---------- */
  CTC.Sound = function () {
    let ac = null, out = null, blasts = null; this.on = true;
    const start = () => { if (!ac) { const A = root.AudioContext || root.webkitAudioContext; if (A) { ac = new A(); out = ac.createDynamicsCompressor(); const m = ac.createWaveShaper(), cv = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = (i - 1024) / 1024 * 2, a = Math.abs(x); cv[i] = Math.sign(x) * (a < .75 ? a : .75 + .25 * Math.tanh((a - .75) / .25)); } m.curve = cv; const half = ac.createGain(); half.gain.value = .5; out.connect(half); half.connect(m).connect(ac.destination); if (CTC.Blast) blasts = new CTC.Blast(ac, half); } } if (ac && ac.state === 'suspended') ac.resume(); };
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
    let hiss = null; const hit = (when, v, d, f, type = 'lowpass') => { if (!this.on || !ac || ac.state !== 'running') return; if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const q = hiss.getChannelData(0); for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + when; s.buffer = hiss; b.type = type; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + d); s.connect(b).connect(g).connect(out); s.start(t, Math.random() * .4, d + .02); };
    this.unlock = start; this.line = () => this.on && ac && ac.state === 'running' ? { ac, out } : null; this.launch = big => noise(big ? 1.3 : .7, 700, 3200, big ? .22 : .12); this.boom = (big, pan = 0, kind = 'shell') => { if (!this.on || !ac || ac.state !== 'running') return; if (tet() && blasts) { note(); if (big ? blasts.play('hoa', 1, pan, .8) : blasts.play(kind === 'bomb' && Math.random() < .55 ? 'hoa' : 'phao', kind === 'bomb' ? .8 : 1, pan)) { if (big) tone(48, .8, .4, 0, 'sine'); return; } } if (blasts && blasts.play(big ? 'bomb' : kind, big ? .75 : 1, pan, big ? .68 : 1) && !big) return; noise(big ? 1.5 : .7, big ? 900 : 1500, 60, big ? .7 : .4); tone(big ? 46 : 70, big ? .9 : .4, .5, 0, 'sine'); };
    // Ngày Tết: mỗi quả nổ gảy một nốt đàn, bắn dồn dập thì thành cả câu nhạc xuân
    const tet = () => !!CTC.festive, TUNE = [67, 69, 72, 74, 76, 79, 76, 74, 72, 74, 76, 79, 81, 79, 76, 74, 76, 72, 69, 72]; let step = 0, last = 0;
    const note = () => { const t = ac.currentTime; if (t - last > 2.2) step = 0; if (t - last < .07) return; last = t; const f = 440 * Math.pow(2, (TUNE[step++ % TUNE.length] - 57) / 12); tone(f, .7, .17); tone(f * 2.003, .3, .06, 0, 'sine'); tone(f / 2, .5, .07); };
    // Trống lân, chũm chọe và tiếng vỗ tay sau phát đại pháo
    const drum = (w, v, f = 92) => { tone(f, .3, v, w, 'sine'); tone(f * 1.9, .09, v * .5, w); hit(w, v * .45, .05, 900); }, cym = (w, v) => { for (const f of [523, 787, 1181, 1646]) tone(f, .35, v * .1, w, 'square'); hit(w, v, .4, 5200, 'highpass'); };
    this.lan = (wait = 0, bars = 2) => { const q = .125, B = [.8, 0, .45, .8, 0, .45, .8, 0, .8, .45, .45, .8, .45, .45, .9, 0]; for (let b = 0; b < bars; b++) B.forEach((v, i) => { const w = wait + (b * 16 + i) * q; if (v) drum(w, v * .75, i % 4 ? 104 : 84); if (i % 4 === 0) cym(w, .16); }); const e = wait + bars * 16 * q; drum(e, .9, 78); cym(e, .34); };
    this.nuke = () => { if (tet() && blasts && blasts.play('hoa', 1.15, 0, .62)) { noise(2.6, 620, 40, .5); tone(40, 1.8, .55, 0, 'sine'); setTimeout(() => blasts.play('hoa', .9, -.4, .9), 420); setTimeout(() => blasts.play('hoa', .9, .4, 1), 760); if (!(this.lanTill > ac.currentTime)) { this.lanTill = ac.currentTime + 5; this.lan(1.1); setTimeout(() => this.clap(3), 1500); } return; } noise(.25, 6000, 900, .6); noise(3.6, 700, 35, 1); tone(38, 2.6, .7, 0, 'sine'); tone(27, 3.2, .6, .15, 'sine'); };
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
    this.collapse = z => { const k = tet() ? .45 : 1; noise(1.9, 520, 45, .75 * k); tone(34, 1.5, .5 * k, .4, 'sine'); for (let i = 0; i < 5 + z * 2; i++) setTimeout(() => noise(.12 + Math.random() * .2, 900 + Math.random() * 1800, 120, .28), 350 + Math.random() * 1100); };
    this.whistle = (d, big) => { if (tet()) { this.whee(d, big ? 2.4 : 1); return; } if (!this.on || !ac || ac.state !== 'running') return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'sine'; o.frequency.setValueAtTime(big ? 1300 : 1700 + Math.random() * 400, t); o.frequency.exponentialRampToValueAtTime(big ? 260 : 520, t + d); g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(big ? .22 : .07, t + d * .85); g.gain.linearRampToValueAtTime(0, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d); };
    this.jet = d => { if (!this.on || !ac || ac.state !== 'running') return; const n = ac.sampleRate * d, b = ac.createBuffer(1, n, ac.sampleRate), v = b.getChannelData(0); for (let i = 0; i < n; i++) v[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = b; f.type = 'bandpass'; f.Q.value = .7; f.frequency.setValueAtTime(300, t); f.frequency.linearRampToValueAtTime(1500, t + d * .45); f.frequency.linearRampToValueAtTime(180, t + d); g.gain.setValueAtTime(.01, t); g.gain.linearRampToValueAtTime(.65, t + d * .48); g.gain.linearRampToValueAtTime(.001, t + d); s.connect(f).connect(g).connect(out); s.start(); const h = ac.createGain(), l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 420; h.gain.setValueAtTime(.001, t); h.gain.linearRampToValueAtTime(.3, t + d * .45); h.gain.linearRampToValueAtTime(.001, t + d); l.connect(h).connect(out); for (const [q, k] of [[58, 1], [61.5, 1], [87, .5], [116, .4]]) { const o = ac.createOscillator(), z = ac.createGain(); o.type = 'sawtooth'; z.gain.value = k; o.frequency.setValueAtTime(q * 1.06, t); o.frequency.linearRampToValueAtTime(q * .93, t + d); o.connect(z).connect(l); o.start(t); o.stop(t + d); } };   // bốn động cơ ù ù
    this.dive = out => { noise(out ? .8 : .75, out ? 2600 : 240, out ? 160 : 3600, .2); tone(out ? 90 : 58, .8, .28, 0, 'sine'); };   // vút vào, vút ra lúc chuyển cảnh
    this.roar = d => { if (tet()) this.whee(d, 1.6); noise(d, 180, 1500, .3); };
    // Còi báo động: hú lên xuống khớp với nhịp chớp đỏ, kèm tiếng trầm rền
    this.ult = () => { if (!this.on || !ac || ac.state !== 'running') return; const vol = tet() ? .09 : .26; if (tet()) { for (let w = 0; w < 1.4;) { drum(w, .3 + .5 * w / 1.4, 96); w += .17 - .1 * w / 1.4; } cym(0, .3); cym(.5, .2); cym(1, .25); cym(1.42, .4); } const t = ac.currentTime, g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1500; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .06); g.gain.setValueAtTime(vol, t + 1.25); g.gain.exponentialRampToValueAtTime(.001, t + 1.5); f.connect(g).connect(out); for (const det of [0, 9]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.detune.value = det; o.frequency.setValueAtTime(420, t); for (let i = 0; i < 3; i++) { o.frequency.linearRampToValueAtTime(760, t + i * .5 + .25); o.frequency.linearRampToValueAtTime(420, t + i * .5 + .5); } o.connect(f); o.start(t); o.stop(t + 1.5); } tone(48, 1.5, .5, 0, 'sine'); };
    // Trống dồn chờ đáp án, tiếng vỗ tay, tim đập, pháo hoa
    this.roll = d => { for (let t = 0; t < d - .12;) { const u = t / d; hit(t, .05 + .2 * u * u, .07, 420 + 500 * u); t += .085 - .045 * u; } tone(55, d, .16, 0, 'sine'); };
    this.clap = (d = 2.2) => { for (let i = 0; i < d * 60; i++) { const t = Math.random() * d; hit(t, (.03 + Math.random() * .05) * Math.min(1, (d - t) * 1.4), .028, 1500 + Math.random() * 1800, 'bandpass'); } };
    this.heart = (n = 4) => { for (let i = 0; i < n; i++) { tone(58, .22, .8, i * .85, 'sine'); tone(50, .26, .6, i * .85 + .24, 'sine'); hit(i * .85, .3, .06, 260); } };
    this.pop = () => { if (tet() && blasts && this.on && ac.state === 'running' && blasts.play('hoa', .34, Math.random() * 1.4 - .7, 1.25)) return; noise(.5, 2400, 90, .22); hit(.12, .08, .5, 5200, 'highpass'); };
    // Pháo Tết: tràng pháo nổ lách tách, pháo thăng thiên rít lên
    this.crackle = d => { if (!this.on || !ac || ac.state !== 'running' || ac.currentTime < (this.busyTill || 0)) return; this.busyTill = ac.currentTime + .25; if (blasts && blasts.play('bang', .62, 0, 1.05, Math.max(.5, d))) return; for (let t = .06; t < d; t += .022 + Math.random() * .075) { const v = (.55 + Math.random() * .75) * (1 - t / d * .6); hit(t, v, .035 + Math.random() * .03, 1100 + Math.random() * 2600, 'bandpass'); if (Math.random() < .3) hit(t, v * .9, .07, 420); } };
    this.whee = (d, z = 1) => { if (!this.on || !ac || ac.state !== 'running') return; const o = ac.createOscillator(), v = ac.createOscillator(), k = ac.createGain(), g = ac.createGain(), t = ac.currentTime, f = 700 + Math.random() * 260; o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 3, t + d); v.frequency.value = 23; k.gain.value = 45; v.connect(k).connect(o.frequency); g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.06 * z, t + .08); g.gain.setValueAtTime(.06 * z, t + d * .7); g.gain.linearRampToValueAtTime(0, t + d); o.connect(g).connect(out); o.start(t); v.start(t); o.stop(t + d); v.stop(t + d); };
    this.peg = v => { hit(0, .16 + .2 * v, .03, 2300, 'bandpass'); tone(1250 + 500 * v, .035, .07); };   // kim gạt qua chốt vòng quay
    this.chop = () => { noise(.1, 1100, 90, .34); tone(74, .1, .34, 0, 'sine'); tone(148, .06, .1); };
    this.good = () => [523, 659, 784].forEach((f, i) => tone(f, .3, .2, i * .1)); this.bad = () => [220, 165].forEach((f, i) => tone(f, .35, .2, i * .16)); this.win = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, .45, .22, i * .15)); this.tick = () => tone(880, .06, .1);
  };
})(window);
