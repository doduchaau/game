// Chạy: node game/tests/run.js [số ván]. Kiểm tra nội dung, tính nhất quán, độ đa dạng và cân bằng.
const path = require('path'), js = f => require(path.join(__dirname, '../js', f));
['countries', 'bonganh', 'thamquyen', 'engine', 'ngansach', 'thuongmai', 'quansu', 'tancong', 'thoigian', 'content-trongnuoc', 'content-bonganh', 'content-quocgia', 'content-quocsach', 'content-daisu', 'content-nuocngoai', 'content-chientranh', 'content-quansu', 'content-bovoibo', 'content-chuoi'].forEach(f => js(f + '.js'));
const W = globalThis.WLS, N = +process.argv[2] || 300, errs = [...W.parseErrors], lib = Object.values(W.lib);
const bad = m => errs.push(m), D = { n: 0, ok: 0 }; // D: thống kê lệnh tấn công
// 1. Nội dung
const NAMES = new Set(['A', 'N', 'Q', 'G', 'QH', 'P', 'C', 'X', 'K', 'F', 'F2', 'FX', 'FK', 'L', 'PER', 'VK', 'MT', 'B1', 'B2']), tags = new Set(), used = new Set(), queued = new Set();
for (const s of lib) {
  if (!W.DOMAINS[s.dom]) bad(`${s.id}: lĩnh vực ${s.dom}`);
  if (!W.TYPES[s.type]) bad(`${s.id}: kiểu ${s.type}`);
  if (!'+-0'.includes(s.tone)) bad(`${s.id}: sắc thái ${s.tone}`);
  if (!W.ROLES[W.roleOf(s)]) bad(`${s.id}: mảng bộ ngành ${s.bo}`);
  if (s.chuoi) {
    if (s.chang === 1 && (!s.tenChuoi || !s.sau || s.opts.length !== 3)) bad(`${s.id}: chặng 1 sai cấu trúc`);
    if (s.chang === 2 && (!s.mo || s.mo.length !== 3 || !s.sau || s.opts.length !== 3)) bad(`${s.id}: chặng 2 sai cấu trúc`);
    if (s.chang === 3 && (!s.mo || s.mo.length !== 3 || !s.sau || s.opts.length !== 2 || !s.optsC1 || s.optsC1.length !== 3)) bad(`${s.id}: chặng 3 sai cấu trúc`);
    if (s.chang === 4 && (!s.mo || s.mo.length !== 3 || s.sau || s.opts.length !== 3 || !s.ket || s.ket.length !== 3)) bad(`${s.id}: chặng 4 sai cấu trúc`);
  } else if (s.opts.length !== 3) bad(`${s.id}: ${s.opts.length} phương án`);
  if (s.vs) { const r = W.roleOf(s); if (!W.ROLES[s.vs] || s.vs === r) bad(`${s.id}: bộ thứ hai ${s.vs}`); if (!s.noiA || !s.noiB) bad(`${s.id}: thiếu lý lẽ của một bên`);
    const n = W.countries.filter(c => W.leadMin(c.id, r) !== W.leadMin(c.id, s.vs)).length; if (n < 10) bad(`${s.id}: chỉ ${n} nước có hai bộ riêng`);
    if (W.levelOf(s) !== 'qg') bad(`${s.id}: việc hai bộ phải lên bàn người đứng đầu`);
  } else if (/\{B[12]\}/.test(JSON.stringify(s))) bad(`${s.id}: {B1}, {B2} chỉ dùng khi có vs:`);
  if (s.own && !W.country(s.own)) bad(`${s.id}: nước ${s.own}`);
  const txt = JSON.stringify(s);
  for (const m of txt.matchAll(/\{(\w+)\}/g)) if (!NAMES.has(m[1])) bad(`${s.id}: biến {${m[1]}}`);
  if (/\{C\}/.test(txt) !== s.causes.length > 0) bad(`${s.id}: {C} và danh sách nguyên nhân không khớp`);
  for (const o of [...s.opts, ...(s.optsC1 || []), ...(s.ket || [])]) for (const x of [o, o.fail].filter(Boolean)) {
    if (!x.res) bad(`${s.id}: thiếu kết quả`);
    for (const e of x.eff) { if (e.k === '#') tags.add(e.tag); else if (e.k === '>') queued.add(e.id); else if (!W.KEYS.includes(e.k)) bad(`${s.id}: hiệu ứng ${e.k}`); }
  }
  for (const c of s.conds) if (c[0] === '#') used.add(c.slice(1));
}
for (const q of queued) if (!W.lib[q]) bad('Tình huống nối tiếp không tồn tại: ' + q);
for (const t of used) if (!tags.has(t)) bad('Dấu vết không bao giờ được tạo: ' + t);
for (const t of tags) if (!used.has(t)) bad('Dấu vết không dẫn tới đâu: ' + t);
for (const s of lib) if (s.conds.includes('q') && !queued.has(s.id) && !['tin_don', 'sau_daochinh', 'ct_thangtran', 'ct_hoaca', 'ct_thuatran', 'ct_danthuong', 'ct_sauhatnhan'].includes(s.id)) bad('Không bao giờ xuất hiện: ' + s.id);

