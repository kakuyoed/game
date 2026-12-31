// Chạy: node --test
const test = require('node:test'), assert = require('node:assert');
for (const f of ['config', 'map', 'rules', 'questions']) require('../js/' + f + '.js');
const { rules: R, map: M, questions: Q, DEFAULTS, WEAPONS: W, KINDS } = globalThis.CTC;
const bank = Q.sample();
const ctx = seed => ({ rng: M.rng(seed), now: 1000, bank });
const start = (cfg = {}, seed = 1) => {
  cfg = { start: Object.fromEntries(Object.keys(W).map(k => [k, k === 'shot' ? -1 : 0])), ...cfg };   // kho trống cho dễ đếm
  const c = ctx(seed); let s = R.create({ ...DEFAULTS, ...cfg }, seed);
  for (const a of ['scatter', 'ready', 'scatter', 'ready']) s = R.reduce(s, { type: a }, c);
  return { s, c };
};
const toAttack = (s, c) => { s = R.reduce(s, { type: 'ask' }, c); s = R.reduce(s, { type: 'pick', i: s.q.correctAnswer }, c); s = R.reduce(s, { type: 'answer' }, c); return R.reduce(s, { type: 'next' }, c); };
const shoot = (s, c, cells) => { for (const cell of cells) s = R.reduce(s, { type: 'aim', cell }, c); return R.reduce(s, { type: 'fire' }, c); };

