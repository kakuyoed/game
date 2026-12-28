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
    const s = { v: 1, seed, cfg: structuredClone(cfg), phase: 'setup', step: 'idle', setupTeam: 'a', setupDone: { a: false, b: false },
      buildings: M.build(cfg, seed), units: [], inv: { a: { ...cfg.start }, b: { ...cfg.start } },
      q: null, qn: 0, used: [], attack: null, last: null, shots: { a: 0, b: 0 }, scars: [], drops: [], log: [], winner: null, reason: '' };
    for (const t of ['a', 'b']) CTC.NAMES[t].forEach((name, i) =>
      s.units.push({ id: t + 'u' + i, team: t, type: i ? 'soldier' : 'leader', name, alive: true, cell: null, bid: null }));
    return s;
  };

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
  function ask(s, ctx) {
    const left = ctx.bank.filter(q => !s.used.includes(q.id));
    if (!left.length) {
      if (!s.used.length) no('Ngân hàng câu hỏi đang trống. Hãy thêm câu hỏi trước.');
      return byScore(s);
    }
    const q = left[s.cfg.shuffle ? Math.floor(ctx.rng() * left.length) : 0];
    s.qn++; s.used.push(q.id);
    const turn = s.cfg.first === 'alternate' && s.qn % 2 === 0 ? 'b' : 'a';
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
  R.targetable = (s, c) => {
    if (!s.attack || M.teamAt(s.cfg, c) !== other(s.attack.team)) return false;
    const b = M.at(s, c);
    return !b || (!R.dead(s, b) && (b.hit[M.key(c)] || 0) < s.cfg.hpPerCell);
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
    if (w.type === 'area') { a.cells = R.area(s, w, c); return; }
    const i = a.cells.findIndex(x => M.key(x) === M.key(c));
    if (i >= 0) { a.cells.splice(i, 1); return; }
    if (!R.targetable(s, c)) no('Ô ' + M.label(c) + ' đã bị phá rồi.');
    if (a.cells.length >= w.n) no(w.name + ' chỉ được chọn ' + w.n + ' ô.');
    a.cells.push(c.slice());
  }
  function fire(s, ctx) {
    const { team, weapon } = s.attack, foe = other(team), w = W[weapon];
    if (!R.owns(s, team, weapon)) no('Không có vũ khí này.');
    const seen = new Set(), cells = s.attack.cells.filter(c => !seen.has(M.key(c)) && seen.add(M.key(c)));
    if (!cells.length) no('Chưa chọn ô nào.');
    if (cells.some(c => M.teamAt(s.cfg, c) !== foe)) no('Có ô nằm ngoài đất đối phương.');
    if (w.type === 'target' && cells.length > w.n) no('Chọn quá số tia.');
    if (s.inv[team][weapon] > 0) s.inv[team][weapon]--;
    s.shots[team]++;

    const hits = [], hurt = new Set(), killed = [];
    for (const c of cells) {
      const b = M.at(s, c), k = M.key(c);
      if (!b) { if (!s.scars.some(x => M.key(x) === k)) s.scars.push(c); continue; }
      if (R.dead(s, b) || (b.hit[k] || 0) >= s.cfg.hpPerCell) continue;
      b.hit[k] = (b.hit[k] || 0) + 1; hits.push(c); hurt.add(b);
      if (s.cfg.death === 'cell' && b.hit[k] >= s.cfg.hpPerCell) { const u = unitAt(s, c); if (u && u.alive) { u.alive = false; killed.push(u); } }
    }
    const razed = [...hurt].filter(b => R.dead(s, b)), items = [];
    for (const b of razed) {
      const inside = s.units.filter(u => u.bid === b.id);
      inside.forEach(u => { if (u.alive) { u.alive = false; killed.push(u); } });
      if (!inside.length && ctx.rng() * 100 < s.cfg.dropRate) {
        const ws = Object.entries(s.cfg.dropWeights).filter(e => W[e[0]] && e[1] > 0), sum = ws.reduce((n, e) => n + e[1], 0);
        if (sum) {
          let r = ctx.rng() * sum, id = ws[ws.length - 1][0];
          for (const [k, v] of ws) { if (r < v) { id = k; break; } r -= v; }
          if (s.inv[team][id] >= 0) s.inv[team][id]++;
          s.drops.push({ bid: b.id, item: id }); items.push(id);
        }
      }
    }
    log(s, team, T(team) + ' dùng ' + w.name + ', trúng ' + hits.length + '/' + cells.length + ' ô.');
    razed.forEach(b => log(s, team, K[b.kind].name + ' ở ' + M.label([b.x, b.y]) + ' của ' + tl(foe) + ' bị phá.'));
    killed.forEach(u => log(s, team, (u.type === 'leader' ? 'Thủ lĩnh ' : 'Lính ') + u.name + ' của ' + tl(foe) + ' bị loại.'));
    items.forEach(i => log(s, team, T(team) + ' nhặt được ' + W[i].name + '.'));
    s.last = { seq: (s.last ? s.last.seq : 0) + 1, team, weapon, cells, hits, razed: razed.map(b => b.id), killed: killed.map(u => u.id), items };
    s.attack = null; s.q = null; s.step = 'idle';

    if (killed.some(u => u.type === 'leader')) end(s, team, 'Thủ lĩnh ' + killed.find(u => u.type === 'leader').name + ' của ' + tl(foe) + ' bị loại.');
    else if (!R.alive(s, foe).length) end(s, team, 'Toàn bộ quân ' + tl(foe) + ' bị loại.');
  }

  function end(s, winner, reason) {
    s.phase = 'over'; s.step = 'idle'; s.winner = winner; s.reason = reason; s.q = s.attack = null;
    log(s, winner, winner ? T(winner) + ' chiến thắng.' : 'Trận đấu hòa.');
  }
  function byScore(s) {
    const n = t => [R.alive(s, t).length, R.totalHp(s, t)], a = n('a'), b = n('b');
    const d = a[0] - b[0] || a[1] - b[1];
    end(s, d > 0 ? 'a' : d < 0 ? 'b' : null, 'Hết câu hỏi. ' + (a[0] !== b[0] ? 'So số quân còn sống.' : 'Số quân bằng nhau, so máu công trình.'));
  }

  const need = (s, phase, step) => { if (s.phase !== phase || (step && s.step !== step)) no('Chưa tới lúc làm việc này.'); };
  const ACT = {
    place(s, a) { need(s, 'setup'); place(s, a.unit, a.cell); },
    lift(s, a) { need(s, 'setup'); const u = s.units.find(x => x.id === a.unit && x.team === s.setupTeam); if (u) u.cell = u.bid = null; },
    scatter(s, a, c) { need(s, 'setup'); scatter(s, c.rng); },
    clear(s) { need(s, 'setup'); s.units.forEach(u => { if (u.team === s.setupTeam) u.cell = u.bid = null; }); },
    back(s) { need(s, 'setup'); s.setupTeam = 'a'; s.setupDone.a = false; },
    ready(s) {
      need(s, 'setup');
      if (s.units.some(u => u.team === s.setupTeam && !u.cell)) no('Còn người chưa có chỗ.');
      s.setupDone[s.setupTeam] = true;
      if (s.setupTeam === 'a') s.setupTeam = 'b';
      else { if (s.units.some(u => !u.cell)) no('Còn người chưa có chỗ.'); s.phase = 'battle'; log(s, null, 'Trận đấu bắt đầu.'); }
    },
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
    hide(s, a) { if (s.q) s.q.hidden = !!a.on; },
    skip(s) { need(s, 'battle', 'question'); log(s, null, 'Bỏ qua câu hỏi.'); s.q = null; s.step = 'idle'; },
    next(s) {
      need(s, 'battle', 'reveal'); const t = s.q.winner; s.q = null; s.step = 'idle';
      if (!t) return;
      const w = Object.keys(W).find(k => R.owns(s, t, k));
      if (!w) return log(s, t, T(t) + ' hết vũ khí nên mất lượt bắn.');
      s.attack = { team: t, weapon: w, cells: [] }; s.step = 'attack';
    },
    weapon(s, a) { need(s, 'battle', 'attack'); if (!R.owns(s, s.attack.team, a.id)) no('Đội này chưa có vũ khí đó.'); s.attack.weapon = a.id; s.attack.cells = []; },
    aim(s, a) { need(s, 'battle', 'attack'); aim(s, a.cell); },
    reset(s) { need(s, 'battle', 'attack'); s.attack.cells = []; },
    fire(s, a, c) { need(s, 'battle', 'attack'); fire(s, c); },
  };
  R.reduce = (s, a, ctx) => {
    if (!Object.hasOwn(ACT, a.type)) no('Hành động lạ.');
    const n = structuredClone(s); ACT[a.type](n, a, { rng: Math.random, now: Date.now(), bank: [], ...ctx }); return n;
  };

  // Bản gửi cho màn chiếu: không có vị trí quân còn sống, không có đáp án khi chưa công bố
  R.publicView = s => {
    const p = structuredClone(s);
    if (s.phase !== 'over') p.units.forEach(u => { if (u.alive) { u.cell = null; u.bid = null; } });
    if (p.q && p.step !== 'reveal') delete p.q.correctAnswer;
    delete p.used;
    return p;
  };
})(typeof window === 'undefined' ? globalThis : window);
