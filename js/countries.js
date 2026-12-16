// 23 quốc gia. Chỉ TÊN là thật; đặc điểm chỉ dùng để chọn tình huống, số liệu sinh ngẫu nhiên mỗi ván.
(function (root) {
  const W = root.WLS = root.WLS || {};
  const c = (id, name, region, traits, sell, need) => ({ id, name, region, traits: traits.split(' '), sell, need });
  W.countries = [
    c('vn', 'Việt Nam', 'Đông Nam Á', 'bien tre nongnghiep dulich nong', 'nông sản và hàng may mặc', 'máy móc'),
    c('cn', 'Trung Quốc', 'Đông Á', 'bien congnghe dothi gia nongnghiep', 'hàng công nghiệp', 'năng lượng'),
    c('ru', 'Nga', 'Đông Âu', 'bien tainguyen rung lanh nongnghiep', 'năng lượng và ngũ cốc', 'hàng tiêu dùng'),
    c('jp', 'Nhật Bản', 'Đông Á', 'dao bien congnghe gia dongdat', 'máy móc chính xác', 'năng lượng'),
    c('kr', 'Hàn Quốc', 'Đông Á', 'bien congnghe gia dothi', 'linh kiện điện tử', 'khoáng sản'),
    c('in', 'Ấn Độ', 'Nam Á', 'bien tre nongnghiep dothi nong', 'dược phẩm và phần mềm', 'năng lượng'),
    c('id', 'Indonesia', 'Đông Nam Á', 'dao bien tre tainguyen rung dongdat nong', 'khoáng sản và dầu thực vật', 'máy móc'),
    c('ph', 'Philippines', 'Đông Nam Á', 'dao bien tre dongdat nong dulich', 'dịch vụ và trái cây', 'lương thực'),
    c('sg', 'Singapore', 'Đông Nam Á', 'dao bien dothi congnghe gia', 'dịch vụ tài chính', 'lương thực'),
    c('au', 'Úc', 'Châu Đại Dương', 'bien tainguyen nongnghiep khohan nong', 'quặng và thịt', 'hàng công nghiệp'),
    c('nz', 'New Zealand', 'Châu Đại Dương', 'dao bien nongnghiep dulich dongdat', 'sữa và nông sản', 'hàng công nghiệp'),
    c('us', 'Mỹ', 'Bắc Mỹ', 'bien congnghe nongnghiep dothi tainguyen', 'công nghệ và nông sản', 'hàng tiêu dùng'),
    c('ca', 'Canada', 'Bắc Mỹ', 'bien tainguyen rung lanh', 'gỗ và năng lượng', 'lao động'),
    c('mx', 'Mexico', 'Bắc Mỹ', 'bien tre nongnghiep dulich khohan', 'ô tô và rau quả', 'vốn đầu tư'),
    c('br', 'Brazil', 'Nam Mỹ', 'bien rung nongnghiep tainguyen nong', 'nông sản và quặng', 'phân bón'),
    c('ar', 'Argentina', 'Nam Mỹ', 'bien nongnghiep khohan dulich', 'ngũ cốc và thịt', 'vốn đầu tư'),
    c('cl', 'Chile', 'Nam Mỹ', 'bien tainguyen dongdat khohan', 'đồng và trái cây', 'năng lượng'),
    c('gb', 'Anh', 'Châu Âu', 'dao bien dothi gia congnghe', 'dịch vụ tài chính', 'lương thực'),
    c('fr', 'Pháp', 'Châu Âu', 'bien nongnghiep dulich gia dothi', 'hàng cao cấp và nông sản', 'năng lượng'),
    c('de', 'Đức', 'Châu Âu', 'congnghe gia dothi', 'ô tô và hóa chất', 'năng lượng'),
    c('no', 'Na Uy', 'Châu Âu', 'bien tainguyen lanh rung', 'năng lượng và thủy sản', 'lao động'),
    c('ke', 'Kenya', 'Châu Phi', 'bien tre nongnghiep khohan dulich', 'trà và hoa tươi', 'máy móc'),
    c('za', 'Nam Phi', 'Châu Phi', 'bien tainguyen khohan dothi', 'kim loại quý', 'máy móc'),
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
})(typeof window !== 'undefined' ? window : globalThis);
