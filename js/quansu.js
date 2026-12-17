// Quân sự và chiến tranh: lực lượng, mua sắm, chương trình vũ khí, liên minh, căng thẳng, mặt trận.
// Mọi con số là hư cấu, sức mạnh các nước được xáo lại mỗi ván. Không có thay đổi lãnh thổ, không dùng bản đồ.
(function (root) {
  const W = root.WLS, { rnd, pick, clamp, act, addLog, keyStats, diff, mlog } = W._, pos = x => Math.max(0, x), nm = id => W.country(id).name;

  // Quân chủng: [tên, tỷ trọng trong sức mạnh, mô tả]
  W.ARMS = {
    lq: ['Lục quân', .3, 'Giữ đất, giữ biên giới.'], hq: ['Hải quân', .15, 'Giữ đường biển và cảng.'], kq: ['Không quân', .25, 'Quyết định nhịp độ trận đánh.'],
    pk: ['Phòng không', .15, 'Che chở thành phố và căn cứ.'], tm: ['Mạng và không người lái', .15, 'Trinh sát, gây nhiễu, đánh từ xa.'] };
  // Chương trình vũ khí: ng = tháng nghiên cứu, pt = tháng phát triển, gia = % GDP mỗi năm khi đang chạy, kho = độ khó thử nghiệm, can = cần có trước
  W.VUKHI = {
    uav: { name: 'Thiết bị bay không người lái', br: 'tm', ng: 8, pt: 6, gia: .3, kho: 15, desc: 'Rẻ, nhanh, học được từ xưởng đồ chơi.' },
    phao: { name: 'Pháo chính xác', br: 'lq', ng: 9, pt: 7, gia: .35, kho: 18, desc: 'Bắn ít hơn, trúng nhiều hơn.' },
    xegiap: { name: 'Xe bọc thép thế hệ mới', br: 'lq', ng: 10, pt: 10, gia: .5, kho: 22, desc: 'Nặng, đắt, và lính nào cũng muốn ngồi trong.' },
    mang: { name: 'Lá chắn mạng quân sự', br: 'tm', ng: 9, pt: 6, gia: .3, kho: 20, desc: 'Không ai nhìn thấy nó, kể cả khi nó hoạt động.' },
    hove: { name: 'Tàu hộ vệ tàng hình', br: 'hq', ng: 12, pt: 14, gia: .6, kho: 28, desc: 'Trên màn hình radar, nó to bằng chiếc thuyền cá.' },
    phongkhong: { name: 'Hệ thống phòng không tầm xa', br: 'pk', ng: 12, pt: 10, gia: .55, kho: 28, desc: 'Chiếc ô lớn trên các thành phố.' },
    vetinh: { name: 'Vệ tinh trinh sát', br: 'tm', ng: 10, pt: 8, gia: .5, kho: 32, desc: 'Biết trước ba ngày đáng giá hơn một sư đoàn.' },
    tiemkich: { name: 'Máy bay tiêm kích', br: 'kq', ng: 14, pt: 12, gia: .9, kho: 38, desc: 'Giấc mơ đắt nhất của mọi bộ quốc phòng.' },
    nembom: { name: 'Máy bay ném bom', br: 'kq', ng: 15, pt: 13, gia: .9, kho: 36, desc: 'Bay chậm, bay xa, và không ai muốn nghe thấy tiếng nó.' },
    taungam: { name: 'Tàu ngầm chạy êm', br: 'hq', ng: 16, pt: 16, gia: .8, kho: 36, can: 'hove', desc: 'Thứ khiến đối phương phải đoán.' },
    tenlua: { name: 'Tên lửa đạn đạo', br: 'kq', ng: 12, pt: 10, gia: .7, kho: 36, can: 'vetinh', desc: 'Khoảng cách không còn là sự bảo vệ.' },
    laser: { name: 'Vũ khí năng lượng', br: 'pk', ng: 20, pt: 14, gia: .8, kho: 42, can: 'phongkhong', desc: 'Mỗi phát bắn rẻ bằng một ly cà phê. Cỗ máy thì không.' },
    rande: { name: 'Tên lửa hạt nhân', br: 'pk', ng: 16, pt: 12, gia: 1.2, kho: 48, can: 'tenlua', desc: 'Không nước nào dám tấn công nữa. Cũng không nước nào yên tâm nữa.' },
  };
  W.THE = { thu: ['Phòng thủ', 'Mất ít người nhất. Khó thắng, khó thua.'], giu: ['Giữ thế trận', 'Cân bằng giữa tiến và giữ sức.'], cong: ['Tấn công', 'Tiến nhanh, hao quân và dân mệt mỏi nhanh.'] };
  // Những cặp nước trò chơi không bao giờ tự cho đánh nhau, để không gợi lại căng thẳng có thật
  const KIENG = new Set('cn-in cn-jp cn-kr cn-ph cn-us cn-vn cn-au ar-gb ru-us ru-gb ru-de ru-fr ru-no ru-jp ru-ca ru-kr us-vn fr-vn jp-kr jp-vn kr-vn au-vn jp-ph jp-id jp-sg jp-au jp-us us-mx us-ph gb-in fr-de gb-de de-no gb-ke gb-za id-ph id-sg ar-cl ar-br'.split(' ').flatMap(p => [p, p.split('-').reverse().join('-')]));
  const kieng = (a, b) => KIENG.has(a + '-' + b);

  W.milInit = function (S) {
    const vn = S.country === 'vn';
    if (!S.mil) S.mil = { luc: Object.fromEntries(Object.keys(W.ARMS).map(k => [k, clamp((32 + rnd(S) * 26) * (vn ? 1.3 : 1))])), tech: { lq: 0, hq: 0, kq: 0, pk: 0, tm: 0 }, sang: clamp(50 * (vn ? 1.3 : 1)), ammo: clamp(70 * (vn ? 1.3 : 1)), fuel: clamp(70 * (vn ? 1.3 : 1)), nguon: {}, don: [], cd: {} };
    if (S.mil.ammo === undefined) S.mil.ammo = clamp(70 * (vn ? 1.3 : 1));
    if (S.mil.fuel === undefined) S.mil.fuel = clamp(70 * (vn ? 1.3 : 1));
    S.vk = S.vk || {}; S.minh = S.minh || []; S.wars = S.wars || []; if (S.war === undefined) S.war = null;
    for (const f in S.world) { const w = S.world[f]; if (w.mil === undefined) w.mil = clamp((30 + rnd(S) * 45) * (f === 'vn' ? 1.3 : 1)); if (w.cang === undefined) w.cang = 0; if (w.hn === undefined) w.hn = rnd(S) < .22; }
  };
  W.avgLuc = S => Object.keys(W.ARMS).reduce((a, k) => a + S.mil.luc[k] * W.ARMS[k][1], 0);
  // Ngân sách quốc phòng cần có để nuôi lực lượng hiện tại, % GDP
  W.milNeed = S => (1.2 + W.avgLuc(S) / 32) * (S.country === 'vn' ? .77 : 1);
  W.duytriNeed = S => Math.round(W.milNeed(S) * .52 * 100) / 100;
  W.power = S => { const raw = Object.keys(W.ARMS).reduce((a, k) => a + S.mil.luc[k] * (1 + S.mil.tech[k] * .14) * W.ARMS[k][1], 0); return raw * (.55 + S.mil.sang / 110) * (.72 + S.qd / 210); };
  W.foePower = (S, f) => S.world[f].mil * (.8 + S.world[f].eco / 260);
  W.allyPower = S => S.minh.reduce((a, f) => a + W.foePower(S, f) * .13, 0);
  W.milCost = S => { if (!S.mil) return 0; let raw = 0; for (const k in S.vk) { const st = S.vk[k].st; if (st === 'nc' || st === 'pt') raw += W.VUKHI[k].gia; } return Math.max(0, raw - (S.defBud ? S.defBud.nc : 0)); };

  const ok1 = (S, n = 1) => !S.over && S.slots >= n, log = (S, t) => { addLog(S, t); mlog(S, W.leadMin(S.country, 'qp'), t); return t; };
  const job = (S, f) => { const b = keyStats(S), r = f(); return { ok: r.ok !== false, t: log(S, r.t), change: diff(b, keyStats(S)) }; };

  // ---------- Mua sắm ----------
  const made = (S, br) => Object.keys(W.VUKHI).filter(k => W.VUKHI[k].br === br && S.vk[k] && S.vk[k].st === 'xong');
  W.sellers = S => Object.keys(S.world).filter(f => S.world[f].rel >= 50 && W.foe(S) !== f).sort((a, b) => S.world[b].mil + S.world[b].rel - S.world[a].mil - S.world[a].rel).slice(0, 3);
  W.foe = S => S.war ? S.war.f : null;
  W.buyInfo = (S, br, src) => { const n = made(S, br).length; return src === 'noi' ? { gia: n ? 6 : 10, them: 10 + n * 2, thang: n ? 7 : 11 } : { gia: 8, them: 12, thang: 3 }; };
  W.buy = function (S, br, src) {
    if (!ok1(S) || !W.ARMS[br] || S.mil.don.some(d => d.br === br) || S.mil.don.length >= 4 || (src !== 'noi' && !W.sellers(S).includes(src))) return null;
    const i = W.buyInfo(S, br, src); S.slots--;
    return job(S, () => {
      act(S, `bud-${i.gia}` + (src === 'noi' ? ' gro+2 une-1' : '')); S.mil.don.push({ br, src, left: i.thang, them: i.them }); if (src !== 'noi') { S.world[src].rel = clamp(S.world[src].rel + 3); if (S.fx !== undefined) S.fx = Math.max(0, S.fx - i.gia / 1000 * (S.gdpNom || 500)); }
      return { t: `Đặt mua trang bị cho ${W.ARMS[br][0].toLowerCase()} ${src === 'noi' ? 'từ nhà máy trong nước' : 'từ ' + nm(src)}, giao sau ${i.thang} tháng.` };
    });
  };

  // ---------- Chương trình vũ khí: nghiên cứu, thử nghiệm, phát triển, đưa vào trang bị ----------
  const running = S => Object.keys(S.vk).filter(k => S.vk[k].st !== 'xong').length;
  W.vkMax = 3;
  W.vkStart = function (S, k) {
    const v = W.VUKHI[k]; if (!ok1(S) || !v || S.vk[k] || running(S) >= W.vkMax || (v.can && (S.vk[v.can] || {}).st !== 'xong')) return null;
    S.slots--; return job(S, () => { S.vk[k] = { st: 'nc', left: v.ng, total: v.ng }; W.fiscal(S); if (k === 'rande') act(S, 'world-5 tr-4 qd+3'); return { t: `Bắt đầu nghiên cứu: ${v.name}.` }; });
  };
  W.vkChance = (S, k) => { const c = r => S.min[W.leadMin(S.country, r)].cap; return clamp(88 - W.VUKHI[k].kho + (c('qp') - 50) * .25 + (c('kc') - 50) * .35 + (S.sp.nc - 1) * 4 + ((S.defBud ? S.defBud.nc : .3) - .3) * 14 + (S.vk[k].hong || 0) * 10, 10, 95); };
  W.vkTest = function (S, k) {
    const p = S.vk[k]; if (!ok1(S) || !p || p.st !== 'cho') return null; S.slots--;
    return job(S, () => {
      if (rnd(S) * 100 < W.vkChance(S, k)) { Object.assign(p, { st: 'pt', left: W.VUKHI[k].pt, total: W.VUKHI[k].pt }); act(S, 'qd+2 tin+1'); W.fiscal(S); return { t: `${W.VUKHI[k].name} thử nghiệm thành công. Chuyển sang phát triển hàng loạt.` }; }
      p.hong = (p.hong || 0) + 1; Object.assign(p, { st: 'nc', left: 4, total: 4 }); act(S, 'bud-2 tin-1'); W.fiscal(S);
      return { ok: false, t: `${W.VUKHI[k].name} thử nghiệm thất bại. Các kỹ sư cần thêm 4 tháng, và lần sau sẽ dễ thành công hơn.` };
    });
  };
  W.vkStop = function (S, k) { if (S.over || !S.vk[k] || S.vk[k].st === 'xong') return null; delete S.vk[k]; W.fiscal(S); act(S, 'qd-2'); return { ok: true, t: log(S, `Dừng chương trình ${W.VUKHI[k].name}. Số tiền đã chi không lấy lại được.`) }; };
  const inWar = (S, f) => S.wars.find(x => x.a === f || x.b === f);
  W.exportTo = S => Object.keys(S.world).filter(f => S.world[f].rel >= 45 && f !== W.foe(S)).sort((a, b) => (inWar(S, b) ? 60 : 0) + S.world[b].rel - (inWar(S, a) ? 60 : 0) - S.world[a].rel).slice(0, 3);
  W.vkSell = function (S, k, f) {
    const p = S.vk[k]; if (!ok1(S) || !p || p.st !== 'xong' || k === 'rande' || (p.ban || 0) > S.m || !W.exportTo(S).includes(f)) return null; S.slots--;
    return job(S, () => {
      p.ban = S.m + 10; const w = inWar(S, f), o = w && (w.a === f ? w.b : w.a); act(S, w ? 'bud+10 gro+3 une-1 world-2 tr-3' : 'bud+6 gro+2 une-1'); S.world[f].rel = clamp(S.world[f].rel + 6); S.world[f].mil = clamp(S.world[f].mil + 5); if (S.fx !== undefined) S.fx += Math.max(.4, Math.min(24, (S.world[f].gdp || 300) * (w ? .012 : .007)));
      if (o && S.world[o]) { S.world[o].rel = clamp(S.world[o].rel - 14); S.world[o].cang = clamp(S.world[o].cang + 12); }
      return { t: `Bán ${W.VUKHI[k].name.toLowerCase()} cho ${nm(f)}.${o ? ` ${nm(o)}, nước đang giao tranh với họ, phản ứng gay gắt.` : ''}` };
    });
  };

  // ---------- Liên minh, căng thẳng ----------
  W.rande = S => (S.vk.rande || {}).st === 'xong';
  W.diploMil = function (S, f, k) {
    const w = S.world[f]; if (!ok1(S) || !w || f === W.foe(S) || (S.mil.cd[k + f] || 0) > S.m) return null;
    if (k === 'minh' && (S.minh.includes(f) || S.minh.length >= 4)) return null; if (k === 'huyminh' && !S.minh.includes(f)) return null; if (k === 'toihau' && S.minh.includes(f)) return null;
    S.slots--; S.mil.cd[k + f] = S.m + 6;
    return job(S, () => {
      if (k === 'minh') {
        if (w.rel + rnd(S) * 24 - 12 + (S.deals.includes(f) ? 6 : 0) > 66) { S.minh.push(f); w.rel = clamp(w.rel + 8); w.cang = 0; act(S, 'qd+3'); return { t: `${nm(f)} trở thành đồng minh quân sự.` }; }
        return { ok: false, t: `${nm(f)} chưa sẵn sàng cho một hiệp ước phòng thủ chung.` };
      }
      if (k === 'huyminh') { S.minh = S.minh.filter(x => x !== f); w.rel = clamp(w.rel - 18); act(S, 'world-2'); return { t: `Chấm dứt liên minh với ${nm(f)}.` }; }
      if (k === 'haunhiet') { w.cang = clamp(w.cang - 30); w.rel = clamp(w.rel + 5); act(S, 'vc-3 qd-1'); return { t: `Mở đường dây nóng với ${nm(f)}. Căng thẳng giảm.` }; }
      if (k === 'toihau') {
        if (W.power(S) + W.allyPower(S) > W.foePower(S, f) * (w.per === 'cungran' ? 1.5 : 1.15) && rnd(S) < .6) { w.rel = clamp(w.rel - 10); w.cang = clamp(w.cang + 8); act(S, 'bud+5 tin+3 qd+3 world-3'); return { t: `${nm(f)} nhượng bộ trước tối hậu thư. Không ai ở đó quên chuyện này.` }; }
        w.rel = clamp(w.rel - 14); w.cang = clamp(w.cang + 38); act(S, 'world-3 vc-3'); return { ok: false, t: `${nm(f)} bác bỏ tối hậu thư. Căng thẳng tăng vọt.` };
      }
      return { ok: false, t: '' };
    });
  };
  W.warVote = S => clamp((S.gov === 'coll' ? S.qh + 25 : S.gov === 'pres' ? S.qh + 8 : S.qh) + (S.tin - 50) * .4, 5, 95);
  W.canWar = (S, f) => !S.over && !S.war && (S.world[f].lanh || 0) <= S.m && S.world[f].cang >= 40 && !S.minh.includes(f) && S.slots >= 2 && S.vc >= 15;
  function begin(S, f, ta) {
    for (const g of Object.keys(S.world)) if (g !== f) S.world[g].rel = clamp(S.world[g].rel - (ta ? 8 : -2));
    S.minh = S.minh.filter(x => x !== f); S.deals = S.deals.filter(x => x !== f); S.world[f].rel = 3; S.world[f].cang = 100;
    S.war = { f, m: S.m, ta, tran: ta ? 8 : -8, met: ta ? 12 : 0, the: 'giu', ton: 0, tond: 0, hist: [ta ? 8 : -8] };
    for (const x of [...S.queue, ...S.desk, ...S.brief]) if ((x.F === f || x.F2 === f) && W.lib[x.id].chuoi && S.chuoi && S.chuoi[W.lib[x.id].chuoi]) S.chuoi[W.lib[x.id].chuoi].huy = true;
    S.queue = S.queue.filter(x => x.F !== f && x.F2 !== f); S.desk = S.desk.filter(d => d.F !== f && d.F2 !== f); S.brief = S.brief.filter(d => d.F !== f && d.F2 !== f);
    act(S, ta ? 'qd+3 tr-7 tin-3 inf+5' : 'all+5 tin+5 qd+6 qh+6 inf+5'); S.mil.don = S.mil.don.filter(d => d.src !== f);
  }
  W.declare = function (S, f) {
    if (!S.world[f] || !W.canWar(S, f)) return null; S.slots -= 2;
    return job(S, () => {
      if (rnd(S) * 100 > W.warVote(S)) { S.vc -= 8; act(S, 'qh-3 tin-2'); return { ok: false, t: `${S.gov === 'coll' ? 'Ban lãnh đạo' : 'Quốc hội'} bác đề nghị tuyên chiến với ${nm(f)}.` }; }
      S.vc -= 15; begin(S, f, true); return { t: `${nm(S.country)} tuyên chiến với ${nm(f)}.` };
    });
  };

  // ---------- Điều hành chiến tranh ----------
  W.WARACT = {
    dongvien: ['Tổng động viên', 'Thêm quân và mức sẵn sàng. Kinh tế chậm lại, người trẻ phản đối.', 99, S => { for (const k in S.mil.luc) S.mil.luc[k] = clamp(S.mil.luc[k] + 7); S.mil.sang = clamp(S.mil.sang + 18); S.war.met = clamp(S.war.met + 8); act(S, 'gro-9 tr-7 ld-3 bud-5'); return 'Lệnh tổng động viên có hiệu lực. Các ga tàu đông người đưa tiễn.'; }],
    dongminh: ['Kêu gọi đồng minh', 'Đồng minh gửi vũ khí, quân y và tình báo.', 4, S => { S.war.tran = clamp(S.war.tran + 5 * S.minh.length, -100, 100); for (const f of S.minh) S.world[f].rel = clamp(S.world[f].rel - 3); return `${S.minh.map(nm).join(', ')} gửi hàng viện trợ.`; }, S => S.minh.length > 0],
    phongtoa: ['Phong tỏa kinh tế', 'Làm đối phương kiệt sức dần. Thương mại thế giới bực bội.', 5, S => { const w = S.world[S.war.f]; w.eco = clamp(w.eco - 10); w.mil = clamp(w.mil - 3); act(S, 'world-2 inf+3 gro-2'); return `Các tuyến hàng hóa của ${nm(S.war.f)} bị chặn lại.`; }],
    mattran: ['Ra thăm mặt trận', 'Nâng tinh thần quân đội và hậu phương.', 4, S => { S.war.met = clamp(S.war.met - 9); act(S, 'qd+6 tin+2 vc-2'); return `${S.address} ăn cùng bữa tối với một đại đội. Không có máy quay nào được mời.`; }],
    nhandao: ['Hành lang nhân đạo', 'Ngừng bắn cục bộ để dân thường rời đi.', 5, S => { S.war.tran = clamp(S.war.tran - 3, -100, 100); S.war.met = clamp(S.war.met - 5); act(S, 'world+4 tin+3 bud-2'); return 'Trong mười hai giờ, không có tiếng súng. Những chiếc xe buýt đi qua từng đoàn một.'; }],
    damphan: ['Đàm phán ngừng bắn', 'Kết thúc chiến tranh mà không có bên thắng tuyệt đối.', 2, null] };
  W.ceaseChance = S => { const w = S.world[S.war.f]; return clamp(26 + Math.abs(S.war.tran) * .35 + (S.m - S.war.m) * 3 + pos(50 - w.eco) * .5 + (S.war.so ? 30 : 0) - (w.per === 'cungran' ? 16 : w.per === 'thucdung' ? -10 : 0), 5, 92); };
  W.warAct = function (S, k) {
    const a = W.WARACT[k]; if (!a || !S.war || !ok1(S) || (S.mil.cd[k] || 0) > S.m || (a[4] && !a[4](S))) return null;
    S.slots--; S.mil.cd[k] = S.m + a[2];
    return job(S, () => {
      if (k !== 'damphan') return { t: a[3](S) };
      if (rnd(S) * 100 < W.ceaseChance(S)) return { t: end(S, S.war.tran > 35 ? 'loi' : S.war.tran < -35 ? 'thiet' : 'hoa') };
      S.war.met = clamp(S.war.met + 3); return { ok: false, t: `${nm(S.war.f)} rời bàn đàm phán. Pháo lại nổ trước khi đoàn xe về đến nơi.` };
    });
  };
  W.setThe = function (S, k) { if (!S.war || !W.THE[k] || S.war.the === k || !ok1(S)) return null; S.slots--; S.war.the = k; return { ok: true, t: log(S, `Thế trận mới: ${W.THE[k][0].toLowerCase()}.`) }; };
  const END = {
    thang: ['Quân đội {F} hạ vũ khí. Chiến tranh kết thúc với phần thắng thuộc về {Q}.', 'all+7 tin+7 qd+10 qh+6 vc+12 bud+8', 22, 'ct_thangtran'],
    loi: ['{F} chấp nhận ngừng bắn theo điều kiện của {Q}.', 'all+5 tin+5 qd+5 vc+8 bud+4', 30, 'ct_hoaca'],
    hoa: ['{Q} và {F} ngừng bắn. Đường ranh giới nằm đúng chỗ cũ.', 'all+3 tin+1 world+2', 30, 'ct_hoaca'],
    thiet: ['{Q} phải nhận những điều kiện nặng nề để có ngừng bắn.', 'all-4 tin-6 qd-5 bud-12 qh-5', 26, 'ct_hoaca'],
    thua: ['Phòng tuyến cuối cùng tan vỡ. {Q} ký văn bản đầu hàng.', 'all-9 tin-13 qd-12 qh-9 vc-20 bud-24 inf+10 gro-6', 24, 'ct_thuatran'] };
  function end(S, k) {
    const w = S.war, [t, e, rel, q] = END[k], s = t.replace(/\{F\}/g, nm(w.f)).replace(/\{Q\}/g, nm(S.country));
    const het = d => !W.lib[d.id].conds.includes('war'); S.desk = S.desk.filter(het); S.brief = S.brief.filter(het); S.queue = S.queue.filter(het); S.lenh = []; S.war = null; act(S, e); S.world[w.f].rel = rel; S.world[w.f].cang = 10; S.world[w.f].lanh = S.m + 24;
    S.queue.unshift({ id: q, m: S.m, F: w.f }); (S.chien = S.chien || []).push({ f: w.f, m: w.m, het: S.m, kq: k, ton: w.ton, tond: w.tond }); S.mil.cd = Object.fromEntries(Object.entries(S.mil.cd).filter(([x]) => !W.WARACT[x]));
    return s;
  }
  W.KQ = { thang: 'Chiến thắng', loi: 'Ngừng bắn có lợi', hoa: 'Bất phân thắng bại', thiet: 'Ngừng bắn bất lợi', thua: 'Thất bại' };
  W.warCoup = S => (W.hnCoup ? W.hnCoup(S) : 0) + (S.war ? pos(S.war.met - 45) * .3 + pos(-S.war.tran - 40) * .25 : 0);

  // Tương quan mỗi tháng: dương là ta đang tiến
  W.warTrend = function (S) { const w = S.war, M = S.mil, sup = (M.ammo < 15 || M.fuel < 15) ? .68 : (M.ammo < 30 || M.fuel < 30) ? .88 : 1, tac = S.defBud && S.defBud.tacchien > .3 ? 1 + Math.min(.12, (S.defBud.tacchien - .3) * .08) : 1, a = W.power(S) * sup * tac * (1 + (w.the === 'cong' ? .16 : w.the === 'thu' ? .05 : 0)) + W.allyPower(S), b = W.foePower(S, w.f); let d = (a - b) / (a + b) * 20; if (w.the === 'thu') d = d > 0 ? d * .4 : d * .55; return d; };
  function warMonth(S, rep) {
    const w = S.war, F = S.world[w.f], d = W.warTrend(S) + (rnd(S) - .5) * 8, hao = w.the === 'cong' ? 2 : w.the === 'thu' ? .8 : 1.3;
    w.tran = clamp(w.tran + d, -100, 100); w.hist.push(Math.round(w.tran)); w.met = clamp(w.met + (w.the === 'cong' ? 4.2 : w.the === 'thu' ? 2.2 : 3) + pos(-d) * .25 - (w.ta ? 0 : .6));
    for (const k in S.mil.luc) S.mil.luc[k] = clamp(S.mil.luc[k] - hao * (.6 + rnd(S) * .8) * (d < 0 ? 1.25 : 1)); F.mil = clamp(F.mil - hao * (d > 0 ? 1.35 : 1)); F.eco = clamp(F.eco - 1.5);
    const t = hao * (.8 + rnd(S) * .5) * (d < 0 ? 1.4 : 1) * .6, tx = hao * (.8 + rnd(S) * .5) * (d > 0 ? 1.4 : 1) * .6; w.ton += t; w.tond += tx;
    act(S, 'bud-5 inf+3 gro-2'); if (w.met > 40) act(S, `all-${w.met > 70 ? 3 : 1} tin-1`); if (w.met > 60) act(S, 'tr-2');
    rep.chien = { f: w.f, tran: w.tran, d, met: w.met, ton: t, tond: tx };
    if (w.tran >= 100) rep.notes.push(log(S, end(S, 'thang'))); else if (w.tran <= -100) rep.notes.push(log(S, end(S, 'thua')));
    else if (F.mil < 14 || F.eco < 8) rep.notes.push(log(S, end(S, w.tran > 0 ? 'loi' : 'hoa')));
    else if (w.met > 70) rep.notes.push('Dân đã mệt mỏi vì chiến tranh. Những cuộc tuần hành đòi hòa bình đông lên từng tuần.');
  }

  W.milStep = function (S, rep) {
    W.milInit(S); const M = S.mil, need = W.milNeed(S), vn = S.country === 'vn';
    // Trang bị cũ đi, mức sẵn sàng theo ngân sách quốc phòng
    for (const k in M.luc) { const n = M.nguon[k], cut = n && S.world[n] && S.world[n].rel < 35; M.luc[k] = clamp(M.luc[k] - .28 * (vn ? .7 : 1) - (cut ? 1 : 0), 4, 100); if (cut && !M.cd['lk' + k]) { M.cd['lk' + k] = 1e6; rep.notes.push(`${nm(n)} ngừng giao linh kiện. ${W.ARMS[k][0]} bắt đầu thiếu phụ tùng.`); } if (!cut) delete M.cd['lk' + k]; }
    const diffBud = S.defBud ? (S.defBud.duytri - W.duytriNeed(S)) * 35 : (S.sp.qp - need) * 22;
    const lowSup = (M.ammo < 20 || M.fuel < 20) ? -6 : 0;
    M.sang = clamp(M.sang + (clamp((52 + diffBud + lowSup + (S.min[W.leadMin(S.country, 'qp')].cap - 50) * .3) * (vn ? 1.3 : 1), 8, 95) - M.sang) * .1);
    for (const d of M.don) d.left--;
    for (const d of M.don.filter(x => x.left <= 0)) {
      const bad = rnd(S) < S.tn / 420; M.luc[d.br] = clamp(M.luc[d.br] + d.them * (bad ? .5 : 1)); if (d.src === 'noi') delete M.nguon[d.br]; else M.nguon[d.br] = d.src;
      if (bad) act(S, 'tin-3 thn+2'); rep.notes.push(log(S, bad ? `Lô trang bị cho ${W.ARMS[d.br][0].toLowerCase()} chỉ đủ một nửa. Phần còn lại nằm trong các khoản hoa hồng.` : `${W.ARMS[d.br][0]} nhận đủ lô trang bị mới.`));
    }
    M.don = M.don.filter(x => x.left > 0);
    for (const k in S.vk) {
      const p = S.vk[k], v = W.VUKHI[k]; if (!/^(nc|pt)$/.test(p.st) || --p.left > 0) continue;
      if (p.st === 'nc') { p.st = 'cho'; rep.notes.push(log(S, `${v.name}: nghiên cứu xong, sẵn sàng thử nghiệm.`)); }
      else { p.st = 'xong'; M.tech[v.br]++; M.luc[v.br] = clamp(M.luc[v.br] + 8); act(S, k === 'rande' ? 'world-12 qd+8 tin-2 tr-5' : 'gro+4 qd+3 tr+1'); rep.notes.push(log(S, `${v.name} được đưa vào trang bị.`)); }
    }
    // Chiến sự giữa các nước khác
    for (const x of [...S.wars]) {
      for (const f of [x.a, x.b]) if (S.world[f]) { const w = S.world[f]; w.eco = clamp(w.eco - 1.2); w.stab = clamp(w.stab - 1); w.mil = clamp(w.mil - .8); }
      if (S.m - x.m > 4 && rnd(S) < .11) { S.wars = S.wars.filter(y => y !== x); S.rels[x.a < x.b ? x.a + x.b : x.b + x.a] = 32; S.news.unshift(`${nm(x.a)} và ${nm(x.b)} ký thỏa thuận ngừng bắn.`); }
    }
    if (S.m > 8 && S.wars.length < 2 && rnd(S) < .045) {
      const ids = Object.keys(S.world).filter(f => f !== W.foe(S) && !inWar(S, f)), P = []; for (const a of ids) for (const b of ids) if (a < b && !kieng(a, b) && S.rels[a + b] < 34) P.push([a, b]);
      if (P.length) { const [a, b] = pick(S, P); S.wars.push({ a, b, m: S.m }); S.rels[a + b] = 5; act(S, 'inf+4 gro-1'); const t = `Xung đột vũ trang nổ ra giữa ${nm(a)} và ${nm(b)}.`; S.news.unshift(t); rep.notes.push(log(S, t)); }
    }
    // Căng thẳng với ta, và nguy cơ bị tấn công
    if (W.danhStep) W.danhStep(S, rep);
    if (S.war) warMonth(S, rep);
    // Thỉnh thoảng một nước không thân bỗng trở mặt
    if (!S.war && S.m > 12 && rnd(S) < .06) {
      const L = Object.keys(S.world).filter(f => S.world[f].rel < 52 && S.world[f].cang < 40 && !S.minh.includes(f) && !S.deals.includes(f) && !kieng(S.country, f) && (S.world[f].lanh || 0) < S.m);
      if (L.length) { const f = pick(S, L), w = S.world[f]; w.rel = clamp(w.rel - 20); w.cang = clamp(w.cang + 55); rep.notes.push(log(S, pick(S, [W.hasBorder(S.country, f) ? '{F} tập trận sát vùng giáp ranh mà không báo trước. Căng thẳng tăng mạnh.' : '{F} tập trận bắn đạn thật trên tuyến hàng hải gần ta mà không báo trước. Căng thẳng tăng mạnh.', '{F} bắt giữ một tàu hàng của ta và cáo buộc gián điệp. Căng thẳng tăng mạnh.', '{F} cắt đường dây liên lạc quân sự với ta. Căng thẳng tăng mạnh.']).replace('{F}', nm(f)))); }
    }
    for (const f in S.world) {
      const w = S.world[f]; if (f === W.foe(S)) continue; const hot = { cungran: 1.5, thamvong: 1.25, thanthien: .5, thantrong: .7 }[w.per] || 1;
      const old = w.cang; w.cang = clamp(w.cang + (w.rel < 30 ? (30 - w.rel) * .28 * hot : -1.5)); if (S.minh.includes(f)) { w.cang = 0; if (w.rel < 40) { S.minh = S.minh.filter(x => x !== f); rep.notes.push(log(S, `${nm(f)} rút khỏi liên minh với ta.`)); } }
      if (old < 60 && w.cang >= 60) rep.notes.push(log(S, `Căng thẳng với ${nm(f)} lên mức báo động.`));
      if (!S.war && S.m > 10 && w.cang >= 65 && !kieng(S.country, f) && !W.rande(S) && (w.lanh || 0) < S.m && !inWar(S, f) && W.foePower(S, f) > (W.power(S) + W.allyPower(S)) * .7 && rnd(S) < .22 * hot) { begin(S, f, false); rep.notes.push(log(S, W.hasBorder(S.country, f) ? `Đêm qua, giao tranh nổ ra trên tuyến biên phòng. ${nm(S.country)} và ${nm(f)} ở trong tình trạng chiến tranh.` : `Đêm qua, đụng độ nổ ra ngoài vùng biển quốc tế. ${nm(S.country)} và ${nm(f)} ở trong tình trạng chiến tranh.`)); }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
