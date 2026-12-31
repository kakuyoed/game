/* Màn phim: một phát bắn làm chết người ở mấy nhà thì khung chia thành bấy nhiêu ô, mỗi ô một phim, chạy cùng lúc như trang truyện tranh.
   const s = new CTC.Show(host); s.play({ team, left, groups: [[{ name, leader }], …] }, xong, { ac, out }); s.stop(); */
import * as T from 'three';
import { clamp } from './util.js';
import { Post } from './fx.js';
import { score } from './sound.js';
import { FILMS, pickFilm, hash } from './films.js';
import { Scene, renderer } from './scene.js';
const ROWS = { 1: [1], 2: [2], 4: [2, 2], 5: [2, 3], 6: [3, 3], 7: [3, 4], 8: [4, 4] };
/* chia khung: [x, y, rộng, cao] theo tỉ lệ. 3 nhà: một ô lớn bên trái, hai ô nhỏ bên phải */
export const cells = n => { if (n === 3) return [[0, 0, .5, 1], [.5, 0, .5, .5], [.5, .5, .5, .5]]; const r = ROWS[n] || ROWS[8], o = []; r.forEach((k, j) => { for (let i = 0; i < k; i++) o.push([i / k, j / r.length, 1 / k, 1 / r.length]); }); return o; };
/* thủ lĩnh đứng chỗ nào cũng được trong bốn người lên hình, không phải lúc nào cũng đứng đầu */
const shuffle = (u, k = 0) => { const l = u.filter(x => !x.leader), b = u.find(x => x.leader); if (b) l.splice((hash(b.name) + k) % Math.min(4, u.length), 0, b); return l; };
export class Show {
  constructor(host) {
    this.host = host; host.classList.add('ctc-show'); host.innerHTML = '<canvas></canvas><div class="w-veil"></div>'; this.veil = host.lastChild; this.R = renderer(host.firstChild); this.posts = new Map(); this.pool = []; this.on = []; this.q = 0; this.ro = new ResizeObserver(() => { this.layout(); if (!this.raf && this.t != null && this.host.clientWidth > 40) this.seek(this.t); }); this.ro.observe(host);
  }
  layout() {
    if (this.host.clientWidth < 40 || this.host.clientHeight < 40) return;   // đang ẩn
    const W = Math.max(2, this.host.clientWidth), H = Math.max(2, this.host.clientHeight), k = Math.min(devicePixelRatio || 1, 2, 2560 / W), n = this.on.length; this.R.setPixelRatio(k); this.R.setSize(W, H, false); if (!n) return; const g = n > 1 ? Math.max(3, Math.round(Math.min(W, H) * .012)) : 0, use = new Set(); this.host.style.setProperty('--gap', g + 'px');
    cells(n).forEach(([x, y, w, h], i) => { const s = this.on[i]; if (!s) return; const X = Math.round(g / 2 + x * (W - g) + g / 2), Y = Math.round(g / 2 + y * (H - g) + g / 2), w1 = Math.round((W - g) * w - g), h1 = Math.round((H - g) * h - g), a = Math.round(w1 * k), b = Math.round(h1 * k), id = a + 'x' + b; Object.assign(s.host.style, { left: X + 'px', top: Y + 'px', width: w1 + 'px', height: h1 + 'px' }); let p = this.posts.get(id); if (!p) { p = new Post(this.R); p.q = this.q; p.size(a, b); this.posts.set(id, p); } use.add(id); s.post = p; s.rect = [X, H - Y - h1, w1, h1]; s.size(); });
    for (const [id, p] of this.posts) if (!use.has(id)) { p.dispose(); this.posts.delete(id); }
  }
  setup(o) { for (const _ of this.steps(o)); }
  *steps(o) {   // dựng từng ô một, để dựng ngầm mà bản đồ vẫn chạy
    this.halt(); const G = o.groups.map((u, i) => ({ u: shuffle(u, o.left), i })).sort((a, b) => b.u.length - a.u.length).slice(0, 8), used = new Set(), seen = {}, many = G.length > 1; while (this.pool.length < G.length) { const d = document.createElement('div'); this.host.insertBefore(d, this.veil); this.pool.push(new Scene(d, { R: this.R })); }
    this.pool.forEach((s, i) => { s.host.hidden = i >= G.length; if (i >= G.length) s.clear(); }); this.on = this.pool.slice(0, G.length); this.layout(); this.host.classList.toggle('many', many);
    // mỗi ô một bầu trời và gương mặt khác nhau; các vụ nổ lệch nhau chút cho dồn dập
    this.at = []; this.len = 0; for (const [i, { u }] of G.entries()) { const k = o.film || pickFilm(u, (o.left || 0) + i), n = seen[k] = (seen[k] || 0) + 1, sky = [FILMS[k].sky, 'night', 'dusk', 'storm', 'day', 'dawn'].find(x => !used.has(x)) || FILMS[k].sky; used.add(sky); const s = this.on[i]; s.free = many; s.setup({ team: o.team, units: u, left: o.left, gun: o.gun, film: k, sky, alt: n - 1 }); s.alt = i; this.at[i] = i * .27; this.len = Math.max(this.len, this.at[i] + s.cut.end); yield; } this.t = 0;
  }
  seek(t) { this.t = t; this.on.forEach((s, i) => s.seek(Math.max(0, t - this.at[i]))); this.veil.style.opacity = this.on.length > 1 ? clamp((t - this.len + .45) / .4) : 0; }
  sync() { const g = this.R.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); }   // đợi máy vẽ xong
  warm() { for (const _ of this.heat()); }
  *heat() { const seen = new Set(); for (const s of this.on) { const C = s.cut, k = s.F.key; for (const t of seen.has(k) ? [C.hit + .8] : [0, C.sky + .1, C.hit + .8, C.relic + 1.6]) { s.seek(t); this.sync(); yield; } seen.add(k); } this.seek(0); }   // nạp sẵn, để lúc phát không khựng
  prime() { this.setup({ team: 'a', left: 1, groups: [[{ name: ' ' }]] }); this.warm(); this.t = null; }
  *make(o) { yield* this.steps(o); yield* this.heat(); }
  prepare(o) { this.stop(); const job = this.job = { o, it: this.make(o) }, go = () => { if (this.job !== job || job.done) return; try { job.done = job.it.next().done; } catch (e) { this.job = null; return; } if (!job.done) job.id = setTimeout(() => requestAnimationFrame(go), 24); }; job.id = setTimeout(go, 30); }
  play(o, done, sound, begin) {   // đồng hồ chỉ chạy từ khung hình đầu tiên, nên máy dựng lâu cũng không mất đoạn đầu
    const j = this.job; if (j && j.o === o) { clearTimeout(j.id); if (!j.done) for (const _ of j.it); this.job = null; this.halt(); } else { this.setup(o); this.warm(); } let s = 0, p = 0, slow = 0; const go = () => {
      if (!s) { this.seek(0); this.sync(); if (begin) begin(); s = performance.now(); if (sound) this.hush = this.on.slice(0, 4).map((x, i, l) => score(sound.ac, sound.out, x.cut, x.F.key, this.at[i], .8 / Math.sqrt(l.length), x.men.length, x.alt, x.art, x.tet)); this.raf = requestAnimationFrame(go); return; }
      const t = (performance.now() - s) / 1000; this.seek(t); if (p && t - p > .03) { if (++slow > 14 && this.q < 2) { slow = 0; this.q++; for (const x of this.posts.values()) { x.q = this.q; x.size(x.W, x.H); } } } else slow = Math.max(0, slow - .5); p = t;   // máy yếu thì tự giảm độ mịn của khói
      if (t >= this.len) { this.raf = 0; if (done) done(); } else this.raf = requestAnimationFrame(go); }; this.raf = requestAnimationFrame(go);
  }
  stop() { if (this.job) { clearTimeout(this.job.id); this.job = null; } this.halt(); }
  halt() { if (this.hush) { this.hush.forEach(f => f()); this.hush = null; } if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; }
}
