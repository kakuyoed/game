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
  // Dàn loa riêng cho tiếng nổ, không đi qua bộ nén chung để giữ được cú đập
  CTC.Blast = function (ac, dst) {
    const set = { shell: [], bomb: [] }, bus = ac.createGain(), lim = ac.createDynamicsCompressor(); lim.threshold.value = -7; lim.knee.value = 4; lim.ratio.value = 10; lim.attack.value = .006; lim.release.value = .11; bus.connect(lim).connect(dst); let live = 0, turn = 0;
    const jobs = []; for (let i = 0; i < 5; i++) for (const k of ['bomb', 'shell']) jobs.push(k); const next = () => { const k = jobs.shift(); if (!k) return; const w = CTC.blastWave(k, ac.sampleRate, Math.random), b = ac.createBuffer(1, w.length, ac.sampleRate); b.copyToChannel(w, 0); set[k].push(b); setTimeout(next, 12); }; next();
    this.play = (kind, vol = 1, pan = 0, rate = 1) => {
      const l = set[kind]; if (!l.length) return false; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = l[turn++ % l.length]; s.playbackRate.value = rate * (.88 + Math.random() * .24); g.gain.value = vol * (.85 + Math.random() * .3) / (1 + live * .05);
      let e = s.connect(g); if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); e = g.connect(p); } e.connect(bus); live++; s.onended = () => { live--; e.disconnect(); }; s.start(); return true;
    };
    this.ready = () => set.bomb.length + set.shell.length;
  };
})(typeof window === 'undefined' ? globalThis : window);
