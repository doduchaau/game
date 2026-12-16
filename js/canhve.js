// Phong cảnh vẽ bằng SVG theo đặc điểm từng nước (biển, núi, rừng, đô thị...). Không dùng bản đồ, cờ hay công trình có thật.
(function () {
  const W = window.WLS; let uid = 0;
  // Màu chủ đạo của mỗi nước: một góc màu, dùng cho cả giao diện
  const HUE = { vn: 165, cn: 25, ru: 255, jp: 350, kr: 280, in: 55, id: 145, ph: 215, sg: 5, au: 45, nz: 175, us: 262, ca: 20, mx: 150, br: 135, ar: 235, cl: 300, gb: 270, fr: 285, de: 80, no: 225, ke: 35, za: 110 };
  W.hue = id => HUE[id] ?? 215;
  const SKY = [ // rạng đông, ngày, hoàng hôn, đêm: [trời trên, trời dưới, mặt trời, độ sáng mặt đất]
    [['.40 .085', 0], ['.83 .075', 65], ['.95 .06', 85], .80],
    [['.52 .10', 0], ['.88 .045', 0], ['.98 .03', 95], .74],
    [['.33 .10', 0], ['.74 .13', 48], ['.88 .13', 70], .62],
    [['.20 .05', 0], ['.44 .08', 0], ['.94 .02', 95], .42]];
  W.scene = function (cid, m, cls) {
    const T = W.country(cid).traits, has = (...a) => a.some(t => T.includes(t)), k = Math.floor(m / 3) % 4, [top, bot, sun, base] = SKY[k], id = 'sc' + uid++;
    let r = [...cid].reduce((a, c) => a * 31 + c.charCodeAt(0), 7);
    const R = () => (r = r * 16807 % 2147483647) / 2147483647, n0 = x => x.toFixed(0);
    const sky = ([lc, h]) => `oklch(${lc} ${h || 'var(--h)'})`, lay = (d, c = .06) => `oklch(${Math.max(.1, base - d).toFixed(3)} ${c} var(--h))`;
    const out = [], path = (d, f) => out.push(`<path d="${d}" style="fill:${f}"/>`);
    const ridge = (y, amp, step, sharp) => {
      let p = `M0 260V${y}`;
      for (let x = 0; x < 1200; x += step) { const a = y - amp * (.35 + R() * .65), b = y - amp * R() * .25; p += sharp ? `L${x + step / 2} ${n0(a)}L${x + step} ${n0(b)}` : `Q${x + step / 2} ${n0(a)} ${x + step} ${n0(b)}`; }
      return p + 'V260Z';
    };
    const sx = 700 + R() * 250, sy = k === 1 ? 50 : 66 + R() * 30;
    if (k === 3) for (let i = 0; i < 34; i++) out.push(`<circle cx="${n0(R() * 1200)}" cy="${n0(R() * 120)}" r="${(R() * 1.3 + .4).toFixed(1)}" fill="#fff" opacity=".7"/>`);
    out.push(`<circle cx="${n0(sx)}" cy="${n0(sy)}" r="${k === 3 ? 20 : 30}" style="fill:${sky(sun)}"/>`);
    const mount = has('dongdat', 'lanh', 'tainguyen', 'rung');
    path(ridge(168, mount ? 105 : 42, mount ? 150 : 300, mount), lay(.10));
    path(ridge(188, mount ? 60 : 34, mount ? 110 : 240, has('lanh')), lay(.19));
    if (has('dothi', 'congnghe')) for (let x = 560; x < 1190;) {
      const w = 16 + R() * 26, h = 38 + R() * 92 * (1 - Math.abs(x - 880) / 520), y = 206 - h;
      path(`M${n0(x)} 212V${n0(y)}h${n0(w)}V212Z`, lay(.25 + R() * .06));
      if (R() < .3) path(`M${n0(x + w / 2 - 1)} ${n0(y)}v-14h2v14Z`, lay(.27));
      if (k !== 1) for (let i = 0; i < 3; i++) if (R() < .6) out.push(`<rect x="${n0(x + 4 + R() * (w - 10))}" y="${n0(y + 6 + R() * (h - 14))}" width="3" height="4" fill="#ffe2a0" opacity=".85"/>`);
      x += w + 2 + R() * 7;
    }
    path(ridge(212, 16, 260), lay(.30));
    // Tòa nhà chính phủ, hư cấu và giống nhau ở mọi nước
    const g = lay(-.08, .025), gx = 1010;
    path(`M${gx} 214v-34h104v34ZM${gx - 8} 180l60-24 60 24ZM${gx + 50} 158v-20h3v20ZM${gx - 14} 220v-6h132v6Z`, g);
    for (let i = 0; i < 7; i++) path(`M${gx + 8 + i * 14} 214v-28h5v28Z`, lay(.26));
    if (has('nongnghiep')) for (let i = 0; i < 9; i++) path(`M${-40 + i * 62} 260Q${60 + i * 52} 226 ${200 + i * 40} 214h9Q${90 + i * 54} 228 ${-8 + i * 62} 260Z`, lay(.16, .09));
    if (has('khohan')) path('M0 236Q180 196 380 232T760 226T1200 238V260H0Z', lay(.08, .08));
    const pine = (x, y, s) => out.push(`<path transform="translate(${x} ${y}) scale(${s.toFixed(2)})" d="M0-36l10 15h-5l9 18h-28l9-18h-5Z" style="fill:${lay(.38 + R() * .05)}"/>`);
    const palm = (x, y, s) => out.push(`<g transform="translate(${x} ${y}) scale(${s.toFixed(2)})" style="stroke:${lay(.42)};fill:none;stroke-linecap:round"><path d="M0 0q7-26 2-48" stroke-width="4"/><path d="M2-48q-12-12-25-2M2-48q-10-18-22-14M2-48q12-12 25-2M2-48q10-18 22-14M2-48q2-12 6-18" stroke-width="3.4"/></g>`);
    if (has('lanh') || (has('rung') && !has('nong'))) for (let i = 0; i < 24; i++) pine(Math.round(R() * 960), Math.round(226 + R() * 12), .7 + R() * .6);
    else if (has('nong')) for (let i = 0; i < 7; i++) palm(Math.round(440 + R() * 520), Math.round(228 + R() * 8), .7 + R() * .5);
    else for (let i = 0; i < 18; i++) { const x = Math.round(R() * 980), c = 6 + R() * 8; out.push(`<circle cx="${x}" cy="${n0(224 - c)}" r="${n0(c)}" style="fill:${lay(.38)}"/>`); path(`M${x - 1} 234v-14h2v14Z`, lay(.44)); }
    if (has('bien', 'dao')) {
      path('M0 234Q300 226 600 234T1200 232V260H0Z', lay(.14, .085)); path('M0 246Q200 240 420 247T860 244T1200 248V260H0Z', lay(.22, .085));
      const bx = Math.round(620 + R() * 200); path(`M${bx} 240h34l-6 8h-22ZM${bx + 15} 238v-26l14 24Z`, lay(-.14, .02));
    } else path('M0 238Q300 228 620 238T1200 234V260H0Z', lay(.36));
    return `<svg class="canh-ve ${cls || ''}" viewBox="0 0 1200 260" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${sky(top)}"/><stop offset=".8" style="stop-color:${sky(bot)}"/></linearGradient></defs><rect width="1200" height="260" fill="url(#${id})"/>${out.join('')}</svg>`;
  };
})();
