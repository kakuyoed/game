/* Nối cửa sổ MC với màn chiếu. Dùng BroadcastChannel giữa hai tab, kèm postMessage để chạy được cả khi mở file trực tiếp. */
(function (root) {
  const TAG = 'cong-thanh-chien';
  root.CTC.Link = function (onmsg) {
    const peers = new Set(); let bc = null;
    const take = (m, src) => { if (m && m.tag === TAG) { if (src) peers.add(src); onmsg(m.body, b => { const o = { tag: TAG, body: b }; if (src) src.postMessage(o, '*'); else if (bc) bc.postMessage(o); }); } };
    try { bc = new BroadcastChannel(TAG); bc.onmessage = e => take(e.data); } catch (e) { /* chỉ dùng postMessage */ }
    root.addEventListener('message', e => { if (e.source && e.source !== root) take(e.data, e.source); });
    this.add = w => { if (w) peers.add(w); };
    this.send = body => { const o = { tag: TAG, body }; if (bc) bc.postMessage(o); for (const p of peers) { if (p.closed) peers.delete(p); else try { p.postMessage(o, '*'); } catch (e) { peers.delete(p); } } };
  };
})(window);