test('bản đồ mặc định: 30 nhà, 76 ô mỗi đội, không chồng nhau', () => {
  const s = R.create(DEFAULTS, 1);
  for (const t of ['a', 'b']) {
    const cs = s.buildings.filter(b => b.team === t).flatMap(M.cells);
    assert.equal(s.buildings.filter(b => b.team === t).length, 30); assert.equal(cs.length, 76); assert.equal(new Set(cs.map(M.key)).size, 76);
    assert.ok(cs.every(c => M.teamAt(s.cfg, c) === t));
  }
});
test('mỗi người đứng một ô nguyên trong nhà đội mình, đúng sức chứa', () => {
  for (let i = 0; i < 200; i++) {
    const { s } = start({ randomMap: i % 2 === 1, cols: i % 4 === 3 ? 16 : 32, depth: i % 4 === 3 ? 4 : 7 }, i);
    assert.equal(s.phase, 'battle'); assert.equal(new Set(s.units.map(u => M.key(u.cell))).size, 14);
    for (const u of s.units) { const b = M.at(s, u.cell); assert.ok(u.cell.every(Number.isInteger)); assert.equal(b.id, u.bid); assert.equal(b.team, u.team); }
    for (const b of s.buildings) assert.ok(s.units.filter(u => u.bid === b.id).length <= KINDS[b.kind].cap);
  }
});
test('không đặt ra ngoài nhà, trùng ô, hay vào đất đối phương', () => {
  const s = R.create(DEFAULTS, 1), c = ctx(1);
  assert.throws(() => R.reduce(s, { type: 'place', unit: 'au0', cell: [0, 0] }, c));
  assert.throws(() => R.reduce(s, { type: 'place', unit: 'au0', cell: [1, 12] }, c));
  const p = R.reduce(s, { type: 'place', unit: 'au0', cell: [4, 1] }, c);
  assert.throws(() => R.reduce(p, { type: 'place', unit: 'au1', cell: [4, 1] }, c));
});
test('A sai thì tới B, B sai thì không ai bắn; không lặp câu hỏi', () => {
  let { s, c } = start({ turns: 0 }); s = R.reduce(s, { type: 'ask' }, c); assert.equal(s.q.turn, 'a');
  const bad = (s.q.correctAnswer + 1) % 4;
  s = R.reduce(R.reduce(s, { type: 'pick', i: bad }, c), { type: 'answer' }, c);
  assert.equal(s.q.turn, 'b'); assert.throws(() => R.reduce(s, { type: 'pick', i: bad }, c));
  s = R.reduce(s, { type: 'timeout' }, { ...c, now: s.q.endsAt });
  assert.equal(s.step, 'reveal'); assert.throws(() => R.reduce(s, { type: 'pick', i: 0 }, c));
  s = R.reduce(s, { type: 'next' }, c); assert.equal(s.step, 'idle'); assert.throws(() => R.reduce(s, { type: 'fire' }, c));
  while (s.phase === 'battle') { s = R.reduce(s, { type: 'ask' }, c); if (s.q) s = R.reduce(s, { type: 'skip' }, c); }
  assert.equal(new Set(s.used).size, bank.length); assert.equal(s.winner, null);
});
test('không bắn đất mình, quá số tia, vũ khí không có', () => {
  let { s, c } = start(); s = toAttack(s, c);
  assert.throws(() => R.reduce(s, { type: 'aim', cell: [3, 2] }, c)); assert.throws(() => R.reduce(s, { type: 'aim', cell: [3, 6] }, c));
  assert.throws(() => R.reduce(s, { type: 'weapon', id: 's4' }, c)); assert.throws(() => R.reduce(s, { type: 'fire' }, c));
  s.inv.a.s4 = 1; s = R.reduce(s, { type: 'weapon', id: 's4' }, c);
  for (let i = 0; i < 4; i++) s = R.reduce(s, { type: 'aim', cell: [i, 8] }, c);
  assert.throws(() => R.reduce(s, { type: 'aim', cell: [9, 8] }, c));
});
test('bắn thường chỉ một ô, bấm ô khác thì đổi mục tiêu, dùng vô hạn', () => {
  let { s, c } = start(); s = toAttack(s, c); assert.equal(s.attack.weapon, 'shot');
  s = shoot(s, c, [[2, 8], [3, 9]]); assert.deepEqual(s.last.cells, [[3, 9]]); assert.equal(s.inv.a.shot, -1);
});
test('mỗi đội có 25 ô kỹ năng rải cả trong nhà lẫn đất trống, đủ 13 loại, không trùng ô có người', () => {
  let inHouse = 0, all = 0;
  for (let i = 0; i < 300; i++) { const { s } = start({ randomMap: i % 3 === 0 }, i);
    for (const t of ['a', 'b']) { const h = s.loot.filter(o => o.team === t); assert.equal(h.length, 25); assert.equal(new Set(h.map(o => M.key(o.cell))).size, 25); assert.deepEqual([...new Set(h.map(o => o.item))].sort(), CTC.SKILLS.slice().sort());
      assert.ok(h.every(o => M.teamAt(s.cfg, o.cell) === t && !s.units.some(u => M.key(u.cell) === M.key(o.cell)))); all += 25; inHouse += h.filter(o => M.at(s, o.cell)).length; }
    assert.equal(R.publicView(s).loot.length, 0); assert.ok(!JSON.stringify(R.publicView(s)).includes('"item"')); }
  assert.ok(inHouse / all > .2 && inHouse / all < .45);
});
test('tia ngẫu nhiên và mưa đạn: đủ số ô, không trùng, đúng đất địch, trúng nhà đúng bằng tỷ lệ ô nhà', () => {
  for (const [id, n] of [['r4', 4], ['r6', 6], ['r8', 8], ['rain', 16]]) { let hit = 0; const N = 400;
    let { s, c } = start(); s = toAttack(s, c); s.inv.a[id] = 1; s = R.reduce(s, { type: 'weapon', id }, c);
    assert.throws(() => R.reduce(s, { type: 'aim', cell: [3, 8] }, c));
    for (let i = 0; i < N; i++) { const r = R.reduce(s, { type: 'fire' }, c); assert.equal(new Set(r.last.cells.map(M.key)).size, n); assert.ok(r.last.cells.every(x => M.teamAt(s.cfg, x) === 'b')); assert.equal(r.inv.a[id], r.last.items.filter(x => x === id).length); hit += r.last.hits.length; }
    const p = hit / N / n * 100; assert.ok(Math.abs(p - 76 / 224 * 100) < 5, id + ' ' + p); }
});
test('3×3 ngẫu nhiên: bốn vùng 9 ô không chồng nhau, rải khắp đất địch', () => {
  let { s, c } = start(); s = toAttack(s, c); s.inv.a.m33 = 1; s = R.reduce(s, { type: 'weapon', id: 'm33' }, c); assert.throws(() => R.reduce(s, { type: 'aim', cell: [3, 8] }, c)); const seen = new Set();
  for (let i = 0; i < 300; i++) { const l = R.reduce(s, { type: 'fire' }, c).last; assert.equal(l.groups.length, 4); assert.equal(l.cells.length, 36); assert.ok(l.cells.every(x => M.teamAt(s.cfg, x) === 'b')); l.cells.forEach(x => seen.add(M.key(x))); }
  assert.equal(seen.size, 224);
});
test('luân phiên theo câu: câu lẻ A, câu chẵn B trả lời trước, dù ai bắn, bị cướp lượt hay cả hai cùng sai', () => {
  let { s, c } = start(); const who = [], go = t => { s = R.reduce(s, { type: t }, c); }, pick = i => { s = R.reduce(s, { type: 'pick', i }, c); go('answer'); };
  ['đúng', 'cướp', 'cướp', 'sai', 'đúng', 'sai', 'cướp', 'đúng'].forEach((k, i) => {
    go('ask'); const ok = s.q.correctAnswer, t = i % 2 ? 'b' : 'a', o = t === 'a' ? 'b' : 'a'; assert.equal(s.q.turn, t);
    if (k !== 'đúng') { pick((ok + 1) % 4); assert.equal(s.q.turn, o); } pick(k === 'sai' ? (ok + 2) % 4 : ok); go('next');
    if (k === 'sai') { assert.equal(s.attack, null); who.push('-'); return; }
    assert.equal(s.attack.team, k === 'cướp' ? o : t); who.push(s.attack.team); s = shoot(s, c, [[i, s.attack.team === 'a' ? 10 : 3]]); });
  assert.equal(who.join(''), 'aab-a-bb');
});
test('3×3 và pháo bốn phát nằm trọn trong đất địch, không quá 4 vị trí', () => {
  let { s, c } = start(); s = toAttack(s, c); s.inv.a.p33 = s.inv.a.cannon = 1; s = R.reduce(s, { type: 'weapon', id: 'p33' }, c);
  for (let x = 0; x < 32; x++) for (let y = 8; y < 15; y++) { const a = R.reduce(s, { type: 'aim', cell: [x, y] }, c).attack.cells; assert.equal(a.length, 9); assert.ok(a.every(q => M.teamAt(s.cfg, q) === 'b')); }
  s = R.reduce(s, { type: 'weapon', id: 'cannon' }, c); for (const x of [2, 3, 12, 20]) s = R.reduce(s, { type: 'aim', cell: [x, 10] }, c);
  assert.throws(() => R.reduce(s, { type: 'aim', cell: [28, 10] }, c));
  s = R.reduce(s, { type: 'fire' }, c); assert.equal(s.last.groups.length, 4); assert.equal(s.last.cells.length, 30); assert.equal(s.inv.a.cannon, s.last.items.filter(i => i === 'cannon').length + (s.last.bonus ? 1 : 0));   // hết viên vừa bắn, chỉ còn phần vừa nhặt hoặc được thưởng
});
const all = (s, c, b) => { s.inv.a.s8 = 1; s = R.reduce(s, { type: 'weapon', id: 's8' }, c); return shoot(s, c, M.cells(b)); };
test('trúng ô đang đứng là chết ngay dù nhà chưa sập; bật luật cũ thì phải sập nhà', () => {
  for (const death of ['cell', 'building']) { let { s, c } = start({ death }); s = toAttack(s, c); const u = s.units.find(x => x.id === 'bu1'), b = s.buildings.find(x => x.team === 'b' && x.w * x.h >= 4), alive = q => q.units.find(x => x.id === 'bu1').alive;
    s.units.forEach(x => { if (x.bid === b.id) x.bid = x.cell = null; }); u.bid = b.id; u.cell = [b.x, b.y];
    assert.ok(alive(shoot(s, c, [[b.x + 1, b.y]]))); assert.equal(alive(shoot(s, c, [[b.x, b.y]])), death === 'building'); assert.ok(!alive(all(s, c, b))); }
});
test('trúng ô có kỹ năng là nhận ngay, trong nhà hay đất trống; trúng ô khác thì không', () => {
  let { s, c } = start(); s = toAttack(s, c); const spots = new Map(s.loot.filter(o => o.team === 'b').map(o => [M.key(o.cell), o.item]));
  for (let x = 0; x < 32; x++) for (let y = 8; y < 15; y++) { const it = spots.get(M.key([x, y])), q = shoot(s, c, [[x, y]]); assert.deepEqual(q.last.items, it ? [it] : []); if (it) { assert.equal(q.inv.a[it], 1); assert.equal(q.loot.length, s.loot.length - 1); } }
});
test('siêu bom 6×6: 36 ô nằm trọn trong đất địch', () => {
  let { s, c } = start(); s = toAttack(s, c); s.inv.a.p66 = 1; s = R.reduce(s, { type: 'weapon', id: 'p66' }, c);
  for (const x of [0, 9, 31]) { const l = R.reduce(R.reduce(s, { type: 'aim', cell: [x, 14] }, c), { type: 'fire' }, c).last; assert.equal(l.cells.length, 36); assert.ok(l.cells.every(q => M.teamAt(s.cfg, q) === 'b')); }
});
test('hạ thủ lĩnh: được thưởng pháo và chơi tiếp; bật luật cũ thì thắng ngay', () => {
  for (const leader of ['bonus', 'win']) { let { s, c } = start({ leader }); s = toAttack(s, c); const b = s.buildings.find(x => x.team === 'b' && x.kind === 'small');
    s.units.forEach(x => { if (x.bid === b.id) x.bid = x.cell = null; }); Object.assign(s.units.find(x => x.id === 'bu0'), { bid: b.id, cell: [b.x, b.y] });
    s = shoot(s, c, M.cells(b)); assert.equal(s.phase, leader === 'win' ? 'over' : 'battle'); assert.equal(s.inv.a.cannon, leader === 'win' ? 0 : 1); }
});
test('nơi phóng ngẫu nhiên, trên đất trống của đội bắn, không phụ thuộc vị trí quân', () => {
  const seen = new Set();
  for (let i = 0; i < 200; i++) {
    let { s, c } = start({}, 3); s = toAttack(s, c); const r = seed => { let q = R.reduce(s, { type: 'aim', cell: [0, 12] }, c); return R.reduce(q, { type: 'fire' }, { ...c, rng: M.rng(seed) }).last.from; };
    const f = r(i); assert.equal(f.length, 1); assert.equal(M.teamAt(s.cfg, f[0]), 'a'); assert.equal(M.at(s, f[0]), null); seen.add(M.key(f[0]));
    s.units.filter(u => u.team === 'a').forEach((u, k) => { u.cell = [14 + k % 4, k >> 2]; u.bid = 'a0'; }); assert.deepEqual(r(i), f);
  }
  assert.ok(seen.size > 60);
});
test('màn chiếu không nhận vị trí quân hay đáp án', () => {
  let { s, c } = start(); s = R.reduce(s, { type: 'ask' }, c); const p = R.publicView(s);
  assert.ok(p.units.every(u => !u.cell && !u.bid)); assert.ok(!('correctAnswer' in p.q));
});
test('300 trận ngẫu nhiên đều kết thúc và giữ đúng luật', () => {
  let shots = 0, ended = 0;
  for (let g = 0; g < 300; g++) {
    let { s, c } = start({ randomMap: g % 3 === 0, hpPerCell: g % 5 === 0 ? 2 : 1, death: g % 4 === 0 ? 'cell' : 'building', first: g % 2 ? 'alternate' : 'a' }, g);
    for (let i = 0; i < 2000 && s.phase === 'battle'; i++) {
      if (s.step === 'idle') s = R.reduce(s, { type: 'ask' }, c);
      else if (s.step === 'question') { const o = [0, 1, 2, 3].filter(x => !s.q.out.some(y => y.pick === x)); s = R.reduce(R.reduce(s, { type: 'pick', i: c.rng() < .6 ? s.q.correctAnswer : o[Math.floor(c.rng() * o.length)] }, c), { type: 'answer' }, c); }
      else if (s.step === 'reveal') s = R.reduce(s, { type: 'next' }, c);
      else {
        const t = s.attack.team, own = Object.keys(W).filter(k => R.owns(s, t, k)), id = own[Math.floor(c.rng() * own.length)], before = R.totalHp(s, R.other(t)), mine = R.totalHp(s, t);
        s = R.reduce(s, { type: 'weapon', id }, c);
        if (R.auto(W[id])) s = R.reduce(s, { type: 'fire' }, c); else { const cs = s.buildings.filter(b => b.team !== t).flatMap(M.cells).filter(x => R.targetable(s, x)).sort(() => c.rng() - .5).slice(0, W[id].n || 1);
        s = shoot(s, c, cs); } shots++;
        assert.equal(before - R.totalHp(s, R.other(t)), s.last.hits.length); assert.equal(R.totalHp(s, t), mine);
        for (const b of s.buildings) if (R.dead(s, b)) assert.ok(!s.units.some(u => u.bid === b.id && u.alive));
      }
    }
    assert.equal(s.phase, 'over'); ended += /bị loại/.test(s.reason) && !/Hết/.test(s.reason);
  }
  console.log('trung bình', (shots / 300).toFixed(1), 'lượt bắn;', ended, '/ 300 trận thắng trước khi hết câu hỏi');
});
test('nhập JSON: báo câu lỗi, tránh trùng id', () => {
  assert.throws(() => Q.merge(bank, '[{"question":"x","answers":["1"],"correctAnswer":0}]'), /Câu thứ 1/); assert.throws(() => Q.merge(bank, 'abc'));
  const r = Q.merge(bank, JSON.stringify([bank[0]])); assert.equal(r.length, bank.length + 1); assert.equal(new Set(r.map(q => q.id)).size, r.length);
  assert.ok(bank.every(q => new Set(q.answers).size === 4));
});
test('Bom rải thảm trúng 32 ô ngẫu nhiên khắp đất địch, Kết thúc mọi thứ rơi 12 vùng 2×2 không chồng nhau', () => {
  let { s, c } = start(); s = toAttack(s, c); s.inv.a.arrow = s.inv.a.doom = 1; const seen = {};
  const ar = R.reduce(s, { type: 'weapon', id: 'arrow' }, c); assert.throws(() => R.reduce(ar, { type: 'aim', cell: [3, 8] }, c));
  for (let i = 0; i < 600; i++) { const l = R.reduce(ar, { type: 'fire' }, c).last; assert.equal(new Set(l.cells.map(M.key)).size, 32); assert.ok(l.cells.every(q => M.teamAt(s.cfg, q) === 'b')); assert.ok(new Set(l.cells.map(q => q[1])).size > 1); l.cells.forEach(q => { seen[M.key(q)] = (seen[M.key(q)] || 0) + 1; }); }
  assert.equal(Object.keys(seen).length, 224); assert.ok(Object.values(seen).every(n => n > 45 && n < 135));   // trung bình 86 lần mỗi ô
  const dm = R.reduce(s, { type: 'weapon', id: 'doom' }, c);
  for (let i = 0; i < 300; i++) { const l = R.reduce(dm, { type: 'fire' }, c).last; assert.equal(l.groups.length, 12); assert.ok(l.groups.every(g => g.length === 4)); assert.equal(new Set(l.cells.map(M.key)).size, 48); assert.ok(l.cells.every(q => M.teamAt(s.cfg, q) === 'b')); }
  s.scars = M.cells({ x: 0, y: 7, w: 32, h: 5 }); s.buildings.forEach(b => { if (b.team === 'b' && b.y + b.h - 1 < 12) M.cells(b).forEach(q => { b.hit[M.key(q)] = 1; }); });   // không phí mũi tên vào ô đã nát
  const b2 = R.reduce(s, { type: 'weapon', id: 'arrow' }, c), l2 = R.reduce(b2, { type: 'fire' }, c).last; assert.ok(l2.cells.length && l2.cells.every(q => R.targetable(b2, q)));
});
test('hết 30 câu hỏi: ai còn sống là thắng, không phân biệt đội', () => {
  for (const [a, b] of [[7, 7], [7, 1], [2, 5]]) { let { s, c } = start(); assert.equal(s.cfg.turns, 30);
    for (let i = 0; i < 30; i++) { assert.ok(!R.lastTurn(s)); s = R.reduce(R.reduce(s, { type: 'ask' }, c), { type: 'skip' }, c); }
    for (const [t, n] of [['a', a], ['b', b]]) s.units.filter(u => u.team === t).slice(n).forEach(u => { u.alive = false; });
    s = R.reduce(s, { type: 'ask' }, c); assert.equal(s.phase, 'over'); assert.equal(s.winner, null); assert.equal(s.qn, 30); assert.equal(s.reason, `Hết 30 câu hỏi, ${a + b} người còn sống sót.`); assert.ok(s.units.filter(u => u.alive).every(u => s.log[0].text.includes(u.name))); }
});

