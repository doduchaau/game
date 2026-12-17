// Giao diện quân sự và chiến tranh. Chỉ dựng HTML; nút có data-qs="hàm|tham số" được ui.js chuyển cho quansu.js.
(function () {
  const W = window.WLS, I = W.icon, nm = f => W.country(f).name, f1 = x => x.toFixed(1).replace('.', ',');
  const meter = (n, v, bad) => { const w = bad ? 100 - v : v; return `<div class="dong"><span>${n}</span><span class="ray ${w < 32 ? 'nguy' : w < 48 ? 'canh' : ''}"><i style="width:${Math.max(2, v)}%"></i></span><b>${v.toFixed(0)}</b></div>`; };
  const btn = (qs, t, off, cls = '') => `<button class="${cls}" data-qs="${qs}" ${off ? 'disabled' : ''}>${t}</button>`;
  const no = (S, n = 1) => S.over || S.slots < n, wait = (S, k) => (S.mil.cd[k] || 0) - S.m;
  const tienTe = (g, S) => `${f1(g / 8)}% GDP${S && S.gdpNom ? ` (~${f1(g / 8 / 100 * S.gdpNom)} tỷ USD)` : ''}`;
  // So sức ta, tính cả đồng minh, với một nước
  W.soSuc = (S, f) => { const r = (W.power(S) + W.allyPower(S)) / Math.max(1, W.foePower(S, f)); return r > 1.35 ? ['Ta mạnh hơn rõ rệt', 'tot'] : r > 1.1 ? ['Ta nhỉnh hơn', 'tot'] : r > .9 ? ['Ngang sức', ''] : r > .74 ? ['Ta yếu hơn', 'canhb'] : ['Ta yếu hơn nhiều', 'xau']; };

  // ---------- Phòng chỉ huy, hiện khi có chiến tranh ----------
  W.uiWar = function (S) {
    const w = S.war; if (!w) return '';
    const d = W.warTrend(S), F = S.world[w.f], t = w.tran, s = W.soSuc(S, w.f);
    const acts = Object.entries(W.WARACT).map(([k, a]) => { const x = wait(S, k), lock = a[4] && !a[4](S); return `<div class="viec"><b>${a[0]}</b><p>${a[1]}${k === 'damphan' ? ` Khả năng thành: <b>${W.ceaseChance(S).toFixed(0)}%</b>. ${t > 35 ? 'Ta sẽ ra điều kiện.' : t < -35 ? 'Đối phương sẽ ra điều kiện.' : 'Hai bên sẽ dừng ở vị trí cũ.'}` : lock ? ' Bạn chưa có đồng minh.' : ''}</p>${btn('warAct|' + k, x > 0 ? (x > 24 ? 'Đã làm' : `Chờ ${x} tháng`) : 'Làm', no(S) || x > 0 || lock)}</div>`; }).join('');
    return `<section class="tam chienphong"><div class="tieude k-an">${I('quansu')}<div><h3>Chiến tranh với ${nm(w.f)}</h3><p class="mo nho">${w.ta ? 'Ta tuyên chiến' : 'Đối phương tấn công trước'}, ${S.m === w.m ? 'bắt đầu tháng này' : `tháng thứ ${S.m - w.m + 1}`}. <span class="${s[1]}">${s[0]}.</span></p></div></div>
      <div class="mattran" role="img" aria-label="Thế mặt trận ${t.toFixed(0)}, từ âm 100 là thất bại đến 100 là chiến thắng"><span>Thất bại</span><span>Chiến thắng</span><div><i class="${t < 0 ? 'lui' : 'tien'}" style="${t < 0 ? `right:50%;width:${-t / 2}%` : `left:50%;width:${t / 2}%`}"></i></div></div>
      <p class="thetran"><b>Mặt trận ${t > 0 ? '+' : t < 0 ? '−' : ''}${Math.abs(t).toFixed(0)}</b> <span class="${d > 0 ? 'tot' : 'xau'}">${Math.abs(d) < .6 ? 'giằng co' : d > 0 ? `đang tiến, khoảng ${f1(d)} điểm mỗi tháng` : `đang lùi, khoảng ${f1(-d)} điểm mỗi tháng`}</span></p>
      <div class="haibang"><div>${meter('Dân mệt mỏi', w.met, true)}${meter('Mức sẵn sàng', S.mil.sang)}${meter('Đạn dược', S.mil.ammo ?? 70)}${meter('Nhiên liệu', S.mil.fuel ?? 70)}</div><div>${meter('Lực lượng ta', W.avgLuc(S))}${meter('Lực lượng địch', F.mil, true)}${meter('Kinh tế địch', F.eco, true)}<p class="nho mo">Tổn thất: ta ${f1(w.ton)} nghìn người, đối phương ${f1(w.tond)} nghìn người.</p></div></div>
      ${W.uiDanh(S)}
      <h3>Thế trận</h3><div class="luoi ba the">${Object.entries(W.THE).map(([k, a]) => `<button class="chon" data-qs="setThe|${k}" aria-pressed="${w.the === k}" ${w.the === k || no(S) ? 'disabled' : ''}><b>${a[0]}</b><span>${a[1]}</span></button>`).join('')}</div>
      <h3>Quyết định của tổng tư lệnh</h3><p class="nho mo">Mỗi việc tốn 1 suất lịch, kể cả đổi thế trận.</p><div class="haicot">${acts}</div></section>`;
  };
  // Chiến sự giữa các nước khác
  W.uiWars = S => S.wars.length ? `<div class="nhac"><b>Đang giao tranh:</b> ${S.wars.map(x => `${nm(x.a)} và ${nm(x.b)}, ${S.m - x.m < 1 ? 'mới nổ ra' : `${S.m - x.m} tháng`}`).join('; ')}.</div>` : '';

  // ---------- Phần quân sự trong trang từng nước ----------
  W.uiNuoc = function (S, f) {
    const w = S.world[f], ally = S.minh.includes(f), s = W.soSuc(S, f);
    if (S.war && S.war.f === f) return '<h3>Quân sự</h3><p class="nhac">Hai nước đang có chiến tranh. Mọi kênh hợp tác đã đóng.</p>';
    const b = (k, n, off) => { const x = wait(S, k + f); return btn(`diploMil|${f}|${k}`, n + (x > 0 ? ` (${x} tháng)` : ''), no(S) || x > 0 || off); }, lanh = (w.lanh || 0) - S.m;
    const ly = S.war ? 'Bạn đang có một cuộc chiến khác.' : ally ? 'Phải chấm dứt liên minh trước.' : lanh > 0 ? `Thỏa thuận ngừng bắn còn hiệu lực ${lanh} tháng.` : w.cang < 40 ? 'Cần căng thẳng từ 40 trở lên.' : S.vc < 15 ? 'Cần 15 vốn chính trị.' : S.slots < 2 ? 'Cần 2 suất lịch.' : '';
    return `<h3>Quân sự</h3><div class="botruong">${meter('Căng thẳng', w.cang, true)}${meter('Lực lượng', w.mil)}<p class="nho"><b class="${s[1]}">${s[0]}</b>${S.minh.length ? ', đã tính phần đồng minh giúp' : ''}. ${ally ? 'Đây là đồng minh của bạn.' : w.cang >= 65 ? 'Nguy cơ họ tấn công là có thật.' : ''}</p></div>
      <div class="nutg">${ally ? b('huyminh', 'Chấm dứt liên minh') : b('minh', 'Đề nghị liên minh', S.minh.length >= 4)}${b('haunhiet', 'Mở đường dây nóng')}${ally ? '' : b('toihau', 'Gửi tối hậu thư')}${ally ? '' : btn('hoi|declare|' + f, 'Tuyên chiến', !W.canWar(S, f), 'nguyhiem')}</div>
      ${ly && !ally ? `<p class="nho mo">Chưa thể tuyên chiến. ${ly}</p>` : ''}`;
  };
  // Lệnh tấn công: cố vấn của bộ trưởng, chọn vũ khí, chọn mục tiêu
  let chon = 'kqcu'; W.chonVk = (S, k) => { chon = k; };
  const tenBT = S => W.ministerTitle(W.MIN[S.country][W.leadMin(S.country, 'qp')].name);
  const tl = p => p >= 60 ? 'tot' : p >= 35 ? 'canhb' : 'xau';
  W.uiDanh = function (S) {
    const K = W.coVuKhi(S); if (!K.includes(chon)) chon = 'kqcu'; const v = W.DANH[chon], x = W.deXuat(S), cho = W.choDanh(S, chon), pk = W.phongKhongDich(S);
    return `<h3>Lệnh tấn công</h3><p class="nho mo">Bạn chọn vũ khí và mục tiêu. Mỗi lệnh tốn 1 suất lịch. Phòng không của đối phương: <b>${pk > 55 ? 'dày đặc' : pk > 35 ? 'trung bình' : 'đã thủng'}</b>.</p>
      <div class="ykien covan"><div><b>${tenBT(S)}:</b> ${x ? `Tôi đề nghị dùng ${W.vkName(x.k).toLowerCase()} đánh ${W.MUCTIEU[x.t].name.toLowerCase()}, vì ${x.ly}. Khả năng trúng khoảng ${W.uocTrung(S, x.k, x.t).toFixed(0)}%, ${x.tin === 'đoán' ? 'đó là tôi đoán' : `tôi ${x.tin}`}.` : 'Mọi vũ khí đều đang nạp lại. Tháng này ta nên giữ sức.'}</div>${x ? btn(`hoi|danh|${x.k}|${x.t}`, 'Xem lệnh này', no(S)) : ''}</div>
      <div class="vukhi" role="group" aria-label="Chọn vũ khí">${K.map(k => `<button data-qs="chonVk|${k}" aria-pressed="${k === chon}"><b>${W.vkName(k)}</b><small>${W.choDanh(S, k) ? `Chờ ${W.choDanh(S, k)} tháng` : 'Sẵn sàng'}</small></button>`).join('')}</div>
      <p class="nho mo">${v.goc} ${K.length < 3 ? 'Nghiên cứu thêm vũ khí ở trang Quân sự để có nhiều lựa chọn hơn.' : ''}</p>
      <div class="haicot">${Object.entries(W.mucTieu(chon)).map(([t, m]) => { const p = v.hn ? 0 : W.uocTrung(S, chon, t), d = v.hn ? 0 : W.ruiRoDan(S, chon, t); return `<div class="viec"><b>${m.name}</b><p>${m.desc}</p>${v.hn ? '' : `<p>Trúng khoảng <b class="${tl(p)}">${p.toFixed(0)}%</b>, rủi ro cho dân thường <b class="${d >= 45 ? 'xau' : d >= 22 ? 'canhb' : 'tot'}">${d >= 45 ? 'cao' : d >= 22 ? 'vừa' : 'thấp'}</b></p>`}${btn(`hoi|danh|${chon}|${t}`, cho ? `Chờ ${cho} tháng` : 'Ra lệnh', no(S) || cho > 0, v.hn ? 'nguyhiem' : '')}</div>`; }).join('')}</div>`;
  };
  function hoiDanh(S, k, t, lan2) {
    const v = W.DANH[k], m = W.mucTieu(k)[t], [ok, loi] = W.coVan(S, k, t), p = v.hn ? 0 : W.uocTrung(S, k, t), d = v.hn ? 0 : W.ruiRoDan(S, k, t);
    if (lan2) return `<div class="hop" role="dialog" aria-modal="true"><h2>Xác nhận lần cuối</h2><p>Chiếc cặp đã mở. Sĩ quan trực đọc lại lệnh: tên lửa hạt nhân, ${m.name.toLowerCase()}. Không thể gọi nó quay về.</p><div class="chan"><button data-a="dong">Đóng chiếc cặp lại</button>${btn(`danh|${k}|${t}`, 'Phóng', false, 'nguyhiem')}</div></div>`;
    return `<div class="hop" role="dialog" aria-modal="true"><h2>${W.vkName(k)}: ${m.name.toLowerCase()}</h2><div class="ykien covan"><div><b>${tenBT(S)} ${ok ? 'tán thành' : ok === null ? 'để bạn quyết' : 'không tán thành'}:</b> ${loi}</div></div>
      ${v.hn ? `<h3>Cái giá biết trước</h3><ul><li>Mọi nước xa lánh bạn trong nhiều năm${t === 'canhcao' ? '' : ', mọi liên minh và hiệp định chấm dứt'}.</li><li>Cấm vận hai năm: kinh tế chậm lại, lạm phát tăng, niềm tin giảm mỗi tháng.</li><li>Nguy cơ đảo chính tăng ${t === 'canhcao' ? 'nhẹ' : 'vọt'} ngay sau vụ phóng.</li><li>Nếu đối phương có vũ khí hạt nhân, họ có thể đáp trả.</li></ul>` : `<table class="so"><tr><td>Bộ trưởng ước tính trúng</td><td class="${tl(p)}">${p.toFixed(0)}%</td></tr><tr><td>Rủi ro cho dân thường</td><td>${d.toFixed(0)}%</td></tr><tr><td>Nếu trượt</td><td>${v.nguoi ? 'Mất máy bay và phi công' : 'Mất đạn, đối phương cảnh giác'}</td></tr><tr><td>Thời gian nạp lại</td><td>${v.nghi} tháng</td></tr></table>`}
      <div class="chan"><button data-a="dong">Chưa ra lệnh</button>${v.hn ? btn(`hoi|danh2|${k}|${t}`, 'Mở chiếc cặp', false, 'nguyhiem') : btn(`danh|${k}|${t}`, 'Ra lệnh', false, 'chinh')}</div></div>`;
  }
  W.uiHoi = function (S, fn, a, b) {
    if (fn === 'danh' || fn === 'danh2') return hoiDanh(S, a, b, fn === 'danh2');
    if (fn === 'vkStop') return `<div class="hop" role="dialog" aria-modal="true"><h2>Dừng ${W.VUKHI[a].name.toLowerCase()}?</h2><p>Toàn bộ tiến độ sẽ mất và số tiền đã chi không lấy lại được.</p><div class="chan"><button data-a="dong">Tiếp tục chương trình</button>${btn(`vkStop|${a}`, 'Dừng chương trình', false, 'nguyhiem')}</div></div>`;
    const s = W.soSuc(S, a);
    return `<div class="hop" role="dialog" aria-modal="true"><h2>Tuyên chiến với ${nm(a)}?</h2><table class="so"><tr><td>${S.gov === 'coll' ? 'Khả năng ban lãnh đạo đồng ý' : 'Khả năng Quốc hội đồng ý'}</td><td>${W.warVote(S).toFixed(0)}%</td></tr><tr><td>Tương quan</td><td class="${s[1]}">${s[0]}</td></tr><tr><td>Mức sẵn sàng</td><td>${S.mil.sang.toFixed(0)}/100</td></tr><tr><td>Cái giá</td><td>2 suất lịch, 15 vốn chính trị</td></tr></table>
      <p>Chiến tranh tốn tiền mỗi tháng, đẩy lạm phát và làm dân mệt mỏi. Dân quá mệt mỏi, hoặc mặt trận vỡ, sẽ kéo nguy cơ đảo chính lên. Các nước khác cũng sẽ xa lánh bên nổ súng trước.</p><div class="chan"><button data-a="dong">Chưa phải lúc</button>${btn('declare|' + a, 'Tuyên chiến', false, 'nguyhiem')}</div></div>`;
  };

  // ---------- Trang Quân sự ----------
  const BUOC = [['nc', 'Nghiên cứu'], ['cho', 'Thử nghiệm'], ['pt', 'Phát triển'], ['xong', 'Trang bị']];
  function chuongtrinh(S, k, full) {
    const v = W.VUKHI[k], p = S.vk[k], at = p ? BUOC.findIndex(b => b[0] === p.st) : -1, need = v.can && (S.vk[v.can] || {}).st !== 'xong';
    const run = p && (p.st === 'nc' || p.st === 'pt'), ex = p && p.st === 'xong' && k !== 'rande', bw = ex ? (p.ban || 0) - S.m : 0;
    return `<article class="caicach k-an ${p && p.st === 'xong' ? 'xong' : ''}"><div class="nhan"><span class="cq">${I(v.br)}${W.ARMS[v.br][0]}</span></div><h3>${v.name}</h3><p>${v.desc}</p>
      ${p ? `<ol class="buoc">${BUOC.map(([, n], i) => `<li class="${i < at || p.st === 'xong' ? 'qua' : i === at ? 'dang' : ''}" ${i === at ? 'aria-current="step"' : ''}>${n}</li>`).join('')}</ol>` : ''}
      ${!p ? `<p class="nho">Nghiên cứu ${v.ng} tháng, thử nghiệm, rồi phát triển ${v.pt} tháng. ${String(v.gia).replace('.', ',')}% GDP mỗi năm.</p>${btn('vkStart|' + k, need ? `Cần có ${W.VUKHI[v.can].name.toLowerCase()}` : 'Bắt đầu nghiên cứu', need || full || no(S))}` : ''}
      ${run ? `<div class="phieu"><span>${p.st === 'nc' ? p.hong ? 'Đang sửa thiết kế' : 'Đang nghiên cứu' : 'Đang phát triển'}</span><b>còn ${p.left} tháng</b><span class="muc"><i style="width:${(1 - p.left / p.total) * 100}%"></i></span></div>${btn('hoi|vkStop|' + k, 'Dừng chương trình', S.over)}` : ''}
      ${p && p.st === 'cho' ? `<div class="phieu"><span>Khả năng thử thành công</span><b>${W.vkChance(S, k).toFixed(0)}%</b><span class="muc"><i style="width:${W.vkChance(S, k)}%"></i></span></div>${btn('vkTest|' + k, 'Cho thử nghiệm', no(S), 'chinh')}${btn('hoi|vkStop|' + k, 'Dừng chương trình', S.over)}` : ''}
      ${p && p.st === 'xong' ? `<p class="dathong">Đã trang bị. ${W.ARMS[v.br][0]} mạnh thêm 14%.${W.DANH[k] ? ' Dùng được trong lệnh tấn công khi có chiến tranh.' : ''}${k === 'rande' ? ' Không nước nào dám tấn công bạn trước.' : ''}</p>` : ''}
      ${ex ? (bw > 0 ? `<p class="nho mo">Có thể xuất khẩu lại sau ${bw} tháng.</p>` : `<div class="nutg nhon">${W.exportTo(S).map(f => btn(`vkSell|${k}|${f}`, `Bán cho ${nm(f)}${S.wars.some(x => x.a === f || x.b === f) ? ' (đang có chiến sự)' : ''}`, no(S))).join('')}</div>`) : ''}</article>`;
  }
  W.uiQuanSu = function (S, note) {
    const M = S.mil, need = W.milNeed(S), dNeed = W.duytriNeed ? W.duytriNeed(S) : need * .52, db = S.defBud || { duytri: 1.3, muasam: .6, nc: .3, tacchien: .3 }, gNom = S.gdpNom || 500, run = Object.keys(S.vk).filter(k => S.vk[k].st !== 'xong').length, full = run >= W.vkMax, sellers = W.sellers(S), thieu = db.duytri < dNeed - .12;
    const o = (n, b, s, c = '') => `<div class="o"><span>${n}</span><b>${b}</b><small class="${c || 'mo'}">${s}</small></div>`;
    const rank = [...Object.keys(S.world).map(f => [nm(f), W.foePower(S, f), S.minh.includes(f) ? 'đồng minh' : S.war && S.war.f === f ? 'đối phương' : '']), [nm(S.country), W.power(S), 'nước bạn', true]].sort((a, b) => b[1] - a[1]), hang = rank.findIndex(r => r[3]) + 1;
    const arms = Object.entries(W.ARMS).map(([k, a]) => {
      const don = M.don.find(d => d.br === k), opt = (src, n) => { const i = W.buyInfo(S, k, src); return `<div class="viec"><b>${n}</b><p>Thêm ${i.them} lực lượng sau ${i.thang} tháng, ${tienTe(i.gia, S)}.</p>${btn(`buy|${k}|${src}`, 'Đặt mua', no(S) || M.don.length >= 4)}</div>`; };
      return `<article class="caicach k-an"><div class="nhan"><span class="cq">${I(k)}${M.nguon[k] ? `Linh kiện từ ${nm(M.nguon[k])}` : 'Tự lo linh kiện'}</span></div><h3>${a[0]}</h3><p>${a[2]} ${M.tech[k] ? `Công nghệ bậc ${M.tech[k]}.` : 'Chưa có vũ khí tự phát triển.'}</p>${meter('Lực lượng', M.luc[k])}
        ${don ? `<div class="phieu"><span>Đang chờ giao hàng</span><b>còn ${don.left} tháng</b></div>` : `<details><summary>Mua sắm trang bị</summary>${opt('noi', 'Nhà máy trong nước')}${sellers.map(f => opt(f, nm(f))).join('')}${sellers.length ? '' : '<p class="nho mo">Chưa nước nào đủ thân để bán vũ khí cho bạn.</p>'}</details>`}</article>`; }).join('');
    const ks = Object.keys(W.VUKHI), ord = k => S.vk[k] ? ['cho', 'nc', 'pt'].includes(S.vk[k].st) ? 0 : 2 : 1;
    return `<div class="dau"><h2>Quân sự</h2><p class="dan">Mua sắm cho sức mạnh nhanh. Nghiên cứu cho sức mạnh bền và hàng để xuất khẩu.</p></div>${note}
      ${S.war ? `<p class="canhbao chien-nhac">Đang có chiến tranh với ${nm(S.war.f)}, mặt trận ${S.war.tran.toFixed(0)}. <button class="lk" data-v="thegioi">Mở phòng chỉ huy</button></p>` : ''}
      <div class="kpi">${o('Sức mạnh', W.power(S).toFixed(0), `hạng ${hang} trên ${rank.length} nước`)}${o('Mức sẵn sàng', M.sang.toFixed(0), M.sang < 40 ? 'Trang bị có, người thì chưa' : M.sang < 65 ? 'Đủ dùng thời bình' : 'Có thể xuất quân ngay', M.sang < 40 ? 'xau' : '')}${o('Ngân sách quốc phòng', `${f1(S.sp.qp)}% · ${f1(S.sp.qp / 100 * gNom)} tỷ`, `Duy trì ${f1(db.duytri)}% (cần ${f1(dNeed)}%) · Mua sắm ${f1(db.muasam)}% · R&D ${f1(db.nc)}% · Tác chiến ${f1(db.tacchien)}%`, thieu ? 'xau' : '')}${o('Kho đạn & nhiên liệu', `${(M.ammo ?? 70).toFixed(0)} / ${(M.fuel ?? 70).toFixed(0)}`, M.ammo < 20 || M.fuel < 20 ? 'Kho hậu cần sắp cạn!' : 'Ổn định từ ngân sách mua sắm', M.ammo < 20 || M.fuel < 20 ? 'xau' : '')}</div>
      <div class="tam kho-qs">${meter('Đạn dược dự trữ', M.ammo ?? 70)}${meter('Nhiên liệu quân sự', M.fuel ?? 70)}<p class="nho mo">Phân bổ R&D ${f1(db.nc)}% trừ thẳng vào chi phí nghiên cứu vũ khí (tổng phát sinh ngoài: ${f1(W.milCost(S))}% GDP). <button class="lk" data-v="ngansach">Điều chỉnh 4 tiểu mục tại Ngân sách</button></p></div>
      ${thieu ? '<p class="nhac">Tiểu mục Duy trì lực lượng đang thấp hơn mức cần. Mức sẵn sàng sẽ giảm dần. <button class="lk" data-v="ngansach">Mở ngân sách</button></p>' : ''}
      <section class="doan"><h3>Lực lượng và mua sắm</h3><p class="dan">Mỗi đơn hàng tốn 1 suất lịch, tối đa 4 đơn cùng lúc. Mua của nước ngoài thì nhanh, nhưng khi quan hệ xuống dưới 35 họ sẽ ngừng giao linh kiện. Tham nhũng cao dễ làm hàng thiếu.</p><div class="dscc">${arms}</div></section>
      <section class="doan"><h3>Nghiên cứu và phát triển vũ khí</h3><p class="dan">Tối đa ${W.vkMax} chương trình cùng lúc. Bộ quốc phòng giỏi, bộ khoa học giỏi và ngân sách nghiên cứu cao giúp thử nghiệm dễ thành công.</p><div class="dscc">${ks.sort((a, b) => ord(a) - ord(b)).map(k => chuongtrinh(S, k, full)).join('')}</div></section>
      <section class="doan"><h3>Đồng minh</h3><p class="dan">${S.minh.length ? `${S.minh.map(nm).join(', ')}. Đồng minh góp một phần sức mạnh khi bạn có chiến tranh, và có thể gọi bạn khi họ gặp chuyện.` : 'Chưa có đồng minh. Mở trang một nước có quan hệ tốt để đề nghị.'} <button class="lk" data-v="thegioi">Mở trang Thế giới</button></p></section>
      <div class="bds">${W.barChart('Tương quan sức mạnh', 'chỉ số hư cấu', rank, Math.max(100, rank[0][1]), 'đ')}
      ${(S.chien || []).length ? `<div class="tam"><h3>Những cuộc chiến đã qua</h3><ul class="nk">${[...S.chien].reverse().map(c => `<li><small>${W.date(c.m)} đến ${W.date(c.het)}</small><b>${nm(c.f)}:</b> ${W.KQ[c.kq].toLowerCase()}. Ta mất ${f1(c.ton)} nghìn người, đối phương ${f1(c.tond)} nghìn.</li>`).join('')}</ul></div>` : ''}</div>`;
  };
})();