// 1b. Bộ ngành: mỗi nước đủ mọi mảng, cơ quan nào cũng có việc để chỉ đạo, chỉ thị đúng cú pháp
for (const c of W.countries) {
  for (const nb of W.BORDERS[c.id]) if (!W.hasBorder(nb, c.id)) bad(`Biên giới không đối xứng: ${c.id}-${nb}`);
  const M = W.MIN[c.id] || []; if (M.length < 9) bad(`${c.id}: thiếu danh sách bộ`);
  for (const r in W.ROLES) if (W.leadMin(c.id, r) < 0) bad(`${c.id}: không có cơ quan phụ trách mảng ${r}`);
  if (new Set(M.map(m => m.name)).size !== M.length) bad(`${c.id}: trùng tên cơ quan`);
  M.forEach((m, i) => { for (const r of m.roles) if (!W.ROLES[r]) bad(`${c.id}: mảng lạ ${r}`); if (!W.ordersFor(c.id, i).length) bad(`${c.id}: ${m.name} không có chỉ thị`); });
  if (W.ORDERS.filter(o => o.own === c.id).length < 2) bad(`${c.id}: thiếu chỉ thị riêng`);
}
for (const o of W.ORDERS) { if (!o.kw && !W.ROLES[o.role]) bad('Chỉ thị sai mảng: ' + o.name); if (o.kw && !Object.values(W.MIN).flat().some(m => o.kw.test(m.name))) bad('Chỉ thị không cơ quan nào nhận: ' + o.name);
  for (const t of o.eff.split(' ')) { const m = t.match(/^([a-z]+)[+-]\d+(~\d+)?$/); if (!m || !W.KEYS.includes(m[1]) || m[1].startsWith('rel')) bad(`Chỉ thị ${o.name}: hiệu ứng ${t}`); } }
for (const id of W.BO_LEVEL) if (!W.lib[id]) bad('Thẩm quyền: không có tình huống ' + id);
for (const k in W.FOCUS) for (const r of W.FOCUS[k][1]) if (!W.ROLES[r]) bad('Trọng tâm sai mảng ' + r);
for (const k in W.REFORMS) { W.reformHints(k); if (!W.ROLES[W.REFORMS[k].role]) bad('Cải cách sai mảng ' + k); for (const t of W.REFORMS[k].eff.split(' ')) { const m = t.match(/^([a-z]+)[+-]\d+(~\d+)?$/); if (!m || !W.KEYS.includes(m[1])) bad('Cải cách sai hiệu ứng ' + t); } }
for (const id in W.ROLE_BY_ID) if (!W.lib[id]) bad('Gắn bộ cho tình huống không tồn tại: ' + id);