test('đặt tên người chơi: nhận tên đã nhập, ô trống dùng tên có sẵn, cắt tên quá dài', () => {
  const c = { rng: M.rng(1), now: 0, bank: [] }, s = R.reduce(R.create(CTC.DEFAULTS, 1), { type: 'names', names: { a: ['  Chị   Bảy ', '', 'x'.repeat(40)], b: null } }, c), n = t => s.units.filter(u => u.team === t).map(u => u.name);
  assert.equal(n('a')[0], 'Chị Bảy'); assert.equal(n('a')[1], CTC.NAMES.a[1]); assert.equal(n('a')[2].length, 16); assert.deepEqual(n('b'), CTC.NAMES.b);
});
test('bảng loại đạn: mỗi bên có đủ mọi loại, màn chiếu chỉ nhận số lượng, nhặt rồi thì bớt đi', () => {
  for (let i = 0; i < 100; i++) { const { s } = start({ skillCells: i % 2 ? 25 : 5 }, i), p = R.publicView(s).stock; assert.deepEqual(p, R.stock(s)); for (const t of ['a', 'b']) for (const k of CTC.SKILLS) assert.ok(p[t][k][0] >= 1 && p[t][k][0] === p[t][k][1], k); assert.ok(p.a.cannon[0] === 1); }
  let { s, c } = start(); s = toAttack(s, c); const o = s.loot.find(q => q.team === 'b' && q.item === 'cannon'), q = shoot(s, c, [o.cell]); assert.equal(q.inv.a.cannon, 1); assert.deepEqual(R.stock(q).b.cannon, [0, 1]); assert.deepEqual(R.stock(R.publicView(q)).b.cannon, [0, 1]);
});
test('mỗi trận hỏi 30 câu khác nhau trong 100 câu, thứ tự ngẫu nhiên, từ dễ đến khó', () => {
  assert.equal(bank.length, 100); assert.equal(new Set(bank.map(q => q.question)).size, 100); for (const l of [1, 2, 3, 4]) assert.equal(bank.filter(q => q.level === l).length, 25); const orders = new Set(), seen = new Set();
  for (let i = 0; i < 60; i++) { let { s, c } = start({}, i); const ids = [], lv = []; for (let k = 0; k < 30; k++) { s = R.reduce(s, { type: 'ask' }, c); ids.push(s.q.id); lv.push(s.q.level); s = R.reduce(s, { type: 'skip' }, c); } assert.equal(new Set(ids).size, 30); assert.deepEqual(lv, lv.slice().sort()); assert.deepEqual([1, 2, 3, 4].map(l => lv.filter(x => x === l).length), [8, 7, 8, 7]); orders.add(ids.join()); ids.forEach(x => seen.add(x)); s = R.reduce(s, { type: 'ask' }, c); assert.equal(s.phase, 'over'); }
  assert.equal(orders.size, 60); assert.equal(seen.size, 100);
});
test('đổi bộ câu hỏi: bỏ câu mẫu cũ, giữ câu tự thêm, câu không ghi mức vẫn được hỏi', () => {
  const mine = { id: 41, question: 'Câu tự thêm?', answers: ['1', '2', '3', '4'], correctAnswer: 0, timeLimit: 20, category: 'Chung' }, up = Q.upgrade([{ ...mine, id: 1, question: 'Thủ đô của Australia là thành phố nào?' }, mine]);
  assert.equal(up.length, 101); assert.deepEqual(up[100], { ...mine, id: 101 }); assert.equal(Q.check(up[0]).level, 1); assert.throws(() => Q.check({ ...mine, level: 9 }));
  let { s } = start(); const c = { rng: () => .999, now: 0, bank: up }; s = R.reduce(s, { type: 'ask' }, c); assert.equal(s.q.id, 101);
  let z = start({ turns: 0 }).s; const all = []; for (let i = 0; i < 100; i++) { z = R.reduce(z, { type: 'ask' }, ctx(1)); all.push(z.q.level); z = R.reduce(z, { type: 'skip' }, ctx(1)); if (R.giftDue(z)) { z = R.reduce(R.reduce(z, { type: 'gift' }, ctx(1)), { type: 'take' }, ctx(1)); } } assert.deepEqual(all, all.slice().sort());
});
test('đầu trận mỗi đội chỉ có 1 đạn 4 ô tự chọn, mỗi loại giấu ít nhất 2 ô, siêu phẩm 1 ô', () => {
  const { s } = start({ start: DEFAULTS.start }); for (const t of ['a', 'b']) { assert.deepEqual(Object.entries(s.inv[t]).filter(e => e[1] > 0), [['s4', 1]]); for (const k of CTC.SKILLS) { assert.equal(s.deal[t][k], ['p66', 'arrow', 'doom', 'cannon'].includes(k) ? 1 : ['r4', 'r6', 's4'].includes(k) ? 3 : 2, k); } assert.equal(s.loot.filter(o => o.team === t).length, 25); }
});
test('quà mốc câu 10, 20, 25: đúng đội, đúng danh sách, phải trao mới hỏi tiếp', () => {
  const LIST = { 10: ['r8', 's6', 's8', 'p33'], 20: ['m33', 'rain', 'p66'], 25: ['p66', 'arrow', 'doom', 'cannon'] }, seen = {};
  for (let i = 0; i < 90; i++) { let { s, c } = start({}, i); const at = [];
    while (s.phase === 'battle') {
      if (R.giftDue(s)) { at.push(s.qn); const m = i % 3; s.inv.a.r4 = m === 0 ? R.bag(s, 'b') + 2 : 0; s.inv.b.r4 = 0; for (const k of globalThis.CTC.SKILLS) if (m && k !== 'r4') s.inv.a[k] = s.inv.b[k] = 0; if (m === 1) s.units[1].alive = false;
        const b = structuredClone(s); s = R.reduce(s, { type: 'gift' }, c); assert.deepEqual(s.gift.to.map(q => q.team), [['b'], ['a'], ['a', 'b']][m]); assert.deepEqual(s.inv, b.inv); assert.throws(() => R.reduce(s, { type: 'ask' }, c)); assert.throws(() => R.reduce(s, { type: 'gift' }, c));
        s = R.reduce(s, { type: 'take' }, c); for (const t of ['a', 'b']) { const q = s.gift.to.find(z => z.team === t); if (q) { assert.ok(LIST[s.qn].includes(q.item)); (seen[s.qn] = seen[s.qn] || new Set()).add(q.item); } assert.equal(R.bag(s, t), R.bag(b, t) + (q ? 1 : 0)); } assert.throws(() => R.reduce(s, { type: 'take' }, c)); assert.ok(!R.giftDue(s)); }
      s = R.reduce(s, { type: 'ask' }, c); if (s.phase === 'battle') s = R.reduce(s, { type: 'skip' }, c);
    } assert.deepEqual(at, [10, 20, 25]); }
  for (const k in LIST) assert.equal(seen[k].size, LIST[k].length);
  let { s } = start({ gifts: false }); s.qn = 10; assert.ok(!R.giftDue(s)); s = start({ turns: 10 }).s; s.qn = 10; assert.ok(!R.giftDue(s));
});
test('vòng quay sau câu 15: đủ 14 ô, mỗi đội một lần, đội ít đạn quay trước, phải quay xong mới hỏi tiếp', () => {
  const items = globalThis.CTC.WHEEL.items, seen = new Set(); assert.deepEqual([...items].sort(), Object.keys(W).sort());
  for (let i = 0; i < 80; i++) { const { s: s0, c } = start({ gifts: false }, i); let s = s0; s.qn = 15; if (i % 2) s.inv.a.r4 = 2; assert.ok(R.wheelDue(s)); const act = t => { s = R.reduce(s, { type: t }, c); };
    act('wheel'); assert.deepEqual(s.wheel.order, i % 2 ? ['b', 'a'] : ['a', 'b']); assert.throws(() => act('ask')); assert.throws(() => act('keep')); assert.throws(() => act('wheel'));
    for (const t of s.wheel.order) { const b = structuredClone(s.inv); act('spin'); const k = s.wheel.item; seen.add(k); assert.deepEqual(s.inv, b); assert.throws(() => act('spin')); act('keep'); if (k !== 'shot') b[t][k]++; assert.deepEqual(s.inv, b); }
    assert.ok(!s.wheel.open && !R.wheelDue(s)); act('ask'); assert.equal(s.qn, 16); }
  assert.equal(seen.size, 14); const { s } = start({ wheel: false }); s.qn = 15; assert.ok(!R.wheelDue(s));
});
