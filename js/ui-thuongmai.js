// Giao diện Thị trường & Thương mại quốc tế. Cập nhật chỉ số trực tiếp qua #tm-* để không giật thanh trượt khi chạy real-time.
(function () {
  const W = window.WLS;
  const f1 = x => (Number(x) || 0).toFixed(1).replace('.', ',');
  const f2 = x => (Number(x) || 0).toFixed(2).replace('.', ',');
  const sg = x => (x >= 0 ? '+' : '−') + f1(Math.abs(x));
  const nm = f => W.country(f).name;

  let selGood = 'nangluong', selPartner = null;

  W.tmCmd = function (S, fn, ...a) {
    if (fn === 'pickGood') { selGood = a[0]; return null; }
    if (fn === 'pickPartner') { selPartner = a[0]; return null; }
    if (fn === 'spot') return W.tradeSpot(S, a[0], a[1], a[2], +a[3]);
    if (fn === 'contract') return W.tradeContract(S, a[0], a[1], a[2], +a[3]);
    if (fn === 'embargo') return W.toggleEmbargo(S, a[0]);
    if (fn === 'auto') return W.toggleAutoTrade(S, a[0]);
    if (fn === 'bond') return W.bondCmd(S, a[0], a[1], +a[2]);
    return null;
  };

  function pickDefaultPartner(S, k) {
    const ids = Object.keys(S.world);
    const validBuy = ids.filter(f => W.partnerQuote(S, f, k, 'buy', 6).ok).sort((a, b) => S.world[b].rel - S.world[a].rel);
    if (validBuy.length) return validBuy[0];
    return ids.sort((a, b) => S.world[b].rel - S.world[a].rel)[0];
  }

  W.uiThuongMaiKpi = function (S) {
    W.tradeInit(S); W.ngansachInit(S);
    const g = S.gdpNom || 500, tf = S.tradeFlow || { expUsd: 0, impUsd: 0, customsUsd: 0 }, net = tf.expUsd - tf.impUsd;
    const o = (n, b, s, c = '') => `<div class="o"><span>${n}</span><b>${b}</b><small class="${c || 'mo'}">${s}</small></div>`;
    return `${o('GDP danh nghĩa', `${f1(g)} tỷ USD`, `Tăng trưởng ${f1(S.gro)}%/năm`)}
      ${o('Ngân khố', `${f1(S.cash)} tỷ USD`, `${f1(S.cash / g * 100)}% GDP`, S.cash < g * .005 ? 'xau' : '')}
      ${o('Dự trữ ngoại hối', `${f1(S.fx)} tỷ USD`, `${f1(S.fx / g * 100)}% GDP`, S.fx < g * .025 ? 'xau' : '')}
      ${o('Cán cân ngoại thương/năm', `${sg(net)} tỷ USD`, `Xuất ${f1(tf.expUsd)} · Nhập ${f1(tf.impUsd)} · Thuế quan +${f1(tf.customsUsd)} tỷ`, net >= 0 ? 'tot' : 'canhb')}`;
  };

  W.uiThuongMaiGoods = function (S) {
    const bal = W.tradeBalance(S);
    return bal.map(b => {
      const pctBase = ((b.price - b.base) / b.base) * 100;
      const autoOn = S.autoTrade && S.autoTrade[b.k], tar = (S.tariff && S.tariff[b.k]) ?? 5;
      const stCls = b.stock < 20 ? 'nguy' : b.stock < 38 ? 'canh' : '';
      return `<article class="caicach k-an ${b.k === selGood ? 'dang-chon' : ''}">
        <div class="nhan"><span class="cq k-kt">${b.name}</span><span class="loai ${b.net >= 0 ? 'tot' : 'xau'}">${b.net >= 0 ? `Dư cung +${b.net}` : `Thiếu hụt ${b.net}`}</span></div>
        <div class="tm-gia"><b id="tm-p-${b.k}">${f1(b.price)}</b><small class="${b.chg >= 0 ? 'canhb' : 'tot'}" id="tm-c-${b.k}">${b.chg >= 0 ? '▲' : '▼'} ${f1(Math.abs(b.chg))}% (${sg(pctBase)}% so với chuẩn)</small></div>
        <p class="nho mo">Sản xuất ${b.prod} vs Nhu cầu ${b.cons} (${b.unit}). ${b.note}</p>
        <div class="dong"><span>Dự trữ chiến lược</span><span class="ray ${stCls}" id="tm-sb-${b.k}"><i style="width:${Math.max(2, b.stock)}%"></i></span><b id="tm-sv-${b.k}">${b.stock.toFixed(0)}</b></div>
        <label class="truot"><span>Thuế nhập khẩu</span><output>${tar}%</output><input type="range" data-tmtar="${b.k}" min="0" max="45" step="1" value="${tar}"></label>
        <div class="nutg nhon"><button class="${b.k === selGood ? 'chinh' : ''}" data-tm="pickGood|${b.k}">${b.k === selGood ? 'Đang giao dịch' : 'Giao dịch ngay'}</button>
          <button data-tm="auto|${b.k}" aria-pressed="${!!autoOn}">${autoOn ? 'Tự nhập bù: BẬT' : 'Tự nhập bù: TẮT'}</button></div>
      </article>`;
    }).join('');
  };

  W.uiThuongMaiDesk = function (S) {
    W.tradeInit(S);
    if (!W.GOODS[selGood]) selGood = 'nangluong';
    if (!selPartner || !S.world[selPartner]) selPartner = pickDefaultPartner(S, selGood);
    const ids = Object.keys(S.world).sort((a, b) => S.world[b].rel - S.world[a].rel);
    const gInfo = W.GOODS[selGood], f = selPartner, F = S.world[f], emb = !!S.embargo[f];
    const qb5 = W.partnerQuote(S, f, selGood, 'buy', 5), qb10 = W.partnerQuote(S, f, selGood, 'buy', 10);
    const qs5 = W.partnerQuote(S, f, selGood, 'sell', 5), qs10 = W.partnerQuote(S, f, selGood, 'sell', 10);
    const qcBuy = W.partnerQuote(S, f, selGood, 'buy', 6), qcSell = W.partnerQuote(S, f, selGood, 'sell', 6);
    const loanOpts = [2, 5].map(u => `<button data-tm="bond|${f}|vay|${u}" ${S.over ? 'disabled' : ''}>Vay ${u} tỷ USD</button><button data-tm="bond|${f}|chovay|${u}" ${S.over ? 'disabled' : ''}>Cho vay ${u} tỷ USD</button>`).join('');
    return `<div class="tam" id="tm-desk"><h3>Quầy giao thương song phương · ${gInfo.name}</h3>
      <div class="hang tm-chon">
        <label>Nhóm hàng<select id="tm-good">${Object.entries(W.GOODS).map(([k, v]) => `<option value="${k}" ${k === selGood ? 'selected' : ''}>${v.name}</option>`).join('')}</select></label>
        <label>Đối tác (${ids.length} nước)<select id="tm-partner">${ids.map(id => {
          const st = S.war && S.war.f === id ? ' [Chiến tranh]' : S.embargo[id] ? ' [Cấm vận]' : '';
          return `<option value="${id}" ${id === f ? 'selected' : ''}>${nm(id)} · QH ${S.world[id].rel.toFixed(0)} · GDP ${f1(S.world[id].gdp || W.country(id).gdp0)}t${st}</option>`;
        }).join('')}</select></label>
      </div>
      <p class="nho mo">${nm(f)}: quan hệ <b>${F.rel.toFixed(0)}/100</b>, kinh tế <b>${F.eco.toFixed(0)}</b>, GDP <b>${f1(F.gdp || W.country(f).gdp0)} tỷ USD</b>${emb ? ' · <b class="xau">Đang cấm vận</b>' : ''}.</p>
      <div class="haicot">
        <div class="viec"><b>Nhập khẩu giao ngay (trả ngoại hối)</b>
          ${qb5.ok ? `<p>Giá chào <b>${f1(qb5.unitIndex)}</b> (${qb5.fProd >= 60 ? 'nguồn cung dồi dào' : 'cung trung bình'}), giao sau <b>${qb5.transitDays} ngày</b>, thuế quan ${qb5.tariffPct}% (+${f2(qb5.customsUsd)} tỷ vào ngân khố).</p>
            <div class="nutg nhon"><button data-tm="spot|${f}|${selGood}|buy|5" ${S.over || S.fx < qb5.usd ? 'disabled' : ''}>Mua +5đ (${f2(qb5.usd)} tỷ)</button>
            ${qb10.ok ? `<button data-tm="spot|${f}|${selGood}|buy|10" ${S.over || S.fx < qb10.usd ? 'disabled' : ''}>Mua +10đ (${f2(qb10.usd)} tỷ)</button>` : ''}</div>` : `<p class="xau">${qb5.reason}</p>`}
        </div>
        <div class="viec"><b>Xuất khẩu giao ngay (thu ngoại hối)</b>
          ${qs5.ok ? `<p>Giá bán <b>${f1(qs5.unitIndex)}</b>, nhận tiền sau <b>${qs5.transitDays} ngày</b>. Tồn kho hiện tại: ${S.stock[selGood].toFixed(0)}đ.</p>
            <div class="nutg nhon"><button data-tm="spot|${f}|${selGood}|sell|5" ${S.over || S.stock[selGood] < 15 ? 'disabled' : ''}>Bán −5đ (+${f2(qs5.usd)} tỷ)</button>
            ${qs10.ok ? `<button data-tm="spot|${f}|${selGood}|sell|10" ${S.over || S.stock[selGood] < 20 ? 'disabled' : ''}>Bán −10đ (+${f2(qs10.usd)} tỷ)</button>` : ''}</div>` : `<p class="xau">${qs5.reason}</p>`}
        </div>
      </div>
      <h3>Hợp đồng dài hạn & Ngoại giao tài chính</h3>
      <div class="nutg nhon">
        ${qcBuy.ok ? `<button data-tm="contract|${f}|${selGood}|buy|6" ${S.over || qcBuy.rel < 38 ? 'disabled' : ''}>HĐ nhập 6 tháng (~${f2(qcBuy.usd * .93)} tỷ/tháng)</button>` : ''}
        ${qcSell.ok ? `<button data-tm="contract|${f}|${selGood}|sell|6" ${S.over || qcSell.rel < 38 ? 'disabled' : ''}>HĐ xuất 6 tháng (~${f2(qcSell.usd * 1.05)} tỷ/tháng)</button>` : ''}
        ${loanOpts}
        <button class="${emb ? '' : 'nguyhiem'}" data-tm="embargo|${f}" ${S.over || (S.war && S.war.f === f) ? 'disabled' : ''}>${emb ? 'Dỡ cấm vận' : 'Cấm vận kinh tế'}</button>
      </div>
    </div>`;
  };

  W.uiThuongMaiFlow = function (S) {
    W.tradeInit(S); W.ngansachInit(S);
    const ships = (S.shipments || []).map(x => `<li><small>${x.side === 'buy' ? 'Nhập' : 'Xuất'} · còn ${x.left} ngày</small><b>${nm(x.f)}</b>: ${W.GOODS[x.k].name} (${x.pts}đ · ${f2(x.usd)} tỷ USD)</li>`).join('');
    const cts = (S.contracts || []).map(c => `<li><small>${c.side === 'buy' ? 'Nhập dài hạn' : 'Xuất dài hạn'} · còn ${c.left} ngày</small><b>${nm(c.f)}</b>: ${W.GOODS[c.k].name} (${f2(c.usdPerMonth)} tỷ USD/tháng)</li>`).join('');
    const lns = (S.loans || []).map(l => `<li><small>${l.dir === 'borrow' ? 'Đang vay' : 'Đang cho vay'} · còn ${l.left} ngày</small><b>${nm(l.f)}</b>: ${f1(l.amt)} tỷ USD, lãi ${f1(l.rate)}%/năm</li>`).join('');
    return `<div class="tam" id="tm-flows"><h3>Tàu hàng, Hợp đồng & Tín dụng</h3>
      <div class="luoi2 deu">
        <div><h4>Tàu hàng đang vận chuyển (${(S.shipments || []).length})</h4>${ships ? `<ul class="nk">${ships}</ul>` : '<p class="nho mo">Chưa có chuyến hàng nào ngoài biển.</p>'}
          <h4>Hợp đồng dài hạn (${(S.contracts || []).length}/5)</h4>${cts ? `<ul class="nk">${cts}</ul>` : '<p class="nho mo">Chưa ký hợp đồng dài hạn nào.</p>'}</div>
        <div><h4>Khoản vay / cho vay song phương (${(S.loans || []).length})</h4>${lns ? `<ul class="nk">${lns}</ul>` : '<p class="nho mo">Chưa có khoản vay song phương nào.</p>'}</div>
      </div></div>`;
  };

  W.uiThuongMai = function (S, note) {
    W.tradeInit(S);
    return `<div class="dau"><h2>Thị trường & Thương mại quốc tế</h2><p class="dan">Giá cả toàn cầu biến động mỗi ngày theo cung cầu và chiến sự tại ${W.countries.length} quốc gia. Giao dịch tính bằng tỷ USD.</p></div>${note}
      <div class="kpi" id="tm-kpi">${W.uiThuongMaiKpi(S)}</div>
      <section class="doan"><h3>6 thị trường hàng hóa & dự trữ chiến lược</h3><div class="dscc">${W.uiThuongMaiGoods(S)}</div></section>
      ${W.uiThuongMaiDesk(S)}
      ${W.uiThuongMaiFlow(S)}`;
  };
})();
