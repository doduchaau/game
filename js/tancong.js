// Lệnh tấn công trong chiến tranh: người chơi chọn vũ khí và mục tiêu, bộ trưởng quốc phòng cố vấn.
// Mục tiêu là loại công trình chung chung, không có địa danh. Mọi con số là hư cấu.
(function (root) {
  const W = root.WLS, { rnd, pick, clamp, act, addLog, keyStats, diff, mlog } = W._, nm = id => W.country(id).name;

  // trung: độ chính xác, suc: sức phá, dan: rủi ro cho dân thường, nghi: số tháng chờ, gia: tiền (như hiệu ứng bud), xuyen: phần phòng không bỏ qua được
  W.DANH = {
    kqcu: { name: 'Không quân hiện có', trung: 50, suc: .55, dan: 18, nghi: 2, gia: 1, xuyen: 0, nguoi: 1, goc: 'Luôn có sẵn, dễ bị bắn rơi.' },
    uav: { trung: 62, suc: .5, dan: 8, nghi: 1, gia: 1, xuyen: .2, goc: 'Rẻ, không mất phi công, sức phá nhỏ.' },
    phao: { trung: 68, suc: .55, dan: 10, nghi: 1, gia: 1, xuyen: .7, gan: 1, goc: 'Chỉ với tới mục tiêu gần mặt trận.' },
    tiemkich: { trung: 68, suc: .8, dan: 12, nghi: 2, gia: 2, xuyen: .2, nguoi: 1, goc: 'Cân bằng giữa chính xác và sức phá.' },
    nembom: { trung: 62, suc: 1.5, dan: 32, nghi: 3, gia: 4, xuyen: .1, nguoi: 1, goc: 'Sức phá lớn nhất trong vũ khí thường, dễ trúng nhầm dân.' },
    tenlua: { trung: 74, suc: 1.15, dan: 20, nghi: 3, gia: 4, xuyen: .6, goc: 'Khó đánh chặn, mỗi quả rất đắt.' },
    rande: { hn: 1, nghi: 12, gia: 3, goc: 'Không có đường lùi sau khi phóng.' } };
  W.MUCTIEU = {
    pk: { name: 'Trận địa phòng không', desc: 'Mở đường cho các đòn sau.', kho: 0, dan: 0, gan: 1, e: { che: 24, mil: 1 }, res: ['Radar của họ tắt từng chiếc một. Bầu trời rộng hơn hẳn.', 'Ba trận địa im lặng trước khi trời sáng.'] },
    sanbay: { name: 'Sân bay quân sự', desc: 'Làm yếu lực lượng đối phương.', kho: 4, dan: 6, e: { mil: 7, tran: 4 }, res: ['Đường băng bị cắt làm bốn khúc. Máy bay của họ nằm lại.', 'Nhà chứa máy bay cháy đến trưa.'] },
    kho: { name: 'Kho đạn và hậu cần', desc: 'Mặt trận của họ thiếu đạn.', kho: 0, dan: 8, gan: 1, e: { mil: 4, tran: 8 }, res: ['Kho đạn nổ suốt sáu tiếng. Pháo của họ bắn thưa dần.', 'Đoàn xe tiếp tế không bao giờ đến nơi.'] },
    chihuy: { name: 'Sở chỉ huy tiền phương', desc: 'Khó trúng, lợi lớn trên mặt trận.', kho: 14, dan: 5, gan: 1, e: { mil: 2, tran: 14 }, res: ['Suốt hai ngày, các đơn vị của họ nhận lệnh trái ngược nhau.', 'Sở chỉ huy không còn trả lời bộ đàm.'] },
    nhamay: { name: 'Nhà máy vũ khí', desc: 'Giảm sức chiến đấu lâu dài.', kho: 2, dan: 20, e: { mil: 5, eco: 7, tran: 1 }, res: ['Dây chuyền ngừng chạy. Phải nhiều tháng nữa mới có xe tăng mới.', 'Ca đêm đã kịp sơ tán. Nhà xưởng thì không.'] },
    dien: { name: 'Lưới điện và kho nhiên liệu', desc: 'Kinh tế họ kiệt quệ, dân thường chịu khổ.', kho: -8, dan: 42, e: { eco: 13, tran: 4 }, the: -3, res: ['Nhiều tỉnh của họ chìm trong bóng tối, cùng với quân đội.', 'Kho nhiên liệu cháy ba ngày. Thế giới nhìn thấy cột khói.'] } };
  W.HATNHAN = {
    canhcao: { name: 'Nổ cảnh cáo trên vùng biển trống', desc: 'Không nhằm vào ai. Cả thế giới vẫn sẽ không tha thứ.' },
    quandoi: { name: 'Cụm quân chủ lực', desc: 'Xóa phần lớn sức chiến đấu của đối phương.' },
    congnghiep: { name: 'Vùng công nghiệp quốc phòng', desc: 'Kết liễu nền kinh tế của họ. Thương vong dân thường cực lớn.' } };
  W.vkName = k => W.DANH[k].name || W.VUKHI[k].name;
  const co = (S, k) => k === 'kqcu' || (S.vk[k] || {}).st === 'xong';
  W.coVuKhi = S => Object.keys(W.DANH).filter(k => co(S, k));
  W.mucTieu = k => W.DANH[k].hn ? W.HATNHAN : Object.fromEntries(Object.entries(W.MUCTIEU).filter(([, m]) => !W.DANH[k].gan || m.gan));
  W.choDanh = (S, k) => Math.max(0, (S.mil.cd['d' + k] || 0) - S.m);
  // Lưới phòng không đối phương còn lại, 0 đến 100
  W.phongKhongDich = S => clamp(28 + S.world[S.war.f].mil * .45 - (S.war.che || 0));
  W.trungThat = function (S, k, t) {
    const v = W.DANH[k], m = W.MUCTIEU[t]; if (v.hn) return 92;
    return clamp(v.trung + (S.mil.sang - 50) * .2 + (co(S, 'vetinh') ? 9 : 0) - W.phongKhongDich(S) * .5 * (1 - v.xuyen) - m.kho, 5, 95);
  };
  W.ruiRoDan = (S, k, t) => clamp(W.DANH[k].dan + W.MUCTIEU[t].dan - (co(S, 'vetinh') ? 8 : 0), 2, 90);

  // ---------- Cố vấn: bộ trưởng quốc phòng. Người giỏi ước tính sát, người kém ước tính lệch. ----------
  const bt = S => S.min[W.leadMin(S.country, 'qp')];
  const lech = (S, k, t) => { let h = S.m * 7 + bt(S).since; for (const c of k + t) h = (h * 31 + c.charCodeAt(0)) % 997; return (h / 997 * 2 - 1) * Math.max(2, (78 - bt(S).cap) * .55); };
  W.uocTrung = (S, k, t) => clamp(W.trungThat(S, k, t) + lech(S, k, t), 5, 95);
  const loi = (S, k, t) => {
    const e = W.MUCTIEU[t].e, F = S.world[S.war.f], s = W.DANH[k].suc;
    return W.uocTrung(S, k, t) / 100 * s * ((e.tran || 0) * (S.war.tran < 0 ? 1.4 : 1) + (e.mil || 0) * 1.2 + (e.eco || 0) * (F.eco < 30 ? .9 : .5) + (e.che || 0) * W.phongKhongDich(S) / 105) - W.ruiRoDan(S, k, t) / 100 * 5 - W.DANH[k].gia * .4;
  };
  W.deXuat = function (S) {
    const A = []; for (const k of W.coVuKhi(S)) if (!W.DANH[k].hn && !W.choDanh(S, k)) for (const t in W.mucTieu(k)) A.push([loi(S, k, t), k, t]);
    if (!A.length) return null; A.sort((a, b) => b[0] - a[0]); const [d, k, t] = A[0], pk = W.phongKhongDich(S);
    return { k, t, d, tin: bt(S).cap >= 66 ? 'chắc chắn' : bt(S).cap >= 45 ? 'khá tin' : 'đoán',
      ly: t === 'pk' ? 'phòng không của họ còn dày, phải mở đường trước' : t === 'kho' ? 'pháo của họ sẽ im trước, rồi bộ binh mới lùi' : t === 'chihuy' ? 'mất người ra lệnh thì quân đông cũng rối' : t === 'sanbay' ? 'máy bay của họ nguy hiểm nhất lúc còn trên đường băng' : t === 'nhamay' ? 'cắt nguồn vũ khí mới thì thời gian đứng về phía ta' : 'kinh tế của họ sắp không chịu nổi nữa', pk };
  };
  // Ý kiến của bộ trưởng về đúng lệnh đang cân nhắc: [tán thành, lời]
  W.coVan = function (S, k, t) {
    if (W.DANH[k].hn) {
      const hn = S.world[S.war.f].hn, r = hn ? 'Tình báo tin rằng họ có vũ khí hạt nhân và sẽ đáp trả.' : 'Chúng tôi không thấy dấu hiệu họ có thể đáp trả tương xứng, nhưng không ai dám bảo đảm.';
      return S.war.tran < -70 ? [null, `Phòng tuyến sắp vỡ, nên tôi không thể nói là không còn lý do. Nhưng tôi sẽ không đề nghị việc này thay bạn. ${r}`] : [false, `Tôi phản đối. Ta chưa ở đường cùng, và sau lệnh này sẽ không còn ai đứng cạnh ta. ${r}`];
    }
    const p = W.uocTrung(S, k, t), d = W.ruiRoDan(S, k, t), x = W.deXuat(S);
    if (d >= 50) return [false, `Trúng hay không thì dân thường cũng trả giá. Tôi sẽ thi hành nếu có lệnh, nhưng xin ghi ý kiến này vào biên bản.`];
    if (p < 35) return [false, W.DANH[k].nguoi ? 'Tỷ lệ thấp quá. Tôi không muốn gửi phi công vào lưới lửa đó khi phòng không của họ còn nguyên.' : 'Tỷ lệ thấp quá. Ta sẽ tốn đạn để làm họ cảnh giác hơn.'];
    if (x && x.k === k && x.t === t) return [true, `Đây là phương án tôi đề nghị, vì ${x.ly}.`];
    if (x && loi(S, k, t) > x.d * .65) return [true, 'Phương án tốt. Tôi có thứ tự ưu tiên khác, nhưng lệnh này làm được.'];
    if (!x) return [false, 'Làm được, nhưng vũ khí này còn phải nạp lại. Tháng này ta nên giữ sức.'];
    return [false, `Làm được, nhưng lợi ích không lớn. Tôi vẫn nghiêng về ${W.MUCTIEU[x.t].name.toLowerCase()}.`];
  };

  // ---------- Thi hành ----------
  const log = (S, t) => { addLog(S, t); mlog(S, W.leadMin(S.country, 'qp'), t); return t; };
  W.danh = function (S, k, t) {
    if (S.over || !S.war || S.slots < 1 || !W.DANH[k] || !co(S, k) || W.choDanh(S, k) || !W.mucTieu(k)[t]) return null;
    const v = W.DANH[k], w = S.war, F = S.world[w.f], b = keyStats(S); S.slots--; S.mil.cd['d' + k] = S.m + v.nghi;
    const het = (ok, s) => ({ ok, t: log(S, s), change: diff(b, keyStats(S)) });
    const le = { m: S.m, k, t, ok: true, dan: false }; S.lenh = (S.lenh || []).filter(x => S.m - x.m < 2); S.lenh.push(le);
    const ammoUse = v.hn ? 2 : v.nguoi ? 4 : 6;
    if (S.mil.ammo !== undefined) S.mil.ammo = clamp(S.mil.ammo - ammoUse, 0, 100);
    if (S.mil.fuel !== undefined && v.nguoi) S.mil.fuel = clamp(S.mil.fuel - 5, 0, 100);
    const netGia = Math.max(0, v.gia - (S.defBud ? S.defBud.tacchien * 1.5 : 0));
    if (netGia > .05) act(S, `bud-${netGia.toFixed(2)}`); if (v.hn) return hatnhan(S, t, het);
    const m = W.MUCTIEU[t], dan = rnd(S) * 100 < W.ruiRoDan(S, k, t), trung = rnd(S) * 100 < W.trungThat(S, k, t); le.ok = trung; le.dan = dan;
    let s = `${W.vkName(k)} đánh ${m.name.toLowerCase()}: `;
    if (trung) {
      const g = v.suc * (.8 + rnd(S) * .4), e = m.e; w.tran = clamp(w.tran + (e.tran || 0) * g, -99, 99); F.mil = clamp(F.mil - (e.mil || 0) * g, 3); F.eco = clamp(F.eco - (e.eco || 0) * g, 3); w.che = clamp((w.che || 0) + (e.che || 0) * g, 0, 60);
      w.tond += (e.mil || 0) * g * .15; act(S, 'qd+1' + (m.the ? ` world${m.the}` : '')); s += pick(S, m.res);
    } else {
      s += pick(S, v.nguoi ? ['nhiệm vụ thất bại, một số phi công không trở về.', 'phi đội phải quay đầu trước lưới lửa phòng không, thiếu mất vài chiếc.'] : ['phần lớn bị bắn hạ giữa đường.', 'trượt mục tiêu. Họ đưa mảnh vỡ lên truyền hình.']);
      if (v.nguoi) { S.mil.luc.kq = clamp(S.mil.luc.kq - 4); w.ton += .05; act(S, 'qd-2'); } w.tran = clamp(w.tran - 1, -99, 99);
    }
    if (dan) {
      act(S, 'world-4 tin-2 tr-2'); w.met = clamp(w.met + 4); s += ' Có thương vong dân thường.';
      if ((S.mil.cd.danthuong || 0) <= S.m) { S.mil.cd.danthuong = S.m + 8; S.queue.push({ id: 'ct_danthuong', m: S.m + 1, F: w.f }); }
    }
    return het(trung, s);
  };
  function hatnhan(S, t, het) {
    const w = S.war, F = S.world[w.f], nhe = t === 'canhcao'; S.hatnhan = { m: S.m, n: ((S.hatnhan || {}).n || 0) + 1, nang: !nhe || !!(S.hatnhan || {}).nang };
    for (const f in S.world) if (f !== w.f) { const q = S.world[f]; q.rel = clamp(q.rel - (nhe ? 22 : 45)); q.cang = clamp(q.cang + (nhe ? 8 : 20)); }
    S.minh = nhe ? S.minh.filter(f => S.world[f].rel >= 40) : []; if (!nhe) S.deals = [];
    act(S, nhe ? 'tin-8 tr-8 qd-4 inf+10 mt-6 dn-5' : 'all-9 tin-18 tr-10 qd-9 qh-12 inf+25 gro-14 mt-18 dn-10'); S.vc = clamp(S.vc - (nhe ? 10 : 30));
    let s;
    if (nhe) { w.tran = clamp(w.tran + 14, -99, 99); w.so = 1; s = 'Một mặt trời thứ hai mọc trên vùng biển trống. Không ai chết. Cả thế giới ngừng nói chuyện trong một phút, rồi quay lưng lại.'; }
    else if (t === 'quandoi') { F.mil = clamp(F.mil * .35, 3); w.tran = clamp(w.tran + 55, -99, 99); w.tond += 60; w.met = clamp(w.met + 20); s = `Tên lửa hạt nhân xóa cụm quân chủ lực của ${nm(w.f)}. Trong phòng chỉ huy không ai vỗ tay.`; }
    else { F.eco = clamp(F.eco * .3, 3); F.mil = clamp(F.mil * .7, 3); F.stab = clamp(F.stab - 30); w.tran = clamp(w.tran + 35, -99, 99); w.tond += 180; w.met = clamp(w.met + 28); s = `Vùng công nghiệp của ${nm(w.f)} không còn nữa. Danh sách người mất sẽ không bao giờ đầy đủ.`; }
    if (F.hn && rnd(S) < (nhe ? .12 : .8)) {
      for (const b in S.mil.luc) S.mil.luc[b] = clamp(S.mil.luc[b] * .5, 4); act(S, 'all-12 tin-12 gro-20 une+12 mt-18 inf+25 qd-8'); w.ton += 120; w.tran = clamp(w.tran - 35, -99, 99);
      s += ` Hai mươi phút sau, ${nm(w.f)} đáp trả. Một phần đất nước ta cũng không còn nữa.`;
    }
    S.queue.push({ id: 'ct_sauhatnhan', m: S.m + 1 }); S.news.unshift('Cả thế giới lên án vụ phóng vũ khí hạt nhân.'); return het(false, s);
  }

  W.hnCoup = S => S.hatnhan ? Math.max(0, (S.hatnhan.nang ? 60 : 12) * (1 - (S.m - S.hatnhan.m) / 24)) : 0;

  // ---------- Mỗi tháng: lưới phòng không địch hồi lại, và họ cũng đánh vào ta ----------
  W.danhStep = function (S, rep) {
    if (S.hatnhan && S.m - S.hatnhan.m < 36) for (const f in S.world) S.world[f].rel = clamp(S.world[f].rel - .5);
    // Cấm vận và khủng hoảng lương tâm sau vụ phóng, kéo dài hai năm
    if (S.hatnhan && S.m - S.hatnhan.m < 24) { act(S, S.hatnhan.nang ? 'gro-4 inf+6 bud-3 all-1 tin-2 qd-2' : 'gro-1 inf+2 tin-1'); if (S.m - S.hatnhan.m === 1) rep.notes.push(log(S, 'Phần lớn các nước áp cấm vận vì vụ phóng hạt nhân. Dự kiến kéo dài hai năm.')); }
    const w = S.war; if (!w) return; w.che = (w.che || 0) * .78; const F = S.world[w.f];
    if (rnd(S) > .16 + F.mil / 500) return;
    const do_ = clamp(S.mil.luc.pk * (1 + S.mil.tech.pk * .2) * .8, 5, 88);
    if (rnd(S) * 100 < do_) { act(S, 'qd+1 tin+1'); rep.notes.push(log(S, pick(S, [`Phòng không bắn hạ gần hết đợt tên lửa của ${nm(w.f)}.`, `${nm(w.f)} không kích trong đêm. Lưới phòng không của ta giữ được bầu trời.`]))); return; }
    const x = pick(S, [['kho đạn', 'bud-3', 3], ['một sân bay quân sự', 'qd-2', 4], ['lưới điện', 'all-2 gro-3 inf+3', 1], ['một nhà máy lớn', 'gro-4 une+2 bud-2', 1]]);
    act(S, x[1]); for (const b in S.mil.luc) S.mil.luc[b] = clamp(S.mil.luc[b] - x[2] * .7, 4); w.tran = clamp(w.tran - x[2], -99, 99); w.met = clamp(w.met + 3); w.ton += .2;
    rep.notes.push(log(S, `${nm(w.f)} đánh trúng ${x[0]} của ta. Phòng không không chặn kịp.`));
  };
})(typeof window !== 'undefined' ? window : globalThis);
