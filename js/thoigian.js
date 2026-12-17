// Bộ điều phối thời gian thực (Ngày / Tháng / Tốc độ 0-1x-2x-4x) & tự động tạm dừng thông minh
(function (root) {
  const W = root.WLS = root.WLS || {};

  W.TIME_SPEEDS = [0, 1, 2, 4];
  W.TICK_MS = { 0: 0, 1: 1800, 2: 900, 4: 450 };

  W.timeInit = function (S) {
    if (S.day === undefined) S.day = 1;
    if (S.speed === undefined) S.speed = 0;
    if (S.autoPause === undefined) S.autoPause = true;
    S._alertCd = S._alertCd || {};
  };

  function dailySim(S) {
    if (W.tradeDay) W.tradeDay(S);
    if (W.ngansachDay) W.ngansachDay(S);
    else if (W.fiscal) W.fiscal(S);
  }

  function collectAlerts(S) {
    const out = [], cd = S._alertCd = S._alertCd || {}, g = S.gdpNom || 500;
    const hit = (key, msg) => {
      const last = cd[key] || -99, cur = S.m * 30 + S.day;
      if (cur - last >= 15) { cd[key] = cur; out.push({ key, msg }); }
    };
    if (S.fx !== undefined && S.fx < g * .02) hit('fx', 'Dự trữ ngoại hối xuống dưới ngưỡng an toàn 2% GDP!');
    if (S.stock) {
      if (S.stock.nangluong < 15) hit('energy', 'Kho dự trữ năng lượng quốc gia xuống mức báo động!');
      if (S.stock.luongthuc < 15) hit('food', 'Kho dự trữ lương thực xuống mức thiếu hụt nghiêm trọng!');
    }
    if (S.war && S.mil && (S.mil.ammo < 15 || S.mil.fuel < 15)) {
      hit('ammo', 'Đạn dược hoặc nhiên liệu tác chiến đang cạn kiệt ngoài tiền tuyến!');
    }
    return out;
  }

  const rawEndMonth = W.endMonth;

  // Chạy nốt số ngày còn lại trong tháng rồi đóng tháng (giữ chuẩn 30 ngày = 1 tháng)
  W.stepMonthDays = function (S) {
    if (S.over) return null;
    W.timeInit(S);
    while (S.day <= 30 && !S.over) {
      dailySim(S);
      collectAlerts(S);
      S.day++;
    }
    S.day = 1;
    const rep = rawEndMonth ? rawEndMonth(S) : null;
    if (!S.over && W.fiscal) W.fiscal(S);
    return rep;
  };

  // Gắn lại W.endMonth để nút "Qua tháng" và tests/run.js luôn đi qua đủ 30 ngày
  if (rawEndMonth) {
    W.endMonth = function (S) {
      return W.stepMonthDays(S);
    };
  }

  // Bước nhảy 1 ngày (real-time tick)
  W.stepDay = function (S) {
    if (S.over) return { ok: false, pauseReason: 'over', alerts: [] };
    W.timeInit(S);
    dailySim(S);
    const alerts = collectAlerts(S);
    S.day++;
    if (S.day > 30) {
      S.day = 1;
      const monthReport = rawEndMonth ? rawEndMonth(S) : null;
      if (!S.over && W.fiscal) W.fiscal(S);
      let pauseReason = null;
      if (S.over) pauseReason = 'over';
      else if (S.autoPause) pauseReason = S.war ? 'war' : 'month';
      return { ok: true, m: S.m, day: S.day, monthClosed: true, monthReport, pauseReason, alerts };
    }
    let pauseReason = null;
    if (S.over) pauseReason = 'over';
    else if (S.autoPause && alerts.length) pauseReason = 'alert';
    return { ok: true, m: S.m, day: S.day, monthClosed: false, monthReport: null, pauseReason, alerts };
  };
})(typeof window !== 'undefined' ? window : globalThis);
