/* Bản đồ và công trình. Tọa độ thống nhất: ô [cột, hàng], đếm từ 0. Đội A ở trên, sông ở giữa, đội B ở dưới. */
(function (root) {
  const CTC = root.CTC;
  const M = CTC.map = {};

  M.rng = seed => () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  M.key = c => c[0] + ',' + c[1];
  M.label = c => String.fromCharCode(65 + c[1]) + (c[0] + 1);
  M.rows = cfg => cfg.depth * 2 + 1;
  M.teamAt = (cfg, c) => c[0] < 0 || c[0] >= cfg.cols || c[1] < 0 || c[1] >= M.rows(cfg) ? null
    : c[1] < cfg.depth ? 'a' : c[1] > cfg.depth ? 'b' : 'river';
  M.cells = b => {
    const o = [];
    for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) o.push([b.x + x, b.y + y]);
    return o;
  };
  M.at = (s, c) => s.buildings.find(b => c[0] >= b.x && c[0] < b.x + b.w && c[1] >= b.y && c[1] < b.y + b.h) || null;

  // Bản đồ vẽ sẵn 32 × 7: [loại, cột, hàng]
  const STOCK = [['castle', 14, 0], ['fort', 4, 1], ['fort', 25, 1], ['barr', 8, 4], ['barr', 19, 3], ['barr', 28, 4],
    ['big', 1, 5], ['big', 8, 0], ['big', 22, 5], ['big', 14, 3],
    ['long', 1, 3], ['long', 10, 2], ['long', 12, 5], ['long', 21, 0], ['long', 30, 2],
    ['small', 1, 0], ['small', 5, 4], ['small', 17, 5], ['small', 22, 2], ['small', 25, 4], ['small', 29, 0],
    ['small', 19, 1], ['small', 7, 3], ['small', 27, 5], ['small', 12, 0],
    ['temple', 18, 5], ['market', 14, 6], ['forge', 10, 6], ['barn', 26, 6], ['tower', 2, 6]];

  function random(cfg, rnd) {
    const scale = cfg.cols * cfg.depth / 224, list = [], used = new Set();
    for (const kind of ['castle', 'fort', 'barr', 'temple', 'big', 'market', 'long', 'forge', 'barn', 'small', 'tower']) {
      const k = CTC.KINDS[kind], n = Math.max(1, Math.round(k.count * scale));
      for (let i = 0; i < n; i++) for (let t = 0; t < 300; t++) {
        const b = { x: Math.floor(rnd() * (cfg.cols - k.w + 1)), y: Math.floor(rnd() * (cfg.depth - k.h + 1)), w: k.w, h: k.h };
        const cs = M.cells(b).map(M.key);
        if (cs.some(c => used.has(c))) continue;
        cs.forEach(c => used.add(c)); list.push([kind, b.x, b.y]); break;
      }
    }
    return list;
  }

  M.build = (cfg, seed) => {
    const stock = cfg.cols === 32 && cfg.depth === 7 && !cfg.randomMap;
    const list = stock ? STOCK : random(cfg, M.rng(seed)), out = [];
    for (const team of ['a', 'b']) list.forEach(([kind, x, y], i) => {
      const k = CTC.KINDS[kind];
      out.push({ id: team + i, team, kind, x, y: team === 'a' ? y : M.rows(cfg) - y - k.h, w: k.w, h: k.h, hit: {} });
    });
    return out;
  };
})(typeof window === 'undefined' ? globalThis : window);
