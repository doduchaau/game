// Engine: mọi con số và diễn biến. Không phụ thuộc giao diện, chạy được trong Node để kiểm thử.
(function (root) {
  const W = root.WLS = root.WLS || {};
  const clamp = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));
  const pos = x => Math.max(0, x);
  const GROUPS = { ld: 'Người lao động', tl: 'Trung lưu', dn: 'Doanh nghiệp', nd: 'Nông dân', tr: 'Người trẻ', gi: 'Người già' };
  const GW = { ld: .26, tl: .24, dn: .08, nd: .14, tr: .14, gi: .14 };
  const DOMAINS = { kt: 'Kinh tế', ns: 'Ngân sách', yt: 'Y tế', gd: 'Giáo dục', xh: 'Xã hội', ht: 'Hạ tầng', mt: 'Môi trường',
    cn: 'Công nghệ', ct: 'Chính trị', tp: 'Tư pháp', ng: 'Đối ngoại', an: 'An ninh', vh: 'Văn hóa' };
  const TYPES = { qs: 'Quyết sách', lp: 'Vận động lập pháp', dp: 'Đàm phán', kh: 'Khủng hoảng', nh: 'Nhân sự', dr: 'Dự án',
    dt: 'Điều tra', tt: 'Truyền thông', cd: 'Thị sát, công du', hg: 'Hòa giải', ch: 'Cơ hội', lt: 'Lương tâm' };
  const TAXES = { tn: ['Thuế thu nhập', 5, 45], dn: ['Thuế doanh nghiệp', 5, 45], td: ['Thuế tiêu dùng', 2, 25] };
  const SPEND = { qp: ['Quốc phòng', .5, 8], yt: ['Y tế', 2, 12], gd: ['Giáo dục', 2, 12], ht: ['Hạ tầng', 1, 12],
    as: ['An sinh', 3, 18], nc: ['Nghiên cứu', 0, 5], hc: ['Bộ máy', 1.5, 6] };
  const PROJECTS = {
    duongsat: ['Đường sắt trục chính', .5, 36, 'gro+9 ld+4 une-4', 'Nối các vùng kinh tế. Tốn kém và lâu.'],
    dien: ['Lưới điện thế hệ mới', .4, 24, 'gro+6 mt+6 inf-4', 'Giảm chi phí năng lượng lâu dài.'],
    benhvien: ['Mạng bệnh viện tuyến xa', .35, 24, 'gi+7 nd+7 tin+4', 'Đưa y tế đến vùng xa.'],
    nhao: ['Một triệu căn nhà vừa túi tiền', .5, 30, 'tr+8 ld+6 inf-3', 'Hạ nhiệt giá nhà.'],
    truong: ['Đổi mới trường học', .3, 36, 'gro+7 tr+7 tl+4', 'Kết quả đến chậm nhưng bền.'],
    bandan: ['Trung tâm công nghệ quốc gia', .45, 42, 'gro+12 dn+6 tr+4', 'Đặt cược vào tương lai.'],
    rung: ['Phục hồi rừng và sông', .2, 30, 'mt+16 nd+4 tr+4', 'Trả lại không khí và nguồn nước.'],
    chinhphuso: ['Chính phủ số', .2, 18, 'thn-10 tin+4 gro+3', 'Bớt giấy tờ, bớt phong bì.'],
    cang: ['Cảng và kho vận', .4, 30, 'gro+8 dn+6', 'Tăng năng lực xuất khẩu.'],
    luongthuc: ['Kho dự trữ lương thực', .2, 15, 'inf-7 nd+5 tin+2', 'Đệm chống sốc giá.'],
  };

  // ---------- Nội dung ----------
  W.lib = {}; W.parseErrors = [];
  function parseEff(s) {
    const out = [];
    for (const t of s.trim().split(/\s+/).filter(Boolean)) {
      let m;
      if ((m = t.match(/^([a-z]+)([+-]\d+)(?:~(\d+))?$/))) out.push({ k: m[1], v: +m[2], d: +(m[3] || 0) });
      else if ((m = t.match(/^#(\w+)$/))) out.push({ k: '#', tag: m[1] });
      else if ((m = t.match(/^>(\w+)@(\d+)$/))) out.push({ k: '>', id: m[1], d: +m[2] });
      else if (t !== '0') W.parseErrors.push('Hiệu ứng lạ: ' + t);
    }
    return out;
  }
  // Cú pháp nội dung: xem docs/07-he-thong-tinh-huong.md
  W.addContent = function (text) {
    for (const block of text.trim().split(/\n\s*\n/)) {
      const L = block.trim().split('\n').map(x => x.trim());
      const [id, dom, type, tone, ...rest] = L[0].slice(1).split(/\s+/);
      const own = rest.filter(x => x.startsWith('own:')).map(x => x.slice(4))[0];
      const bo = rest.filter(x => x.startsWith('bo:')).map(x => x.slice(3))[0];
      const cap = rest.filter(x => x.startsWith('cap:')).map(x => x.slice(4))[0], cq = rest.filter(x => x.startsWith('cq:')).map(x => x.slice(3).replace(/_/g, ' '))[0];
      const sau = rest.filter(x => x.startsWith('sau:')).map(x => +x.slice(4))[0], cm = id.match(/^ch_([a-z]+)([1-4])$/);
      const s = { id, dom, type, tone, own, bo, cap, cq, sau, chuoi: cm && cm[1], chang: cm && +cm[2], vs: rest.filter(x => x.startsWith('vs:')).map(x => x.slice(3))[0], conds: rest.filter(x => !/^(own|bo|cap|cq|vs|sau):/.test(x)), title: L[1], text: '', causes: [], opts: [] };
      let lastOpt = null;
      for (const l of L.slice(2)) {
        if (!s.text) {
          if (l.startsWith('N:')) s.tenChuoi = l.slice(2).trim();
          else if (/^[123]:/.test(l)) (s.mo = s.mo || [])[+l[0] - 1] = l.slice(2).trim();
          else s.text = l;
          continue;
        }
        if (s.vs && /^[AB]:/.test(l)) s['noi' + l[0]] = l.slice(2).trim();
        else if (l.startsWith('C:')) s.causes = l.slice(2).split(';').map(x => x.trim());
        else if (l.startsWith('-- ')) {
          const p = l.slice(3).split('|').map(x => x.trim());
          if (lastOpt) lastOpt.fail = { p: +p[0], eff: parseEff(p[1]), res: p[2] }; else W.parseErrors.push(id + ': dòng lạ ' + l);
        } else if (l.startsWith('- ')) {
          const p = l.slice(2).split('|').map(x => x.trim());
          s.opts.push(lastOpt = { label: p[0], eff: parseEff(p[1] || ''), res: p[2] });
        } else if (/^-[123]\s/.test(l)) {
          const p = l.slice(3).split('|').map(x => x.trim());
          (s.optsC1 = s.optsC1 || [])[+l[1] - 1] = lastOpt = { label: p[0], eff: parseEff(p[1] || ''), res: p[2] };
        } else if (/^=[123]\s/.test(l)) {
          const p = l.slice(3).split('|').map(x => x.trim());
          (s.ket = s.ket || [])[+l[1] - 1] = { eff: parseEff(p[0] || ''), res: p[1] };
        } else W.parseErrors.push(id + ': dòng lạ ' + l);
      }
      if (cq) { const m = own && W.MIN[own].find(y => y.name === cq); if (m) s.bo = bo || m.roles[0]; else W.parseErrors.push(`${id}: không có cơ quan "${cq}"`); }
      // Bộ với bộ: phương án 1 nghiêng về bên thứ nhất, 2 về bên thứ hai, 3 không bên nào, trừ khi ghi rõ ba±N, bb±N
      if (s.vs) s.opts.forEach((o, i) => { const g = k => { const e = o.eff.find(e => e.k === k); return e ? e.v : undefined; };
        o.bo = [g('ba') ?? [6, -6, 0][i], g('bb') ?? [-6, 6, 0][i]]; o.eff = o.eff.filter(e => e.k !== 'ba' && e.k !== 'bb'); });
      if (W.lib[id]) W.parseErrors.push('Trùng id ' + id);
      s.foreign = /\{(F|L|FX|FK|PER)\}/.test(block); s.foreign2 = /\{F2\}/.test(block);
      W.lib[id] = s;
    }
  };

  // ---------- Ngẫu nhiên có hạt giống, lưu trong ván ----------
  function rnd(S) {
    let t = S.rng = (S.rng + 0x6D2B79F5) | 0;
    t = Math.imul(t ^ t >>> 15, 1 | t); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  const pick = (S, a) => a[Math.floor(rnd(S) * a.length)];
  function wpick(S, arr, w) {
    let sum = 0; const ws = arr.map(x => { const v = w(x); sum += v; return v; });
    let r = rnd(S) * sum;
    for (let i = 0; i < arr.length; i++) if ((r -= ws[i]) <= 0) return arr[i];
    return arr[arr.length - 1];
  }

  // ---------- Bộ ngành ----------
  const TR = () => Object.keys(W.MTRAITS);
  const cands = (S, not) => { const a = TR().filter(t => t !== not), out = []; while (out.length < 3) out.push(a.splice(Math.floor(rnd(S) * a.length), 1)[0]); return out; };
  function initMin(S, corrupt) {
    S.min = W.MIN[S.country].map(() => { const tr = pick(S, TR()), T = W.MTRAITS[tr];
      return { cap: clamp(50 + T.cap * .7 + (rnd(S) - .5) * 26), tn: clamp(corrupt + T.tn + (rnd(S) - .5) * 24), mor: 45 + rnd(S) * 20, loyal: clamp(55 + T.loyal * .8 + (rnd(S) - .5) * 14), tr, since: 0, fund: 0, cand: cands(S, tr), cd: {}, log: [] }; });
  }
  // Chất lượng của một mảng so với mức trung bình, -1..1. Đầu mối nặng gấp đôi.
  const q = (S, role) => { let s = 0, n = 0; W.MIN[S.country].forEach((m, i) => { if (m.roles.includes(role)) { const w = n ? 1 : 2; s += w * (S.min[i].cap - 52) / 50; n += w; } }); return n ? s / n : 0; };
  W.minOfRole = (S, role) => W.leadMin(S.country, role);
  const mlog = (S, i, t) => { if (i >= 0) { S.min[i].log.unshift({ m: S.m, t }); if (S.min[i].log.length > 8) S.min[i].log.pop(); } };
  const newMinister = (S, i, tr) => { const m = S.min[i]; Object.assign(m, { tr, since: S.m, loyal: clamp(62 + W.MTRAITS[tr].loyal * .6), mor: clamp(m.mor - 6), cap: clamp(m.cap - 3), cand: cands(S, tr) }); };
  // Trọng tâm quốc gia kéo năng lực của mảng được chọn lên, các mảng khác nhường người và tiền
  const focusLift = (S, i) => !S.focus ? 0 : W.MIN[S.country][i].roles.some(r => W.FOCUS[S.focus.k][1].includes(r)) ? 11 : -2;
  W.setFocus = function (S, k) {
    if (S.over || !W.FOCUS[k] || S.slots < 1 || S.vc < 5 || (S.focus && (S.focus.k === k || S.focus.m + 12 > S.m))) return null;
    S.slots--; S.vc -= 5; S.focus = { k, m: S.m }; const t = `Trọng tâm quốc gia: ${W.FOCUS[k][0]}.`; addLog(S, t); return t;
  };
  // Cải cách lớn: qua được Quốc hội (hoặc ban lãnh đạo) rồi mới có hiệu lực
  W.reformCost = S => S.gov === 'coll' ? 20 : 12;
  W.reformChance = (S, k) => { const r = W.REFORMS[k], i = W.leadMin(S.country, r.role); return clamp((S.gov === 'coll' ? S.qh + 22 : S.gov === 'parl' ? S.qh + 16 : S.qh + 8) + (S.min[i].cap - 50) * .3 + (W.approval(S) - 50) * .4 - r.kho * .8, 4, 95); };
  W.reform = function (S, k) {
    const r = W.REFORMS[k]; if (S.over || !r || S.slots < 1 || S.vc < W.reformCost(S) || S.reforms[k] !== undefined || (S.cd['cc' + k] || 0) > S.m || (S.cd.caicach || 0) > S.m) return null;
    const ok = rnd(S) * 100 < W.reformChance(S, k), before = keyStats(S); S.slots--; S.cd.caicach = S.m + 4;
    if (ok) { S.vc -= W.reformCost(S); S.reforms[k] = S.m; act(S, r.eff); } else { S.vc -= W.reformCost(S) / 2; S.cd['cc' + k] = S.m + 10; act(S, 'qh-3 tin-1'); }
    const body = S.gov === 'coll' ? 'Ban lãnh đạo' : 'Quốc hội', t = ok ? `${body} thông qua: ${r.name}.` : `${body} bác: ${r.name}. Có thể trình lại sau 10 tháng.`;
    mlog(S, W.leadMin(S.country, r.role), t); addLog(S, t); return { ok, t, change: diff(before, keyStats(S)) };
  };
  W.reformHints = k => effHints(parseEff(W.REFORMS[k].eff), true);
  function minStep(S, rep) {
    const ap = W.approval(S), vn = S.country === 'vn';
    S.min.forEach((m, i) => {
      const T = W.MTRAITS[m.tr], to = (k, v, r) => m[k] = clamp(m[k] + (v - m[k]) * r + (rnd(S) - .5) * 1.6);
      to('cap', (50 + T.cap + focusLift(S, i) + m.fund * 11 + (m.mor - 50) * .25 - pos(m.tn - 50) * .25) * (vn ? 1.3 : 1), .04); to('tn', (S.tn + T.tn) * (vn ? .7 : 1), .04);
      to('mor', (50 + m.fund * 12) * (vn ? 1.3 : 1), .05); to('loyal', (24 + ap * .55 + T.loyal) * (vn ? 1.3 : 1), .04);
      const name = W.MIN[S.country][i].name;
      if (m.tn > 62 && rnd(S) < .012) { act(S, 'tin-3 all-1'); m.mor = clamp(m.mor - 8); m.tn = clamp(m.tn - 8); rep.notes.push(`Bê bối tiền bạc ở ${name} lên trang nhất.`); mlog(S, i, 'Bê bối tiền bạc lên trang nhất.'); addLog(S, `Bê bối ở ${name}.`); }
      else if (m.loyal < 24 && rnd(S) < .03) { act(S, 'tin-2 qh-3'); rep.notes.push(`${W.ministerTitle(name)} từ chức giữa buổi họp báo và chỉ trích ${S.address}.`); mlog(S, i, 'Người đứng đầu từ chức.'); addLog(S, `${W.ministerTitle(name)} từ chức.`); newMinister(S, i, pick(S, m.cand)); }
    });
  }
  W.minCmd = function (S, i, k, arg) {
    const m = S.min[i], name = W.MIN[S.country][i].name; if (S.over || !m || (m.cd[k] || 0) > S.m) return null;
    const pay = (slot, vc) => { if (S.slots < slot || S.vc < vc) return false; S.slots -= slot; S.vc -= vc; return true; };
    let t;
    if (k === 'thay') { if (!m.cand.includes(arg) || !pay(1, 8)) return null; newMinister(S, i, arg); S.qh = clamp(S.qh - 2); m.cd.thay = S.m + 6; t = `${name} có người đứng đầu mới: ${W.MTRAITS[arg].name.toLowerCase()}.`; }
    else if (k === 'tra') { if (!pay(1, 4)) return null; const cut = Math.min(m.tn, 10 + rnd(S) * 10); m.tn -= cut; m.mor = clamp(m.mor - 5); m.loyal = clamp(m.loyal - 6); S.tn = clamp(S.tn - cut * .08); S.tin = clamp(S.tin + 1); m.cd.tra = S.m + 8; t = `Thanh tra ${name}: ${cut > 15 ? 'nhiều hồ sơ chuyển sang cơ quan điều tra.' : 'vài sai phạm được chấn chỉnh.'}`; }
    else if (k === 'von') { if (![-1, 0, 1].includes(arg) || arg === m.fund || !pay(0, 2)) return null; m.fund = arg; m.cd.von = S.m + 3; fiscal(S); t = `${name}: ${['thắt chặt kinh phí', 'kinh phí bình thường', 'ưu tiên kinh phí'][arg + 1]}.`; }
    else return null;
    mlog(S, i, t); addLog(S, t); return t;
  };
  W.VC_ORDER = 3;
  W.orderChance = (S, i) => clamp(35 + S.min[i].cap * .7, 5, 97);
  W.doOrder = function (S, i, id) {
    const o = W.ordersFor(S.country, i).find(x => x.id === id);
    if (!o || S.over || S.slots < 1 || S.vc < W.VC_ORDER || (S.cd['o' + id] || 0) > S.m) return null;
    const ok = rnd(S) * 100 < W.orderChance(S, i); S.slots--; S.vc -= W.VC_ORDER; S.cd['o' + id] = S.m + 12;
    const E = parseEff(o.eff), before = keyStats(S), good = e => GOODDOWN.has(e.k) ? e.v < 0 : e.v > 0;
    apply(S, ok ? E : E.map(e => good(e) ? { ...e, v: e.v * .35 } : e)); S.min[i].mor = clamp(S.min[i].mor + (ok ? 2 : -3));
    const name = W.MIN[S.country][i].name, t = `${o.name}: ${ok ? `${name} làm đúng tiến độ.` : `${name} làm không tới. Tiền đã chi, kết quả chỉ một phần.`}`;
    mlog(S, i, t); addLog(S, t); return { ok, t, change: diff(before, keyStats(S)) };
  };
  W.orderHints = o => { const r = effHints(parseEff(o.eff), true); return r; };

  const country = id => W.countries.find(c => c.id === id);
  const me = S => country(S.country);
  W.date = m => `Năm ${Math.floor(m / 12) + 1}, Tháng ${m % 12 + 1}`;

  // ---------- Tạo ván ----------
  W.newGame = function ({ name, address, country: cid, gov, start, seed }) {
    const st = W.starts[start];
    const S = { v: 4, brief: [], focus: null, reforms: {}, rng: seed | 0, seed, name, address, country: cid, gov, start, m: 0, day: 1, speed: 0, autoPause: true, over: null,
      tax: { tn: 20, dn: 22, td: 10 }, sp: { qp: 2.5, yt: 5, gd: 5, ht: 4, as: 9, nc: 1, hc: 3 },
      pot: st.pot, gro: st.pot, inf: st.inf, une: st.une, debt: st.debt, rate: Math.max(2, st.inf + 1), eff: 3.5, gdp: 100,
      grp: {}, tin: st.appr, qd: 58, qh: 55, vc: 50, tn: st.tn, mt: 55, shocks: [], delayed: [], queue: [], traces: {},
      desk: [], seen: {}, count: {}, domSeen: {}, lastTypes: [], lastF: {}, chuoi: {}, log: [], news: [], hist: [], projects: [], doneProj: [], cd: {},
      slots: W.SLOTS, giao: 0, met: false, hyper: 0, coup: 0, coupTries: 0, deals: [], world: {}, rels: {} };
    for (const g in GROUPS) S.grp[g] = clamp(st.appr + (rnd(S) - .5) * 14);
    const j = (x, p) => x * (1 + (rnd(S) - .5) * p);
    S.pot = j(S.pot, .2); S.gro = S.pot; S.inf = j(S.inf, .2); S.debt = j(S.debt, .2); S.une = j(S.une, .2);
    const others = W.countries.filter(c => c.id !== cid), pk = Object.keys(W.personalities);
    for (const c of others) S.world[c.id] = { eco: 35 + rnd(S) * 45, stab: 45 + rnd(S) * 40, per: pick(S, pk),
      gdp: Math.round((c.gdp0 || 500) * (c.id === 'vn' ? 1.3 : 1) * (.94 + rnd(S) * .12) * 10) / 10,
      rel: clamp(40 + rnd(S) * 26 + (c.region === me(S).region ? 6 : 0)) };
    for (const a of others) for (const b of others) if (a.id < b.id) S.rels[a.id + b.id] = 25 + rnd(S) * 50;
    initMin(S, st.tn);
    if (cid === 'vn') {
      S.pot *= 1.3; S.gro = S.pot; S.inf *= .7; S.debt *= .7; S.une = clamp(S.une * .7, 1.5, 45);
      S.rate = Math.max(2, S.inf + 1); S.eff *= .7;
      for (const g in GROUPS) S.grp[g] = clamp(S.grp[g] * 1.3);
      S.tin = clamp(S.tin * 1.3); S.qd = clamp(S.qd * 1.3); S.qh = clamp(S.qh * 1.3); S.vc = clamp(S.vc * 1.3); S.tn = clamp(S.tn * .7); S.mt = clamp(S.mt * 1.3);
      for (const f in S.world) S.world[f].rel = clamp(S.world[f].rel * 1.3);
      for (const m of S.min) { m.cap = clamp(m.cap * 1.3); m.mor = clamp(m.mor * 1.3); m.loyal = clamp(m.loyal * 1.3); m.tn = clamp(m.tn * .7); }
    } else if (S.world.vn) {
      S.world.vn.eco = clamp(S.world.vn.eco * 1.3, 5, 95); S.world.vn.stab = clamp(S.world.vn.stab * 1.3, 5, 95);
    }
    if (W.ngansachInit) W.ngansachInit(S);
    if (W.milInit) W.milInit(S);
    if (W.tradeInit) W.tradeInit(S);
    if (W.timeInit) W.timeInit(S);
    fiscal(S); S.hist.push(snap(S));
    addLog(S, `${address} ${name} nhậm chức ${W.govs[gov].title} ${me(S).name}.`);
    deal(S);
    return S;
  };
  const relKey = (a, b) => a < b ? a + b : b + a;
  const addLog = (S, t) => { S.log.unshift({ m: S.m, t }); if (S.log.length > 400) S.log.pop(); };
  W.approval = S => Object.keys(GW).reduce((a, g) => a + S.grp[g] * GW[g], 0);
  function fiscal(S) {
    if (S.defBud) S.sp.qp = Math.round((S.defBud.duytri + S.defBud.muasam + S.defBud.nc + S.defBud.tacchien) * 100) / 100;
    if (W.fiscalExtra) W.fiscalExtra(S);
    S.rev = S.tax.tn * .45 + S.tax.dn * .2 + S.tax.td * .9 + 4.6 - pos(S.une - 5) * .25 - pos(S.tn - 40) * .03 + q(S, 'tc') * 1.2 + (S.customsRev || 0) + (S.tradeRev || 0);
    let pr = W.milCost ? W.milCost(S) : 0;
    for (let i = 0; i < S.projects.length; i++) pr += S.projects[i].cost;
    for (let i = 0; i < S.min.length; i++) pr += S.min[i].fund * .12;
    S.proj = pr;
    let sp = 0; for (const k in S.sp) sp += S.sp[k];
    S.spend = sp + pr;
    S.intr = S.debt * S.eff / 100;
    S.def = S.spend + S.intr - S.rev;
    if (W.fiscalExtra) W.fiscalExtra(S);
  }
  const r2 = x => Math.round(x * 100) / 100;
  const snap = S => ({ m: S.m, inf: r2(S.inf), gro: r2(S.gro), une: r2(S.une), debt: r2(S.debt), def: r2(S.def), rate: r2(S.rate), appr: r2(W.approval(S)), tin: r2(S.tin), qd: r2(S.qd), qh: r2(S.qh), tn: r2(S.tn), mt: r2(S.mt), coup: r2(S.coup), gdpNom: r2(S.gdpNom || 500), cash: r2(S.cash || 0), fx: r2(S.fx || 0), grp: Object.fromEntries(Object.entries(S.grp).map(([k, v]) => [k, Math.round(v)])) });

  // ---------- Điều kiện ----------
  const val = (S, k) => k === 'appr' ? W.approval(S) : k === 'y' ? S.m / 12 : k === 'thn' ? S.tn : k === 'luc' ? W.avgLuc(S) : k === 'sang' ? S.mil.sang : k === 'dm' ? S.minh.length : k === 'tran' || k === 'met' ? (S.war ? S.war[k] : NaN) : k === 'thangct' ? (S.war ? S.m - S.war.m : NaN) : k in S.grp ? S.grp[k] : k in S.sp ? S.sp[k] : S[k];
  // Lệnh tấn công tháng trước khớp với điều kiện: vd:trung, vd:truot, vd:dan, vd:nguoi, vd:<vũ khí>, vd:<mục tiêu>, nối bằng dấu +
  const lenhVua = (S, c) => S.war && (S.lenh || []).find(x => S.m - x.m === 1 && c.slice(3).split('+').every(k => k === 'trung' ? x.ok : k === 'truot' ? !x.ok : k === 'dan' ? x.dan : k === 'nguoi' ? W.DANH[x.k].nguoi : k === x.k || k === x.t));
  function condOk(S, c, F, F2) {
    let m;
    if (c === 'q') return false;
    if (c[0] === '#') { const t = S.traces[c.slice(1)]; return t !== undefined && S.m - t >= 3 && S.m - t <= 36; }
    if ((m = c.match(/^t:(\w+)$/))) return me(S).traits.includes(m[1]);
    if ((m = c.match(/^!t:(\w+)$/))) return !me(S).traits.includes(m[1]);
    if ((m = c.match(/^g:([\w,]+)$/))) return m[1].split(',').includes(S.gov);
    if ((m = c.match(/^not:([\w,]+)$/))) return !m[1].split(',').includes(S.country);
    if ((m = c.match(/^fnot:([\w,]+)$/))) return !!F && !m[1].split(',').includes(F);
    if ((m = c.match(/^p:(\w+)$/))) return !!F && S.world[F].per === m[1];
    if ((m = c.match(/^ft:(\w+)$/))) return !!F && country(F).traits.includes(m[1]);
    if (c === 'border') return !!F && W.hasBorder(S.country, F);
    if (c === 'hasborder') return W.hasBorder(S.country);
    if (c === 'nearb') return !!F && !!F2 && (country(F2).region === country(F).region || country(F2).region === me(S).region || W.hasBorder(F, F2) || W.hasBorder(S.country, F2));
    if (c === 'borderb') return !!F && !!F2 && (W.hasBorder(F, F2) || W.hasBorder(S.country, F2));
    // Chiến tranh: war = F là đối phương của ta, chien = F và F2 đang đánh nhau, minh = F là đồng minh
    if (c === 'war') return !!S.war && (F === undefined || S.war.f === F);
    if (c === 'chien') return !!F && !!F2 && S.wars.some(x => (x.a === F && x.b === F2) || (x.a === F2 && x.b === F));
    if (c === 'minh') return !!F && S.minh.includes(F);
    if (c.startsWith('vd:')) return !!lenhVua(S, c);
    if (c === 'minhb') return !!F2 && S.minh.includes(F2);
    if (c === 'cuuthu') return !!F && (S.chien || []).some(x => x.f === F && S.m - x.het <= 36 && S.m - x.het >= 1);
    if (c === 'nguon') return !!F && (Object.values(S.mil.nguon).includes(F) || S.mil.don.some(x => x.src === F));
    if (c === 'hn') return !!F && !!S.world[F].hn;
    if (c === 'co:rande') return W.rande(S);
    if (c === 'vkdang') return Object.values(S.vk).some(p => p.st !== 'xong');
    if (c === 'vk:co') return Object.keys(S.vk).some(k => k !== 'rande' && S.vk[k].st === 'xong');
    if (c === 'near') return !!F && country(F).region === me(S).region;
    if (c === 'deal') return !!F && S.deals.includes(F);
    if ((m = c.match(/^(\w+)([<>])(\d+)$/))) {
      const k = m[1]; let v;
      if (k === 'rel' || k === 'eco' || k === 'stab' || k === 'cang') v = F ? S.world[F][k] : NaN;
      else if (k === 'rr') v = F && F2 ? S.rels[relKey(F, F2)] : NaN;
      else v = val(S, k);
      if (typeof v !== 'number') W.parseErrors.push('Điều kiện lạ: ' + c);
      return m[2] === '<' ? v < +m[3] : v > +m[3];
    }
    W.parseErrors.push('Điều kiện lạ: ' + c); return false;
  }
  const isF = c => /^(p:|ft:|fnot:|near$|border$|deal$|minh$|hn$|cuuthu$|nguon$|(rel|eco|stab|cang)[<>])/.test(c), isFF = c => /^(rr[<>]|chien$|minhb$|nearb$|borderb$)/.test(c);
  const foe = (S, f) => !!S.war && S.war.f === f;
  const seconds = (S, s, f) => Object.keys(S.world).filter(g => g !== f && !foe(S, g) && s.conds.every(c => !isFF(c) || condOk(S, c, f, g)));
  const findF = (S, s) => Object.keys(S.world).filter(f => foe(S, f) === s.conds.includes('war') && s.conds.every(c => !isF(c) || condOk(S, c, f)) && (!s.foreign2 || seconds(S, s, f).length));
  const fits = (S, s) => (!s.vs || W.leadMin(S.country, W.roleOf(s)) !== W.leadMin(S.country, s.vs)) && (!s.own || s.own === S.country) && s.conds.every(c => isF(c) || isFF(c) || condOk(S, c)) && (!s.foreign || findF(S, s).length > 0);

  // ---------- Dựng hồ sơ từ khung ----------
  const PLACES = { bien: ['vùng ven biển', 'thành phố cảng'], dao: ['các đảo xa'], rung: ['vùng rừng phía trong'], lanh: ['vùng băng giá phía bắc'],
    khohan: ['vùng khô hạn'], nongnghiep: ['vùng nông thôn trù phú'], dothi: ['khu đô thị vệ tinh'], tainguyen: ['vùng mỏ'],
    dulich: ['vùng du lịch'], dongdat: ['vùng núi'], congnghe: ['khu công nghệ'], tre: ['khu dân cư trẻ'], gia: ['các thị trấn già hóa'] };
  const alt = (S, t) => t.replace(/\[([^\]]+)\]/g, (_, x) => pick(S, x.split('/')));
  W.fill = function (S, d, t) {
    const F = d.F && country(d.F), F2 = d.F2 && country(d.F2), M = me(S);
    const r = { A: S.address, N: S.name, Q: M.name, G: W.govs[S.gov].title, QH: S.gov === 'coll' ? 'Ban lãnh đạo' : 'Quốc hội', P: d.P, C: d.C, B1: d.b2 === undefined ? undefined : W.MIN[S.country][d.b].name, B2: d.b2 === undefined ? undefined : W.MIN[S.country][d.b2].name, VK: d.VK, MT: d.MT, X: M.sell, K: M.need,
      F: F && F.name, F2: F2 && F2.name, FX: F && F.sell, FK: F && F.need, L: F && 'Nguyên thủ ' + F.name, PER: F && W.personalities[S.world[d.F].per] };
    const o = t.replace(/\{(\w+)\}/g, (_, k) => r[k] === undefined ? '{' + k + '}' : r[k]);
    return o.replace(/(^|[.!?]\s+)(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());
  };
  const optsOf = (s, d) => s.optsC1 ? [...s.opts, s.optsC1[d && d.c1 !== undefined ? d.c1 : 0]] : s.opts;
  function make(S, s, keep) {
    const d = { id: s.id, uid: S.m + '-' + s.id + '-' + Math.floor(rnd(S) * 1e6), ...keep };
    if (s.foreign && !d.F) {
      const c = findF(S, s);
      if (!c.length) return null;
      d.F = wpick(S, c, f => S.lastF[f] === undefined ? 4 : clamp((S.m - S.lastF[f]) / 3, .1, 4));
    }
    if (d.F) S.lastF[d.F] = S.m;
    if (s.foreign2 && !d.F2) {
      const c = seconds(S, s, d.F);
      if (!c.length) return null;
      d.F2 = pick(S, c);
    }
    d.P = d.P || pick(S, ['Thủ đô', 'thành phố lớn thứ hai', 'vùng biên', ...me(S).traits.flatMap(t => PLACES[t] || [])]);
    const role = W.roleOf(s), hs = W.MIN[S.country].map((m, i) => m.roles.includes(role) ? i : -1).filter(i => i >= 0);
    d.b = s.cq ? W.MIN[S.country].findIndex(m => m.name === s.cq) : hs[0]; if (d.b < 0) d.b = hs[0]; d.role = role; if (d.F) d.fb = W.leadMin(d.F, role);
    if (s.vs) d.b2 = W.leadMin(S.country, s.vs);
    const vd = s.conds.find(c => c.startsWith('vd:')), le = vd && lenhVua(S, vd); if (le) { d.VK = le.k === 'kqcu' ? 'máy bay đời cũ' : W.vkName(le.k).toLowerCase(); d.MT = W.mucTieu(le.k)[le.t].name.toLowerCase(); }
    d.C = s.causes.length ? pick(S, s.causes) : '';
    const ch = s.chuoi && (S.chuoi || {})[s.chuoi];
    if (s.chuoi && s.chang > 1 && ch) d.c1 = ch.c1;
    const rawText = (s.mo && ch && ch.prev !== undefined ? s.mo[ch.prev] + ' ' : '') + s.text;
    d.title = W.fill(S, d, alt(S, s.title)); d.text = W.fill(S, d, alt(S, rawText)); d.opts = optsOf(s, d).map(o => W.fill(S, d, alt(S, o.label)));
    if (s.vs) d.noi = [W.fill(S, d, s.noiA), W.fill(S, d, s.noiB)];
    return d;
  }
  function choose(S, used, wantForeign, lv) {
    let c = Object.values(W.lib).filter(s => W.levelOf(s) === lv && !(s.chang > 1) && !(s.chuoi && S.seen[s.id] !== undefined) && !s.conds.includes('q') && !s.conds.some(c => c.startsWith('vd:')) && !used.doms.has(s.dom) &&
      (S.seen[s.id] === undefined || S.m - S.seen[s.id] >= 24) && fits(S, s));
    const narrow = f => { const g = c.filter(f); if (g.length) c = g; };
    if (lv === 'qg' && (S.goodShare ?? .3) < .2) narrow(s => s.tone === '+');
    if (lv === 'qg' && (used.kh || (S.lastKh !== undefined && S.m - S.lastKh < 3))) narrow(s => s.type !== 'kh');
    if (used.foreign) narrow(s => !s.foreign); else if (wantForeign) narrow(s => s.foreign);
    if (!c.length) return null;
    return wpick(S, c, s => {
      let w = 1 + .6 * s.conds.filter(x => !/^(t:|ft:|p:|not:)/.test(x)).length + (s.conds.some(x => x[0] === '#') ? 3 : 0) + (s.own ? 3 : 0);
      if (S.seen[s.id] !== undefined) w *= .25 / S.count[s.id];
      if (S.domSeen[s.dom] !== undefined && !s.foreign) w *= clamp((S.m - S.domSeen[s.dom]) / 5, .15, 1);
      if (S.lastTypes.includes(s.type)) w *= .35;
      if (s.conds.includes('war')) w *= 14; else if (s.conds.some(c => c === 'chien' || /^cang/.test(c))) w *= 2.5;
      if (s.tone === '-' && !s.foreign) w *= clamp(1 - q(S, W.roleOf(s)) * 1.2, .4, 1.8); // bộ yếu thì sinh chuyện
      return w;
    });
  }
  function deal(S) {
    S.desk = []; S.brief = []; const used = { doms: new Set(), kh: false, foreign: false }, types = [];
    // Việc thuộc thẩm quyền bộ: bộ đã có phương án, nguyên thủ chỉ được báo cáo
    const hand = (s, keep) => {
      const d = make(S, s, keep); if (!d) return; d.plan = planOf(S, d);
      S.brief.push(d); S.seen[s.id] = S.m; S.count[s.id] = (S.count[s.id] || 0) + 1;
    };
    const add = (s, keep) => {
      const d = make(S, s, keep); if (!d) return; d.plan = planOf(S, d); S.desk.push(d);
      S.seen[s.id] = S.m; S.count[s.id] = (S.count[s.id] || 0) + 1; S.domSeen[s.dom] = S.m;
      if (s.type === 'kh') { S.lastKh = S.m; used.kh = true; }
      S.goodShare = (S.goodShare ?? .3) * .93 + (s.tone === '+' ? .07 : 0);
      used.doms.add(s.dom); types.push(s.type); if (s.foreign) used.foreign = true;
    };
    const due = S.queue.filter(q => q.m <= S.m).slice(0, 2); S.queue = S.queue.filter(q => !due.includes(q));
    for (const q of due) {
      const s = W.lib[q.id];
      if (!s || (s.foreign && q.F && foe(S, q.F) !== s.conds.includes('war'))) continue;
      if (!s.conds.every(c => c === 'q' || isF(c) || isFF(c) || condOk(S, c, q.F, q.F2))) continue;
      (W.levelOf(s) === 'bo' ? hand : add)(s, { F: q.F, F2: q.F2, P: q.P });
    }
    if (S.coup > 40 && (S.seen.tin_don === undefined || S.m - S.seen.tin_don > 7)) add(W.lib.tin_don);
    // Hệ quả của lệnh tấn công vừa ra: gần như chắc chắn lên bàn ngay tháng sau, khớp vũ khí và kết quả
    if (S.war && (S.lenh || []).length) for (const [lv, f, p] of [['qg', add, .8], ['bo', hand, .5]]) {
      const c = Object.values(W.lib).filter(s => s.conds.some(x => x.startsWith('vd:')) && W.levelOf(s) === lv && (S.seen[s.id] === undefined || S.m - S.seen[s.id] >= 18) && fits(S, s));
      if (c.length && rnd(S) < p) f(wpick(S, c, s => s.conds.join('').split('+').length * 2 + (/vd:(tenlua|dan|truot)/.test(s.conds.join(' ')) ? 3 : 0) + (S.count[s.id] ? 0 : 2)));
    }
    const r = rnd(S), want = rnd(S) < .6; let n = (r < .15 ? 2 : r < .65 ? 3 : 4) - S.desk.length;
    while (n-- > 0) { const s = choose(S, used, want, 'qg'); if (!s) break; add(s); }
    const ub = { doms: new Set(), kh: true, foreign: false }; let nb = (rnd(S) < .5 ? 2 : 3) - S.brief.length;
    while (nb-- > 0) { const s = choose(S, ub, rnd(S) < .25, 'bo'); if (!s) break; hand(s); ub.doms.add(s.dom); if (s.foreign) ub.foreign = true; }
    S.lastTypes = types;
  }

  // ---------- Hiệu ứng ----------
  function apply(S, effs, ctx) {
    for (const e of effs) {
      if (e.k === '#') { S.traces[e.tag] = S.m; continue; }
      const c = ctx ? { F: ctx.F, F2: ctx.F2, P: ctx.P } : {};
      if (e.k === '>') { S.queue.push({ id: e.id, m: S.m + e.d, ...c }); continue; }
      if (e.d) { S.delayed.push({ m: S.m + e.d, e: { k: e.k, v: e.v }, ...c }); continue; }
      // Càng tại vị lâu, sai lầm càng đắt và thiện chí càng khó kiếm
      const bad = 1 + S.m / 12 * .05, w = S.world;
      const soft = x => e.v < 0 ? e.v * bad : e.v * clamp((100 - x) / 55, .1, .9);
      let v = e.v;
      if (e.k === 'bud') {
        const dPct = (v < 0 ? v * bad * 1.25 : v) / 10;
        if (S.cash === undefined) S.debt = Math.max(0, S.debt - dPct);
        else {
          const g = S.gdpNom || 500, dUsd = dPct / 100 * g;
          if (S.cash + dUsd >= 0) S.cash += dUsd;
          else { S.debt += -(S.cash + dUsd) / g * 100; S.cash = 0; }
        }
      }
      else if (e.k === 'inf') S.inf = Math.max(-1, S.inf + (v > 0 ? v * bad : v) / 10);
      else if (e.k === 'gro') S.shocks.push({ v: (v > 0 ? v * .6 : v) / 10, left: 15 });
      else if (e.k === 'une') S.une = clamp(S.une + v / 10, 1.5, 45);
      else if (e.k === 'all') for (const g in S.grp) S.grp[g] = clamp(S.grp[g] + soft(S.grp[g]));
      else if (e.k in S.grp) S.grp[e.k] = clamp(S.grp[e.k] + soft(S.grp[e.k]));
      else if (['tin', 'qd', 'qh', 'vc', 'mt'].includes(e.k)) S[e.k] = clamp(S[e.k] + (e.k === 'vc' ? v : soft(S[e.k])));
      else if (e.k === 'thn') S.tn = clamp(S.tn + v);
      else if (e.k === 'rel') { if (c.F) w[c.F].rel = clamp(w[c.F].rel + v); }
      else if (e.k === 'relb') { if (c.F2) w[c.F2].rel = clamp(w[c.F2].rel + v); }
      else if (e.k === 'tran') { if (S.war) S.war.tran = clamp(S.war.tran + v, -99, 99); }
      else if (e.k === 'met') { if (S.war) S.war.met = clamp(S.war.met + v); }
      else if (e.k === 'cang') { if (c.F && w[c.F].cang !== undefined) w[c.F].cang = clamp(w[c.F].cang + v); }
      else if (e.k === 'kho') for (const b in S.mil.luc) S.mil.luc[b] = clamp(S.mil.luc[b] + v);
      else if (e.k === 'sang') S.mil.sang = clamp(S.mil.sang + v);
      else if (e.k === 'world') for (const f in w) w[f].rel = clamp(w[f].rel + v);
      else W.parseErrors.push('Không áp dụng được: ' + e.k);
    }
  }
  W.KEYS = ['bud', 'inf', 'gro', 'une', 'all', 'tin', 'qd', 'qh', 'vc', 'mt', 'thn', 'rel', 'relb', 'world', 'tran', 'met', 'cang', 'kho', 'sang', ...Object.keys(GROUPS)];

  W.risk = (S, d, i) => { const f = optsOf(W.lib[d.id], d)[i].fail; return f ? Math.round(clamp(f.p + (52 - S.min[d.b].cap) * .4, 3, 90)) : 0; };
  W.score = o => o.eff.reduce((a, e) => a + (e.k === 'inf' || e.k === 'une' || e.k === 'thn' ? -e.v * .6 : e.k === 'met' || e.k === 'cang' ? -e.v * .4 : e.k === 'bud' ? e.v * .9 : e.k === 'all' ? e.v * 4 : e.k === 'tin' || e.k === 'qd' ? e.v * 1.6 : e.v ? e.v * .5 : 0), 0);
  W.VC_PULL = 4; W.SLOTS = 8; W.GIAO = 2;
  // Bộ chọn phương án nào: bộ giỏi thường chọn đúng, bộ yếu phó mặc cho may rủi
  // Hai bộ tự dàn xếp: bộ có năng lực và tinh thần cao hơn thường thắng, ngang sức thì chọn cách thứ ba
  const danXep = (S, d) => { const p = b => S.min[b].cap + S.min[b].mor * .4, x = p(d.b) - p(d.b2) + (rnd(S) - .5) * 30; return Math.abs(x) < 4 ? 2 : x > 0 ? 0 : 1; };
  const planOf = (S, d) => { if (d.b2 !== undefined) return danXep(S, d); const y = W.advice(S, d).find(a => a.b === d.b); if (y) return y.yes; // khớp với ý kiến của chính họ khi họp nội các
    const sc = optsOf(W.lib[d.id], d).map(W.score); return rnd(S) * 150 < S.min[d.b].cap ? sc.indexOf(Math.max(...sc)) : Math.floor(rnd(S) * sc.length); };
  // Giao bộ trưởng giải quyết: không tốn suất lịch. Giao quá nhiều, hoặc giao việc dân chờ chính bạn, thì mất niềm tin
  W.giaoGia = (S, d) => ((S.giao || 0) >= W.GIAO ? 2 : 0) + (['kh', 'nh', 'lt'].includes(W.lib[d.id].type) ? 2 : 0);
  W.delegate = function (S, uid) {
    const d = S.desk.find(x => x.uid === uid); if (!d || S.over) return null;
    const tin = W.giaoGia(S, d), before = keyStats(S), m = S.min[d.b], r = W.resolve(S, uid, d.plan ?? planOf(S, d), 'giao');
    S.giao = (S.giao || 0) + 1; if (d.b2 === undefined) m.mor = clamp(m.mor + 3), m.loyal = clamp(m.loyal + 2); if (tin) act(S, 'tin-' + tin);
    r.change = diff(before, keyStats(S)); return r;
  };
  // Rút một việc của bộ lên bàn mình: được quyền quyết, nhưng tốn uy tín và làm bộ phật lòng
  W.pull = function (S, uid) {
    const d = S.brief.find(x => x.uid === uid); if (!d || S.over || S.vc < W.VC_PULL) return null;
    S.vc -= W.VC_PULL; S.min[d.b].mor = clamp(S.min[d.b].mor - 5); S.brief = S.brief.filter(x => x !== d); d.pulled = true; S.desk.push(d);
    return `${W.MIN[S.country][d.b].name} chuyển hồ sơ "${d.title}" lên bàn ${S.address}.`;
  };
  // Vì sao việc này phải do người đứng đầu quyết, và những cơ quan nào phải phối hợp
  W.why = function (S, d) {
    const s = W.lib[d.id]; if (d.pulled) return 'Bạn đã rút việc này từ bộ lên.';
    if (d.b2 !== undefined) return 'Hai bộ không tự thỏa thuận được. Chỉ bạn đứng trên cả hai.';
    if (s.chuoi && s.chang > 1) return `Chặng ${s.chang}/4 của chuỗi “${W.lib['ch_' + s.chuoi + '1'].tenChuoi}”, nối tiếp quyết định trước của bạn.`;
    if (s.conds.includes('q') || s.conds.some(c => c[0] === '#')) return 'Hệ quả từ một quyết định trước của bạn.';
    if (s.conds.some(c => c.startsWith('vd:'))) return 'Hệ quả của lệnh tấn công bạn vừa ra.';
    if (s.conds.includes('war')) return 'Bạn là người chỉ huy tối cao trong chiến tranh.';
    return { kh: 'Khủng hoảng vượt quá quyền hạn của một bộ.', lp: 'Cần một dự luật do người đứng đầu chính phủ trình.', nh: 'Nhân sự cấp cao chỉ bạn có quyền quyết.', lt: 'Câu hỏi về giá trị, không bộ nào trả lời thay được.',
      dr: 'Dự án tầm quốc gia, cam kết tiền của nhiều năm.', dp: d.F ? 'Phía bên kia muốn nói chuyện ở cấp nguyên thủ.' : 'Cuộc đàm phán cần cam kết của người đứng đầu.', dt: 'Vụ việc chạm tới nhiều cơ quan, không ai tự điều tra mình.',
      tt: 'Cả nước đang chờ chính bạn lên tiếng.', hg: 'Hai bên chỉ chịu ngồi lại nếu bạn làm trọng tài.', ch: 'Cơ hội lớn, cần quyết hướng đi chung cho nhiều bộ.', cd: 'Đối tác chờ bạn có mặt.' }[s.type] || 'Chính sách tầm quốc gia, liên quan nhiều bộ.';
  };
  W.resolve = function (S, uid, i, delegated) {
    const own = S.brief.find(x => x.uid === uid), d = own && delegated ? own : S.desk.find(x => x.uid === uid); if (!d || S.over) return null;
    if (!delegated) { if (S.slots < 1) return null; S.slots--; }
    const s = W.lib[d.id], o = optsOf(s, d)[i];
    const failed = !!o.fail && rnd(S) * 100 < W.risk(S, d, i) + (own || !delegated ? 0 : delegated === 'giao' ? 5 : 15), before = keyStats(S);
    const E = failed ? o.fail.eff : o.eff; apply(S, own ? E.map(e => e.v ? { ...e, v: e.v * .6 } : e) : E, d); // việc cấp bộ ảnh hưởng hẹp hơn
    const bo = []; if (o.bo && d.b2 !== undefined) [d.b, d.b2].forEach((b, j) => { const v = o.bo[j], m = S.min[b]; m.mor = clamp(m.mor + v); m.loyal = clamp(m.loyal + v / 2); if (v) bo.push({ t: `${W.MIN[S.country][b].name} ${v > 0 ? 'phấn chấn' : 'mất tinh thần'}`, good: v > 0 }); });
    const text = W.fill(S, d, alt(S, failed ? o.fail.res : o.res));
    let ket;
    if (s.chuoi) {
      const C = S.chuoi = S.chuoi || {}, c = C[s.chuoi] = C[s.chuoi] || { ten: W.lib['ch_' + s.chuoi + '1'].tenChuoi, b: d.b, hist: [] };
      if (s.chang === 1) c.c1 = i;
      c.chang = s.chang; c.prev = i; c.b = d.b; c.hist.push(d.opts[i]);
      if (s.sau && s.chang < 4) {
        const nid = 'ch_' + s.chuoi + (s.chang + 1);
        c.nextId = nid; c.nextM = S.m + s.sau; c.xong = false;
        S.queue.push({ id: nid, m: c.nextM, F: d.F, F2: d.F2, P: d.P });
      } else {
        c.xong = true; delete c.nextId; delete c.nextM;
        const k = s.ket && s.ket[c.c1];
        if (k) { apply(S, own ? k.eff.map(e => e.v ? { ...e, v: e.v * .6 } : e) : k.eff, d); ket = W.fill(S, d, alt(S, k.res)); }
      }
    }
    S.desk = S.desk.filter(x => x !== d); S.brief = S.brief.filter(x => x !== d); for (const b of d.b2 === undefined ? [d.b] : [d.b, d.b2]) mlog(S, b, `${d.title}: ${d.opts[i].charAt(0).toLowerCase() + d.opts[i].slice(1)}.`);
    if (!own) addLog(S, `${d.title}: ${delegated === 'giao' ? (d.b2 === undefined ? 'giao bộ trưởng, ' : 'để hai bộ tự dàn xếp, ') : delegated ? 'cấp dưới tự quyết, ' : ''}${d.opts[i].charAt(0).toLowerCase() + d.opts[i].slice(1)}.`);
    if (ket) addLog(S, `${W.lib['ch_' + s.chuoi + '1'].tenChuoi}: ${ket}`);
    return { title: d.title, choice: d.opts[i], text, ket, failed, delegated, b: d.b, b2: d.b2, bo, change: diff(before, keyStats(S)) };
  };
  const STAT = { inf: 'Lạm phát', une: 'Thất nghiệp', debt: 'Nợ công', appr: 'Ủng hộ', tin: 'Niềm tin', qd: 'Quân đội', qh: 'Quốc hội', vc: 'Vốn chính trị', thn: 'Tham nhũng', mt: 'Môi trường', tran: 'Mặt trận', met: 'Mệt mỏi', luc: 'Lực lượng', sang: 'Sẵn sàng' };
  const keyStats = S => ({ inf: S.inf, une: S.une, debt: S.debt, appr: W.approval(S), tin: S.tin, qd: S.qd, qh: S.qh, vc: S.vc, thn: S.tn, mt: S.mt, ...(S.mil ? { luc: W.avgLuc(S), sang: S.mil.sang } : {}), ...(S.war ? { tran: S.war.tran, met: S.war.met } : {}) });
  const diff = (a, b) => Object.keys(a).filter(k => k in b && Math.abs(b[k] - a[k]) >= .05).map(k => ({ k, name: STAT[k], v: b[k] - a[k] }));

  // ---------- Ý kiến nội các, suy ra từ hiệu ứng của phương án ----------
  W.advice = function (S, d) {
    const s = W.lib[d.id], sum = (o, k) => o.eff.filter(e => e.k === k).reduce((a, e) => a + e.v, 0);
    const M = [
      ['tc', o => sum(o, 'bud') * 1.2 - sum(o, 'inf') * .8, 'ngân khố chịu được cách này hơn cả', 'hóa đơn sẽ đến mà ta chưa có nguồn trả'],
      ['ld', o => sum(o, 'ld') + sum(o, 'gi') + sum(o, 'nd') + 3 * sum(o, 'all') - sum(o, 'une') * .5, 'người dân sẽ thấy chính phủ đứng về phía họ', 'người yếu thế sẽ là bên trả giá'],
      ['kt', o => sum(o, 'gro') * 1.2 + sum(o, 'dn') + .5 * sum(o, 'tl'), 'có lợi nhất cho sản xuất và đầu tư', 'giới đầu tư sẽ coi đây là tín hiệu xấu'],
      ['qp', o => sum(o, 'qd') * 1.5 + sum(o, 'tin') * .3 + sum(o, 'tran') + sum(o, 'kho') * .7 + sum(o, 'sang') * .4, 'quân đội sẽ yên tâm', 'trong doanh trại sẽ có người không vui'],
      ['ng', o => sum(o, 'rel') + sum(o, 'relb') + 3 * sum(o, 'world') - sum(o, 'cang') * .5, 'giữ được cửa đối thoại với bên ngoài', 'bên ngoài sẽ nhớ chuyện này lâu'],
      ['tp', o => sum(o, 'tin') - sum(o, 'thn') * 1.2, 'đúng luật và giữ được niềm tin', 'sẽ thành tiền lệ xấu cho bộ máy'],
    ];
    const out = [], seen = new Set(d.b2 === undefined ? [] : [d.b, d.b2]); // hai bộ đang cãi nhau đã có lời riêng
    for (const [role, f, yes, no] of M) {
      const b = W.leadMin(S.country, role), who = W.ministerTitle(W.MIN[S.country][b].name); if (seen.has(b)) continue;
      const v = optsOf(s, d).map(f), hi = Math.max(...v), lo = Math.min(...v);
      if (hi - lo >= 4) seen.add(b), out.push({ who, b, gap: hi - lo, yes: v.indexOf(hi), no: v.indexOf(lo), yesText: yes, noText: no });
    }
    return out.sort((a, b) => b.gap - a.gap).slice(0, 3);
  };
  const HINT = { bud: ['tốn ngân sách', 'thêm thu'], inf: ['hạ lạm phát', 'đẩy lạm phát'], gro: ['kìm tăng trưởng', 'thúc tăng trưởng'], une: ['thêm việc làm', 'mất việc làm'],
    all: ['dân không vui', 'được lòng dân'], tin: ['giảm niềm tin', 'tăng niềm tin'], qd: ['quân đội khó chịu', 'quân đội hài lòng'], qh: ['mất phiếu Quốc hội', 'thêm phiếu Quốc hội'],
    vc: ['tốn vốn chính trị', 'thêm vốn chính trị'], mt: ['hại môi trường', 'lợi môi trường'], thn: ['bớt tham nhũng', 'thêm tham nhũng'], rel: ['mất lòng đối tác', 'đối tác hài lòng'],
    relb: ['mất lòng bên thứ hai', 'bên thứ hai hài lòng'], world: ['mất uy tín quốc tế', 'tăng uy tín quốc tế'],
    tran: ['mất lợi thế mặt trận', 'giành lợi thế mặt trận'], met: ['dân bớt mệt mỏi', 'dân thêm mệt mỏi'], cang: ['hạ căng thẳng', 'tăng căng thẳng'], kho: ['hao lực lượng', 'thêm lực lượng'], sang: ['giảm sẵn sàng', 'tăng sẵn sàng'] };
  const GOODDOWN = new Set(['inf', 'une', 'thn', 'met', 'cang']);
  function effHints(effs, full) {
    const r = [];
    for (const e of effs) {
      if (e.k === '#' || e.k === '>' || (e.d && !full)) continue;
      const g = GROUPS[e.k], t = g ? `${g} ${e.v > 0 ? 'ủng hộ' : 'phản đối'}` : HINT[e.k][e.v > 0 ? 1 : 0];
      r.push({ t: t + (e.d ? ` (sau ${e.d} tháng)` : ''), good: GOODDOWN.has(e.k) ? e.v < 0 : e.v > 0 });
    }
    return r;
  }
  W.hints = function (S, d, i, full) {
    const s = W.lib[d.id], o = optsOf(s, d)[i], r = effHints(o.eff, full);
    if (o.bo && d.b2 !== undefined) o.bo.forEach((v, j) => v && r.push({ t: `${W.MIN[S.country][j ? d.b2 : d.b].name} ${v > 0 ? 'hài lòng' : 'bất mãn'}`, good: v > 0 }));
    if (full && o.fail) r.push({ t: `rủi ro thất bại ${W.risk(S, d, i)}%`, good: false });
    if (full && (s.sau || o.eff.some(e => e.k === '>'))) r.push({ t: 'chuyện sẽ còn tiếp', good: null });
    return r;
  };

  // ---------- Hành động chủ động ----------
  const act = (S, e) => apply(S, parseEff(e));
  W.actions = {
    hop: { name: 'Họp nội các', desc: 'Nghe bộ trưởng tranh luận, thấy rủi ro và tác động chậm của mọi hồ sơ tháng này.', cd: 0,
      ok: S => !S.met && S.desk.length > 0, run: S => { S.met = true; return 'Nội các đã nêu ý kiến trên từng hồ sơ.'; } },
    phatbieu: { name: 'Phát biểu trước dân', desc: 'Tăng ủng hộ. Phản tác dụng khi niềm tin dưới 35.', cd: 4,
      run: S => { if (S.tin > 35) { act(S, 'all+3 tin+1 vc-4'); return 'Bài phát biểu chạm đến nhiều người.'; } act(S, 'all-1 vc-4'); return 'Người xem tắt màn hình trước khi bài phát biểu kết thúc.'; } },
    quandoi: { name: 'Thăm quân đội', desc: 'Giữ lòng trung thành của quân đội.', cd: 4, run: S => { act(S, 'qd+6 bud-1'); return 'Các đơn vị tiếp đón trọng thị.'; } },
    chongtn: { name: 'Chiến dịch chống tham nhũng', desc: 'Giảm tham nhũng, tăng niềm tin. Đụng chạm cả quân đội và doanh nghiệp.', cd: 8, run: S => { act(S, 'thn-9 tin+4 qd-3 dn-3 vc-8'); return 'Hàng loạt hồ sơ được mở lại.'; } },
    vandong: { name: 'Vận động Quốc hội', desc: 'Tăng phiếu ủng hộ trong Quốc hội.', cd: 3, run: S => { act(S, 'qh+8 vc-5'); return 'Nhiều nghị sĩ hứa cân nhắc lại lá phiếu.'; } },
    thatchat: { name: 'Gói kiềm chế giá', desc: 'Hạ lạm phát, đổi lại tăng trưởng chậm đi.', cd: 6, run: S => { act(S, `inf-${Math.round(12 + Math.max(0, S.inf) * 1.2)} gro-8 une+3 dn-3 vc-6`); return 'Giá cả hạ nhiệt, nhiều công trình tạm dừng.'; } },
    intien: { name: 'In tiền trả nợ', desc: 'Giảm ngay 4% GDP nợ, nhưng đẩy lạm phát lên mạnh. Lạm dụng là mất tất cả.', cd: 2,
      run: S => { act(S, 'bud+40 tin-2 inf+' + Math.round(22 + Math.max(0, S.inf) * 1.5)); return 'Máy in chạy suốt đêm. Giá ngoài chợ đổi ngay sáng hôm sau.'; } },
  };
  W.doAction = function (S, k) {
    const a = W.actions[k]; if (S.over || S.slots < 1 || (S.cd[k] || 0) > S.m || (a.ok && !a.ok(S))) return null;
    S.slots--; S.cd[k] = S.m + a.cd; const t = a.run(S); if (k !== 'hop') addLog(S, a.name + '. ' + t); return t;
  };
  W.diplo = function (S, f, k) {
    const F = S.world[f], n = country(f).name, hard = F.per === 'cungran' ? 12 : F.per === 'thanthien' ? -10 : 0;
    if (S.over || foe(S, f) || S.slots < 1 || (S.cd[k + f] || 0) > S.m || (k === 'thuongmai' && S.deals.includes(f))) return null;
    let t; const ok = need => F.rel - hard + rnd(S) * 30 - 15 > need, go = v => F.rel = clamp(F.rel + v);
    S.slots--; S.cd[k + f] = S.m + 6;
    if (k === 'tham') { go(F.per === 'thanthien' ? 11 : F.per === 'cungran' ? 5 : 8); act(S, 'bud-1'); t = `Chuyến thăm ${n} diễn ra êm đẹp.`; }
    else if (k === 'thuongmai') {
      if (ok(58)) { S.deals.push(f); act(S, 'gro+3 dn+3 nd-1'); go(5); t = `Ký hiệp định thương mại với ${n}.`; } else { go(-3); t = `${n} từ chối hiệp định, nói rằng chưa đến lúc.`; }
    } else if (k === 'vien') {
      if (F.eco > 35 && ok(62)) { act(S, 'bud+12'); go(-14); t = `${n} đồng ý cho vay ưu đãi.`; } else { go(-4); t = `${n} lịch sự từ chối hỗ trợ.`; }
    } else { act(S, 'bud-6'); go(14); F.stab = clamp(F.stab + 6); t = `${n} cảm ơn khoản viện trợ.`; }
    addLog(S, t); return t;
  };
  // Hợp tác cấp bộ: bộ của ta làm việc với bộ cùng mảng của nước kia
  const COOP = { tc: 'bud+5 inf-2', kt: 'gro+4 dn+3', nn: 'nd+5 inf-2', nl: 'inf-5 bud-2', gt: 'gro+3~6 bud-2', qp: 'qd+4 bud-1', ca: 'tin+2 thn-2', ng: 'world+2', tl: 'tin+3 nd+1', yt: 'gi+4 tin+1',
    gd: 'tr+4 gro+2~12', ld: 'ld+3 une-2', vh: 'all+1 tr+2', tp: 'tin+2 thn-2', tt: 'thn-3', dp: 'tl+3 bud-1', kc: 'gro+4~8 tr+2 bud-2', mt: 'mt+5' };
  W.coopHints = role => effHints(parseEff(COOP[role]), true);
  W.coop = function (S, f, role) {
    const F = S.world[f], i = W.leadMin(S.country, role); if (S.over || !F || foe(S, f) || !COOP[role] || S.slots < 1 || (S.cd['bo' + f] || 0) > S.m) return null;
    S.slots--; S.cd['bo' + f] = S.m + 9; const mine = W.MIN[S.country][i].name, theirs = W.MIN[f][W.leadMin(f, role)].name, hard = F.per === 'cungran' ? 10 : F.per === 'thanthien' ? -8 : 0;
    const ok = F.rel - hard + (S.min[i].cap - 50) * .4 + rnd(S) * 30 - 15 > 42; let t;
    if (ok) { act(S, COOP[role]); F.rel = clamp(F.rel + 4); t = `${mine} và ${theirs} của ${country(f).name} ký thỏa thuận hợp tác.`; }
    else { F.rel = clamp(F.rel - 2); t = `${theirs} của ${country(f).name} hoãn cuộc gặp với ${mine}.`; }
    mlog(S, i, t); addLog(S, t); return t;
  };
  W.friends = (S, f) => Object.keys(S.world).filter(g => g !== f).map(g => [g, S.rels[relKey(f, g)]]).sort((a, b) => b[1] - a[1]);
  W.ecoIndex = S => clamp(55 + (S.gro - 2.5) * 5 - pos(S.inf - 4) * 1.5 - pos(S.une - 6) * 2 - pos(S.debt - 90) * .1);
  W.startProject = function (S, k) {
    if (S.over || S.slots < 1 || S.projects.length >= 3 || S.projects.some(p => p.k === k) || S.doneProj.includes(k)) return null;
    const p = PROJECTS[k]; S.slots--; S.projects.push({ k, name: p[0], cost: p[1], left: p[2], total: p[2] }); fiscal(S);
    addLog(S, `Khởi công: ${p[0]}.`); return `Đã khởi công ${p[0]}.`;
  };
  W.setPolicy = function (S, tax, sp, rate, defBud) {
    if (S.over || S.slots < 1) return null;
    const dt = k => (tax[k] ?? S.tax[k]) - S.tax[k], d = k => (sp[k] ?? S.sp[k]) - S.sp[k];
    const size = Object.keys(S.tax).reduce((a, k) => a + Math.abs(dt(k)) * .5, 0) + Object.keys(S.sp).reduce((a, k) => a + Math.abs(d(k)), 0);
    const newRate = S.gov === 'coll' && rate !== undefined && rate !== S.rate;
    if (size < .01 && !newRate) return null;
    S.slots--;
    if (size >= .01) {
      if (S.gov === 'coll') {
        const cost = 4 + size * 2.2;
        if (S.vc < cost) return { ok: false, t: `Ban lãnh đạo chưa đồng thuận. Cần ${Math.ceil(cost)} vốn chính trị.` };
        S.vc -= cost;
      } else {
        const p = S.qh + (S.gov === 'parl' ? 24 : 12) - size * 3.5 + rnd(S) * 30 - 15;
        if (p < 50) { S.qh = clamp(S.qh - 2); addLog(S, 'Quốc hội bác đề xuất ngân sách.'); return { ok: false, t: 'Quốc hội bác bỏ. Hãy đề xuất thay đổi nhỏ hơn hoặc vận động thêm.' }; }
        S.qh = clamp(S.qh - size * .8);
      }
      const ad = (k, v) => S.grp[k] = clamp(S.grp[k] + clamp(v, -10, 6));
      ad('gi', d('as') * 2 + d('yt') * 1.5); ad('ld', d('as') - dt('td') - dt('tn') * .4); ad('tl', d('gd') + d('yt') - dt('tn') * .8); ad('dn', -dt('dn') * .8); ad('tr', d('gd') * 2 + d('nc'));
      S.qd = clamp(S.qd + clamp(d('qp') * 4, -15, 8)); S.inf += dt('td') * .12;
      const qp0 = S.sp.qp;
      Object.assign(S.tax, tax); Object.assign(S.sp, sp);
      if (defBud) S.defBud = { ...S.defBud, ...defBud };
      else if (S.sp.qp !== qp0 && W.syncDefBud) W.syncDefBud(S, S.sp.qp);
      fiscal(S);
    }
    if (newRate) S.rate = rate;
    addLog(S, newRate && size < .01 ? `Đặt lãi suất ${rate}%.` : 'Ngân sách mới có hiệu lực.');
    return { ok: true, t: newRate && size < .01 ? `Lãi suất mới: ${rate}%.` : 'Ngân sách mới được thông qua.' };
  };

  // ---------- Các nước còn lại ----------
  const DUO = [
    [r => r > 60, 2, 'ký hiệp định thương mại với', (a, b) => { a.eco += 4; b.eco += 4; }],
    [r => r < 38, -4, 'áp thuế trả đũa hàng hóa từ', (a, b) => { a.eco -= 3; b.eco -= 4; }],
    [r => r < 30, 14, 'nối lại đối thoại với', () => { }],
    [r => r > 50, 3, 'mở đường bay và miễn thị thực với', (a, b) => { b.eco += 2; }],
    [r => r < 45, -5, 'triệu hồi đại sứ tại', () => { }],
    [r => r > 45, 4, 'lập quỹ nghiên cứu chung với', a => { a.eco += 2; }],
    [r => r > 35 && r < 60, 5, 'thỏa thuận chia sẻ dữ liệu thời tiết với', () => { }],
  ];
  const newPer = (w, S) => { w.per = pick(S, Object.keys(W.personalities)); };
  const SOLO = [
    [w => w.eco > 60, 'công bố quý tăng trưởng cao nhất nhiều năm', w => { w.stab += 3; }],
    [w => w.eco < 35, 'rơi vào suy thoái', w => { w.stab -= 6; }],
    [w => w.stab < 35, 'thay toàn bộ nội các sau làn sóng phản đối', (w, S) => { w.stab += 18; newPer(w, S); }],
    [w => w.stab > 50, 'tổ chức bầu cử, đường lối đối ngoại thay đổi', newPer],
    [w => w.eco > 45, 'mở rộng chương trình nghiên cứu', w => { w.eco += 3; }],
    [() => true, 'hứng chịu đợt thời tiết cực đoan', w => { w.eco -= 5; }],
    [w => w.eco < 55, 'công bố gói kích thích kinh tế', w => { w.eco += 6; }],
  ];
  function worldStep(S) {
    const ids = Object.keys(S.world); S.news = [];
    for (const f of ids) {
      const w = S.world[f], k = f === 'vn' ? 1.3 : 1;
      w.eco = clamp(w.eco + (rnd(S) - .5) * 4 + (55 * k - w.eco) * .02, 5, 95); w.stab = clamp(w.stab + (rnd(S) - .5) * 4 + (w.eco - 50 * k) * .02, 5, 95);
      w.gdp = Math.round((w.gdp || country(f).gdp0 || 500) * (1 + ((w.eco - 45) * .00008 + (w.war ? -.0018 : .0012))) * 10) / 10;
      w.rel = clamp(w.rel + ((S.deals.includes(f) ? 58 : 47) * (S.country === 'vn' ? 1.3 : 1) - w.rel) * .012);
    }
    for (let i = 0; i < 2; i++) {
      const a = pick(S, ids), b = pick(S, ids.filter(x => x !== a)), k = relKey(a, b), c = DUO.filter(n => n[0](S.rels[k]));
      if (c.length && rnd(S) < .7) { const n = pick(S, c); S.rels[k] = clamp(S.rels[k] + n[1]); n[3](S.world[a], S.world[b]); S.news.push(`${country(a).name} ${n[2]} ${country(b).name}.`); }
      else { const w = S.world[a], s = pick(S, SOLO.filter(x => x[0](w))); s[2](w, S); S.news.push(`${country(a).name} ${s[1]}.`); }
    }
  }
  W.worldEco = S => { const w = Object.values(S.world); return w.reduce((a, x) => a + x.eco, 0) / w.length; };

  // ---------- Một tháng ----------
  W.endMonth = function (S) {
    if (S.over) return null;
    const rep = { auto: [], bo: [], notes: [], before: snap(S) };
    for (const d of [...S.desk]) {
      const s = W.lib[d.id];
      // Bộ giỏi thường chọn đúng và không làm mất lòng tin; bộ yếu thì phó mặc cho may rủi
      const cap = S.min[d.b].cap; rep.auto.push(W.resolve(S, d.uid, d.plan ?? planOf(S, d), true));
      if (s.type === 'kh') act(S, 'all-4 tin-5 qh-2'); else act(S, cap < 48 ? 'tin-4 all-1 qh-1' : 'tin-3 qh-1'); // nguyên thủ bỏ trống ghế
    }
    for (const d of [...S.brief]) rep.bo.push(W.resolve(S, d.uid, d.plan, true));
    S.m++; S.slots = W.SLOTS; S.giao = 0; S.met = false;
    const dueE = S.delayed.filter(x => x.m <= S.m); S.delayed = S.delayed.filter(x => x.m > S.m);
    for (const x of dueE) apply(S, [{ ...x.e, d: 0 }], x);
    for (const p of S.projects) {
      if (rnd(S) < .05 + S.tn * .0012) { p.late = (p.late || 0) + 1; continue; }
      if (--p.left <= 0) { act(S, PROJECTS[p.k][3]); S.doneProj.push(p.k); rep.notes.push(`Hoàn thành dự án ${p.name}${p.late ? `, chậm ${p.late} tháng` : ''}.`); addLog(S, `Hoàn thành ${p.name}.`); }
    }
    S.projects = S.projects.filter(p => p.left > 0);
    worldStep(S); minStep(S, rep); if (W.milStep) W.milStep(S, rep);
    // Kinh tế
    fiscal(S);
    if (S.gov !== 'coll') S.rate += (clamp(2 + 1.25 * (S.inf - 1), .5, 30) - S.rate) * .2;
    const sv = S.sp, years = S.m / 12, real = S.rate - S.inf, shock = S.shocks.reduce((a, x) => a + x.v, 0);
    for (const x of S.shocks) x.left--; S.shocks = S.shocks.filter(x => x.left > 0);
    const tgt = S.pot - .5 + shock + (sv.ht - 4) * .25 + (sv.gd - 5) * .12 + (sv.nc - 1) * .35 - (S.tax.dn - 22) * .06 - (S.tax.tn - 20) * .04 - clamp(real - 1, -6, 8) * .15
      - pos(S.inf - 10) * .1 - pos(S.debt - 110) * .02 + (W.worldEco(S) - 55) * .05 + (S.def - 3) * .08 + q(S, 'kt') * .5 + q(S, 'gt') * .3 + q(S, 'kc') * .3;
    S.gro += (clamp(tgt, -12, 11) - S.gro) * .18;
    const vn = S.country === 'vn';
    const anchor = (2.3 + pos(S.gro - S.pot - 1) * .6 + pos(S.debt - 85) * .09 + pos(S.def - 5) * .55 - clamp(real - 1, -12, 10) * .35 + pos(S.inf - 8) * .93 - q(S, 'nl') * .4 + (rnd(S) - .5) * 1.6) * (vn ? .7 : 1);
    S.inf = Math.max(-1, S.inf + (anchor - S.inf) * .1);
    // Sốc giá từ bên ngoài, mạnh dần theo thời gian
    if (S.m - (S.lastShock ?? 6) > 16 && rnd(S) < .07) {
      S.lastShock = S.m; const k = (2.5 + rnd(S) * 4) * (1 + years * .09) * (S.doneProj.includes('luongthuc') ? .6 : 1) * (S.debt > 100 ? 1.35 : 1);
      S.inf += k; const t = pick(S, ['Giá năng lượng thế giới tăng vọt', 'Đứt gãy chuỗi cung ứng toàn cầu', 'Mất mùa ở nhiều nước xuất khẩu', 'Cước vận tải biển tăng gấp ba', 'Nhà đầu tư tháo chạy khỏi các đồng tiền nhỏ']);
      rep.notes.push(`${t}. Lạm phát tăng thêm ${k.toFixed(1)} điểm.`); addLog(S, t + '.');
    }
    S.une = clamp(S.une + (5.2 * (vn ? .7 : 1) - (S.gro - S.pot) * .9 - S.une) * .08, 1.5, 45);
    S.eff += (S.rate * .6 + 1.2 + pos(S.debt - 90) * .02 - S.eff) * .03;
    S.debt = Math.max(0, S.debt + (W.ngansachDay ? 0 : S.def / 12) - S.debt * (S.gro + S.inf) / 1200); S.gdp *= 1 + S.gro / 1200;
    if (S.gdpNom !== undefined) S.gdpNom = Math.round(S.gdpNom * (1 + (S.gro + Math.max(-2, Math.min(8, S.inf * .35))) / 1200) * 10) / 10;
    // Xã hội, chính trị. Kỳ vọng của dân tăng dần theo năm nên giữ ghế lâu ngày càng khó.
    const com = 53 - 1.1 * (S.une - 5.2 * (vn ? .7 : 1)) - 1.2 * pos(S.inf - 4) + clamp(1.6 * (S.gro - 2), -8, 8) - Math.min(42, years * 1.7) - pos(S.tn - 45) * .12;
    const T = { ld: com - pos(S.une - 6) * .8 - (S.tax.td - 10) * .9 - (S.tax.tn - 20) * .4, tl: com - (S.tax.tn - 20) * .7 + (sv.yt - 5) * 1.8 + (sv.gd - 5) * 1.8,
      dn: com - (S.tax.dn - 22) * 1.1 + (sv.ht - 4) * 2 - (sv.hc - 3) * 2, nd: com + (sv.ht - 4) * 1.5 + (sv.as - 9) * 1.2 + (S.mt - 50) * .12,
      tr: com + (sv.gd - 5) * 2.6 + (sv.nc - 1) * 3 + (S.mt - 50) * .15, gi: com + (sv.as - 9) * 2 + (sv.yt - 5) * 2.6 - pos(S.inf - 3) * .5 };
    T.gi += q(S, 'yt') * 6; T.tl += q(S, 'gd') * 5; T.ld += q(S, 'ld') * 6; T.nd += q(S, 'nn') * 6; T.tr += q(S, 'vh') * 4 + q(S, 'dp') * 4; T.dn += q(S, 'kt') * 5;
    for (const g in T) S.grp[g] = clamp(S.grp[g] + (clamp(T[g] * (vn ? 1.3 : 1), 3, vn ? 96 : 88) - S.grp[g]) * .06);
    const ap = W.approval(S);
    S.tin = clamp(S.tin + (clamp((.62 * ap + .25 * (100 - S.tn) + 6 + q(S, 'tp') * 5 + q(S, 'ca') * 4 + q(S, 'tl') * 2) * (vn ? 1.3 : 1)) - S.tin) * .05);
    S.qd = clamp(S.qd + (clamp((56 + 6 * (sv.qp - 2.5) + .45 * (S.tin - 50) + .2 * (ap - 50) - years * .5 - pos(S.inf - 10) * .5 + q(S, 'qp') * 5 + (S.min[W.leadMin(S.country, 'qp')].loyal - 52) * .12) * (vn ? 1.3 : 1)) - S.qd) * .05);
    S.qh = clamp(S.qh + (clamp((ap * .75 + 16 - (S.gov === 'parl' ? 5 : 0)) * (vn ? 1.3 : 1)) - S.qh) * .05);
    S.vc = clamp(S.vc + 3 * (vn ? 1.3 : 1) + (ap - 50) / 12); S.tn = clamp(S.tn + .28 * (vn ? .7 : 1) + (3 - sv.hc) * .1 - q(S, 'tt') * .2); S.mt = clamp(S.mt - .06 * (vn ? .7 : 1) + q(S, 'mt') * .12 * (vn ? 1.3 : 1));
    S.coup = clamp(pos(52 - S.qd) * 1.5 + pos(44 - S.tin) * .9 + pos(40 - ap) * .9 + pos(S.inf - 12) * .6 + (W.warCoup ? W.warCoup(S) : 0));
    // Bỏ phiếu định kỳ: thua không kết thúc ván, nhưng mở đường cho đảo chính
    const G = W.govs[S.gov];
    if (S.m % G.vote === 0) {
      const v = clamp((S.gov === 'pres' ? ap : S.gov === 'parl' ? (ap + S.qh) / 2 : (S.qh + S.vc) / 2) + (rnd(S) - .5) * 10);
      if (v >= 45) { act(S, 'tin+8 qd+4 qh+6 vc+15'); rep.notes.push(`${G.voteName}: đạt ${v.toFixed(0)}%. Uy tín được củng cố.`); }
      else { act(S, 'tin-14 qd-9 qh-8 vc-20'); rep.notes.push(`${G.voteName}: chỉ đạt ${v.toFixed(0)}%. ${S.address} giữ được ghế nhờ dàn xếp, nhưng tính chính danh lung lay và quân đội bắt đầu bàn tán.`); }
      addLog(S, rep.notes[rep.notes.length - 1]);
    }
    // Kết thúc ván: chỉ có hai đường
    S.hyper = S.inf >= 40 ? S.hyper + 1 : 0;
    if (S.hyper >= 3) S.over = { kind: 'lamphat' };
    else if (S.hyper) rep.notes.push(`SIÊU LẠM PHÁT tháng thứ ${S.hyper}. Đến tháng thứ 3, nền kinh tế sụp đổ.`);
    if (!S.over && S.coup > 50 && rnd(S) < (S.coup - 45) / 260) {
      S.coupTries++;
      if (rnd(S) * 100 < S.coup + 8) S.over = { kind: 'daochinh' };
      else { act(S, 'qd+12 tin+6 vc-15 bud-6 dn-5'); S.queue.unshift({ id: 'sau_daochinh', m: S.m }); rep.notes.push('Đêm qua có âm mưu đảo chính. Các đơn vị trung thành đã giữ được Thủ đô.'); addLog(S, 'Dập tắt một âm mưu đảo chính.'); }
    }
    S.hist.push(snap(S)); rep.after = snap(S);
    if (S.over) { S.over.m = S.m; S.desk = []; S.brief = []; addLog(S, S.over.kind === 'lamphat' ? 'Nền kinh tế sụp đổ vì siêu lạm phát.' : 'Quân đội chiếm Thủ đô.'); }
    else deal(S);
    return rep;
  };
  W._ = { rnd, pick, clamp, act, addLog, keyStats, diff, mlog, country, me, pos, snap }; // dùng cho các module mở rộng
  Object.assign(W, { GROUPS, DOMAINS, TYPES, TAXES, SPEND, PROJECTS, STAT, country, fits, fiscal, optsOf });
})(typeof window !== 'undefined' ? window : globalThis);
