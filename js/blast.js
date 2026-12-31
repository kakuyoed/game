/* Tiếng nổ dựng sẵn từng mẫu: cú đập đanh, thân nổ, tiếng trầm dội, đất đá văng, tiếng vang. Mỗi loại 5 bản khác nhau. */
(function (root) {
  const CTC = root.CTC, TYPE = {
    //      giây  đanh  thân tắt  trầm từ, về Hz, tắt  gầm tắt  vang  vụn đá
    shell: [1.7, 1.9, .11, 230, 66, .12, .3, .42, 10],
    bomb: [2.6, 1.7, .17, 205, 60, .17, .5, .75, 18],
  };
  CTC.blastWave = (kind, sr, rnd) => {
    const [len, snap, bodyT, hi, lo, subT, growT, tailT, bits] = TYPE[kind], n = Math.floor(len * sr), o = new Float32Array(n), v = () => .85 + rnd() * .3, k1 = v(), k2 = v(), k3 = v();
    const lp = f => 1 - Math.exp(-6.283 * f / sr); let a1 = 0, a2 = 0, g1 = 0, g2 = 0, h = 0, r1 = 0, r2 = 0, r3 = 0, ph = 0, prev = 0, sway = 1;
    for (let i = 0; i < n; i++) {
      const t = i / sr, w = rnd() * 2 - 1, on = Math.min(1, t / .0012), c = lp(420 + 6800 * k1 * Math.exp(-t / .075));
      a1 += c * (w - a1); a2 += c * (a1 - a2); g1 += lp(330 * k2) * (w - g1); g2 += lp(330 * k2) * (g1 - g2); h += lp(95) * (g2 - h);
      ph += 6.283 * (lo * k2 + (hi - lo) * k3 * Math.exp(-t / .04)) / sr;
      const hit = on * ((w - prev) * snap * .9 * Math.exp(-t / .016) + a2 * 5.2 * Math.exp(-t / (bodyT * k1)) + Math.sin(ph) * 1.15 * Math.exp(-t / subT) + (g2 - h) * 6.5 * Math.exp(-t / growT)); prev = w;
      if (i % 2200 === 0) sway = .6 + rnd() * .8; r1 += lp(150) * (w - r1); r2 += lp(150) * (r1 - r2); r3 += .0006 * (sway - r3);
      o[i] = Math.tanh(hit * 1.7) + r2 * 12 * r3 * (1 - Math.exp(-t / .07)) * Math.exp(-t / tailT);   // tanh thêm họa âm để loa nhỏ cũng nghe được tiếng trầm
    }
    for (let j = 0; j < bits; j++) { const s = Math.floor((.09 + rnd() * rnd() * (len - .5)) * sr), d = .008 + rnd() * .03, q = lp(900 + rnd() * 3200), amp = (.1 + rnd() * .26) * Math.exp(-s / sr / .8); let x = 0, y = 0; for (let i = 0; i < d * 5 * sr && s + i < n; i++) { x += q * (rnd() * 2 - 1 - x); y += lp(350) * (x - y); o[s + i] += (x - y) * amp * 2.4 * Math.exp(-i / sr / d); } }
    const dry = o.slice(); for (const [d, g] of [[.105 * k1, .3], [.19 * k2, .2], [.33 * k3, .13]]) { let x = 0; const s = Math.floor(d * sr), q = lp(850); for (let i = s; i < n; i++) { x += q * (dry[i - s] - x); o[i] += x * g; } }
    let p = 0; for (const x of o) p = Math.max(p, Math.abs(x)); const e = Math.floor(.12 * sr); for (let i = 0; i < n; i++) o[i] *= .97 / p * Math.min(1, (n - i) / e); return o;
  };
  /* Tiếng pháo Tết. phao: một quả pháo đùng kéo theo tràng tạch tạch; hoa: pháo hoa tầm cao nổ "ùm", dội xa rồi lách tách rơi xuống; bang: cả băng pháo nổ giòn, cuối băng mấy quả đại */
  CTC.tetWave = (kind, sr, rnd) => {
    const len = { phao: 1.7, hoa: 3.4, bang: 4.6 }[kind], n = Math.floor(len * sr), o = new Float32Array(n), lp = f => 1 - Math.exp(-6.283 * f / sr);
    // một quả pháo: tiếng giấy xé "tạch" rồi thân "đoàng". z: cỡ quả
    const pop = (at, amp, z) => { const s = Math.floor(at * sr), dc = .0035 * (.6 + z), db = .014 + .03 * z, dl = .02 + .055 * z, m = Math.min(n - s, Math.floor((db + dl) * 4.5 * sr)), q = lp((3600 - 1700 * Math.min(1, z)) * (.75 + rnd() * .5)), f = (330 - 190 * Math.min(1, z)) * (.85 + rnd() * .3); let x = 0, y = 0, p = 0, ph = 0; for (let i = 0; i < m; i++) { const t = i / sr, w = rnd() * 2 - 1; x += q * (w - x); y += lp(420) * (x - y); ph += 6.283 * f * (.42 + .58 * Math.exp(-t / .022)) / sr; o[s + i] += amp * Math.min(1, t / .0004) * ((w - p) * .75 * Math.exp(-t / dc) + (x - y * .4) * 2.1 * Math.exp(-t / db) + Math.sin(ph) * (.35 + .75 * z) * Math.exp(-t / dl)); p = w; } };
    const echo = (l, f) => { const d = o.slice(); for (const [t, g] of l) { let x = 0; const s = Math.floor(t * (.92 + rnd() * .16) * sr), q = lp(f); for (let i = s; i < n; i++) { x += q * (d[i - s] - x); o[i] += x * g; } } };
    if (kind === 'phao') { pop(0, 1.5, 1); for (let t = .09, k = 0; t < 1.05; t += .035 + rnd() * .075, k++) pop(t, (.3 + rnd() * .45) * (1 - t * .75), .12 + rnd() * .4); echo([[.13, .3], [.27, .2], [.44, .12]], 1500); }
    if (kind === 'hoa') {
      let a = 0, b = 0, r1 = 0, r2 = 0, ph = 0; for (let i = 0; i < n; i++) { const t = i / sr, w = rnd() * 2 - 1, c = lp(260 + 2600 * Math.exp(-t / .05)); a += c * (w - a); b += c * (a - b); r1 += lp(170) * (w - r1); r2 += lp(170) * (r1 - r2); ph += 6.283 * (52 + 105 * Math.exp(-t / .05)) / sr; o[i] = Math.tanh(1.8 * Math.min(1, t / .002) * (b * 4.4 * Math.exp(-t / .15) + Math.sin(ph) * 1.15 * Math.exp(-t / .2))) + r2 * 9 * (1 - Math.exp(-t / .09)) * Math.exp(-t / .7); }
      pop(0, .55, .8); echo([[.17, .34], [.36, .24], [.61, .15]], 900);
      for (let i = 0; i < 150; i++) { const u = (rnd() + rnd()) / 2; pop(.42 + u * 2.6, (.07 + rnd() * .2) * (1 - u * .55), rnd() * .1); }   // sao lách tách
      let h = 0; for (let i = Math.floor(.4 * sr); i < n; i++) { const t = i / sr - .4, w = rnd() * 2 - 1; h += lp(3800) * (w - h); o[i] += (w - h) * .05 * Math.min(1, t * 4) * Math.exp(-t / .75) * (.6 + .4 * Math.sin(t * 70)); }   // tàn lửa xèo xèo
    }
    if (kind === 'bang') { for (let t = 0; t < 3.7; t += .016 + rnd() * .046) pop(t, .3 + rnd() * .5, .08 + rnd() * .34); for (let t = .3; t < 3.6; t += .24 + rnd() * .3) pop(t, .95, .75); [3.72, 3.86, 4].forEach((t, i) => pop(t, 1.2 + i * .2, 1)); echo([[.09, .26], [.21, .16]], 1700); }
    let p = 0; for (let i = 0; i < n; i++) { o[i] = Math.tanh(o[i] * .95); p = Math.max(p, Math.abs(o[i])); } const e = Math.floor(.15 * sr); for (let i = 0; i < n; i++) o[i] *= .97 / p * Math.min(1, (n - i) / e); return o;
  };
  // Dàn loa riêng cho tiếng nổ, không đi qua bộ nén chung để giữ được cú đập
  CTC.Blast = function (ac, dst) {
    const set = CTC.noises = { shell: [], bomb: [], phao: [], hoa: [], bang: [] }, bus = ac.createGain(), lim = ac.createDynamicsCompressor(); lim.threshold.value = -7; lim.knee.value = 4; lim.ratio.value = 10; lim.attack.value = .006; lim.release.value = .11; bus.connect(lim).connect(dst); let live = 0, turn = 0;
    const jobs = []; for (let i = 0; i < 5; i++) for (const k of ['bomb', 'shell']) jobs.push(k); if (CTC.festive) jobs.unshift('phao', 'hoa', 'bang', 'phao', 'hoa', 'phao', 'hoa', 'bang'); else jobs.push('hoa', 'phao', 'bang', 'phao', 'hoa', 'phao'); const next = () => { const k = jobs.shift(); if (!k) return; const w = (k in TYPE ? CTC.blastWave : CTC.tetWave)(k, ac.sampleRate, Math.random), b = ac.createBuffer(1, w.length, ac.sampleRate); b.copyToChannel(w, 0); set[k].push(b); setTimeout(next, 60); }; next();
    this.play = (kind, vol = 1, pan = 0, rate = 1, cut = 0) => {   // cut: tắt dần sau chừng ấy giây
      const l = set[kind]; if (!l.length) return false; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = l[turn++ % l.length]; s.playbackRate.value = rate * (.88 + Math.random() * .24); g.gain.value = vol * (.85 + Math.random() * .3) / (1 + live * .05);
      let e = s.connect(g); if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); e = g.connect(p); } e.connect(bus); live++; s.onended = () => { live--; e.disconnect(); }; s.start(); if (cut) { const t = ac.currentTime; g.gain.setValueAtTime(g.gain.value, t + cut * .6); g.gain.linearRampToValueAtTime(0, t + cut); s.stop(t + cut); } return true;
    };
    this.ready = () => set.bomb.length + set.shell.length;
  };
})(typeof window === 'undefined' ? globalThis : window);
