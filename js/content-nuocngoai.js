// Tình huống đối ngoại. {F}, {F2} là hai trong các nước còn lại, chọn theo quan hệ, kinh tế, tính cách, đặc điểm.
// Không gán tội ác hay xâm lược cho nước có tên.
(function (root) {
root.WLS.addContent(String.raw`
@ng_thue ng dp - rel<52
{F} áp thuế lên {X}
Từ tháng tới, {X} của {Q} vào {F} chịu thuế 25%. Lý do chính thức: {C}. {L}, vốn {PER}, nói "chuyện làm ăn, không có gì riêng tư".
C: bảo hộ việc làm trong nước; nghi ngờ bán phá giá; sức ép trước bầu cử
- Đáp trả đúng bằng ấy | rel-9 dn-3 tin+3 inf+3 gro-3 | Hai danh sách thuế, dài bằng nhau đến từng dòng.
- Đàm phán, nhượng một mặt hàng | rel+5 nd-4 gro+2 vc-2 | Đổi một cánh cửa hẹp lấy một cánh cửa rộng.
-- 30 | rel-3 gro-4 | Họ nhận nhượng bộ rồi vẫn giữ thuế.
- Tìm thị trường khác | gro-4 gro+5~8 dn+2 | Tàu hàng đổi hướng.

@ng_hiepdinh ng dp + rel>55
{F} đề nghị hiệp định thương mại
{F} muốn mua {X} và bán {FX}. Bản thảo dài 800 trang. Điều khoản gai góc nhất: {C}.
C: mở cửa thị trường nông sản; tòa trọng tài ngoài nước; công nhận bằng cấp của nhau
- Ký | gro+7 dn+5 nd-5 rel+9 | Hai cây bút, một cái bắt tay, rất nhiều container.
- Ký sau khi loại điều khoản gai góc | gro+4 rel+4 vc-4 | 790 trang.
-- 30 | rel-6 vc-4 | {F} nói: cả gói, hoặc không gì cả.
- Từ chối | nd+5 rel-8 dn-4 | Bản thảo thành tài liệu cho sinh viên luật.

@ng_cangthang ng hg - rr<42
{F} và {F2} cùng gọi cho {A}
Hai bên đang trả đũa nhau vì {C}. Cả hai đều nói: "Bạn bè thì phải chọn bên."
C: quyền đánh cá; một vụ kiện thương mại; một chuyến bay bị từ chối hạ cánh; một cuộc thi sắc đẹp
- Đứng về phía {F} | rel+12 relb-14 | {F2} cho nhân viên đại sứ quán về nước nghỉ phép dài hạn.
- Đứng về phía {F2} | rel-14 relb+12 | {F} hủy một đơn hàng {X}.
- Đề nghị làm trung gian | vc-4 rel+5 relb+5 world+2 >ng_hoadam@3 | Cả hai miễn cưỡng đồng ý. Địa điểm: {Q}.

@ng_hoadam ng dp 0 q
Bàn tròn ở {Q}
Phái đoàn {F} và {F2} ngồi hai đầu bàn, đều đòi ghế quay ra cửa. Phiên dịch xin nghỉ giải lao lần thứ tư.
- Nhốt hai trưởng đoàn cùng một ấm trà | rel+7 relb+7 world+4 tin+4 | Bốn tiếng sau, có tiếng cười.
-- 35 | rel-4 relb-4 vc-3 | Bốn tiếng sau, có tiếng vỡ.
- Đưa bản thỏa hiệp của mình | rel+4 relb+4 world+2 vc-3 | Cả hai cùng sửa một dòng. Đó là dấu hiệu tốt.
- Dừng sớm để khỏi mang tiếng | rel-2 relb-2 world-1 | Thông cáo chung có một câu: "Trao đổi thẳng thắn."

@ng_congdan ng dt - rel<60
Một công dân {Q} bị giữ ở {F}
Một [kỹ sư/blogger du lịch/nữ sinh viên] bị tạm giữ ở {F} vì {C}. Gia đình đứng trước cổng bộ Ngoại giao với tấm ảnh.
C: giấy tờ quá hạn; chụp ảnh nơi cấm; một hiểu lầm về hành lý
- Gọi thẳng cho {L} | vc-4 tin+4 rel+2 ld+2 | Người ấy về kịp sinh nhật con gái.
-- 30 | vc-4 rel-4 tin-2 | Cuộc gọi lạnh hơn dự kiến.
- Làm việc kín qua đại sứ quán | tin-1 rel+2 | Sáu tuần. Không ồn ào. Về đến nhà.
- Công khai gây sức ép | rel-11 tin+3 all+1 | {F} nói rằng họ không thích đọc tin về mình.

@ng_tinan ng lt - border stab<48
Dòng người từ {F}
Bất ổn ở {F} đẩy hàng vạn người đến biên giới {Q}. Đêm nay trời mưa. Có rất nhiều trẻ em.
- Mở cửa, dựng trại | bud-7 world+5 rel+6 gi-4 tr+4 #nhap_cu | Người dân quanh vùng mang chăn đến trước cả quân đội.
- Nhận trẻ em và người bệnh | bud-3 world+1 tin+1 | Những cái ôm chia tay ở hàng rào.
- Đóng biên giới | world-6 tr-5 gi+4 qd+2 | Hàng rào không ngăn được ảnh chụp.

@ng_vien ng qs - eco<38
{F} cầu cứu
Kinh tế {F} đang rơi tự do. {L} gọi lúc nửa đêm, không qua phiên dịch: "Tôi cần tiền trả lương bác sĩ tháng này."
- Cho vay lớn | bud-9 rel+20 world+2 >ng_tranon@14 | Đầu dây bên kia im lặng một lúc lâu rồi nói cảm ơn.
- Gửi thuốc và lương thực | bud-4 rel+10 nd+2 | Những thùng hàng có chữ viết tay của học sinh {Q}.
- Tiếc là không thể | rel-10 | "Tôi hiểu," {L} nói, theo cách cho thấy sẽ không quên.

@ng_tranon ng ch + q
{F} trả ơn
Hơn một năm sau khoản vay lúc nửa đêm, {F} đã đứng dậy. {L} bay sang, không báo trước, mang theo séc và một câu hỏi: "Giờ {Q} cần gì?"
- Nhận tiền và lãi | bud+14 rel+3 | Đúng hẹn đến từng ngày.
- Xóa nợ, đổi lấy liên minh lâu dài | rel+25 world+4 gro+5 | Không có hợp đồng nào bền hơn.
- Xin ưu tiên mua {FX} giá tốt | gro+6 inf-6 rel+5 | Những chuyến tàu đầu tiên đến trong tuần.

@ng_nghiathu ng tt - rel<55
Câu nói lỡ miệng về {F}
Micro chưa tắt. {A} đã gọi {F} là "{C}". Ba mươi giây, hai mươi triệu lượt nghe.
C: một nước chuyên đến muộn; bãi đỗ xe của thế giới; đối tác hay quên lời hứa
- Xin lỗi bằng tiếng của họ | rel+7 tin+3 vc-2 | Phát âm tệ. Tấm lòng được ghi nhận.
- Nói đó là câu đùa | rel-8 tr+1 | {F} không cười.
- Đổ cho kỹ thuật viên âm thanh | rel-10 tin-6 | Anh ấy có bản ghi gốc.

@ng_daisu ng nh 0
Ghế đại sứ tại {F}
{F} là đối tác {PER}. Ba ứng viên: nhà ngoại giao già, nhà tài trợ tranh cử, và một đầu bếp nổi tiếng ở đó hơn cả {A}.
- Nhà ngoại giao già | rel+7 tin+2 | Ông biết tên con của mọi vụ trưởng bên đó.
- Nhà tài trợ | vc+7 thn+4 rel-5 | Ông ấy đến nơi và hỏi sân golf ở đâu.
- Đầu bếp | rel+13 all+1 | Hiệp định thủy sản được ký trong bếp.
-- 30 | rel-6 tin-3 | Món khai vị là con vật thiêng của {F}.

@ng_hoinghi ng cd +
Ghế trống ở hội nghị thượng đỉnh
Hơn hai mươi nguyên thủ, một tấm ảnh chung. Ban tổ chức hỏi {A} muốn đứng cạnh ai, và muốn dành 15 phút riêng cho ai.
- 15 phút với {F} | rel+11 bud-1 | Mười lăm phút thành một giờ.
- Phát biểu về các nước nghèo | world+3 tr+3 bud-2 | Một nửa phòng họp đặt điện thoại xuống.
- Kéo {F} và {F2} ra hành lang | rel+5 relb+5 vc-2 | Những chuyện thật luôn xảy ra ở hành lang.

@ng_dangcai ng ch +
Đến lượt {Q} đăng cai hội nghị thượng đỉnh
Năm nay {Q} là chủ nhà. Phải chọn một chủ đề để cả thế giới nhắc đến.
- Nợ của các nước nghèo | world+4 bud-5 ld+2 | Một tuyên bố chung có con số cụ thể. Hiếm thấy.
- Khí hậu | mt+4 world+3 bud-5 tr+5 dn-2 | Hội nghị không dùng một chai nhựa nào.
- Thương mại | gro+7 dn+6 bud-5 | Mười một thỏa thuận ký trong ba ngày.

@ng_bien ng kh - near t:bien ft:bien
Hai con tàu cá, một tấm lưới
Tàu cá {Q} và {F} va nhau trong sương. Một ngư dân mất tích. Cả hai thuyền trưởng đều nói mình đã bấm còi.
- Cùng tìm người trước đã | rel+9 tin+4 nd+4 | Tàu {F} tìm thấy anh ấy, còn sống, bám vào phao của họ.
-- 25 | rel+2 nd-3 | Hai hạm đội tìm suốt sáu ngày. Biển không trả lại.
- Cử tàu tuần tra ra giữ hiện trường | qd+5 rel-11 nd+3 | Những đèn pha nhìn nhau qua sương.
- Lập đường dây nóng nghề cá | rel+7 bud-1 nd+2 | Một số điện thoại, hai thứ tiếng, trực 24 giờ.

@ng_songchung ng hg - border
Con đập ở thượng nguồn
{F} xây đập trên con sông chảy sang {Q}. Nông dân ở hạ lưu thấy nước rút trước khi thấy công văn.
- Đề nghị cùng vận hành đập | rel+7 nd+4 bud-4 inf-2 | Hai kỹ sư cùng giữ một chiếc chìa khóa.
-- 30 | rel-3 nd-4 | {F} trả lời rằng đập là chuyện nội bộ.
- Đưa ra tòa quốc tế | rel-9 tin+3 vc-3 | Phiên xử đầu tiên vào năm sau.
- Xây hồ trữ nước của mình | bud-7 nd+3 rel+1 | Đắt, và không phải cảm ơn ai.

@ng_khoihang ng dp - K_x
{F} ngừng bán {FK}... cho đến khi có điều kiện mới
Nguồn hàng mà {Q} cần nhất là {K}, và {F} đang nắm phần lớn. {L} muốn đổi lấy {C}.
C: phiếu bầu ở tổ chức quốc tế; giảm thuế cho hàng của họ; quyền hạ cánh cho hãng bay của họ
- Đồng ý đổi | rel+8 tin-3 inf-4 | Hàng về. Ai cũng biết vì sao.
- Mua giá cao từ {F2} | bud-6 relb+9 rel-5 inf+3 | {F2} rất vui được giúp, với giá thị trường cộng thêm một chút.
- Tự sản xuất | bud-7 gro+6~12 inf+6 ld+3 | Năm đầu tốn kém. Những năm sau thì không cần hỏi ai.

@ng_giandiep ng dt -
Máy nghe lén trong quà tặng
Chiếc đồng hồ cổ trong phòng họp có gắn thiết bị lạ. Nó được tặng trong một hội nghị thượng đỉnh, không ai nhớ ai tặng. Đoàn {F} sắp đến thăm.
- Lặng lẽ thay đồng hồ | qd+2 rel+2 | Chiếc mới chạy chậm bốn phút và không nghe ai cả.
- Cho nó nghe toàn chuyện bịa | tin+1 qd+4 | Một tháng sau, ba tờ báo nước ngoài đăng tin {A} nuôi hổ.
- Công bố ầm ĩ | world-4 tin+3 rel-5 | Mọi nước đều nói rất sốc. Giống nhau đến từng chữ.

@ng_tapchung ng qs 0 rel>58
{F} mời tập trận cứu hộ chung
{F} muốn diễn tập cứu nạn trên vùng {P}. {F2} thì gọi điện hỏi "có ý gì".
- Tham gia | rel+10 relb-8 qd+5 bud-2 | Hai đội cứu cùng một hình nộm, theo hai cách.
- Mời cả {F2} | rel+3 relb+8 vc-3 world+2 | Hình nộm chưa bao giờ được cứu nhiều đến thế.
- Từ chối | rel-7 relb+3 | {F} nói họ hiểu.

@ng_hocsinh ng ch + rel>48
Một nghìn học bổng từ {F}
{F} tặng học bổng cho sinh viên {Q}. Hào phóng. Các giáo sư lo rằng người giỏi nhất sẽ không về.
- Nhận, kèm quỹ đón người về | bud-2 tr+7 rel+6 gro+4~18 | Thư từ gửi về kể về tuyết, về nhớ nhà, về ý tưởng.
- Đề nghị trao đổi hai chiều | rel+9 tr+5 bud-2 | Sinh viên {F} học được cách mặc cả ở chợ.
- Từ chối | tr-7 rel-5 gi+1 | Một nghìn lá thư báo tin được rút lại.

@ng_congnghe ng qs 0 ft:congnghe
Mạng viễn thông của {F}
{F} chào hệ thống mạng tốt nhất, giá rẻ nhất. Cơ quan an ninh nói: "Rẻ là vì có thứ khác."
- Mua | gro+8 bud-3 rel+9 qd-6 | Điện thoại nhanh gấp mười. Không ai chứng minh được gì.
- Mua của {F2}, đắt gấp đôi | gro+6 bud-8 relb+8 rel-8 | Cũng nhanh. Cũng không ai chứng minh được gì.
- Để các công ty trong nước thử | bud-5 gro+5~12 tr+4 rel-3 | Chậm hai năm. Kỹ sư trẻ làm việc như lên đồng.

@ng_muamo ng dp - t:tainguyen
{F} muốn mua mỏ của {Q}
Công ty nhà nước của {F} trả giá gấp rưỡi cho mỏ lớn nhất ở {P}. Nghị sĩ nói bán nước. Kế toán nói bán đắt.
- Bán | bud+15 tin-7 rel+9 ld-4 | Tấm séc lớn đến mức phải đếm số không hai lần.
- Cho thuê 20 năm, giữ quyền kiểm soát | bud+7 rel+4 tin-1 | Hợp đồng có một trang dành riêng cho chữ "nhưng".
- Không bán | tin+5 rel-6 qd+2 | {L} hỏi: "Giá bao nhiêu thì bán?" Không có con số.

@ng_suythoai ng kh - eco<40
Cơn cảm lạnh từ {F}
Thị trường {F} sụp, kéo theo đơn hàng {X} của {Q} bị hủy hàng loạt. Cảng đầy container không người nhận.
- Gói cứu doanh nghiệp xuất khẩu | bud-9 dn+6 ld+4 | Nhà máy giữ được ca sáng.
- Tìm khách mới ở {F2} | gro-4 relb+6 gro+5~5 | {F2} mặc cả rất giỏi, nhưng trả tiền đúng hẹn.
- Chịu đựng | gro-11 une+6 ld-5 | Những chiếc container được dùng làm quán cà phê.

@ng_bungno ng ch + eco>66
{F} đang khát hàng
Kinh tế {F} bùng nổ. Họ cần {FK} và cần cả người. Bảng tuyển dụng ở {F} trả gấp đôi lương {Q}.
- Đẩy mạnh xuất khẩu sang {F} | gro+7 dn+5 rel+4 inf+2 | Cảng làm việc cả đêm.
- Ký hợp đồng lao động có bảo vệ | une-5 ld+5 rel+5 tr+2 | Những chuyến bay đầy ắp, kèm số điện thoại đại sứ quán.
- Giữ người ở lại bằng lương cao hơn | bud-5 tr+5 inf+4 ld+4 | Một y tá xé vé máy bay.

@ng_cungran ng dp - p:cungran rel<50
Tối hậu thư lịch sự
{L} gửi công hàm: {Q} có 30 ngày để {C}, nếu không {F} sẽ "xem xét lại mọi quan hệ". Chữ ký rất to.
C: gỡ một quy định về nhãn hàng; trả lại một bức tranh cổ; hủy chuyến thăm của một nhà thơ
- Làm theo | rel+8 tin-6 vc-4 | {F} cảm ơn và gửi công hàm thứ hai.
- Trả lời bằng sự im lặng | tin+3 rel-7 qd+2 | Ngày thứ 31, không có gì xảy ra.
-- 35 | rel-13 gro-5 | Ngày thứ 31, mọi quan hệ được xem xét lại.
- Mời {L} đến ăn tối | rel+7 vc-4 bud-1 | Đến món tráng miệng thì chữ ký nhỏ lại.

@ng_thamvong ng qs 0 p:thamvong
Giấc mơ lớn của {F}
{L} đề xuất một khối mới: chung tiền tệ, chung thị trường, trụ sở tất nhiên ở {F}.
- Tham gia từ đầu | gro+9 rel+15 tin-4 qd-3 relb-7 | {Q} có một ghế trong phòng họp rất đẹp của người khác.
- Làm quan sát viên | rel+3 gro+2 | Ngồi hàng hai, nghe hết, không ký gì.
- Đề xuất khối khác cùng {F2} | rel-12 relb+13 gro+4 vc-5 | Hai khối, hai lá cờ, cùng một nhà thầu in.

@ng_thantrong ng cd 0 p:thantrong
Ba năm đàm phán với {F}
{F} chưa từng nói không. Họ nói "thú vị". Cuộc họp thứ 17 về {C} bắt đầu lúc 9 giờ.
C: miễn thị thực; công nhận bằng lái; nhập khẩu trái cây tươi
- Tiếp tục kiên nhẫn | rel+6 vc-2 | Lần này họ nói "rất thú vị".
- Đến tận nơi, không mang giấy tờ | rel+12 bud-1 | Hai bên đi dạo quanh hồ. Cuộc họp 18 chỉ mất 10 phút.
-- 30 | rel-2 bud-1 | Hồ rất đẹp.
- Đặt hạn chót | rel-9 tin+2 | Họ nói "đáng tiếc". Họ chưa từng dùng từ đó.

@ng_thanthien ng ch + p:thanthien
{F} tặng {Q} một món quà khó xử
Để mừng tình hữu nghị, {F} gửi sang [hai con gấu con/một bức tượng cao 30 mét/một dàn nhạc 120 người ở lại một tháng].
- Đón nhận nồng nhiệt | rel+12 all+2 bud-2 | Cả nước học cách chăm sóc món quà.
- Tặng lại một món còn khó xử hơn | rel+9 tr+3 bud-1 | {L} cười đến mức phải ngồi xuống.
- Khéo léo từ chối | rel-8 | Không có cách khéo léo nào cả.

@ng_thucdung ng dp 0 p:thucdung
{F} vào thẳng vấn đề
{L} gửi bảng tính thay cho thư: {F} được gì, {Q} được gì. Cột của họ dài hơn hai dòng.
- Ký theo bảng | gro+5 rel+7 dn+2 | Cuộc họp thượng đỉnh ngắn nhất năm: 22 phút.
- Gửi lại bảng đã sửa | gro+7 rel+3 vc-2 | Họ sửa lại một ô, rồi đồng ý.
-- 25 | rel-5 | Họ xóa tệp.
- Nói rằng tình bạn không phải bảng tính | rel-4 tin+2 | {L} hỏi tình bạn nằm ở cột nào.

@ng_khachdl ng tt + t:dulich
Du khách {F} tràn ngập {P}
Một bộ phim của {F} quay ở {P} và giờ mỗi ngày có 20.000 người đến chụp đúng một góc phố.
- Phí tham quan, dùng để giữ phố | bud+4 gi+2 rel-1 tl+2 | Hàng ngắn lại. Vỉa hè được lát lại.
- Đón thật nhiều hơn nữa | gro+7 dn+5 gi-5 mt-3 rel+5 | Cụ bà ở góc phố bán nước chanh giá sân bay.
- Giới hạn số khách | gi+5 dn-4 rel-3 mt+3 | Người dân lấy lại được ghế đá.

@ng_thucpham ng dt - ft:nongnghiep
Lô thực phẩm từ {F}
Ba mươi trẻ em nhập viện sau khi ăn hàng nhập từ {F}. Nguyên nhân có thể ở nơi sản xuất, trên tàu, hoặc ở kho trong nước.
- Cấm nhập ngay | tl+4 rel-10 inf+4 | Kệ hàng trống trong một giờ.
- Cùng {F} điều tra | rel+5 tin+3 gi-1 | Lỗi ở kho lạnh trong nước. Không ai phải xin lỗi sai người.
- Chỉ thu hồi lô đó | tl-2 rel+2 | Đúng quy trình, lạnh lùng và đầy đủ.

@ng_nangluong ng dp 0 ft:tainguyen
{F} mời góp vốn mỏ khí
{F} cần tiền và kỹ sư, {Q} cần năng lượng rẻ. Các nhà môi trường của cả hai nước đã lập chung một nhóm chat.
- Góp vốn | bud-7 inf-9~6 gro+5~6 rel+9 mt-4 | Đường ống dài 900 cây số và một cái bắt tay dài 900 ngày.
-- 25 | bud-9 rel-3 | Mỏ có ít khí hơn trong bản thuyết trình.
- Mua dài hạn, không góp vốn | inf-4 rel+4 | Giá cố định mười năm. Ngủ ngon mười năm.
- Cùng {F} làm điện gió thay thế | bud-6 mt+7 tr+4 rel+5 | Nhóm chat đổi tên thành "Không thể tin được".

@ng_tranh ng lt 0
Bức tranh thuộc về ai?
Bảo tàng ở {P} treo một kiệt tác mà {F} nói bị mang đi 150 năm trước. Giấy tờ ủng hộ cả hai bên.
- Trả lại | rel+16 world+3 gi-4 tin+1 | Người dân {F} xếp hàng qua đêm để nhìn nó một phút.
- Luân phiên mỗi nước 5 năm | rel+9 vc-1 | Bức tranh giờ có hộ chiếu.
- Giữ | rel-10 gi+3 | Số khách đến xem tăng gấp ba.

@ng_dichbenh ng kh - stab<55
Dịch bệnh bùng ở {F}
{F} có dịch lạ. Hàng nghìn người {Q} đang ở đó. Các hãng bay hỏi có bay tiếp không.
- Đóng đường bay, đón công dân về cách ly | bud-4 tin+4 rel-5 gi+4 | Chuyến cuối hạ cánh lúc 2 giờ sáng, đầy kín.
- Gửi đội y tế sang giúp | bud-3 rel+14 world+3 gi+1 | Hai mươi bác sĩ tình nguyện. Cả hai mươi đều về.
-- 25 | bud-3 rel+14 tin-2 gi-5 | Mười chín người về. Dịch về theo.
- Vẫn bay bình thường | dn+3 gi-6 tin-3 >yt_lansong2@2 | Kinh doanh vẫn diễn ra như thường lệ, trong hai tuần.

@ng_phongtoa ng lp - rel>45 rr<45
{F} kêu gọi trừng phạt {F2}
{F} muốn mọi nước cùng cắt thương mại với {F2} vì một tranh chấp thương mại kéo dài. {Q} bán cho cả hai.
- Tham gia | rel+11 relb-18 gro-6 | {F2} gạch tên {Q} khỏi danh bạ.
- Bỏ phiếu trắng | rel-4 relb-2 | Không ai giận nhiều. Không ai cảm ơn.
- Phản đối, nói trừng phạt chỉ hại dân thường | rel-10 relb+12 world+1 tin+2 | Bài phát biểu được {F2} in vào sách giáo khoa.

@ng_thethao ng tt 0 rel<60
Trận đấu với {F}
Trận {Q} gặp {F} tối nay. Hai bên đã thua kiện nhau ở hai tòa. {L} cá với {A}: đội thua thì nguyên thủ mặc áo đội thắng.
- Nhận cược | all+3 rel+5 tr+3 | {Q} thắng. {L} mặc áo rất vừa.
-- 45 | rel+8 tr+2 all-1 | {Q} thua. Ảnh {A} mặc áo {F} có mặt khắp nơi.
- Tăng an ninh, không cược | bud-1 gi+1 | Trận đấu an toàn và chán.
- Tẩy chay | rel-13 tr-6 | Đội {F} đá với khung thành trống.

@ng_cuuho ng ch + t:dongdat
{F} gửi đội cứu hộ trước khi {Q} kịp hỏi
Sau dư chấn ở {P}, máy bay của {F} đã ở trên không. Quân đội hỏi: có cho hạ cánh xuống căn cứ không?
- Cho hạ cánh | rel+14 tin+4 qd-3 nd+3 | Họ làm việc 50 giờ rồi ngủ trên đống áo phao.
- Cho hạ cánh ở sân bay dân sự | rel+8 nd+1 | Chậm bốn tiếng. Vẫn kịp.
- Cảm ơn nhưng không | rel-8 qd+4 nd-5 | Máy bay quay đầu. Ai cũng thấy trên bản đồ bay.

@ng_anninhmang ng dp - ft:congnghe
Hacker ẩn sau máy chủ ở {F}
Vụ lấy cắp dữ liệu thuế của {Q} đi qua máy chủ đặt ở {F}. {F} nói máy chủ bị thuê bởi người không rõ danh tính.
- Đề nghị điều tra chung | rel+7 tin+3 qd+1 | Hai đội kỹ thuật tìm ra một thiếu niên và một tầng hầm, ở nước thứ ba.
- Triệu đại sứ {F} | rel-9 tin+2 qd+3 | Đại sứ mang theo tập hồ sơ dày hơn dự kiến.
- Tự xử lý trong im lặng | bud-3 qd+3 | Máy chủ đó hỏng ổ cứng. Thật trùng hợp.

@ng_nokinhte ng qs - deal rel<48
Hiệp định với {F} đang phản tác dụng
Hàng {F} tràn vào theo hiệp định đã ký. Xưởng ở {P} đóng cửa hàng loạt. Nhưng người tiêu dùng thì thích giá rẻ.
- Đàm phán lại | rel-4 ld+5 dn+1 vc-3 | Thêm một phụ lục, bớt một chút giận dữ.
- Trợ cấp các xưởng chuyển nghề | bud-6 ld+6 gro+3~8 | Xưởng giày nay làm nệm cho xe điện.
- Giữ nguyên, giá rẻ là tốt | inf-5 ld-7 une+4 rel+4 | Kệ hàng đầy. Cổng xưởng đóng.

@ng_kieubao ng hg 0
Người gốc {F} ở {Q}
Cộng đồng gốc {F} ở {P} bị kỳ thị sau một tin đồn. Cửa kính bị đập. {L} gọi điện "bày tỏ quan tâm".
- Đến ăn trưa ở quán của họ | tin+4 rel+9 tr+3 | Món đó nay bán hết mỗi trưa.
- Bắt người đập phá | tin+3 rel+5 gi-1 | Hai thiếu niên và một người nên biết nghĩ hơn.
- Kêu gọi các bên bình tĩnh | rel-7 tin-3 | Các bên vốn dĩ chỉ có một bên.

@ng_doitac ng ch + rel>72
{F} đề nghị kết nghĩa
Quan hệ chưa bao giờ tốt thế. {L} đề nghị một hiệp ước lâu dài: giúp nhau khi khó, kể cả khi bất tiện.
- Ký hiệp ước | rel+12 tin+3 gro+5 qd+2 relb-4 | {F2} gửi lời chúc mừng, hơi ngắn.
- Ký phần kinh tế thôi | gro+5 rel+3 | Nửa cái ôm.
- Giữ như hiện tại | rel-5 | "Như hiện tại" bỗng thấy lạnh hơn một chút.

@ng_bauban ng tt 0 stab<60 fnot:vn,cn
Bầu cử ở {F} và một cuộc gọi
Cả hai ứng viên ở {F} đều xin một tấm ảnh chung với {A}. Một người sẽ thắng.
- Chụp với cả hai | rel+3 vc-2 | Hai bức ảnh, cùng một nụ cười.
- Đặt cược vào một người | rel+16 | Người ấy thắng, và nhớ ai đã đến sớm.
-- 50 | rel-16 world-1 | Người kia thắng, và cũng nhớ.
- Không chụp với ai | rel+1 tin+1 | Thông cáo: "Chúng tôi tôn trọng lựa chọn của người dân {F}."

@ng_vesinhvutru ng ch + ft:congnghe rel>50
Ghế trống trên tàu vũ trụ của {F}
{F} mời một người {Q} bay cùng. Ba ứng viên: một phi công, một giáo viên vật lý, một nông dân thắng xổ số tuyển chọn.
- Phi công | qd+5 rel+6 bud-3 | Chuyến bay hoàn hảo, câu trả lời phỏng vấn cũng vậy.
- Cô giáo | tr+8 rel+6 bud-3 all+1 | Bài giảng từ quỹ đạo, 11 triệu học sinh vào lớp.
- Bác nông dân | nd+8 all+3 rel+6 bud-3 | "Nhìn từ đây thì ruộng ai cũng giống nhau."

@ng_racthai ng hg - ft:dothi
Ba trăm container rác
Cảng {P} mở các container ghi "nhựa tái chế" từ {F}. Bên trong là rác sinh hoạt. Cả công ty {Q} nhập về cũng có phần.
- Gửi trả lại | rel-7 tr+6 mt+4 tin+3 | Con tàu quay về với lá cờ của trẻ em vẽ.
- Cùng {F} truy công ty hai nước | rel+4 thn-4 dn-2 mt+2 | Hai giám đốc, hai quốc tịch, cùng một dãy ghế bị cáo.
- Xử lý tại chỗ, tính phí {F} | bud+3 mt-6 nd-4 | Khói có màu lạ.

@ng_quan ng qs - qd<50
{F} đề nghị huấn luyện quân đội {Q}
Trong lúc quân đội bất mãn, {F} chào gói huấn luyện và trang bị miễn phí. Tướng lĩnh rất muốn. Bộ Ngoại giao thì ho khẽ.
- Nhận | qd+11 rel+9 tin-3 relb-7 | Doanh trại có xe mới và vài giáo viên nói giọng lạ.
- Tự chi tiền, không nhờ ai | bud-7 qd+8 | Xe cũ hơn, nhưng là của mình.
- Từ chối cả hai | qd-6 rel-4 bud+1 | Tiếng ho khẽ chuyển sang phía các tướng.

@ng_luongthuc ng dp - inf>7
Tàu lúa mì của {F}
Giá lương thực ở {Q} nóng lên. {F} có một tàu hàng đang trên biển. {F2} cũng đang gọi cho thuyền trưởng.
- Trả giá cao nhất | bud-6 inf-11 rel+3 relb-5 ld+3 | Con tàu đổi hướng lúc nửa đêm.
- Đổi bằng {X} | inf-8 rel+5 dn-2 | Một cuộc trao đổi mà ông cha hẳn sẽ hiểu ngay.
- Chia đôi với {F2} | inf-5 relb+9 rel+3 tin+2 | Hai cảng, một con tàu, hai lần vỗ tay.

@ng_cuuvan ng dp - debt>95
Chủ nợ lớn nhất là {F}
{F} đang giữ phần lớn nợ của {Q}. {L}, {PER}, nói rất nhẹ nhàng rằng họ có thể bán hết vào sáng thứ Hai.
- Cho {F} thuê cảng ở {P} 30 năm | bud+18 tin-8 rel+9 qd-5 | Lá cờ ở cổng cảng không đổi. Ổ khóa thì có.
- Bán nợ sang cho {F2} | relb+6 rel-7 bud-3 tin+1 | Đổi chủ nợ. Vẫn là nợ.
- Cam kết cắt chi tiêu | bud+7 ld-6 gi-5 rel+4 dn+3 | Thứ Hai trôi qua bình thường. Thứ Ba có biểu tình.
`.replace(' K_x', '').replace('{F} ngừng bán {FK}... cho đến khi có điều kiện mới', '{F} khóa van {K}'));
})(typeof window !== 'undefined' ? window : globalThis);