// 2. Chơi tự động
const ids = W.countries.map(c => c.id), gv = Object.keys(W.govs), st = Object.keys(W.starts);
const pickF = (S, rnd) => Object.keys(S.world)[Math.floor(rnd() * Object.keys(S.world).length)];
const score = W.score;
function play(i, bot, cap = 360) {
  const S = W.newGame({ name: 'Thử', address: 'Ngài', country: ids[i % ids.length], gov: gv[i % 3], start: st[(i >> 2) % 4], seed: i * 7919 + 1 });
  const seen = {}, doms = {}, types = {}, F = {}; let n = 0, r = i + 1; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
  const note = () => { for (const d of S.desk) if (W.lib[d.id].vs) { S.bb = (S.bb || 0) + 1; if (!(d.b2 >= 0) || d.b2 === d.b || d.noi.length !== 2 || /[{}]|undefined/.test(d.noi.join())) bad('Hồ sơ hai bộ sai: ' + d.id); } S.nd = (S.nd || 0) + S.desk.length; S.nb = (S.nb || 0) + S.brief.length; for (const d of S.desk) if (W.levelOf(W.lib[d.id]) !== 'qg') bad('Việc cấp bộ lọt lên bàn: ' + d.id); for (const d of S.brief) if (W.levelOf(W.lib[d.id]) !== 'bo' || !(d.plan >= 0)) bad('Việc quốc gia bị giao cho bộ: ' + d.id); for (const d of [...S.desk, ...S.brief]) { const s = W.lib[d.id]; n++; seen[d.id] = (seen[d.id] || 0) + 1; doms[s.dom] = (doms[s.dom] || 0) + 1; types[s.type] = (types[s.type] || 0) + 1; if (d.F) F[d.F] = 1;
    if (S.m < 48) (S.t48 = S.t48 || {})[d.id] = (S.t48[d.id] || 0) + 1;
    if (/[{}\[\]]|undefined/.test(d.title + d.text + d.opts.join())) bad('Văn bản lỗi: ' + d.id + ' ' + d.text);
    if (s.conds.includes('border') && !W.hasBorder(S.country, d.F)) bad('Sai biên giới: ' + d.id + ' ' + S.country + '-' + d.F);
    if (s.conds.includes('hasborder') && !W.hasBorder(S.country)) bad('Sai cửa khẩu bộ: ' + d.id + ' ' + S.country);
    if (s.conds.includes('nearb') && d.F && d.F2 && !(W.country(d.F2).region === W.country(d.F).region || W.country(d.F2).region === W.country(S.country).region || W.hasBorder(d.F, d.F2) || W.hasBorder(S.country, d.F2))) bad('Sai vùng F2: ' + d.id);
    if (['ct_doilap', 'ds_thatbaibophieu'].includes(d.id) && (['vn', 'cn'].includes(S.country) || S.gov === 'coll')) bad('Sai thể chế: ' + d.id);
    if (['ch_thudo1', 'ch_dap1', 'ch_mo1', 'ch_tau1'].includes(d.id) && S.country === 'sg') bad('Sai quy mô sg: ' + d.id);
    if (d.id === 'ng_bauban' && ['vn', 'cn'].includes(d.F)) bad('Sai bầu cử F: ' + d.id + ' ' + d.F); }
    for (const [ck, ch] of Object.entries(S.chuoi || {})) if (!ch.xong && !ch.huy && !S.queue.some(q => q.id === ch.nextId) && !S.desk.some(d => d.id === ch.nextId)) bad('Chuỗi bị đứt: ' + ck); };
  note();
  while (!S.over && S.m < cap) {
    for (const d of S.desk) { const y = W.advice(S, d).find(a => a.b === d.b); if (y && y.yes !== d.plan) bad('Bộ trưởng tự mâu thuẫn: ' + d.id); }
    for (const d of [...S.desk]) {
      const o = W.optsOf(W.lib[d.id], d); let k = Math.floor(rnd() * 3);
      if (bot === 'kheo') k = o.map(score).reduce((b, x, j, a) => x > a[b] ? j : b, 0);
      if (bot === 'bo') continue;
      if (bot === 'giao' || (bot === 'ngau' && rnd() < .25)) { const s0 = S.slots, r = W.delegate(S, d.uid); if (!r || S.slots !== s0 || S.desk.includes(d) || /[{}\[\]]|undefined|NaN/.test(r.text + (r.ket || ''))) bad('Giao bộ trưởng lỗi ' + d.id); continue; }
      const res = W.resolve(S, d.uid, k); if (res && /[{}\[\]]|undefined/.test(res.text + (res.ket || ''))) bad('Kết quả lỗi: ' + d.id + ' ' + res.text);
    }
    if (bot === 'kheo') {
      if (S.inf > 8) W.doAction(S, 'thatchat'); if (S.qd < 55) W.doAction(S, 'quandoi'); if (S.tn > 35) W.doAction(S, 'chongtn'); W.doAction(S, 'phatbieu');
      if (S.def > 4 && S.m % 4 === 0) W.setPolicy(S, { td: Math.min(16, S.tax.td + 1) }, {}); if (S.def < 2 && S.m % 6 === 0) W.setPolicy(S, {}, { as: S.sp.as + .5, yt: S.sp.yt + .3 });
    }
    if (bot === 'kheo' || bot === 'ngau') { // trọng tâm, cải cách, rút việc lên bàn
      const fk = Object.keys(W.FOCUS); if (S.m % 12 === 1) W.setFocus(S, bot === 'kheo' ? 'trongsach' : fk[Math.floor(rnd() * fk.length)]);
      const rk = Object.keys(W.REFORMS).filter(k => S.reforms[k] === undefined), k = rk[Math.floor(rnd() * rk.length)];
      if (k && S.vc > 45) { const r = W.reform(S, k); if (r && /undefined|NaN/.test(r.t)) bad('Cải cách lỗi ' + r.t); }
      if (bot === 'ngau' && S.m % 6 === 2 && S.brief[0]) { const d = S.brief[0], n0 = S.desk.length; if (W.pull(S, d.uid)) { if (S.desk.length !== n0 + 1 || !W.why(S, d)) bad('Rút việc lỗi'); W.resolve(S, d.uid, 0); if (S.desk.includes(d) && S.slots) bad('Việc rút lên không quyết được'); } }
    }
    if (bot !== 'bo' && bot !== 'in') { // dùng quyền với các bộ
      const i = Math.floor(rnd() * S.min.length), L = W.ordersFor(S.country, i), weak = S.min.reduce((b, m, j) => m.cap < S.min[b].cap ? j : b, 0);
      if (S.vc > 25) { const r = W.doOrder(S, i, L[Math.floor(rnd() * L.length)].id); if (r && /undefined|NaN/.test(r.t)) bad('Chỉ thị lỗi ' + r.t); }
      if (bot === 'kheo' && S.vc > 40 && S.min[weak].cap < 40) W.minCmd(S, weak, 'thay', S.min[weak].cand.find(t => t === 'kythi' || t === 'caicach') || S.min[weak].cand[0]);
      if (bot === 'ngau' && S.m % 7 === 0) { W.minCmd(S, i, 'tra'); W.minCmd(S, i, 'von', S.m % 3 - 1); }
    }
    for (const m of S.min) for (const k of ['cap', 'tn', 'mor', 'loyal']) if (!(m[k] >= 0 && m[k] <= 100)) bad(`Bộ có ${k} = ${m[k]}`);
    if (bot === 'ngau' && S.m % 5 === 0) { const f = pickF(S, rnd); W.diplo(S, f, 'tham'); W.diplo(S, f, 'thuongmai'); const r = W.coop(S, pickF(S, rnd), Object.keys(W.ROLES)[Math.floor(rnd() * 18)]); if (r && /undefined/.test(r)) bad('Hợp tác lỗi ' + r); }
    if (bot === 'in') W.doAction(S, 'intien');
    if (bot === 'in') W.setPolicy(S, {}, { as: Math.min(18, S.sp.as + 1) });
    if (bot === 'hatnhan' && S.m === 6) for (const k of Object.keys(W.VUKHI)) S.vk[k] = { st: 'xong' }; // có sẵn mọi vũ khí để thử nhóm hạt nhân
    if (bot === 'ngau' || bot === 'chien' || bot === 'hatnhan') { // quân sự
      const R = [], br = Object.keys(W.ARMS), vk = Object.keys(W.VUKHI), any = a => a[Math.floor(rnd() * a.length)], f = pickF(S, rnd), war = bot === 'chien' || (bot === 'hatnhan' && S.m % 40 > 18);
      if (S.m % (war ? 3 : 14) === 1) R.push(W.buy(S, any(br), rnd() < .5 ? 'noi' : W.sellers(S)[0] || 'noi')); if (S.m % 5 === 0 || war) R.push(W.vkStart(S, any(vk)));
      for (const k in S.vk) if (S.vk[k].st === 'cho') R.push(W.vkTest(S, k)); else if (S.vk[k].st === 'xong' && rnd() < .1) R.push(W.vkSell(S, k, W.exportTo(S)[0]));
      if (S.m % 9 === 0) R.push(W.diploMil(S, Object.keys(S.world).sort((a, b) => S.world[b].rel - S.world[a].rel)[0], 'minh'));
      if (war && !S.war) { const g = Object.keys(S.world).filter(x => !S.minh.includes(x)).sort((a, b) => S.world[b].cang * 2 - W.foePower(S, b) - S.world[a].cang * 2 + W.foePower(S, a))[0]; if (W.canWar(S, g)) R.push(W.declare(S, g)); else R.push(W.diploMil(S, g, 'toihau')); }
      if (S.war) { W.setThe(S, any(Object.keys(W.THE))); R.push(W.warAct(S, any(Object.keys(W.WARACT))));
        if (S.war) for (const k of W.coVuKhi(S)) for (const t in W.mucTieu(k)) { const c = W.coVan(S, k, t); if (/undefined|NaN/.test(c[1])) bad('Cố vấn lỗi ' + k + t); if (!W.DANH[k].hn) { const p = W.uocTrung(S, k, t); if (!(p >= 5 && p <= 95)) bad('Ước tính hỏng ' + k + t); } }
        const x = S.war && W.deXuat(S); if (x) { if (W.coVan(S, x.k, x.t)[0] === true || W.ruiRoDan(S, x.k, x.t) >= 50 || W.uocTrung(S, x.k, x.t) < 35) { const r = W.danh(S, x.k, x.t); R.push(r); if (r) { D.n++; D.ok += r.ok; D[x.t] = (D[x.t] || 0) + 1; } } else bad('Đề xuất trái lời cố vấn'); }
        if (S.war && W.rande(S) && rnd() < .15) { const r = W.danh(S, 'rande', any(Object.keys(W.HATNHAN))); R.push(r); if (r) D.hn = (D.hn || 0) + 1; } }
      for (const r of R.filter(Boolean)) if (/undefined|NaN|[{}]/.test(r.t)) bad('Quân sự lỗi ' + r.t);
      for (const k in S.mil.luc) if (!(S.mil.luc[k] >= 0 && S.mil.luc[k] <= 100)) bad('Lực lượng hỏng ' + k); if (!(W.power(S) >= 0) || S.slots < 0 || S.vc < 0) bad('Sức mạnh, lịch hoặc vốn hỏng');
    }
    if (S.war) { S.nw = (S.nw || 0) + 1; for (const d of [...S.desk, ...S.brief]) if (W.lib[d.id].conds.includes('war') ? d.F && d.F !== S.war.f : d.F === S.war.f || d.F2 === S.war.f) bad('Hồ sơ lạc chiến tuyến: ' + d.id); }
    if ((bot === 'ngau' || bot === 'kheo') && S.m % 6 === 2) {
      const fT = pickF(S, rnd), gk = Object.keys(W.GOODS)[S.m % 6];
      const tr = W.tradeSpot(S, fT, gk, S.stock[gk] < 45 ? 'buy' : 'sell', 5);
      if (tr && /undefined|NaN/.test(tr.t)) bad('Thương mại lỗi ' + tr.t);
      if (bot === 'ngau' && S.m === 4) { const db = W.setDefBud(S, { duytri: 1.4, muasam: .5, nc: .3, tacchien: .3 }); if (!db || !db.ok) bad('Phân bổ quốc phòng lỗi'); }
    }
    W.endMonth(S); note();
    for (const k of ['inf', 'gro', 'une', 'debt', 'tin', 'qd', 'coup', 'rate', 'vc', 'gdpNom', 'cash', 'fx']) if (!Number.isFinite(S[k])) { bad(`Số hỏng ${k} tháng ${S.m}`); return null; }
    if (S.cash < -1e-9 || S.fx < -1e-9) bad(`Ngân khố/ngoại hối âm ở tháng ${S.m}`);
    const dbSum = Object.values(S.defBud).reduce((a, b) => a + b, 0); if (Math.abs(dbSum - S.sp.qp) > .02) bad(`Tổng tiểu mục QP lệch: ${dbSum} vs ${S.sp.qp}`);
    const f = { ...S }; W.fiscal(f); if (Math.abs(f.def - (f.spend + f.intr - f.rev)) > 1e-9) bad('Ngân sách lệch');
  }
  return { S, n, seen, doms, types, F };
}
const q = (a, p) => a.slice().sort((x, y) => x - y)[Math.floor((a.length - 1) * p)], avg = a => a.reduce((x, y) => x + y, 0) / a.length;
const everywhere = {};
for (const [bot, name] of [['ngau', 'Chọn ngẫu nhiên'], ['bo', 'Bỏ mặc'], ['giao', 'Giao hết cho bộ trưởng'], ['kheo', 'Chơi khéo'], ['in', 'In tiền liên tục'], ['chien', 'Hiếu chiến'], ['hatnhan', 'Hiếu chiến, sớm có hạt nhân']]) {
  const R = Array.from({ length: N }, (_, i) => play(i, bot)).filter(Boolean), m = R.map(x => x.S.m), end = k => R.filter(x => x.S.over && x.S.over.kind === k).length;
  console.log(`${name}: tháng kết thúc 10%/50%/90% = ${q(m, .1)}/${q(m, .5)}/${q(m, .9)}; lạm phát ${end('lamphat')}, đảo chính ${end('daochinh')}, còn chơi ở tháng 360: ${R.filter(x => !x.S.over).length}`);
  console.log(`  mỗi tháng: ${avg(R.map(x => x.S.nd / (x.S.m + 1))).toFixed(1)} việc quốc gia, ${avg(R.map(x => x.S.nb / (x.S.m + 1))).toFixed(1)} việc của bộ; cải cách xong TB ${avg(R.map(x => Object.keys(x.S.reforms).length)).toFixed(1)}`);
  const wars = R.flatMap(x => x.S.chien || []), kq = {}; for (const w of wars) kq[w.kq] = (kq[w.kq] || 0) + 1;
  console.log(`  chiến tranh: ${(wars.length / R.length).toFixed(2)} cuộc mỗi ván, TB ${wars.length ? avg(wars.map(w => w.het - w.m)).toFixed(0) : 0} tháng, ${JSON.stringify(kq)}; vũ khí làm chủ TB ${avg(R.map(x => Object.values(x.S.vk).filter(p => p.st === 'xong').length)).toFixed(1)}; việc chiến tranh mỗi ván ${avg(R.map(x => Object.keys(x.seen).filter(k => k.startsWith('ct_') && W.lib[k].conds.includes('war')).length)).toFixed(1)} loại`);
  for (const x of R) for (const k in x.seen) everywhere[k] = 1;
  if (bot !== 'in') {
    const L = R.filter(x => x.S.m >= 48);
    if (L.length) console.log(`  48 tháng đầu (${L.length} ván): số loại khác nhau ${q(L.map(x => Object.keys(x.S.t48).length), 0)}–${q(L.map(x => Object.keys(x.S.t48).length), 1)}, TB ${avg(L.map(x => Object.keys(x.S.t48).length)).toFixed(0)}/${avg(L.map(x => Object.values(x.S.t48).reduce((a, b) => a + b, 0))).toFixed(0)} hồ sơ; lặp nhiều nhất ${q(L.map(x => Math.max(...Object.values(x.S.t48))), 1)}; số nước gặp TB ${avg(L.map(x => Object.keys(x.F).length)).toFixed(1)}/${ids.length - 1}; lĩnh vực nặng nhất ${(Math.max(...L.map(x => Math.max(...Object.values(x.doms)) / x.n)) * 100).toFixed(0)}%`);
  }
}
for (const s of lib) if (!everywhere[s.id]) console.log('Chưa từng xuất hiện:', s.id, s.conds.join(' '));
// 3. Cùng hạt giống cho cùng kết quả; lưu và tải không đổi diễn biến
const a = play(5, 'ngau', 60), b = play(5, 'ngau', 60); if (JSON.stringify(a.S) !== JSON.stringify(b.S)) bad('Không tái lập được ván');
const c = W.newGame({ name: 'x', address: 'Ngài', country: 'jp', gov: 'pres', start: 'moinoi', seed: 9 }), d = JSON.parse(JSON.stringify(c));
for (let i = 0; i < 30; i++) { W.endMonth(c); W.endMonth(d); } if (JSON.stringify(c) !== JSON.stringify(d)) bad('Lưu/tải làm đổi diễn biến');
// Kiểm tra real-time 30 ngày === 1 tháng và buff GDP/tài chính Việt Nam +30%
const r1 = W.newGame({ name: 'rt', address: 'Ngài', country: 'de', gov: 'parl', start: 'moinoi', seed: 11 }), r2 = W.newGame({ name: 'rt', address: 'Ngài', country: 'de', gov: 'parl', start: 'moinoi', seed: 11 });
for (let day = 0; day < 30; day++) W.stepDay(r1);
W.endMonth(r2);
if (JSON.stringify(r1) !== JSON.stringify(r2)) bad('30 ngày real-time không khớp 1 tháng');
const vnG = W.newGame({ name: 'v', address: 'Ngài', country: 'vn', gov: 'coll', start: 'moinoi', seed: 7 }), jpG = W.newGame({ name: 'j', address: 'Ngài', country: 'jp', gov: 'parl', start: 'moinoi', seed: 7 });
if (Math.abs(vnG.gdpNom - Math.round(W.country('vn').gdp0 * 1.3 * 10) / 10) > .2) bad('GDP Việt Nam chưa buff +30%');
if (Math.abs(vnG.fx / vnG.gdpNom - .156) > .005 || Math.abs(jpG.fx / jpG.gdpNom - .12) > .005) bad('Tỷ lệ dự trữ ngoại hối VN/nước khác sai');
if (!(W.bondCmd(vnG, 'jp', 'vay', 2) || {}).ok && !/từ chối/.test((W.bondCmd(vnG, 'jp', 'vay', 2) || {}).t || '')) bad('bondCmd trả kết quả rỗng');
console.log('Lệnh tấn công của máy chơi thử:', JSON.stringify(D));
console.log(`Thẩm quyền: ${lib.filter(s => W.levelOf(s) === 'qg').length} việc tầm quốc gia, ${lib.filter(s => W.levelOf(s) === 'bo').length} việc cấp bộ`);
const own = lib.filter(s => s.own).length, ng = lib.filter(s => s.dom === 'ng').length, chainLinks = lib.filter(s => s.chuoi && s.sau).length;
console.log(`Nội dung: ${lib.length} tình huống = ${lib.length - own - ng} trong nước + ${own} riêng từng nước + ${ng} đối ngoại; ${lib.reduce((x, s) => x + s.opts.length + (s.optsC1 ? s.optsC1.length : 0), 0)} phương án; ${queued.size + used.size + chainLinks} mối nối hậu quả`);
const cover = Object.fromEntries(Object.keys(W.ROLES).map(r => [r, 0])); for (const s of lib) cover[W.roleOf(s)]++;
console.log(`Bộ ngành: ${Object.values(W.MIN).flat().length} cơ quan ở ${ids.length} nước, ${W.ORDERS.length} chỉ thị. Tình huống theo mảng: ${Object.entries(cover).sort((a, b) => a[1] - b[1]).map(([r, n]) => `${W.ROLES[r][0]} ${n}`).join('; ')}`);
console.log(errs.length ? 'LỖI:\n' + [...new Set(errs)].slice(0, 40).join('\n') : 'Không có lỗi.'); process.exitCode = errs.length ? 1 : 0;
