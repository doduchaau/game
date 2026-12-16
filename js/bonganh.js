// Bộ ngành. Tên cơ quan theo cơ cấu chính phủ thật (rà lại 12/2026); chất lượng, bộ trưởng, tham nhũng là hư cấu, sinh ngẫu nhiên mỗi ván.
// Một dòng = "mảng phụ trách|Tên cơ quan". Cơ quan đứng trước trong danh sách là đầu mối của mảng đó.
(function (root) {
  const W = root.WLS = root.WLS || {};
  // mã: [tên mảng, khối]
  W.ROLES = { tc: ['Tài chính, tiền tệ', 'kt'], kt: ['Kinh tế, thương mại', 'kt'], nn: ['Nông nghiệp', 'kt'], nl: ['Năng lượng, khoáng sản', 'kt'], gt: ['Giao thông, hạ tầng', 'kt'],
    qp: ['Quốc phòng', 'an'], ca: ['An ninh nội địa', 'an'], ng: ['Đối ngoại', 'an'], tl: ['Thiên tai, khẩn cấp', 'an'],
    yt: ['Y tế', 'xh'], gd: ['Giáo dục', 'xh'], ld: ['Lao động, an sinh', 'xh'], vh: ['Văn hóa, thể thao', 'xh'],
    tp: ['Tư pháp', 'nn'], tt: ['Bộ máy, thanh tra', 'nn'], dp: ['Nhà ở, địa phương', 'nn'],
    kc: ['Khoa học, số hóa', 'mt'], mt: ['Môi trường', 'mt'] };
  W.BLOCS = { kt: 'Kinh tế', an: 'An ninh và đối ngoại', xh: 'Xã hội', nn: 'Nhà nước', mt: 'Khoa học và môi trường' };

  const M = {
vn: `tc|Bộ Tài chính
kt nl|Bộ Công Thương
nn mt tl|Bộ Nông nghiệp và Môi trường
gt dp|Bộ Xây dựng
qp|Bộ Quốc phòng
ca|Bộ Công an
ng|Bộ Ngoại giao
tp|Bộ Tư pháp
yt|Bộ Y tế
gd|Bộ Giáo dục và Đào tạo
ld|Bộ Nội vụ
kc|Bộ Khoa học và Công nghệ
vh|Bộ Văn hóa, Thể thao và Du lịch
dp|Bộ Dân tộc và Tôn giáo
tt|Thanh tra Chính phủ
tt|Văn phòng Chính phủ
tc|Ngân hàng Nhà nước`,
cn: `tc|Bộ Tài chính
kt nl|Ủy ban Phát triển và Cải cách Quốc gia
kt|Bộ Thương mại
kt kc|Bộ Công nghiệp và Thông tin hóa
qp|Bộ Quốc phòng
ca|Bộ Công an
ca|Bộ An ninh Quốc gia
ng|Bộ Ngoại giao
tl|Bộ Quản lý Khẩn cấp
tp|Bộ Tư pháp
yt|Ủy ban Y tế Quốc gia
gd|Bộ Giáo dục
ld|Bộ Nguồn nhân lực và An sinh Xã hội
ld|Bộ Dân chính
nn|Bộ Nông nghiệp và Nông thôn
gt|Bộ Giao thông Vận tải
gt|Bộ Thủy lợi
dp|Bộ Nhà ở và Xây dựng Đô thị - Nông thôn
nl mt|Bộ Tài nguyên Thiên nhiên
mt|Bộ Sinh thái và Môi trường
kc|Bộ Khoa học và Công nghệ
vh|Bộ Văn hóa và Du lịch
dp|Ủy ban Dân tộc Quốc gia
qp|Bộ Cựu chiến binh
tt|Cơ quan Kiểm toán Quốc gia
tc|Ngân hàng Nhân dân`,
ru: `tc|Bộ Tài chính
kt|Bộ Phát triển Kinh tế
kt|Bộ Công Thương
nl|Bộ Năng lượng
qp|Bộ Quốc phòng
ca|Bộ Nội vụ
ng|Bộ Ngoại giao
tl|Bộ Tình trạng Khẩn cấp
tp tt|Bộ Tư pháp
yt|Bộ Y tế
gd|Bộ Giáo dục
kc gd|Bộ Khoa học và Giáo dục Đại học
ld|Bộ Lao động và Bảo trợ Xã hội
nn|Bộ Nông nghiệp
gt|Bộ Giao thông Vận tải
dp|Bộ Xây dựng, Nhà ở và Tiện ích Công cộng
dp|Bộ Phát triển Viễn Đông và Bắc Cực
mt nl|Bộ Tài nguyên Thiên nhiên và Sinh thái
kc|Bộ Chuyển đổi số
vh|Bộ Văn hóa
vh|Bộ Thể thao`,
jp: `tc|Bộ Tài chính
kt nl|Bộ Kinh tế, Thương mại và Công nghiệp
qp|Bộ Quốc phòng
ca|Ủy ban Công an Quốc gia
ng|Bộ Ngoại giao
tl|Cơ quan Phòng chống Thiên tai
tp|Bộ Tư pháp
yt ld|Bộ Y tế, Lao động và Phúc lợi
gd vh kc|Bộ Giáo dục, Văn hóa, Thể thao, Khoa học và Công nghệ
ld|Cơ quan Trẻ em và Gia đình
nn|Bộ Nông nghiệp, Lâm nghiệp và Thủy sản
gt dp|Bộ Đất đai, Hạ tầng, Giao thông và Du lịch
mt|Bộ Môi trường
tt dp|Bộ Nội vụ và Truyền thông
kc tt|Cơ quan Kỹ thuật số
tl|Cơ quan Tái thiết`,
kr: `tc|Bộ Tài chính và Kinh tế
tc|Bộ Kế hoạch và Ngân sách
kt|Bộ Công Thương
kt|Bộ Doanh nghiệp vừa và nhỏ và Khởi nghiệp
qp|Bộ Quốc phòng
ca tl tt dp|Bộ Nội chính và An toàn
ng|Bộ Ngoại giao
ng|Bộ Thống nhất
tp|Bộ Tư pháp
yt|Bộ Y tế và Phúc lợi
gd|Bộ Giáo dục
ld|Bộ Việc làm và Lao động
ld|Bộ Bình đẳng giới và Gia đình
nn|Bộ Nông nghiệp, Lương thực và Nông thôn
nn|Bộ Đại dương và Thủy sản
gt dp|Bộ Đất đai, Hạ tầng và Giao thông
nl mt|Bộ Khí hậu, Năng lượng và Môi trường
kc|Bộ Khoa học và Công nghệ Thông tin
vh|Bộ Văn hóa, Thể thao và Du lịch
qp|Bộ Người có công và Cựu chiến binh`,
in: `tc|Bộ Tài chính
kt|Bộ Công Thương
qp|Bộ Quốc phòng
ca tl dp|Bộ Nội vụ
ng|Bộ Ngoại giao
tp|Bộ Pháp luật và Công lý
yt|Bộ Y tế và Phúc lợi Gia đình
gd|Bộ Giáo dục
ld|Bộ Lao động và Việc làm
nn|Bộ Nông nghiệp và Phúc lợi Nông dân
nn dp|Bộ Phát triển Nông thôn
gt|Bộ Đường sắt
gt|Bộ Giao thông Đường bộ và Cao tốc
nl|Bộ Điện lực
nl|Bộ Than
mt|Bộ Môi trường, Rừng và Biến đổi Khí hậu
mt|Bộ Tài nguyên Nước
dp|Bộ Nhà ở và Đô thị
kc|Bộ Khoa học và Công nghệ
kc|Bộ Điện tử và Công nghệ Thông tin
vh|Bộ Văn hóa
tt|Bộ Nhân sự, Khiếu nại Công và Hưu trí`,
id: `tc|Bộ Tài chính
kt|Bộ Điều phối Kinh tế
kt|Bộ Thương mại
kt|Bộ Công nghiệp
qp|Bộ Quốc phòng
ca|Bộ Điều phối Chính trị và An ninh
ng|Bộ Ngoại giao
tl|Cơ quan Giảm nhẹ Thiên tai Quốc gia
tp|Bộ Pháp luật
yt|Bộ Y tế
gd|Bộ Giáo dục Tiểu học và Trung học
ld|Bộ Nhân lực
ld|Bộ Xã hội
nn|Bộ Nông nghiệp
nn|Bộ Hàng hải và Nghề cá
gt|Bộ Công trình Công cộng
gt|Bộ Giao thông Vận tải
nl|Bộ Năng lượng và Tài nguyên Khoáng sản
mt|Bộ Môi trường
mt|Bộ Lâm nghiệp
dp|Bộ Nội vụ
dp|Bộ Làng và Phát triển Vùng khó khăn
kc|Bộ Truyền thông và Số
vh|Bộ Văn hóa
tt|Bộ Cải cách Hành chính`,
ph: `tc|Bộ Tài chính
tc tt|Bộ Ngân sách và Quản lý
kt|Bộ Kinh tế, Kế hoạch và Phát triển
kt|Bộ Thương mại và Công nghiệp
qp tl|Bộ Quốc phòng
ca dp|Bộ Nội vụ và Chính quyền Địa phương
ng|Bộ Ngoại giao
tp|Bộ Tư pháp
yt|Bộ Y tế
gd|Bộ Giáo dục
ld|Bộ Lao động và Việc làm
ld|Bộ Lao động Di trú
ld tl|Bộ Phúc lợi Xã hội và Phát triển
nn|Bộ Nông nghiệp
nn|Bộ Cải cách Ruộng đất
gt|Bộ Công chính và Đường bộ
gt|Bộ Giao thông Vận tải
nl|Bộ Năng lượng
mt|Bộ Môi trường và Tài nguyên Thiên nhiên
dp|Bộ Định cư và Phát triển Đô thị
kc|Bộ Khoa học và Công nghệ
kc|Bộ Công nghệ Thông tin và Truyền thông
vh|Bộ Du lịch`,
sg: `tc|Bộ Tài chính
kt nl|Bộ Công Thương
qp|Bộ Quốc phòng
ca tl|Bộ Nội vụ
ng|Bộ Ngoại giao
tp|Bộ Pháp luật
yt|Bộ Y tế
gd|Bộ Giáo dục
ld|Bộ Nhân lực
ld|Bộ Phát triển Xã hội và Gia đình
mt nn|Bộ Bền vững và Môi trường
gt|Bộ Giao thông Vận tải
dp|Bộ Phát triển Quốc gia
kc|Bộ Phát triển Số và Thông tin
vh|Bộ Văn hóa, Cộng đồng và Thanh niên
tt|Văn phòng Thủ tướng`,
au: `tc|Bộ Ngân khố
tt tc|Bộ Tài chính
kt kc nl|Bộ Công nghiệp, Khoa học và Tài nguyên
qp|Bộ Quốc phòng
ca tl|Bộ Nội vụ
ng kt|Bộ Ngoại giao và Thương mại
tp|Bộ Tổng Chưởng lý
yt|Bộ Y tế, Khuyết tật và Người cao tuổi
gd|Bộ Giáo dục
ld|Bộ Việc làm và Quan hệ Lao động
ld|Bộ Dịch vụ Xã hội
nn|Bộ Nông nghiệp, Thủy sản và Lâm nghiệp
gt dp vh|Bộ Hạ tầng, Giao thông, Phát triển Vùng, Thể thao và Nghệ thuật
mt nl|Bộ Biến đổi Khí hậu, Năng lượng, Môi trường và Nước
qp|Bộ Cựu chiến binh
tt|Bộ Thủ tướng và Nội các`,
nz: `tc|Bộ Ngân khố
kt kc nl ld|Bộ Kinh doanh, Sáng tạo và Việc làm
qp|Bộ Quốc phòng
ca|Cảnh sát Quốc gia
ng kt|Bộ Ngoại giao và Thương mại
tl|Cơ quan Quản lý Khẩn cấp Quốc gia
tp|Bộ Tư pháp
yt|Bộ Y tế
gd|Bộ Giáo dục
ld|Bộ Phát triển Xã hội
nn|Bộ Các ngành Sơ cấp
gt mt dp|Bộ Đô thị, Môi trường, Vùng và Giao thông
mt|Cơ quan Bảo tồn
dp|Bộ Phát triển Māori
vh|Bộ Văn hóa và Di sản
tt|Ủy ban Dịch vụ Công`,
us: `tc|Bộ Ngân khố
kt|Bộ Thương mại
qp|Bộ Quốc phòng (Bộ Chiến tranh)
ca tl|Bộ An ninh Nội địa
ng|Bộ Ngoại giao
tp|Bộ Tư pháp
yt|Bộ Y tế và Dịch vụ Nhân sinh
gd|Bộ Giáo dục
ld|Bộ Lao động
nn|Bộ Nông nghiệp
gt|Bộ Giao thông Vận tải
nl|Bộ Năng lượng
mt|Cơ quan Bảo vệ Môi trường
nl mt|Bộ Nội vụ (đất công và tài nguyên)
dp|Bộ Nhà ở và Phát triển Đô thị
qp|Bộ Cựu chiến binh
kc|Quỹ Khoa học Quốc gia
vh|Quỹ Nghệ thuật Quốc gia
tt tc|Văn phòng Quản lý và Ngân sách`,
ca: `tc|Bộ Tài chính
kt kc|Bộ Sáng tạo, Khoa học và Phát triển Kinh tế
qp|Bộ Quốc phòng
ca tl|Bộ An toàn Công cộng
ng|Bộ Các vấn đề Toàn cầu
tp|Bộ Tư pháp
yt|Bộ Y tế
ld gd|Bộ Việc làm và Phát triển Xã hội
ca ld|Bộ Nhập cư, Người tị nạn và Quốc tịch
nn|Bộ Nông nghiệp và Thực phẩm
nn|Bộ Ngư nghiệp và Đại dương
gt|Bộ Giao thông Vận tải
nl|Bộ Tài nguyên Thiên nhiên
mt|Bộ Môi trường và Biến đổi Khí hậu
dp gt|Bộ Nhà ở, Hạ tầng và Cộng đồng
dp|Bộ Quan hệ với Dân bản địa và Phương Bắc
vh|Bộ Di sản
tt|Ban Thư ký Hội đồng Ngân khố
qp|Bộ Cựu chiến binh`,
mx: `tc|Bộ Tài chính và Tín dụng Công
kt|Bộ Kinh tế
qp|Bộ Quốc phòng
qp|Bộ Hải quân
ca tl|Bộ An ninh và Bảo vệ Công dân
tp dp|Bộ Nội vụ
ng|Bộ Ngoại giao
yt|Bộ Y tế
gd|Bộ Giáo dục Công
ld|Bộ Lao động và Phúc lợi Xã hội
ld|Bộ Phúc lợi
ld|Bộ Phụ nữ
nn|Bộ Nông nghiệp và Phát triển Nông thôn
gt|Bộ Hạ tầng, Truyền thông và Giao thông
nl|Bộ Năng lượng
mt|Bộ Môi trường và Tài nguyên Thiên nhiên
dp|Bộ Phát triển Nông nghiệp, Lãnh thổ và Đô thị
kc|Bộ Khoa học, Nhân văn, Công nghệ và Đổi mới
vh|Bộ Văn hóa
vh|Bộ Du lịch
tt|Bộ Chống tham nhũng và Quản trị tốt`,
br: `tc|Bộ Tài chính
tc|Bộ Kế hoạch và Ngân sách
kt|Bộ Phát triển, Công nghiệp, Thương mại và Dịch vụ
qp|Bộ Quốc phòng
ca|Bộ An ninh Công cộng
ng|Bộ Ngoại giao
tp|Bộ Tư pháp
yt|Bộ Y tế
gd|Bộ Giáo dục
ld|Bộ Lao động và Việc làm
ld|Bộ Phát triển và Trợ giúp Xã hội
nn|Bộ Nông nghiệp và Chăn nuôi
nn|Bộ Phát triển Ruộng đất và Nông nghiệp Gia đình
gt|Bộ Giao thông Vận tải
nl|Bộ Mỏ và Năng lượng
mt|Bộ Môi trường và Biến đổi Khí hậu
dp|Bộ Thành phố
tl dp|Bộ Hội nhập và Phát triển Vùng
dp|Bộ Các dân tộc Bản địa
kc|Bộ Khoa học, Công nghệ và Đổi mới
vh|Bộ Văn hóa
vh|Bộ Du lịch
tt|Cơ quan Tổng Kiểm soát Liên bang`,
ar: `tc kt nn nl gt|Bộ Kinh tế
qp|Bộ Quốc phòng
ca tl|Bộ An ninh Quốc gia
ng|Bộ Ngoại giao, Thương mại Quốc tế và Tín ngưỡng
tp|Bộ Tư pháp
yt|Bộ Y tế
ld gd vh|Bộ Vốn con người
tt|Bộ Bãi bỏ Quy định và Chuyển đổi Nhà nước
dp mt kc|Văn phòng Chánh Nội các`,
cl: `tc|Bộ Tài chính
kt|Bộ Kinh tế, Phát triển và Du lịch
qp|Bộ Quốc phòng
ca|Bộ An ninh Công cộng
tl dp|Bộ Nội vụ
ng|Bộ Ngoại giao
tp|Bộ Tư pháp và Nhân quyền
yt|Bộ Y tế
gd|Bộ Giáo dục
ld|Bộ Lao động và An sinh Xã hội
ld|Bộ Phát triển Xã hội và Gia đình
ld|Bộ Phụ nữ và Bình đẳng giới
nn|Bộ Nông nghiệp
gt|Bộ Công chính
gt|Bộ Giao thông và Viễn thông
nl|Bộ Mỏ
nl|Bộ Năng lượng
mt|Bộ Môi trường
dp|Bộ Nhà ở và Đô thị
dp|Bộ Tài sản Quốc gia
kc|Bộ Khoa học, Công nghệ, Tri thức và Đổi mới
vh|Bộ Văn hóa, Nghệ thuật và Di sản
vh|Bộ Thể thao
tt|Bộ Tổng Thư ký Phủ Tổng thống
tt|Bộ Tổng Thư ký Chính phủ`,
gb: `tc|Bộ Ngân khố
kt kc|Bộ Kinh doanh, Sáng tạo, Khoa học và Thương mại
qp|Bộ Quốc phòng
ca|Bộ Nội vụ
ng|Bộ Ngoại giao, Thịnh vượng chung và Phát triển
tp|Bộ Tư pháp
yt|Bộ Y tế và Chăm sóc Xã hội
gd|Bộ Giáo dục
ld|Bộ Việc làm và Hưu trí
nn mt|Bộ Môi trường, Thực phẩm và Nông thôn
gt|Bộ Giao thông Vận tải
nl|Bộ An ninh Năng lượng và Trung hòa Carbon
dp|Bộ Nhà ở, Cộng đồng và Chính quyền Địa phương
vh kc|Bộ Kỹ thuật số, Văn hóa, Truyền thông và Thể thao
tt tl|Văn phòng Thủ tướng và Nội các
dp|Văn phòng Scotland
dp|Văn phòng Xứ Wales
dp|Văn phòng Bắc Ireland`,
fr: `tc kt nl|Bộ Kinh tế, Tài chính và Chủ quyền Công nghiệp, Năng lượng, Số
tt tc|Bộ Hành động và Tài khoản Công
kt|Bộ Doanh nghiệp nhỏ, Thương mại và Du lịch
qp|Bộ Quân lực và Cựu chiến binh
ca tl|Bộ Nội vụ
ng|Bộ Châu Âu và Ngoại giao
tp|Bộ Tư pháp
yt|Bộ Y tế, Gia đình và Tự chủ
gd|Bộ Giáo dục Quốc gia
kc gd|Bộ Giáo dục Đại học, Nghiên cứu và Không gian
ld|Bộ Lao động và Đoàn kết
nn|Bộ Nông nghiệp và Chủ quyền Lương thực
gt|Bộ Giao thông Vận tải
mt|Bộ Chuyển đổi Sinh thái
dp|Bộ Quy hoạch Lãnh thổ và Phân quyền
dp|Bộ Đô thị và Nhà ở
dp|Bộ Lãnh thổ Hải ngoại
vh|Bộ Văn hóa
vh|Bộ Thể thao, Thanh niên và Đời sống Hội đoàn`,
de: `tc|Bộ Tài chính
kt nl|Bộ Kinh tế và Năng lượng
qp|Bộ Quốc phòng
ca tl|Bộ Nội vụ
ng|Bộ Ngoại giao
ng|Bộ Hợp tác Kinh tế và Phát triển
tp|Bộ Tư pháp và Bảo vệ Người tiêu dùng
yt|Bộ Y tế
gd|Bộ Giáo dục, Gia đình, Người cao tuổi, Phụ nữ và Thanh niên
ld|Bộ Lao động và Xã hội
nn|Bộ Nông nghiệp, Thực phẩm và Quê hương
gt|Bộ Giao thông Vận tải
mt|Bộ Môi trường, Khí hậu và An toàn Hạt nhân
kc|Bộ Nghiên cứu, Công nghệ và Không gian
tt kc|Bộ Số hóa và Hiện đại hóa Nhà nước
dp|Bộ Nhà ở, Phát triển Đô thị và Xây dựng
vh|Cơ quan Văn hóa và Truyền thông Liên bang`,
no: `tc|Bộ Tài chính
kt nn|Bộ Thương mại, Công nghiệp và Thủy sản
nn|Bộ Nông nghiệp và Lương thực
nl|Bộ Năng lượng
qp|Bộ Quốc phòng
tp ca tl|Bộ Tư pháp và An toàn Công cộng
ng|Bộ Ngoại giao
yt|Bộ Y tế và Dịch vụ Chăm sóc
gd kc|Bộ Giáo dục và Nghiên cứu
ld|Bộ Lao động và Hòa nhập
ld|Bộ Trẻ em và Gia đình
gt|Bộ Giao thông Vận tải
mt|Bộ Khí hậu và Môi trường
dp|Bộ Địa phương và Phát triển Vùng
tt kc|Bộ Số hóa và Quản trị Công
vh|Bộ Văn hóa và Bình đẳng`,
ke: `tc|Ngân khố Quốc gia và Kế hoạch Kinh tế
kt|Bộ Đầu tư, Thương mại và Công nghiệp
kt|Bộ Hợp tác xã và Doanh nghiệp nhỏ
qp|Bộ Quốc phòng
ca tl dp|Bộ Nội vụ và Hành chính Quốc gia
ng|Bộ Ngoại giao và Kiều bào
tp|Văn phòng Tổng Chưởng lý
yt|Bộ Y tế
gd|Bộ Giáo dục
ld|Bộ Lao động và Bảo trợ Xã hội
nn|Bộ Nông nghiệp và Phát triển Chăn nuôi
gt|Bộ Đường bộ và Giao thông
nl|Bộ Năng lượng và Dầu khí
nl nn|Bộ Khai khoáng và Kinh tế biển
mt|Bộ Môi trường, Khí hậu và Lâm nghiệp
mt|Bộ Nước, Vệ sinh và Thủy lợi
vh|Bộ Du lịch và Động vật hoang dã
vh|Bộ Thanh niên, Kinh tế Sáng tạo và Thể thao
dp|Bộ Đất đai, Nhà ở và Phát triển Đô thị
kc|Bộ Thông tin, Truyền thông và Kinh tế Số
tt|Bộ Dịch vụ Công`,
za: `tc|Ngân khố Quốc gia
kt|Bộ Thương mại, Công nghiệp và Cạnh tranh
qp|Bộ Quốc phòng và Cựu chiến binh
ca|Bộ Cảnh sát
ca|Bộ Nội vụ
ng|Bộ Quan hệ Quốc tế và Hợp tác
tp|Bộ Tư pháp và Phát triển Hiến pháp
yt|Bộ Y tế
gd|Bộ Giáo dục Cơ bản
gd|Bộ Giáo dục Đại học
ld|Bộ Việc làm và Lao động
ld|Bộ Phát triển Xã hội
nn|Bộ Nông nghiệp
nn dp|Bộ Cải cách Ruộng đất và Phát triển Nông thôn
gt|Bộ Giao thông Vận tải
nl|Bộ Điện và Năng lượng
nl|Bộ Tài nguyên Khoáng sản và Dầu khí
mt|Bộ Lâm nghiệp, Thủy sản và Môi trường
mt|Bộ Nước và Vệ sinh
dp|Bộ Định cư
tl dp|Bộ Quản trị Hợp tác và Truyền thống
kc|Bộ Khoa học, Công nghệ và Đổi mới
kc|Bộ Truyền thông và Công nghệ Số
vh|Bộ Thể thao, Nghệ thuật và Văn hóa
tt|Bộ Dịch vụ Công và Hành chính`,
  };
  W.MIN = {};
  for (const c in M) W.MIN[c] = M[c].split('\n').map(l => { const [r, name] = l.split('|'); return { roles: r.split(' '), name }; });
  // Bộ đầu mối của một mảng ở một nước
  W.leadMin = (cid, role) => W.MIN[cid].findIndex(m => m.roles.includes(role));
  W.ministerTitle = name => name.startsWith('Bộ ') ? 'Bộ trưởng ' + name.slice(3) : 'Người đứng đầu ' + name;

  // ---------- Tính cách bộ trưởng ----------
  // cap: kéo năng lực, tn: kéo tham nhũng, loyal: kéo lòng trung thành
  W.MTRAITS = {
    kythi: { name: 'Nhà kỹ trị', desc: 'Giỏi chuyên môn, kém khéo léo.', cap: 12, tn: -4, loyal: 0 },
    caicach: { name: 'Nhà cải cách', desc: 'Dọn bộ máy nhanh, đụng chạm nhiều.', cap: 7, tn: -14, loyal: -4 },
    trungthanh: { name: 'Người trung thành', desc: 'Không bao giờ phản bội, ít khi có ý mới.', cap: -6, tn: 2, loyal: 25 },
    thucuu: { name: 'Người giữ nếp cũ', desc: 'Ổn định, và mọi thứ vẫn như mười năm trước.', cap: -4, tn: 5, loyal: 6 },
    thamvong: { name: 'Người nhiều tham vọng', desc: 'Làm được việc, và đang để ý chiếc ghế của bạn.', cap: 9, tn: 4, loyal: -22 },
    danglam: { name: 'Người của đám đông', desc: 'Được yêu mến trên truyền hình, ít khi ở văn phòng.', cap: -8, tn: 0, loyal: -3 },
  };

  // ---------- Chỉ thị: "mảng|Tên|Mô tả|hiệu ứng" ----------
  W.ORDERS = [];
  const orders = t => { for (const l of t.trim().split('\n')) { const [k, name, desc, eff] = l.split('|').map(x => x.trim()), [role, own] = k.split('@'); W.ORDERS.push({ id: W.ORDERS.length, role, own, name, desc, eff }); } };
  orders(`
tc|Siết chi thường xuyên|Cắt hội họp, xe công và mua sắm chưa cần.|bud+7 gro-2 tin+1 ld-1
tc|Truy thu thuế lớn|Bắt đầu từ một trăm doanh nghiệp nợ thuế nhiều nhất.|bud+9 dn-5 tin+3
tc|Ghìm cung tiền|Hút bớt tiền khỏi thị trường, vay mượn khó hơn.|inf-9 gro-5 dn-3
kt|Quầy một cửa cho doanh nghiệp|Mở công ty trong hai ngày.|dn+5 gro+3~4 thn-2 bud-2
kt|Mở đợt xúc tiến thương mại|Đưa hàng trong nước ra hội chợ lớn.|gro+4 world+2 bud-4
kt|Điều tra độc quyền|Nhắm vào ba ngành có giá cao bất thường.|inf-5 dn-5 tl+4 tin+2
nn|Mua tạm trữ nông sản|Giữ giá cho người trồng lúc vào vụ.|nd+7 bud-5 inf+2
nn|Phát giống mới chịu hạn|Vùng khó khăn được nhận trước.|nd+4 gro+2~9 mt+2 bud-3
nn|Bình ổn bếp ăn|Xả kho dự trữ ra chợ dân sinh.|inf-7 ld+3 nd-4 bud-3
nl|Tăng dự trữ nhiên liệu|Mua lúc rẻ, xả lúc đắt.|bud-5 inf-5~5
nl|Cấp phép thăm dò mới|Thêm thu ngân sách, thêm ống khói.|bud+6 gro+3 mt-6 tr-2
nl|Lắp điện mặt trời cho trường và trạm xá|Nhỏ, nhanh, ai cũng nhìn thấy.|mt+5 tr+3 bud-4 inf-2~8
gt|Vá đường trong 60 ngày|Một đường dây nóng, ai cũng có thể báo ổ gà.|tl+3 nd+3 tin+2 bud-4
gt|Tăng ca công trình trọng điểm|Ba ca, bốn kíp.|gro+4~3 une-2 bud-6 ld-1
gt|Rà soát toàn bộ cầu cũ|Không có lễ khánh thành, chỉ có sự an toàn.|tin+3 bud-3 gi+1
qp|Cải thiện doanh trại|Giường, bếp ăn và lương cho lính trẻ.|qd+8 bud-5
qp|Diễn tập cứu hộ lớn|Quân đội ra đường với xẻng và xuồng.|qd+4 tin+3 world+1 bud-3
qp|Luân chuyển tướng lĩnh|Không ai giữ một vùng quá lâu.|qd-5 thn-3 vc+4 tin+2
ca|Truy quét lừa đảo qua mạng|Trả lại tiền cho người già bị lừa.|gi+5 tin+3 bud-2
ca|Tăng tuần tra ban đêm|Phố sáng hơn, yên hơn.|tl+3 tin+2 bud-3 tr-1
ca|Triệt phá đường dây buôn lậu|Đụng đến người có ô dù.|thn-4 bud+3 dn-2 vc-3
ng|Chiến dịch thiện chí|Đại sứ mở cửa, học bổng, đội tuyển giao hữu.|world+4 bud-3
ng|Bảo hộ công dân ở nước ngoài|Một số điện thoại luôn có người nhấc máy.|tin+3 tl+2 bud-1
ng|Vận động nhà đầu tư|Mỗi đại sứ một danh sách mười công ty.|gro+4~5 dn+2 bud-2
tl|Diễn tập sơ tán toàn quốc|Ai cũng biết phải chạy đi đâu.|tin+4 gi+2 bud-2
tl|Nâng cấp hệ thống cảnh báo sớm|Tin nhắn đến trước cơn bão 40 phút.|tin+3 nd+3 bud-4
tl|Lập kho cứu trợ ở các vùng|Chăn, nước, máy phát, thuốc.|nd+4 gi+2 bud-3 inf-1~6
yt|Khám sức khỏe miễn phí|Xe khám bệnh về tận xã xa.|gi+6 nd+3 bud-5
yt|Giảm giá thuốc thiết yếu|Đàm phán một lần cho cả nước.|gi+4 ld+3 dn-3 inf-2 bud-1
yt|Tuyển thêm điều dưỡng|Bớt một ca đêm cho mỗi người.|tin+2 gi+3 une-2 bud-4
gd|Bữa trưa miễn phí ở trường|Không em nào ngồi học khi đói.|ld+5 tr+3 bud-6
gd|Tăng lương giáo viên vùng xa|Giữ người dạy ở lại.|nd+4 tl+2 gro+2~18 bud-4
gd|Bỏ bớt một kỳ thi|Phụ huynh tranh cãi cả mùa hè.|tr+6 tl-3 gi-1
ld|Trợ cấp việc làm đầu tiên|Doanh nghiệp nhận người trẻ được giảm chi phí.|tr+5 une-3 bud-5 dn+2
ld|Kiểm tra an toàn lao động|Thanh tra không báo trước.|ld+6 dn-4 tin+2
ld|Lớp học nghề buổi tối|Cho người mất việc sau tuổi 40.|une-3~5 ld+3 bud-3
vh|Vé bảo tàng giá một ổ bánh|Hàng dài trước cửa, lần đầu sau nhiều năm.|tr+3 tl+3 bud-2
vh|Quảng bá du lịch|Một đoạn phim ngắn, rất nhiều lượt xem.|gro+3~3 dn+3 world+1 bud-3
vh|Sân chơi ở mỗi khu phố|Một quả bóng, hai khung thành.|tr+5 ld+2 bud-3
tp|Xử nhanh án tồn|Mở phiên tòa cả buổi tối.|tin+4 bud-2 dn+2
tp|Bảo vệ người tố giác|Lần đầu có tên gọi và có ngân sách.|thn-5 tin+3 vc-3
tp|Đơn giản hóa luật|Bỏ một nghìn điều khoản không ai còn dùng.|dn+4 tl+2 gro+2~6
tt|Công khai tài sản quan chức|Ai cũng tra được, kể cả hàng xóm.|thn-6 tin+5 qh-5 vc-3
tt|Tinh gọn bộ máy|Ít phòng ban hơn, ít con dấu hơn.|bud+6 une+2 dn+3 qh-2
tt|Đường dây nóng phản ánh|Mỗi cuộc gọi phải được trả lời trong bảy ngày.|tin+4 all+1 bud-2
dp|Cho thuê nhà giá thấp|Sửa các khu nhà bỏ trống.|tr+5 ld+4 bud-5 inf-1
dp|Trao thêm quyền cho địa phương|Nơi làm tốt, nơi làm ẩu.|nd+4 qh+4 thn+2 tin+1
dp|Đánh thuế nhà bỏ không|Chủ của mười căn nhà lên tiếng trước tiên.|bud+4 tr+4 dn-4 tl-2
kc|Vườn ươm công nghệ|Phòng thí nghiệm mở cửa cho nhóm nhỏ.|gro+3~9 tr+3 bud-4
kc|Vá lỗ hổng mạng của nhà nước|Không ai thấy, cho đến khi không có.|tin+3 bud-3 thn-1
kc|Dịch vụ công trên điện thoại|Bớt một chuyến đi, bớt một chiếc phong bì.|thn-4 tl+3 gi-1 bud-3
mt|Trồng một triệu cây đô thị|Mỗi trường học một hàng cây.|mt+6 tr+2 bud-3
mt|Phạt nặng xả thải|Kiểm tra lúc nửa đêm.|mt+7 dn-4 nd+2 bud+2
mt|Làm sạch sông hồ|Bắt đầu từ con sông chảy qua Thủ đô.|mt+6 tl+3 bud-5
nn@vn|Cánh đồng lúa ít phát thải|Tưới ngập khô xen kẽ ở vùng châu thổ, bán được cả gạo lẫn tín chỉ carbon.|nd+7 mt+5 gro+2~8 bud-4
ld@vn|Nhà lưu trú cho công nhân|Xây cạnh khu công nghiệp, có nhà trẻ mở cửa đến tối.|ld+8 tr+3 bud-6
nl@cn|Đưa điện gió từ cao nguyên về duyên hải|Đường dây dài qua sáu tỉnh.|mt+6 gro+4~10 bud-7
dp@cn|Cải tạo khu dân cư cũ|Lắp thang máy cho những tòa nhà sáu tầng.|gi+8 une-2 bud-6
dp@ru|Một mảnh đất ở vùng xa|Ai đến ở và canh tác năm năm thì được giữ.|nd+6 tr+4 gro+2~14 bud-3
gt@ru|Sửa đường sắt vùng băng giá|Nền đất tan chảy, đường ray phải đặt lại.|gro+4~8 nd+4 mt+1 bud-6
tl@jp|Ngày diễn tập động đất|Cả nước chui xuống gầm bàn lúc 11 giờ 58.|tin+6 gi+4 tr+2 bud-2
ld@jp|Bắt buộc tắt đèn văn phòng|Tám giờ tối, tòa nhà tự ngắt điện.|tr+6 tl+4 dn-4
kt@kr|Quỹ cho nhà cung ứng nhỏ|Để bớt phụ thuộc vào vài tập đoàn lớn.|gro+3~7 ld+4 dn-2 tin+2 bud-4
gd@kr|Đóng cửa lớp luyện thi lúc mười giờ|Đèn tắt, và học sinh được ngủ.|tr+8 tl-4 gi+1
gt@in|Toa tàu hạng phổ thông mới|Thêm quạt, thêm ghế, thêm cửa thoát.|ld+7 nd+4 bud-5
nl@in|Đèn cho ngôi làng cuối cùng|Kéo điện đến nơi bản đồ chưa vẽ.|nd+8 tin+3 bud-6
mt@id|Đóng cống khô hạn vùng than bùn|Giữ nước để mùa khô không còn khói.|mt+8 nd-2 world+2 bud-4
nn@id|Cảng cá cho đảo nhỏ|Có kho lạnh, cá không còn phải bán rẻ trước hoàng hôn.|nd+7 gro+2~6 bud-4
ld@ph|Quầy đón lao động về nước|Đổi tiền, khám bệnh và tìm việc ngay ở sân bay.|ld+6 tin+3 bud-3
tl@ph|Trường học chịu được bão cấp cao|Cũng là nơi trú ẩn của cả xã.|nd+6 tin+4 bud-6
dp@sg|Đổi thứ tự xếp hàng mua nhà|Ưu tiên cặp vợ chồng trẻ.|tr+8 gi-3 bud-3
mt@sg|Thu nước mưa trên mọi mái nhà|Mỗi giọt là một lần bớt phải mua.|mt+5 tin+3 inf-2~8 bud-4
mt@au|Đốt rừng có kiểm soát|Học lại cách làm của người bản địa.|mt+5 nd+3 tin+2 bud-3
nl@au|Giữ lại khoáng chất để chế biến trong nước|Bán pin thay vì bán đất.|gro+5~12 une-2 world-2 bud-5
nn@nz|Đo khí thải của từng đàn bò|Nông dân vừa cười vừa điền mẫu đơn.|mt+7 nd-4 world+3
mt@nz|Những hòn đảo không có chuột|Để chim không biết bay được sống yên.|mt+6 tr+2 bud-3
tp@us|Xem lại những hợp đồng y tế khó đọc|Hóa đơn phải dùng chữ người thường hiểu.|tl+5 gi+4 dn-4 tin+2
dp@us|Biến văn phòng trống thành căn hộ|Tầng 30 có người phơi quần áo.|tr+6 tl+3 dn+2 bud-4
dp@ca|Nước sạch cho cộng đồng phương Bắc|Bỏ những tấm biển "đun sôi trước khi uống".|tin+6 nd+4 bud-5
ca@ca|Công nhận bằng cấp người nhập cư|Bác sĩ thôi phải lái taxi.|une-2 gro+4~7 tl+2 tin+1
nn@mx|Giá bảo đảm cho ngô bản địa|Giữ lại sáu mươi màu hạt.|nd+8 mt+2 bud-5
gt@mx|Tàu chở khách qua bán đảo phía nam|Rừng và di tích ở hai bên đường ray.|gro+4~8 nd+4 mt-5 bud-6
mt@br|Trạm kiểm lâm trên sông|Đi thuyền ba ngày mới tới.|mt+9 world+3 nd-3 bud-4
ld@br|Bữa cơm trường học mua từ nông hộ|Trẻ no bụng, ruộng nhỏ có người mua.|ld+5 nd+6 bud-5
tc@ar|Neo giá các hợp đồng dài hạn|Để tiền thuê nhà không đổi mỗi tháng.|inf-10 tl+3 dn-3 vc-3
tt@ar|Xóa một trăm loại giấy phép|Mỗi tờ bị xóa có một người phản đối.|dn+6 gro+3~5 ld-2 qh-3
nl@cl|Chia lại tiền từ mỏ đồng|Thị trấn quanh mỏ được nhận trước.|nd+6 ld+4 dn-4 bud-2
kc@cl|Đêm tối cho kính thiên văn|Cả vùng sa mạc đổi đèn đường.|world+3 mt+3 tr+3 bud-2
yt@gb|Mở phòng mổ cuối tuần|Danh sách chờ ngắn lại từng trang.|gi+7 tl+4 bud-6
dp@gb|Tàu liên vùng phía bắc|Lời hứa cũ, lần này có ngày khởi công.|ld+5 gro+3~14 tin+2 bud-6
ld@fr|Bàn tròn về hưu trí|Ba tuần họp, không ai bỏ ra ngoài.|ld+6 tin+3 gi+2 bud-5
vh@fr|Thẻ văn hóa cho tuổi 18|Phần lớn được dùng để mua truyện tranh.|tr+7 tl+1 bud-3
tt@de|Khai tử máy fax|Công văn đi trong một giây thay vì ba ngày.|thn-2 dn+5 tl+2 gi-2 bud-3
gt@de|Tàu đúng giờ trở lại|Sửa đường ray trước, xin lỗi sau.|tl+6 tin+3 mt+2 bud-6
tc@no|Rút thêm một chút từ quỹ dầu khí|Quy tắc tự đặt ra, tự nới ra.|bud+14 inf+4 tin-3
nn@no|Lồng cá khép kín|Cá hồi không trốn được nữa.|mt+6 nd-2 gro+2~8 bud-3
kc@ke|Trả trợ cấp qua điện thoại|Tiền đến thẳng tay người nhận, không qua phong bì.|ld+5 nd+5 thn-5 bud-4
vh@ke|Chia tiền vé tham quan cho làng quanh khu bảo tồn|Hàng rào bớt phải cao.|nd+6 mt+4 bud-2
nl@za|Cho hộ dân bán điện mái nhà|Lịch cúp điện ngắn đi từng tuần.|tl+5 gro+4~4 mt+4 bud-3
gt@za|Tuyến xe buýt qua những khu ngoại vi|Hai tiếng đi làm còn bốn mươi phút.|ld+7 une-2 bud-5
`);

  // Chỉ thị riêng cho cơ quan chuyên trách, nhận theo tên gọi
  W.KWORDERS = `
Cựu chiến binh|Người có công@Chăm sóc cựu chiến binh@Một cuộc gọi hỏi thăm mỗi tháng, và thuốc đến tận nhà.@qd+4 gi+4 bud-3
Ngân hàng@Siết tín dụng đầu cơ@Vay mua căn nhà thứ ba sẽ đắt hơn nhiều.@inf-9 gro-4 dn-3 tl-1
Ngân hàng@Cho vay lãi thấp@Cho hộ kinh doanh và người mua nhà lần đầu.@gro+5 tr+3 dn+3 inf+5
Nước |Nước$|Thủy lợi@Nạo vét hồ chứa@Trước mùa khô, không phải trong mùa khô.@nd+5 mt+2 bud-4
Thủy sản|Nghề cá|Ngư nghiệp|Kinh tế biển@Nghỉ đánh bắt một mùa@Trả tiền cho ngư dân ở nhà để cá kịp lớn.@mt+6 nd+1 bud-3 gro+2~10
Du lịch@Miễn thị thực mùa vắng khách@Phòng trống có người ở.@gro+3 dn+4 world+2 bud-1
Thể thao@Giải chạy toàn dân@Mười nghìn người, một nửa đi bộ về đích.@all+2 bud-2
Đường sắt@Vé tháng một giá@Đi bao xa cũng được.@ld+5 tr+3 bud-5
Dân tộc|bản địa|Māori@Dạy tiếng mẹ đẻ ở trường làng@Giáo viên là các bà trong làng.@nd+4 tr+2 tin+2 bud-2
Phụ nữ|Bình đẳng@Nhà tạm lánh ở mỗi tỉnh@Địa chỉ không in trên bản đồ.@tin+4 ld+3 bud-2
Trẻ em|Gia đình@Nhà trẻ mở cửa đến tối@Cha mẹ tan ca muộn thôi phải chạy.@ld+4 tl+3 une-1 bud-4
Di trú|Nhập cư@Giấy phép lao động trong 10 ngày@Nông trại và bệnh viện đều đang thiếu người.@gro+4 dn+4 ld-2
Doanh nghiệp nhỏ|vừa và nhỏ@Cho vay không cần thế chấp@Xét bằng sổ bán hàng, không bằng sổ đỏ.@dn+3 tr+3 gro+2~4 bud-3
Viễn Đông|Hải ngoại|Scotland|Wales|Bắc Ireland|Phát triển Vùng|Làng@Quỹ cho vùng xa Thủ đô@Địa phương tự chọn việc để làm.@nd+5 tin+2 qh+2 bud-4
Lâm nghiệp|Bảo tồn|hoang dã@Thêm một nghìn kiểm lâm@Giày tốt, bộ đàm tốt, lương đủ sống.@mt+6 une-1 nd+2 bud-3
Kiểm toán|Thanh tra|Kiểm soát|Chống tham nhũng@Kiểm toán đột xuất@Sáng thứ Hai, không báo trước.@thn-7 tin+3 dn-2 qh-2
Ngân sách|Kế hoạch và@Rà lại dự án chậm@Dừng những công trình chỉ còn tấm biển.@bud+6 tin+2 dn-3
Tái thiết|Khẩn cấp|Thiên tai@Sửa nhà sau thiên tai@Mái nhà trước, khánh thành sau.@nd+5 tin+3 bud-4
Than$|Mỏ|Khoáng sản|Khai khoáng@Bảo hiểm cho thợ mỏ@Tiền do công ty mỏ đóng.@ld+6 dn-3 tin+1
Phúc lợi$|Dân chính|Phát triển Xã hội|Trợ giúp|Dịch vụ Xã hội|Bộ Xã hội@Trợ cấp cho hộ nghèo nhất@Danh sách dán công khai ở mỗi xã.@ld+4 gi+3 bud-5 tin+1
Đại học@Vay học phí không lãi@Trả khi đã có việc làm.@tr+7 gro+2~18 bud-4
Hải quân@Tuần tra cứu nạn ven biển@Tàu chiến kéo thuyền cá về bờ.@qd+3 nd+4 bud-3
Ruộng đất@Cấp sổ đất cho nông dân@Nhiều người lần đầu cầm giấy có tên mình.@nd+8 tin+2 dn-3 bud-2
Văn phòng Chính phủ|Văn phòng Thủ tướng|Phủ Tổng thống|Chánh Nội các|Thủ tướng và Nội các@Bàn theo dõi lời hứa@Mỗi lời hứa có một người chịu trách nhiệm và một ngày hẹn.@tin+4 qh+1 vc-2
`.trim().split('\n').map(l => { const [kw, name, desc, eff] = l.split('@'); const o = { id: W.ORDERS.length, kw: new RegExp(kw), name, desc, eff }; W.ORDERS.push(o); return o; });
  // Đầu mối nhận mọi chỉ thị chung và chỉ thị riêng của nước; cơ quan khác nhận chỉ thị chuyên trách, nếu không có thì dùng chung với đầu mối
  W.ordersFor = (cid, i) => {
    const m = W.MIN[cid][i], lead = m.roles.filter(r => W.leadMin(cid, r) === i), kw = W.ORDERS.filter(o => o.kw && o.kw.test(m.name));
    const gen = rs => W.ORDERS.filter(o => !o.kw && rs.includes(o.role) && (!o.own || o.own === cid)).sort((a, b) => (b.own ? 1 : 0) - (a.own ? 1 : 0));
    const out = [...gen(lead).filter(o => !(o.name === 'Ghìm cung tiền' && W.MIN[cid].some(x => x.name.startsWith('Ngân hàng')))), ...kw];
    return out.length ? out : gen(m.roles);
  };

  // ---------- Gắn tình huống vào mảng ----------
  const BY_DOM = { kt: 'kt', ns: 'tc', yt: 'yt', gd: 'gd', xh: 'ld', ht: 'gt', mt: 'mt', cn: 'kc', ct: 'tt', tp: 'tp', ng: 'ng', an: 'qp', vh: 'vh' };
  const BY_ID = {};
  const at = (r, ids) => ids.split(' ').forEach(i => BY_ID[i] = r);
  at('tc', 'kt_nganhang kt_tiente kt_lamphatcao kt_thuongngan ng_suythoai ng_cuuvan ar_tango gb_cacanh');
  at('nn', 'kt_giathucpham ng_luongthuc ng_bien vn_giaicuu in_giomua nz_cuu mx_ngo ar_bo au_thochan no_cahoi ng_thucpham');
  at('nl', 'ht_matdien mt_mokhoang ng_muamo ng_nangluong ng_khoihang cl_dong br_nangluong fr_hatnhan za_catdien ca_mualanh');
  at('ld', 'kt_nhamaydong kt_hualai cn_aivieclam cn_songbang');
  at('dp', 'kt_bds kt_vobong ns_chialai xh_tienthue xh_thanhthi ht_giaiphong ht_thanhphomoi ct_diaphuong ct_lykhai id_thudo id_nghindao sg_dat cn_langtrong us_bandieu us_duongcao vh_disan');
  at('ca', 'xh_nhapcu xh_bieutinh xh_hauquadanap an_buonlau ng_tinan ng_giandiep ng_congdan fr_huutri');
  at('tl', 'mt_bao mt_dongdat mt_chayrung an_cuuho ng_cuuho ru_bangvinhcuu id_nuilua ph_bao20');
  at('tt', 'ns_ngoaiso ns_lososach gd_banggia de_giayto tp_togiac tp_usb');
  at('kt', 'ng_thue ng_hiepdinh ng_bungno ng_nokinhte ng_thucdung');
  at('kc', 'ng_congnghe ng_anninhmang ng_vesinhvutru jp_robot');
  at('mt', 'ht_nuocban ng_songchung ng_racthai');
  at('yt', 'ng_dichbenh xh_giacodon'); at('gd', 'ng_hocsinh'); at('qp', 'ng_tapchung ng_quan tin_don sau_daochinh');
  at('vh', 'ng_thethao ng_tranh ng_khachdl');
  at('gt', 'ru_tau'); at('tp', 'cn_luatmang');
  W.ROLE_BY_ID = BY_ID;
  W.roleOf = s => s.bo || BY_ID[s.id] || BY_DOM[s.dom];
})(typeof window !== 'undefined' ? window : globalThis);
