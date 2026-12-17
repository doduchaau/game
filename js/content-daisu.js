// Đại sự quốc gia: những quyết định chỉ người đứng đầu mới ký được, có thể gặp ở mọi nước.
// Cú pháp: docs/07-he-thong-tinh-huong.md
(function (root) {
  root.WLS.addContent(String.raw`
@ds_thongdoc ns nh 0 bo:tc
Ghế thống đốc ngân hàng trung ương
Nhiệm kỳ thống đốc kết thúc tháng này. Một ứng viên nổi tiếng cứng rắn với lạm phát. Người kia hứa tiền rẻ và việc làm. Thị trường cả thế giới chờ chữ ký của {A}.
- Chọn người cứng rắn | inf-12 gro-5 dn-3 tin+3 | Đồng tiền lên giá ngay trong buổi sáng. Người vay mua nhà thì im lặng.
- Chọn người hứa tiền rẻ | gro+8 dn+5 une-3 inf+12 | Chứng khoán tăng mười ngày liền. Giá ở chợ cũng vậy.
- Giữ người cũ thêm một nhiệm kỳ | vc-4 inf-3 qh-2 | Không ai ăn mừng, không ai hoảng loạn.

@ds_phagia ns qs - debt>60 bo:tc
Dự trữ ngoại tệ chỉ còn đủ bảy tuần
Mỗi ngày ngân hàng trung ương bán hàng trăm triệu để giữ giá đồng tiền. Đến một lúc nào đó, két sẽ trống. Cuộc họp kín cần câu trả lời trước khi thị trường mở cửa.
- Phá giá một lần, ngay đêm nay | inf+16 gro+8~4 dn+3 all-3 | Sáng hôm sau, mọi bảng giá đều viết lại. Nhà xuất khẩu tuyển thêm người.
- Giữ giá bằng mọi cách | bud-12 inf-3 tin+1 | Đồng tiền đứng vững. Két nhẹ đi trông thấy.
-- 35 | bud-14 inf+18 tin-6 | Két cạn trước khi thị trường chịu thua.
- Kiểm soát việc chuyển tiền ra nước ngoài | dn-7 tl-4 inf+4 world-3 | Tiền ở lại trong nước, cùng với sự bực bội.

@ds_quytuonglai ns ch + gro>2 bo:tc
Lập quỹ cho thế hệ chưa ra đời
Ngân sách có thặng dư lớn từ {X}. Một nhóm chuyên gia đề nghị khóa tiền vào quỹ quốc gia, và không chính phủ nào được rút trong 20 năm, kể cả chính phủ này.
- Khóa quỹ bằng luật | bud-8 tin+5 gro+8~30 ld-3 | Két được khóa. Chìa khóa thuộc về những người còn đang học lớp một.
- Chia thẳng cho từng hộ dân | bud-9 all+4 inf+7 | Cả nước đi mua sắm cùng một cuối tuần.
- Trả bớt nợ quốc gia | bud+12 tin+1 all-1 | Không ai xuống đường ăn mừng một khoản nợ nhỏ đi.

@ds_vonnuocngoai kt lp 0 bo:kt
Ai được mua những gì của {Q}
Vốn nước ngoài muốn mua cảng, lưới điện và đất nông nghiệp. Dự luật sẽ vạch ranh giới giữa thứ bán được và thứ không bao giờ bán.
- Cấm bán hạ tầng và đất đai | tin+4 nd+4 gro-5 dn-4 | Danh sách cấm dài 40 trang. Nhà đầu tư gấp lại bản đồ.
- Mở cửa, kèm quyền phủ quyết của chính phủ | gro+7 bud+5 vc-4 | Từng thương vụ sẽ lên bàn của {A}.
- Mở hoàn toàn | gro+11 bud+9 tin-5 nd-5 | Tiền vào nhanh. Câu hỏi "cảng này của ai?" vào chậm hơn.

@ds_tunhanhoa kt qs 0 debt>55 bo:kt
Bán một phần ba tài sản nhà nước
Đường sắt, bưu điện, hàng không và sân bay. Bán hết thì trả được khoản nợ lớn nhất trong lịch sử. 200.000 người lao động đang làm việc ở đó.
- Bán công khai, dành 20% cổ phần cho người lao động | bud+14 ld-3 gro+4~10 qh-3 | Có người lái tàu trở thành cổ đông của chính con tàu mình lái.
- Bán nhanh cho người trả giá cao nhất | bud+22 ld-9 thn+6 tin-4 | Tiền về đủ. Danh sách người mua khiến nhiều người nhíu mày.
- Giữ lại và cải tổ | bud-5 ld+5 gro+3~18 dn-2 | Công đoàn vỗ tay. Chủ nợ ghi chú.

@ds_luongtoithieu kt lp 0 bo:ld
Lương tối thiểu cho cả nước
Mức lương tối thiểu đã đứng yên bốn năm, giá cả thì không. Công đoàn đòi tăng 25%. Giới chủ nói một phần năm cửa hàng nhỏ sẽ đóng cửa.
- Tăng 25% ngay | ld+10 inf+7 dn-8 une+4 | Bữa tối hôm đó, nhiều gia đình gọi thêm một món.
- Tăng 25% trong ba năm | ld+5 inf+3 dn-3 vc-3 | Cả hai bên đều nói mình đã nhượng bộ quá nhiều.
- Giữ nguyên, giảm thuế cho người thu nhập thấp | bud-8 ld+3 dn+3 | Người lao động nhận thêm tiền từ chính phủ thay vì từ ông chủ.

@ds_chiensthuongmai ng dp - rel<50 bo:kt
Danh sách thuế đáp trả dài 300 trang
{F} vừa áp thuế lên gần như mọi thứ {Q} bán ra. Danh sách đáp trả đã soạn xong, chỉ thiếu chữ ký. Hai nước buôn bán với nhau mỗi năm bằng một phần tám nền kinh tế.
- Ký, đáp trả ngang bằng | rel-12 inf+6 gro-7 tin+4 nd+2 | Hai bên cùng thiệt, và cùng nói mình thắng.
- Đề nghị bàn lại toàn bộ quan hệ thương mại | rel+6 gro-3 vc-5 gro+6~9 | Chín tháng họp. Không ai thua hẳn.
- Nhượng bộ nhiều mặt hàng để giữ thị trường | rel+9 gro+3 nd-6 tin-5 | Container lại chạy. Báo chí chọn từ "cúi đầu".

@ds_khoikinhte ng qs 0 bo:kt
Gia nhập khối thương mại lớn nhất
{F} và {F2} dẫn đầu một khối kinh tế mới, chiếm một phần ba thương mại toàn cầu. Vào thì phải mở cửa nông nghiệp và sửa 60 đạo luật. Đứng ngoài thì hàng của {Q} chịu thuế.
- Gia nhập đầy đủ | gro+6 gro+8~18 nd-9 rel+6 relb+6 qh-3 | Lễ ký dài hai tiếng. Nông dân xem qua truyền hình, không ai vỗ tay.
- Xin miễn trừ cho nông nghiệp | gro+4~10 nd+2 rel-3 vc-5 | Ba vòng đàm phán cho mỗi loại hạt.
-- 35 | rel-5 relb-5 gro-3 tin-2 | Khối mới đóng cửa vòng đàm phán mà không có {Q}.
- Đứng ngoài | nd+5 gro-5~12 tin+1 rel-4 | Chủ quyền nguyên vẹn. Đơn hàng thì không.

@ds_capphepmo kt qs 0 t:tainguyen bo:nl
Quốc hữu hóa tài nguyên hay chia lợi nhuận
Giá khoáng sản tăng gấp ba. Lợi nhuận chảy ra nước ngoài, và cả nước đang hỏi vì sao. Ba bộ trưởng đưa ba phương án khác nhau.
- Nhà nước nắm 51% mọi mỏ lớn | bud+9 ld+5 dn-8 gro-6 world-3 | Cờ {Q} bay trước cổng mỏ. Các kỹ sư nước ngoài đóng va li.
- Đánh thuế lợi nhuận đột biến | bud+10 dn-5 tin+3 gro-2 | Các công ty phản đối, rồi nộp.
- Giữ hợp đồng cũ, đổi lấy nhà máy chế biến | gro+7~14 une-4 tin-3 nd-1 | Nhà máy đầu tiên được hứa vào năm sau.

@ds_kinhtequy kt kh - gro<1 bo:tc
Nền kinh tế co lại quý thứ hai liên tiếp
Từ "suy thoái" đã lên trang nhất. Nội các chia đôi: một nửa muốn chi thật mạnh, một nửa muốn thắt lưng. Cả nước chờ bài phát biểu tối nay.
- Gói kích thích lớn nhất trong lịch sử | bud-18 gro+14 une-7 inf+7 all+2 | Cần cẩu mọc lên khắp nơi. Hóa đơn mọc theo.
- Thắt lưng buộc bụng | bud+10 gro-6 une+6 all-5 inf-5 | Chủ nợ hài lòng. Các bếp ăn từ thiện đông hơn.
- Cứu riêng các ngành dùng nhiều lao động | bud-9 une-5 ld+4 gro+5 dn-2 | Nhà máy giữ được người. Ngành khác hỏi tại sao không phải họ.

@ds_anninhluongthuc kt qs - bo:nn
Cấm xuất khẩu lương thực?
Thế giới thiếu ngũ cốc. Giá tăng từng tuần, và các tàu nước ngoài đang xếp hàng ở cảng. Kho quốc gia đủ ăn năm tháng.
- Cấm xuất khẩu cho đến vụ sau | inf-8 nd-8 world-5 all+2 | Giá trong nước dịu lại. Điện thoại từ nước ngoài reo cả đêm.
- Vẫn bán, nhưng giữ lại một phần ba cho kho quốc gia | inf-3 nd+2 bud-5 world+1 | Kho đầy dần. Nông dân được giá vừa phải.
- Bán tự do theo giá thế giới | nd+9 gro+5 inf+9 ld-5 | Nông dân có một năm đáng nhớ. Người thành phố cũng nhớ, theo cách khác.

@ds_dutruchienluoc ht qs 0 bo:nl
Sáu tháng dự trữ cho ngày xấu nhất
Một cuộc khủng hoảng ở xa vừa chặn tuyến vận tải biển. {Q} chỉ có dầu và {K} đủ dùng 40 ngày. Xây kho dự trữ chiến lược sẽ tốn bằng cả ngành giáo dục trong một quý.
- Xây kho đủ sáu tháng | bud-11 inf-9~12 tin+3 qd+3 | Những bồn chứa khổng lồ mà ai cũng mong không bao giờ phải mở.
- Xây chung với nước láng giềng | bud-6 inf-4~12 world+4 | Rẻ hơn một nửa. Chìa khóa có hai chiếc.
- Dồn tiền để bớt phụ thuộc nhập khẩu | bud-8 gro+6~24 mt+3 inf+2 | Không có kho nào để cắt băng khánh thành.

@ds_hatnhan ht qs 0 t:congnghe bo:nl
Nhà máy điện hạt nhân thế hệ mới
Điện sẽ thiếu trong tám năm nữa. Hạt nhân là cách nhanh nhất để có điện sạch, và là từ khiến nhiều người mất ngủ nhất.
- Xây bốn tổ máy | bud-13 inf-8~30 gro+8~24 mt+5~24 tr-4 | Địa điểm được chọn. Người dân gần đó nhận một cuốn sổ tay dày.
- Trưng cầu ý kiến rồi mới quyết | vc-6 tin+4 | 52% đồng ý. {A} có câu trả lời mong manh nhất có thể.
-- 40 | vc-6 tin-2 qh-4 | Cuộc bỏ phiếu biến thành lời phán xét về chính phủ.
- Bác bỏ, dồn cho gió và mặt trời | bud-10 mt+8 tr+5 inf+4 | Mái nhà lấp lánh khắp nước. Những đêm lặng gió vẫn là câu hỏi.

@ds_giaothongbacnam ht dr 0 y>1 bo:gt
Một tuyến trục nối liền cả nước
Kế hoạch giao thông 20 năm chỉ đủ tiền cho một trục chính. Chọn đường nào là chọn vùng nào giàu lên trước.
- Trục ven các thành phố lớn | bud-11 gro+12~18 tl+4 nd-5 | Hàng hóa đi nhanh gấp đôi, giữa những nơi vốn đã đi nhanh.
- Trục qua các vùng nghèo | bud-12 nd+9 gro+6~30 tin+3 | Chuyến tàu đầu tiên vắng khách. Người ta tin là sẽ đông.
- Không xây trục, nâng cấp 200 tuyến nhỏ | bud-8 nd+4 gro+4~12 vc-2 | Không có lễ khánh thành lớn. Có 200 lễ nhỏ.

@ds_dichuyenthudo ht dr 0 y>2 not:id bo:dp
Đề án dời các bộ khỏi Thủ đô
Thủ đô tắc nghẽn và giữ một nửa của cải quốc gia. Đề án dời 12 bộ sang vùng khác sẽ chia lại bản đồ kinh tế trong 30 năm. 90.000 công chức đang đọc bản tin này.
- Dời cả 12 bộ trong mười năm | bud-12 nd+7 tl-6 gro+7~36 | Chuyến xe chở hồ sơ đầu tiên rời Thủ đô lúc bình minh.
- Dời ba bộ làm thí điểm | bud-5 nd+3 tl-2 | Ba vị bộ trưởng bốc thăm. Không ai cười.
- Bác đề án | tl+3 nd-5 vc-2 | Các vùng xa có thêm một lý do để tin rằng mình ở xa.

@ds_matdienquocgia ht kh - bo:nl
Lưới điện quốc gia sụp đổ
Từ 14 giờ 07, cả nước không còn điện. Bệnh viện chạy máy phát. Kỹ sư nói có thể khôi phục một nửa trong đêm nay, và phải có người chọn nửa nào.
- Ưu tiên bệnh viện, nước sạch và dân cư | gro-6 dn-6 all+3 tin+3 | Nhà máy tối om ba ngày. Phòng mổ thì không.
- Ưu tiên khu công nghiệp và cảng | gro-2 dn+4 all-6 tin-4 | Dây chuyền chạy lại trong những thành phố không đèn.
- Trưng dụng quân đội và máy phát tư nhân | bud-7 qd+3 tl-3 tin+2 gro-3 | Xe quân sự chở máy phát đi khắp nước suốt đêm.

@ds_cangbien ht dp 0 t:bien bo:gt
Cho {F} thuê cảng nước sâu 50 năm
{F} trả tiền xây cảng lớn nhất vùng, đổi lấy quyền khai thác 50 năm. Bộ Quốc phòng gửi một tờ giấy chỉ có một câu: "Tàu nào được vào?"
- Ký, cấm tàu quân sự | gro+10~12 bud+5 rel+9 qd-3 | Điều khoản về tàu quân sự dài hơn cả phần còn lại.
- Chỉ cho thuê 20 năm, {Q} giữ 51% | gro+6~14 rel+3 bud-4 tin+3 vc-4 | Một cảng nhỏ hơn, mang tên {Q}.
-- 30 | rel-8 vc-4 | {F} chọn bờ biển của nước khác.
- Từ chối, tự xây | bud-14 gro+7~24 rel-6 qd+3 tin+2 | Cảng của mình, nợ cũng của mình.

@ds_hiepuockhihau ng cd 0 bo:mt
Chữ ký ở hội nghị khí hậu
Mọi nguyên thủ đã có mặt. {Q} được hỏi sẽ cắt bao nhiêu khí thải trước 2040. Con số {A} nói ra sẽ thành luật.
- Cắt một nửa | mt+10 world+6 tr+5 dn-6 gro-5 | Cả khán phòng đứng dậy. Các nhà máy trong nước ngồi xuống.
- Cắt 25%, đòi nước giàu trả tiền | mt+5 bud+4 world+1 dn-2 | Một thỏa hiệp được vỗ tay vừa phải.
- Không cam kết | world-7 tr-6 gro+3 mt-4 | Chiếc ghế của {Q} trống trong bức ảnh chung.

@ds_muctieumatnuoc mt qs - t:khohan bo:mt
Chia lại nước của cả quốc gia
Mười năm tới, {Q} sẽ thiếu một phần tư lượng nước cần dùng. Nông nghiệp dùng 80%. Ai bị khóa vòi trước là quyết định không bộ nào dám ký.
- Giới hạn nước tưới, đền bù cho nông dân | bud-9 nd-7 mt+8 tl+2 | Những cánh đồng nhỏ lại, những hồ chứa đầy lên.
- Xây chuỗi nhà máy khử mặn và tái chế nước | bud-13 mt+3 inf+3 gro+6~24 | Nước đắt hơn và có đều hơn.
- Định giá nước theo lượng dùng | bud+4 ld-5 nd-5 mt+7 | Lần đầu tiên, có người đọc kỹ hóa đơn nước.

@ds_didanlon mt lt - t:bien bo:tl
Di dời 400.000 người khỏi bờ biển
Bản đồ mới cho thấy trong 25 năm nữa, 11 thị trấn ven biển sẽ nằm dưới mực nước. Di dời bây giờ rẻ bằng một phần ba so với để lâu. Hôm nay trời rất đẹp, và không ai muốn đi.
- Bắt đầu di dời theo kế hoạch 10 năm | bud-11 nd-5 tin+3 mt+6 | Ngôi trường được dời trước, để lũ trẻ kéo cha mẹ theo.
- Xây đê bao cho tất cả | bud-15 nd+6 gro+3~12 mt-4 | Bức tường cao sáu mét. Biển không còn nhìn thấy từ cửa sổ.
- Công bố bản đồ, để người dân tự quyết | tin-3 nd-7 bud-2 | Giá nhà rơi trong một đêm. Người nghèo ở lại.

@ds_daidich yt kh - bo:yt
Đóng cửa biên giới hay không
Một loại virus mới đã có ở chín nước. {Q} chưa có ca nào, ít nhất là theo những gì đã xét nghiệm. Cuộc họp khẩn còn 40 phút.
- Đóng biên giới ngay lập tức | gro-8 dn-6 gi+6 world-3 tin+3 | Sân bay im lặng. Các y tá có thêm ba tuần chuẩn bị.
- Mở, xét nghiệm tất cả | bud-7 gro-3 tin+2 gi+1 | Hàng người dài ba tiếng ở mọi cửa khẩu.
-- 35 | gro-9 gi-8 tin-5 >yt_lansong2@5 | Virus đi qua bằng một kết quả âm tính giả.
- Chờ thêm dữ liệu | dn+3 gi-6 tin-3 | Dữ liệu đến sau virus bốn ngày.

@ds_giavienphi yt lp 0 bo:yt
Nhà nước có nên tự sản xuất thuốc?
Một phần tư ngân sách y tế chảy vào túi vài công ty dược. Dự luật lập công ty dược quốc gia đã sẵn sàng, cùng với lời cảnh báo của cả ngành.
- Lập công ty dược quốc gia | bud-10 gi+7 ld+4 dn-7 bud+8~30 | Viên thuốc đầu tiên mang dấu {Q} có giá bằng một ổ bánh mì.
- Ép giá bằng đấu thầu toàn quốc | bud+6 gi+3 dn-5 | Các công ty giảm giá 30%, và giảm cả số loại thuốc.
- Giữ thị trường tự do, trợ giá cho người già | bud-8 gi+6 dn+3 ld-2 | Người già hài lòng. Kế toán trưởng thì không.

@ds_nguonnhanluc gd qs 0 bo:gd
Đại học miễn phí cho tất cả
Phương án đã tính xong: bỏ học phí đại học trên cả nước, đổi lại thuế cao hơn hoặc lớp đông hơn. Hai triệu sinh viên tương lai đang chờ.
- Miễn phí toàn bộ | bud-13 tr+12 tl+5 gro+8~40 | Đơn nhập học tăng gấp đôi. Giảng đường thì chưa.
- Miễn phí cho ngành quốc gia cần, kèm cam kết làm việc | bud-7 tr+4 gro+7~30 | Y tá, kỹ sư và giáo viên học không mất tiền, rồi trả bằng năm tháng.
- Giữ học phí, lập quỹ cho vay không lãi | bud-5 tr-2 dn+2 gro+3~30 | Người trẻ tốt nghiệp với một tấm bằng và một bảng trả góp.

@ds_chamsoctre xh qs 0 t:gia bo:ld
Chính sách dân số 30 năm
Mỗi năm dân số mất đi một thành phố cỡ vừa. Chuyên gia nói chỉ có ba con đường: sinh nhiều hơn, nhập cư nhiều hơn, hoặc chấp nhận nhỏ lại. Phải chọn một con đường chính.
- Trả lương cho cha mẹ suốt ba năm đầu | bud-14 tr+7 tl+5 gro+8~60 | Các nhà bán xe nôi là những người vui đầu tiên.
- Mở cửa cho lao động nhập cư | gro+8 une+2 ld-4 gi-4 world+3 #nhap_cu | Các công trường đông trở lại, với mười hai thứ tiếng.
- Chấp nhận nhỏ lại, tự động hóa thật nhanh | bud-9 gro+7~24 ld-4 gi+2 | Robot đầu tiên được giao cho một bệnh viện không đủ y tá.

@ds_tongdinhcong xh kh - ld<48 bo:ld
Tổng đình công
Tàu, cảng, trường học và điện lực cùng dừng từ nửa đêm. Công đoàn đưa một danh sách 14 yêu cầu, và nói chỉ nói chuyện với {A}.
- Ngồi vào bàn và chấp nhận phần lớn | bud-12 ld+10 inf+6 dn-6 | Cuộc họp dài 19 tiếng. Tàu chạy lại lúc 6 giờ sáng.
- Ra lệnh các ngành thiết yếu trở lại làm việc | ld-10 tin-4 dn+4 qh+2 | Điện có lại. Những ánh mắt thì không sáng.
-- 40 | ld-12 gro-8 tin-6 | Không ai quay lại làm việc. Lệnh trở thành một tờ giấy.
- Chờ họ mệt | gro-9 dn-7 ld-4 | Tuần thứ ba. Cả hai bên đều mệt.

@ds_thunhapcoban xh lp 0 une>6 bo:ld
Mỗi người dân một khoản tiền hàng tháng
Đề án thu nhập cơ bản gộp 30 loại trợ cấp thành một. Người ủng hộ gọi đó là nhân phẩm. Người phản đối gọi đó là hóa đơn.
- Áp dụng toàn quốc | bud-16 all+5 inf+8 dn-4 | Tháng đầu tiên, hàng triệu người kiểm tra tài khoản hai lần.
- Thử ở ba tỉnh trong hai năm | bud-5 tin+2 nd+2 | Các nhà nghiên cứu chuyển đến sống ở ba tỉnh đó.
- Bác bỏ, siết điều kiện trợ cấp | bud+7 ld-7 dn+3 gi-3 | Đơn xin ngắn hơn. Hàng người ở nhà thờ và chùa dài hơn.

@ds_chenhlechvung xh qs - bo:dp
Ba vùng giàu nuôi mười hai vùng nghèo
Ba vùng giàu nhất muốn giữ lại thuế của mình. Mười hai vùng còn lại nói nếu thế thì họ không trả nổi lương giáo viên. Công thức chia tiền quốc gia phải viết lại.
- Chia nhiều hơn cho vùng nghèo | nd+8 tl-6 dn-4 tin+2 | Trường học ở xa được sơn lại. Ở thành phố, người ta tính xem mình mất bao nhiêu.
- Để vùng giàu giữ thêm, thưởng theo tăng trưởng | gro+8 tl+5 nd-8 #vung_bat_man | Vùng giàu chạy nhanh hơn. Khoảng cách cũng vậy.
- Giữ tỷ lệ, bù bằng ngân sách trung ương | bud-10 nd+4 tl+1 | Không ai mất gì, trừ ngân khố.

@ds_hienphap ct lp 0 y>2 bo:tp
Sửa hiến pháp
Bản hiến pháp viết cho một thời khác. Ủy ban đề nghị ba hướng sửa, và mỗi hướng sẽ chuyển quyền lực sang một nơi khác nhau.
- Thêm quyền cho người dân và tòa án | tin+9 vc-10 thn-5 qh-3 | Những trang giấy có thể dùng để chống lại chính {A}, do {A} ký.
- Thêm quyền cho người đứng đầu | vc+14 tin-9 qh-7 world-4 qd+2 | Văn phòng rộng hơn. Những người dám nói thật thì ít đi.
- Để lại cho thế hệ sau | vc+1 tin-2 tr-3 | Ủy ban giao lại ba bản thảo và bắt tay chào về.

@ds_tinhtrangkhancap ct lt - bo:tp
Ban bố tình trạng khẩn cấp
Bạo động nổ ra ở bốn thành phố. Lực lượng an ninh đề nghị tình trạng khẩn cấp: giới nghiêm, cấm tụ tập, kiểm soát mạng. Luật cho phép 60 ngày. Lần trước, 60 ngày kéo dài hai năm.
- Ban bố trên cả nước | tin-7 qd+5 world-5 dn-3 all-2 gi+4 | Đường phố vắng lúc chín giờ tối. Sự yên tĩnh không giống bình yên.
- Chỉ ở bốn thành phố, kèm thời hạn cứng | tin-1 qd+1 vc-3 | Đến ngày thứ 30, lệnh hết hiệu lực đúng giờ.
-- 30 | tin-6 all-4 gro-4 | Bạo động lan sang thành phố thứ năm.
- Không ban bố, tự đến gặp người dân | vc-6 tin+7 qd-5 | Không có kính chống đạn. Đội cận vệ già đi mười tuổi trong một buổi chiều.

@ds_noicacmoi ct nh 0 y>1 bo:tt
Cải tổ toàn bộ chính phủ
Một nửa nội các đã mệt, nửa còn lại đang nhìn vào ghế của {A}. Danh sách chính phủ mới có ba bản, viết bởi ba cố vấn không nói chuyện với nhau.
- Chính phủ của chuyên gia | gro+5 tin+5 qh-7 vc-4 | Lần đầu tiên, các bộ trưởng đọc hết tài liệu trước cuộc họp.
- Chia ghế cho mọi phe | qh+10 vc+4 thn+5 gro-3 | Ai cũng có ghế. Không ai có cùng kế hoạch.
- Giữ người cũ, đổi mục tiêu | vc-2 tin-2 qd+2 | Những gương mặt cũ đọc một bài phát biểu mới.

@ds_thatbaibophieu ct kh - qh<45 not:vn,cn g:pres,parl bo:tt
Kiến nghị lật đổ chính phủ
Phe đối lập đã đủ chữ ký để đưa kiến nghị bất tín nhiệm. Bỏ phiếu sau bốn ngày. Trên giấy, {A} thiếu sáu phiếu.
- Nhượng bộ chính sách để lấy sáu phiếu | qh+10 vc-8 bud-6 | Sáu phiếu đến. Mỗi phiếu có một cái giá viết tay.
- Nói thẳng với cả nước, để dân gây sức ép | vc-5 tin+5 qh+3 | Hộp thư của các nghị sĩ đầy trong hai giờ.
-- 40 | qh-8 tin-5 vc-5 | Bài phát biểu hay. Quốc hội không thích bị gây sức ép.
- Bỏ mặc cho họ bỏ phiếu | qh-8 tin+2 vc+2 | Kiến nghị hụt một phiếu. {A} sống sót nhờ một người ngủ quên.

@ds_luatbaochi ct lp - not:cn bo:tp
Dự luật chống tin giả
Sau một mùa tin giả, nội các trình dự luật cho phép gỡ bài trong một giờ. Cảnh sát thích nó. Các tòa soạn in trang nhất trắng để phản đối.
- Ký | tin-6 tr-5 vc+5 world-3 #luat_mang | Tin giả ít đi. Tin thật cũng thận trọng hơn.
- Viết lại, chỉ tòa án được ra lệnh gỡ | tin+4 vc-4 qh-1 | Chậm hơn một giờ rất nhiều, và công bằng hơn rất nhiều.
- Bác bỏ, đầu tư cho giáo dục truyền thông | bud-3 tr+4 tin+2 vc-3 | Học sinh lớp sáu học cách nghi ngờ, bắt đầu từ bài phát biểu của {A}.

@ds_hoagiai ct hg 0 bo:tp
Ủy ban sự thật về những năm tháng cũ
Một thời kỳ đen tối của {Q} chưa bao giờ được nói đến. Những người còn nhớ đang già đi. Mở hồ sơ thì nhiều gia đình quyền lực sẽ có tên trong đó.
- Mở toàn bộ hồ sơ | tin+8 qd-7 gi+4 tr+4 vc-5 | Hàng người dài trước kho lưu trữ, nhiều người mang theo ảnh.
- Mở hồ sơ, không truy tố | tin+4 qd-2 gi-1 | Sự thật được nói ra. Công lý thì ngồi lại bên ngoài.
- Để quá khứ ngủ yên | qd+4 tin-5 tr-4 | Một bà cụ mang tấm ảnh về nhà, lần thứ ba.

@ds_quyendongtinh tp lp 0 bo:tp
Đạo luật chia đôi cả nước
Một dự luật về quyền của các nhóm thiểu số được đưa lên sau mười năm. Các cuộc thăm dò cho 49 và 48. Tòa nhà nào cũng có hai loại biểu ngữ.
- Ký và tự mình bảo vệ nó | tr+9 tl+3 gi-7 nd-5 world+3 tin+1 | Một số đám cưới diễn ra ngay trong đêm.
- Để {QH} bỏ phiếu tự do | vc-2 tr+2 gi-2 tin+2 | Mười một tiếng tranh luận. Có người khóc ở cả hai phía.
- Hoãn vô thời hạn | gi+4 tr-8 vc+2 world-2 | Các biểu ngữ được cuộn lại, và cất ở chỗ dễ lấy.

@ds_toaantoicao tp nh 0 bo:tp
Ba ghế trống ở tòa án tối cao
Ba thẩm phán cùng nghỉ hưu. Người được chọn sẽ ngồi đó hai mươi năm, lâu hơn {A} rất nhiều.
- Chọn người giỏi nhất, không hỏi quan điểm | tin+7 vc-5 thn-3 qh-2 | Phán quyết đầu tiên của họ chống lại chính phủ.
- Chọn người trung thành | vc+9 tin-7 thn+4 | Tòa án trở nên rất dễ đoán.
- Để {QH} và giới luật sư cùng chọn | qh+6 tin+3 vc-3 | Bảy tháng tranh cãi cho ba chiếc ghế.

@ds_chongthamnhungcao tp dt - thn>35 bo:tt
Hồ sơ có tên người thân cận nhất
Cơ quan điều tra đã lần theo dòng tiền đến cố vấn thân nhất của {A}. Họ xin phép bước tiếp. Không ai khác có quyền gật đầu.
- Cho điều tra đến cùng | tin+9 thn-8 vc-8 qh-3 | Chiếc ghế bên phải {A} trống trong cuộc họp sáng thứ Hai.
- Cho người đó từ chức lặng lẽ | tin-3 thn+2 vc-1 | Lý do chính thức: sức khỏe.
- Đóng hồ sơ | tin-5 thn+8 vc+4 | Tập hồ sơ nằm trong ngăn kéo. Ngăn kéo có hai chìa khóa.

@ds_hocthuyet an qs 0 bo:qp
Học thuyết quốc phòng mười năm
Các tướng lĩnh đưa ra ba mô hình quân đội cho tương lai. Tiền chỉ đủ cho một. Mua sắm, huấn luyện và cả bản đồ doanh trại sẽ đi theo chữ ký này.
- Quân đội lớn, phòng thủ trên bộ | bud-10 qd+8 une-3 tr-3 | Doanh trại đông vui. Thao trường rộng thêm.
- Quân đội nhỏ, công nghệ cao | bud-9 qd-4 qd+9~18 gro+4~18 | Ba sư đoàn giải thể. Một phòng máy lạnh sáng đèn suốt đêm.
- Giữ ở mức tối thiểu, dựa vào đồng minh | bud+6 qd-9 world+3 tin-2 | Ngân sách thở phào. Các tướng thì không.

@ds_lienminh an dp 0 rel>58 bo:qp
{F} mời ký hiệp ước phòng thủ chung
Nếu một nước bị tấn công, nước kia sẽ tham chiến. Điều khoản chỉ dài hai dòng. {F2} đã gọi điện, và giọng không vui.
- Ký | rel+14 relb-12 qd+6 tin+2 tr-3 | Hai dòng chữ, hai chữ ký, và rất nhiều bản đồ phải vẽ lại.
- Chỉ ký hợp tác huấn luyện và tình báo | rel+6 relb-4 qd+3 | Đủ gần để giúp, đủ xa để giải thích.
- Từ chối, tuyên bố trung lập | rel-8 relb+6 world+2 qd-3 | Trung lập là một vị trí rất đông điện thoại.

@ds_cancuquansu an dp - rel>45 bo:qp
{F} xin đặt căn cứ quân sự
Một căn cứ 8.000 lính, trên đất {Q}, trong 25 năm. Đổi lại là tiền, vũ khí và sự bảo vệ. Thị trấn nơi đó có một trường tiểu học và một bến cá.
- Đồng ý | rel+13 bud+10 qd+5 tin-6 nd-4 | Đường băng dài bốn cây số. Trường tiểu học dời đi nơi khác.
- Cho dùng chung căn cứ của {Q}, có thời hạn | rel+7 bud+4 qd+1 tin-2 | Hai lá cờ, một cột. Ai kéo trước là chủ đề của ba cuộc họp.
- Từ chối | rel-9 tin+5 qd-3 | Bến cá mở hội. {F} bắt đầu hỏi một nước khác.

@ds_giumhoabinh an lt 0 bo:qp
Gửi quân gìn giữ hòa bình
Nội chiến ở một nước rất xa. Liên Hợp Quốc cần 3.000 quân trong vòng một tháng. Không ai bắt buộc {Q} phải đi. Một số binh sĩ sẽ không trở về.
- Gửi đủ 3.000 quân | world+8 qd+3 bud-5 gi-3 | Cả ga tàu im lặng khi đoàn tàu chuyển bánh.
-- 30 | world+5 qd-5 all-5 tin-3 | Mười một chiếc quan tài phủ cờ. {A} viết mười một lá thư bằng tay.
- Chỉ gửi bác sĩ và công binh | world+4 bud-3 tin+2 | Bệnh viện dã chiến mở cửa trong mưa.
- Không gửi ai | world-4 qd-1 all+1 | Ghế của {Q} ở hội nghị lùi về sau một hàng.

@ds_suckhoehatnhan an lp 0 bo:qp
Hiệp ước cấm vũ khí hủy diệt
Hiệp ước mới cấm chế tạo, tàng trữ và cho quá cảnh vũ khí hủy diệt. Ký thì phải cho thanh tra quốc tế vào mọi cơ sở quân sự.
- Ký và mời thanh tra vào | world+9 qd-7 tin+3 tr+3 | Đoàn thanh tra gõ cửa cả kho chứa chổi.
- Ký, kèm điều khoản bảo lưu | world+3 qd-2 vc-2 | Chữ ký ở trang 4. Các ngoại lệ ở trang 5 đến trang 31.
- Không ký | world-8 qd+6 tr-3 | Không giải thích gì thêm, và ai cũng tự đoán.

@ds_tancongmang an kh - bo:ca
Ai đó đã tắt hệ thống thanh toán quốc gia
Thẻ ngân hàng, lương và lương hưu đều đóng băng. Tin nhắn đòi một khoản chuộc khổng lồ, hạn chót là nửa đêm. Chuyên gia nói tự khôi phục mất từ ba đến mười ngày.
- Không trả, tự khôi phục | gro-6 all-4 tin+4 | Sáu ngày. Cả nước học lại cách dùng tiền mặt và lòng tin.
-- 35 | gro-11 all-7 tin-5 inf+4 | Mười bảy ngày. Những người bán hàng ghi nợ vào sổ tay, rồi hết sổ.
- Bí mật trả tiền chuộc | bud-9 thn+4 | Hệ thống sáng lại lúc 23 giờ 40. Chỉ năm người biết tại sao.
- Nhờ các nước bạn cùng xử lý | world+3 gro-5 qd-3 tin+1 | Sáu đội kỹ sư từ sáu múi giờ. Đổi lại, họ thấy mọi thứ.

@ds_khungbo an kh - bo:ca
Vụ nổ ở nhà ga trung tâm
Chưa ai nhận trách nhiệm. Đám đông ở quảng trường đã chọn xong một nhóm để căm ghét. {A} sẽ lên sóng sau một giờ, trước khi có bất kỳ sự thật nào.
- Kêu gọi bình tĩnh, chờ điều tra | tin+4 gi-3 qd-2 vc-3 | Những ngọn nến thắp trước nhà ga. Không cửa hàng nào bị đập.
- Trao quyền đặc biệt cho an ninh | gi+6 qd+3 tr-5 tin-3 | Trạm kiểm soát mọc lên. Không phải cái nào cũng được dỡ đi.
- Đến hiện trường ngay trong đêm | all+4 tin+2 vc-4 | Một người lính cứu hỏa quên mất phải chào. {A} bắt tay ông ấy trước.

@ds_nguoitinan ng lt - border stab<55 bo:ng
Hai trăm nghìn người ở cửa khẩu
Biến động ở {F} đẩy một dòng người khổng lồ đến biên giới. Đêm xuống, hàng trăm nghìn người đứng chờ ngoài hàng rào. Các nước khác đang nhìn xem {Q} làm gì để quyết định mình sẽ làm gì.
- Mở cửa và lập khu tiếp nhận quốc gia | bud-9 world+8 gi-4 nd-4 tr+4 #nhap_cu | Bà con vùng biên mang chăn ra trước cả chính phủ.
- Nhận một phần, đòi các nước chia sẻ | bud-4 world+3 rel+2 vc-4 | Cuộc họp về tỷ lệ kéo dài hơn đoạn đường họ đã đi.
- Đóng cửa khẩu | world-7 gi+4 tr-6 rel-5 | Hàng rào cao thêm. Một tấm ảnh đi vòng quanh thế giới.

@ds_hoinghihoabinh ng hg - rr<38 bo:ng
{F} và {F2} chỉ tin {Q}
Hai nước đã rút đại sứ và cắt mọi đường dây liên lạc. Cả hai cùng chấp nhận một người trung gian duy nhất. Nếu thất bại, {A} sẽ có mặt trong bức ảnh của ngày mọi thứ đổ vỡ.
- Đứng ra làm trung gian | vc-6 world+9 rel+6 relb+6 | Sau bảy đêm, hai người bắt tay rất nhanh. Máy ảnh suýt lỡ.
-- 45 | vc-6 world-2 rel-5 relb-5 tin-2 | Họ rời bàn lúc ba giờ sáng, bằng hai cửa khác nhau.
- Đề nghị một hội nghị nhiều nước | world+4 vc-2 | Hai mươi phái đoàn. Riêng hình dạng chiếc bàn đã mất ba ngày.
- Từ chối, giữ mình đứng ngoài | world-5 rel-3 relb-3 vc+2 | Không có ảnh nào. Không có trách nhiệm nào. Có nhiều câu hỏi.

@ds_phieuchongbao ng qs - bo:ng
Lá phiếu ở Liên Hợp Quốc
Nghị quyết về tranh chấp giữa {F} và {F2} thiếu đúng một phiếu. Cả hai đều là bạn hàng lớn. Đại sứ chờ điện thoại, và hội trường chờ đại sứ.
- Bỏ phiếu ủng hộ {F} | rel+10 relb-12 gro-2 | Bảng điện tử đổi màu. Một nhóm người đứng dậy đi ra.
- Bỏ phiếu ủng hộ {F2} | rel-12 relb+10 gro-2 | Tin nhắn cảm ơn đến trước tin nhắn phản đối hai phút.
- Bỏ phiếu theo luật quốc tế, không theo nước nào | world+5 rel-4 relb-4 tin+4 | Bài giải thích dài tám phút được đem vào sách giáo khoa luật.

@ds_chunotongiup ng dp - debt>75 bo:tc
Gói cứu trợ quốc tế và danh sách điều kiện
Các tổ chức quốc tế sẵn sàng cho vay để {Q} không vỡ nợ. Đi kèm là 41 điều kiện: cắt lương hưu, bỏ trợ giá, bán tài sản. Hạn trả lời là thứ Sáu.
- Nhận tất cả điều kiện | bud+24 ld-9 gi-8 inf-5 tin-3 | Tiền đến. Các chuyên viên áo xám cũng đến, và ở lại.
- Đàm phán còn 20 điều kiện | bud+14 ld-4 gi-3 vc-6 | Lương hưu được giữ. Giá xăng thì không.
-- 35 | vc-6 inf+8 tin-3 gro-4 | Họ rời phòng họp. Lãi suất tăng trong giờ tiếp theo.
- Từ chối, tự cứu mình | tin+4 inf+9 gro-6 world-3 | Một bài phát biểu về lòng tự trọng, rồi một mùa đông dài.

@ds_vono ns kh - debt>105 bo:tc
Tuyên bố vỡ nợ?
Ngày mai có khoản nợ bằng ba tháng lương của toàn bộ khu vực công. Trả thì không có tiền trả lương. Không trả thì {Q} bị đóng cửa với thị trường vốn trong nhiều năm.
- Tuyên bố ngừng trả nợ | bud+40 gro-14 inf+16 world-8 dn-9 tin-5 | Cả nước thức dậy nhẹ nợ và nghèo hơn.
- Cắt sâu mọi khoản chi để trả đủ | bud+12 all-8 gro-8 une+6 | Món nợ được trả đúng hạn. Đèn đường tắt từ mười giờ.
- Xin giãn nợ 15 năm | bud+18 world-4 gro-5 vc-6 | Các chủ nợ ký với bộ mặt của người vừa mất ví.

@ds_dongtienso cn lp 0 bo:tc
Đồng tiền số quốc gia
Ngân hàng trung ương đã sẵn sàng phát hành tiền số. Nhanh, rẻ, không cần ngân hàng. Và lần đầu tiên, nhà nước có thể nhìn thấy mọi giao dịch.
- Phát hành, theo dõi được mọi giao dịch | thn-8 bud+6 tin-6 tl-4 | Trốn thuế khó hơn nhiều. Giữ bí mật cũng vậy.
- Phát hành, ẩn danh với khoản nhỏ | thn-3 gro+5~10 tin+2 bud-3 | Ly cà phê vẫn là chuyện riêng của bạn.
-- 25 | tin-5 gro-4 bud-4 | Hệ thống sập đúng ngày trả lương.
- Giữ tiền mặt | gi+4 tr-3 gro-2~12 | Các cụ già vẫn để tiền dưới nệm, rất yên tâm.

@ds_trituenhantao cn qs 0 bo:kc
Trí tuệ nhân tạo trong bộ máy nhà nước
Hệ thống mới có thể xét đơn trợ cấp, tuyển công chức và gợi ý cả bản án. Nó nhanh gấp 400 lần con người. Nó không giải thích được vì sao.
- Dùng rộng rãi ở mọi bộ | bud+9 gro+7 une+4 tin-6 thn-5 | Hồ sơ xong trong bốn giây. Người bị từ chối không biết hỏi ai.
- Dùng để gợi ý, con người ký | bud-4 gro+4~8 tin+3 | Chậm hơn một chút. Luôn có một cái tên ở cuối trang.
- Cấm trong các quyết định về con người | tin+2 gro-4 tr-2 ld+3 | Các kỹ sư giỏi nhất bắt đầu học tiếng nước khác.

@ds_chuquyensochip cn dr 0 t:congnghe bo:kc
Tự làm chip hay mãi mãi đi mua
Mọi ô tô, bệnh viện và tên lửa của {Q} đều chạy bằng linh kiện mua từ bên ngoài. Xây ngành chip riêng mất mười năm, và số tiền đủ xây 300 bệnh viện.
- Xây ngành chip quốc gia | bud-16 gro+16~40 tr+4 ld-3 | Khu đất rộng bằng một quận, sạch hơn phòng mổ.
-- 35 | bud-18 tin-4 gro+3~40 | Dây chuyền đầu tiên lỗi ba phần tư sản phẩm.
- Mời tập đoàn {F} xây ở {Q} | bud-6 gro+9~18 rel+6 tin-2 | Nhà máy ở đây. Bản thiết kế thì không.
- Tiếp tục mua, ký hợp đồng dài hạn | bud-3 inf-2 gro-3~24 | Kho linh kiện đủ dùng hai năm. Sau đó là chuyện của sau đó.

@ds_vutru cn dr + t:congnghe y>1 bo:kc
Chương trình không gian quốc gia
Các nhà khoa học xin một cam kết 15 năm: đưa người {Q} lên quỹ đạo. Phe phản đối đếm số trường học có thể xây bằng số tiền đó.
- Cam kết 15 năm | bud-12 tr+9 gro+9~40 world+4 nd-4 | Đơn đăng ký phi hành đoàn: 61.000. Người nhỏ nhất bảy tuổi.
- Góp vốn vào chương trình của {F} | bud-5 rel+7 tr+4 | Một ghế trên con tàu của người khác, có cờ {Q}.
- Dành tiền cho trường học | bud-6 nd+4 tr-2 gro+5~30 | Một nghìn phòng học mới. Trên tường nhiều phòng có dán hình tên lửa.

@ds_quocgiasu vh lt 0 bo:vh
Một ngày lễ cho cả nước
{Q} chưa bao giờ đồng ý được với nhau về ngày quốc gia. Mỗi ngày được đề nghị là một cách kể lịch sử khác nhau. Năm nay, {A} phải chọn.
- Ngày của chiến thắng | qd+6 gi+5 tr-4 world-2 | Cuộc duyệt binh dài ba tiếng.
- Ngày của hòa giải | tin+5 tr+4 qd-4 world+2 | Hai cựu binh từng ở hai phía cùng trồng một cái cây.
- Ngày của người lao động bình thường | ld+6 dn-3 tin+2 bud-2 | Người quét đường đi đầu đoàn diễu hành, có chút ngượng ngùng.

@ds_dangcailon vh dr + y>1 bo:vh
Thế giới trao cho {Q} kỳ triển lãm toàn cầu
50 triệu lượt khách trong sáu tháng, nếu nhận lời. Cần một khu đất bằng một thị trấn, và ba năm không được trễ một ngày.
- Nhận, xây mới toàn bộ | bud-13 gro+9~12 world+6 une-4 nd-3 | Mái vòm chính nhìn thấy được từ máy bay.
-- 35 | bud-19 thn+5 tin-4 world+2 | Ngày khai mạc, sơn còn ướt và hóa đơn gấp đôi.
- Nhận, dùng lại công trình cũ | bud-5 world+4 mt+3 gro+4~12 | Khách khen nhà máy bia cũ hơn mọi tòa nhà mới.
- Từ chối | bud+1 tin+1 world-3 tr-3 | Nước khác nhận lời trong vòng một giờ.

@ds_tongthechienluoc kt lp 0 y>1 bo:kt
Kế hoạch phát triển mười năm
Bản kế hoạch dài 900 trang có một trang trống ở đầu: ưu tiên số một. Mọi ngân sách trong mười năm sẽ đi theo dòng chữ đó.
- Công nghiệp và xuất khẩu | gro+10~12 dn+6 mt-6 ld-2 | Ống khói và cần cẩu lại mọc lên trên những tấm áp phích.
- Phúc lợi và sức khỏe | bud-9 ld+6 gi+6 gro-2 | Chỉ số được theo dõi hàng đầu không còn là tăng trưởng.
- Kinh tế xanh và tri thức | bud-8 mt+9 tr+7 gro+7~30 dn-4 | Nhiều khẩu hiệu mới, và một số nghề mới chưa có tên.

@ds_cuungansach ns kh - qh<55 g:pres bo:tc
Chính phủ đóng cửa từ nửa đêm
Quốc hội không thông qua ngân sách. Từ 0 giờ, 800.000 công chức không có lương, công viên khóa cổng, hồ sơ dừng lại. Chủ tịch Quốc hội ngồi chờ ở phòng bên.
- Nhượng bộ, cắt chương trình của mình | qh+8 vc-7 bud+5 tin-1 | Ngân sách được ký lúc 23 giờ 52.
- Không nhượng bộ | vc+3 gro-5 all-4 qh-6 | Ngày thứ 19, bảo tàng quốc gia vẫn treo biển đóng cửa.
- Dùng quỹ khẩn cấp để trả lương | bud-7 ld+4 qh-4 tin+1 | Lương đến đúng ngày. Luật sư của Quốc hội cũng đến.

@ds_lienminhnhanvien ct hg 0 g:parl bo:tt
Đảng nhỏ đòi ba bộ
Không có 11 ghế của họ, chính phủ mất đa số. Họ muốn ba bộ quan trọng và một chính sách mà cử tri của {A} ghét.
- Cho ba bộ, không cho chính sách | qh+9 vc-4 thn+3 | Ba chiếc xe công mới. Chính sách kia nằm lại trong phụ lục.
- Cho chính sách, giữ các bộ | qh+8 all-4 bud-4 | Người ủng hộ cũ của {A} viết thư. Nhiều thư.
- Chấp nhận làm chính phủ thiểu số | qh-9 tin+4 vc+3 | Từ nay, mỗi đạo luật là một cuộc leo núi.

@ds_khongluongtuong ct lp 0 g:coll bo:tt
Giới hạn nhiệm kỳ của chính mình
Một nhóm trẻ trong ban lãnh đạo đề nghị giới hạn mọi chức vụ ở mười năm, kể cả ghế của {A}. Cả phòng nhìn xuống bàn.
- Ủng hộ đề nghị | tin+8 tr+6 qh-8 vc-4 | Cây bút chuyển quanh bàn rất chậm.
- Ủng hộ, trừ người đứng đầu | tin-3 qh+3 vc+4 tr-3 | Văn bản có một dấu sao. Ai cũng đọc dấu sao trước.
- Bác bỏ | qh+6 tin-4 tr-6 qd+2 | Nhóm trẻ được cử đi học ở nơi rất xa.

@ds_luatgiaodich kt qs - inf>10 bo:tc
Đóng băng giá trên cả nước
Giá tăng từng tuần. Một sắc lệnh có thể giữ nguyên giá của 200 mặt hàng ngay ngày mai. Các nhà kinh tế nói kệ hàng sẽ trống trong ba tháng.
- Ký sắc lệnh đóng băng giá | inf-18 inf+14~6 ld+6 dn-9 gro-4 | Giá đứng yên. Đến tuần thứ tám, hàng cũng không còn.
- Tăng mạnh lãi suất và cắt chi | inf-14 gro-8 une+5 bud+6 all-4 | Thuốc đắng. Nhiệt kế bắt đầu hạ.
- Tăng lương và trợ cấp theo giá | all+4 bud-10 inf+10 | Lương đuổi theo giá, giá đuổi theo lương.

@ds_dongtienchung ng qs 0 rel>60 bo:tc
Dùng chung đồng tiền với {F}
{F} đề nghị một liên minh tiền tệ. Thương mại sẽ dễ hơn nhiều, lạm phát sẽ ổn định hơn. Đổi lại, {Q} không còn tự quyết lãi suất.
- Lập lộ trình năm năm | inf-9 gro+8~18 rel+10 tin-5 gi-4 | Trẻ con vẽ thử tờ tiền mới. Người già cất đi một tờ cũ.
- Chỉ dùng chung trong thương mại | gro+4 rel+5 vc-3 | Hai loại tiền trên cùng một hóa đơn.
- Từ chối | tin+3 rel-6 gi+3 gro-2 | Khuôn mặt trên tờ tiền vẫn là của {Q}.

@ds_congdong ng cd + rel>50 bo:ng
Chuyến thăm cấp nhà nước đầu tiên sau 30 năm
Chưa {G} nào của {Q} đến {F} trong ba mươi năm. Lời mời chính thức vừa tới, kèm thảm đỏ, 21 phát đại bác và một danh sách chủ đề rất dài.
- Đi, mang theo một hiệp định lớn | rel+13 gro+6~8 vc-4 bud-3 | Bài phát biểu có một câu bằng tiếng của họ. Cả hội trường đứng dậy.
- Đi, nói thẳng về những bất đồng | rel+3 tin+5 world+3 vc-3 | Bữa tối hơi im lặng. Báo chí hai nước đều khen.
-- 30 | rel-9 world-2 tin+2 | Món tráng miệng không được mang ra.
- Mời họ đến {Q} trước | rel+5 bud-3 tin+2 vc-2 | Đoàn xe của họ lạc đường 15 phút và gặp một đám cưới.

@ds_trungphat ng kh - rel<42 bo:ng
{F} đóng băng tài sản của {Q}
Tài khoản của {Q} ở {F} vừa bị khóa sau một tranh cãi ngoại giao. Trong đó có một phần mười dự trữ quốc gia. Các nước khác chưa nói gì, và sự im lặng rất đáng chú ý.
- Đáp trả tương tự | rel-12 gro-5 tin+5 dn-5 | Hai chiếc két khóa nhau, không ai nhớ ai khóa trước.
- Nhờ {F2} đứng ra dàn xếp | relb+6 vc-4 bud+4 rel+3 | Tiền về được một nửa, cùng một món nợ ân tình.
-- 35 | relb-3 vc-4 bud-5 | Cuộc dàn xếp đổ vỡ vì một dấu phẩy.
- Kiện ra tòa quốc tế | world+4 bud-4 tin+2 bud+12~20 | Vụ kiện sẽ lâu. Các luật sư đặt phòng khách sạn dài hạn.

@ds_dongmengay ng ch + rel>65 bo:ng
Bỏ thị thực giữa hai nước
{F} đề nghị công dân hai bên được tự do đi lại, học tập và làm việc. Hàng triệu người sẽ di chuyển, theo cả hai chiều.
- Đồng ý hoàn toàn | rel+12 gro+7 tr+6 ld-5 gi-2 | Chuyến tàu đầu tiên không có ai hỏi hộ chiếu.
- Chỉ cho du lịch và học tập | rel+6 gro+3 tr+3 ld+1 | Sinh viên vui. Giới chủ tiếc.
- Chưa phải lúc | rel-6 ld+3 gi+2 tr-4 | Lời đề nghị vẫn để ngỏ, với nụ cười nhạt hơn.

@ds_viensan ng lt 0 eco<45 bo:ng
Xóa nợ cho {F}
{F} nợ {Q} một khoản lớn và không thể trả. Xóa nợ thì mất tiền thật. Không xóa thì số trên giấy vẫn đẹp, và vẫn chỉ là số trên giấy.
- Xóa toàn bộ | bud-10 rel+16 world+6 ld-3 | Trẻ em ở {F} có thêm một ngày nghỉ, mang tên {Q}.
- Đổi nợ lấy quyền khai thác {FX} | bud+3 rel-5 gro+5~12 world-3 | Một hợp đồng rất có lợi, và rất dễ bị nhớ.
- Giãn nợ 20 năm | bud-4 rel+6 vc-1 | Bài toán được gửi cho {A} của hai mươi năm sau.

@ds_dongbien mt lp 0 t:bien bo:mt
Biến một phần ba vùng biển thành khu bảo tồn
Bản đồ khoanh một vùng lớn bằng nửa diện tích đất liền. Trong đó có cá, có dầu và có 200.000 người sống nhờ biển.
- Bảo tồn toàn bộ | mt+13 world+6 nd-6 bud-6 tr+5 | Vùng biển lớn nhất trên bản đồ không có dấu vết của lưới.
- Bảo tồn một nửa, đền bù cho ngư dân | mt+7 bud-5 nd-1 world+2 | Ngư dân được thuê làm người gác biển.
- Ưu tiên khai thác | gro+8 bud+6 mt-10 tr-5 | Giàn khoan đầu tiên sáng đèn giữa biển.

@ds_rungvacao mt qs - t:rung bo:mt
Đóng cửa rừng tự nhiên
Một nửa số rừng nguyên sinh đã mất trong 30 năm. Lệnh đóng cửa rừng sẽ chặn phần còn lại, cùng với việc làm của cả một vùng.
- Đóng cửa rừng từ hôm nay | mt+12 nd-7 une+4 world+5 | Tiếng cưa im bặt. Tiếng cãi nhau thì chưa.
- Trả tiền cho dân giữ rừng | bud-9 mt+8 nd+5 | Người từng đốn cây giỏi nhất trở thành người gác rừng giỏi nhất.
-- 25 | bud-9 thn+5 mt+2 tin-2 | Có những cánh rừng được trả tiền chỉ tồn tại trên giấy.
- Trồng rừng thương mại thay thế | gro+5~18 mt+2 nd+3 tr-3 | Hàng cây thẳng tắp. Chim chóc có ý kiến khác.

@ds_dongdat_taithiet mt dr - t:dongdat bo:tl
Tái thiết cả một vùng
Thảm họa năm ngoái để lại 300.000 người sống trong nhà tạm. Dựng lại như cũ, dựng lại khác đi, hay dời đi nơi khác: quyết định này sẽ đứng đó một trăm năm.
- Xây lại thành phố mẫu chống thiên tai | bud-15 gro+9~24 tin+5 nd+4 | Kiến trúc sư từ nhiều nước đến xem. Người dân xem xem bếp ở đâu.
- Xây lại nhanh, như cũ | bud-8 nd+5 tin+1 | Trước mùa đông, ai cũng có mái nhà. Trên đúng đường đứt gãy đó.
- Phát tiền, để mỗi gia đình tự chọn nơi ở | bud-10 nd+2 tl+3 dn+2 | Một nửa ở lại. Một nửa gửi bưu thiếp về.

@ds_quansuhoa an nh - qd<48 bo:qp
Tổng tham mưu trưởng xin gặp riêng
Ông nói quân đội mệt mỏi vì thiếu lương, và "không thể bảo đảm tinh thần của các đơn vị ở Thủ đô". Câu nói rất lịch sự. Không ai trong phòng hiểu sai.
- Tăng ngân sách quân đội | bud-11 qd+14 tin-3 | Ông chào rất chuẩn. Cánh cửa khép lại rất nhẹ.
- Thay ông ngay trong ngày | qd-6 tin+4 vc-6 qd+9~6 | Người kế nhiệm tuyên thệ lúc sáu giờ chiều. Điện thoại của {A} để trên bàn cả đêm.
-- 40 | qd-14 tin-4 vc-6 | Ba vị tư lệnh đến dự lễ chia tay, và đứng sát nhau.
- Đến nói chuyện trực tiếp với các đơn vị | qd+6 vc-5 gi-1 | {A} ăn cơm lính. Cơm không ngon. Cuộc nói chuyện thì tốt.

@ds_niemtinsup ct tt - tin<38 bo:tt
Cả nước không còn tin lời chính phủ
Một khảo sát cho thấy ba phần tư người dân tin rằng mọi con số chính thức đều bị sửa. Kể cả những con số đúng.
- Mở toàn bộ sổ sách chi tiêu công | tin+9 thn-5 vc-6 qh-4 | Một cậu sinh viên tìm ra lỗi ở dòng 40.112. {A} cảm ơn cậu ấy.
- Mời kiểm toán quốc tế | tin+5 bud-3 world+3 gi-2 | Báo cáo viết: "phần lớn là đúng". Nhiều người chỉ nhớ chữ "phần lớn".
- Xin lỗi trên truyền hình | tin+4 vc-5 all+2 qd-2 | Bốn phút, không có giấy. Có người tắt máy, có người bật to lên.

@ds_daituongtrinh vh cd 0 gi<50 bo:ld
Cam kết với những người đã xây dựng đất nước
Thế hệ già nhất nói họ bị bỏ quên. Đại diện của họ mang đến một yêu cầu: luật bảo đảm không ai trên 70 tuổi sống dưới mức nghèo.
- Ký thành luật | bud-11 gi+11 tr-4 tin+2 | Một cụ ông đọc lại điều luật ba lần, bằng kính lúp.
- Bảo đảm cho người trên 80 tuổi trước | bud-5 gi+4 tr-1 | Những người 79 tuổi bắt đầu đếm ngày.
- Nói thật rằng ngân sách không đủ | gi-6 tin+2 tr+2 | Phòng họp im lặng. Có người gật đầu, vì ít nhất đó là sự thật.
`);
})(typeof window !== 'undefined' ? window : globalThis);
