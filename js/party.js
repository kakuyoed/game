/* Nhạc nền tự soạn bằng WebAudio, pháo giấy, pháo hoa và nhân vật chibi ở màn kết thúc */
(function (root) {
  const CTC = root.CTC, calm = root.matchMedia('(prefers-reduced-motion:reduce)').matches, hz = n => 440 * Math.pow(2, (n - 69) / 12), rnd = (a, b) => a + Math.random() * (b - a);

  /* ---------- Nhạc cụ ---------- */
  const band = (ac, dst) => {
    let nb = ac._ctcNoise; if (!nb) { nb = ac._ctcNoise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const env = (t, a, d, v) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); g.connect(dst); return g; };
    const osc = (type, f, t, d, to, det = 0) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = det; o.connect(to); o.start(t); o.stop(t + d); return o; };
    const lp = (f, to, q = .7) => { const b = ac.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
    const hiss = (t, d, v, type, f, q = 1) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(); s.buffer = nb; b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b).connect(env(t, .002, d, v)); s.start(t, Math.random() * .5, d + .05); };
    return {
      pluck(n, t, v = .2, d = .9) { const g = env(t, .004, d, v), f = lp(2600, g); osc('triangle', hz(n), t, d + .1, f); osc('sine', hz(n) * 2.003, t, d * .5, lp(3000, env(t, .003, d * .4, v * .35))); },
      pad(l, t, d, v = .05, f = 750) { const g = ac.createGain(), b = lp(f, g); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.6, d * .3)); g.gain.setValueAtTime(v, t + d * .75); g.gain.linearRampToValueAtTime(.0001, t + d); g.connect(dst); for (const n of l) for (const x of [-7, 7]) osc('sawtooth', hz(n), t, d, b, x); },
      bass(n, t, d = .16, v = .2) { osc('sawtooth', hz(n), t, d + .1, lp(420, env(t, .006, d, v), 3)); osc('sine', hz(n), t, d + .1, env(t, .006, d, v * .8)); },
      brass(n, t, d = .3, v = .12) { const f = lp(700, env(t, .03, d, v)); f.frequency.setValueAtTime(600, t); f.frequency.linearRampToValueAtTime(2400, t + .07); f.frequency.linearRampToValueAtTime(900, t + d); for (const x of [-9, 0, 9]) osc('sawtooth', hz(n), t, d + .1, f, x); },
      drum(t, v = .5, f = 95) { const o = osc('sine', f, t, .4, env(t, .003, .32, v)); o.frequency.exponentialRampToValueAtTime(f * .42, t + .18); hiss(t, .05, v * .3, 'lowpass', 900); },
      tranh(n, t, v = .17, d = 1) { const g = env(t, .003, d, v), f = lp(4200, g), h = hz(n), o = osc('triangle', h * .94, t, d + .1, f), q = osc('sawtooth', h * .94, t, d * .5, lp(3200, env(t, .003, d * .35, v * .28))); for (const x of [o, q]) x.frequency.exponentialRampToValueAtTime(h, t + .045); osc('sine', h * 2, t, d * .4, env(t, .003, d * .3, v * .3)); },   // tiếng đàn tranh, có luyến vào nốt
      gong(t, v = .1, d = .5) { for (const [f, k] of [[523, 1], [787, .7], [1181, .5], [1646, .35]]) osc('square', f, t, d + .05, lp(5200, env(t, .002, d * k, v * .22 * k))); hiss(t, d * .7, v * .5, 'highpass', 5200); },
      stick(t, v = .12) { hiss(t, .03, v, 'bandpass', 2600, 4); osc('triangle', 1150, t, .05, env(t, .001, .03, v * .8)); },
      snare(t, v = .14) { hiss(t, .13, v, 'bandpass', 1900, .8); }, hat(t, v = .05) { hiss(t, .035, v, 'highpass', 7500); }, crash(t, v = .16) { hiss(t, .95, v, 'highpass', 4200); },
    };
  };

  /* ---------- Bài nhạc: mỗi bước là một nốt móc kép ---------- */
  const _ = null, CH = [[57, 60, 64], [53, 57, 60], [48, 55, 64], [55, 59, 62]], HAPPY = [[60, 64, 67], [55, 59, 67], [57, 60, 64], [53, 57, 60]];
  const MEL = [69, _, _, 72, _, _, 74, _, 76, _, _, _, 74, _, 72, _, 69, _, _, _, 67, _, 69, _, 72, _, _, _, _, _, _, _, 76, _, _, 79, _, _, 76, _, 74, _, _, _, 72, _, 74, _, 71, _, _, _, 74, _, 67, _, 69, _, _, _, _, _, _, _];
  const WIN = [72, _, 72, 72, 76, _, 79, _, 84, _, _, 79, 84, _, _, _, 83, _, 83, 83, 79, _, 74, _, 79, _, _, _, 74, _, 79, _, 81, _, 81, 81, 76, _, 81, _, 84, _, _, 81, 84, _, _, _, 81, _, 79, _, 77, _, 81, _, 79, _, _, _, 79, _, 79, _];
  // Bài xuân tự soạn, ngũ cung Đô, mỗi số là một nốt móc đơn
  const XUAN = [67, 69, 72, 69, 72, 74, 76, _, 76, 79, 76, 74, 72, _, 74, _, 69, 72, 74, 72, 69, 67, 69, _, 74, 76, 74, 72, 74, _, _, _, 79, _, 76, 79, 81, 79, 76, _, 74, 76, 79, 76, 74, 72, 69, _, 67, 69, 72, 74, 76, 74, 72, 69, 72, _, _, 67, 72, _, _, _], XC = [[48, 55, 64], [48, 55, 60], [45, 52, 60], [43, 50, 59], [48, 55, 64], [45, 52, 60], [41, 48, 57], [48, 55, 64]];
  const LAN = { 0: .5, 3: .34, 4: .5, 6: .3, 8: .5, 10: .34, 11: .34, 12: .5, 14: .3 };
  const SONGS = {
    tet: { bpm: 104, n: 128, play(b, i, t) { const c = XC[i >> 4], k = i % 16, m = i % 2 ? _ : XUAN[i >> 1]; if (m) { b.tranh(m, t, .15, 1); if (i > 63 && k % 4 === 0) b.tranh(m - 12, t, .05, .7); } if (k === 0) b.pad([c[0] + 12, c[1] + 12, c[2] + 12], t, 2.2, .022, 900); if (k % 8 === 0) b.bass(c[k ? 1 : 0] - 12, t, .3, .12); if (i % 4 === 2) b.pluck(c[(i >> 2) % 3] + 12, t, .04, .4); if ([0, 6, 8].includes(k)) b.drum(t, k ? .16 : .26, 82); if ([4, 12].includes(k)) b.stick(t, .07); if (i % 4 === 2) b.hat(t, .014); if (i % 32 === 0) b.gong(t, .07, .9); } },
    lion: { bpm: 138, n: 64, play(b, i, t) { const k = i % 16, l = i > 47; if (l) { if (i % 2 === 0 || k > 11) b.drum(t, .3 + k * .014, 88); } else if (LAN[k]) b.drum(t, LAN[k], k % 4 ? 96 : 78); if (k % 4 === 2) b.stick(t, .1); if (k % 4 === 0) b.gong(t, .11, .22); if (k === 14 || k === 0) b.gong(t, .13, .5); const m = [72, 74, 76, 79, 76, 74, 72, 69][i >> 3]; if (i % 8 === 0) b.tranh(m, t, .09, .6); } },
    xuan: { bpm: 126, n: 128, play(b, i, t) { const c = XC[i >> 4], k = i % 16, m = i % 2 ? _ : XUAN[i >> 1]; if (m) { b.tranh(m + 12, t, .1, .5); b.brass(m, t, .22, .06); } if (k === 0) { b.pad([c[0] + 12, c[1] + 12, c[2] + 12], t, 1.9, .03, 1300); b.crash(t, i ? .05 : .12); } if (i % 4 === 0) b.bass(c[i % 8 ? 1 : 0] - 12, t, .16, .16); if (LAN[k]) b.drum(t, LAN[k] * .72, k % 4 ? 98 : 82); if (k % 8 === 4) b.snare(t, .1); if (k % 4 === 0) b.gong(t, .06, .2); if (i % 2) b.hat(t, .025); } },
    calm: { bpm: 90, n: 64, play(b, i, t) { const c = CH[i >> 4]; if (i % 16 === 0) { b.pad(c, t, 2.7, .035); b.bass(c[0] - 12, t, .5, .13); } if (MEL[i]) b.pluck(MEL[i], t, .15, 1.1); if (i % 4 === 2) b.pluck(c[(i >> 2) % 3] + 12, t, .045, .5); if ([0, 10].includes(i % 16)) b.drum(t, .22, 80); if (i % 8 === 4) b.snare(t, .035); if (i % 4 === 2) b.hat(t, .018); } },
    tense: { bpm: 122, n: 64, play(b, i, t) { const r = [45, 45, 46, 44][i >> 4]; if (i % 2 === 0) b.bass(r + (i % 8 === 6 ? 12 : 0), t, .11, .15); if (i % 16 === 0) b.pad([r + 12, r + 19, r + 24], t, 1.9, .028, 600); if (i % 4 === 0) b.drum(t, i % 8 ? .2 : .34, 85); if (i % 4 === 2) b.hat(t, .05); if (i % 8 === 0) b.pluck(76, t, .1, .22); if (i % 8 === 4) b.pluck(72, t, .1, .22); } },
    hurry: { bpm: 158, n: 32, play(b, i, t) { const r = i < 16 ? 45 : 46; b.bass(r + (i % 4 === 3 ? 12 : 0), t, .07, i % 2 ? .08 : .16); if (i % 4 === 0) b.drum(t, .38, 90); if (i % 4 === 2) b.snare(t, .1); b.hat(t, i % 2 ? .025 : .05); if (i % 4 === 0) b.pluck(81 + (i >> 3) % 2, t, .12, .16); if (i % 16 === 0) b.pad([r + 24, r + 30], t, 1.4, .03, 1200); } },
    aim: { bpm: 112, n: 64, play(b, i, t) { const k = i % 16, r = [45, 45, 41, 43][i >> 4]; if ([0, 3, 6, 8, 11, 14].includes(k)) b.drum(t, k % 8 ? .3 : .46, k % 8 ? 78 : 66); if ([4, 12].includes(k)) b.snare(t, .1); if (k > 11 && i > 47) b.snare(t, .04 + (k - 12) * .025); if (k % 4 === 0) b.bass(r, t, .2, .15); if (k === 0) b.pad([r + 12, r + 19], t, 2, .035, 700); if ([0, 3, 6].includes(k) && i > 31) b.brass(r + (k === 6 ? 27 : 24), t, .26, .06); } },
    danger: { bpm: 76, n: 64, play(b, i, t) { const k = i % 16, r = [45, 44, 41, 40][i >> 4]; if ([0, 2, 8, 10].includes(k)) b.drum(t, k % 8 ? .26 : .5, 58); if (k === 0) b.pad([r, r + 12, r + 15, r + 19], t, 3.1, .045, 520); if (i % 2 === 0) b.pluck(r + 36 + (i % 4 ? 0 : 1), t, .025, .2); if (k === 12) b.pluck([76, 75, 72, 71][i >> 4], t, .1, 1.4); } },
    win: { bpm: 128, n: 64, play(b, i, t) { const c = HAPPY[i >> 4], k = i % 16; if (WIN[i]) { b.brass(WIN[i] - 12, t, .26, .075); b.pluck(WIN[i], t, .1, .4); } if (k === 0) { b.pad(c, t, 1.8, .035, 1300); b.crash(t, i ? .05 : .12); } if (i % 2 === 0) b.bass(c[0] - 24 + (i % 8 === 6 ? 7 : 0), t, .13, .16); if (i % 4 === 0) b.drum(t, .36, 92); if (i % 8 === 4) b.snare(t, .13); if (i % 2) b.hat(t, .03); } },
  };
  // line(): { ac, out } khi được phát tiếng, null khi đang tắt. Đổi bài thì bài cũ nhỏ dần
  CTC.Music = function (line) {
    let cur = '', want = '', bus = null, b = null, i = 0, next = 0; this.vol = 1;
    const drop = ac => { if (!bus) return; const o = bus, t = ac.currentTime; o.gain.cancelScheduledValues(t); o.gain.setValueAtTime(o.gain.value, t); o.gain.linearRampToValueAtTime(0, t + .45); setTimeout(() => o.disconnect(), 1500); bus = null; };
    const tick = () => {
      const l = line(), m = l && this.vol > 0 ? want : ''; if (!l) { if (bus) { bus.disconnect(); bus = null; } cur = ''; return; } const { ac, out } = l;
      if (m !== cur) { drop(ac); cur = m; if (m) { bus = ac.createGain(); bus.gain.value = this.vol; bus.connect(out); b = band(ac, bus); i = 0; next = ac.currentTime + .08; } }
      if (!m) return; bus.gain.setTargetAtTime(this.vol, ac.currentTime, .1); if (next < ac.currentTime) next = ac.currentTime + .03;
      const s = SONGS[m]; while (next < ac.currentTime + .45) { s.play(b, i, next); i = (i + 1) % s.n; next += 15 / s.bpm; }
    };
    this.set = m => { if (m !== want) { want = m; tick(); } }; this.now = () => cur; setInterval(tick, 100);
  };
  CTC.Music.songs = SONGS; CTC.Music.render = (ac, out, m, sec) => { const b = band(ac, out), s = SONGS[m]; for (let i = 0, t = .02; t < sec; i++, t += 15 / s.bpm) s.play(b, i % s.n, t); };

  /* ---------- Pháo giấy, pháo hoa phủ trên mọi thứ ---------- */
  CTC.Party = function (cv, pop) {
    const g = cv.getContext('2d'); let bits = [], raf = 0, prev = 0, until = 0, nextShell = 0, hues = [];
    const go = () => { if (!raf) { prev = performance.now(); cv.hidden = false; raf = requestAnimationFrame(frame); } };
    const burst = (x, y, z) => { const c = hues[Math.random() * hues.length | 0], ring = Math.random() < .3; for (let i = 0; i < 80; i++) { const a = Math.random() * 6.283, v = (ring ? 1 : Math.sqrt(Math.random())) * 330 * z; bits.push({ k: 's', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: Math.random() < .2 ? '#fff' : c, life: rnd(1, 1.7), age: 0, r: rnd(1.6, 3) * z }); } bits.push({ k: 'f', x, y, vx: 0, vy: 0, c, life: .35, age: 0, r: 190 * z }); if (pop) pop(); };
    function frame(now) {
      const dt = Math.min(.05, (now - prev) / 1000), W = innerWidth, H = innerHeight, z = Math.max(.6, W / 1500); prev = now; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } g.clearRect(0, 0, W, H);
      if (now < until && now > nextShell) { nextShell = now + rnd(320, 850); bits.push({ k: 'up', x: rnd(.08, .92) * W, y: H + 10, vx: rnd(-40, 40) * z, vy: -Math.sqrt(2 * 620 * z * H * rnd(.55, .86)), c: '#ffe7a8', life: 3, age: 0, r: 2.6 * z, z: z * rnd(.8, 1.25) }); }
      const add = [];
      for (const p of bits) { p.age += dt; const u = p.age / p.life; if (u >= 1) continue; const px = p.x, py = p.y;
        if (p.k === 'c') { p.vx *= Math.pow(.3, dt); p.vy = p.vy * Math.pow(.35, dt) + 520 * z * dt; p.x += (p.vx + Math.sin(p.age * 5 + p.s) * 46) * dt; p.y += p.vy * dt; p.a += p.w * dt; g.globalAlpha = Math.min(1, (1 - u) * 4); g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.scale(1, Math.cos(p.age * 9 + p.s)); g.fillStyle = p.c; g.fillRect(-p.r, -p.r * .55, p.r * 2, p.r * 1.1); g.restore(); }
        else if (p.k === 'up') { p.vy += 620 * z * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = 1; g.strokeStyle = p.c; g.lineWidth = p.r; g.lineCap = 'round'; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * .05, p.y - p.vy * .05); g.stroke(); if (p.vy > -60) { p.age = 9; add.push([p.x, p.y, p.z]); } }
        else if (p.k === 'f') { const q = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); q.addColorStop(0, p.c); q.addColorStop(1, 'transparent'); g.globalAlpha = (1 - u) * .4; g.fillStyle = q; g.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
        else { const d = Math.pow(.16, dt); p.vx *= d; p.vy = p.vy * d + 130 * z * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = Math.min(1, (1 - u) * 2) * (u > .6 ? rnd(.4, 1) : 1); g.strokeStyle = p.c; g.lineWidth = p.r; g.lineCap = 'round'; g.beginPath(); g.moveTo(px - p.vx * .025, py - p.vy * .025); g.lineTo(p.x, p.y); g.stroke(); }
      }
      add.forEach(a => burst(...a)); bits = bits.filter(p => p.age < p.life && p.y < H + 60); g.globalAlpha = 1;
      if (bits.length || now < until) raf = requestAnimationFrame(frame); else { raf = 0; g.clearRect(0, 0, W, H); cv.hidden = true; }
    }
    this.confetti = (colors, n = 190) => { if (calm) return; const W = innerWidth, H = innerHeight, z = Math.max(.6, W / 1500); for (let i = 0; i < n; i++) { const l = i % 2, a = (l ? -1 : 1) * rnd(.18, .75), v = rnd(700, 1750) * z; bits.push({ k: 'c', x: l ? W + 8 : -8, y: H * .82, vx: Math.sin(a) * v * 1.35, vy: -Math.cos(a) * v, c: colors[i % colors.length], life: rnd(2.6, 4.2), age: 0, r: rnd(5, 10) * z, a: rnd(0, 6), w: rnd(-7, 7), s: rnd(0, 6) }); } go(); };
    this.fireworks = (sec, colors) => { if (calm) return; hues = colors; until = performance.now() + sec * 1000; nextShell = 0; go(); };
    this.stop = () => { bits = []; until = 0; }; this.on = () => bits.length;
  };

  /* ---------- Chibi đứng ăn mừng ---------- */
  CTC.chibi = (lead, t) => {
    const c = `var(--${t})`, d = `var(--${t}d)`, l = `var(--${t}l)`, k = 'stroke="#14181f" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
    return `<svg class="chibi" viewBox="0 0 100 128" aria-hidden="true"><ellipse class="shade" cx="50" cy="121" rx="25" ry="5" fill="#0007"/><g class="hop">${lead ? `<path d="M34 74Q20 100 26 113L74 113Q80 100 66 74z" fill="#ffd21f" ${k}/>` : ''}
<path d="M38 94h11v20q0 3-3 3H36q-4 0-3-4l5-3zM62 94H51v20q0 3 3 3h10q4 0 3-4l-5-3z" fill="#3a2a20" ${k}/>
<g class="arm l"><path d="M36 76L20 57" stroke="#14181f" stroke-width="13" stroke-linecap="round"/><path d="M36 76L20 57" stroke="${c}" stroke-width="8" stroke-linecap="round"/><circle cx="18.500" cy="54" r="6" fill="#f3c19a" ${k}/></g><g class="arm r"><path d="M64 76L80 57" stroke="#14181f" stroke-width="13" stroke-linecap="round"/><path d="M64 76L80 57" stroke="${c}" stroke-width="8" stroke-linecap="round"/><circle cx="81.500" cy="54" r="6" fill="#f3c19a" ${k}/></g>
<path d="M35 72q15-8 30 0l3 26q-18 7-36 0z" fill="${c}" ${k}/><path d="M33.500 89q16.500 6 33 0v6q-16.500 6-33 0z" fill="#3a2a20"/><rect x="45" y="90" width="10" height="7" rx="1.500" fill="#ffd21f"/><path d="M42 72l8 9 8-9" fill="none" stroke="${l}" stroke-width="3"/>
<circle cx="50" cy="46" r="26" fill="#f6c9a4" ${k}/><circle cx="33" cy="54" r="4.500" fill="#ff8f7d" opacity=".6"/><circle cx="67" cy="54" r="4.500" fill="#ff8f7d" opacity=".6"/><path d="M36.500 49q4-6 8 0M55.500 49q4-6 8 0" fill="none" ${k}/><path d="M42 56q8 11 16 0z" fill="#7d1f1f" ${k}/><path d="M45.500 60.500q4.500 3 9 0" stroke="#ff8a80" stroke-width="2.500" fill="none"/>
${lead ? `<path d="M26 40Q50 27 74 40L78 12 63 24 50 6 37 24 22 12z" fill="#ffd21f" ${k}/><circle cx="50" cy="27" r="4" fill="#e02f2f"/><circle cx="35" cy="31" r="2.600" fill="${c}"/><circle cx="65" cy="31" r="2.600" fill="${c}"/>` : `<path d="M22 42a28 28 0 0 1 56 0q-28-9-56 0z" fill="${d}" ${k}/><path d="M20 43q30-11 60 0" fill="none" stroke="#14181f" stroke-width="7" stroke-linecap="round"/><path d="M21 43q29-10.500 58 0" fill="none" stroke="${l}" stroke-width="3" stroke-linecap="round"/><path d="M50 19l2.400 5 5.500.6-4 3.800 1 5.400-4.900-2.700-4.900 2.700 1-5.400-4-3.800 5.500-.6z" fill="#ffd21f"/>`}</g></svg>`;
  };
})(window);
