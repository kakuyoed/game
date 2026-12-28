// Chạy: node --test
const test = require('node:test'), assert = require('node:assert');
for (const f of ['config', 'map', 'rules', 'questions']) require('../js/' + f + '.js');
const { rules: R, map: M, questions: Q, DEFAULTS, WEAPONS: W, KINDS } = globalThis.CTC;
const bank = Q.sample();
const ctx = seed => ({ rng: M.rng(seed), now: 1000, bank });
const start = (cfg = {}, seed = 1) => {
  const c = ctx(seed); let s = R.create({ ...DEFAULTS, ...cfg }, seed);
  for (const a of ['scatter', 'ready', 'scatter', 'ready']) s = R.reduce(s, { type: a }, c);
  return { s, c };
};
const toAttack = (s, c) => { s = R.reduce(s, { type: 'ask' }, c); s = R.reduce(s, { type: 'pick', i: s.q.correctAnswer }, c); s = R.reduce(s, { type: 'answer' }, c); return R.reduce(s, { type: 'next' }, c); };
const shoot = (s, c, cells) => { for (const cell of cells) s = R.reduce(s, { type: 'aim', cell }, c); return R.reduce(s, { type: 'fire' }, c); };

test('bản đồ mặc định: 21 nhà, 60 ô mỗi đội, không chồng nhau', () => {
  const s = R.create(DEFAULTS, 1);
  for (const t of ['a', 'b']) {
    const cs = s.buildings.filter(b => b.team === t).flatMap(M.cells);
    assert.equal(cs.length, 60); assert.equal(new Set(cs.map(M.key)).size, 60);
    assert.ok(cs.every(c => M.teamAt(s.cfg, c) === t));
  }
});
test('mỗi người đứng một ô nguyên trong nhà đội mình, đúng sức chứa', () => {
  for (let i = 0; i < 200; i++) {
    const { s } = start({ randomMap: i % 2 === 1, cols: i % 4 === 3 ? 16 : 32, depth: i % 4 === 3 ? 4 : 6 }, i);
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
  let { s, c } = start(); s = R.reduce(s, { type: 'ask' }, c); assert.equal(s.q.turn, 'a');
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
  assert.throws(() => R.reduce(s, { type: 'weapon', id: 'p44' }, c)); assert.throws(() => R.reduce(s, { type: 'fire' }, c));
  for (let i = 0; i < 4; i++) s = R.reduce(s, { type: 'aim', cell: [i, 8] }, c);
  assert.throws(() => R.reduce(s, { type: 'aim', cell: [9, 8] }, c));
});
test('vùng 3×3, 4×4 luôn nằm trọn trong đất đối phương', () => {
  let { s, c } = start({ start: { ...DEFAULTS.start, p44: 1 } }); s = toAttack(s, c);
  for (const id of ['p33', 'p44']) { s = R.reduce(s, { type: 'weapon', id }, c);
    for (let x = 0; x < 32; x++) for (let y = 7; y < 13; y++) { const a = R.reduce(s, { type: 'aim', cell: [x, y] }, c).attack.cells; assert.equal(a.length, W[id].w * W[id].h); assert.ok(a.every(q => M.teamAt(s.cfg, q) === 'b')); } }
});
test('nhà sập thì người trong đó chết, không rơi đồ; nhà trống thì rơi đồ', () => {
  let { s, c } = start({ dropRate: 100 }); s = toAttack(s, c);
  const b = s.buildings.find(x => x.team === 'b' && x.kind === 'barr');
  s.units.forEach(u => { if (u.bid === b.id) { u.bid = null; u.cell = null; } });
  const u = s.units.find(x => x.id === 'bu1'); u.bid = b.id; u.cell = [b.x, b.y];
  const part = shoot(s, c, M.cells(b).slice(0, 3)); assert.ok(part.units.find(x => x.id === 'bu1').alive);
  const full = shoot(s, c, M.cells(b)); assert.ok(!full.units.find(x => x.id === 'bu1').alive); assert.equal(full.drops.length, 0);
  u.bid = u.cell = null; const empty = shoot(s, c, M.cells(b)); assert.equal(empty.drops.length, 1); assert.equal(empty.last.items.length, 1);
});
test('hạ thủ lĩnh là thắng ngay', () => {
  let { s, c } = start(); s = toAttack(s, c); const b = s.buildings.find(x => x.team === 'b' && x.kind === 'small');
  Object.assign(s.units.find(x => x.id === 'bu0'), { bid: b.id, cell: [b.x, b.y] });
  s = shoot(s, c, M.cells(b)); assert.equal(s.winner, 'a'); assert.equal(s.phase, 'over'); assert.throws(() => R.reduce(s, { type: 'ask' }, c));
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
        const cs = s.buildings.filter(b => b.team !== t).flatMap(M.cells).filter(x => R.targetable(s, x)).sort(() => c.rng() - .5).slice(0, W[id].n || 1);
        s = shoot(s, c, cs); shots++;
        assert.equal(before - R.totalHp(s, R.other(t)), s.last.hits.length); assert.equal(R.totalHp(s, t), mine);
        for (const b of s.buildings) if (R.dead(s, b)) assert.ok(!s.units.some(u => u.bid === b.id && u.alive));
        for (const d of s.drops) assert.ok(!s.units.some(u => u.bid === d.bid));
      }
    }
    assert.equal(s.phase, 'over'); ended += /bị loại/.test(s.reason);
  }
  console.log('trung bình', (shots / 300).toFixed(1), 'lượt bắn;', ended, '/ 300 trận thắng trước khi hết câu hỏi');
});
test('nhập JSON: báo câu lỗi, tránh trùng id', () => {
  assert.throws(() => Q.merge(bank, '[{"question":"x","answers":["1"],"correctAnswer":0}]'), /Câu thứ 1/); assert.throws(() => Q.merge(bank, 'abc'));
  const r = Q.merge(bank, JSON.stringify([bank[0]])); assert.equal(r.length, bank.length + 1); assert.equal(new Set(r.map(q => q.id)).size, r.length);
  assert.ok(bank.every(q => new Set(q.answers).size === 4));
});
