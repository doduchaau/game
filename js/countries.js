// 23 quốc gia. Tên nước, quy mô GDP tham chiếu (tỷ USD) và cơ cấu 6 nhóm hàng hóa; diễn biến sinh ngẫu nhiên mỗi ván.
(function (root) {
  const W = root.WLS = root.WLS || {};
  // prod: tỷ lệ tự chủ/xuất khẩu theo 6 nhóm [nangluong, luongthuc, khoangsan, congnghiep, congnghe, vukhi]
  const c = (id, name, region, traits, sell, need, gdp0, prod) => ({ id, name, region, traits: traits.split(' '), sell, need, gdp0, prod });
  W.countries = [
    c('vn', 'Việt Nam', 'Đông Nam Á', 'bien tre nongnghiep dulich nong', 'nông sản và hàng may mặc', 'máy móc', 460, [.95, 1.35, .9, 1.15, .85, .85]),
    c('cn', 'Trung Quốc', 'Đông Á', 'bien congnghe dothi gia nongnghiep', 'hàng công nghiệp', 'năng lượng', 18500, [.72, 1.02, .85, 1.48, 1.28, 1.3]),
    c('ru', 'Nga', 'Đông Âu', 'bien tainguyen rung lanh nongnghiep', 'năng lượng và ngũ cốc', 'hàng tiêu dùng', 2050, [1.55, 1.25, 1.35, .82, .8, 1.4]),
    c('jp', 'Nhật Bản', 'Đông Á', 'dao bien congnghe gia dongdat', 'máy móc chính xác', 'năng lượng', 4200, [.45, .65, .55, 1.45, 1.4, .9]),
    c('kr', 'Hàn Quốc', 'Đông Á', 'bien congnghe gia dothi', 'linh kiện điện tử', 'khoáng sản', 1800, [.5, .68, .55, 1.4, 1.42, 1.22]),
    c('in', 'Ấn Độ', 'Nam Á', 'bien tre nongnghiep dothi nong', 'dược phẩm và phần mềm', 'năng lượng', 3900, [.68, 1.2, .95, 1.05, 1.25, .9]),
    c('id', 'Indonesia', 'Đông Nam Á', 'dao bien tre tainguyen rung dongdat nong', 'khoáng sản và dầu thực vật', 'máy móc', 1400, [1.22, 1.15, 1.38, .85, .78, .75]),
    c('ph', 'Philippines', 'Đông Nam Á', 'dao bien tre dongdat nong dulich', 'dịch vụ và trái cây', 'lương thực', 450, [.7, .82, .95, .85, .95, .7]),
    c('sg', 'Singapore', 'Đông Nam Á', 'dao bien dothi congnghe gia', 'dịch vụ tài chính', 'lương thực', 520, [.55, .35, .45, 1.05, 1.55, .95]),
    c('au', 'Úc', 'Châu Đại Dương', 'bien tainguyen nongnghiep khohan nong', 'quặng và thịt', 'hàng công nghiệp', 1750, [1.35, 1.4, 1.55, .78, 1.05, .85]),
    c('nz', 'New Zealand', 'Châu Đại Dương', 'dao bien nongnghiep dulich dongdat', 'sữa và nông sản', 'hàng công nghiệp', 255, [.85, 1.5, .8, .75, .98, .7]),
    c('us', 'Mỹ', 'Bắc Mỹ', 'bien congnghe nongnghiep dothi tainguyen', 'công nghệ và nông sản', 'hàng tiêu dùng', 28500, [1.24, 1.35, 1.05, 1.18, 1.55, 1.55]),
    c('ca', 'Canada', 'Bắc Mỹ', 'bien tainguyen rung lanh', 'gỗ và năng lượng', 'lao động', 2150, [1.45, 1.3, 1.38, .92, 1.1, .9]),
    c('mx', 'Mexico', 'Bắc Mỹ', 'bien tre nongnghiep dulich khohan', 'ô tô và rau quả', 'vốn đầu tư', 1800, [1.05, 1.08, 1.05, 1.25, .82, .72]),
    c('br', 'Brazil', 'Nam Mỹ', 'bien rung nongnghiep tainguyen nong', 'nông sản và quặng', 'phân bón', 2200, [1.15, 1.48, 1.38, .9, .85, .85]),
    c('ar', 'Argentina', 'Nam Mỹ', 'bien nongnghiep khohan dulich', 'ngũ cốc và thịt', 'vốn đầu tư', 600, [1.05, 1.48, .95, .78, .82, .72]),
    c('cl', 'Chile', 'Nam Mỹ', 'bien tainguyen dongdat khohan', 'đồng và trái cây', 'năng lượng', 340, [.65, 1.12, 1.58, .78, .88, .75]),
    c('gb', 'Anh', 'Châu Âu', 'dao bien dothi gia congnghe', 'dịch vụ tài chính', 'lương thực', 3500, [.85, .72, .7, 1.05, 1.48, 1.28]),
    c('fr', 'Pháp', 'Châu Âu', 'bien nongnghiep dulich gia dothi', 'hàng cao cấp và nông sản', 'năng lượng', 3100, [.82, 1.32, .78, 1.18, 1.25, 1.35]),
    c('de', 'Đức', 'Châu Âu', 'bien congnghe gia dothi', 'ô tô và hóa chất', 'năng lượng', 4600, [.58, .95, .68, 1.52, 1.35, 1.25]),
    c('no', 'Na Uy', 'Châu Âu', 'bien tainguyen lanh rung', 'năng lượng và thủy sản', 'lao động', 500, [1.65, 1.05, 1.2, .85, 1.15, .85]),
    c('ke', 'Kenya', 'Châu Phi', 'bien tre nongnghiep khohan dulich', 'trà và hoa tươi', 'máy móc', 120, [.72, 1.08, .9, .68, .8, .65]),
    c('za', 'Nam Phi', 'Châu Phi', 'bien tainguyen khohan dothi', 'kim loại quý', 'máy móc', 390, [.9, 1.05, 1.48, .82, .85, .85]),
  ];
  W.govs = {
    pres: { name: 'Tổng thống', title: 'Tổng thống', vote: 48, voteName: 'Tổng tuyển cử',
      desc: 'Quốc hội có thể chặn thuế và ngân sách. Ngân hàng trung ương độc lập. Cử tri bỏ phiếu 4 năm một lần.' },
    parl: { name: 'Đại nghị', title: 'Thủ tướng', vote: 36, voteName: 'Bỏ phiếu tín nhiệm',
      desc: 'Dễ thông qua ngân sách khi liên minh vững, nhưng liên minh hao mòn nhanh. Bỏ phiếu tín nhiệm 3 năm một lần.' },
    coll: { name: 'Lãnh đạo tập thể', title: 'Thủ tướng', vote: 60, voteName: 'Hội nghị ban lãnh đạo',
      desc: 'Thay đổi lớn cần đồng thuận, tốn vốn chính trị. Chính phủ tự đặt lãi suất. Đánh giá 5 năm một lần.' },
  };
  W.starts = {
    moinoi: { name: 'Đang lên', desc: 'Tăng trưởng nhanh, hạ tầng quá tải, giá cả dễ nóng.', pot: 4.5, inf: 4.5, une: 5, debt: 45, tn: 45, appr: 56 },
    giaucu: { name: 'Giàu nhưng trì trệ', desc: 'Tham nhũng thấp, nợ cao, dân sốt ruột vì không có gì thay đổi.', pot: 1.6, inf: 2, une: 5, debt: 88, tn: 25, appr: 48 },
    tainguyen: { name: 'Thời hàng hóa được giá', desc: 'Nợ thấp, nhưng bộ máy quen tiêu tiền dễ dãi.', pot: 3, inf: 3.5, une: 6, debt: 35, tn: 50, appr: 54 },
    haukhung: { name: 'Sau khủng hoảng', desc: 'Lạm phát và thất nghiệp cao, niềm tin thấp. Dành cho người thích khó.', pot: 3, inf: 11, une: 9.5, debt: 82, tn: 50, appr: 46 },
  };
  W.personalities = { thucdung: 'thực dụng', thanthien: 'cởi mở', cungran: 'cứng rắn', thantrong: 'thận trọng', thamvong: 'tham vọng' };
  const B = { vn: ['cn'], cn: ['vn', 'ru', 'in'], ru: ['cn', 'no'], in: ['cn'], no: ['ru'], us: ['ca', 'mx'], ca: ['us'], mx: ['us'], br: ['ar'], ar: ['br', 'cl'], cl: ['ar'], fr: ['de'], de: ['fr'] };
  W.BORDERS = Object.fromEntries(W.countries.map(x => [x.id, B[x.id] || []]));
  W.hasBorder = (a, b) => b ? W.BORDERS[a].includes(b) : W.BORDERS[a].length > 0;
})(typeof window !== 'undefined' ? window : globalThis);
