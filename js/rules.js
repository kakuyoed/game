/* Luật chơi thuần: reduce(trạng thái, hành động) trả về trạng thái mới. Không đụng tới giao diện,
   nên có thể chạy nguyên trên máy chủ khi làm bản online. Hành động sai luật sẽ ném lỗi. */
(function (root) {
  const CTC = root.CTC, M = CTC.map, W = CTC.WEAPONS, K = CTC.KINDS;
  const R = CTC.rules = {};
  const other = t => t === 'a' ? 'b' : 'a';
  const T = t => 'Đội ' + t.toUpperCase();
  const tl = t => 'đội ' + t.toUpperCase();
  const no = m => { throw new Error(m); };
  R.other = other;

  R.maxHp = (s, b) => b.w * b.h * s.cfg.hpPerCell;
  R.hp = (s, b) => R.maxHp(s, b) - Object.values(b.hit).reduce((x, y) => x + y, 0);
  R.dead = (s, b) => R.hp(s, b) <= 0;
  R.alive = (s, t) => s.units.filter(u => u.team === t && u.alive);
  R.homes = (s, t) => s.buildings.filter(b => b.team === t && !R.dead(s, b)).length;
  R.totalHp = (s, t) => s.buildings.filter(b => b.team === t).reduce((n, b) => n + R.hp(s, b), 0);
  R.owns = (s, t, w) => !!W[w] && s.inv[t][w] !== 0;

  R.create = (cfg, seed) => {
    const s = { v: 2, seed, cfg: structuredClone(cfg), phase: 'setup', step: 'idle', setupTeam: 'a', setupDone: { a: false, b: false },
      buildings: M.build(cfg, seed), units: [], inv: { a: { ...cfg.start }, b: { ...cfg.start } },
      q: null, qn: 0, used: [], attack: null, last: null, shots: { a: 0, b: 0 }, scars: [], loot: [], drops: [], log: [], winner: null, reason: '' };
    for (const t of ['a', 'b']) CTC.NAMES[t].forEach((name, i) =>
      s.units.push({ id: t + 'u' + i, team: t, type: i ? 'soldier' : 'leader', name, alive: true, cell: null, bid: null }));
    return s;
  };

  R.nick = v => typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, 16) : '';
  const log = (s, team, text) => s.log.unshift({ n: s.qn, team, text });
  const unitAt = (s, c) => s.units.find(u => u.cell && M.key(u.cell) === M.key(c));
  R.unitAt = unitAt;

  /* ---------- Giấu quân: mỗi người đứng đúng một ô ---------- */
  function place(s, id, cell) {
    const u = s.units.find(x => x.id === id) || no('Không có nhân vật này.');
    if (u.team !== s.setupTeam) no('Đang xếp quân cho đội khác.');
    const b = M.at(s, cell);
    if (!b || b.team !== u.team) no('Phải đặt vào một ô nhà của ' + tl(u.team) + '.');
    const o = unitAt(s, cell);
    if (o && o !== u) no('Ô ' + M.label(cell) + ' đã có người.');
    if (s.units.filter(x => x.bid === b.id && x !== u).length >= K[b.kind].cap) no(K[b.kind].name + ' chứa tối đa ' + K[b.kind].cap + ' người.');
    u.cell = cell.slice(); u.bid = b.id;
  }
  function scatter(s, rnd) {
    const mine = s.units.filter(u => u.team === s.setupTeam);
    mine.forEach(u => { u.cell = u.bid = null; });
    const cells = s.buildings.filter(b => b.team === s.setupTeam).flatMap(M.cells);
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
    for (const u of mine) for (const c of cells) { try { place(s, u.id, c); break; } catch (e) { /* ô bận, thử ô khác */ } }
  }

  /* ---------- Câu hỏi ---------- */
  R.lastTurn = s => s.cfg.turns > 0 && s.qn >= s.cfg.turns;   // đã chơi đủ số lượt
  /* ---------- Quà ở các mốc câu hỏi ---------- */
  R.bag = (s, t) => CTC.SKILLS.reduce((n, k) => n + Math.max(0, s.inv[t][k]), 0);   // số đạn đang có, không tính bắn thường
  R.giftDue = s => s.phase === 'battle' && s.step === 'idle' && s.cfg.gifts !== false && !!CTC.GIFTS[s.qn] && !R.lastTurn(s) && !(s.gift && s.gift.n === s.qn);
  function gift(s, ctx) {   // ít đạn hơn thì được; bằng nhau thì đội ít người hơn; vẫn bằng thì cả hai
    if (!R.giftDue(s)) no('Chưa tới mốc tặng quà.');
    const x = R.bag(s, 'a') - R.bag(s, 'b'), y = R.alive(s, 'a').length - R.alive(s, 'b').length, d = x || y, l = CTC.GIFTS[s.qn];
    s.arms = false; s.gift = { n: s.qn, open: true, why: x ? 'bag' : y ? 'units' : 'even', bag: { a: R.bag(s, 'a'), b: R.bag(s, 'b') }, to: (d ? [d < 0 ? 'a' : 'b'] : ['a', 'b']).map(team => ({ team, item: l[Math.floor(ctx.rng() * l.length)] })) };
  }
  function take(s) {
    if (!s.gift || !s.gift.open) no('Không có quà để trao.');
    s.gift.open = false; for (const { team, item } of s.gift.to) { if (s.inv[team][item] >= 0) s.inv[team][item]++; log(s, team, T(team) + ' được tặng ' + W[item].name + ' ở mốc câu ' + s.gift.n + '.'); }
  }
  /* ---------- Vòng quay: mỗi đội quay một lần, đội ít đạn hơn quay trước ---------- */
  R.wheelDue = s => s.phase === 'battle' && s.step === 'idle' && s.cfg.wheel !== false && s.qn === CTC.WHEEL.at && !R.lastTurn(s) && !(s.wheel && s.wheel.n === s.qn);
  function spin(s, ctx) {
    const w = s.wheel; if (!w || !w.open || w.item) no('Chưa tới lượt quay.'); w.item = CTC.WHEEL.items[Math.floor(ctx.rng() * CTC.WHEEL.items.length)]; w.turns++;
  }
  function keep(s) {   // nhận đồ vừa quay, rồi tới đội kia hoặc đóng vòng quay
    const w = s.wheel; if (!w || !w.open || !w.item) no('Chưa quay.'); const t = w.order[w.got.length], k = w.item; if (s.inv[t][k] >= 0) s.inv[t][k]++; w.got.push({ team: t, item: k }); w.item = null; if (w.got.length === w.order.length) w.open = false;
    log(s, t, T(t) + (k === 'shot' ? ' quay hụt, không được gì thêm.' : ' quay trúng ' + W[k].name + '.'));
  }
  function ask(s, ctx) {
    if (s.wheel && s.wheel.open) no('Hãy quay xong đã.');
    if (s.gift && s.gift.open) no('Hãy trao quà trước.');
    s.arms = false;
    if (R.lastTurn(s)) return survive(s, 'Hết ' + s.cfg.turns + ' câu hỏi');
    const left = ctx.bank.filter(q => !s.used.includes(q.id));
    if (!left.length) {
      if (!s.used.length) no('Ngân hàng câu hỏi đang trống. Hãy thêm câu hỏi trước.');
      return survive(s, 'Hết câu hỏi');
    }
    // Từ dễ đến khó: chia trận làm 4 chặng, chặng nào bốc câu mức đó, hết thì lấy mức gần nhất. Câu không ghi level thì chặng nào cũng ra được
    const want = 1 + Math.min(3, Math.floor(s.qn * 4 / (s.cfg.turns || ctx.bank.length))), far = q => q.level ? Math.abs(q.level - want) : 0;
    const near = Math.min(...left.map(far)), pool = left.filter(q => far(q) === near);
    const q = pool[s.cfg.shuffle ? Math.floor(ctx.rng() * pool.length) : 0];
    s.qn++; s.used.push(q.id);
    const turn = s.cfg.first === 'alternate' && s.qn % 2 === 0 ? 'b' : 'a';   // câu lẻ đội A, câu chẵn đội B, ai cướp lượt cũng không đổi thứ tự
    s.q = { ...structuredClone(q), n: s.qn, turn, pick: null, out: [], winner: null, endsAt: ctx.now + q.timeLimit * 1000, left: null, hidden: false };
    s.step = 'question';
  }
  function wrong(s, pick, ctx) {
    const q = s.q, t = q.turn;
    q.out.push({ team: t, pick });
    log(s, t, T(t) + (pick === null ? ' hết giờ.' : ' trả lời sai.'));
    q.pick = null; q.left = null;
    if (q.out.length < 2) { q.turn = other(t); q.endsAt = ctx.now + q.timeLimit * 1000; }
    else { s.step = 'reveal'; q.hidden = false; log(s, null, 'Không đội nào được bắn.'); }
  }

  /* ---------- Tấn công ---------- */
  R.auto = w => ['random', 'rain', 'scatter'].includes(w.type);   // máy tự chọn mục tiêu
  R.targetable = (s, c) => {
    if (!s.attack || M.teamAt(s.cfg, c) !== other(s.attack.team)) return false;
    const b = M.at(s, c);
    if (!b) return !s.scars.some(x => M.key(x) === M.key(c));   // đất trống đã bắn rồi thì thôi
    return (!R.dead(s, b) && (b.hit[M.key(c)] || 0) < s.cfg.hpPerCell);
  };
  // Vùng w × h quanh ô được chọn, tự đẩy vào trong đất đối phương
  R.area = (s, w, c) => {
    const d = s.cfg.depth, top = s.attack.team === 'a' ? d + 1 : 0, ww = Math.min(w.w, s.cfg.cols), hh = Math.min(w.h, d);
    const cl = (v, a, b) => Math.max(a, Math.min(b, v));
    return M.cells({ x: cl(c[0] - (ww - 1 >> 1), 0, s.cfg.cols - ww), y: cl(c[1] - (hh - 1 >> 1), top, top + d - hh), w: ww, h: hh });
  };
  function aim(s, c) {
    const a = s.attack, w = W[a.weapon];
    if (M.teamAt(s.cfg, c) !== other(a.team)) no('Chỉ được bắn vào đất ' + tl(other(a.team)) + '.');
    if (R.auto(w)) no(w.name + ' tự chọn mục tiêu, chỉ cần bấm Khai hỏa.');
    if (w.type === 'area') { a.spots = [R.area(s, w, c)]; a.cells = a.spots[0]; return; }
    if (w.type === 'multi') {
      const z = R.area(s, w, c), k = a.spots.findIndex(q => M.key(q[0]) === M.key(z[0]));
      if (k >= 0) a.spots.splice(k, 1); else { if (a.spots.length >= w.n) no(w.name + ' chỉ được chọn ' + w.n + ' vị trí.'); a.spots.push(z); }
      a.cells = a.spots.flat(); return;
    }
    const i = a.cells.findIndex(x => M.key(x) === M.key(c));
    if (i >= 0) { a.cells.splice(i, 1); return; }
    if (w.n === 1 && R.targetable(s, c)) a.cells = [];
    if (!R.targetable(s, c)) no('Ô ' + M.label(c) + ' đã bị bắn rồi.');
    if (a.cells.length >= w.n) no(w.name + ' chỉ được chọn ' + w.n + ' ô.');
    a.cells.push(c.slice());
  }
  function fire(s, ctx) {
    const { team, weapon } = s.attack, foe = other(team), w = W[weapon];
    if (!R.owns(s, team, weapon)) no('Không có vũ khí này.');
    if (w.type === 'scatter') { s.attack.spots = autoSpots(s, w, ctx.rng); s.attack.cells = s.attack.spots.flat(); }
    else if (R.auto(w)) s.attack.cells = autoCells(s, weapon, w.n, ctx.rng);
    const spots = s.attack.spots, seen = new Set(), cells = s.attack.cells.filter(c => !seen.has(M.key(c)) && seen.add(M.key(c)));
    if (!cells.length) no('Chưa chọn ô nào.');
    if (cells.some(c => M.teamAt(s.cfg, c) !== foe)) no('Có ô nằm ngoài đất đối phương.');
    if (w.type === 'target' && cells.length > w.n) no('Chọn quá số tia.');
    if (s.inv[team][weapon] > 0) s.inv[team][weapon]--;
    const groups = spots.length ? spots : cells.map(c => [c]);
    s.shots[team]++;

    const hits = [], hurt = new Set(), killed = [], items = [], got = [];
    for (const c of cells) {
      const b = M.at(s, c), k = M.key(c), li = s.loot.findIndex(o => M.key(o.cell) === k);
      if (li >= 0) {   // trúng ô có kỹ năng là nhận ngay
        const o = s.loot.splice(li, 1)[0]; if (s.inv[team][o.item] >= 0) s.inv[team][o.item]++;
        s.drops.push(o); got.push(o); items.push(o.item);
      }
      if (!b) { if (!s.scars.some(x => M.key(x) === k)) s.scars.push(c); continue; }
      if (R.dead(s, b) || (b.hit[k] || 0) >= s.cfg.hpPerCell) continue;
      b.hit[k] = (b.hit[k] || 0) + 1; hits.push(c); hurt.add(b);
      if (s.cfg.death === 'cell' && b.hit[k] >= s.cfg.hpPerCell) { const u = unitAt(s, c); if (u && u.alive) { u.alive = false; killed.push(u); } }
    }
    const razed = [...hurt].filter(b => R.dead(s, b));
    for (const b of razed) {
      const inside = s.units.filter(u => u.bid === b.id);
      inside.forEach(u => { if (u.alive) { u.alive = false; killed.push(u); } });
    }
    const lead = killed.find(u => u.type === 'leader'), bonus = lead && s.cfg.leader === 'bonus' && R.alive(s, foe).length ? CTC.BONUS : null;
    if (bonus && s.inv[team][bonus] >= 0) s.inv[team][bonus]++;
    log(s, team, T(team) + ' dùng ' + w.name + ', trúng ' + hits.length + '/' + cells.length + ' ô.');
    razed.forEach(b => log(s, team, K[b.kind].name + ' ở ' + M.label([b.x, b.y]) + ' của ' + tl(foe) + ' bị phá.'));
    killed.forEach(u => log(s, team, (u.type === 'leader' ? 'Thủ lĩnh ' : 'Lính ') + u.name + ' của ' + tl(foe) + ' bị loại.'));
    if (bonus) log(s, team, T(team) + ' được thưởng ' + W[bonus].name + ' vì hạ thủ lĩnh.');
    items.forEach(i => log(s, team, T(team) + ' nhặt được ' + W[i].name + '.'));
    s.last = { seq: (s.last ? s.last.seq : 0) + 1, team, weapon, cells, groups, from: launchPads(s, team, groups.length, ctx.rng), hits, bonus, razed: razed.map(b => b.id), killed: killed.map(u => u.id), items, got };
    s.attack = null; s.q = null; s.step = 'idle';

    if (lead && s.cfg.leader === 'win') end(s, team, 'Thủ lĩnh ' + lead.name + ' của ' + tl(foe) + ' bị loại.');
    else if (!R.alive(s, foe).length) end(s, team, 'Toàn bộ quân ' + tl(foe) + ' bị loại.');
  }

  function end(s, winner, reason) {
    s.phase = 'over'; s.step = 'idle'; s.winner = winner; s.reason = reason; s.q = s.attack = null;
    log(s, winner, winner ? T(winner) + ' chiến thắng.' : 'Những người sống sót chiến thắng: ' + s.units.filter(u => u.alive).map(u => u.name).join(', ') + '.');
  }
  // Hết câu hỏi: ai còn sống thì người đó thắng, không phân biệt đội. winner để trống nghĩa là vậy
  function survive(s, why) { const n = R.alive(s, 'a').length + R.alive(s, 'b').length; end(s, null, `${why}, ${n} người còn sống sót.`); }

  /* ---------- Kỹ năng ---------- */
  function weighted(o, rnd) {
    const es = Object.entries(o).filter(e => e[1] > 0 && CTC.SKILLS.includes(e[0])); let r = rnd() * es.reduce((n, e) => n + e[1], 0);
    for (const [k, v] of es) if ((r -= v) < 0) return k;
    return CTC.SKILLS[Math.floor(rnd() * CTC.SKILLS.length)];
  }
  function mix(a, rnd) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // Chạy sau khi hai đội giấu quân xong: rải kỹ năng vào các ô bất kỳ, trừ ô có người đứng
  function hideSkills(s, rnd) {
    s.loot = []; s.deal = { a: {}, b: {} }; const base = CTC.SKILLS.flatMap(k => Array(CTC.LEAST(k)).fill(k));
    for (const t of ['a', 'b']) {
      const free = mix(M.cells({ x: 0, y: t === 'a' ? 0 : s.cfg.depth + 1, w: s.cfg.cols, h: s.cfg.depth }).filter(c => !unitAt(s, c)), rnd).slice(0, s.cfg.skillCells && Math.max(s.cfg.skillCells, base.length));
      const bag = base.slice(), w = { ...s.cfg.skillWeights };
      while (bag.length < free.length) { const k = weighted(w, rnd); bag.push(k); w[k] = 0; if (!Object.values(w).some(v => v > 0)) Object.assign(w, s.cfg.skillWeights); }   // suất dư chia đều, không dồn vào một loại
      free.forEach((cell, i) => { s.loot.push({ team: t, cell, item: bag[i] }); s.deal[t][bag[i]] = (s.deal[t][bag[i]] || 0) + 1; });
    }
  }
  // Máy chọn n ô: mọi ô chưa bị bắn của đối phương có cơ hội như nhau, không phân biệt nhà hay cây cối. Không trùng ô.
  function autoCells(s, id, n, rnd) {
    const foe = other(s.attack.team), d = s.cfg.depth, top = foe === 'a' ? 0 : d + 1, rain = W[id].type === 'rain', out = [], used = new Set();
    const all = M.cells({ x: 0, y: top, w: s.cfg.cols, h: d }).filter(c => R.targetable(s, c));
    for (let i = 0; i < n; i++) {
      const left = all.filter(c => !used.has(M.key(c))), strip = rain ? left.filter(c => Math.floor(c[0] * n / s.cfg.cols) === i) : left, from = strip.length ? strip : left;
      if (!from.length) break;
      const c = from[Math.floor(rnd() * from.length)]; used.add(M.key(c)); out.push(c);
    }
    return rain ? out.sort((a, b) => a[0] - b[0]) : out;
  }

  // Máy chọn n vùng: bốc ngẫu nhiên một ô bất kỳ làm tâm, tránh chồng lên vùng trước khi còn chỗ
  function autoSpots(s, w, rnd) {
    const foe = other(s.attack.team), d = s.cfg.depth, all = mix(M.cells({ x: 0, y: foe === 'a' ? 0 : d + 1, w: s.cfg.cols, h: d }), rnd).map(c => R.area(s, w, c)).filter((z, i, q) => q.some(o => o.some(c => R.targetable(s, c))) ? z.some(c => R.targetable(s, c)) : true), out = [], used = new Set();
    for (const loose of [false, true]) for (const z of all) if (out.length < w.n && !out.includes(z) && (loose || !z.some(c => used.has(M.key(c))))) { out.push(z); z.forEach(c => used.add(M.key(c))); }
    return out;
  }
  // Nơi phóng: ô đất trống ngẫu nhiên của đội bắn. Không bao giờ là nhà, và không dựa vào vị trí quân, nên không lộ ai đang trốn ở đâu.
  function launchPads(s, team, n, rnd) {
    const land = M.cells({ x: 0, y: team === 'a' ? 0 : s.cfg.depth + 1, w: s.cfg.cols, h: s.cfg.depth }), open = land.filter(c => !M.at(s, c));
    const pads = mix(open.length ? open : land, rnd);
    return Array.from({ length: n }, (_, i) => pads[i % pads.length]);
  }

  const need = (s, phase, step) => { if (s.phase !== phase || (step && s.step !== step)) no('Chưa tới lúc làm việc này.'); };
  const ACT = {
    place(s, a) { need(s, 'setup'); place(s, a.unit, a.cell); },
    lift(s, a) { need(s, 'setup'); const u = s.units.find(x => x.id === a.unit && x.team === s.setupTeam); if (u) u.cell = u.bid = null; },
    scatter(s, a, c) { need(s, 'setup'); scatter(s, c.rng); },
    names(s, a) { for (const t of ['a', 'b']) s.units.filter(u => u.team === t).forEach((u, i) => { u.name = R.nick(a.names && a.names[t] && a.names[t][i]) || CTC.NAMES[t][i]; }); },   // để trống thì dùng tên có sẵn
    clear(s) { need(s, 'setup'); s.units.forEach(u => { if (u.team === s.setupTeam) u.cell = u.bid = null; }); },
    back(s) { need(s, 'setup'); s.setupTeam = 'a'; s.setupDone.a = false; },
    ready(s, a, c) {
      need(s, 'setup');
      if (s.units.some(u => u.team === s.setupTeam && !u.cell)) no('Còn người chưa có chỗ.');
      s.setupDone[s.setupTeam] = true;
      if (s.setupTeam === 'a') s.setupTeam = 'b';
      else { if (s.units.some(u => !u.cell)) no('Còn người chưa có chỗ.'); hideSkills(s, c.rng); s.phase = 'battle'; s.arms = true; log(s, null, 'Trận đấu bắt đầu.'); }
    },
    gift(s, a, c) { need(s, 'battle', 'idle'); gift(s, c); },
    take(s) { need(s, 'battle', 'idle'); take(s); },
    wheel(s) { need(s, 'battle', 'idle'); if (!R.wheelDue(s)) no('Chưa tới lúc quay.'); s.arms = false; s.wheel = { n: s.qn, open: true, order: R.bag(s, 'b') < R.bag(s, 'a') ? ['b', 'a'] : ['a', 'b'], item: null, turns: 0, got: [] }; },
    spin(s, a, c) { need(s, 'battle', 'idle'); spin(s, c); },
    keep(s) { need(s, 'battle', 'idle'); keep(s); },
    ask(s, a, c) { need(s, 'battle', 'idle'); ask(s, c); },
    pick(s, a) {
      need(s, 'battle', 'question');
      if (!(a.i >= 0 && a.i < s.q.answers.length) || s.q.out.some(o => o.pick === a.i)) no('Không chọn được đáp án này.');
      s.q.pick = a.i;
    },
    answer(s, a, c) {
      need(s, 'battle', 'question');
      const q = s.q; if (q.pick === null) no('Chưa chọn đáp án.');
      if (q.pick !== q.correctAnswer) return wrong(s, q.pick, c);
      q.winner = q.turn; q.left = null; q.hidden = false; s.step = 'reveal';
      log(s, q.turn, T(q.turn) + ' trả lời đúng, được bắn.');
    },
    timeout(s, a, c) { need(s, 'battle', 'question'); if (s.q.left === null && c.now >= s.q.endsAt) wrong(s, null, c); },
    pause(s, a, c) {
      need(s, 'battle', 'question'); const q = s.q;
      if (q.left === null) q.left = Math.max(a.min || 0, q.endsAt - c.now); else { q.endsAt = c.now + q.left; q.left = null; }
    },
    arms(s, a) { need(s, 'battle'); s.arms = !!a.on; },
    hide(s, a) { if (s.q) s.q.hidden = !!a.on; },
    skip(s) { need(s, 'battle', 'question'); log(s, null, 'Bỏ qua câu hỏi.'); s.q = null; s.step = 'idle'; },
    next(s) {
      need(s, 'battle', 'reveal'); const t = s.q.winner; s.q = null; s.step = 'idle';
      if (!t) return;
      const w = Object.keys(W).find(k => R.owns(s, t, k));
      if (!w) return log(s, t, T(t) + ' hết vũ khí nên mất lượt bắn.');
      s.attack = { team: t, weapon: w, cells: [], spots: [] }; s.step = 'attack';
    },
    weapon(s, a) { need(s, 'battle', 'attack'); if (!R.owns(s, s.attack.team, a.id)) no('Đội này chưa có vũ khí đó.'); s.attack.weapon = a.id; s.attack.cells = []; s.attack.spots = []; },
    aim(s, a) { need(s, 'battle', 'attack'); aim(s, a.cell); },
    reset(s) { need(s, 'battle', 'attack'); s.attack.cells = []; s.attack.spots = []; },
    fire(s, a, c) { need(s, 'battle', 'attack'); fire(s, c); },
  };
  R.reduce = (s, a, ctx) => {
    if (!Object.hasOwn(ACT, a.type)) no('Hành động lạ.');
    const n = structuredClone(s); ACT[a.type](n, a, { rng: Math.random, now: Date.now(), bank: [], ...ctx }); return n;
  };

  // Bản gửi cho màn chiếu: không có vị trí quân còn sống, ô giấu kỹ năng, đáp án khi chưa công bố
  // Mỗi loại đạn giấu bao nhiêu ô trên đất từng đội, còn lại bao nhiêu. Chỉ có số lượng, không lộ vị trí
  R.stock = s => s.stock || Object.fromEntries(['a', 'b'].map(t => { const left = {}; for (const o of s.loot) if (o.team === t) left[o.item] = (left[o.item] || 0) + 1; const all = (s.deal || {})[t] || left; return [t, Object.fromEntries(CTC.SKILLS.map(k => [k, [left[k] || 0, Math.max(all[k] || 0, left[k] || 0)]]))]; }));
  R.publicView = s => {
    const p = structuredClone(s);
    if (s.phase !== 'over') p.units.forEach(u => { if (u.alive) { u.cell = null; u.bid = null; } });
    p.stock = R.stock(s); p.loot = [];
    if (p.q && p.step !== 'reveal') { delete p.q.correctAnswer; delete p.q.note; }
    delete p.used;
    return p;
  };
})(typeof window === 'undefined' ? globalThis : window);
