// Tình huống trong nước, dùng chung cho mọi quốc gia. Cú pháp: docs/07-he-thong-tinh-huong.md
(function (root) {
root.WLS.addContent(String.raw`
@kt_nganhang kt kh -
[Ngân hàng lớn cạn tiền mặt/Hàng người dài trước cửa ngân hàng]
Một ngân hàng có hàng triệu khách gửi tiền ở {P} sắp không trả nổi. Nguyên nhân là {C}. Thống đốc nói: "Sáng thứ Hai, nếu không có tuyên bố nào, người ta sẽ rút sạch."
C: cho vay bất động sản quá tay; một tin đồn lan trên mạng; ban điều hành giấu nợ xấu nhiều năm
- Bảo đảm toàn bộ tiền gửi | bud-14 tin+4 tl+4 dn+3 #cuu_nganhang | Hàng người tan dần. Hóa đơn thì ở lại.
- Cho ngân hàng khác mua lại với giá rẻ | bud-4 dn+2 tl-2 qh+2 | Biển hiệu được thay trong một đêm.
-- 30 | bud-12 tl-6 tin-5 | Bên mua rút lui phút chót. Chính phủ phải nhảy vào với giá đắt hơn.
- Để ngân hàng phá sản theo luật | gro-10 tl-8 tin-3 dn-5 thn-3 | Giới tài chính nhận được bài học. Người gửi tiền cũng vậy.

@kt_giathucpham kt qs - inf>5
Bữa cơm đắt thêm một phần ba
Giá [gạo, trứng và dầu ăn/thịt, rau và bột mì] tăng nhanh vì {C}. Ảnh hóa đơn đi chợ ở {P} được chia sẻ hàng trăm nghìn lượt.
C: mất mùa; thương lái găm hàng; chi phí vận chuyển tăng vọt
- Áp giá trần ba tháng | ld+5 gi+5 dn-6 nd-4 inf-6 inf+9~4 | Giá trên kệ giảm. Hai tuần sau, kệ bắt đầu trống.
- Trợ cấp tiền mặt cho hộ nghèo | bud-8 ld+6 gi+4 inf+3 | Tiền đến đúng người, và giá nhích thêm một chút.
- Mở cửa nhập khẩu, bỏ thuế thực phẩm | inf-8 nd-8 bud-3 tl+3 | Hàng ngoại hạ giá chợ. Nông dân trong nước nổi giận.

@kt_uudai kt dp 0
Tập đoàn lớn nhất {Q} đòi giảm thuế
Tập đoàn đang thuê hàng chục nghìn người ở {P} gửi thư: hoặc được giảm thuế 10 năm, hoặc nhà máy mới sẽ xây ở nước khác.
- Đồng ý toàn bộ | dn+7 une-5 bud-8 tl-3 tin-3 thn+3 | Lễ động thổ linh đình. Doanh nghiệp nhỏ hỏi: "Còn chúng tôi?"
- Giảm thuế kèm chỉ tiêu việc làm | dn+3 une-4 bud-4 qh+2 | Hai bên ký sau ba đêm mặc cả.
-- 25 | dn-4 une+3 | Họ chê điều kiện và bỏ về.
- Từ chối, mọi doanh nghiệp đều như nhau | dn-5 tin+4 tl+3 une+3 | Thư trả lời dài đúng một câu.

@kt_dnnn kt nh -
Doanh nghiệp nhà nước lỗ năm thứ năm
Kiểm toán cho thấy hãng [vận tải/thép/đóng tàu] quốc doanh lỗ vì {C}. Ban lãnh đạo xin thêm vốn "lần cuối".
C: mua sắm đội giá; bộ máy thừa người; công nghệ cũ ba mươi năm
- Rót vốn lần cuối | bud-9 ld+3 thn+3 | Lần cuối này nghe rất giống lần cuối trước.
- Bán cổ phần cho tư nhân | bud+10 ld-6 dn+5 une+4 | Cổ phiếu bán hết trong một buổi sáng.
-- 25 | bud+4 tin-6 thn+4 ld-6 | Báo chí phát hiện giá bán thấp hơn giá đất.
- Thay toàn bộ ban lãnh đạo | vc-6 thn-4 tin+3 gro+2~10 | Ban mới xin sáu tháng để dọn sổ sách.

@kt_bds kt qs -
Bong bóng nhà đất phình to
Giá nhà ở {P} tăng gấp đôi trong hai năm. Người ta bỏ việc để đi buôn đất. {C}.
C: Tín dụng quá rẻ là thủ phạm; Tin đồn quy hoạch thổi giá mỗi tuần
- Siết cho vay mua nhà thứ hai | gro-6 inf-5 tr+5 dn-5 | Thị trường khựng lại, rồi im lặng.
- Đánh thuế nhà bỏ trống | bud+5 tl-5 tr+6 ld+3 qh-4 | Nhiều căn nhà bỗng có người ở.
- Để thị trường tự điều chỉnh | gro+5 tr-6 inf+4 >kt_vobong@8 | Bữa tiệc tiếp tục.

@kt_vobong kt kh - q
Bong bóng nhà đất vỡ
Đúng như cảnh báo, giá nhà ở {P} giảm 40% trong ba tháng. Nhiều gia đình nợ nhiều hơn giá trị căn nhà. Công trường im tiếng.
- Mua lại nợ của người mua nhà lần đầu | bud-13 tl+6 tr+4 tin+2 | Hàng trăm nghìn gia đình giữ được nhà.
- Hỗ trợ công ty xây dựng | bud-9 dn+6 une-4 ld+2 tr-5 tin-3 | Cần cẩu lại quay, dân mạng thì chưa nguôi.
- Không can thiệp | gro-14 une+9 tl-8 dn-6 | Thị trường tìm được đáy. Đáy khá sâu.

@kt_xuatkhau kt ch + gro>2
{X} của {Q} cháy hàng
Đơn đặt {X} tăng vượt mọi dự báo. Các nhà máy xin làm ca ba, cảng xin thêm bãi. Cơ hội này có lẽ chỉ kéo dài một năm.
- Dồn vốn mở rộng công suất | bud-6 gro+9 ld+3 mt-3 | Đèn nhà xưởng sáng cả đêm.
- Để dành phần thu thêm trả nợ | bud+12 tin+2 | Bộ trưởng Tài chính lần đầu cười trong cuộc họp.
- Chia thưởng cho người lao động | ld+7 inf+4 tl+3 | Tháng này quán ăn nào cũng đông.

@kt_tiente kt qs - inf>9
Người dân đổi tiền sang vàng
Ở {P}, tiệm vàng hết hàng từ 9 giờ sáng. Một cụ ông nói với phóng viên: "Tôi không chống chính phủ. Tôi chỉ không giữ tiền của chính phủ nữa."
- Tăng mạnh lãi suất tiền gửi | inf-16 gro-9 gi+4 dn-6 | Tiền quay lại ngân hàng. Nhà máy thì không vay nổi.
- Cấm mua bán vàng tự do | tin-7 tl-6 inf-5 thn+4 | Chợ đen có giá riêng của nó.
- Công khai sổ sách ngân khố | tin+5 inf-6 qh-3 vc-4 | Con số xấu, nhưng là số thật. Người ta bớt đoán.

@kt_lamphatcao kt kh - inf>18
Giá đổi hai lần một ngày
Siêu thị ở {P} thay bảng giá vào buổi trưa. Công nhân đòi nhận lương theo tuần. Các cố vấn chia hai phe và cả hai đều lớn tiếng.
- Liệu pháp sốc: cắt chi, tăng lãi suất | inf-55 gro-18 une+12 ld-9 gi-5 vc-6 | Đau ngay lập tức. Nhưng bảng giá đứng yên được một tuần, rồi hai tuần.
- Đổi đồng tiền mới | inf-35 bud-5 tin-3 | Tờ tiền mới đẹp và bớt ba số không.
-- 40 | inf+25 tin-9 | Dân cất tiền cũ, chê tiền mới, và giá lại chạy.
- Thỏa thuận đóng băng lương và giá | inf-25 ld-4 dn-4 qh+3 inf+12~6 | Công đoàn và giới chủ cùng ký, cùng cau có.

@kt_khoinghiep kt ch +
Làn sóng mở tiệm nhỏ
Số cửa hàng và xưởng nhỏ đăng ký mới ở {P} cao nhất mười năm. Hiệp hội xin một việc duy nhất: bớt giấy tờ.
- Một tờ khai, một ngày, một con dấu | dn+6 gro+5 thn-4 tl+3 | Bốn mươi bảy loại giấy phép biến mất.
- Lập quỹ cho vay lãi thấp | bud-5 gro+6 tr+5 dn+3 | Hàng nghìn kế hoạch kinh doanh gửi về, vài cái rất hay.
- Thu thuế nghiêm từ ngày đầu | bud+4 dn-5 tr-3 | Ngân khố vui trong quý này.

@kt_nhamaydong kt cd - une>6
Nhà máy cuối cùng của thị trấn đóng cửa
Ba nghìn công nhân ở {P} nhận thông báo nghỉ việc qua tin nhắn. Nguyên nhân: {C}. Họ mời {A} đến gặp, và truyền hình đã có mặt.
C: chuyển dây chuyền ra nước ngoài; robot thay người; chủ cũ rút hết vốn
- Đến tận nơi, hứa đào tạo lại nghề | bud-5 ld+6 tin+3 une-2~8 >kt_hualai@9 | Có người bắt tay, có người quay lưng. {A} ở lại đến tối.
- Mua lại nhà máy | bud-10 ld+7 une-4 dn-3 | Nhà máy thuộc về nhân dân, cùng với khoản lỗ.
- Cử thứ trưởng đi thay | ld-7 tin-3 | Chiếc ghế trống ở hàng đầu lên trang nhất.

@kt_hualai kt tt - q
Họ nhớ lời hứa
Chín tháng sau chuyến thăm, công nhân ở {P} kéo đến cổng tòa nhà chính phủ cùng đoạn phim ghi lại lời {A} hứa đào tạo nghề. Mới có một phần tư được học.
- Xin lỗi và cấp đủ kinh phí | bud-5 tin+5 ld+6 | Một lời xin lỗi không đọc từ giấy.
- Công bố số người đã có việc | tin-2 ld-2 | Con số đúng, nhưng không ai muốn nghe.
- Đổ lỗi cho địa phương | tin-6 qh-4 ld-5 | Chủ tịch địa phương có giữ bản sao công văn.

@kt_thuongngan kt tt - #cuu_nganhang
Tiền thưởng sau cuộc giải cứu
Giới ngân hàng từng được {A} nâng đỡ vừa chia nhau khoản thưởng cuối năm lớn nhất lịch sử. Bữa tiệc có tượng băng.
- Đánh thuế 90% khoản thưởng | bud+5 dn-6 tin+5 ld+5 | Tượng băng tan. Séc được gửi trả.
- Yêu cầu họ tự nguyện trả lại | tin-2 ld-3 | Ba người trả. Ba trăm người đi nghỉ đông.
- Nói hợp đồng là hợp đồng | dn+4 tin-7 ld-6 tr-5 | Câu đó được in lên áo phông ở {P}.

@ns_hutthu ns qs -
Ngân sách hụt thu giữa năm
Mới tháng thứ sáu mà số thu chỉ đạt một phần ba vì {C}. Có lương giáo viên, có thuốc bệnh viện, có nợ đến hạn. Không đủ cho cả ba.
C: doanh nghiệp xin hoãn thuế; dự toán ban đầu quá lạc quan; hải quan thất thu
- Vay thêm | bud-9 | Ký một chữ, đẩy vấn đề sang năm sau.
- Cắt 5% mọi bộ | bud+6 all-3 qd-4 une+3 | Công bằng theo nghĩa là ai cũng giận.
- Truy thu các tập đoàn nợ thuế | bud+8 dn-7 tin+4 thn-3 | Vài chiếc chuyên cơ riêng bị niêm phong.
-- 30 | bud+1 dn-7 gro-4 | Họ có luật sư giỏi hơn và thời gian nhiều hơn.

@ns_daohan ns dp - debt>70
Khoản nợ lớn đến hạn
Các chủ nợ hẹn gặp trong một phòng họp không cửa sổ. Họ đồng ý gia hạn, với điều kiện {C}.
C: cắt trợ cấp xăng dầu; bán bớt tài sản nhà nước; tăng tuổi nghỉ hưu
- Chấp nhận điều kiện | bud+12 ld-7 gi-7 tin-3 | Chữ ký được chụp ảnh. Nụ cười thì không.
- Trả đúng hạn bằng mọi giá | bud-4 gro-6 dn+4 tin+3 | Cả nước thắt lưng buộc bụng một quý.
- Đòi giảm nợ | bud+18 dn-7 inf+8 world-3 | Chủ nợ chửi thề, rồi gật đầu.
-- 45 | inf+16 gro-8 dn-9 world-4 | Họ bỏ về. Sáng hôm sau đồng nội tệ rơi tự do.

@ns_thuvuot ns ch + gro>2
Thu ngân sách vượt dự toán
Lần đầu sau nhiều năm, có tiền thừa. Trong một giờ, {A} nhận được mười một đề nghị tiêu nó.
- Trả bớt nợ | bud+14 tin+2 | Không ai vỗ tay. Các con thì sẽ cảm ơn.
- Thưởng cho y tá, giáo viên, lính cứu hỏa | bud+2 ld+6 tin+4 tl+3 | Nhiều người khóc khi đọc tin nhắn ngân hàng.
- Lập quỹ phòng khi khó khăn | bud+9 tin+3 #quy_duphong | Chìa khóa quỹ giao cho ba người giữ.

@ns_dungquy ns qs + #quy_duphong
Đến lúc mở quỹ dự phòng?
Quỹ dự phòng lập ra từ năm dư dả nay đã sinh lời. Bộ Tài chính muốn giữ. Các bộ khác muốn mở.
- Giữ nguyên, chỉ lấy lãi trả nợ | bud+7 tin+2 | Chiếc hộp vẫn khóa.
- Dùng giảm giá điện mùa này | all+3 inf-5 | Hóa đơn điện tháng này in kèm một dòng cảm ơn.
- Đầu tư vào trường nghề | gro+7~10 tr+5 une-3~8 | Lớp học đầu tiên khai giảng.

@ns_chialai ns hg -
Vùng nghèo đòi chia lại tiền
Các lãnh đạo địa phương từ {P} nói thẳng: vùng giàu có ba sân bay, vùng họ chưa có cầu. Vùng giàu đáp rằng họ đóng phần lớn tiền thuế.
- Chuyển thêm tiền cho vùng nghèo | nd+7 ld+2 tl-5 dn-3 bud-3 | Cây cầu có tên trong danh sách. Vùng giàu cũng có danh sách, dài hơn.
- Giữ công thức cũ | tl+3 nd-7 tin-2 #vung_bat_man | Phòng họp giải tán lúc nửa đêm.
- Lập hội đồng hai bên cùng chia | vc-5 tin+4 qh+3 nd+2 | Họ cãi nhau, nhưng trong cùng một phòng.

@ns_ngoaiso ns dt -
Khoản chi không có trong sổ
Một kế toán trẻ tìm thấy dòng tiền lớn ghi là "{C}". Không bộ nào nhận là của mình.
C: chi phí khác; hoạt động đặc biệt; dự phòng của dự phòng
- Lập đoàn điều tra độc lập | thn-7 tin+5 vc-6 qh-3 | Ba vụ trưởng xin nghỉ ốm cùng ngày.
- Xử lý nội bộ | tin-2 thn+3 #giau_soquy | Hồ sơ đóng dấu mật.
- Công bố hết lên mạng | tin+7 thn-5 qd-6 qh-4 | Hóa ra một phần là tiền mua thiết bị của quân đội.

@ns_lososach ns tt - #giau_soquy
Bản sao của hồ sơ mật
Chuyện sổ quỹ năm nào {A} cho "xử lý nội bộ" nay lên trang nhất. Người kế toán trẻ đã giữ một bản sao.
- Nhận sai và mời kiểm toán | tin+2 thn-6 qh-4 vc-5 | Buổi họp báo dài bốn tiếng, không câu hỏi nào bị cắt.
- Nói hồ sơ là giả | tin-5 | Vài người tin.
-- 60 | tin-13 all-4 qh-6 | Chữ ký trên hồ sơ được ba chuyên gia xác nhận.
- Khởi tố người tiết lộ | tin-8 tr-6 tl-5 qd+3 | Mạng xã hội đổi ảnh đại diện thành chiếc máy tính tiền.

@ns_thuemoi ns lp 0
Dự luật thuế mới
Các chuyên gia trình ba phương án thu thêm, mỗi phương án có một nhóm người sẵn sàng xuống đường phản đối.
- Thuế tài sản lớn | bud+10 dn-6 tl-3 ld+4 qh-5 | Dự luật qua với cách biệt hai phiếu.
-- 35 | qh-7 vc-6 dn-4 | Dự luật chết ở ủy ban.
- Thuế đồ uống có đường và thuốc lá | bud+5 ld-2 gi+2 | Bác sĩ khen, quán cóc chê.
- Không tăng thuế năm nay | tl+3 dn+3 bud-2 | Các chuyên gia thu dọn bản trình chiếu.

@ns_xephang ns ch + debt<60
{Q} được nâng hạng tín nhiệm
Vay tiền từ nay rẻ hơn. Các quỹ đầu tư gửi hoa. Câu hỏi là có nên vay thêm khi lãi đang thấp không.
- Vay rẻ để trả nợ đắt | bud+9 dn+3 | Một thủ thuật tẻ nhạt và rất có lời.
- Vay để xây hạ tầng | bud-10 gro+9~6 ld+3 | Bản vẽ được trải ra bàn.
- Không vay gì cả | tin+2 bud+3 | Sự kiềm chế hiếm khi lên báo.

@yt_dichbenh yt kh -
Căn bệnh chưa có tên
Bệnh viện ở {P} tiếp nhận hàng trăm ca sốt lạ. Giả thuyết hiện tại: {C}. Các bác sĩ cần quyết định trong đêm nay.
C: lây từ động vật; nguồn nước nhiễm khuẩn; biến chủng của một bệnh cũ
- Phong tỏa khu vực hai tuần | gro-6 ld-4 gi+5 tin+3 bud-4 | Đường phố vắng. Đường cong số ca gập xuống.
- Xét nghiệm diện rộng, không phong tỏa | bud-8 tl+3 tin+2 | Những chiếc lều trắng mọc lên khắp nơi.
-- 30 | gi-8 gro-8 tin-5 >yt_lansong2@2 | Bệnh chạy nhanh hơn que thử.
- Trấn an dân, chờ thêm dữ liệu | dn+2 tin-5 gi-6 >yt_lansong2@2 | Dữ liệu đến. Không phải loại dữ liệu ai mong.

@yt_lansong2 yt kh - q
Làn sóng thứ hai
Dịch đã rời {P} và có mặt ở khắp nơi. Nhà xác thiếu chỗ. Y tá trưởng gọi thẳng vào máy của {A}.
- Huy động quân đội dựng bệnh viện dã chiến | bud-8 qd+4 gi+4 tin+3 | Mười ngày, bốn nghìn giường.
- Đóng cửa cả nước một tháng | gro-16 une+8 gi+5 dn-7 inf+3 | Sự im lặng của các thành phố cứu được nhiều người.
- Ưu tiên giữ kinh tế mở cửa | gi-12 tin-8 dn+3 gro-4 | Những con số được đọc mỗi tối lúc 7 giờ.

@yt_quatai yt cd -
Ba bệnh nhân một giường
{A} đến thăm {P} mà không báo trước. Hành lang bệnh viện kín người nằm. Một bác sĩ trực 36 tiếng không nhận ra {A}.
- Cấp tiền khẩn cho tuyến dưới | bud-7 gi+6 nd+5 ld+3 | Giường mới đến trong tháng.
- Cho bệnh viện tư nhận bệnh nhân bảo hiểm | bud-3 dn+4 tl+4 ld-2 | Hành lang thoáng hơn, hóa đơn dày hơn.
- Phạt giám đốc bệnh viện | gi-2 tin-3 #bacsi_gian | Ông ấy đã xin thêm giường bảy lần trong hai năm.

@yt_bacsidinhcong yt hg - #bacsi_gian
Áo trắng xuống đường
Giới y bác sĩ chưa quên vụ xử phạt ở bệnh viện tuyến dưới. Họ chỉ nhận ca cấp cứu từ thứ Hai.
- Gặp và xin lỗi công khai | tin+4 gi+3 vc-4 bud-4 | Người giám đốc cũ được mời quay lại.
- Tăng lương ngành y | bud-9 gi+5 tl+3 | Phòng khám mở cửa lại trong ngày.
- Buộc đi làm lại bằng sắc lệnh | gi-6 tin-6 tr-4 | Họ đi làm. Và đeo băng tang đen.

@yt_thieuthuoc yt dp -
Hiệu thuốc hết thuốc tiểu đường
Nguồn cung đứt vì {C}. Hãng dược duy nhất còn hàng ra giá gấp ba.
C: một nhà máy nước ngoài cháy; đấu thầu bị hủy ba lần; hải quan giữ lô hàng
- Trả giá gấp ba | bud-6 gi+5 | Thuốc về trong 48 giờ.
- Cho phép sản xuất bản sao trong nước | gi+4 dn-4 world-2 gro+2 | Hãng dược gọi luật sư. Bệnh nhân gọi hiệu thuốc.
- Chia khẩu phần theo mức nặng nhẹ | gi-6 tin-3 | Có những cuộc gọi mà không bác sĩ nào muốn thực hiện.

@yt_suco yt dt -
Ca mổ nhầm
Một em bé ở {P} bị mổ nhầm. Bệnh viện im lặng năm ngày cho đến khi người cha đăng bức ảnh. Gần một triệu người đã ký tên đòi câu trả lời.
- Điều tra và công khai mọi lỗi y khoa từ nay | tin+6 gi+3 ld+2 qh-2 | Con số đầu tiên khiến cả nước sững sờ. Con số năm sau sẽ thấp hơn.
- Bồi thường kín cho gia đình | bud-1 tin-4 thn+2 | Người cha trả lại phong bì trước ống kính.
- Truy tố ê kíp mổ | tr+2 tl+2 #bacsi_gian | Tối đó, hai bệnh viện khác hủy các ca khó.

@yt_vacxin yt ch +
Vắc xin của chính mình
Một nhóm nghiên cứu ở {P} báo tin: vắc xin nội địa đạt hiệu quả 91%. Họ làm việc này với ngân sách bằng một cây cầu vượt.
- Sản xuất lớn và bán ra nước ngoài | gro+6 dn+4 world+2 bud-3 | Những thùng lạnh có in cờ {Q} lên máy bay.
- Tặng các nước nghèo | world+5 bud-5 tr+4 | Một ngôi làng rất xa đặt tên trường theo tên nhóm nghiên cứu.
- Thưởng nhóm nghiên cứu, lập viện mới | bud-5 tr+6 gro+5~12 | Nhóm trưởng xin giữ lại chiếc tủ lạnh cũ làm kỷ niệm.

@yt_tamthan yt lt -
Cuộc gọi lúc ba giờ sáng
Đường dây hỗ trợ tâm lý nhận số cuộc gọi cao kỷ lục, phần lớn từ người dưới 25 tuổi. Chỉ một phần tư có người nhấc máy.
- Đưa tư vấn vào mọi trường học | bud-5 tr+8 tl+3 | Căn phòng nhỏ cuối hành lang luôn có người.
- Hạn chế mạng xã hội với trẻ em | tr-6 tl+5 gi+4 dn-3 | Phụ huynh thở phào, học sinh tìm cách lách.
- Mở chiến dịch truyền thông | bud-1 tr-2 | Áp phích rất đẹp. Điện thoại vẫn đổ chuông.

@yt_baohiem yt lp +
Bảo hiểm y tế cho tất cả
Lần đầu tiên dự luật có đủ người ủng hộ để đưa ra bỏ phiếu. Nó tốn kém, nhưng sẽ không ai phải bán nhà để chữa bệnh nữa.
- Dồn toàn lực thông qua | vc-10 bud-12 gi+9 ld+9 nd+6 tin+5 dn-3 | Tiếng vỗ tay trong nghị trường kéo dài bốn phút.
-- 35 | vc-12 qh-5 ld-3 | Thiếu ba phiếu.
- Làm thí điểm ở vài vùng | bud-4 gi+4 nd+4 | Các vùng còn lại bắt đầu hỏi "bao giờ đến chúng tôi".
- Để lại nhiệm kỳ sau | ld-5 gi-5 bud+1 | Dự luật quay lại ngăn kéo quen thuộc.

@gd_lode gd dt -
Đề thi quốc gia bị lộ
Đề toán xuất hiện trên mạng sáu tiếng trước giờ thi. Nửa triệu học sinh đã làm bài. Nghi vấn: {C}.
C: một nhà in; một chuyên viên ra đề; một lớp luyện thi giá cao
- Hủy kết quả, thi lại | tr-7 tl-3 tin+4 bud-3 | Công bằng, và không ai vui.
- Giữ kết quả, truy người làm lộ | tr+2 tin-4 thn-3 | Bảy người bị bắt. Câu hỏi về điểm số vẫn còn.
- Bỏ hẳn kỳ thi, xét học bạ | tr+5 tl-5 gi-3 thn+4 | Giá trị của điểm 10 rớt ngay tuần sau.

@gd_vungxa gd cd -
Lớp học một thầy bốn khối
Ở {P}, thầy giáo dạy cùng lúc bốn khối lớp. Tấm bảng chia làm bốn phần. Thầy sẽ nghỉ hưu tháng tới và chưa có người thay.
- Phụ cấp lớn cho giáo viên vùng xa | bud-5 nd+7 tr+3 | Hơn hai nghìn đơn tình nguyện trong một tuần.
- Dạy qua truyền hình và mạng | bud-3 nd+2 tr+2 | Màn hình sáng lên ở nơi từng chỉ có bảng đen.
-- 35 | bud-3 nd-4 tin-2 | Không ai nhớ rằng làng chưa có điện ổn định.
- Gộp trường, cho xe đưa đón | bud+2 nd-6 | Đứa nhỏ nhất dậy lúc bốn giờ sáng.

@gd_sachgiaokhoa gd hg 0
Một trang sách, hai lịch sử
Sách giáo khoa mới viết lại một giai đoạn mà hai nửa đất nước nhớ khác nhau. Có nơi đốt sách, có nơi xếp hàng mua.
- In cả hai cách nhìn cạnh nhau | tin+3 tr+4 gi-3 | Giáo viên nói đây là trang khó dạy nhất và hay nhất.
- Thu hồi sách mới | gi+5 tr-5 tl-2 | Sách cũ lên kệ, kèm mùi ẩm mốc.
- Giữ nguyên sách mới | tr+4 gi-6 nd-3 qh-2 | Vài trường xé trang đó đi.

@gd_hocphi gd qs - tr<50 not:cn
Sinh viên chiếm giảng đường
Học phí tăng 40%. Sinh viên ở {P} trải chiếu trong giảng đường và tự tổ chức lớp học. Giáo sư bắt đầu đến giảng.
- Đóng băng học phí | bud-5 tr+8 tl+4 | Họ dọn sạch giảng đường trước khi về.
- Cho vay học phí lãi thấp | bud-3 tr+2 gro+2~12 | Một thỏa hiệp mà ai cũng tính nhẩm ngay số nợ.
- Cho cảnh sát giải tỏa | tr-12 tin-7 tl-5 qd+2 #dan_ap | Đoạn phim dài mười một giây được xem ba mươi triệu lần.

@gd_giaiquocte gd ch +
Đội tuyển học sinh đứng đầu thế giới
Sáu học sinh từ {P} về nhất kỳ thi khoa học quốc tế. Ba em đã nhận học bổng nước ngoài. Một em hỏi: "Ở nhà có phòng thí nghiệm như thế không?"
- Xây trường khoa học quốc gia | bud-6 tr+6 gro+6~18 | Em học sinh đó sẽ là khóa đầu tiên.
- Tổ chức diễu hành đón về | bud-1 all+2 | Giấy màu bay đầy phố. Tháng sau, ba em lên máy bay.
- Trao học bổng kèm cam kết trở về | bud-2 tr+2 tl+3 gro+3~18 | Năm em ký. Một em xin suy nghĩ.

@gd_banggia gd dt -
Bằng giả trong bộ máy
Một cơ sở in bằng bị triệt phá ở {P}. Danh sách khách hàng có 214 cái tên đang làm trong cơ quan nhà nước.
- Sa thải tất cả, không ngoại lệ | thn-7 tin+5 qh-5 vc-4 | Một số ghế trống lâu hơn dự kiến.
- Cho tự giác khai báo và thi lại | thn-3 tin+1 | Một trăm chín mươi người khai. Đa số thi đỗ.
- Giữ kín danh sách | tin-4 thn+4 qh+3 | Danh sách kín là danh sách mà ai cũng đoán.

@gd_trungnghe gd dr +
Thợ giỏi lương cao hơn cử nhân
Doanh nghiệp ở {P} trả gấp đôi để tìm thợ hàn và thợ điện. Trong khi đó, nhiều cử nhân đang chạy xe giao hàng.
- Xây 50 trường nghề hiện đại | bud-7 une-6~10 gro+5~12 ld+5 dn+4 | Lớp hàn đầu tiên có một phần ba là nữ.
- Để doanh nghiệp tự đào tạo, trừ vào thuế | bud-3 dn+5 une-4~6 | Nhanh, rẻ, và đúng thứ họ cần.
- Nhận lao động nước ngoài | dn+5 une+1 ld-5 gro+4 | Công trình kịp tiến độ, quán cơm có thêm món mới.

@xh_dinhcong xh dp -
[Cảng biển ngừng việc/Tàu điện đứng bánh/Rác chất đầy phố]
Công đoàn ở {P} đình công vô thời hạn vì {C}. Thủ lĩnh công đoàn nói: "Chúng tôi không có gì ngoài thời gian."
C: lương thua giá cả; một tai nạn chết người; kế hoạch cắt một phần tư nhân sự
- Tăng lương 12% | bud-6 ld+8 inf+6 dn-4 | Họ hát khi trở lại làm việc.
- Đàm phán tăng 5% kèm an toàn lao động | bud-3 ld+3 inf+2 | Cà phê nguội, rồi có thỏa thuận lúc 4 giờ sáng.
-- 30 | gro-5 ld-4 dn-5 | Đàm phán đổ vỡ. Thêm hai tuần tê liệt.
- Thuê người thay thế | ld-10 dn+5 tin-3 | Dịch vụ chạy lại, giữa hai hàng rào cảnh sát.

@xh_tienthue xh qs -
Nửa tháng lương cho một căn phòng
Người thuê nhà ở {P} trả hơn nửa thu nhập cho chủ nhà. Một nhóm thanh niên dựng lều ngay trước tòa nhà chính phủ, tự gọi là "khu phố mới".
- Trần tiền thuê | tr+8 ld+5 dn-6 tl-3 une+1 | Tiền thuê ngừng tăng. Số phòng cho thuê cũng ngừng tăng.
- Xây nhà cho thuê của nhà nước | bud-9 tr+5 ld+5 une-3 | Căn đầu tiên giao trong mười tám tháng.
- Nới quy định xây cao tầng | dn+6 gro+4 gi-3 mt-3 tr+2 | Đường chân trời bắt đầu đổi hình dạng.

@xh_tylesinh xh qs - t:gia
Lớp một chỉ có bốn học sinh
Trường tiểu học ở {P} gộp ba khối vì không đủ trẻ. Tỷ lệ sinh thấp nhất lịch sử. Quỹ hưu trí đếm từng năm còn lại.
- Thưởng lớn cho mỗi em bé | bud-8 tl+4 tr+4 | Số đăng ký kết hôn nhích lên. Số em bé thì phải chờ.
- Nhà trẻ miễn phí, nghỉ sinh cho cả hai | bud-7 tr+7 tl+6 dn-4 une-2 | Một ông bố trẻ viết thư cảm ơn, có vết sữa trên giấy.
- Mở cửa cho người nhập cư | gro+7 gi-4 dn+5 une+1 world+2 #nhap_cu | Lớp một năm sau có mười chín em, nói sáu thứ tiếng.

@xh_nhapcu xh hg - #nhap_cu
Hàng xóm mới
Sau khi nới nhập cư, {P} có thêm hai khu phố mới và một cuộc ẩu đả sau trận bóng. Hai bên đều gửi thư cho {A}.
- Lớp ngôn ngữ và lễ hội chung | bud-3 tr+4 tin+2 | Món ăn chạy nhất lễ hội là món không ai biết gọi tên.
- Siết lại hạn ngạch | gi+4 ld+3 gro-5 dn-4 world-2 | Cánh cửa khép lại một nửa.
- Tăng cảnh sát khu vực | bud-2 gi+3 tr-3 | Yên ắng. Không hẳn là yên ổn.

@xh_thiennguyen xh ch +
Bếp ăn của bà giáo già
Một bà giáo ở {P} nấu 200 suất cơm miễn phí mỗi ngày. Giờ đã có 600 bếp như vậy do người lạ tự mở. Họ không xin tiền, chỉ xin đừng gây khó.
- Miễn thuế, miễn phép cho các bếp | all+3 tin+3 | Thông tư ngắn nhất năm, một trang rưỡi.
- Đến nấu một buổi, không mang máy quay | tin+5 ld+3 gi+3 | Tuy vậy vẫn có người nhận ra {A} qua cách thái hành.
- Đưa vào quản lý nhà nước | bud-3 tin-3 ld-2 thn+2 | Bà giáo được mời làm cố vấn. Bà từ chối.

@xh_giacodon xh lt - t:gia
Ba tuần mới có người biết
Một cụ bà ở {P} mất trong căn hộ ba tuần mới được phát hiện. Tivi vẫn bật. Năm nay đã có hàng nghìn trường hợp như thế.
- Người đưa thư kiêm thăm hỏi | bud-2 gi+7 tin+3 | Sáng kiến của một bưu tá, giờ thành chính sách.
- Xây nhà cộng đồng cho người già | bud-7 gi+8 une-2 | Có phòng trà, có sân bóng cửa, có tiếng người.
- Gắn cảm biến trong nhà | bud-3 gi+2 dn+2 tl-2 | Máy biết khi nào cụ không ra khỏi giường. Nó không biết hỏi vì sao.

@xh_thanhthi xh qs - t:tre
Mỗi ngày thêm một nghìn người về phố
Thanh niên rời quê lên {P} tìm việc. Xóm trọ mọc sát đường ray. Quê nhà chỉ còn ông bà và trẻ nhỏ.
- Đưa nhà máy về nông thôn | bud-7 nd+7 une-4~6 gro+3~8 | Chuyến xe ngược chiều đầu tiên có người ngồi kín.
- Nâng cấp khu trọ, nối nước sạch | bud-6 ld+6 tr+4 | Một vòi nước, sáu mươi hộ, rất nhiều chậu.
- Hạn chế đăng ký cư trú | tr-7 ld-5 tl+3 thn+3 | Người ta vẫn đến, chỉ là không có giấy tờ.

@xh_bieutinh xh kh - appr<42 not:cn
Quảng trường không chịu về
Mười vạn người ở lại quảng trường đêm thứ ba. Ban đầu họ phản đối {C}. Giờ họ phản đối tất cả.
C: giá xăng; một bản án; lời nói hớ của một bộ trưởng
- Ra quảng trường nói chuyện | vc-6 tin+7 tr+6 ld+4 qd-2 | Loa rè, gió to. Nhưng họ nghe.
-- 25 | vc-8 tin-4 tr-3 | Bị la ó, {A} rời đi bằng cổng sau.
- Cải tổ nội các | vc-4 all+3 qh-4 | Ba bộ trưởng ra đi. Quảng trường thưa dần.
- Giải tán bằng vũ lực | all-7 tin-11 qd+3 world-5 #dan_ap | Sáng ra quảng trường sạch sẽ. Không ai ngủ được.

@xh_hauquadanap xh tt - #dan_ap not:cn
Một năm sau những chiếc khiên
Gia đình những người bị thương khi giải tán biểu tình dựng một bức tường ảnh ở {P}. Mỗi đêm có người đến thắp nến.
- Đến thắp một ngọn nến | tin+6 tr+5 qd-5 vc-3 | Không phát biểu. Đó là điều người ta nhớ nhất.
- Lập ủy ban sự thật | tin+5 qd-7 thn-2 world+3 | Trang đầu tiên của báo cáo là một danh sách tên.
- Dỡ bỏ bức tường | tr-9 tin-7 ld-4 | Hôm sau có mười bốn bức tường.

@ht_sapcau ht kh -
Cây cầu gãy giờ tan tầm
Nhịp giữa cầu ở {P} sập lúc 17 giờ 40. Nghi vấn: {C}. Thợ lặn vẫn đang tìm.
C: thép sai chủng loại; xe quá tải nhiều năm; báo cáo kiểm định bị làm giả
- Đến hiện trường, kiểm định mọi cây cầu | bud-6 tin+5 ld+3 gro-2 | Bốn mươi cây cầu khác bị đóng. Ba cây vừa kịp lúc.
- Truy tố nhà thầu ngay | tin+3 thn-5 dn-4 | Nhà thầu có một người anh rể làm ở bộ.
- Đợi kết luận kỹ thuật | tin-6 ld-5 | Kết luận đến sau bảy tháng, dài 900 trang.

@ht_matdien ht kh -
Cả vùng chìm trong bóng tối
Lưới điện sập ở {P} và lan ra ba tỉnh vì {C}. Bệnh viện còn dầu máy phát cho chín tiếng.
C: nắng nóng kỷ lục; trạm biến áp quá cũ; một lỗi phần mềm
- Cắt điện nhà máy, ưu tiên bệnh viện | gi+4 ld+2 dn-7 gro-4 | Đèn phòng mổ chưa tắt giây nào.
- Nhập điện khẩn cấp giá cao | bud-7 dn+2 tl+3 | Đèn sáng lại trước nửa đêm.
- Luân phiên cắt điện từng khu | all-2 bud-1 gro-2 | Người dân in lịch cúp điện dán lên tủ lạnh.

@ht_doivon ht dr -
Đường hầm nuốt tiền
Dự án hầm ở {P} mới xong một nửa mà đã tiêu hết ngân sách. Lý do: {C}. Kỹ sư trưởng xin thêm bằng đúng số đã cấp.
C: gặp đá cứng ngoài dự kiến; thiết kế thay đổi mười một lần; giá thép tăng
- Cấp tiếp, đổi người quản lý | bud-9 gro+6~14 tin+1 | Mũi khoan quay lại.
- Dừng hẳn | tin-5 ld-4 bud+1 une+3 | Cửa hầm được bịt lại. Ga cuối không bao giờ có tàu.
- Gọi tư nhân góp vốn, cho thu phí | bud-2 dn+4 ld-4 gro+5~14 | Vé đắt hơn dự kiến, tàu đúng giờ hơn dự kiến.

@ht_giaiphong ht hg -
Bà cụ không chịu dời nhà
Đường vành đai ở {P} chỉ còn vướng một ngôi nhà. Bà cụ 84 tuổi sống ở đó từ lúc mới sinh. "Trả bao nhiêu tôi cũng không biết mua cái gì."
- Nắn đường tránh ngôi nhà | bud-4 gi+5 tin+4 dn-2 | Khúc cua đó về sau có tên của bà.
- Đến uống trà và thuyết phục | vc-3 tin+3 gi+2 | Bà đồng ý, với điều kiện mang theo cây khế.
-- 40 | vc-3 gro-2 | Trà ngon. Câu trả lời vẫn là không.
- Cưỡng chế theo luật | gi-8 nd-4 tin-5 gro+2 | Máy xúc làm việc trong hai mươi phút.

@ht_xongsom ht ch +
Xong sớm bốn tháng, thừa tiền
Tuyến [tàu điện/đường cao tốc/cầu vượt biển] ở {P} hoàn thành trước hạn. Kỹ sư trưởng là một phụ nữ 34 tuổi mà trước đó không ai biết tên.
- Giao bà ấy phụ trách dự án quốc gia tiếp theo | gro+6 tin+4 tr+4 thn-2 | Bà ấy chỉ xin quyền sa thải nhà thầu.
- Khánh thành thật long trọng | bud-2 all+3 | Băng đỏ, kéo vàng, ảnh đẹp.
- Dùng tiền thừa làm đường về xã | nd+6 ld+2 | Hai mươi hai con đường nhựa, không ai cắt băng.

@ht_nuocban ht dt -
Nước máy có mùi
Cư dân ở {P} được khuyên đun sôi nước, rồi được khuyên đừng uống. Xét nghiệm độc lập cho thấy {C}.
C: chì vượt ngưỡng sáu lần; dầu thải trong nguồn nước; vi khuẩn từ đường ống vỡ
- Thay toàn bộ đường ống | bud-9 ld+5 tl+5 une-2 mt+3 | Đào đường cả năm, uống nước cả đời.
- Phát nước đóng chai, phạt công ty cấp nước | bud-3 dn-4 ld+2 tin+1 | Những xe tải nước đến mỗi sáng thứ Hai.
- Bác bỏ kết quả xét nghiệm | tin-9 tl-6 mt-2 | Một nhà báo mời người phát ngôn uống một ly trước ống kính.

@ht_thanhphomoi ht dr + y>1
Một thành phố trên giấy
Các kiến trúc sư trình bản vẽ thành phố mới cho 500.000 người ở {P}. Đẹp, xanh, đắt. Hoặc là biểu tượng, hoặc là thị trấn ma.
- Xây ngay toàn bộ | bud-16 gro+14~8 une-5 tr+5 dn+5 | Cần cẩu nhiều hơn cây.
-- 35 | bud-18 tin-5 dn-4 | Ba năm sau, đèn đường sáng cho những con phố không người.
- Xây một khu phố trước | bud-5 gro+5~8 tr+4 | Khu đầu tiên bán hết. Khu hai bắt đầu.
- Cải tạo thành phố cũ | bud-6 tl+5 gi+4 mt+2 | Vỉa hè rộng ra. Không ai chụp ảnh, ai cũng đi bộ.

@mt_bao mt kh - t:bien
Siêu bão còn 40 giờ
Tâm bão hướng thẳng vào {P}. Hai triệu người nằm trên đường đi. Sơ tán rất tốn kém, và có thể bão sẽ đổi hướng.
- Sơ tán toàn bộ | bud-6 tin+5 nd+3 gro-3 | Gió giật sập những ngôi nhà không có người.
-- 25 | bud-6 tin-2 nd-3 | Bão rẽ ra biển. Người ta càu nhàu suốt đường về.
- Chỉ sơ tán vùng trũng | bud-3 tin+1 nd-2 | Đúng ở phần lớn nơi. Không đúng ở hai làng.
- Khuyến cáo ở trong nhà | nd-9 tin-9 ld-4 bud-5 | Sáng hôm sau, trực thăng bay qua những mái nhà.

@mt_hanhan mt kh - t:khohan
Hồ chứa còn 18 ngày nước
Đáy hồ ở {P} nứt thành từng mảng. Nông dân cần nước tưới, thành phố cần nước uống, nhà máy điện cần nước làm mát.
- Ưu tiên nước sinh hoạt | tl+5 ld+3 nd-9 inf+4 | Cánh đồng chuyển sang màu nâu.
- Ưu tiên nông nghiệp | nd+6 tl-6 ld-4 | Thành phố tắm hai ngày một lần.
- Mua nhà máy lọc nước biển | bud-10 gro+3~10 tl+3 nd+2 | Đắt như dầu, nhưng uống được.

@mt_chayrung mt kh - t:rung
Lửa vượt qua sông
Đám cháy ở {P} đã nhảy qua con sông mà ai cũng nghĩ sẽ chặn được nó. Khói che mặt trời ở Thủ đô. Nghi do {C}.
C: đốt rẫy; sét đánh; người phá rừng lấy đất
- Xin quốc tế giúp máy bay chữa cháy | world+2 bud-4 mt-3 nd+2 | Sáu lá cờ khác nhau trên cùng một đường băng.
- Điều quân đội và tình nguyện viên | qd+3 bud-3 mt-5 tr+3 | Họ đào vành đai lửa bằng tay.
- Để cháy phần rừng xa dân cư | mt-12 tin-4 tr-5 bud-1 | Lửa tự tắt sau 41 ngày. Rừng già cần 400 năm.

@mt_xathai mt dt -
Cá chết trắng [sông/bờ biển]
Cá chết dạt vào {P} suốt 12 cây số. Dấu vết dẫn đến nhà máy đang nuôi nửa thị trấn.
- Đóng cửa nhà máy | mt+9 nd+5 ld-6 une+4 dn-5 | Nước trong lại. Quán cơm cổng nhà máy đóng cửa.
- Phạt nặng, bắt lắp hệ thống lọc | mt+4 bud+3 dn-3 nd+2 | Giám đốc cúi đầu trước ống kính đúng 8 giây.
- Nói cần nghiên cứu thêm | mt-6 nd-8 tin-6 dn+3 | Người dân gửi cá chết đến văn phòng bộ, bằng chuyển phát nhanh.

@mt_mokhoang mt ch + t:tainguyen
Mỏ lớn dưới khu bảo tồn
Dưới cánh rừng ở {P} có trữ lượng [đồng/đất hiếm/khí đốt] đủ khai thác 30 năm. Phía trên là loài chim chỉ còn ở {Q}.
- Khai thác | bud+14 gro+8 mt-14 tr-6 world-2 une-4 | Con đường đầu tiên vào rừng rộng sáu làn xe.
- Khai thác hầm sâu, giữ rừng | bud+5 gro+4 mt-4 dn+2 | Đắt hơn, chậm hơn. Con chim vẫn hót.
-- 30 | bud-2 mt-9 tin-3 | Một lần sụt đất kéo theo nửa ngọn đồi.
- Không đụng vào | mt+7 tr+6 world+3 dn-5 ld-2 | Con chim được in lên tem thư.

@mt_khongkhi mt qs - t:dothi
Ngày thứ 20 không thấy trời xanh
Chỉ số không khí ở {P} vượt thang đo. Trường học đóng cửa sổ. Trẻ con vẽ bầu trời màu xám.
- Cấm xe cũ, trợ giá xe buýt | bud-5 mt+7 ld-4 tr+5 tl+2 | Xe buýt chật cứng. Đến tuần thứ ba thì thấy núi.
- Đóng các nhà máy than gần phố | mt+9 inf+5 dn-6 gi+4 | Hóa đơn điện tăng, số ca hen giảm.
- Phát khẩu trang | bud-1 mt-2 tin-4 tr-4 | Khẩu trang có in biểu tượng của bộ.

@mt_dongvat mt ch +
Chúng đã trở lại
Loài [rùa/báo/sếu] tưởng tuyệt chủng xuất hiện ở {P}, có cả con non. Ảnh chụp từ máy của một cậu bé chăn bò.
- Lập khu bảo tồn do dân làng trông coi | bud-2 mt+7 nd+5 tr+3 | Cậu bé là hướng dẫn viên trẻ nhất nước.
- Mở du lịch sinh thái | gro+4 dn+3 nd+2 mt-2 | Vé bán hết tới mùa sau.
- Giữ bí mật vị trí | mt+5 tin+1 | Chỉ mười một người biết. Đến giờ vẫn là mười một.

@mt_dongdat mt kh - t:dongdat
Mặt đất rung 47 giây
Động đất mạnh ở {P}. Trường học xây năm ngoái đổ sập, còn ngôi chùa trăm tuổi vẫn đứng.
- Dồn mọi nguồn lực cứu hộ 72 giờ đầu | bud-8 tin+6 qd+3 ld+3 | Đến giờ thứ 70 vẫn có người được kéo ra.
- Mở cửa cho đội cứu hộ nước ngoài | world+4 bud-4 tin+3 qd-2 | Những chú chó nghiệp vụ không cần phiên dịch.
- Ưu tiên khôi phục đường và điện | bud-5 gro+2 tin-5 nd-5 dn+3 | Đường thông rất nhanh. Câu hỏi về ngôi trường cũng đến rất nhanh.

@cn_tancong cn kh -
Mọi màn hình chuyển đỏ
Hệ thống [thuế/bệnh viện/căn cước] bị khóa. Kẻ tấn công không rõ danh tính đòi tiền chuộc trong 72 giờ.
- Trả tiền chuộc | bud-5 tin-4 | Họ giữ lời. Lần này.
-- 40 | bud-5 tin-9 | Họ nhận tiền rồi tăng giá.
- Từ chối, dựng lại từ bản sao lưu | bud-4 tin+3 ld-2 | Ba tuần làm việc bằng giấy bút. Các cụ công chức về hưu được mời lại.
- Nhờ nhóm hacker mũ trắng trong nước | tr+5 tin+3 bud-1 | Trưởng nhóm 19 tuổi, đòi trả công bằng một suất học bổng.
-- 30 | tin-5 bud-5 | Họ rất giỏi, nhưng đối phương giỏi hơn.

@cn_roridulieu cn dt -
Dữ liệu của 30 triệu người đang được rao bán
Tên, địa chỉ, bệnh án. Nguồn rò rỉ là {C}.
C: một nhà thầu của bộ; một công ty viễn thông; mật khẩu "123456" của một máy chủ
- Nói thật ngay trong ngày | tin+3 tl-2 | Người ta giận, nhưng kịp đổi mật khẩu.
- Phạt 4% doanh thu công ty vi phạm | bud+4 dn-5 tl+5 tin+3 | Cả ngành bỗng tuyển chuyên gia bảo mật.
- Im lặng để điều tra | tin-8 tl-6 | Một tờ báo nước ngoài đăng tin trước.

@cn_aivieclam cn qs - t:congnghe
Phần mềm làm thay 8.000 người
Một tập đoàn ở {P} cho máy làm phần lớn công việc văn phòng. Năng suất tăng gấp đôi. Căng tin vắng một nửa.
- Thuế tự động hóa, chi cho đào tạo lại | bud+3 ld+5 dn-6 gro-3 une-2~6 | Doanh nghiệp phàn nàn bằng một bản tuyên bố do máy viết.
- Để công nghệ tiến lên | gro+9 une+6 ld-7 dn+6 | Tăng trưởng đẹp trên biểu đồ.
- Giảm giờ làm còn 4 ngày một tuần | ld+6 tr+7 dn-5 gro-1 | Quán cà phê đông vào thứ Sáu.

@cn_dotpha cn ch +
Ánh đèn ở phòng thí nghiệm số 7
Nhóm nghiên cứu ở {P} tạo ra [pin sạc trong ba phút/vật liệu lọc nước không cần điện/giống lúa chịu mặn]. Hai công ty nước ngoài đã gọi.
- Giữ bằng sáng chế, lập công ty quốc gia | bud-6 gro+12~10 tr+5 | Phòng thí nghiệm số 7 có thêm số 8 đến 20.
-- 30 | bud-7 tin-2 | Từ phòng thí nghiệm ra nhà máy xa hơn mọi người tưởng.
- Bán bản quyền | bud+11 tr-3 dn+2 | Tiền vào ngay. Tên sản phẩm đổi sang tiếng nước khác.
- Công bố miễn phí cho thế giới | world+6 tr+5 gro+2~6 | Bài báo được trích dẫn mười nghìn lần trong một năm.

@cn_vetinh cn ch +
Đếm ngược ở bãi phóng
Vệ tinh đầu tiên do {Q} tự làm đã lên bệ. Dự báo gió giật nhẹ. Giám đốc chương trình hỏi {A}: "Phóng hay hoãn?"
- Phóng | all+4 tr+5 gro+3 qd+2 | Một chấm sáng, rồi tiếng hò reo, rồi tín hiệu đầu tiên.
-- 25 | bud-5 tr-3 tin-2 | Nó bay 73 giây.
- Hoãn một tháng | bud-2 tr+2 gro+2~2 | Không có gì ngoạn mục. Vệ tinh lên quỹ đạo an toàn.
- Chuyển tiền sang trường học | tl+3 tr-4 bud+2 | Mô hình tên lửa được đặt ở sảnh bộ.

@cn_tingia cn tt -
Đoạn phim {A} chưa từng quay
Một đoạn phim giả cho thấy {A} nói rằng {C}. Mười triệu lượt xem trong một buổi sáng. Giọng nói giống đến mức người nhà cũng gọi hỏi.
C: sẽ khóa mọi tài khoản ngân hàng; sẽ bán một hòn đảo; người nghèo là do lười
- Phát trực tiếp, trả lời mọi câu hỏi | vc-3 tin+5 tr+3 | Phần hỏi đáp dài gấp ba dự kiến và vui gấp năm.
- Luật phạt nặng tin giả | gi+3 tr-6 tin-3 qh+2 #luat_mang | Câu hỏi là ai quyết định cái gì giả.
- Không phản ứng | all-3 tin-3 | Tin giả chết vì già, sau khi đã có cháu.

@cn_luatmang cn lt - #luat_mang
Cậu sinh viên và câu đùa
Luật chống tin giả vừa bắt một sinh viên vì một câu đùa về {A}. Mẹ cậu đứng trước cổng trại giam với hộp cơm.
- Trả tự do và sửa luật | tin+6 tr+7 qh-3 | Câu đùa đó, công bằng mà nói, khá buồn cười.
- Để tòa quyết định | tin-2 tr-4 | Tòa xử 14 tháng sau.
- Luật là luật | tr-10 tin-6 gi+2 qd+2 | Câu đùa được in lên áo.

@ct_lienminh ct dp - g:parl
Đối tác liên minh dọa rút
Đảng nhỏ trong liên minh của {A} đòi {C}. Không có họ, chính phủ mất đa số.
C: ghế Bộ trưởng Tài chính; bỏ luật thuế mới; một sân bay ở quê lãnh đạo đảng họ
- Nhượng bộ | qh+8 vc-5 tin-4 bud-4 thn+2 | Họ ở lại, và đã biết giá của mình.
- Mặc cả: cho một nửa | qh+3 vc-4 | Ký lúc hai giờ sáng, bút hết mực giữa chừng.
-- 35 | qh-12 vc-8 tin-3 | Họ bước ra, đóng cửa rất mạnh.
- Thách họ rời đi | qh-9 tin+4 vc+4 | Họ rời đi. Vài nghị sĩ của họ thì ở lại.

@ct_phuquyet ct lp 0 g:pres
Quốc hội gửi sang một dự luật kèm bẫy
Dự luật tăng lương giáo viên có thêm một điều khoản nhỏ ở trang 212: {C}. Ký hay phủ quyết đều có tiếng.
C: miễn thuế cho casino; ân xá cho ba cựu nghị sĩ; giảm quyền của kiểm toán
- Ký | ld+4 tl+4 thn+5 bud-4 qh+4 | Giáo viên vui. Trang 212 cũng có người vui.
- Phủ quyết, đọc trang 212 trên truyền hình | tin+7 qh-8 vc-4 tl-2 | Cả nước biết số trang đó.
- Trả lại, xin tách điều khoản | vc-6 tin+3 qh+1 tl+2 | Mất hai tháng, và họ gỡ nó ra.

@ct_bandanhdao ct hg 0 g:coll
Hai phe trong ban lãnh đạo
Phe cải cách muốn mở cửa nhanh. Phe thận trọng muốn giữ nhịp cũ. Cả hai đều chờ {A} lên tiếng trước hội nghị.
- Đứng về phe cải cách | gro+6 dn+5 tr+4 qd-5 vc-5 | Vài khuôn mặt cũ xin nghỉ vì sức khỏe.
- Đứng về phe thận trọng | qd+5 gi+4 gro-4 tr-5 vc+4 | Hội nghị kết thúc đúng giờ, không ai bất ngờ.
- Soạn nghị quyết để ai cũng thấy mình thắng | vc-3 qh+6 tin-1 | Văn bản có 14 chữ "tuy nhiên".

@ct_bebo ct nh -
Bộ trưởng và chiếc đồng hồ
Ảnh chụp cho thấy một bộ trưởng thân cận đeo chiếc đồng hồ bằng 30 năm lương. Giải thích hiện tại: {C}.
C: quà của mẹ vợ; hàng giả; mượn của bạn
- Cách chức trong ngày | tin+6 thn-4 vc-4 qh-2 | Bàn làm việc được dọn trước bữa trưa.
- Đình chỉ chờ điều tra | tin+1 qh+1 | Hai tháng sau, đồng hồ hóa ra là thật.
- Bảo vệ người của mình | tin-8 thn+4 vc+3 qh+2 #bao_che | Sự trung thành được ghi nhận, bởi cả hai phía.

@ct_bongchiecdongho ct dt - #bao_che
Chiếc đồng hồ thứ hai
Vị bộ trưởng mà {A} từng bảo vệ nay bị lộ một biệt thự ở nước ngoài. Báo chí in hai bức ảnh cạnh nhau: ông ta và {A}.
- Giao hồ sơ cho công tố | tin+3 thn-6 vc-6 qh-4 | Ông ta gọi bảy cuộc. {A} không nghe máy.
- Để ông ta từ chức trong danh dự | tin-7 thn+2 | Bữa tiệc chia tay có 200 khách.
- Nói đây là đòn chính trị | tin-11 all-3 qh+2 | Câu này từng hiệu quả, vào những năm khác.

@ct_bienban ct dt -
Biên bản họp kín nằm trên bàn phóng viên
Ai đó trong nội các đã đưa biên bản ra ngoài. Đoạn gây chú ý nhất là câu {A} nói về {C}.
C: người về hưu; các nghị sĩ; giới nhà giàu
- Xin lỗi vì câu nói | tin+2 gi+2 vc-3 | Bớt một cuộc khủng hoảng, thêm một ảnh chế.
- Truy tìm người làm lộ | vc-3 qh-5 tin-3 | Nội các giờ họp trong im lặng.
- Công khai mọi biên bản từ nay | tin+7 vc-5 thn-4 qh-4 | Các cuộc họp ngắn đi một nửa.

@ct_doilap ct ch + not:vn,cn g:pres,parl
Lãnh đạo phe đối lập gõ cửa
Không phóng viên, không trợ lý. "Chúng ta ghét nhau, điều đó ổn. Nhưng chuyện {C} thì phải làm cùng nhau."
C: lương hưu; nước sạch; trường học; cải cách tòa án
- Bắt tay, chia công bằng công trạng | qh+10 tin+5 vc+4 | Bức ảnh hai người cười khiến cả hai đảng khó chịu.
- Nhận ý tưởng, không nhận người | qh-4 vc+3 tin-2 | Người kia không gõ cửa lần nào nữa.
- Từ chối lịch sự | vc+2 qh-3 | Cánh cửa khép lại không tiếng động.

@ct_diaphuong ct hg -
Địa phương không chấp hành
Lãnh đạo {P} tuyên bố không thi hành lệnh của Thủ đô về {C}. Dân ở đó tung hô ông ta.
C: thuế mới; đóng cửa mỏ; phân bổ người nhập cư
- Cắt ngân sách chuyển về | bud+3 nd-7 qh-4 #vung_bat_man | Biển hiệu ở đó bắt đầu bỏ quốc huy.
- Cho phép ngoại lệ có thời hạn | tin+1 qh+3 vc-3 nd+3 | Bốn địa phương khác xin ngoại lệ trong tuần.
- Kiện ra tòa tối cao | tin+3 vc-3 | Tòa đứng về phía Thủ đô.
-- 40 | tin-3 vc-5 qh-4 | Tòa đứng về phía địa phương.

@ct_lykhai ct kh - #vung_bat_man not:vn,cn,ru
Lá phiếu ly khai
Vùng từng bị bỏ ngoài tai ở {P} tự tổ chức trưng cầu về quyền tự trị. Hàng người bỏ phiếu dài qua ba con phố.
- Trao quyền tự trị rộng | nd+6 tin+3 qd-8 qh-4 | Lá cờ mới bay cạnh lá cờ cũ.
- Đàm phán, rót vốn lớn | bud-9 nd+5 tin+2 | Cuộc trưng cầu thành cuộc mặc cả. Vậy cũng tốt.
- Cấm và niêm phong hòm phiếu | nd-9 tin-6 qd+5 world-3 | Hòm phiếu bị chở đi, ảnh thì không.

@ct_kenhiem ct nh 0 y>2
Ai sẽ là người kế tiếp?
Hai bộ trưởng trẻ nhất nội các bắt đầu đi thăm trại dưỡng lão và cho trẻ con chụp ảnh cùng. {A} vẫn đang tại vị.
- Giao cho cả hai việc khó | gro+3 tin+2 vc+2 | Một người tỏa sáng. Người kia học được nhiều.
- Chọn công khai một người | vc+6 qh-5 tin+1 | Người còn lại bắt đầu viết hồi ký.
- Điều cả hai đi xa | vc-2 qh-4 tr-3 | Đại sứ quán có hai nhân viên rất tham vọng.

@ct_trungcau ct lt 0 g:pres,parl
Một câu hỏi cho cả nước
Áp lực đòi trưng cầu dân ý về {C}. Các cuộc thăm dò chia đôi đúng một nửa.
C: quyền được chết; hợp pháp hóa cần sa y tế; hạ tuổi bầu cử xuống 16
- Tổ chức trưng cầu | bud-3 tin+6 tr+4 gi-3 | 78% cử tri đi bầu. Kết quả: 50,6%.
- Để Quốc hội quyết | qh+3 tin-2 | Các nghị sĩ cảm ơn, theo cách không thật lòng.
- Chưa phải lúc | gi+3 tr-5 | Người ta hỏi khi nào là lúc. Không ai đáp.

@ct_saula ct ch +
Lá thư của một em bé 8 tuổi
"Nhà cháu hết đèn đường ba năm rồi. Bố cháu bảo viết cho {A} cũng vô ích. Cháu cá với bố một cây kem."
- Sửa đèn và gửi một cây kem | tin+5 all+2 | Bức thư trả lời được đóng khung ở {P}.
- Rà soát mọi đèn đường cả nước | bud-3 ld+4 nd+4 tin+3 | Bốn trăm nghìn bóng đèn. Một cây kem.
- Chuyển cho bộ phận liên quan | tin-1 | Bố em bé thắng cược.

@tp_toahuy tp lp -
Tòa hủy chính sách của {A}
Tòa hiến pháp phán quyết rằng quy định về {C} là vi hiến, 5 phiếu thuận 4 phiếu chống.
C: kiểm tra điện thoại; thu hồi đất; trợ cấp có điều kiện
- Tuân thủ và soạn lại | tin+6 vc-3 qh+2 | Bản mới ngắn hơn và tốt hơn.
- Vận động sửa hiến pháp | vc-9 qh-5 tin-4 | Cuộc tranh luận nuốt trọn cả mùa.
- Lờ phán quyết đi | tin-12 tl-6 qd+2 world-4 thn+4 | Chánh án đọc lại phán quyết, chậm hơn, trước ống kính.

@tp_togiac tp lt -
Người phụ nữ với chiếc USB
Một nhân viên bộ [Quốc phòng/Xây dựng/Y tế] có bằng chứng sếp mình nhận hối lộ. Cô xin được bảo vệ. Sếp cô là người vận động tài chính cho {A}.
- Bảo vệ cô, mở cuộc điều tra | thn-8 tin+6 vc-7 qh-3 | Cô đổi tên, đổi thành phố. Vụ án mang tên cũ của cô.
- Nhận USB, hẹn gọi lại | thn+3 tin-2 #usb | Chiếc USB nằm trong ngăn kéo.
- Báo cho người bị tố cáo | thn+7 vc+5 tin-4 | Sáng hôm sau cô bị chuyển công tác.

@tp_usb tp tt - #usb
Chiếc USB trong ngăn kéo
Người phụ nữ năm ấy không chờ điện thoại nữa. Cô kể hết trên truyền hình, kể cả ngày giờ cô đưa chiếc USB cho {A}.
- Mở ngăn kéo, nhận lỗi | tin+1 thn-6 vc-6 | Ngày ghi trên phong bì khớp với lời cô.
- Nói không nhớ | tin-9 qh-3 | Camera hành lang nhớ.
- Mời cô đứng đầu cơ quan chống tham nhũng | tin+6 thn-8 qh-6 dn-3 | Cô nhận lời. Ngày đầu tiên, cô hỏi về ngăn kéo.

@tp_anxa tp lt 0
Đơn xin ân xá
Một [bà lão giết chồng vũ phu/cựu quân nhân trộm thuốc cho con/nhà báo bị kết tội lộ bí mật] ở {P} đã ngồi tù 11 năm. Hạn trả lời là nửa đêm nay.
- Ký ân xá | tin+3 tr+4 tl+2 gi-2 qh-2 | Cánh cổng mở lúc 6 giờ sáng. Trời có sương.
- Giảm án | tin+1 | Còn hai năm. Có lịch để gạch.
- Từ chối | gi+3 tr-4 | Đơn được trả lại, đóng dấu đỏ.

@tp_nhatu tp qs -
Nhà tù gấp ba sức chứa
Cuộc nổi loạn ở trại giam {P} kết thúc sau 14 giờ. Phạm nhân ngủ theo ca vì thiếu chỗ.
- Xây thêm nhà tù | bud-6 gi+3 une-1 | Phòng mới đầy trong hai năm.
- Thả tội nhẹ, cho lao động công ích | bud+2 tin-1 gi-4 tr+4 ld+1 | Công viên sạch hơn hẳn.
-- 25 | gi-7 tin-5 | Một người được thả tái phạm ngay tuần đầu.
- Dạy nghề trong tù | bud-3 une-2~10 tin+2 | Chiếc ghế ở phòng họp nội các là do họ đóng.

@tp_caicach tp ch + thn>40
Các thẩm phán trẻ xin được giám sát
Một trăm thẩm phán ký thư ngỏ: hãy công khai tài sản của chúng tôi, và của tất cả mọi người.
- Làm đúng như họ xin, bắt đầu từ {A} | thn-9 tin+8 vc-3 qh-5 | Cả nước biết {A} còn nợ tiền mua xe.
- Chỉ áp dụng cho ngành tòa án | thn-4 tin+3 | Một bước. Bước đó có thật.
- Cảm ơn và cất thư | tin-4 tr-3 | Một trăm chữ ký, không hồi âm.

@tp_oansai tp tt -
Hung thủ thật ra đầu thú
Người đàn ông ở {P} đã ngồi tù 17 năm vì tội của kẻ khác. Ông bước ra với một túi ni lông và hỏi đường về nhà.
- Xin lỗi trước toàn dân và bồi thường | bud-2 tin+6 ld+3 | Ông chỉ hỏi: "Mẹ tôi có nghe được không?"
- Rà lại mọi án nặng | bud-4 tin+5 thn-3 qh-2 | Có thêm bốn người như ông.
- Bồi thường theo khung | bud-1 tin-4 | Mười bảy năm, nhân với mức lương tối thiểu.

@an_tainan an dt -
Trực thăng rơi trong buổi diễn tập
Chín binh sĩ thiệt mạng ở {P}. Các phi công đã cảnh báo về {C} từ hai năm trước.
C: phụ tùng quá hạn; lịch bay dày đặc; nhà thầu bảo dưỡng
- Dừng bay cả phi đội, thay thiết bị | bud-6 qd+7 tin+2 | Các phi công mời {A} một ly rượu ở bếp ăn.
- Đến dự lễ tang, hứa điều tra | qd+3 tin+2 vc-2 | {A} đứng dưới mưa cho đến khi người cuối cùng rời đi.
- Gọi đó là rủi ro nghề nghiệp | qd-11 tin-4 | Câu nói được viết bằng phấn lên cửa nhà chứa máy bay.

@an_muasam an dt -
Chiếc tàu giá gấp đôi
Hợp đồng [tàu tuần tra/xe bọc thép/radar] đắt gấp đôi giá các nước khác mua. Các tướng lĩnh nói hãy ký nhanh.
- Hủy hợp đồng | bud+5 qd-8 thn-5 tin+3 | Phòng họp Bộ Quốc phòng lạnh đi vài độ.
- Ký | bud-8 qd+6 thn+5 | Tàu về, kèm vài chiếc xe không có trong hợp đồng.
- Đấu thầu lại công khai | bud-3 qd-3 thn-4 tin+3 | Chậm một năm, rẻ một phần ba.

@an_luongquan an qs - qd<52
Binh lính than lương
Một hạ sĩ ở {P} đăng ảnh bữa ăn của đơn vị: cơm, nước mắm, và một quả trứng chia đôi. Ảnh được các sĩ quan chia sẻ lại.
- Tăng lương toàn quân | bud-8 qd+11 ld-2 | Nhà ăn có thịt. Doanh trại có tiếng cười.
- Cách chức đơn vị hậu cần, kiểm toán | qd+5 thn-4 bud-1 | Nửa quả trứng còn lại được tìm thấy trong tài khoản một đại tá.
- Phạt người đăng ảnh | qd-9 tin-4 tr-3 | Hôm sau có hai trăm bức ảnh bữa ăn.

@an_buonlau an dt -
Đường dây ở bến đêm
Cảnh sát lần ra mạng buôn lậu lớn ở {P}. Danh sách bảo kê có một vị tướng và hai nghị sĩ.
- Bắt tất cả cùng đêm | thn-8 tin+6 qd-7 qh-6 | Bốn mươi ba cánh cửa mở cùng lúc 4 giờ sáng.
- Bắt đầu từ cấp dưới | thn-3 tin+1 qd-1 | Cấp trên có thêm thời gian để quên.
- Thương lượng: nộp phạt, rút lui | bud+6 thn+4 tin-5 qd+3 | Một khoản thu bất thường xuất hiện trong ngân sách.

@an_cuuho an ch +
Đội cứu hộ của {Q} gây chú ý thế giới
Đội cứu nạn vừa đưa 12 thợ mỏ ở {P} lên sau 9 ngày. Cả thế giới xem trực tiếp.
- Lập trung tâm huấn luyện cứu hộ quốc tế | bud-4 world+4 qd+3 | Học viên đến từ hai mươi nước.
- Thăng cấp và tăng trang bị | bud-3 qd+6 tin+2 | Chú chó của đội cũng có huy chương.
- Điều tra vì sao mỏ sập | tin+4 ld+5 dn-4 | Câu hỏi đúng, vào lúc không ai muốn hỏi.

@an_nghiavu an lt 0
Có nên bắt buộc nhập ngũ?
Bộ Quốc phòng nói thiếu người. Thanh niên nói thiếu việc và thiếu nhà, không thiếu quân phục.
- Nghĩa vụ 12 tháng cho mọi người | qd+8 tr-9 gi+3 une-3 bud-4 | Con của các bộ trưởng cũng có tên. {A} kiểm tra hai lần.
- Cho chọn: quân ngũ hoặc phục vụ cộng đồng | qd+3 tr-2 bud-4 gi+3 | Viện dưỡng lão bỗng có rất nhiều người trẻ.
- Quân đội chuyên nghiệp, lương cao | bud-7 qd+4 tr+3 | Ít người hơn, giỏi hơn, đắt hơn.

@tin_don an dt - q
Tin đồn trong doanh trại
Giám đốc tình báo đóng cửa lại rồi mới nói: "Ba sĩ quan cấp cao ăn tối cùng nhau bốn lần trong tháng. Họ không nói về thể thao."
- Mời họ đến nói chuyện, hứa tăng ngân sách | bud-7 qd+12 vc-3 | Họ thề trung thành. Một người tránh ánh mắt.
- Điều chuyển cả ba trong đêm | qd+6 vc-7 | Ba chiếc xe, ba hướng khác nhau.
-- 35 | qd-9 tin-3 | Một người đã được báo trước.
- Lên truyền hình kêu gọi dân bảo vệ hiến pháp | tin+7 qd-3 tr+4 ld+3 vc-4 | Đèn cửa sổ khắp Thủ đô sáng suốt đêm.

@sau_daochinh tp lt 0 q
Những người ngồi ở ghế bị cáo
Âm mưu đảo chính thất bại. Mười bảy sĩ quan chờ phán quyết, người trẻ nhất 24 tuổi. Quân đội đang quan sát rất kỹ.
- Xét xử công khai, đúng luật | tin+7 qd-2 world+3 | Phiên tòa dài bảy tuần. Không ai bị ngắt lời.
- Khoan hồng cho cấp dưới | qd+8 tin+1 | Người 24 tuổi được về. Anh sẽ không quên.
- Thanh lọc sâu quân đội | qd-9 thn-2 tin-3 vc+6 | Những chiếc ghế trống được lấp bằng người biết vâng lời.

@vh_chungket vh ch +
Cả nước thức đến nửa đêm
Đội tuyển [bóng đá/bóng chuyền nữ/bóng rổ] lần đầu vào chung kết. Huấn luyện viên mời {A} đến xem.
- Đến sân, ngồi khán đài thường | tin+3 all+2 | Thua ở loạt luân lưu. Không ai nhớ điều đó, người ta nhớ {A} khóc.
- Cho cả nước nghỉ nửa ngày | all+5 gro-1 | Ngày làm việc kém hiệu quả nhất và hạnh phúc nhất năm.
- Xem ở nhà, tránh mang tiếng | all-1 | Bức ảnh khán đài có một ghế trống.

@vh_disan vh dr -
Khu phố cổ hay khách sạn 40 tầng
Nhà đầu tư muốn thay khu phố 300 năm ở {P} bằng khách sạn và trung tâm thương mại. Hạn trả lời là cuối tháng.
- Giữ nguyên, trùng tu | bud-4 gi+5 tr+3 dn-4 | Thợ mộc già tìm được ba người học việc.
- Cho xây | dn+6 gro+5 gi-6 tin-2 une-2 | Sảnh khách sạn có treo ảnh khu phố cũ.
- Giữ mặt tiền, xây bên trong | dn+2 gro+2 gi-1 | Ai cũng chê một chút. Dấu hiệu của thỏa hiệp.

@vh_daihoi vh dr +
Đăng cai đại hội thể thao
{Q} có cơ hội đăng cai. Các nước trước đây: hai nước lãi, bốn nước còn để lại sân vận động cho cỏ mọc.
- Đăng cai thật lớn | bud-14 gro+9~4 world+4 all+3 | Mười bảy ngày mà cả thế giới nhìn về đây.
-- 35 | bud-19 world+1 tin-4 | Mái sân vận động xong sau lễ bế mạc.
- Đăng cai tiết kiệm, dùng sân cũ | bud-5 gro+4~4 world+2 tr+3 | Báo chí nước ngoài gọi là "đại hội tử tế nhất".
- Rút lui | bud+1 tr-3 tl+2 | Tiền được giữ lại. Pháo hoa thì không.

@vh_tuongdai vh hg 0
Bức tượng ở quảng trường
Nhân vật trên bệ đá từng khai sinh thành phố {P}, và từng bán nô lệ. Đêm qua có người đổ sơn đỏ.
- Chuyển vào bảo tàng | tr+6 gi-5 tin+1 | Bệ đá để trống. Trẻ con leo lên chơi.
- Lau sạch, giữ nguyên | gi+5 tr-6 nd+2 | Sơn đỏ trở lại mỗi tháng.
- Giữ tượng, dựng thêm bia sự thật | tin+3 tr+2 | Người ta dừng lại lâu hơn trước.

@vh_phim vh tt +
Bộ phim chế giễu {A}
Phim hài về một {G} vụng về đứng đầu phòng vé. Diễn viên chính có kiểu tóc rất giống {A}.
- Đến buổi chiếu, cười to nhất rạp | tin+5 tr+6 tl+3 | Đạo diễn ngồi cạnh, toát mồ hôi.
- Phớt lờ | tr+1 | Phim có phần hai.
- Yêu cầu cắt vài cảnh | tr-9 tin-6 tl-4 #luat_mang | Những cảnh bị cắt là những cảnh được xem nhiều nhất.

@vh_ngonngu vh lt 0
Ngôn ngữ còn bảy người nói
Bảy cụ già ở {P} là những người cuối cùng nói một thứ tiếng cổ. Người trẻ nhất 79 tuổi. Một cô giáo xin tiền ghi âm.
- Cấp tiền và mở lớp | bud-1 nd+4 tr+3 tin+2 | Lớp đầu có 22 đứa trẻ. Một cụ khóc khi nghe chúng đếm đến mười.
- Ghi âm lưu trữ | tin+1 | Mười bốn giờ băng, trong phòng lạnh.
- Có việc cấp bách hơn | nd-4 tin-2 | Đến mùa đông còn năm người.

@vh_nhacsi vh ch +
Bài hát không ai đặt hàng
Một ca sĩ đường phố ở {P} viết bài về thời khó khăn. Nó vang lên trong mọi chuyến xe, cả ở mấy nước bên cạnh.
- Mời hát trong ngày quốc khánh | all+3 tr+4 | Cô hát cả câu chê chính phủ. {A} vỗ tay.
- Lập quỹ cho nghệ sĩ trẻ | bud-2 tr+6 gro+2~10 | Đơn xin tài trợ có một bài thơ về thuế.
- Dùng làm nhạc tuyên truyền | tr-4 gi+2 | Cô ca sĩ xin gỡ xuống.
`);
})(typeof window !== 'undefined' ? window : globalThis);
