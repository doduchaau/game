// Biểu tượng và biểu đồ SVG, không dùng thư viện ngoài.
(function () {
  const W = window.WLS;
  const P = {
    tc: 'M4 9h16M5 9v8M10 9v8M14 9v8M19 9v8M3 20h18M12 3 3 8h18z', kt: 'M4 20V10M10 20V4M16 20v-7M22 20H2', nn: 'M12 21V9M12 13c-5 0-7-3-7-7 5 0 7 3 7 7zM12 17c5 0 7-3 7-7-5 0-7 3-7 7z', nl: 'M13 2 5 14h6l-1 8 8-12h-6z',
    gt: 'M8 3 4 21M16 3l4 18M12 4v3M12 11v3M12 18v3', qp: 'M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z', ca: 'M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6zM9 12l2 2 4-4', ng: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    tl: 'M12 3 2 20h20zM12 10v4M12 17v.5', yt: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z', gd: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5', ld: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-5 3-7 7-7s7 2 7 7M16 4a4 4 0 0 1 0 7M18 14c3 1 4 3 4 7',
    vh: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', tp: 'M12 3v18M7 21h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z', tt: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15 15l6 6', dp: 'M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6',
    kc: 'M8 8h8v8H8zM5 5h14v14H5zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3', mt: 'M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8',
    ban: 'M4 4h16v16H4zM8 9h8M8 13h8M8 17h4', noicac: 'M3 21h18M5 21V8l7-5 7 5v13M9 21v-5h6v5M9 11h.5M14.5 11h.5', thongke: 'M3 20h18M4 15l5-5 4 3 7-8', ngansach: 'M3 7h18v12H3zM3 11h18M7 15h3', nhatky: 'M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2zM9 8h6M9 12h6', nen: 'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z' };
  P.tai = 'M12 3v12M7 10l5 5 5-5M4 20h16'; P.moi = 'M20 11a8 8 0 1 0-2 6M20 4v7h-7';
  Object.assign(P, { quansu: P.qp, lq: 'M5 14h14a3 3 0 0 1 0 6H5a3 3 0 0 1 0-6zM7 14v-4h7v4M14 11h8M7 17h.01M12 17h.01M17 17h.01', hq: 'M3 15h18l-3 5H6zM7 15v-5h8l2 5M11 10V4M11 5h4', kq: 'M12 2v20M12 8 3 14v2l9-3 9 3v-2zM12 18l-4 3M12 18l4 3', pk: 'M12 21V9M8 21h8M12 9l5-5M5 13a8 8 0 0 1 1-8M9 11a4 4 0 0 1 0-4', tm: 'M9 9h6v6H9zM9 9 5 5M15 9l4-4M9 15l-4 4M15 15l4 4M3 5h4M17 5h4M3 19h4M17 19h4' });
  P.them = 'M5 12h.01M12 12h.01M19 12h.01M5 11.5v1M12 11.5v1M19 11.5v1'; P.dong = 'M6 6l12 12M18 6L6 18';
  P.thegioi = P.ng; P.thuongmai = 'M3 7h18l-1.5 11h-15zM7 7V5a5 5 0 0 1 10 0v2M9 12h6'; P.quocsach = 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z';
  W.icon = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]}"/></svg>`;
  const f1 = x => (Math.round(x * 10) / 10).toFixed(1).replace('.', ','), fx = (x, u) => (u === 'đ' ? x.toFixed(0) : f1(x) + (u || '')).replace('-', '−');
  W.fmt = fx;
  let WD = 560; const HT = 210, L = 38, R = 14, T = 10, B = 24;
  let REG = [];
  W.chartReset = () => { REG = []; WD = innerWidth <= 760 ? 350 : 560; }; // khung hẹp để chữ không bị thu nhỏ trên điện thoại
  function ticks(lo, hi) { const raw = (hi - lo) / 4, p = 10 ** Math.floor(Math.log10(raw)), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw), a = []; for (let v = Math.ceil(lo / s) * s; v <= hi + 1e-9; v += s) a.push(Math.round(v * 100) / 100); return a; }
  // o: {title, sub, rows, series:[{k,name,c}], unit, ref:{v,name}, range:[lo,hi]}
  W.lineChart = function (o) {
    const rows = o.rows, id = REG.length, all = rows.flatMap(r => o.series.map(s => r[s.k]));
    let lo = Math.min(...all), hi = Math.max(...all); const ref = o.ref && (o.range || hi > o.ref.v * .4) ? o.ref : null;
    if (o.range) [lo, hi] = o.range; else { if (ref) hi = Math.max(hi, ref.v); const pad = Math.max(.8, (hi - lo) * .12); lo = lo >= 0 && lo - pad < 0 ? 0 : lo - pad; hi += pad; if (o.zero) lo = Math.min(0, lo); }
    const x = i => L + (rows.length < 2 ? 0 : i / (rows.length - 1)) * (WD - L - R), y = v => T + (1 - (v - lo) / (hi - lo)) * (HT - T - B), tk = ticks(lo, hi), last = rows.length - 1;
    REG.push({ ...o, ref, x, y });
    const nx = Math.min(WD < 500 ? 3 : 5, rows.length), xs = [...new Set(Array.from({ length: nx }, (_, i) => Math.round(i * last / Math.max(1, nx - 1))))];
    const one = o.series.length === 1, pts = s => rows.map((r, i) => x(i).toFixed(1) + ',' + y(r[s.k]).toFixed(1)).join(' ');
    return `<figure class="bd"><figcaption><b>${o.title}</b><span>${o.sub || ''}</span></figcaption>
      <div class="chugiai">${one ? `<strong>${fx(rows[last][o.series[0].k], o.unit)}</strong><span>tháng này</span>` : o.series.map(s => `<span><i style="background:var(--${s.c})"></i>${s.name} <b>${fx(rows[last][s.k], o.unit)}</b></span>`).join('')}</div>
      <svg viewBox="0 0 ${WD} ${HT}" data-bd="${id}" tabindex="0" role="img" aria-label="${o.title}. Giá trị mới nhất: ${o.series.map(s => s.name + ' ' + fx(rows[last][s.k], o.unit)).join(', ')}. Dùng phím mũi tên để xem từng tháng.">
        ${tk.map(v => `<line class="luoi-bd" x1="${L}" x2="${WD - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${String(v).replace('.', ',').replace('-', '−')}</text>`).join('')}
        ${xs.map(i => `<text x="${x(i)}" y="${HT - 6}" text-anchor="${i === 0 && last > 0 ? 'start' : i === last ? 'end' : 'middle'}">N${Math.floor(rows[i].m / 12) + 1} T${rows[i].m % 12 + 1}</text>`).join('')}
        ${ref ? `<line class="nguong" x1="${L}" x2="${WD - R}" y1="${y(ref.v)}" y2="${y(ref.v)}"/><text x="${WD - R}" y="${y(ref.v) - 5}" text-anchor="end">${ref.name}</text>` : ''}
        ${one && lo <= 0 ? `<polygon points="${x(0)},${y(Math.max(lo, 0))} ${pts(o.series[0])} ${x(last)},${y(Math.max(lo, 0))}" style="fill:var(--${o.series[0].c});opacity:.1"/>` : ''}
        ${o.series.map(s => `<polyline points="${pts(s)}" style="stroke:var(--${s.c})"/><circle cx="${x(last)}" cy="${y(rows[last][s.k])}" r="4.5" style="fill:var(--${s.c})"/>`).join('')}
        <line class="doc" y1="${T}" y2="${HT - B}" x1="-9" x2="-9"/></svg></figure>`;
  };
  // rows: [tên, giá trị, ghi chú, nổi bật]
  W.barChart = (title, sub, rows, max, unit, extra) => `<figure class="bd"><figcaption><b>${title}</b><span>${sub || ''}</span></figcaption>${extra || ''}<div class="thanhngang">${rows.map(([n, v, note, hi]) => `<div class="${hi ? 'noi' : ''}"><span class="tn">${n}</span><span class="vung"><span class="cot"><i style="width:${Math.max(.8, Math.min(100, v / max * 100)).toFixed(1)}%"></i><b>${fx(v, unit)}</b></span>${rows.some(r => r[2]) ? `<em>${note || ''}</em>` : ''}</span></div>`).join('')}</div></figure>`;
  W.spark = (v, c) => { const lo = Math.min(...v), hi = Math.max(...v), s = hi - lo || 1; return `<svg class="tia" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true"><polyline vector-effect="non-scaling-stroke" points="${v.map((a, i) => (v.length < 2 ? 0 : i / (v.length - 1) * 100).toFixed(1) + ',' + (25 - (a - lo) / s * 22).toFixed(1)).join(' ')}" style="stroke:var(--${c || 's1'})"/></svg>`; };

  // ---------- Rê chuột và phím mũi tên ----------
  const tip = document.getElementById('meo'); let cur = -1;
  function showAt(svg, i) {
    const o = REG[+svg.dataset.bd]; if (!o) return; i = Math.max(0, Math.min(o.rows.length - 1, i)); cur = i;
    const r = o.rows[i], d = svg.querySelector('.doc'), bx = svg.getBoundingClientRect(), px = o.x(i); d.setAttribute('x1', px); d.setAttribute('x2', px);
    tip.textContent = ''; const add = (p, t, x, c) => { const e = document.createElement(t); e.textContent = x; if (c) e.className = c; p.appendChild(e); return e; };
    add(tip, 'small', W.date(r.m));
    for (const s of o.series) { const l = add(tip, 'div', ''); const k = add(l, 'i', ''); k.style.background = `var(--${s.c})`; add(l, 'b', fx(r[s.k], o.unit)); add(l, 'span', s.name); }
    if (o.ref) { const l = add(tip, 'div', ''); add(l, 'i', '', 'dut'); add(l, 'span', o.ref.name); }
    tip.hidden = false; const tx = bx.left + px / WD * bx.width, w = tip.offsetWidth;
    tip.style.left = Math.max(6, tx + 14 + w > innerWidth ? tx - w - 14 : tx + 14) + 'px'; tip.style.top = Math.max(6, bx.top + 8) + 'px';
  }
  const off = () => { tip.hidden = true; document.querySelectorAll('.doc').forEach(d => { d.setAttribute('x1', -9); d.setAttribute('x2', -9); }); };
  document.addEventListener('pointermove', e => { const s = e.target.closest && e.target.closest('[data-bd]'); if (!s) { if (!tip.hidden) off(); return; }
    const o = REG[+s.dataset.bd], b = s.getBoundingClientRect(); if (o) { if (showAt.last !== s) off(); showAt.last = s; showAt(s, Math.round(((e.clientX - b.left) / b.width * WD - L) / (WD - L - R) * (o.rows.length - 1))); } });
  document.addEventListener('focusin', e => { if (e.target.dataset && e.target.dataset.bd && e.target.matches(':focus-visible')) showAt(e.target, 1e9); });
  document.addEventListener('focusout', e => { if (e.target.dataset && e.target.dataset.bd) off(); });
  document.addEventListener('keydown', e => { if (e.target.dataset && e.target.dataset.bd && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); showAt(e.target, cur + (e.key === 'ArrowLeft' ? -1 : 1)); } });
  addEventListener('scroll', off, true);
  W.hideTip = off;
})();
