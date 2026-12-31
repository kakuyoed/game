/* Giao diện. Cửa sổ MC giữ trạng thái và gửi bản đã lọc cho màn chiếu (#chieu). */
{
  const { rules: R, map: M, questions: Q, WEAPONS: W, KINDS, DEFAULTS } = CTC;
  const $ = id => document.getElementById(id), T = t => 'Đội ' + t.toUpperCase(), tl = t => 'đội ' + t.toUpperCase();
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const store = { get(k, d) { try { const v = localStorage.getItem('ctc.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('ctc.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } } };
  const pickKeys = (d, c) => Object.fromEntries(Object.keys(d).map(k => [k, c && c[k] !== undefined ? c[k] : d[k]]));
  const cfgOf = c => ({ ...pickKeys(DEFAULTS, c), ...Object.fromEntries(['start', 'skillWeights'].map(k => [k, pickKeys(DEFAULTS[k], (c || {})[k])])) });
  let PROJ = location.hash === '#chieu';
  if (store.get('set', 0) < 1) { store.set('bank', Q.upgrade(store.get('bank', null))); const a = store.get('auto', null); if (a) store.set('auto', { ...a, used: [] }); store.set('set', 1); }   // thay bộ câu mẫu cũ bằng bộ mới, một lần
  if (store.get('set', 0) < 2) { store.set('bank', Q.fix(store.get('bank', null) || Q.sample())); store.set('set', 2); }
  let bank = store.get('bank', null) || Q.sample(), cfg = cfgOf(store.get('cfg13', null) || { ...(store.get('cfg12', null) || { ...(store.get('cfg11', null) || { ...(store.get('cfg10', null) || { ...(store.get('cfg9', null) || { ...(store.get('cfg8', null) || { ...(store.get('cfg7', null) || { ...(store.get('cfg6', null) || { ...(store.get('cfg5', null) || { ...(store.get('cfg4', null) || { ...store.get('cfg3', {}), first: undefined, skillHouses: undefined }), start: undefined }), death: undefined }), skillCells: undefined, skillWeights: undefined }), skillCells: undefined }), start: undefined, skillWeights: undefined }), start: undefined }), start: undefined }), start: undefined }), depth: undefined });
  let soundOn = true, S = null, rev = 0, sel = null, hover = null, eye = false, zoom = 1, projAt = 0, winHidden = false, view = null;
  const sound = new CTC.Sound(), board = new CTC.Board($('world'), sound), party = new CTC.Party($('party'), () => sound.pop());
  const tet = () => CTC.tet.on(S), GREET = `<p class="greet">${CTC.tet.hello}<small>${CTC.tet.year}</small></p>`;
  const HOLD = 2200, HUE = { a: ['#1f5fe0', '#86b6ff', '#ffd21f', '#fff'], b: ['#e02f2f', '#ff9f8a', '#ffd21f', '#fff'] }, GALA = ['#ffd21f', '#ff5a4d', '#5aa2ff', '#7df0a0', '#ff9be0'];
  let hold = null; let trying = null, trial = ''; const real = () => trying ? trying.keep : hold ? hold.n : S;   // hold: đáp án đã chốt, đang chờ hồi hộp rồi mới báo đúng sai
  const may = () => soundOn && (PROJ || Date.now() - projAt > 5000), music = new CTC.Music(() => { sound.on = may(); return sound.line(); }); music.vol = store.get('music', 1);
  const html = (id, h) => { const el = $(id); if (el._h === h) return; const f = document.activeElement && el.contains(document.activeElement) ? document.activeElement.id : ''; el._h = h; el.innerHTML = h; if (f && $(f)) $(f).focus(); };
  const face = (lead, c = '') => `<svg class="face ${c}" viewBox="0 0 16 16" aria-hidden="true"><use href="#${lead ? 'lead' : 'sol'}"/></svg>`;
  const icon = id => `<svg viewBox="0 0 24 24" aria-hidden="true">${CTC.glyph(id)}</svg>`;
  let sayT = 0; const say = (t, err) => { const e = $('say'); e.textContent = t; e.className = err ? 'err' : ''; e.hidden = false; clearTimeout(sayT); sayT = setTimeout(() => { e.hidden = true; }, err ? 2600 : 4200); };

  CTC.app = { get state() { return real(); }, board, get music() { return music.now(); } };   // tiện kiểm thử

  /* ---------- Trạng thái và đồng bộ ---------- */
  const link = new CTC.Link((m, reply) => {
    if ('take' in m) { if (!PROJ) { if (dlg.open) dlg.close(); beProj(); } return; }   // cửa sổ kia vừa nhận quyền điều khiển, cửa sổ này thành màn chiếu
    if ('demo' in m) { if (PROJ && S) runTry(m.demo); return; }
    if ('music' in m) { if (PROJ) { music.vol = m.music; soundOn = m.sound; } return; }
    if (PROJ && 'cross' in m) { board.cross(S && S.attack && !isBusy() ? m.cross : null); return; }
    if ('film' in m) { if (PROJ && m.film === 'skip') { skipped = m.seq; if (film && film.seq === m.seq) film.end(); } else if (!PROJ && m.film === 'end') { ended = m.seq; if (film && film.far && film.seq === m.seq) film.end(); } return; }
    if (PROJ) { if (m.state && m.rev > rev) { rev = m.rev; accept(m.state); } else if (m.state && !S) { rev = m.rev; accept(m.state); } }
    else if (m.hello && S) { projAt = Date.now(); reply({ state: R.publicView(real()), rev }); reply({ music: music.vol, sound: soundOn }); dot(); }
  });
  const hello = () => { link.send({ hello: 1 }); if (window.opener) try { window.opener.postMessage({ tag: 'cong-thanh-chien', body: { hello: 1 } }, '*'); } catch (e) { /* cửa sổ MC đã đóng */ } };
  const dot = () => { $('dot').className = Date.now() - projAt < 5000 ? 'on' : ''; };
  // Kỹ năng vừa nhặt: thẻ bật lên từ ô trúng đạn, rồi bay vào túi của đội nhận và biến mất
  function loot(item, c, t) {
    const e = document.createElement('div'), p = c.x === undefined ? board.spot(c) : c, kit = () => document.querySelector(`.team.${t} .kit`);
    e.className = 'loot ' + t; e.setAttribute('role', 'status'); e.setAttribute('aria-label', T(t) + ' nhận được ' + W[item].name); e.innerHTML = `${icon(item)}<b>${W[item].name}</b>`; document.body.append(e);
    // nhãn nhỏ nằm ngay trên ô vừa trúng; đụng nhãn khác thì nhích lên
    const w = e.offsetWidth, h = e.offsetHeight, X = Math.max(w / 2 + 6, Math.min(innerWidth - w / 2 - 6, p.x)); let Y = Math.max(h / 2 + 6, p.y - h - 14 * innerWidth / 1500);
    for (let i = 0; i < 12 && [...document.querySelectorAll('.loot')].some(q => q !== e && Math.abs(q.dataset.x - X) < (q.offsetWidth + w) / 2 && Math.abs(q.dataset.y - Y) < h + 3); i++) Y -= h + 4;
    e.dataset.x = X; e.dataset.y = Y;
    const k = kit(), r = k ? k.getBoundingClientRect() : { left: innerWidth / 2, top: 0, width: 0, height: 0 }, at = (x, y, z, o = 1) => ({ transform: `translate(${x - w / 2}px,${y - h / 2}px) scale(${z})`, opacity: o }), x2 = r.left + r.width / 2, y2 = r.top + r.height / 2;
    const a = e.animate([{ ...at(p.x, p.y, .1), easing: 'cubic-bezier(.2,1.6,.4,1)' }, { ...at(X, Y, 1), offset: .15 }, { ...at(X, Y, 1), offset: .64, easing: 'cubic-bezier(.6,-.15,.7,.6)' }, at(x2, y2, .12, .9)], { duration: 2500, fill: 'forwards' });
    a.onfinish = () => { e.remove(); const q = kit(); if (q) q.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)', filter: 'brightness(1.6)' }, { transform: 'scale(1)' }], 450); };
  }
  // Báo động trước siêu phẩm: viền bản đồ chớp đỏ, tên vũ khí hiện giữa màn hình
  function ult(id, t, ms) {
    const e = document.createElement('div'); e.className = 'ult'; e.setAttribute('role', 'status'); e.style.setProperty('--ms', ms + 'ms');
    e.innerHTML = `<p><small>Nguy hiểm</small><b>${W[id].name}</b></p>`; $('world').parentElement.append(e); setTimeout(() => e.remove(), ms);
  }
  const turns = s => s.cfg.turns > 0 ? '/' + s.cfg.turns : '';
  const opts = () => ({
    loot, ult,
    setup: true, hover,
    film: () => !!film && !film.far,
    skills: () => !PROJ && S.phase !== 'setup' && (eye || S.phase === 'over' && !view),
    show: u => PROJ ? S.phase === 'over' && !view : S.phase === 'setup' ? u.team === S.setupTeam : S.phase === 'over' && !view || eye,
  });
  /* ---------- Phim lúc có người bị loại ----------
     Đạn đang bay, sắp trúng người thì bản đồ dừng hình và cắt sang phim; hết phim bản đồ chạy tiếp, lúc đó đạn mới nổ.
     Có màn chiếu thì chỉ màn chiếu phát phim, cửa sổ MC giữ nút bỏ qua. Người chết ở mấy nhà thì khung chia bấy nhiêu ô. */
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let film = null, show = null, skipped = 0, ended = 0;
  const isBusy = () => board.busy() || !!film;
  const screen = () => show || (show = new CTC.Show($('screen')));
  const up = body => { link.send(body); if (window.opener) try { window.opener.postMessage({ tag: 'cong-thanh-chien', body }, '*'); } catch (e) { /* cửa sổ MC đã đóng */ } };
  let reel = null, wipe = null, remote = false;   // remote: phát bắn này do màn chiếu chiếu phim, chốt lúc bắn
  // Mở phim ra từ đúng ngôi nhà sắp trúng, hết phim thì khép về chỗ đó
  const iris = (out, cell, end) => { const b = $('film'), p = cell && board.spot(cell); if (wipe) wipe.cancel(); if (p) { b.style.setProperty('--x', p.x + 'px'); b.style.setProperty('--y', p.y + 'px'); } b.classList.add('iris'); const a = wipe = b.animate([{ '--r': '0%' }, { '--r': '118%' }], { duration: out ? 560 : 720, easing: out ? 'cubic-bezier(.5,0,.6,1)' : 'cubic-bezier(.45,0,.3,1)', direction: out ? 'reverse' : 'normal', fill: 'both' }), fin = () => { if (wipe !== a) return; wipe = null; a.cancel(); b.classList.remove('iris'); if (end) end(); }; a.onfinish = fin; setTimeout(fin, 1000); };
  const hideFilm = () => { if (wipe) { wipe.cancel(); wipe = null; } const b = $('film'); b.classList.remove('iris', 'bye'); b.hidden = true; b.style.visibility = ''; };
  const stopFilm = soft => { const f = film; film = null; reel = null; if (f) { clearTimeout(f.timer); lootRun('play'); } if (show) show.stop(); if (soft && f && !f.far && $('film').style.visibility !== 'hidden') { $('film').classList.add('bye'); iris(true, null, hideFilm); } else hideFilm(); };
  const cast = l => { const by = new Map(); for (const id of l.killed) { const u = S.units.find(x => x.id === id); if (u) by.set(u.bid || id, [...(by.get(u.bid || id) || []), { name: u.name, leader: u.type === 'leader' }]); } return [...by.values()]; };
  const afar = () => !PROJ && Date.now() - projAt < 5000, plays = l => l.killed.length && S.cfg.film !== false && !calm && CTC.Show && !remote;
  // Dựng phim ngầm từ lúc đạn rời bệ, tới lúc chuyển cảnh là có liền
  function readyFilm(l) { try { const foe = l.team === 'a' ? 'b' : 'a', b = $('film'); hideFilm(); b.style.visibility = 'hidden'; b.hidden = false; reel = { seq: l.seq, o: { team: foe, left: R.alive(S, foe).length, groups: cast(l), gun: { id: l.weapon, name: CTC.WEAPONS[l.weapon].name } } }; screen().prepare(reel.o); } catch (e) { console.warn('Không dựng được phim:', e.message); reel = null; hideFilm(); } }
  const lootRun = k => document.querySelectorAll('.loot').forEach(e => e.getAnimations().forEach(a => a[k]()));   // thẻ kỹ năng đang bay cũng dừng theo
  function playFilm(l, done, cell) {
    const by = cast(l), far = remote;
    if (!by.length || S.cfg.film === false || skipped === l.seq || far && ended === l.seq || !far && (calm || !CTC.Show)) { if (PROJ) up({ film: 'end', seq: l.seq }); done(false); return; }
    const f = film = { seq: l.seq, far };
    f.end = () => { if (film !== f) return; stopFilm(true); if (PROJ) up({ film: 'end', seq: f.seq }); done(true); render(); };
    lootRun('pause'); render();
    if (f.far) { f.timer = setTimeout(f.end, 30000); return; }   // phòng khi màn chiếu bị đóng giữa chừng
    const box = $('film'); if (!reel || reel.seq !== l.seq) readyFilm(l);
    f.timer = setTimeout(() => { if (film !== f) return; try { screen().play(reel.o, f.end, sound.line(), () => { box.style.visibility = ''; iris(false, cell); $('screen').animate([{ transform: 'scale(1.3)', filter: 'brightness(1.7)' }, { transform: 'none', filter: 'none' }], { duration: 900, easing: 'cubic-bezier(.2,.7,.2,1)' }); }); f.timer = setTimeout(f.end, 28000); } catch (e) { console.warn('Không chiếu được phim:', e.message); hideFilm(); f.end(); } }, 0);
  }
  const skipFilm = () => { if (PROJ || !film) return; skipped = film.seq; if (film.far) link.send({ film: 'skip', seq: film.seq }); film.end(); };
  $('f-skip').onclick = skipFilm;
  let primed = false; const prime = () => { if (primed || calm || !CTC.Show || S.cfg.film === false) return; primed = true; setTimeout(() => { if (isBusy() || !PROJ && Date.now() - projAt < 5000) { primed = false; return; } try { const h = $('film'); h.style.visibility = 'hidden'; h.hidden = false; screen().prime(); h.hidden = true; h.style.visibility = ''; } catch (e) { $('film').hidden = true; CTC.Show = null; } }, 900); };   // nạp sẵn đồ họa ngay khi vào trận
  function accept(n, own) {
    if (trying && !own) endTry();
    if (hold) { const h = hold; clearTimeout(h.t); hold = null; apply(h.n); }
    const o = S, q = n.q, last = q && q.out[q.out.length - 1];
    const pick = !o || n.cfg.drama === false || o.seed !== n.seed || o.step !== 'question' || !o.q || !q || q.n !== o.q.n ? null : n.step === 'reveal' && q.winner ? q.correctAnswer : q.out.length > o.q.out.length ? last.pick : null;
    if (pick === null) { apply(n); return; }
    hold = { n, pick, t: setTimeout(() => { hold = null; apply(n); }, HOLD) }; music.set(''); sound.on = may(); sound.roll(HOLD / 1000); render();
  }
  /* Xem thử: dựng trận giả để coi từng hiệu ứng, xong thì trả lại đúng trận đang chơi */
  function endTry() { if (!trying) return; const k = trying; trying = null; k.t.forEach(clearTimeout); dropHold(); stopFilm(); stopWhirl(); board.stop(); view = null; if (board.life) for (const t of ['a', 'b']) board.life.cheer(t, 0); S = k.keep; trial = ''; party.stop(); $('lone').hidden = true; winHidden = k.hid; feted = k.fete; document.querySelectorAll('.loot').forEach(e => e.remove()); render(); }
  function runTry(id) {
    endTry(); if (!id || !S || isBusy() || hold) return; const m = structuredClone(S); trying = { keep: S, hid: winHidden, fete: feted, t: [] }; const later = (ms, f) => trying.t.push(setTimeout(f, ms));
    winHidden = false; m.units.forEach(u => { u.cell = null; u.alive = true; }); Object.assign(m, { phase: 'battle', step: 'idle', q: null, attack: null, loot: [], arms: false, gift: null, wheel: null, last: null, winner: null, reason: 'Hết 30 câu hỏi' }); m.cfg.drama = true;
    const put = x => { S = x; render(); }, copy = f => { const c = structuredClone(m); f(c); return c; };
    if (id[0] === 'm') { trial = id.slice(2); later(14000, endTry); return; }
    if (id === 'right' || id === 'wrong') {
      const q = Q.sample()[0], p = id === 'right' ? q.correctAnswer : (q.correctAnswer + 1) % 4; m.qn = 1; m.step = 'question'; m.q = { ...q, n: 1, turn: 'a', pick: p, out: [], winner: null, endsAt: Date.now() + 20000, left: null, hidden: false }; put(m);
      later(1500, () => accept(copy(c => { c.q.endsAt += 9000; if (id === 'right') { c.step = 'reveal'; c.q.winner = 'a'; } else { c.q.out = [{ team: 'a', pick: p }]; c.q.pick = null; c.q.turn = 'b'; } }), true)); later(8500, endTry);
    } else if (id === 'lone') { m.units.forEach(u => { if (u.team === 'a' && u.type !== 'leader') u.alive = false; }); put(m); alarm('a', m.units.find(u => u.team === 'a' && u.alive).name); later(8000, endTry); }
    else if (id === 'wheel') {
      m.qn = CTC.WHEEL.at; const w = { n: m.qn, open: true, order: ['a', 'b'], item: null, turns: 0, got: [] }, at = i => CTC.WHEEL.items[(Math.floor(Date.now() / 1e4) * 5 + i * 3) % 14], go = f => accept(copy(c => { c.wheel = structuredClone(w); f(c.wheel); Object.assign(w, structuredClone(c.wheel)); }), true); put(m); go(() => {});
      [0, 1].forEach(i => { later(1200 + i * 9800, () => go(x => { x.item = at(i); x.turns++; })); later(10000 + i * 9800, () => go(x => { x.got.push({ team: x.order[i], item: x.item }); x.item = null; if (i) x.open = false; })); }); later(22500, endTry);
    }
    else if (id === 'raid' || id === 'heli') {   // bom 1 × 1 rơi liên tục, để nghe tiếng nổ
      const d = m.cfg.depth, all = M.cells({ x: 0, y: d + 1, w: m.cfg.cols, h: d }), k = id === 'raid' ? 'arrow' : 'rain', cs = Array.from({ length: W[k].n }, (_, i) => all[(i * 67 + 13) % all.length]);
      put(m); accept(copy(c => { c.last = { seq: (S.last ? S.last.seq : 0) + 1, team: 'a', weapon: k, cells: cs, groups: cs.map(z => [z]), from: cs.map((_, i) => [i % m.cfg.cols, 2]), hits: [], razed: [], killed: [], items: [], got: [], bonus: null }; }), true); later(18000, endTry);
    }
    else if (id === 'boom') {   // bắn giả bốn vùng 3 × 3 xuống đất đội B, không trúng ai
      const d = m.cfg.depth, n = m.cfg.cols, g = [.14, .4, .64, .88].map((p, i) => M.cells({ x: Math.round(n * p) - 1, y: d + 1 + i * 2 % (d - 2), w: 3, h: 3 }));
      put(m); accept(copy(c => { c.last = { seq: (S.last ? S.last.seq : 0) + 1, team: 'a', weapon: 'm33', cells: g.flat(), groups: g, from: g.map((_, i) => [Math.round(n * (.2 + i * .2)), 2]), hits: [], razed: [], killed: [], items: [], got: [], bonus: null }; }), true); later(16000, endTry);
    } else if (id === 'gift') { m.qn = 10; const g = copy(c => { c.gift = { n: 10, open: true, why: 'bag', bag: { a: 5, b: 3 }, to: [{ team: 'b', item: 's8' }] }; }); accept(m, true); accept(g, true); later(5000, () => accept(copy(c => { c.gift = { ...g.gift, open: false }; }), true)); later(8500, endTry); }
    else { m.units.forEach((u, i) => { u.alive = id === 'end' ? i % 7 < 4 : u.team === 'a' && i % 7 < 5; }); m.phase = 'over'; m.winner = id === 'end' ? null : 'a'; if (m.winner) m.reason = 'Đội B không còn ai'; sound.on = may(); sound.win(); put(m); later(15000, endTry); }
  }
  const dropHold = () => { if (hold) clearTimeout(hold.t); hold = null; };
  function apply(n) {   // nhận trạng thái mới, phát hoạt cảnh nếu vừa có phát bắn
    const cut = !!film, old = S; stopFilm(); S = n; if (cut) board.stop(); if (S.phase === 'over') $('say').hidden = true;
    sound.on = soundOn && (PROJ || Date.now() - projAt > 5000);   // có màn chiếu thì chỉ màn chiếu phát tiếng
    if (old && n.q && old.q && n.q.n === old.q.n) { if (n.q.out.length > old.q.out.length) { sound.bad(); if (!calm) setTimeout(() => $('ask').animate([0, -14, 12, -9, 7, -4, 0].map(x => ({ transform: `translateX(${x}px)` })), 480)); } else if (n.q.winner && !old.q.winner) { sound.good(); sound.clap(); party.confetti(HUE[n.q.winner]); } }
    if (old && old.seed === n.seed && n.last && n.last.seq === (old.last ? old.last.seq : 0) + 1) {
      view = old; remote = afar(); $('say').hidden = true;
      board.cross(null); board.play(S, { ...opts(), dive: !!plays(n.last), cut: (go, cell) => { if (S === n) playFilm(n.last, go, cell); else go(false); } }, () => { view = null; if (!film && !wipe) hideFilm(); if (S === n) { if (S.phase === 'over') sound.win(); else { report(S.last); if (n.last.killed.length || n.last.razed.length) { if (board.life) board.life.cheer(n.last.team); } lastOne(old, n); } } render(); }); if (plays(n.last)) readyFilm(n.last);
    } else if (!board.busy() || !old || old.seed !== n.seed) { board.stop(); view = null; document.querySelectorAll('.loot').forEach(e => e.remove()); }
    if (old && old.phase === 'battle' && n.phase === 'over' && !isBusy()) sound.win();   // hết câu hỏi, không có phát bắn cuối
    const g = n.gift, g0 = old && old.seed === n.seed && old.gift, from = g && !g.open && g0 && g0.open && g0.n === g.n ? g.to.map(q => { const e = document.querySelector('#gift .' + q.team + ' i'), r = e && e.getBoundingClientRect(); return r && r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: innerWidth / 2, y: innerHeight / 2 }; }) : null;
    const w1 = n.wheel; if (w1 && w1.open && w1.item && old && old.seed === n.seed && old.wheel && old.wheel.turns < w1.turns) whirl(w1); else if (!w1 || !w1.item) stopWhirl();
    render(); if (S.phase === 'battle') prime();
    const w = n.wheel, w0 = old && old.seed === n.seed && old.wheel || null;
    if (w && w0 && w.got.length > w0.got.length && w0.n === w.n) { const q = w.got[w.got.length - 1]; if (q.item !== 'shot') { sound.good(); loot(q.item, { x: innerWidth / 2, y: innerHeight / 2 }, q.team); } }
    if (from) { sound.good(); g.to.forEach((q, i) => loot(q.item, from[i], q.team)); }   // trao xong thì quà bay về túi
    if (g && g.open && old && !(g0 && g0.n === g.n)) { for (let i = 0; i < 6; i++) setTimeout(() => sound.tick(), i * 230); setTimeout(() => { if (S === n) sound.win(); }, 1500); }
  }
  // Đội vừa tụt xuống còn một người: băng báo động ngang màn hình, tim đập
  let loneT = 0; function alarm(t, name) { const e = $('lone'); clearTimeout(loneT); e.className = t; e.innerHTML = `<p>Báo động</p><h2>${T(t)} chỉ còn 1 người!</h2><p>${esc(name)} là người cuối cùng</p>`; e.hidden = true; void e.offsetWidth; e.hidden = false; sound.heart(5); loneT = setTimeout(() => { e.hidden = true; }, 4200); }
  function lastOne(o, n) { for (const t of ['a', 'b']) { const l = R.alive(n, t); if (l.length === 1 && R.alive(o, t).length > 1) { $('say').hidden = true; alarm(t, l[0].name); } } }
  function report(l) {
    const p = [], one = u => S.units.find(x => x.id === u);
    if (l.razed.length) p.push('phá ' + l.razed.length + ' nhà');
    const lead = l.killed.map(one).find(u => u && u.type === 'leader'); if (lead) p.push('hạ thủ lĩnh ' + lead.name); if (l.killed.length > (lead ? 1 : 0)) { const o = l.killed.map(one).filter(u => u && u !== lead); p.push('hạ ' + (o.length > 3 ? o.length + ' lính' : o.map(u => u.name).join(', '))); }
    say(T(l.team) + ' ' + (p.length ? p.join(', ') : l.hits.length ? 'trúng ' + l.hits.length + ' ô nhà' : l.items.length ? 'nhặt được kỹ năng' : 'bắn trượt hết'));
  }
  function commit(n) { rev = Math.max(rev + 1, Date.now()); accept(n); if (!store.set('auto', n)) say('Trình duyệt không cho lưu trận. Hãy dùng Xuất trận.', true); link.send({ state: R.publicView(n), rev }); }
  function act(type, a) {
    if (PROJ || hold || trying) return false;
    if ((isBusy() || turning) && type !== 'timeout') return false;
    try { commit(R.reduce(S, { type, ...a }, { bank, now: Date.now() + (type === 'answer' && S.cfg.drama !== false ? HOLD : 0), rng: Math.random })); if ($('say').className === 'err') $('say').hidden = true; return true; } catch (e) { say(e.message, true); return false; }
  }
  const fresh = () => { board.stop(); sel = null; winHidden = false; commit(R.reduce(R.create(cfg, Math.floor(Math.random() * 1e9)), { type: 'names', names: store.get('names', null) }, { bank, now: Date.now(), rng: Math.random })); };
  const newGame = () => { fresh(); askNames(); };

  /* ---------- Vẽ giao diện ---------- */
  const cellOf = u => u.cell ? M.label(u.cell) : 'Chưa đặt';
  const have = (s, t) => Object.values(s.inv[t]).reduce((n, v) => n + Math.max(0, v), 0);
  function team(s, t) {   // ai bị loại thì hình mờ đi và mất tên
    const us = s.units.filter(u => u.team === t);
    return `<section class="team ${t}${s.phase === 'battle' && us.filter(u => u.alive).length === 1 ? ' lone' : ''}" aria-label="${T(t)}"><h2>${T(t)}</h2><p class="homes"><b>${us.filter(u => u.alive).length}</b>/${us.length} quân</p><p class="homes"><b>${R.homes(s, t)}</b>/${s.buildings.filter(b => b.team === t).length} nhà</p>${PROJ ? `<p class="kit own">Kỹ năng <b>${have(s, t)}</b></p>` : `<button type="button" class="kit" popovertarget="kit-${t}">Kỹ năng <b>${have(s, t)}</b></button>`}<ul class="squad">${us.map(u => `<li class="${u.type === 'leader' ? 'boss ' : ''}${u.alive ? '' : 'dead'}">${face(u.type === 'leader')}<span>${esc(u.name)}</span></li>`).join('')}</ul></section>`;
  }
  function render() {
    if (!S) return;
    document.body.classList.toggle('proj', PROJ); document.body.classList.toggle('tet', tet()); CTC.festive = tet(); CTC.tet.rename(tet());
    const s = view || S, setup = S.phase === 'setup', busy = isBusy();
    if (!board.busy()) board.update(S, opts());
    $('cover').hidden = !(PROJ && setup); $('battle').hidden = (PROJ && setup) || !$('bank').hidden;
    $('score').hidden = setup; $('secret').hidden = !setup;
    $('b-eye').hidden = setup; $('b-eye').setAttribute('aria-pressed', eye); $('b-snd').setAttribute('aria-pressed', soundOn);
    if (PROJ && setup) html('cover', ['a', 'b'].map(t => `<div class="${t}">${tet() ? CTC.chibi(true, t) : face(1)}<h2>${T(t)}</h2><p>${S.setupDone[t] ? 'Đã giấu quân xong' : S.setupTeam === t ? 'Đang giấu quân' : 'Chuẩn bị giấu quân'}</p></div>`).join('') + (tet() ? `${GREET}<i class="canh l"></i><i class="canh"></i><i class="den d1"></i><i class="den d2"></i><i class="den d3"></i>${calm ? '' : Array.from({ length: 22 }, (_, i) => `<b class="roi" style="left:${(i * 37) % 100}%;width:${12 + i * 7 % 15}px;animation-delay:${-(i * 1.7 % 11).toFixed(1)}s;animation-duration:${9 + i % 5 * 1.6}s"></b>`).join('')}` : '') + '<p class="last">Trận đấu sắp bắt đầu</p>');
    if (!setup) {
      const q = S.q, l = S.last, m = busy ? [l.team, 'Câu ' + S.qn + turns(S), film ? 'Đang chiếu phim' : T(l.team) + ' dùng ' + W[l.weapon].name] : S.phase === 'over' ? [S.winner, 'Kết thúc', S.winner ? T(S.winner) + ' thắng' : 'Người sống sót thắng'] : S.attack ? [S.attack.team, 'Câu ' + S.qn + turns(S), T(S.attack.team) + ' được bắn'] : q && S.step === 'question' ? [q.turn, 'Câu ' + q.n + turns(S), T(q.turn) + ' trả lời'] : q ? [q.winner, 'Câu ' + q.n + turns(S), q.winner ? T(q.winner) + ' đúng' : 'Cả hai đều sai'] : R.lastTurn(S) ? [null, 'Hết ' + S.cfg.turns + ' câu', 'Xem ai sống sót'] : [null, 'Câu ' + (S.qn + 1) + turns(S), 'Sắp bắt đầu'];
      html('score', team(s, 'a') + `<div class="mid"><p class="${m[0] ? 'on' : ''}"><b>${m[1]}</b>${m[2]}</p>${mainBtn(busy)}</div>` + team(s, 'b'));
      for (const t of ['a', 'b']) html('kit-' + t, `<h3>Kho kỹ năng ${tl(t)}</h3><ul class="inv">${Object.keys(W).map(k => `<li class="${s.inv[t][k] ? '' : 'none'}">${icon(k)}<span>${W[k].name}<small>${W[k].note}</small></span><b>${s.inv[t][k] < 0 ? 'Vô hạn' : s.inv[t][k]}</b></li>`).join('')}</ul>`);
      html('loglist', s.log.map(x => `<li class="${x.team || ''}"><b>${x.n ? 'Câu ' + x.n : ''}</b><span>${esc(x.text)}</span></li>`).join(''));
    } else html('secret', `Màn riêng của MC, đừng chiếu màn này. Đang giấu quân cho ${tl(S.setupTeam)}: chọn một người, rồi bấm vào đúng ô nhà.`);
    if (PROJ && !S.attack) board.cross(null);
    gifts(busy); wheel(busy); dock(s, busy); question(); victory(busy); guns(busy);
    $('map').classList.toggle('aim', !PROJ && !busy && (setup || !!S.attack));
  }
  // Quà ở mốc câu 10, 20, 25: hộp quà rung rồi mở ra viên đạn, MC bấm trao thì bay về túi
  function gifts(busy) {
    const g = S.gift, on = S.phase === 'battle' && !!g && g.open && !busy; $('gift').hidden = !on; if (!on) return;
    const why = g.why === 'bag' ? T(g.to[0].team) + ' đang có ít đạn hơn' : g.why === 'units' ? 'Hai đội có số đạn bằng nhau, ' + tl(g.to[0].team) + ' còn ít người hơn' : 'Hai đội đang ngang nhau, cùng được quà';
    html('gift', `<h2>${tet() ? 'Lì xì' : 'Quà'} mốc câu ${g.n}</h2><p>${why}. Số đạn đang có: Đội A ${g.bag.a}, Đội B ${g.bag.b}.</p><div class="gs">${g.to.map(q => { const i = Object.keys(W).indexOf(q.item); return `<section class="${q.team}"><h3>${tet() ? 'Lì xì cho' : 'Tặng'} ${tl(q.team)}</h3><div class="stage">${tet() ? CTC.tet.envelope : `<svg class="box" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 44h72v46H14z" fill="#ffd21f"/><path d="M44 44h12v46H44z" fill="#e02f2f"/><g class="lid"><path d="M8 28h84v18H8z" fill="#ffe26a"/><path d="M44 28h12v18H44z" fill="#e02f2f"/><path d="M50 28C40 6 18 8 24 22q3 6 26 6zM50 28C60 6 82 8 76 22q-3 6-26 6z" fill="none" stroke="#e02f2f" stroke-width="7"/></g></svg>`}<i style="background-position:${i % 7 / 6 * 100}% ${(i / 7 | 0) * 100}%"></i></div><b>${W[q.item].name}</b><em>${W[q.item].note}</em></section>`; }).join('')}</div>${PROJ ? '' : `<div class="mc"><button type="button" class="go" id="gf-ok" data-act="take">${tet() ? 'Trao lì xì' : 'Trao quà'}</button></div>`}`);
  }
  // Vòng quay giữa trận: đĩa dừng đúng ô máy đã bốc, hai màn quay y hệt nhau
  const STEP = 360 / CTC.WHEEL.items.length, SPIN = calm ? 600 : 6200; let turning = null, angle = 0;
  const restAt = w => { const i = CTC.WHEEL.items.indexOf(w.item); return -i * STEP + ((w.turns * 37 + S.seed) % 100 / 100 - .5) * STEP * .62; };   // lệch chút cho tự nhiên
  function stopWhirl() { if (turning) { clearTimeout(turning.t); cancelAnimationFrame(turning.f); turning = null; } }
  function whirl(w) {
    stopWhirl(); const from = angle % 360, to = restAt(w), end = to + 360 * (6 + Math.ceil((from - to) / 360)), t0 = performance.now(), me = turning = { t: 0, f: 0 }; let peg = Math.floor(from / STEP); sound.on = may();
    me.t = setTimeout(() => { if (turning !== me) return; stopWhirl(); angle = end; const t = w.order[w.got.length]; if (w.item === 'shot') sound.bad(); else { sound.win(); sound.clap(); party.confetti(HUE[t], 230); } render(); }, SPIN + 60);
    const step = now => { if (turning !== me) return; const u = Math.min(1, (now - t0) / SPIN), v = 1 - Math.pow(1 - u, 4); angle = from + (end - from) * v; const e = $('disc'), p = Math.floor(angle / STEP + .5); if (e) e.style.transform = `rotate(${angle}deg)`; if (p !== peg) { peg = p; sound.peg(1 - u); const n = $('needle'); if (n && !calm) n.animate([{ transform: 'rotate(-16deg)' }, { transform: 'none' }], 130); } if (u < 1) me.f = requestAnimationFrame(step); }; me.f = requestAnimationFrame(step);
  }
  const LOC = ['#c4151a', '#b36b00', '#157a5a', '#c93672'];
  const DISH = { shot: '#6b7585', r4: '#2f7de0', r6: '#8a4fd0', r8: '#e0651f', s4: '#1f9d8a', s6: '#3b4a63', s8: '#b3245a', p33: '#2f7de0', m33: '#8a5a2b', rain: '#3f8a3c', p66: '#d92b2b', arrow: '#c78a00', doom: '#a8200f', cannon: '#14181f' };
  const pic = k => { const i = Object.keys(W).indexOf(k); return `<i style="background-position:${i % 7 / 6 * 100}% ${(i / 7 | 0) * 100}%"></i>`; };
  function wheel(busy) {
    const w = S.wheel, on = S.phase === 'battle' && !!w && w.open && !busy; $('spin').hidden = !on; if (!on) return; const L = CTC.WHEEL.items, t = w.order[w.got.length], won = w.item && !turning; if (w.item && !turning) angle = restAt(w);
    const cone = L.map((k, i) => `${tet() ? LOC[i % 13 % 4 + (i === 13 ? 2 : 0)] : DISH[k]} ${(i * STEP).toFixed(2)}deg ${((i + 1) * STEP).toFixed(2)}deg`).join(','), card = q => { const g = w.got.find(x => x.team === q), k = g ? g.item : won && q === t ? w.item : ''; return `<section class="${q} ${!g && q === t ? 'now' : ''}"><h3>${T(q)}</h3>${k ? `${pic(k)}<b>${k === 'shot' ? 'Hụt rồi!' : W[k].name}</b><em>${k === 'shot' ? `Trúng ô ${W.shot.name}, không được thêm gì` : W[k].note}</em>` : `<p>${q !== t ? 'Chờ tới lượt' : turning ? 'Đang quay...' : 'Tới lượt quay'}</p>`}</section>`; };
    html('spin', `<div class="wheel"><div class="disc" id="disc" style="transform:rotate(${turning ? angle : w.item ? restAt(w) : angle}deg)"><div class="dish" style="background:conic-gradient(from ${-STEP / 2}deg,${cone})"></div>${L.map((k, i) => `<span class="${won && k === w.item ? 'hit' : ''}" style="transform:rotate(${(i * STEP).toFixed(2)}deg)">${pic(k)}<b>${W[k].name}</b></span>`).join('')}</div><div class="hub"></div><div class="needle" id="needle"></div></div>
<div class="side"><h2>${tet() ? 'Vòng quay hái lộc' : 'Vòng quay may mắn'}</h2><p>Xong câu ${w.n}, mỗi đội quay một lần. Trúng gì nhận nấy.</p><div class="pair">${['a', 'b'].map(card).join('')}</div>${PROJ ? '' : `<div class="mc">${turning ? '' : w.item ? `<button type="button" class="go" id="w-keep" data-act="keep">${w.got.length ? 'Nhận và chơi tiếp' : 'Nhận, tới ' + tl(w.order[1])}</button>` : `<button type="button" class="go" id="w-spin" data-act="spin">Quay cho ${tl(t)}</button>`}</div>`}</div>`);
  }
  // Nút chính của MC nằm ngay ô giữa, dưới số câu
  function mainBtn(busy) {
    const b = (id, at, t) => `<button type="button" id="${id}" ${at}>${t}</button>`; if (PROJ || S.phase === 'setup') return '';
    if (film) return b('d-skip', 'data-do="skipfilm"', 'Bỏ qua phim'); if (busy || S.attack) return '';
    if (S.phase === 'over') return winHidden ? b('d-res', 'data-do="result"', 'Xem kết quả') : '';
    if (S.wheel && S.wheel.open) return ''; if (R.wheelDue(S)) return b('d-wheel', 'data-act="wheel"', 'Vòng quay');
    return S.q ? S.q.hidden ? b('d-show', 'data-do="showq"', 'Hiện câu hỏi') : '' : S.gift && S.gift.open ? '' : R.giftDue(S) ? b('d-gift', 'data-act="gift"', 'Mở quà') : b('d-ask', 'data-act="ask"', R.lastTurn(S) ? 'Xem ai sống sót' : 'Mở câu ' + (S.qn + 1));
  }
  // Bảng nổi lúc giấu quân và lúc ngắm bắn, luôn nằm bên nửa bản đồ không cần nhìn
  function dock(s, busy) {
    let h = '', low = false;
    if (S.phase === 'setup') {
      low = S.setupTeam === 'a';
      const mine = S.units.filter(u => u.team === S.setupTeam), left = mine.filter(u => !u.cell).length;
      if (!mine.some(u => u.id === sel)) sel = (mine.find(u => !u.cell) || {}).id || null;
      h = `<div class="roster">${mine.map(u => `<button type="button" id="u-${u.id}" class="${u.team}2" data-unit="${u.id}" aria-pressed="${sel === u.id}">${face(u.type === 'leader')}<b>${esc(u.name)}</b><em>${cellOf(u)}</em></button>`).join('')}</div><div class="mc">${S.setupTeam === 'b' ? '<button type="button" id="d-back" data-act="back">Lại đội A</button>' : ''}<button type="button" id="d-clear" data-act="clear">Xóa hết</button><button type="button" id="d-scatter" data-act="scatter">Xếp ngẫu nhiên</button><button type="button" id="d-ready" class="go" data-act="ready">${left ? 'Còn ' + left + ' người' : S.setupTeam === 'a' ? 'Xong đội A' : 'Bắt đầu trận'}</button></div>`;
    } else if (S.attack && !busy) {
      const a = S.attack, w = W[a.weapon], auto = R.auto(w), multi = w.type === 'multi', n = multi ? a.spots.length : a.cells.length, max = w.type === 'area' ? w.w * w.h : w.n; low = a.team === 'b';
      const info = `<p class="count">${auto ? 'Máy chọn ngẫu nhiên' : `<b>${n}</b>/${max} ${multi ? 'vị trí' : 'ô'}`}</p>`, own = Object.keys(W).filter(k => S.inv[a.team][k]);
      h = PROJ ? `<p class="last"><b>${T(a.team)}</b> chọn <b>${w.name}</b>, ${w.note}</p>` : `<div class="arms" role="group" aria-label="Kho đạn ${tl(a.team)}">${own.map(k => `<button type="button" id="w-${k}" data-weapon="${k}" aria-pressed="${k === a.weapon}">${icon(k)}<b>${W[k].name}</b><span>${W[k].note}</span>${S.inv[a.team][k] < 0 ? '' : `<i>${S.inv[a.team][k]}</i>`}</button>`).join('')}</div>${info}<div class="mc">${auto || w.n === 1 ? '' : '<button type="button" id="d-reset" data-act="reset">Chọn lại</button>'}<button type="button" id="d-fire" class="go fire" data-act="fire" ${auto || n ? '' : 'disabled'}>Khai hỏa</button></div>`;
    }
    $('dock').hidden = !h; $('dock').className = 'dock' + (low ? ' low' : ''); html('dock', h);
  }
  const secs = q => Math.max(0, (q.left === null ? q.endsAt - Date.now() : q.left) / 1000);
  function question() {
    const q = S.q; $('ask').hidden = !q || q.hidden; if (!q) return;
    const rev = S.step === 'reveal', h = hold, t = rev ? q.winner : q.turn, wrongs = q.out.map(o => T(o.team) + (o.pick === null ? ' hết giờ' : ' trả lời sai') + '. ').join('');
    $('ask').classList.toggle('hold', !!h); const who = h ? `${T(q.turn)} chốt đáp án ${'ABCD'[h.pick]}. Đúng hay sai?` : rev ? (q.winner ? T(q.winner) + ' trả lời đúng và được bắn!' : wrongs + 'Không ai được bắn.') : wrongs + T(q.turn) + (q.out.length ? ' được quyền trả lời.' : ' trả lời trước.');
    html('ask', `<div class="top"><p><b>Câu hỏi ${q.n}</b> ${esc(q.category)}</p>${PROJ ? '' : '<button type="button" class="x" id="q-hide" data-do="hideq" aria-label="Ẩn câu hỏi"></button>'}</div>
<div class="line"><p class="quest">${esc(q.question)}</p>${rev || h ? '' : '<p class="clock"><b id="sec"></b>giây</p>'}</div>${rev || h ? '' : `<div class="time ${t}"><i id="bar"></i></div>`}
<p class="who ${t || ''}">${who}</p>
<div class="ans">${q.answers.map((a, i) => { const o = q.out.find(x => x.pick === i), ok = rev && i === q.correctAnswer; return `<button type="button" id="a-${i}" data-pick="${i}" class="${ok ? 'ok' : o ? 'bad' : (h ? h.pick : q.pick) === i ? 'pick' : ''}" ${PROJ || rev || o || h ? 'disabled' : ''}><b>${'ABCD'[i]}</b>${o ? `<s>${esc(a)}</s><small>${T(o.team)} đã chọn</small>` : esc(a)}</button>`; }).join('')}</div>${rev && q.note ? `<p class="why">${esc(q.note)}</p>` : ''}
${PROJ || h ? '' : rev ? `<div class="mc"><button type="button" class="go" id="q-next" data-act="next">${q.winner ? 'Chọn mục tiêu' : 'Về bản đồ'}</button></div>` : `<div class="mc"><button type="button" id="q-pause" data-act="pause">${q.left === null ? 'Tạm dừng' : 'Chạy tiếp'}</button><button type="button" id="q-skip" data-act="skip">Bỏ câu này</button><button type="button" class="go" id="q-ok" data-act="answer" ${q.pick === null ? 'disabled' : ''}>${q.pick === null ? 'Chọn đáp án' : 'Chốt đáp án ' + 'ABCD'[q.pick]}</button></div>`}`);
    clock();
  }
  let lastTick = -1;
  function clock() {
    const q = S && S.q; if (!q || hold || S.step !== 'question' || !$('sec')) return;
    const n = secs(q), c = Math.ceil(n); $('sec').textContent = c; $('bar').style.width = Math.min(100, n / q.timeLimit * 100) + '%';
    if (c !== lastTick && c <= 5 && c > 0 && q.left === null && !q.hidden && (PROJ || Date.now() - projAt > 5000)) { sound.on = soundOn; sound.tick(); } lastTick = c;
    if (!PROJ && n <= 0 && q.left === null) act('timeout');
  }
  // Bảng các loại đạn của trận: hiện lúc bắt đầu, MC mở lại lúc nào cũng được, màn chiếu hiện theo
  function guns(busy) {
    const on = S.phase === 'battle' && S.arms && !busy; $('b-arms').hidden = S.phase !== 'battle'; $('guns').hidden = !on; if (!on) return;
    const st = R.stock(S), chip = (t, k) => { const [n, all] = st[t][k] || [0, 0]; return `<span class="${t} ${n ? '' : 'out'}"><small>Đất ${t.toUpperCase()}</small><b>${n === all ? n : n + '/' + all}</b></span>`; };
    html('guns', `<div class="top"><h2>Các loại đạn trong trận</h2>${PROJ ? '' : '<button type="button" class="x" data-act="arms" aria-label="Đóng bảng các loại đạn"></button>'}</div>
<p>Mỗi loại đều có mặt ở cả hai bên. Con số là số ô đang giấu loại đó trên đất mỗi đội, bắn trúng ô giấu là được lấy về dùng. Người đi lại trên bản đồ chỉ để trang trí, không tính vào số quân.</p>
<ul>${Object.keys(W).map((k, i) => `<li><i style="background-position:${i % 7 / 6 * 100}% ${(i / 7 | 0) * 100}%"></i><b>${W[k].name}</b><em>${W[k].note}</em><p>${CTC.SKILLS.includes(k) ? chip('a', k) + chip('b', k) : '<span class="free">Bắn không giới hạn</span>'}</p></li>`).join('')}</ul>
<p class="law"><b>Luật thắng</b> Đội nào hết người trước thì thua.${S.cfg.turns ? ` Sau ${S.cfg.turns} câu hỏi, ai còn sống sót là người đó thắng, không phân biệt đội A hay B.` : ''}${S.cfg.gifts === false ? '' : ` <b>Quà</b> Xong câu ${Object.keys(CTC.GIFTS).join(', ')}, đội đang có ít đạn hơn được tặng một viên.`}${S.cfg.wheel === false ? '' : ` <b>Vòng quay</b> Xong câu ${CTC.WHEEL.at}, mỗi đội quay một lần, trúng gì nhận nấy.`}</p>${PROJ ? '' : `<div class="mc"><button type="button" class="go" id="g-ok" data-act="arms">${S.qn ? 'Đóng' : 'Vào trận'}</button></div>`}`);
  }
  let feted = 0;
  function victory(busy) {
    $('win').hidden = S.phase !== 'over' || busy || winHidden; if (S.phase !== 'over') { if (feted) { feted = 0; party.stop(); } return; }
    if (!$('win').hidden && feted !== S.seed + 1) { feted = S.seed + 1; party.fireworks(PROJ ? 45 : 25, GALA); party.confetti(S.winner ? HUE[S.winner] : GALA, 240); sound.clap(4); if (board.life) for (const t of S.winner ? [S.winner] : ['a', 'b']) board.life.cheer(t, 60); }
    const w = S.winner, side = t => { const l = S.units.filter(u => u.team === t && u.alive); return `<section class="alive ${t}"><h3>${T(t)} <span>${l.length} người</span></h3><ul class="walk">${l.map((u, i) => `<li style="--i:${i}">${CTC.chibi(u.type === 'leader', t)}<b>${esc(u.name)}</b></li>`).join('')}</ul></section>`; }, btn = PROJ ? '' : '<div class="mc"><button type="button" class="go" id="w-new" data-do="new">Chơi lại</button><button type="button" id="w-map" data-do="hidewin">Xem bản đồ</button></div>'; $('win').className = 'pop win ' + (w || 'both');
    if (!w) { html('win', `${tet() ? `<p class="greet">${CTC.tet.hello}</p>` : ''}<h2>Người sống sót chiến thắng</h2><p>${esc(S.reason)}</p><div class="sides">${side('a')}${side('b')}</div>${btn}`); return; }   // hết câu hỏi: ai còn sống là thắng, cả hai đội
    html('win', `${tet() ? `<p class="greet">${CTC.tet.hello}</p>` : ''}<h2>${T(w)} chiến thắng</h2><p>${esc(S.reason)}</p>${side(w)}<table><thead><tr><th></th><th>Đội A</th><th>Đội B</th></tr></thead><tbody>${[['Quân còn sống', t => R.alive(S, t).length + '/' + S.units.filter(u => u.team === t).length], ['Nhà còn lại', t => R.homes(S, t) + '/' + S.buildings.filter(b => b.team === t).length], ['Lượt đã bắn', t => S.shots[t]]].map(([l, f]) => `<tr><th>${l}</th><td>${f('a')}</td><td>${f('b')}</td></tr>`).join('')}</tbody></table>${btn}`);
  }

  /* ---------- Bấm và kéo bản đồ ---------- */
  const map = $('map'); let drag = null, crossed = null;
  // Dóng hàng cột theo chuột. Chỉ gửi sang màn chiếu lúc đang ngắm bắn, không gửi lúc giấu quân để khỏi lộ chỗ.
  const cross = c => { if (String(c) === String(crossed)) return; crossed = c; board.cross(c); link.send({ cross: S && S.attack ? c : null }); };
  map.addEventListener('pointerdown', e => { if (e.button) return; drag = { x: e.clientX, y: e.clientY, l: map.scrollLeft, t: map.scrollTop, moved: false }; });
  map.addEventListener('pointermove', e => {
    if (drag && e.pointerType === 'mouse') { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 6 && zoom > 1) drag.moved = true; if (drag.moved) { map.classList.add('drag'); map.scrollLeft = drag.l - dx; map.scrollTop = drag.t - dy; return; } }
    if (!PROJ && S && e.pointerType === 'mouse') cross(isBusy() ? null : board.cell(e));
    if (!PROJ && S && S.attack && !isBusy() && e.pointerType === 'mouse') { const c = board.cell(e); if (String(c) !== String(hover)) { hover = c; board.update(S, opts()); } }
  });
  addEventListener('pointerup', () => { map.classList.remove('drag'); setTimeout(() => { drag = null; }); });
  map.addEventListener('pointerleave', () => { if (!PROJ) cross(null); if (hover) { hover = null; if (S && !board.busy()) board.update(S, opts()); } });
  map.addEventListener('click', e => {
    if (PROJ || !S || isBusy() || (drag && drag.moved)) return; const c = board.cell(e); if (!c) return; cross(c);
    if (S.phase === 'setup') {
      const u = R.unitAt(S, c); if (u && u.team === S.setupTeam && u.id !== sel) { sel = u.id; render(); return; }
      if (!sel) { say('Hãy chọn một người trong bảng tên trước.', true); return; }
      const id = sel; if (act('place', { unit: id, cell: c })) { sel = (S.units.find(x => x.team === S.setupTeam && !x.cell) || {}).id || null; render(); }
    } else if (S.attack) act('aim', { cell: c });
  });
  const setZoom = (z, e) => {
    z = Math.max(1, Math.min(4, z)); if (z === zoom) return; const r = map.getBoundingClientRect(), px = e ? e.clientX - r.left : r.width / 2, py = e ? e.clientY - r.top : r.height / 2, fx = (map.scrollLeft + px) / map.scrollWidth, fy = (map.scrollTop + py) / map.scrollHeight;
    zoom = z; map.style.setProperty('--z', z); map.scrollLeft = fx * map.scrollWidth - px; map.scrollTop = fy * map.scrollHeight - py;
  };
  map.addEventListener('wheel', e => { e.preventDefault(); setZoom(zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e); }, { passive: false });
  $('z-in').onclick = () => setZoom(zoom * 1.35); $('z-out').onclick = () => setZoom(zoom / 1.35);

  /* ---------- Nút ---------- */
  
  document.addEventListener('pointerdown', () => sound.unlock(), true); document.addEventListener('keydown', () => sound.unlock(), true);
  $('b-snd').onclick = () => { soundOn = !soundOn; sound.on = soundOn; tellMusic(); render(); };
  const tip = (e, t, lv) => { e.dataset.tip = t; e.setAttribute('aria-label', t); e.dataset.lv = lv; e.setAttribute('aria-pressed', lv > 0); };
  const tellMusic = () => { const e = $('b-mus'); tip(e, 'Nhạc: ' + (music.vol >= 1 ? 'vừa' : music.vol > 0 ? 'nhỏ' : 'tắt'), music.vol >= 1 ? 2 : music.vol > 0 ? 1 : 0); tip($('b-snd'), 'Tiếng: ' + (soundOn ? 'bật' : 'tắt'), soundOn ? 2 : 0); link.send({ music: music.vol, sound: soundOn }); }; tellMusic();
  $('b-mus').onclick = () => { music.vol = music.vol >= 1 ? .4 : music.vol > 0 ? 0 : 1; store.set('music', music.vol); tellMusic(); };
  $('b-eye').onclick = () => { eye = !eye; render(); };
  $('battle').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
    if (d.unit) { const u = S.units.find(x => x.id === d.unit); if (sel === d.unit && u.cell) act('lift', { unit: d.unit }); sel = d.unit; render(); }
    else if (d.pick) act('pick', { i: +d.pick }); else if (d.weapon) act('weapon', { id: d.weapon });
    else if (d.act) { if (d.act === 'clear' || d.act === 'scatter' || d.act === 'ready' || d.act === 'back') sel = null; act(d.act, d.act === 'arms' ? { on: false } : undefined); }
    else if (d.do === 'hideq') act('hide', { on: true }); else if (d.do === 'showq') act('hide', { on: false });
    else if (d.do === 'skipfilm') skipFilm(); else if (d.do === 'hidewin') { winHidden = true; render(); } else if (d.do === 'result') { winHidden = false; render(); } else if (d.do === 'new') newGame();
  });
  document.addEventListener('keydown', e => {
    if (PROJ || !S || !S.q || S.q.hidden || $('dlg').open || !$('bank').hidden || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const i = 'abcd'.indexOf(e.key.toLowerCase()); if (e.key.length === 1 && i >= 0 && S.step === 'question') act('pick', { i });
    else if (e.key === 'Enter' && e.target === document.body) { if (S.step === 'reveal') act('next'); else if (S.q.pick !== null) act('answer'); }
  });

  /* ---------- Hộp thoại ---------- */
  const dlg = $('dlg'), open = h => { dlg.innerHTML = h; if (!dlg.open) dlg.showModal(); }, shut = () => dlg.close();
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-x]')) shut(); });
  const ask = (title, text, yes, fn) => { open(`<h2>${title}</h2><p>${text}</p><div class="mc"><button type="button" data-x>Thôi</button><button type="button" class="go" id="dy">${yes}</button></div>`); $('dy').onclick = () => { shut(); fn(); }; };
  const copyBox = (title, note, text) => { open(`<h2>${title}</h2><p>${note}</p><textarea id="out" rows="10" readonly></textarea><div class="mc"><button type="button" data-x>Đóng</button><button type="button" class="go" id="cp">Sao chép</button></div>`); $('out').value = text; $('cp').onclick = async () => { try { await navigator.clipboard.writeText(text); $('cp').textContent = 'Đã sao chép'; } catch (e) { $('out').select(); $('cp').textContent = 'Bấm Ctrl+C'; } }; };
  const pasteBox = (title, note, extra, fn) => {
    open(`<h2>${title}</h2><p>${note}</p><p><input type="file" id="inf" accept=".json,application/json,text/plain" aria-label="Chọn file JSON"></p><textarea id="in" rows="9" aria-label="Nội dung JSON" placeholder="Hoặc dán JSON vào đây"></textarea>${extra}<p class="err" id="ie" role="alert"></p><div class="mc"><button type="button" data-x>Thôi</button><button type="button" class="go" id="ok">Nhập</button></div>`);
    $('inf').onchange = async e => { if (e.target.files[0]) $('in').value = await e.target.files[0].text(); }; $('ok').onclick = () => { try { fn($('in').value); } catch (e) { $('ie').textContent = e.message; } };
  };
  $('b-proj').onclick = () => {
    let w = null; try { w = window.open(location.href.split('#')[0] + '#chieu', 'ctc-chieu', 'width=1280,height=760'); } catch (e) { /* bị chặn */ }
    if (w) { link.add(w); w.focus(); return; }
    open('<h2>Mở màn chiếu</h2><p>Trình duyệt không cho trang tự mở cửa sổ. <b>Giữ nguyên tab này để điều khiển.</b> Mở thêm một tab nữa của chính trang này, rồi bấm Màn chiếu và chọn nút dưới đây <b>ở tab mới đó</b>.</p><p>Màn chiếu chỉ để khán giả xem, không có nút điều khiển. Lỡ bấm nhầm thì chọn Quay lại màn điều khiển ở góc trên.</p><p>Hai tab tự nối với nhau. Chấm xanh cạnh nút Màn chiếu nghĩa là đã nối.</p><div class="mc"><button type="button" data-x>Đóng</button><button type="button" class="go" id="mk">Biến tab này thành màn chiếu</button></div>');
    $('mk').onclick = () => { shut(); beProj(); };
  };
  /* Nhập tên người chơi: hiện mỗi khi mở trận mới, sửa lại lúc nào cũng được */
  function askNames() {
    const saved = store.get('names', null) || {}, col = t => `<fieldset class="${t}"><legend>${T(t)}</legend>${S.units.filter(u => u.team === t).map((u, i) => `<label>${face(!i)}<input data-t="${t}" maxlength="16" autocomplete="off" aria-label="${T(t)}, ${i ? 'lính ' + i : 'thủ lĩnh'}" placeholder="${esc(CTC.NAMES[t][i])}" value="${esc((saved[t] || [])[i] || '')}"></label>`).join('')}</fieldset>`;
    open(`<form class="names"><h2>Tên người chơi</h2><p>Người đội vương miện là thủ lĩnh. Ô để trống sẽ dùng tên có sẵn. Có thể dán cả danh sách, mỗi dòng một tên.</p><div class="cols">${col('a')}${col('b')}</div><p class="err" role="alert"></p><div class="mc"><button class="go" id="nm-ok">${S.phase === 'setup' ? 'Xong, vào giấu quân' : 'Lưu tên'}</button></div></form>`);
    const f = dlg.querySelector('form'), all = [...f.querySelectorAll('input')], read = () => ({ a: all.filter(e => e.dataset.t === 'a').map(e => e.value), b: all.filter(e => e.dataset.t === 'b').map(e => e.value) });
    f.oninput = () => store.set('names', read());
    f.onpaste = e => { const l = e.clipboardData.getData('text').split(/[\r\n\t]+/).map(R.nick).filter(Boolean), i = all.indexOf(e.target); if (l.length < 2 || i < 0) return; e.preventDefault(); l.forEach((v, k) => { if (all[i + k]) all[i + k].value = v; }); f.oninput(); };
    f.onsubmit = e => { e.preventDefault(); if (isBusy()) { f.querySelector('.err').textContent = 'Đang bắn, chờ xong rồi bấm lại nhé.'; return; } f.oninput(); if (act('names', { names: read() })) shut(); };
  }
  $('b-names').onclick = askNames; $('b-arms').onclick = () => { if (!$('bank').hidden) $('q-back').click(); act('arms', { on: !S.arms }); };
  $('b-new').onclick = () => ask('Chơi lại từ đầu?', 'Trận này sẽ mất. Hai đội giấu quân lại, kỹ năng được chia lại. Câu hỏi và cài đặt giữ nguyên.', 'Chơi lại', () => { if (!$('bank').hidden) $('q-back').click(); newGame(); });
  $('b-game').onclick = () => {
    const slot = store.get('slot', null);
    open(`<h2>Lưu, tải trận</h2><p>Trận đang chơi tự lưu trong trình duyệt này. File lưu có vị trí quân, đừng mở khi đang chiếu.</p><div class="mc" style="justify-content:flex-start"><button type="button" id="g-save">Lưu trận</button><button type="button" id="g-load" ${slot ? '' : 'disabled'}>Tải trận đã lưu</button><button type="button" id="g-exp">Xuất trận</button><button type="button" id="g-imp">Nhập trận</button></div><div class="mc"><button type="button" data-x>Đóng</button></div>`);
    $('g-save').onclick = () => { shut(); if (store.set('slot', S)) say('Đã lưu trận'); else say('Trình duyệt không cho lưu. Hãy dùng Xuất trận.', true); };
    $('g-load').onclick = () => ask('Tải trận đã lưu?', 'Trận đang chơi sẽ bị thay bằng trận đã lưu.', 'Tải trận', () => { try { load(slot); say('Đã tải trận'); } catch (e) { say(e.message, true); } });
    $('g-exp').onclick = () => copyBox('Xuất trận', 'Sao chép đoạn này và cất vào một file .json.', JSON.stringify(S));
    $('g-imp').onclick = () => pasteBox('Nhập trận', 'Chọn file hoặc dán nội dung đã xuất.', '', t => { let d; try { d = JSON.parse(t); } catch (e) { throw new Error('Đây không phải JSON hợp lệ.'); } load(d); shut(); });
  };
  function load(d) {
    const ok = d && d.v === 2 && ['setup', 'battle', 'over'].includes(d.phase) && d.cfg && Array.isArray(d.buildings) && d.buildings.every(b => KINDS[b.kind] && ['a', 'b'].includes(b.team) && [b.x, b.y, b.w, b.h].every(Number.isInteger) && b.hit) && Array.isArray(d.units) && ['a', 'b'].every(t => d.units.some(u => u.team === t && u.type === 'leader')) && Array.isArray(d.log) && d.inv && Array.isArray(d.drops) && Array.isArray(d.scars) && Number.isInteger(d.cfg.cols) && Number.isInteger(d.cfg.depth);
    if (!ok) throw new Error('File này không phải trận Công Thành Chiến, hoặc lưu từ bản cũ.');
    let s = structuredClone(d); s.cfg = cfgOf(s.cfg); if (!Array.isArray(s.loot)) s.loot = s.buildings.filter(b => b.skill).map(b => ({ team: b.team, cell: b.skillCell || [b.x, b.y], item: b.skill }));   // trận lưu từ bản cũ
    // Trận lưu trước khi có kỹ năng mới: rải thêm mỗi loại mới một ô, tránh ô có người và ô đã bắn
    if (s.phase === 'battle' && s.cfg.skillCells >= CTC.SKILLS.length) for (const t of ['a', 'b']) for (const k of CTC.SKILLS) if (![...s.loot, ...s.drops].some(o => o.team === t && o.item === k)) {
      const busy = new Set([...s.loot.map(o => o.cell), ...s.scars, ...s.units.filter(u => u.cell).map(u => u.cell)].map(M.key)), free = M.cells({ x: 0, y: t === 'a' ? 0 : s.cfg.depth + 1, w: s.cfg.cols, h: s.cfg.depth }).filter(c => { const b = M.at(s, c); return !busy.has(M.key(c)) && !(b && (R.dead(s, b) || b.hit[M.key(c)])); });
      if (free.length) s.loot.push({ team: t, cell: free[Math.floor(Math.random() * free.length)], item: k });
    }
    for (const t of ['a', 'b']) s.inv[t] = pickKeys(Object.fromEntries(Object.keys(W).map(k => [k, 0])), s.inv[t]); if (s.step === 'question' && s.q && s.q.left === null) s = R.reduce(s, { type: 'pause', min: 5000 }, { now: Date.now() });
    board.stop(); S = null; sel = null; winHidden = false; commit(s);
  }

  const fields = () => [
    ['h', 'Luật chơi'], ['first', 'Đội trả lời trước', { alternate: 'Luân phiên: câu lẻ A, câu chẵn B', a: 'Luôn là đội A' }], ['death', 'Khi nào quân bị loại', { cell: 'Trúng ô đang đứng', building: 'Nhà sập' }], ['turns', 'Số câu hỏi tối đa (0: không giới hạn)', 0, 500], ['hpPerCell', 'Máu mỗi ô nhà', 1, 5], ['shuffle', 'Trộn thứ tự câu hỏi'], ['film', 'Chiếu phim khi có người bị loại'], ['drama', 'Dừng hồi hộp trước khi báo đúng sai'], ['wheel', 'Vòng quay cho hai đội sau câu ' + CTC.WHEEL.at], ['gifts', 'Tặng quà cho đội ít đạn hơn sau câu ' + Object.keys(CTC.GIFTS).join(', ')], ['leader', 'Khi hạ thủ lĩnh', { bonus: 'Thưởng thêm ' + W.cannon.name, win: 'Thắng ngay' }], ['skillCells', 'Số ô giấu kỹ năng mỗi đội', CTC.SKILLS.reduce((n, k) => n + CTC.LEAST(k), 0), 60],
    ['h', 'Bản đồ'], ['cols', 'Số cột', 12, 40], ['depth', 'Số hàng mỗi đội', 4, 10], ['randomMap', 'Xếp nhà ngẫu nhiên'], ['tet', 'Trang trí Tết: hoa mai, hoa đào, múa lân, nhạc xuân'], ['life', 'Người dân và lính gác đi lại trên bản đồ'],
    ['h', 'Vũ khí lúc đầu (−1 là vô hạn)'], ...Object.keys(W).map(k => ['start.' + k, W[k].name + ' (' + W[k].note + ')', -1, 99]),
    ['h', 'Độ dễ gặp của kỹ năng khi còn dư ô'], ...CTC.SKILLS.map(k => ['skillWeights.' + k, W[k].name + ' (' + W[k].note + ')', 0, 100])];
  const val = k => k.split('.').reduce((o, p) => o[p], cfg);
  $('b-try').onclick = () => {
    if (isBusy() || hold) return; const L = [['boom', 'Nổ, người chạy tán loạn'], ['raid', W.arrow.name], ['heli', W.rain.name], ['right', 'Trả lời đúng'], ['wrong', 'Trả lời sai'], ['lone', 'Người cuối cùng'], ['gift', tet() ? 'Lì xì' : 'Hộp quà'], ['wheel', 'Vòng quay'], ['end', 'Kết thúc: ai còn sống thắng'], ['win', 'Kết thúc: một đội thắng']], N = [['m:tet', 'Nhạc xuân'], ['m:lion', 'Trống lân'], ['m:xuan', 'Mừng thắng, bản Tết'], ['m:calm', 'Bình thường'], ['m:tense', 'Đang trả lời'], ['m:hurry', 'Sắp hết giờ'], ['m:aim', 'Ngắm bắn'], ['m:danger', 'Còn 1 người'], ['m:win', 'Chiến thắng']], grid = l => `<div class="tries">${l.map(([k, n]) => `<button type="button" data-try="${k}">${n}</button>`).join('')}</div>`;
    open(`<h2>Xem thử hiệu ứng</h2><p>Màn chiếu đang mở thì chạy theo luôn, tiện thử loa. Trận đang chơi giữ nguyên. Bấm chỗ nào trên màn hình cũng dừng.</p><h3>Màn diễn</h3>${grid(L)}<h3>Nhạc nền</h3>${grid(N)}<div class="mc"><button type="button" data-x>Đóng</button></div>`);
    dlg.querySelectorAll('[data-try]').forEach(b => { b.onclick = () => { const id = b.dataset.try; if (id[0] !== 'm') shut(); dlg.querySelectorAll('[data-try]').forEach(x => x.setAttribute('aria-pressed', x === b)); setTimeout(() => { if (!PROJ) { link.send({ demo: id }); runTry(id); } }, 0); }; });
  };
  document.addEventListener('click', e => { if (!trying || PROJ) return; if (!e.target.closest('#dlg')) { e.preventDefault(); e.stopPropagation(); } endTry(); link.send({ demo: '' }); }, true);
  $('b-set').onclick = () => {
    open('<h2>Cài đặt</h2><form id="sf">' + fields().map(([k, l, a, b]) => k === 'h' ? `</div><h3>${l}</h3><div class="opts">` : `<label for="c-${k}">${l}</label>` + (typeof a === 'object' ? `<select id="c-${k}">${Object.entries(a).map(([v, t]) => `<option value="${v}" ${val(k) === v ? 'selected' : ''}>${t}</option>`).join('')}</select>` : a === undefined ? `<input type="checkbox" id="c-${k}" ${val(k) ? 'checked' : ''}>` : `<input type="number" id="c-${k}" min="${a}" max="${b}" step="1" value="${val(k)}" required>`)).join('').replace('</div>', '') + '</div><div class="mc"><button type="button" data-x>Thôi</button><button type="button" id="sd">Về mặc định</button><button class="go">Lưu</button></div></form>');
    const save = c => { cfg = c; store.set('cfg13', cfg); shut(); if (S.phase === 'setup') { fresh(); say('Đã áp dụng, hãy giấu quân lại'); } else say('Đã lưu, áp dụng từ trận sau'); };
    $('sd').onclick = () => save(cfgOf({}));
    $('sf').onsubmit = e => { e.preventDefault(); const c = structuredClone(cfg); for (const [k, , a] of fields()) if (k !== 'h') { const el = $('c-' + k), v = el.type === 'checkbox' ? el.checked : typeof a === 'object' ? el.value : Number(el.value), p = k.split('.'); if (p[1]) c[p[0]][p[1]] = v; else c[k] = v; } save(c); };
  };

  /* ---------- Ngân hàng câu hỏi ---------- */
  let cur = null;
  const saveBank = () => { if (!store.set('bank', bank)) say('Trình duyệt không cho lưu. Hãy xuất JSON để giữ lại.', true); };
  function list() {
    const cats = [...new Set(bank.map(q => q.category))].sort((a, b) => a.localeCompare(b, 'vi')), c = $('cat').value, f = $('find').value.trim().toLowerCase();
    html('cat', '<option value="">Tất cả chủ đề</option>' + cats.map(x => `<option>${esc(x)}</option>`).join('')); $('cat').value = cats.includes(c) ? c : ''; html('cats', cats.map(x => `<option value="${esc(x)}">`).join(''));
    const on = bank.filter(q => (!$('cat').value || q.category === $('cat').value) && (!f || (q.question + ' ' + q.answers.join(' ')).toLowerCase().includes(f)));
    html('qlist', on.map(q => `<li class="${q.id === cur ? 'on' : ''}" data-q="${q.id}" tabindex="0"><b>${q.id}</b><span>${esc(q.question)}</span><small>${esc(q.category)}, ${q.timeLimit} giây</small></li>`).join('')); $('qcount').textContent = on.length === bank.length ? bank.length + ' câu hỏi' : on.length + ' trong ' + bank.length + ' câu hỏi';
  }
  function edit(id) {
    const q = bank.find(x => x.id === id); cur = q ? id : null; $('qtitle').textContent = q ? 'Sửa câu ' + id : 'Thêm câu hỏi'; $('fq').value = q ? q.question : ''; $('fc').value = q ? q.category : ''; $('ft').value = q ? q.timeLimit : 20; $('qerr').textContent = ''; $('q-del').hidden = !q;
    $('fans').innerHTML = [0, 1, 2, 3].map(i => `<div><input type="radio" name="ok" id="ok${i}" aria-label="Đáp án ${'ABCD'[i]} đúng" ${(q ? q.correctAnswer : 0) === i ? 'checked' : ''}><b>${'ABCD'[i]}</b><input id="an${i}" aria-label="Đáp án ${'ABCD'[i]}" required></div>`).join(''); [0, 1, 2, 3].forEach(i => { $('an' + i).value = q ? q.answers[i] : ''; }); list();
  }
  const showBank = on => { $('bank').hidden = !on; if (on) edit(bank.some(q => q.id === cur) ? cur : (bank[0] || {}).id); render(); };
  $('b-bank').onclick = () => showBank($('bank').hidden); $('q-back').onclick = () => showBank(false); $('find').oninput = $('cat').onchange = list;
  $('q-new').onclick = () => { edit(null); $('fq').focus(); };
  const pickQ = e => { const l = e.target.closest('[data-q]'); if (l) edit(Number(l.dataset.q)); }; $('qlist').onclick = pickQ; $('qlist').onkeydown = e => { if (e.key === 'Enter') pickQ(e); };
  $('qform').onsubmit = e => {
    e.preventDefault(); try { const q = Q.check({ id: cur === null ? Q.nextId(bank) : cur, question: $('fq').value, answers: [0, 1, 2, 3].map(i => $('an' + i).value), correctAnswer: [0, 1, 2, 3].find(i => $('ok' + i).checked), timeLimit: $('ft').value, category: $('fc').value, note: (bank.find(q => q.id === cur) || {}).note }); bank = cur === null ? [...bank, q] : bank.map(x => x.id === cur ? q : x); saveBank(); edit(q.id); $('qerr').textContent = ''; $('qtitle').textContent = 'Đã lưu câu ' + q.id; } catch (err) { $('qerr').textContent = 'Chưa lưu được: ' + err.message + '.'; }
  };
  $('q-del').onclick = () => ask('Xóa câu ' + cur + '?', 'Câu hỏi này sẽ bị xóa khỏi ngân hàng.', 'Xóa', () => { bank = bank.filter(q => q.id !== cur); saveBank(); edit((bank[0] || {}).id); });
  $('q-exp').onclick = () => copyBox('Xuất ' + bank.length + ' câu hỏi', 'Sao chép đoạn này và cất vào một file .json.', JSON.stringify(bank, null, 2));
  $('q-imp').onclick = () => pasteBox('Nhập câu hỏi', 'Mỗi câu cần question, 4 answers và correctAnswer từ 0 đến 3. Có thể thêm timeLimit và category.', '<p><label><input type="checkbox" id="rep"> Xóa hết câu cũ, chỉ giữ câu mới nhập</label></p>', t => { bank = Q.merge(bank, t, $('rep').checked); saveBank(); shut(); edit(bank[bank.length - 1].id); });

  /* ---------- Khởi động ---------- */
  function beProj() { PROJ = true; dropHold(); stopFilm(); board.stop(); stopFilm(); S = null; rev = 0; document.body.classList.add('proj'); $('bank').hidden = true; $('battle').hidden = true; $('cover').hidden = false; html('cover', `<div class="a">${face(1)}<h2>Đội A</h2></div><div class="b">${face(1)}<h2>Đội B</h2></div><p>Đang chờ màn điều khiển của MC</p>`); $('b-full').hidden = false; $('b-mc').hidden = false; hello(); }
  // Từ màn chiếu quay lại điều khiển, giữ nguyên trận đang chơi. Mỗi lúc chỉ một cửa sổ được điều khiển
  function beMC() {
    PROJ = false; dropHold(); stopFilm(); board.stop(); stopFilm(); S = null; rev = 0; projAt = 0; eye = false; board.cross(null); document.body.classList.remove('proj'); for (const i of ['cover', 'b-full', 'b-mc']) $(i).hidden = true;
    if (location.hash) try { history.replaceState(null, '', location.href.split('#')[0]); } catch (e) { /* khung bị giới hạn, bỏ qua */ }
    up({ take: 1 }); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); resume();
  }
  function resume() { const a = store.get('auto', null); try { if (!a) throw 0; load(a); } catch (e) { newGame(); } }
  $('b-mc').onclick = () => ask('Điều khiển ở màn này?', 'Màn này sẽ hiện các nút của MC và chỗ giấu quân, đừng để khán giả thấy. Trận đang chơi giữ nguyên. Nếu đang mở màn điều khiển ở cửa sổ khác thì cửa sổ đó thành màn chiếu.', 'Điều khiển ở đây', beMC);
  let still = 0; const wake = () => { document.body.classList.add('wake'); clearTimeout(still); still = setTimeout(() => document.body.classList.remove('wake'), 3000); }; for (const n of ['pointermove', 'pointerdown', 'keydown']) document.addEventListener(n, wake);
  $('b-full').onclick = () => { sound.unlock(); $('b-full').hidden = true; const r = document.documentElement.requestFullscreen; if (r) r.call(document.documentElement).catch(() => {}); };
  setInterval(() => { if (PROJ) hello(); else dot(); }, 2000); setInterval(clock, 200);
  // Nhạc theo tình hình trận: im lúc nổ và chiếu phim, dồn khi sắp hết giờ, căng khi có đội còn một người
  setInterval(() => {
    const q = S && S.q; if (trial) { music.set(trial); return; }
    music.set(!S || hold || film || wipe || board.busy() || S.gift && S.gift.open || turning ? '' : S.wheel && S.wheel.open ? tet() ? 'lion' : 'aim' : S.phase === 'over' ? $('win').hidden && !winHidden ? '' : tet() ? 'xuan' : 'win' : S.step === 'question' && q ? q.left === null && secs(q) <= 8 ? 'hurry' : 'tense' : S.attack || S.step === 'reveal' && q.winner ? 'aim' : S.phase === 'battle' && ['a', 'b'].some(t => R.alive(S, t).length === 1) ? 'danger' : tet() ? 'tet' : 'calm');
  }, 200);
  if (PROJ) beProj();
  else resume();
}
