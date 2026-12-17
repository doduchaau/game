// Giao diện. Mọi thay đổi trạng thái đều đi qua engine.
(function () {
  const W = window.WLS, $ = s => document.querySelector(s), app = $('#app'), modal = $('#modal'), KEY = 'wls-save';
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const f1 = x => x.toFixed(1).replace('.', ','), sg = x => (x > 0 ? '+' : '−') + f1(Math.abs(x));
  const I = W.icon;
  let S = null, view = 'ban', results = [], draft = null, msg = '', bad = false, selF = null, selB = 0, range = 48, picking = false, coopR = 'kt', cmp = 'kinhte', selD = null, openD = false, tren = false, timer = null, saveTick = 0;
  const setup = { name: '', address: 'Ngài', country: 'vn', gov: 'pres', start: 'moinoi' };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* trình duyệt chặn lưu: vẫn chơi được, dùng nút Tải bản lưu */ } };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const valid = s => s && (s.v === 3 || s.v === 4) && Array.isArray(s.brief) && s.brief.every(d => W.lib[d.id]) && Array.isArray(s.min) && W.MIN[s.country] && s.min.length === W.MIN[s.country].length && W.country(s.country) && W.govs[s.gov] && Array.isArray(s.desk) && s.desk.every(d => W.lib[d.id]);
  const migrate = s => {
    if (!s) return s; s.v = 4;
    for (const f in (s.world || {})) if (s.world[f].gdp === undefined) s.world[f].gdp = Math.round(((W.country(f) && W.country(f).gdp0) || 500) * (f === 'vn' ? 1.3 : 1) * 10) / 10;
    if (W.ngansachInit) W.ngansachInit(s);
    if (W.milInit) W.milInit(s);
    if (W.tradeInit) W.tradeInit(s);
    if (W.timeInit) W.timeInit(s);
    if (W.fiscal) W.fiscal(s);
    return s;
  };
  const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };

  // ---------- Bắt đầu ----------
  function start() {
    S = null; stopTimer(); openD = false; document.body.classList.remove('mo-ct'); const old = load(), keep = valid(old) && !old.over, stale = old && old.v !== 3 && old.v !== 4, M = W.MIN[setup.country];
    const opt = (list, k) => list.map(([id, n, d]) => `<button class="chon" data-set="${k}:${id}" aria-pressed="${setup[k] === id}"><b>${n}</b><span>${d}</span></button>`).join('');
    tint(setup.country);
    app.innerHTML = `<div class="bia dau-trang">${W.scene(setup.country, 6)}<div class="bia-chu"><h1>Bàn làm việc của nguyên thủ</h1>
      <p>Bạn đứng đầu một trong ${W.countries.length} quốc gia. Các bộ lo việc của bộ, việc tầm quốc gia thì chờ bạn. Ván chơi chỉ kết thúc theo hai cách: siêu lạm phát, hoặc đảo chính.</p>${keep ? `<button class="chinh" data-a="tieptuc">Chơi tiếp: ${esc(old.address)} ${esc(old.name)}, ${W.country(old.country).name}, ${W.date(old.m)}</button>` : ''}</div></div><div class="batdau">
      ${stale ? '<p class="hucau">Bản lưu cũ không dùng được nữa vì cách làm việc của người đứng đầu đã thay đổi. Hãy bắt đầu ván mới.</p>' : ''}
      <section><h2>Bạn là ai?</h2><div class="hang">
        <label>Tên của bạn<input type="text" id="ten" maxlength="30" value="${esc(setup.name)}" placeholder="Ví dụ: Minh An"></label>
        <label>Cách xưng hô<select id="xung">${['Ngài', 'Ông', 'Bà', 'Anh', 'Chị'].map(x => `<option${x === setup.address ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div></section>
      <section><h2>Chọn quốc gia</h2><div class="luoi nuoc-chon">${W.countries.map(c => `<button class="chon" style="--h:${W.hue(c.id)}" data-set="country:${c.id}" aria-pressed="${setup.country === c.id}">${W.scene(c.id, 3)}<b>${c.name}</b><span>${c.region} · GDP ~${Math.round((c.gdp0 || 500) * (c.id === 'vn' ? 1.3 : 1)).toLocaleString('vi-VN')} tỷ USD. Bán ${c.sell}.</span></button>`).join('')}</div>
        <div class="xembo"><b>${W.country(setup.country).name}: ${M.length} cơ quan dưới quyền bạn</b><p>${M.map(m => `<span>${I(m.roles[0])}${m.name}</span>`).join('')}</p></div></section>
      <section><h2>Chọn thể chế</h2><div class="luoi rong">${opt(Object.entries(W.govs).map(([k, g]) => [k, g.name, g.desc]), 'gov')}</div></section>
      <section><h2>Hoàn cảnh lúc nhậm chức</h2><div class="luoi rong">${opt(Object.entries(W.starts).map(([k, g]) => [k, g.name, g.desc]), 'start')}</div></section>
      <p class="hucau">Tác phẩm hư cấu. Tên quốc gia và tên bộ ngành theo thực tế. Mọi số liệu, nhân vật, chất lượng từng bộ và sự kiện đều do trò chơi tạo ra, không phản ánh thực tế.</p>
      <div class="nhambar"><p class="xau" role="alert">${esc(msg)}</p><button class="chinh" data-a="nhamchuc">Nhậm chức ở ${W.country(setup.country).name}</button><button data-a="nap">Nạp bản lưu</button></div></div>`;
    msg = '';
  }
  const tint = id => { document.documentElement.style.setProperty('--h', W.hue(id)); $('meta[name=theme-color]').content = `oklch(.25 .05 ${W.hue(id)})`; };
  const keepForm = () => { if ($('#ten')) { setup.name = $('#ten').value; setup.address = $('#xung').value; } };

  // ---------- Thành phần dùng chung ----------
  const me = () => W.MIN[S.country], bloc = m => W.ROLES[m.roles[0]][1];
  const chip = (i, cid) => { const m = W.MIN[cid || S.country][i]; return `<span class="cq k-${bloc(m)}">${I(m.roles[0])}${m.name}</span>`; };
  const meter = (n, v, bad) => { const w = bad ? 100 - v : v; return `<div class="dong"><span>${n}</span><span class="ray ${w < 32 ? 'nguy' : w < 48 ? 'canh' : ''}"><i style="width:${Math.max(2, v)}%"></i></span><b>${v.toFixed(0)}</b></div>`; };
  const grade = c => c >= 66 ? ['Mạnh', 'tot'] : c >= 48 ? ['Ổn', ''] : c >= 34 ? ['Yếu', 'canhb'] : ['Tê liệt', 'xau'];
  const note = () => msg ? `<p class="ketqua nho ${bad ? 'hong' : ''}" role="status">${esc(msg)}</p>` : '';
  const tags = a => a.map(h => `<span class="${h.good === true ? 'tot' : h.good === false ? 'xau' : ''}">${h.t}</span>`).join('');
  const changeTag = c => { const down = ['inf', 'une', 'debt', 'thn', 'met'].includes(c.k); return `<span class="${(c.v > 0) !== down ? 'tot' : 'xau'}">${c.name} ${sg(c.v)}</span>`; };
  const kpi = (n, k, u, up, note, warn) => {
    const c = S.hist[S.hist.length - 1], y = S.hist[Math.max(0, S.hist.length - 13)], d = c[k] - y[k], flat = Math.abs(d) < .05;
    return `<div class="o ${warn || ''}"><span>${n}</span><b>${W.fmt(c[k], u)}</b><small class="${flat ? 'mo' : (d > 0) === up ? 'tot' : 'xau'}">${flat ? 'không đổi' : `${sg(d)}<span class="so-voi"> so với ${S.m < 12 ? 'đầu nhiệm kỳ' : '12 tháng trước'}</span>`}</small>${note ? `<small class="mo ghi-chu">${note}</small>` : W.spark(S.hist.slice(-13).map(h => h[k]))}</div>`;
  };
  const lv = (w, a, b) => w >= b ? 'nguy' : w >= a ? 'canh' : '';
  function table() {
    const row = (n, v) => `<tr><td>${n}</td><td>${v}</td></tr>`, t = n => `<tr class="tieu"><td colspan="2">${n}</td></tr>`;
    return `<table class="so">${t('Kinh tế')}${row('GDP danh nghĩa', f1(S.gdpNom || 500) + ' tỷ USD')}${row('Ngân khố', f1(S.cash || 0) + ' tỷ USD')}${row('Dự trữ ngoại hối', f1(S.fx || 0) + ' tỷ USD')}${row('Tăng trưởng', f1(S.gro) + '%')}${row('Thất nghiệp', f1(S.une) + '%')}${row(S.def >= 0 ? 'Thâm hụt' : 'Thặng dư', f1(Math.abs(S.def)) + '% GDP')}${row('Lãi suất', f1(S.rate) + '%')}
      ${t('Quyền lực')}${row(S.gov === 'coll' ? 'Ban lãnh đạo' : 'Quốc hội', S.qh.toFixed(0))}${row('Vốn chính trị', S.vc.toFixed(0))}${row('Tham nhũng', S.tn.toFixed(0))}${row('Môi trường', S.mt.toFixed(0))}
      ${t('Lòng dân')}${Object.entries(W.GROUPS).map(([k, n]) => row(n, S.grp[k].toFixed(0))).join('')}</table>`;
  }

  // ---------- Các trang ----------
  const V = {};
  function dossier(d) {
    const s = W.lib[d.id], adv = S.met ? W.advice(S, d) : [], g = grade(S.min[d.b].cap);
    return `<article class="hoso k-${bloc(me()[d.b])} ${s.type === 'kh' ? 'khung' : ''}"><div class="nhan"><button class="cq" data-bo="${d.b}" title="Mở trang của cơ quan này">${I(d.role)}${me()[d.b].name}</button>${d.b2 === undefined ? '' : `<span class="voi">với</span><button class="cq k-${bloc(me()[d.b2])}" data-bo="${d.b2}" title="Mở trang của cơ quan này">${I(s.vs)}${me()[d.b2].name}</button>`}<span class="loai ${s.type === 'kh' ? 'xau' : s.tone === '+' ? 'tot' : ''}">${W.TYPES[s.type]}</span>${s.chuoi ? `<span class="loai chuoi-tag">${esc(W.lib['ch_' + s.chuoi + '1'].tenChuoi)} · Chặng ${s.chang}/4</span>` : ''}${d.b2 === undefined ? `<span>Năng lực thực thi: <b class="${g[1]}">${g[0].toLowerCase()}</b></span>` : ''}</div>
      <h3>${esc(d.title)}</h3><p>${esc(d.text)}</p>${d.noi ? `<div class="haiben">${d.noi.map((t, j) => { const b = j ? d.b2 : d.b; return `<blockquote class="k-${bloc(me()[b])}"><b>${me()[b].name}</b><p>${esc(t)}</p></blockquote>`; }).join('')}</div>` : ''}
      <div class="lydo"><span><b>Vì sao đến tay bạn:</b> ${esc(W.why(S, d))}</span>${d.F ? `<span><b>Phía ${W.country(d.F).name}:</b> ${W.MIN[d.F][d.fb].name}, quan hệ ${S.world[d.F].rel.toFixed(0)}/100.</span>` : ''}</div>
      ${adv.length ? `<div class="ykien">${adv.map(a => `<div><b>${a.who}:</b> Tôi nghiêng về “${esc(d.opts[a.yes])}”, ${a.yesText}. Còn “${esc(d.opts[a.no])}” thì ${a.noText}.</div>`).join('')}</div>` : ''}
      <div class="pa">${d.opts.map((o, i) => `<button data-pa="${d.uid}|${i}" ${S.slots < 1 ? 'disabled' : ''}><i>${i + 1}</i><b>${esc(o)}</b><span class="goi">${tags(W.hints(S, d, i, S.met))}</span></button>`).join('')}</div>${giao(d)}</article>`;
  }
  function giao(d) {
    if (d.b2 !== undefined) { const gia = W.giaoGia(S, d); return `<div class="giao"><p>Không muốn phân xử?<br><small>Để họ tự dàn xếp thì không tốn suất lịch. Bộ đang mạnh hơn thường thắng, và bộ thua vẫn mất tinh thần.${gia ? ` Bạn mất ${gia} điểm niềm tin.` : ''}</small></p><button data-giao="${d.uid}">Để hai bộ tự dàn xếp</button></div>`; }
    const who = W.ministerTitle(me()[d.b].name), gia = W.giaoGia(S, d);
    return `<div class="giao"><p>${d.plan === undefined ? '' : `<b>${who} đề xuất:</b> ${esc(d.opts[d.plan])}.<br>`}<small>Không tốn suất lịch. ${gia ? `Mất ${gia} điểm niềm tin, vì ${gia > 2 ? 'dân chờ chính bạn và tháng này bạn đã giao nhiều việc' : (S.giao || 0) >= W.GIAO ? 'tháng này bạn đã giao nhiều việc' : 'dân chờ chính bạn lên tiếng'}.` : 'Bộ trưởng được tin dùng sẽ trung thành hơn.'}</small></p><button data-giao="${d.uid}">Giao bộ trưởng giải quyết</button></div>`;
  }
  V.ban = () => {
    const n = S.desk.length, cur = S.desk.find(d => d.uid === selD) || S.desk[0], F = S.focus && W.FOCUS[S.focus.k];
    const res = results.map(r => `<div class="ketqua ${r.failed ? 'hong' : ''}"><small>${r.delegated ? `${r.b2 === undefined ? W.ministerTitle(me()[r.b].name) + ' đã quyết' : 'Hai bộ tự dàn xếp'}: ${esc(r.choice)}` : 'Quyết định đã ký'}</small><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p>${r.ket ? `<p class="ket-chuoi">${esc(r.ket)}</p>` : ''}<div class="goi doi">${r.change.map(changeTag).join('')}${tags(r.bo || [])}</div></div>`).join('');
    const acts = Object.entries(W.actions).map(([k, a]) => { const w = (S.cd[k] || 0) - S.m, no = S.slots < 1 || w > 0 || (a.ok && !a.ok(S)); return `<div class="viec"><b>${a.name}</b><p>${a.desc}</p><button data-act="${k}" ${no ? 'disabled' : ''}>${w > 0 ? `Chờ ${w} tháng` : 'Làm'}</button></div>`; }).join('');
    const brief = S.brief.map(d => `<details class="viecbo k-${bloc(me()[d.b])}"><summary>${I(d.role)}<span><b>${esc(d.title)}</b><small>${me()[d.b].name}</small></span></summary><p>${esc(d.text)}</p><p><b>Bộ định làm:</b> ${esc(d.opts[d.plan])}.</p><button data-rut="${d.uid}" ${S.vc < W.VC_PULL ? 'disabled' : ''}>Rút lên bàn tôi, ${W.VC_PULL} vốn</button></details>`).join('');
    const chuoi = Object.values(S.chuoi || {}).filter(c => !c.xong && !c.huy).sort((a, b) => (a.nextM ?? 0) - (b.nextM ?? 0)).map(c => {
      const onDesk = S.desk.find(d => d.id === c.nextId), m = me()[c.b], w = Math.max(1, (c.nextM || S.m) - S.m);
      const st = onDesk ? `Đang chờ quyết chặng ${c.chang + 1}/4` : `Xong chặng ${c.chang}/4 · chặng kế sau ${w} tháng`;
      return `<details class="viecbo k-${bloc(m)}"><summary>${I(m.roles[0])}<span><b>${esc(c.ten)}</b><small>${st}</small></span></summary>${c.hist.map((t, j) => `<p><b>Chặng ${j + 1}:</b> ${esc(t)}</p>`).join('')}${onDesk && onDesk !== cur ? `<button data-hs="${onDesk.uid}">Mở hồ sơ này</button>` : ''}</details>`;
    }).join('');
    return `<section class="bia">${W.scene(S.country, S.m)}<div class="bia-chu"><p>Phiên làm việc ${W.date(S.m)}</p><h2>${n ? `${n} quyết định quốc gia đang chờ bạn` : 'Không còn quyết định nào chờ bạn'}</h2>
        <p>${F ? `Trọng tâm quốc gia: ${F[0].charAt(0).toLowerCase() + F[0].slice(1)}.` : 'Bạn chưa chọn trọng tâm quốc gia.'} <button class="lk" data-v="quocsach">Mở quốc sách</button></p></div></section>
      <div class="kpi ban-kpi">${kpi('Lạm phát', 'inf', '%', false, S.hyper ? `Siêu lạm phát tháng ${S.hyper} trên 3` : '40% ba tháng liền là sụp đổ', lv(S.inf, 10, 20))}${kpi('Nguy cơ đảo chính', 'coup', 'đ', false, S.coup > 50 ? 'Có thể xảy ra bất cứ tháng nào' : S.coup > 25 ? 'Quân đội bắt đầu bàn tán' : 'Doanh trại yên tĩnh', lv(S.coup, 26, 50))}${kpi('Dân ủng hộ', 'appr', '%', true)}${kpi('Niềm tin', 'tin', 'đ', true)}${kpi('Quân đội', 'qd', 'đ', true)}${kpi('Nợ công, % GDP', 'debt', '%', false)}</div>
      ${S.war ? `<p class="canhbao chien-nhac"><b>Đang có chiến tranh với ${W.country(S.war.f).name}.</b> Mặt trận ${S.war.tran.toFixed(0)}, dân mệt mỏi ${S.war.met.toFixed(0)}. <button class="lk" data-v="thegioi">Mở phòng chỉ huy</button></p>` : ''}${note()}<div class="ban2"><section>${res}
        ${n > 1 ? `<div class="nghisu" role="group" aria-label="Chương trình nghị sự">${S.desk.map((d, i) => `<button data-hs="${d.uid}" aria-pressed="${d === cur}"><i>${i + 1}</i><span><b>${esc(d.title)}</b><small>${W.TYPES[W.lib[d.id].type]}</small></span></button>`).join('')}</div>` : ''}
        ${cur ? dossier(cur) + '<p class="dan">Tự quyết tốn một suất lịch, giao bộ trưởng thì không. Việc bỏ trống đến cuối tháng sẽ do cấp dưới quyết thay, và cả nước nhận ra điều đó.</p>' : `<div class="trong"><h3>Nghị sự tháng này đã xong</h3><p class="mo">Còn ${S.slots} suất lịch để trình cải cách, chỉ đạo các bộ hoặc làm ngoại giao.</p><div class="nutg"><button data-v="quocsach">Quốc sách</button><button data-v="noicac">Nội các</button><button data-v="thegioi">Thế giới</button></div></div>`}</section>
      <aside class="cotphai">${chuoi ? `<div class="tam"><h3>Chuyện đang tiếp diễn</h3><p class="nho mo">Các chuỗi nhiều chặng đang mở từ quyết định trước của bạn.</p>${chuoi}</div>` : ''}<div class="tam"><h3>Các bộ đang tự xử lý</h3><p class="nho mo">Việc trong thẩm quyền bộ. Bạn không cần làm gì, kết quả sẽ có trong báo cáo cuối tháng.</p>${brief || '<p class="nho">Không có việc nào đáng báo cáo.</p>'}</div>
        <div class="tam"><h3>Quyền của người đứng đầu</h3>${acts}</div><details class="tam"><summary><b>Tình hình đất nước</b></summary>${table()}</details>
        ${S.news.length ? `<div class="tam"><h3>Tin thế giới</h3><ul class="nk">${S.news.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}</aside></div>`;
  };
  V.quocsach = () => {
    const lock = S.focus ? S.focus.m + 12 - S.m : 0, cost = W.reformCost(S), gcd = (S.cd.caicach || 0) - S.m;
    const fo = Object.entries(W.FOCUS).map(([k, [n, R, d]]) => { const on = S.focus && S.focus.k === k; return `<button class="chon" data-tt="${k}" aria-pressed="${!!on}" ${on || lock > 0 || S.slots < 1 || S.vc < 5 ? 'disabled' : ''}><b>${n}</b><span>${d}</span><span class="nhom-ic">${R.map(r => `<span class="k-${W.ROLES[r][1]}">${I(r)}</span>`).join('')}</span></button>`; }).join('');
    const rf = Object.entries(W.REFORMS).map(([k, r]) => {
      const done = S.reforms[k], w = Math.max((S.cd['cc' + k] || 0) - S.m, gcd), p = W.reformChance(S, k), i = W.leadMin(S.country, r.role);
      return `<article class="caicach k-${W.ROLES[r.role][1]} ${done !== undefined ? 'xong' : ''}"><div class="nhan">${chip(i)}</div><h3>${r.name}</h3><p>${r.desc}</p><div class="goi">${tags(W.reformHints(k))}</div>
        ${done !== undefined ? `<p class="dathong">Đã thông qua, ${W.date(done)}</p>` : `<div class="phieu"><span>Khả năng thông qua</span><b>${p.toFixed(0)}%</b><span class="muc"><i class="${p < 35 ? 'nguy' : p < 55 ? 'canh' : ''}" style="width:${p}%"></i></span></div><button data-cc="${k}" ${S.slots < 1 || S.vc < cost || w > 0 ? 'disabled' : ''}>${w > 0 ? `Chờ ${w} tháng` : 'Trình dự luật'}</button>`}</article>`; }).join('');
    const pj = Object.entries(W.PROJECTS).map(([k, p]) => { const run = S.projects.find(y => y.k === k), done = S.doneProj.includes(k);
      return `<div class="viec ${done ? 'xong' : ''}"><b>${p[0]}</b><p>${p[4]} ${done ? 'Đã hoàn thành.' : run ? `Còn khoảng ${run.left} tháng.` : `${String(p[1]).replace('.', ',')}% GDP mỗi năm, ${p[2]} tháng.`}</p>${run ? `<span class="tiendo"><i style="width:${(1 - run.left / run.total) * 100}%"></i></span>` : ''}${done || run ? '' : `<button data-duan="${k}" ${S.slots < 1 || S.projects.length >= 3 ? 'disabled' : ''}>Khởi công</button>`}</div>`; }).join('');
    return `<div class="dau"><h2>Quốc sách</h2><p class="dan">Nơi bạn chủ động, thay vì chờ việc đến. Vốn chính trị đang có: <b>${S.vc.toFixed(0)}</b>.</p></div>${note()}
      <section class="doan"><h3>Trọng tâm quốc gia</h3><p class="dan">Các mảng được chọn mạnh lên từng tháng, những mảng khác nhường người và tiền. Tốn 1 suất lịch và 5 vốn chính trị, giữ ít nhất 12 tháng.${lock > 0 ? ` Có thể đổi sau ${lock} tháng.` : ''}</p><div class="luoi ba">${fo}</div></section>
      <section class="doan"><h3>Cải cách lớn</h3><p class="dan">Mỗi cải cách chỉ làm được một lần. Trình một dự luật tốn 1 suất lịch và ${cost} vốn chính trị, bị bác thì mất một nửa. Sau mỗi lần trình phải chờ 4 tháng.</p><div class="dscc">${rf}</div></section>
      <section class="doan"><h3>Dự án quốc gia</h3><p class="dan">Tối đa 3 dự án cùng lúc. Tham nhũng cao làm dự án chậm.</p><div class="tam haicot">${pj}</div></section>`;
  };
  const wait = k => (S.min[selB].cd[k] || 0) - S.m, can = (k, slot, vc) => wait(k) <= 0 && S.slots >= slot && S.vc >= vc;
  function ministry() {
    const m = S.min[selB], X = me()[selB], T = W.MTRAITS[m.tr], mine = S.desk.filter(d => d.b === selB), later = k => wait(k) > 0 ? ` (chờ ${wait(k)} tháng)` : '';
    const orders = W.ordersFor(S.country, selB).map(o => { const w = (S.cd['o' + o.id] || 0) - S.m; return `<div class="viec"><b>${o.name}${o.own ? ' <span class="rieng">riêng của nước này</span>' : ''}</b><p>${o.desc}</p><div class="goi">${tags(W.orderHints(o))}</div><button data-od="${o.id}" ${S.slots < 1 || S.vc < W.VC_ORDER || w > 0 ? 'disabled' : ''}>${w > 0 ? `Chờ ${w} tháng` : 'Ra lệnh'}</button></div>`; }).join('');
    return `<div class="tam chitiet k-${bloc(X)}" id="chitiet"><button class="dong-ct" data-a="dongct">‹ Danh sách bộ ngành</button><div class="tieude">${I(X.roles[0])}<div><h2>${X.name}</h2><p class="mo nho">Phụ trách: ${X.roles.map(r => W.ROLES[r][0].toLowerCase()).join('; ')}</p></div></div>${note()}
      ${mine.length ? `<p class="nhac">Hồ sơ đang chờ: ${mine.map(d => esc(d.title)).join('; ')}. <button class="lk" data-v="ban">Mở bàn làm việc</button></p>` : ''}
      <div class="botruong"><b>${W.ministerTitle(X.name)}</b><p>${T.name}. ${T.desc} Tại vị ${S.m - m.since} tháng.</p></div>
      ${meter('Năng lực', m.cap)}${meter('Tinh thần', m.mor)}${meter('Trung thành', m.loyal)}${meter('Tham nhũng', m.tn, true)}
      <h3>Chỉ thị</h3><p class="nho mo">Tốn 1 suất lịch và ${W.VC_ORDER} vốn chính trị (đang có ${S.vc.toFixed(0)}). Khả năng cơ quan này làm đúng: <b>${W.orderChance(S, selB).toFixed(0)}%</b>.</p>${orders}
      <h3>Kinh phí</h3><div class="von" role="group" aria-label="Kinh phí">${[[-1, 'Thắt chặt'], [0, 'Bình thường'], [1, 'Ưu tiên']].map(([v, n]) => `<button data-von="${v}" aria-pressed="${m.fund === v}" ${m.fund === v || !can('von', 0, 2) ? 'disabled' : ''}>${n}</button>`).join('')}</div><p class="nho mo">Mỗi nấc là 0,12% GDP một năm. Tốn 2 vốn chính trị, không tốn suất lịch.${later('von')}</p>
      <h3>Nhân sự và kỷ luật</h3><div class="nutg"><button data-a="tra" ${can('tra', 1, 4) ? '' : 'disabled'}>Thanh tra${later('tra') || ', 4 vốn'}</button><button data-a="chonnguoi" aria-expanded="${picking}" ${can('thay', 1, 8) ? '' : 'disabled'}>Thay người đứng đầu${later('thay') || ', 8 vốn'}</button></div>
      ${picking && can('thay', 1, 8) ? `<div class="ungvien">${m.cand.map(t => `<button data-thay="${t}"><b>${W.MTRAITS[t].name}</b><span>${W.MTRAITS[t].desc}</span></button>`).join('')}</div>` : ''}
      ${m.log.length ? `<h3>Gần đây ở cơ quan này</h3><ul class="nk">${m.log.map(l => `<li><small>${W.date(l.m)}</small>${esc(l.t)}</li>`).join('')}</ul>` : ''}</div>`;
  }
  V.noicac = () => {
    const M = me(), card = i => { const q = S.min[i], g = grade(q.cap); return `<button class="bo k-${bloc(M[i])}" data-bo="${i}" aria-pressed="${i === selB}">${I(M[i].roles[0])}<span><b>${M[i].name}</b><small>${W.MTRAITS[q.tr].name}${q.loyal < 30 ? ', <i class="xau">bất mãn</i>' : ''}${q.tn > 60 ? ', <i class="xau">nhiều điều tiếng</i>' : ''}</small></span><em class="${g[1]}">${g[0]}</em><span class="muc"><i class="${q.cap < 34 ? 'nguy' : q.cap < 48 ? 'canh' : ''}" style="width:${q.cap}%"></i></span></button>`; };
    const list = Object.entries(W.BLOCS).map(([b, n]) => { const L = M.map((y, i) => i).filter(i => bloc(M[i]) === b); return L.length ? `<h3 class="khoi">${n}</h3><div class="dsbo">${L.map(card).join('')}</div>` : ''; }).join('');
    return `<div class="dau"><h2>Nội các ${W.country(S.country).name}</h2><p class="dan">${M.length} cơ quan. Bộ mạnh làm mảng của mình tốt lên mỗi tháng và ít sinh chuyện. Bộ yếu thì ngược lại.</p></div><div class="luoi2"><div>${list}</div>${ministry()}</div>`;
  };
  V.thongke = () => {
    const H = range ? S.hist.slice(-range - 1) : S.hist, y = S.hist[Math.max(0, S.hist.length - 13)];
    const L = (title, sub, series, o = {}) => W.lineChart({ title, sub, series: series.map(([k, name, cc]) => ({ k, name, c: cc })), rows: H, ...o });
    const sp = Object.entries(W.SPEND).map(([k, t]) => [t[0], S.sp[k]]), pr = S.projects.reduce((a, p) => a + p.cost, 0); if (pr) sp.push(['Dự án', pr]); sp.push(['Trả lãi', S.intr]); sp.sort((a, b) => b[1] - a[1]);
    const CR = [['kinhte', 'Kinh tế'], ['ondinh', 'Ổn định'], ['quanhe', 'Quan hệ với ta']], desc = (a, b) => b[1] - a[1];
    const nuoc = Object.entries(S.world).map(([f, w]) => [W.country(f).name, cmp === 'kinhte' ? w.eco : cmp === 'ondinh' ? w.stab : w.rel]);
    if (cmp !== 'quanhe') nuoc.push([W.country(S.country).name, cmp === 'kinhte' ? W.ecoIndex(S) : S.tin * .5 + (100 - S.coup) * .5, 'nước bạn', true]);
    const nhom = Object.entries(W.GROUPS).map(([k, n]) => { const d = S.grp[k] - y.grp[k]; return [n, S.grp[k], Math.abs(d) < .5 ? '' : sg(d) + ' trong năm']; });
    const cot = [['gro', 'Tăng trưởng'], ['inf', 'Lạm phát'], ['une', 'Thất nghiệp'], ['debt', 'Nợ công'], ['def', 'Thâm hụt'], ['appr', 'Ủng hộ'], ['tin', 'Niềm tin'], ['qd', 'Quân đội'], ['coup', 'Đảo chính']];
    return `<div class="dau"><h2>Thống kê</h2><div class="loc" role="group" aria-label="Khoảng thời gian">${[[12, '12 tháng'], [48, '4 năm'], [0, 'Cả nhiệm kỳ']].map(([v, n]) => `<button data-range="${v}" aria-pressed="${range === v}">${n}</button>`).join('')}</div></div>
      <div class="kpi">${kpi('Tăng trưởng', 'gro', '%', true)}${kpi('Lạm phát', 'inf', '%', false)}${kpi('Thất nghiệp', 'une', '%', false)}${kpi('Nợ công, % GDP', 'debt', '%', false)}${kpi('Ủng hộ', 'appr', '%', true)}${kpi('Nguy cơ đảo chính', 'coup', 'đ', false)}</div>
      ${H.length < 3 ? '<p class="nhac">Biểu đồ theo thời gian sẽ rõ dần sau vài tháng cầm quyền.</p>' : ''}
      <div class="bds">
      ${L('Lạm phát', '% mỗi năm', [['inf', 'Lạm phát', 's1']], { unit: '%', ref: { v: 40, name: 'Ngưỡng sụp đổ 40%' }, zero: true })}
      ${L('Tăng trưởng và thất nghiệp', '%', [['gro', 'Tăng trưởng', 's1'], ['une', 'Thất nghiệp', 's2']], { unit: '%', zero: true })}
      ${L('Chỗ dựa quyền lực', 'thang 0 đến 100', [['appr', 'Dân ủng hộ', 's1'], ['tin', 'Niềm tin', 's2'], ['qd', 'Quân đội', 's3']], { unit: 'đ', range: [0, 100] })}
      ${L('Nguy cơ đảo chính', 'thang 0 đến 100', [['coup', 'Nguy cơ', 's1']], { unit: 'đ', range: [0, 100], ref: { v: 50, name: 'Có thể bị lật đổ từ 50' } })}
      ${L('Nợ công', '% GDP', [['debt', 'Nợ công', 's1']], { unit: '%' })}
      ${L('Thâm hụt ngân sách', '% GDP, dưới 0 là thặng dư', [['def', 'Thâm hụt', 's1']], { unit: '%', zero: true })}
      ${W.barChart('Lòng dân theo nhóm', 'ủng hộ, %', nhom.sort(desc), 100, 'đ')}
      ${W.barChart('Tiền đi đâu', '% GDP mỗi năm', sp, Math.max(...sp.map(s => s[1])) * 1.1, '%')}
      ${W.barChart('Năng lực các cơ quan', 'thang 0 đến 100', me().map((m, i) => [m.name, S.min[i].cap]).sort(desc), 100, 'đ')}
      ${W.barChart('So với các nước', 'chỉ số 0 đến 100, hư cấu', nuoc.sort(desc), 100, 'đ', `<div class="loc nhoc" role="group" aria-label="Tiêu chí so sánh">${CR.map(([k, n]) => `<button data-cmp="${k}" aria-pressed="${cmp === k}">${n}</button>`).join('')}</div>`)}
      </div>
      <details class="tam bang"><summary>Xem bảng số liệu từng tháng</summary><div class="cuon"><table><thead><tr><th>Tháng</th>${cot.map(t => `<th>${t[1]}</th>`).join('')}</tr></thead><tbody>${[...H].reverse().map(h => `<tr><td>${W.date(h.m)}</td>${cot.map(t => `<td>${f1(h[t[0]])}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
  };
  V.ngansach = () => {
    W.ngansachInit(S); W.fiscal(S);
    draft = draft || { tax: { ...S.tax }, sp: { ...S.sp }, defBud: { ...S.defBud }, rate: Math.round(S.rate * 2) / 2 };
    const g = S.gdpNom || 500, dNeed = W.duytriNeed ? W.duytriNeed(S) : 1.3;
    const o = (n, b, s, c = '') => `<div class="o"><span>${n}</span><b>${b}</b><small class="${c || 'mo'}">${s}</small></div>`;
    const nsKpi = () => `${o('GDP danh nghĩa', `${f1(g)} tỷ USD`, `Tăng trưởng ${f1(S.gro)}%/năm`)}${o('Ngân khố quốc gia', `${f1(S.cash)} tỷ USD`, `${f1(S.cash / g * 100)}% GDP`, S.cash < g * .005 ? 'xau' : '')}${o('Dự trữ ngoại hối', `${f1(S.fx)} tỷ USD`, `${f1(S.fx / g * 100)}% GDP`, S.fx < g * .025 ? 'xau' : '')}${o('Thu thuế quan & XNK', `+${f1((S.customsRev || 0) + (S.tradeRev || 0))}% GDP`, `+${f1(((S.customsRev || 0) + (S.tradeRev || 0)) / 100 * g)} tỷ USD/năm`, 'tot')}`;
    const sl = (grp, k, [n, lo, hi], step, u) => `<label class="truot"><span>${n}</span><output>${f1(draft[grp][k])}${u || `% (${f1(draft[grp][k] / 100 * g)}t)`}</output><input type="range" data-d="${grp}.${k}" min="${lo}" max="${hi}" step="${step}" value="${draft[grp][k]}"></label>`;
    const dbsl = (k, [n, lo, hi]) => `<label class="truot"><span>${n}</span><output>${f1(draft.defBud[k])}% (${f1(draft.defBud[k] / 100 * g)}t)</output><input type="range" data-db="${k}" min="${lo}" max="${hi}" step="0.1" value="${draft.defBud[k]}"></label>`;
    const sp = Object.entries(W.SPEND).map(([k, t]) => [t[0], S.sp[k]]); sp.push(['Trả lãi', S.intr]); if (S.proj > 0) sp.push(['Dự án và bộ ưu tiên', S.proj]); sp.sort((a, b) => b[1] - a[1]);
    const loans = (S.loans || []).map(l => `<li><small>${l.dir === 'borrow' ? 'Đang vay' : 'Cho vay'} · còn ${l.left} ngày</small><b>${W.country(l.f).name}</b>: ${f1(l.amt)} tỷ USD (${f1(l.rate)}%/năm)</li>`).join('');
    return `<div class="dau"><h2>Ngân sách nhà nước</h2><p class="dan">Hiển thị song song <b>% GDP</b> và <b>tỷ USD/năm</b>. Phân bổ nội bộ quốc phòng có thể đổi ngay không cần đợi Quốc hội.</p></div>${note()}
      <div class="kpi" id="ns-kpi">${nsKpi()}</div>
      <div class="luoi2 deu"><div class="tam"><p class="nho mo">${S.gov === 'coll' ? 'Thay đổi lớn tốn nhiều vốn chính trị.' : 'Thay đổi càng lớn, Quốc hội càng dễ bác.'} Mỗi lần trình ngân sách tổng tốn một suất lịch.</p>
      <h3>Thuế</h3>${Object.entries(W.TAXES).map(([k, t]) => sl('tax', k, t, 1, '%')).join('')}
      <h3>Chi, theo % GDP (và tỷ USD/năm)</h3>${Object.entries(W.SPEND).map(([k, t]) => sl('sp', k, t, .5, '')).join('')}
      <h3>Chi tiết Ngân sách Quốc phòng</h3><p class="nho mo">Mức duy trì tối thiểu cho lực lượng hiện tại: <b>${f1(dNeed)}% GDP</b> (${f1(dNeed / 100 * g)} tỷ USD). Tổng 4 mục tự đồng bộ với mục Quốc phòng.</p>
      ${Object.entries(W.DEF_BUD).map(([k, t]) => dbsl(k, t)).join('')}
      <div class="nutg nhon"><button data-a="defbud">Áp dụng phân bổ quốc phòng</button></div>
      ${S.gov === 'coll' ? `<h3>Tiền tệ</h3><label class="truot"><span>Lãi suất</span><output>${f1(draft.rate)}%</output><input type="range" data-d="rate" min="0" max="30" step="0.5" value="${draft.rate}"></label>` : '<p class="nho mo">Lãi suất do ngân hàng trung ương độc lập quyết định.</p>'}
      <div class="tong" id="tong">${budget()}</div><div class="nutg"><button class="chinh" data-a="trinh" ${S.slots < 1 ? 'disabled' : ''}>Trình ngân sách</button><button data-a="datlai">Đặt lại</button></div></div>
      <div class="cotphai">${W.barChart('Tiền đang đi đâu', '% GDP mỗi năm', sp, Math.max(...sp.map(x => x[1])) * 1.1, '%')}${W.lineChart({ title: 'Nợ công', sub: '% GDP', rows: S.hist.slice(-49), unit: '%', series: [{ k: 'debt', name: 'Nợ công', c: 's1' }] })}
        <div class="tam"><h3>Vay & cho vay song phương</h3>${loans ? `<ul class="nk">${loans}</ul>` : '<p class="nho mo">Chưa có khoản vay song phương nào.</p>'}<div class="nutg nhon"><button data-v="thuongmai">Mở Thị trường & Tín dụng</button></div></div></div></div>`;
  };
  V.thegioi = () => {
    const ids = Object.keys(S.world).sort((a, b) => S.world[b].rel - S.world[a].rel); if (!S.world[selF]) selF = ids[0];
    const w = S.world[selF], c = W.country(selF), fr = W.friends(S, selF), nm = x => W.country(x[0]).name, cw = (S.cd['bo' + selF] || 0) - S.m;
    const dich = S.war && S.war.f === selF, b = (k, n) => { const x = (S.cd[k + selF] || 0) - S.m; return `<button data-ng="${selF}|${k}" ${dich || S.slots < 1 || x > 0 ? 'disabled' : ''}>${n}${x > 0 ? ` (${x} tháng)` : ''}</button>`; };
    return `<div class="dau"><h2>${ids.length} nước còn lại</h2><p class="dan">Các nước tự đổi đường lối, ký kết và tranh cãi với nhau mỗi tháng.</p></div>${tren ? note() : ''}${W.uiWar(S)}${W.uiWars(S)}<div class="luoi2"><div class="dsnuoc">${ids.map(f => { const q = S.world[f]; return `<button class="nuoc" data-f="${f}" aria-pressed="${f === selF}"><b>${W.country(f).name}</b><small>${W.personalities[q.per]}${S.deals.includes(f) ? ', có hiệp định' : ''}${S.minh.includes(f) ? ', đồng minh' : ''}${S.war && S.war.f === f ? ', <i class="xau">đang có chiến tranh</i>' : q.cang >= 40 ? ', <i class="xau">căng thẳng</i>' : ''}</small><em>${q.rel.toFixed(0)}</em><span class="muc"><i class="${q.rel < 35 ? 'nguy' : ''}" style="width:${q.rel}%"></i></span></button>`; }).join('')}</div>
      <div class="tam chitiet" id="chitiet"><button class="dong-ct" data-a="dongct">‹ Danh sách các nước</button><h2>${c.name}</h2><p class="mo nho">${c.region} · GDP ~${Math.round(w.gdp || c.gdp0 || 500).toLocaleString('vi-VN')} tỷ USD · Đối tác ${W.personalities[w.per]}. Bán ${c.sell}, cần ${c.need}.</p>${tren ? '' : note()}
      <div class="botruong">${meter('Quan hệ', w.rel)}${meter('Kinh tế', w.eco)}${meter('Ổn định', w.stab)}</div><p class="nho">Thân nhất với ${fr.slice(0, 2).map(nm).join(' và ')}. Căng nhất với ${fr.slice(-2).map(nm).join(' và ')}.</p>
      <h3>Cấp nguyên thủ</h3><div class="nutg">${b('tham', 'Thăm chính thức')}${S.deals.includes(selF) ? '' : b('thuongmai', 'Đề nghị hiệp định')}${b('vien', 'Xin vay ưu đãi')}${b('giup', 'Viện trợ')}<button data-v="thuongmai">Giao thương & Tín dụng</button></div>
      ${W.uiNuoc(S, selF)}
      <h3>Hợp tác cấp bộ</h3><select id="mang" aria-label="Chọn mảng hợp tác">${Object.entries(W.ROLES).map(([r, n]) => `<option value="${r}" ${r === coopR ? 'selected' : ''}>${n[0]}</option>`).join('')}</select>
      <p class="capbo">${chip(W.leadMin(S.country, coopR))}<span class="mo">làm việc với</span>${chip(W.leadMin(selF, coopR), selF)}</p><div class="goi">${tags(W.coopHints(coopR))}</div><div class="nutg"><button data-coop="${coopR}" ${dich || S.slots < 1 || cw > 0 ? 'disabled' : ''}>${cw > 0 ? `Chờ ${cw} tháng` : 'Đề nghị hợp tác'}</button></div>
      <details><summary>Bộ máy của ${c.name}: ${W.MIN[selF].length} cơ quan</summary><p class="dscq">${W.MIN[selF].map((_, i) => chip(i, selF)).join('')}</p></details></div></div>`;
  };
  V.thuongmai = () => W.uiThuongMai(S, note());
  V.quansu = () => W.uiQuanSu(S, note());
  V.nhatky = () => `<div class="dau"><h2>Nhật ký cầm quyền</h2></div><div class="tam hep"><ul class="nk">${S.log.slice(0, 200).map(l => `<li><small>${W.date(l.m)}</small>${esc(l.t)}</li>`).join('')}</ul></div>`;
  function budget() {
    const T = { ...S, tax: draft.tax, sp: draft.sp, defBud: draft.defBud }; W.fiscal(T); const g = S.gdpNom || 500;
    return `Thu ${f1(T.rev)}% (${f1(T.rev / 100 * g)} tỷ), chi ${f1(T.spend)}% (${f1(T.spend / 100 * g)} tỷ), lãi ${f1(T.intr)}% (${f1(T.intr / 100 * g)} tỷ).<br><b class="${T.def > 4 ? 'xau' : 'tot'}">${T.def >= 0 ? 'Thâm hụt' : 'Thặng dư'} ${f1(Math.abs(T.def))}% GDP (${f1(Math.abs(T.def) / 100 * g)} tỷ USD/năm)</b> <span class="mo">(hiện tại ${f1(S.def)}%)</span>`;
  }
  const NAV = { ban: 'Bàn làm việc', quocsach: 'Quốc sách', noicac: 'Nội các', thegioi: 'Thế giới', thuongmai: 'Thị trường', quansu: 'Quân sự', thongke: 'Thống kê', ngansach: 'Ngân sách', nhatky: 'Nhật ký' };
  const PHU = ['thuongmai', 'quansu', 'thongke', 'ngansach', 'nhatky']; // trên điện thoại nằm trong mục Thêm
  function tickUI() {
    if (!S) return;
    const setT = (sel, txt) => { const n = $(sel); if (n) n.textContent = txt; };
    setT('#hd-date', `${W.date(S.m)} · Ngày ${S.day || 1}/30`);
    setT('#nav-date', `${W.date(S.m)} · N${S.day || 1}`);
    setT('#hd-cash', `${f1(S.cash || 0)}t`);
    setT('#hd-fx', `${f1(S.fx || 0)}t`);
    setT('#hd-inf', `${f1(S.inf)}%`);
    setT('#hd-coup', S.coup.toFixed(0));
    setT('#hd-appr', `${W.approval(S).toFixed(0)}%`);
    setT('#hd-vc', S.vc.toFixed(0));
    if (view === 'thuongmai') {
      const kpiN = $('#tm-kpi'); if (kpiN) kpiN.innerHTML = W.uiThuongMaiKpi(S);
      for (const k of Object.keys(W.GOODS || {})) {
        const mk = S.mkt[k], st = S.stock[k];
        setT(`#tm-p-${k}`, f1(mk.p));
        const cEl = $(`#tm-c-${k}`);
        if (cEl) {
          const pct = ((mk.p - W.GOODS[k].base) / W.GOODS[k].base) * 100;
          cEl.className = mk.chg >= 0 ? 'canhb' : 'tot';
          cEl.textContent = `${mk.chg >= 0 ? '▲' : '▼'} ${f1(Math.abs(mk.chg))}% (${sg(pct)}% so với chuẩn)`;
        }
        const sb = $(`#tm-sb-${k}`);
        if (sb) { sb.className = `ray ${st < 20 ? 'nguy' : st < 38 ? 'canh' : ''}`; const i = sb.firstElementChild; if (i) i.style.width = `${Math.max(2, st)}%`; }
        setT(`#tm-sv-${k}`, st.toFixed(0));
      }
      const fl = $('#tm-flows'); if (fl) fl.outerHTML = W.uiThuongMaiFlow(S);
    } else if (view === 'ngansach' && $('#ns-kpi')) {
      const g = S.gdpNom || 500, o = (n, b, s, c = '') => `<div class="o"><span>${n}</span><b>${b}</b><small class="${c || 'mo'}">${s}</small></div>`;
      $('#ns-kpi').innerHTML = `${o('GDP danh nghĩa', `${f1(g)} tỷ USD`, `Tăng trưởng ${f1(S.gro)}%/năm`)}${o('Ngân khố quốc gia', `${f1(S.cash)} tỷ USD`, `${f1(S.cash / g * 100)}% GDP`, S.cash < g * .005 ? 'xau' : '')}${o('Dự trữ ngoại hối', `${f1(S.fx)} tỷ USD`, `${f1(S.fx / g * 100)}% GDP`, S.fx < g * .025 ? 'xau' : '')}${o('Thu thuế quan & XNK', `+${f1((S.customsRev || 0) + (S.tradeRev || 0))}% GDP`, `+${f1(((S.customsRev || 0) + (S.tradeRev || 0)) / 100 * g)} tỷ USD/năm`, 'tot')}`;
    }
  }
  function syncTimer() {
    stopTimer();
    if (!S || S.over || !S.speed || !modal.hidden) return;
    timer = setInterval(() => {
      if (!S || S.over || !S.speed || !modal.hidden) { stopTimer(); return; }
      const r = W.stepDay(S);
      if (!r || !r.ok) { syncTimer(); return; }
      if (r.alerts && r.alerts.length) { msg = r.alerts[0].msg; bad = true; }
      if (S.over) { stopTimer(); save(); render(); ending(); return; }
      if (r.monthClosed) {
        if (r.pauseReason) S.speed = 0;
        syncTimer(); results = []; draft = null; save(); render(); scrollTo(0, 0);
        if (S.autoPause && r.monthReport) report(r.monthReport);
        return;
      }
      if (r.pauseReason === 'alert') { S.speed = 0; syncTimer(); save(); render(); return; }
      if (++saveTick % 5 === 0) save();
      tickUI();
    }, W.TICK_MS[S.speed] || 1800);
  }
  function render() {
    if (!S) return start();
    W.ngansachInit(S); W.tradeInit(S); W.timeInit(S);
    const oldD = $('#chitiet'), sc = oldD ? oldD.scrollTop : 0;
    document.body.classList.toggle('mo-ct', openD && (view === 'noicac' || view === 'thegioi'));
    tint(S.country); W.chartReset(); W.hideTip(); const G = W.govs[S.gov], toVote = G.vote - S.m % G.vote;
    const spds = [[0, '⏸'], [1, '1x'], [2, '2x'], [4, '4x']].map(([v, l]) => `<button data-spd="${v}" aria-pressed="${(S.speed || 0) === v}" title="${v ? `Tốc độ ${v}x` : 'Tạm dừng'}">${l}</button>`).join('');
    app.innerHTML = `<div class="khung-app"><nav class="dieuhuong" aria-label="Các trang"><div class="dau-nav">${W.scene(S.country, S.m)}<b>${W.country(S.country).name}</b><small id="nav-date">${W.date(S.m)} · N${S.day || 1}</small></div>${Object.entries(NAV).map(([k, n]) => `<button class="${PHU.includes(k) ? 'phu' : ''}" data-v="${k}" ${k === view ? 'aria-current="page"' : ''}>${I(k)}<span>${n}</span>${k === 'ban' && S.desk.length ? `<em>${S.desk.length}</em>` : ''}</button>`).join('')}<button class="nut-them" data-a="them" ${PHU.includes(view) ? 'aria-current="page"' : ''}>${I('them')}<span>Thêm</span></button><div class="duoi"><button data-a="nen">${I('nen')}Đổi nền</button><button data-a="tai">${I('tai')}Tải bản lưu</button><button data-a="vanmoi">${I('moi')}Ván mới</button></div></nav>
      <div class="than"><header class="thanh"><div><h1>${esc(S.address)} ${esc(S.name)}, ${G.title} ${W.country(S.country).name}</h1><div class="nho"><span id="hd-date">${W.date(S.m)} · Ngày ${S.day || 1}/30</span> · ${G.voteName} sau ${toVote} tháng. · Ngân khố <b id="hd-cash">${f1(S.cash || 0)}t</b> · Ngoại hối <b id="hd-fx">${f1(S.fx || 0)}t</b></div></div>
      <div class="nhanh" ${view === 'ban' ? 'hidden' : ''}><span class="${S.inf > 16 ? 'xau' : ''}">Lạm phát <b id="hd-inf">${f1(S.inf)}%</b></span><span class="${S.coup > 35 ? 'xau' : ''}">Đảo chính <b id="hd-coup">${S.coup.toFixed(0)}</b></span><span>Ủng hộ <b id="hd-appr">${W.approval(S).toFixed(0)}%</b></span><span>Vốn chính trị <b id="hd-vc">${S.vc.toFixed(0)}</b></span></div>
      <div class="day"><div class="suat" role="img" aria-label="Còn ${S.slots} trên ${W.SLOTS} suất lịch"><span>Lịch</span>${Array.from({ length: W.SLOTS }, (_, i) => i).map(i => `<i class="${i < S.slots ? 'con' : ''}"></i>`).join('')}</div><div class="tocdo" role="group" aria-label="Tốc độ thời gian thực">${spds}<button data-a="autopause" aria-pressed="${!!S.autoPause}" title="Tự dừng khi sang tháng hoặc có cảnh báo">Tự dừng</button></div><button class="chinh" data-a="hetthang">Qua tháng</button></div></header>
      <main>${V[view]()}</main></div></div>`;
    const d = $('#chitiet'); if (d) d.scrollTop = msg ? 0 : sc; msg = ''; bad = false; tren = false;
    syncTimer();
  }

  // ---------- Hộp thoại ----------
  const show = h => { modal.innerHTML = h; modal.hidden = false; stopTimer(); const b = modal.querySelector('button'); if (b) b.focus({ preventScroll: true }); };
  const hide = () => { modal.hidden = true; modal.innerHTML = ''; syncTimer(); };
  function report(r) {
    const d = (n, k, good) => { const x = r.after[k] - r.before[k]; return `<tr><td>${n}</td><td>${f1(r.after[k])} <span class="lech ${(x > 0) === good ? 'tot' : 'xau'}">${Math.abs(x) < .05 ? '' : sg(x)}</span></td></tr>`; };
    show(`<div class="hop baocao" role="dialog" aria-modal="true"><div class="bia">${W.scene(S.country, S.m)}<div class="bia-chu"><p>Báo cáo đầu tháng</p><h2>${W.date(S.m)}</h2></div></div>
      ${r.notes.map(n => `<p class="canhbao">${esc(n)}</p>`).join('')}
      ${r.chien ? `<h3>Mặt trận</h3><table class="so"><tr><td>Thế trận với ${W.country(r.chien.f).name}</td><td>${r.chien.tran.toFixed(0)} <span class="lech ${r.chien.d > 0 ? 'tot' : 'xau'}">${sg(r.chien.d)}</span></td></tr><tr><td>Tổn thất của ta</td><td>${f1(r.chien.ton)} nghìn người</td></tr><tr><td>Tổn thất đối phương</td><td>${f1(r.chien.tond)} nghìn người</td></tr><tr><td>Dân mệt mỏi</td><td>${r.chien.met.toFixed(0)}/100</td></tr></table>` : ''}
      ${r.auto.length ? `<h3>Quyết định bạn bỏ trống</h3><ul>${r.auto.map(a => `<li><b>${esc(a.title)}:</b> cấp dưới chọn “${esc(a.choice)}”. ${esc(a.text)}${a.ket ? ' ' + esc(a.ket) : ''}</li>`).join('')}</ul>` : ''}
      ${r.bo.length ? `<h3>Các bộ đã xử lý</h3><div class="kqbo">${r.bo.map(a => `<div class="k-${bloc(me()[a.b])}">${I(me()[a.b].roles[0])}<p><b>${esc(a.title)}</b> <small class="${a.failed ? 'xau' : 'mo'}">${me()[a.b].name}${a.failed ? ', làm hỏng' : ''}</small><br>${esc(a.choice)}. ${esc(a.text)}${a.ket ? ' ' + esc(a.ket) : ''}</p></div>`).join('')}</div>` : ''}
      <h3>Tháng vừa qua</h3><table class="so">${d('Lạm phát, %', 'inf', false)}${d('Tăng trưởng, %', 'gro', true)}${d('Thất nghiệp, %', 'une', false)}${d('Nợ công, % GDP', 'debt', false)}${d('Ủng hộ, %', 'appr', true)}${d('Quân đội', 'qd', true)}</table>
      <h3>Thế giới</h3><ul>${S.news.map(n => `<li>${esc(n)}</li>`).join('')}</ul><div class="chan"><button class="chinh" data-a="dong">Vào phiên làm việc</button></div></div>`);
  }
  function ending() {
    const k = S.over.kind, y = Math.floor(S.m / 12), mo = S.m % 12, best = Math.max(...S.hist.map(h => h.appr)), n = Object.values(S.count).reduce((a, b) => a + b, 0);
    show(`<div class="hop het" role="dialog" aria-modal="true"><h2>${k === 'lamphat' ? 'Đồng tiền không còn giá trị' : 'Xe tăng trước cổng'}</h2>
      <p>${k === 'lamphat' ? `Sáng nay, một ổ bánh đắt hơn một tháng lương. Đến trưa, không ai nhận tiền nữa. ${esc(S.address)} ${esc(S.name)} rời tòa nhà chính phủ, tay xách một chiếc cặp và không có gì để mua vé tàu.` : `Bốn giờ sáng, điện thoại mất tín hiệu. Một sĩ quan trẻ gõ cửa, chào rất đúng điều lệnh rồi nói: “Xin mời ${esc(S.address)} ${esc(S.name)} đi theo tôi.” Đài phát thanh bắt đầu chơi nhạc cổ điển.`}</p>
      <h3>${y ? y + ' năm ' : ''}${mo ? mo + ' tháng ' : ''}cầm quyền ở ${W.country(S.country).name}</h3>
      <table class="so"><tr><td>Việc nước đã xử lý</td><td>${n}, gồm ${Object.keys(S.count).length} loại</td></tr><tr><td>Chuỗi chuyện đã hoàn thành</td><td>${Object.values(S.chuoi || {}).filter(c => c.xong).length}</td></tr><tr><td>Tỷ lệ ủng hộ cao nhất</td><td>${best.toFixed(0)}%</td></tr><tr><td>Quy mô kinh tế so với ngày đầu</td><td>${(S.gdp).toFixed(0)}%</td></tr><tr><td>Cải cách lớn đã thông qua</td><td>${Object.keys(S.reforms).length}</td></tr><tr><td>Dự án hoàn thành</td><td>${S.doneProj.length}</td></tr><tr><td>Hiệp định thương mại</td><td>${S.deals.length}</td></tr><tr><td>Vũ khí tự phát triển</td><td>${Object.values(S.vk || {}).filter(p => p.st === 'xong').length}</td></tr><tr><td>Chiến tranh đã trải qua</td><td>${(S.chien || []).length + (S.war ? 1 : 0)}</td></tr><tr><td>Âm mưu đảo chính đã gặp</td><td>${S.coupTries}</td></tr></table>${W.lineChart({ title: 'Cả nhiệm kỳ', sub: 'ủng hộ và đảo chính thang 0 đến 100, lạm phát tính bằng %', rows: S.hist, range: [0, Math.max(100, ...S.hist.map(h => h.inf))], unit: 'đ', series: [{ k: 'appr', name: 'Ủng hộ', c: 's1' }, { k: 'inf', name: 'Lạm phát', c: 's2' }, { k: 'coup', name: 'Đảo chính', c: 's3' }] })}
      <div class="chan"><button class="chinh" data-a="choilai">Ván mới</button><button data-a="xem">Xem lại bàn làm việc</button></div><p class="nho mo">Tác phẩm hư cấu. Ngoài tên quốc gia và tên bộ ngành, mọi chi tiết đều do trò chơi tạo ra.</p></div>`);
  }

  // ---------- Sự kiện ----------
  const keepScroll = f => { const y = scrollY; f(); scrollTo(0, y); };
  let nav = false;
  const mark = () => { if (nav) return; try { history.pushState({ v: view, d: openD }, ''); } catch (e) { /* trình duyệt chặn thì chỉ mất nút Quay lại */ } };
  const go = (v, d = false) => { hide(); view = v; picking = false; openD = d; render(); scrollTo(0, 0); mark(); };
  const small = () => innerWidth <= 1000;
  addEventListener('popstate', e => {
    if (!modal.hidden) { hide(); mark(); return; } if (!S) return;
    const t = e.state || { v: 'ban', d: false }; nav = true; const y = scrollY, same = view === t.v; go(t.v, t.d); if (same) scrollTo(0, y); nav = false;
  });
  let wide = innerWidth > 760; addEventListener('resize', () => { if (wide !== innerWidth > 760) { wide = !wide; if (S) keepScroll(render); } });
  const toDetail = () => { const n = $('#chitiet'); n.scrollTop = 0; n.classList.add('moi'); };
  const after = t => { if (t) { msg = typeof t === 'string' ? t : t.t; bad = t.ok === false; } save(); keepScroll(render); const n = $('[role=status]'); if (n) n.scrollIntoView({ block: 'nearest' }); };
  const A = {
    nen: () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('wls-nen', t); } catch (e) { /* không lưu được thì thôi */ } },
    tra: () => after(W.minCmd(S, selB, 'tra')),
    chonnguoi: () => { picking = !picking; keepScroll(render); },
    tieptuc: () => { S = migrate(load()); results = []; draft = null; render(); if (S.over) ending(); },
    nhamchuc: () => {
      keepForm(); if (!setup.name.trim()) { msg = 'Hãy nhập tên của bạn trước khi nhậm chức.'; start(); $('#ten').focus(); return; }
      S = W.newGame({ ...setup, name: setup.name.trim(), seed: Math.floor(Math.random() * 2 ** 31) }); results = []; draft = null; view = 'ban'; openD = false; selB = 0; selF = null; save(); render(); scrollTo(0, 0);
    },
    nap: () => {
      keepForm(); const i = document.createElement('input'); i.type = 'file'; i.accept = '.json';
      i.onchange = async () => { try { const s = JSON.parse(await i.files[0].text()); if (!valid(s)) throw 0; S = migrate(s); results = []; draft = null; save(); render(); if (S.over) ending(); } catch (e) { msg = 'Tệp này không phải bản lưu hợp lệ của trò chơi.'; start(); } };
      i.click();
    },
    tai: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `van-choi-${S.country}-thang-${S.m}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); },
    vanmoi: () => S.over ? start() : show(`<div class="hop"><h2>Bỏ ván này?</h2><p>Khi nhậm chức ở ván mới, ván hiện tại sẽ bị ghi đè. Hãy tải bản lưu nếu muốn giữ.</p><div class="chan"><button data-a="dong">Ở lại</button><button data-a="choilai">Về màn hình bắt đầu</button></div></div>`),
    choilai: () => { hide(); start(); scrollTo(0, 0); },
    dong: hide, xem: hide,
    dongct: () => { openD = false; keepScroll(render); mark(); },
    them: () => show(`<div class="hop" role="dialog" aria-modal="true" aria-label="Thêm"><div class="thembang">${PHU.map(k => `<button data-v="${k}">${I(k)}${NAV[k]}</button>`).join('')}<hr><button data-a="nen">${I('nen')}Đổi nền sáng, tối</button><button data-a="tai">${I('tai')}Tải bản lưu</button><button data-a="vanmoi">${I('moi')}Ván mới</button><hr><button data-a="dong">${I('dong')}Đóng</button></div></div>`),
    trinh: () => { const r = W.setPolicy(S, draft.tax, draft.sp, S.gov === 'coll' ? draft.rate : undefined, draft.defBud); if (!r) msg = 'Chưa có gì thay đổi để trình.'; if (r && r.ok) draft = null; after(r); },
    defbud: () => { if (!draft || !draft.defBud) return; const r = W.setDefBud(S, draft.defBud); if (r && r.ok) draft = null; after(r); },
    datlai: () => { draft = null; render(); },
    autopause: () => { if (!S) return; S.autoPause = !S.autoPause; save(); keepScroll(render); },
    hetthang: () => { if (S.over) return ending(); const r = W.endMonth(S); results = []; draft = null; view = 'ban'; openD = false; picking = false; save(); render(); scrollTo(0, 0); if (S.over) ending(); else report(r); },
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
    if (d.a) A[d.a]();
    else if (d.set) { keepForm(); const [k, v] = d.set.split(':'); setup[k] = v; const y = scrollY; start(); scrollTo(0, y); const n = document.querySelector(`[data-set="${d.set}"]`); if (n) n.focus({ preventScroll: true }); }
    else if (d.v) { if (d.v === 'thuongmai' && view === 'thegioi' && selF && W.tmCmd) W.tmCmd(S, 'pickPartner', selF); go(d.v); const n = $(`.dieuhuong [data-v=${d.v}]`); if (n) n.focus({ preventScroll: true }); }
    else if (d.bo) { selB = +d.bo; picking = false; if (view !== 'noicac') go('noicac', true); else { openD = small(); keepScroll(render); toDetail(); if (openD) mark(); } }
    else if (d.f) { selF = d.f; openD = small(); keepScroll(render); toDetail(); if (openD) mark(); }
    else if (d.range !== undefined) { range = +d.range; keepScroll(render); }
    else if (d.cmp) { cmp = d.cmp; keepScroll(render); }
    else if (d.von !== undefined) after(W.minCmd(S, selB, 'von', +d.von));
    else if (d.thay) { picking = false; after(W.minCmd(S, selB, 'thay', d.thay)); }
    else if (d.od) after(W.doOrder(S, selB, +d.od));
    else if (d.coop) after(W.coop(S, selF, d.coop));
    else if (d.pa) { const [u, i] = d.pa.split('|'), r = W.resolve(S, u, +i); if (r) { results = [r]; save(); render(); $('.ketqua').scrollIntoView({ block: 'center' }); } }
    else if (d.hs) { selD = d.hs; results = []; keepScroll(render); const n = $(`[data-hs="${d.hs}"]`); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    else if (d.giao) { const r = W.delegate(S, d.giao); if (r) { results = [r]; save(); render(); $('.ketqua').scrollIntoView({ block: 'center' }); } }
    else if (d.rut) { selD = d.rut; results = []; after(W.pull(S, d.rut)); }
    else if (d.tt) after(W.setFocus(S, d.tt));
    else if (d.cc) after(W.reform(S, d.cc));
    else if (d.act) after(W.doAction(S, d.act));
    else if (d.qs) {
      const [fn, ...a] = d.qs.split('|'); if (fn === 'hoi') { show(W.uiHoi(S, ...a)); return; }
      hide(); tren = ['warAct', 'setThe', 'declare', 'danh'].includes(fn); const r = W[fn](S, ...a); if (fn === 'declare' && r && r.ok) { openD = false; after(r); scrollTo(0, 0); } else after(r);
      if (fn === 'chonVk') { const n = $('.vukhi [aria-pressed=true]'); if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', inline: 'center' }); } }
    }
    else if (d.spd !== undefined) { if (S) { S.speed = +d.spd; save(); keepScroll(render); } }
    else if (d.tm) { const [fn, ...a] = d.tm.split('|'), r = W.tmCmd(S, fn, ...a); if (fn === 'pickGood') keepScroll(render); else after(r); }
    else if (d.duan) after(W.startProject(S, d.duan));
    else if (d.ng) { const [f, k] = d.ng.split('|'); after(W.diplo(S, f, k)); }
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'mang') { coopR = e.target.value; keepScroll(render); $('#mang').focus({ preventScroll: true }); }
    else if (e.target.id === 'tm-good') { W.tmCmd(S, 'pickGood', e.target.value); keepScroll(render); }
    else if (e.target.id === 'tm-partner') { W.tmCmd(S, 'pickPartner', e.target.value); keepScroll(render); }
  });
  document.addEventListener('input', e => {
    const tk = e.target.dataset.tmtar;
    if (tk) { const v = +e.target.value; e.target.previousElementSibling.textContent = `${v}%`; if (S) { W.setTariff(S, tk, v); save(); tickUI(); } return; }
    const dk = e.target.dataset.db;
    if (dk && draft && draft.defBud) {
      const v = +e.target.value; draft.defBud[dk] = v; const g = S.gdpNom || 500;
      e.target.previousElementSibling.textContent = `${f1(v)}% (${f1(v / 100 * g)}t)`;
      const tot = Math.round(Object.values(draft.defBud).reduce((a, b) => a + b, 0) * 100) / 100;
      draft.sp.qp = Math.max(W.SPEND.qp[1], Math.min(W.SPEND.qp[2], tot));
      const spIn = document.querySelector('[data-d="sp.qp"]');
      if (spIn) { spIn.value = draft.sp.qp; spIn.previousElementSibling.textContent = `${f1(draft.sp.qp)}% (${f1(draft.sp.qp / 100 * g)}t)`; }
      $('#tong').innerHTML = budget(); return;
    }
    const k = e.target.dataset.d; if (!k || !draft) return; const v = +e.target.value, g = S.gdpNom || 500;
    if (k === 'rate') draft.rate = v; else { const [a, b] = k.split('.'); draft[a][b] = v; }
    e.target.previousElementSibling.textContent = f1(v) + (k.startsWith('sp') ? `% (${f1(v / 100 * g)}t)` : '%');
    if (k === 'sp.qp' && draft.defBud && W.syncDefBud) {
      W.syncDefBud({ defBud: draft.defBud }, v);
      for (const x in draft.defBud) {
        const el = document.querySelector(`[data-db="${x}"]`);
        if (el) { el.value = draft.defBud[x]; el.previousElementSibling.textContent = `${f1(draft.defBud[x])}% (${f1(draft.defBud[x] / 100 * g)}t)`; }
      }
    }
    $('#tong').innerHTML = budget();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) hide();
    else if (e.code === 'Space' && S && !S.over && modal.hidden && !/INPUT|SELECT|TEXTAREA|BUTTON/.test((document.activeElement || {}).tagName)) {
      e.preventDefault(); S.speed = S.speed ? 0 : 1; save(); keepScroll(render);
    }
  });
  modal.addEventListener('click', e => { if (e.target === modal && modal.querySelector('.thembang')) hide(); });
  start();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { /* không có thì chỉ mất chế độ ngoại tuyến */ });
})();
