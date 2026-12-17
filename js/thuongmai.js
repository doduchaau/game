// Hệ thống Thương mại Quốc tế 6 nhóm hàng hóa chiến lược & thị trường giá biến động theo ngày
(function (root) {
  const W = root.WLS = root.WLS || {};

  W.GOODS = {
    nangluong:  { idx: 0, name: 'Năng lượng',            unit: 'tr. thùng/ngày', base: 80,  min: 40,  max: 195, consBase: 48, note: 'Dầu thô, khí đốt và điện lực cho sản xuất & quân sự.' },
    luongthuc:  { idx: 1, name: 'Lương thực & nông sản', unit: 'tr. tấn/tháng', base: 100, min: 60,  max: 195, consBase: 50, note: 'Ngũ cốc và thực phẩm thiết yếu ảnh hưởng trực tiếp lòng dân.' },
    khoangsan:  { idx: 2, name: 'Khoáng sản & đất hiếm', unit: 'chỉ số',        base: 90,  min: 45,  max: 185, consBase: 45, note: 'Quặng kim loại, đất hiếm và vật liệu cho công nghiệp nặng.' },
    congnghiep: { idx: 3, name: 'Hàng công nghiệp',      unit: 'tỷ USD/lô',     base: 100, min: 60,  max: 175, consBase: 48, note: 'Máy móc, linh kiện chế tạo và hàng hóa xuất khẩu chủ lực.' },
    congnghe:   { idx: 4, name: 'Công nghệ & bán dẫn',  unit: 'chỉ số',        base: 120, min: 65,  max: 240, consBase: 42, note: 'Chip, phần mềm và thiết bị cao cấp giúp tăng trưởng bền vững.' },
    vukhi:      { idx: 5, name: 'Khí tài & phụ tùng',    unit: 'chỉ số',        base: 130, min: 70,  max: 255, consBase: 36, note: 'Đạn dược, linh kiện quốc phòng và hợp đồng bảo dưỡng quân đội.' },
  };
  const GK = Object.keys(W.GOODS);

  function cProd(c, k, isVn) {
    const idx = W.GOODS[k].idx;
    const raw = (c && c.prod && c.prod[idx] !== undefined) ? c.prod[idx] : 45;
    return Math.min(100, raw * (isVn ? 1.3 : 1));
  }

  function cCons(S, k) {
    const g = W.GOODS[k], groAdj = (S.gro - 3) * 1.1;
    let warAdj = 0;
    if (S.war) {
      if (k === 'nangluong') warAdj = 14;
      else if (k === 'vukhi') warAdj = 18;
      else if (k === 'khoangsan' || k === 'luongthuc') warAdj = 7;
    }
    const vnAdj = S.country === 'vn' ? .88 : 1;
    return Math.max(18, (g.consBase + groAdj + warAdj) * vnAdj);
  }

  // 1 điểm tồn kho tương ứng ~0.1% GDP (theo giá thị trường), giúp tỷ USD cân xứng ở cả nước nhỏ lẫn siêu cường
  function ptUsd(S, price, base) {
    const g = S.gdpNom || 500;
    return Math.max(.02, g * .001 * (price / base));
  }

  W.tradeInit = function (S) {
    const { clamp } = W._, c = W.country(S.country), vn = S.country === 'vn';
    if (!S.mkt) {
      S.mkt = {};
      for (const k of GK) {
        const b = W.GOODS[k].base;
        S.mkt[k] = { p: b, p0: b, chg: 0, sup: 100, dem: 100, target: b, hist: [b] };
      }
    }
    if (!S.stock) {
      S.stock = {};
      for (const k of GK) S.stock[k] = clamp(Math.round((38 + cProd(c, k, vn) * .45) * (vn ? 1.15 : 1)), 28, 95);
    }
    S.contracts = S.contracts || [];
    S.shipments = S.shipments || [];
    S.embargo = S.embargo || {};
    if (!S.autoTrade) S.autoTrade = { nangluong: true, luongthuc: true, khoangsan: false, congnghiep: false, congnghe: false, vukhi: false };
    if (!S.tariff) S.tariff = { nangluong: 4, luongthuc: 4, khoangsan: 4, congnghiep: 8, congnghe: 5, vukhi: 6 };
    if (!S.tradeFlow || (S.tradeFlow.expUsd === 0 && S.tradeFlow.impUsd === 0)) {
      const g = S.gdpNom || 500;
      let exp0 = 0, imp0 = 0, cus0 = 0;
      for (const k of GK) {
        const p = cProd(c, k, vn), cs = cCons(S, k);
        if (p >= cs) exp0 += g * (.012 + (p - cs) * .0007);
        else imp0 += g * (.01 + (cs - p) * .0008);
        cus0 += (g * (.008 + Math.max(0, cs - p) * .0007)) * ((S.tariff[k] || 5) / 100);
      }
      S.tradeFlow = { expUsd: Math.round(exp0 * 10) / 10, impUsd: Math.round(imp0 * 10) / 10, customsUsd: Math.round(cus0 * 10) / 10 };
    }
  };

  W.tradeBalance = function (S) {
    W.tradeInit(S);
    const c = W.country(S.country), vn = S.country === 'vn';
    return GK.map(k => {
      const g = W.GOODS[k], prod = Math.round(cProd(c, k, vn)), cons = Math.round(cCons(S, k));
      return { k, name: g.name, unit: g.unit, prod, cons, net: prod - cons, stock: Math.round(S.stock[k] * 10) / 10, price: Math.round(S.mkt[k].p * 10) / 10, base: g.base, chg: S.mkt[k].chg, note: g.note };
    });
  };

  function inWarF(S, f) {
    return (S.war && S.war.f === f) || (S.wars && S.wars.some(w => w.a === f || w.b === f));
  }

  W.partnerQuote = function (S, f, k, side, pts) {
    W.tradeInit(S);
    const F = S.world[f], c = W.country(f), g = W.GOODS[k];
    if (!F || !c || !g) return { ok: false, reason: 'Không tìm thấy đối tác hoặc mặt hàng.' };
    if (S.war && S.war.f === f) return { ok: false, reason: `Đang có chiến tranh với ${c.name}.` };
    if (S.embargo[f]) return { ok: false, reason: `Đang cấm vận kinh tế với ${c.name}.` };
    if (F.rel < 20) return { ok: false, reason: `${c.name} đóng cửa thương mại vì quan hệ quá thấp.` };
    const fProd = cProd(c, k, f === 'vn'), mkt = S.mkt[k];
    if (side === 'buy' && fProd < 42) return { ok: false, reason: `${c.name} không có dư nguồn cung ${g.name.toLowerCase()}.` };
    const qty = Math.max(2, Math.min(20, Math.round(Number(pts) || 8)));
    const relMod = (50 - F.rel) * .0025;
    const prodMod = side === 'buy' ? -(fProd - 55) * .0022 : (65 - fProd) * .0016;
    const warMod = inWarF(S, f) ? (side === 'buy' ? .14 : .12) : 0;
    const unitIndex = Math.max(g.min, Math.min(g.max, Math.round(mkt.p * (1 + relMod + prodMod + warMod) * 10) / 10));
    const usd = Math.round(qty * ptUsd(S, unitIndex, g.base) * 100) / 100;
    const tariffPct = side === 'buy' ? (S.tariff[k] || 0) : 0;
    const customsUsd = Math.round(usd * tariffPct / 100 * 100) / 100;
    const totalUsd = Math.round((usd + customsUsd) * 100) / 100;
    const sameReg = c.region === W.country(S.country).region;
    const transitDays = W.hasBorder && W.hasBorder(S.country, f) ? 2 : sameReg ? 4 : 7;
    const fGdp = F.gdp || c.gdp0 || 500;
    const maxCapUsd = Math.max(1.5, fGdp * .035);
    if (usd > maxCapUsd) return { ok: false, reason: `Quy mô lô (${usd.toFixed(1)} tỷ USD) vượt năng lực giao ngay của ${c.name}.` };
    return { ok: true, f, k, side, qty, unitIndex, usd, tariffPct, customsUsd, totalUsd, transitDays, fProd: Math.round(fProd), rel: Math.round(F.rel) };
  };

  W.tradeSpot = function (S, f, k, side, pts) {
    if (S.over) return null;
    const q = W.partnerQuote(S, f, k, side, pts);
    if (!q.ok) return { ok: false, t: q.reason };
    const { clamp, addLog } = W._, nm = W.country(f).name, gName = W.GOODS[k].name.toLowerCase();
    if (side === 'buy') {
      if (S.fx < q.usd) return { ok: false, t: `Thiếu ngoại hối (${S.fx.toFixed(1)} < ${q.usd.toFixed(1)} tỷ USD).` };
      S.fx = Math.max(0, S.fx - q.usd);
      S.cash += q.customsUsd;
      S.tradeFlow.impUsd += q.usd * 2;
      S.tradeFlow.customsUsd += q.customsUsd * 2;
      S.shipments.push({ f, k, side: 'buy', pts: q.qty, usd: q.usd, left: q.transitDays, days: q.transitDays });
      S.world[f].rel = clamp(S.world[f].rel + 1.2);
      if (W.fiscal) W.fiscal(S);
      const t = `Đặt mua ${q.qty} điểm dự trữ ${gName} từ ${nm} (${q.usd.toFixed(2)} tỷ USD, giao trong ${q.transitDays} ngày).`;
      addLog(S, t); return { ok: true, t };
    } else {
      if (S.stock[k] < q.qty + 10) return { ok: false, t: `Tồn kho ${gName} không đủ dư để xuất khẩu an toàn.` };
      S.stock[k] = clamp(S.stock[k] - q.qty, 0, 100);
      S.shipments.push({ f, k, side: 'sell', pts: q.qty, usd: q.usd, left: q.transitDays, days: q.transitDays });
      S.world[f].rel = clamp(S.world[f].rel + 1);
      const t = `Xuất khẩu ${q.qty} điểm ${gName} sang ${nm} (thu ${q.usd.toFixed(2)} tỷ USD sau ${q.transitDays} ngày).`;
      addLog(S, t); return { ok: true, t };
    }
  };

  W.tradeContract = function (S, f, k, side, months) {
    if (S.over) return null;
    W.tradeInit(S);
    if (S.contracts.length >= 5) return { ok: false, t: 'Tối đa 5 hợp đồng thương mại dài hạn đang hiệu lực.' };
    if (S.contracts.some(c => c.f === f && c.k === k && c.side === side)) return { ok: false, t: 'Đã có hợp đồng tương tự với đối tác này.' };
    const q = W.partnerQuote(S, f, k, side, 6);
    if (!q.ok) return { ok: false, t: q.reason };
    if (q.rel < 38) return { ok: false, t: `${W.country(f).name} yêu cầu quan hệ tối thiểu 38 để ký hợp đồng dài hạn.` };
    const mLen = months === 12 ? 12 : 6, disc = side === 'buy' ? .93 : 1.05;
    const monthUsd = Math.round(q.usd * disc * 100) / 100;
    const { clamp, addLog } = W._;
    S.contracts.push({ f, k, side, pts: q.qty, usdPerMonth: monthUsd, priceLocked: Math.round(q.unitIndex * disc * 10) / 10, days: mLen * 30, left: mLen * 30 });
    S.world[f].rel = clamp(S.world[f].rel + 4);
    const t = `Ký hợp đồng ${mLen} tháng ${side === 'buy' ? 'nhập' : 'xuất'} ${W.GOODS[k].name.toLowerCase()} với ${W.country(f).name} (${monthUsd.toFixed(2)} tỷ USD/tháng).`;
    addLog(S, t); return { ok: true, t };
  };

  W.setTariff = function (S, k, pct) {
    W.tradeInit(S);
    if (S.over || !W.GOODS[k]) return null;
    const v = Math.round(Math.max(0, Math.min(45, Number(pct) || 0)));
    const prev = S.tariff[k];
    S.tariff[k] = v;
    if ((k === 'nangluong' || k === 'luongthuc') && v > prev && v > 18) S.inf = Math.min(80, S.inf + (v - prev) * .04);
    if (W.fiscal) W.fiscal(S);
    return { ok: true, t: `Thuế nhập khẩu ${W.GOODS[k].name.toLowerCase()}: ${v}%.` };
  };

  W.toggleEmbargo = function (S, f) {
    W.tradeInit(S);
    const F = S.world[f]; if (S.over || !F) return null;
    const { clamp, addLog } = W._, nm = W.country(f).name;
    if (S.embargo[f]) {
      delete S.embargo[f];
      F.rel = clamp(F.rel + 5);
      const t = `Dỡ bỏ lệnh cấm vận thương mại đối với ${nm}.`;
      addLog(S, t); return { ok: true, t };
    }
    S.embargo[f] = true;
    S.contracts = S.contracts.filter(c => c.f !== f);
    F.rel = clamp(F.rel - 15);
    const t = `Áp đặt cấm vận kinh tế lên ${nm}. Mọi hợp đồng song phương đã đình chỉ.`;
    addLog(S, t); return { ok: true, t };
  };

  W.toggleAutoTrade = function (S, k) {
    W.tradeInit(S);
    if (!W.GOODS[k]) return null;
    S.autoTrade[k] = !S.autoTrade[k];
    return { ok: true, t: `${S.autoTrade[k] ? 'Bật' : 'Tắt'} tự động nhập bù thiếu hụt ${W.GOODS[k].name.toLowerCase()}.` };
  };

  // Cập nhật thị trường toàn cầu, đơn hàng vận chuyển, hợp đồng & cân đối cung cầu hàng ngày
  W.tradeDay = function (S) {
    W.tradeInit(S);
    const { clamp, rnd, addLog } = W._, g = S.gdpNom || 500, myC = W.country(S.country), vn = S.country === 'vn';
    const hasWar = S.war || (S.wars && S.wars.length);

    // 1. Giá thị trường toàn cầu biến động theo cung/cầu 23 nước + chiến sự (tính lại cân bằng 23 nước mỗi 5 ngày, giá nhảy mỗi ngày)
    if ((S.day || 1) % 5 === 1 || !S.mkt.nangluong.target) {
      const warSet = hasWar ? new Set() : null;
      if (warSet) {
        if (S.war) { warSet.add(S.country); warSet.add(S.war.f); }
        for (let i = 0; i < S.wars.length; i++) { warSet.add(S.wars[i].a); warSet.add(S.wars[i].b); }
      }
      const gSup = [0, 0, 0, 0, 0, 0], gDem = [0, 0, 0, 0, 0, 0];
      const cs = W.countries;
      for (let j = 0; j < cs.length; j++) {
        const c = cs[j], w = c.id === S.country ? null : S.world[c.id];
        const cg = c.id === S.country ? g : (w ? (w.gdp || c.gdp0 || 500) : c.gdp0 || 500);
        const weight = Math.sqrt(Math.max(40, cg) / 500);
        const atWar = warSet && warSet.has(c.id), eco = c.id === S.country ? (50 + S.gro * 3) : (w ? w.eco : 50);
        const ecoMulS = 1 + (eco - 50) * .004, ecoMulD = 1 + (eco - 50) * .003;
        const embCut = (w && S.embargo[c.id]) ? .7 : 1, vnM = c.id === 'vn' ? 1.3 : 1, warS = atWar ? .68 : 1;
        const prodArr = c.prod;
        for (let i = 0; i < 6; i++) {
          const info = W.GOODS[GK[i]];
          const rawP = prodArr ? prodArr[i] : 45, pr = Math.min(100, rawP * vnM) * warS * ecoMulS * embCut;
          const dm = info.consBase * (atWar && (i === 0 || i === 5) ? 1.32 : 1) * ecoMulD;
          gSup[i] += pr * weight; gDem[i] += dm * weight;
        }
      }
      for (let i = 0; i < 6; i++) {
        const k = GK[i], info = W.GOODS[k], mk = S.mkt[k];
        mk.sup = Math.round(gSup[i] / 12); mk.dem = Math.round(gDem[i] / 12);
        const imb = (gDem[i] - gSup[i]) / Math.max(1, gSup[i]);
        mk.target = clamp(info.base * (1 + imb * 1.15), info.min, info.max);
      }
    }
    for (let i = 0; i < 6; i++) {
      const k = GK[i], info = W.GOODS[k], mk = S.mkt[k], oldP = mk.p;
      const noise = (rnd(S) - .5) * info.base * .018;
      mk.p = Math.round(clamp(oldP + ((mk.target || info.base) - oldP) * .07 + noise, info.min, info.max) * 10) / 10;
      mk.chg = Math.round((mk.p - oldP) / oldP * 1000) / 10;
      if ((S.day || 1) % 3 === 0) { mk.hist.push(mk.p); if (mk.hist.length > 30) mk.hist.shift(); }
    }

    let dayExp = 0, dayImp = 0, dayCus = 0;

    // 2. Xử lý các lô hàng đang vận chuyển
    if (S.shipments.length) {
      for (let i = 0; i < S.shipments.length; i++) {
        const sh = S.shipments[i]; sh.left--;
        if (sh.left <= 0) {
          if (sh.side === 'buy') S.stock[sh.k] = clamp(S.stock[sh.k] + sh.pts, 0, 100);
          else { S.fx += sh.usd; dayExp += sh.usd; }
          if (sh.pts >= 6) addLog(S, `Cảng cập bến: hoàn tất giao nhận ${W.GOODS[sh.k].name.toLowerCase()} với ${W.country(sh.f).name}.`);
        }
      }
      S.shipments = S.shipments.filter(sh => sh.left > 0);
    }

    // 3. Hợp đồng dài hạn giải ngân mỗi ngày
    if (S.contracts.length) {
      for (let i = 0; i < S.contracts.length; i++) {
        const ct = S.contracts[i]; if (ct.left <= 0) continue;
        if ((S.war && S.war.f === ct.f) || S.embargo[ct.f] || (S.world[ct.f] && S.world[ct.f].rel < 18)) { ct.left = 0; continue; }
        ct.left--;
        const dUsd = ct.usdPerMonth / 30, dPts = ct.pts / 30;
        if (ct.side === 'buy') {
          if (S.fx >= dUsd) {
            S.fx -= dUsd;
            const cus = dUsd * ((S.tariff[ct.k] || 0) / 100);
            S.cash += cus; dayImp += dUsd; dayCus += cus;
            S.stock[ct.k] = clamp(S.stock[ct.k] + dPts, 0, 100);
          }
        } else if (S.stock[ct.k] > 12) {
          S.stock[ct.k] = clamp(S.stock[ct.k] - dPts, 0, 100);
          S.fx += dUsd; dayExp += dUsd;
        }
      }
      S.contracts = S.contracts.filter(ct => ct.left > 0);
    }

    // 4. Sản xuất/tiêu dùng nội địa + cân bằng ngoại thương nền theo ngày
    const tf = S.tariff;
    const avgTar = ((tf.nangluong || 0) + (tf.luongthuc || 0) + (tf.khoangsan || 0) + (tf.congnghiep || 0) + (tf.congnghe || 0) + (tf.vukhi || 0)) / 6;
    const openFactor = clamp(1 - avgTar / 85, .35, 1.05);
    let natExp = 0, natImp = 0;
    for (let i = 0; i < 6; i++) {
      const k = GK[i], mk = S.mkt[k], base = W.GOODS[k].base;
      const prod = cProd(myC, k, vn), cons = cCons(S, k);
      const unitUsd = ptUsd(S, mk.p, base);
      const eqStock = clamp((38 + (prod - cons) * .55) * (S.war ? .88 : 1) * (mk.p > base * 1.35 ? .88 : 1) * (vn ? 1.15 : 1) * (.75 + openFactor * .25), 14, 92);
      S.stock[k] = clamp(S.stock[k] + (eqStock - S.stock[k]) * .045, 2, 100);

      const expPts = Math.max(.02, (prod * .012 + Math.max(0, prod - cons) * .015) * openFactor);
      const impPts = Math.max(.02, (cons * .011 + Math.max(0, cons - prod) * .014) * openFactor);
      natExp += expPts * unitUsd;
      natImp += impPts * unitUsd;
      dayCus += (impPts * unitUsd) * ((tf[k] || 0) / 100) * .45;

      if (S.autoTrade[k] && S.stock[k] < 24 && S.fx > g * .01) {
        const buyPts = Math.min(.35, (26 - S.stock[k]) * .08);
        const u = Math.min(S.fx * .08, buyPts * unitUsd);
        if (u > .01) {
          S.fx = Math.max(0, S.fx - u);
          S.stock[k] = clamp(S.stock[k] + u / unitUsd, 0, 100);
          dayImp += u; dayCus += u * ((tf[k] || 0) / 100) * .5;
        }
      }
    }
    dayExp += natExp; dayImp += natImp;
    // Dòng vốn ngoại hối ròng (cán cân vãng lai + FDI/kiều hối, tiêu hao khi chiến tranh/suy thoái)
    const caNet = (natExp - natImp) * .12 + g * (S.war ? -.00018 : S.gro < 0 ? -.0001 : .00008);
    if (caNet >= 0) { if (S.fx < g * .28) S.fx += caNet * (1 - S.fx / (g * .35)); }
    else S.fx = Math.max(0, S.fx + caNet);

    // Cập nhật lưu lượng thương mại quy đổi theo năm (USD/năm) để tính thuế quan & thu thương mại
    S.tradeFlow.expUsd = Math.round((S.tradeFlow.expUsd * .92 + dayExp * 360 * .08) * 100) / 100;
    S.tradeFlow.impUsd = Math.round((S.tradeFlow.impUsd * .92 + dayImp * 360 * .08) * 100) / 100;
    S.tradeFlow.customsUsd = Math.round((S.tradeFlow.customsUsd * .92 + dayCus * 360 * .08) * 100) / 100;

    // Hệ quả vĩ mô nhẹ mỗi ngày khi thiếu/dư vật tư chiến lược
    if (S.stock.nangluong < 12) { S.inf = Math.min(80, S.inf + .006); S.gro = Math.max(-25, S.gro - .005); }
    if (S.stock.luongthuc < 12) { S.inf = Math.min(80, S.inf + .005); S.tin = clamp(S.tin - .015); }
    if (S.stock.congnghe > 72) { S.gro = Math.min(25, S.gro + .002); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
