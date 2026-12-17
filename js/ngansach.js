// Hệ thống Ngân sách đa tầng: Ngân khố (tỷ USD), Ngoại hối (tỷ USD), Thuế hải quan và 4 tiểu mục Ngân sách Quốc phòng.
(function (root) {
  const W = root.WLS = root.WLS || {};

  // 4 tiểu mục của Ngân sách Quốc phòng (% GDP mỗi năm; mặc định cộng lại = 2.5% GDP)
  W.DEF_BUD = {
    duytri: ['Lương & duy trì lực lượng', .4, 4.0, 1.3, 'Nuôi quân thường trực và bảo dưỡng 5 quân chủng. Quyết định mức sẵn sàng chiến đấu.'],
    muasam: ['Mua sắm & dự trữ đạn dầu', .1, 3.0, .6, 'Nạp kho đạn dược, nhiên liệu quân sự và chi trả các đơn hàng trang bị.'],
    nc: ['Nghiên cứu vũ khí (R&D)', 0, 2.0, .3, 'Cấp vốn cho các chương trình vũ khí mới và tăng tỷ lệ thử nghiệm thành công.'],
    tacchien: ['Quỹ tác chiến & phòng thủ', 0, 2.0, .3, 'Chi trả cho đòn tấn công, phòng không và hậu cần khẩn cấp khi có chiến tranh.'],
  };

  W.ngansachInit = function (S) {
    const c = W.country(S.country), vn = S.country === 'vn';
    if (S.gdpNom === undefined) {
      const base = (c && c.gdp0) || 500;
      S.gdpNom = Math.round(base * (vn ? 1.3 : 1) * (S.gdp / 100) * 10) / 10;
    }
    if (S.cash === undefined) S.cash = Math.round(S.gdpNom * (vn ? .078 : .06) * 100) / 100;
    if (S.fx === undefined) S.fx = Math.round(S.gdpNom * (vn ? .156 : .12) * 100) / 100;
    if (!S.defBud) {
      S.defBud = Object.fromEntries(Object.entries(W.DEF_BUD).map(([k, v]) => [k, v[3]]));
      if (S.sp && Math.abs(S.sp.qp - 2.5) > .01) W.syncDefBud(S, S.sp.qp);
    }
    if (!S.tariff) S.tariff = { nangluong: 4, luongthuc: 4, khoangsan: 4, congnghiep: 8, congnghe: 5, vukhi: 6 };
    if (S.customsRev === undefined) S.customsRev = 0;
    if (S.tradeRev === undefined) S.tradeRev = 0;
    if (!S.tradeFlow) S.tradeFlow = { expUsd: 0, impUsd: 0, customsUsd: 0 };
    if (!S.loans) S.loans = [];
  };

  W.syncDefBud = function (S, qp) {
    if (!S.defBud) return;
    const sum = Object.values(S.defBud).reduce((a, b) => a + b, 0) || 2.5;
    const r = qp / sum;
    for (const k in S.defBud) S.defBud[k] = Math.round(Math.max(W.DEF_BUD[k][1], Math.min(W.DEF_BUD[k][2], S.defBud[k] * r)) * 100) / 100;
    const s2 = Object.values(S.defBud).reduce((a, b) => a + b, 0);
    S.defBud.duytri = Math.max(W.DEF_BUD.duytri[1], Math.round((S.defBud.duytri + qp - s2) * 100) / 100);
  };

  // Điều chỉnh nội bộ 4 tiểu mục quốc phòng mà giữ nguyên tổng (không cần thông qua Quốc hội)
  W.setDefBud = function (S, next) {
    if (S.over || !next || !S.defBud) return null;
    const clean = {};
    for (const [k, [, lo, hi]] of Object.entries(W.DEF_BUD)) {
      const v = Number(next[k] ?? S.defBud[k]);
      if (!Number.isFinite(v)) return null;
      clean[k] = Math.round(Math.max(lo, Math.min(hi, v)) * 100) / 100;
    }
    const tot = Math.round(Object.values(clean).reduce((a, b) => a + b, 0) * 100) / 100;
    if (Math.abs(tot - S.sp.qp) <= .15) {
      S.defBud = clean;
      S.sp.qp = tot;
      W.fiscal(S);
      return { ok: true, t: `Đã phân bổ lại ngân sách quốc phòng (${tot.toFixed(2).replace('.', ',')}% GDP · ${(tot / 100 * S.gdpNom).toFixed(1).replace('.', ',')} tỷ USD/năm).` };
    }
    return W.setPolicy(S, {}, { qp: tot }, undefined, clean);
  };

  W.fiscalExtra = function (S) {
    const g = S.gdpNom || 500;
    if (S.tradeFlow) {
      S.customsRev = Math.min(2.2, Math.max(0, (S.tradeFlow.customsUsd || 0) / g * 100 * .4));
      const netExport = Math.min(g * .01, Math.max(0, (S.tradeFlow.expUsd || 0) * .008));
      S.tradeRev = netExport / g * 100;
    }
    S.revUsd = (S.rev || 0) / 100 * g;
    S.spendUsd = (S.spend || 0) / 100 * g;
    S.intrUsd = (S.intr || 0) / 100 * g;
    S.defUsd = (S.def || 0) / 100 * g;
  };

  // Dòng tiền ngân khố & nạp kho quốc phòng hàng ngày (360 ngày = 1 năm ngân sách)
  W.ngansachDay = function (S) {
    W.ngansachInit(S);
    W.fiscal(S);
    const g = S.gdpNom || 500, { clamp } = W._;
    const dailyNetUsd = ((S.rev - S.spend - S.intr) / 100 * g) / 360;
    if (S.cash + dailyNetUsd >= 0) {
      S.cash += dailyNetUsd;
      const capCash = g * .18;
      if (S.cash > capCash && S.debt > 0) {
        const pay = Math.min(S.cash - capCash, S.debt / 100 * g);
        S.cash -= pay;
        S.debt = Math.max(0, S.debt - pay / g * 100);
      }
    } else {
      const borrowUsd = -(S.cash + dailyNetUsd);
      S.cash = 0;
      S.debt += borrowUsd / g * 100;
    }
    // Thanh toán lãi/trả nợ song phương
    if (S.loans.length) {
      for (let i = 0; i < S.loans.length; i++) {
        const l = S.loans[i]; if (l.left <= 0) continue;
        l.left--;
        const dayPay = l.amt / l.days;
        if (l.dir === 'borrow') {
          S.fx = Math.max(0, S.fx - dayPay * (1 + l.rate / 100 / 360));
          S.debt = Math.max(0, S.debt - dayPay / g * 100);
        } else {
          S.fx += dayPay * (1 + l.rate / 100 / 360);
        }
      }
      S.loans = S.loans.filter(l => l.left > 0);
    }

    // Kho đạn dược & nhiên liệu quân sự nạp theo ngân sách mua sắm và tồn kho năng lượng
    if (S.mil) {
      if (S.mil.ammo === undefined) S.mil.ammo = 70;
      if (S.mil.fuel === undefined) S.mil.fuel = 70;
      const vn = S.country === 'vn' ? 1.3 : 1;
      const eOk = !S.stock || S.stock.nangluong > 8 ? 1 : .35;
      const addAmmo = (S.defBud.muasam * .45 * vn - .08) / 3;
      const addFuel = (S.defBud.muasam * .45 * vn * eOk - .08) / 3;
      S.mil.ammo = clamp(S.mil.ammo + addAmmo, 0, 100);
      S.mil.fuel = clamp(S.mil.fuel + addFuel, 0, 100);
      if (S.war) {
        const drain = S.war.the === 'cong' ? .9 : S.war.the === 'thu' ? .35 : .6;
        S.mil.ammo = clamp(S.mil.ammo - drain, 0, 100);
        S.mil.fuel = clamp(S.mil.fuel - drain * .95, 0, 100);
      }
    }
    // Khủng hoảng ngoại hối kéo nhẹ lạm phát
    if (S.fx < g * .012) S.inf = Math.min(80, S.inf + .005);
  };

  // Giao dịch tài chính song phương (vay / cho vay bằng tỷ USD)
  W.bondCmd = function (S, f, kind, amtUsd) {
    W.ngansachInit(S);
    const F = S.world[f]; if (S.over || !F || (S.war && S.war.f === f)) return null;
    const amt = Math.round(Math.max(1, Number(amtUsd) || 0) * 10) / 10;
    if (!Number.isFinite(amt) || amt <= 0) return null;
    const { rnd, addLog, clamp } = W._, nm = W.country(f).name, fGdp = F.gdp || 500;
    if (kind === 'vay') {
      if (S.loans.filter(l => l.dir === 'borrow').length >= 3) return { ok: false, t: 'Đã có quá nhiều khoản vay song phương đang trả.' };
      if (amt > fGdp * .08) return { ok: false, t: `${nm} không đủ quy mô vốn để cho vay ${amt.toFixed(1)} tỷ USD.` };
      const ok = F.rel + (F.per === 'thanthien' ? 10 : F.per === 'cungran' ? -10 : 0) + rnd(S) * 24 - 12 > 45;
      if (!ok) { F.rel = clamp(F.rel - 2); return { ok: false, t: `${nm} từ chối khoản vay ${amt.toFixed(1)} tỷ USD.` }; }
      const rate = Math.max(2.5, Math.round((S.rate + 1.5 - (F.rel - 50) * .04) * 10) / 10);
      S.fx += amt; S.cash += amt; S.debt += amt / S.gdpNom * 100;
      S.loans.push({ f, dir: 'borrow', amt, rate, days: 360, left: 360 });
      F.rel = clamp(F.rel - 3);
      const t = `Vay ${amt.toFixed(1).replace('.', ',')} tỷ USD từ ${nm} (lãi suất ${rate.toFixed(1).replace('.', ',')}%/năm, kỳ hạn 12 tháng).`;
      addLog(S, t); return { ok: true, t };
    }
    if (kind === 'chovay') {
      if (amt > S.fx * .6) return { ok: false, t: 'Dự trữ ngoại hối không đủ để cho vay khoản này.' };
      const rate = Math.max(3.5, Math.round((6.5 - (F.stab - 50) * .05) * 10) / 10);
      S.fx -= amt; S.cash = Math.max(0, S.cash - amt * .5);
      S.loans.push({ f, dir: 'lend', amt, rate, days: 360, left: 360 });
      F.rel = clamp(F.rel + Math.min(12, 3 + amt / Math.max(20, fGdp) * 120));
      F.eco = clamp(F.eco + 3);
      const t = `Cho ${nm} vay ${amt.toFixed(1).replace('.', ',')} tỷ USD (lãi suất ${rate.toFixed(1).replace('.', ',')}%/năm).`;
      addLog(S, t); return { ok: true, t };
    }
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
