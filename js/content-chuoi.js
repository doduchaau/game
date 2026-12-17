// Đợt 4: 25 chuỗi dài, mỗi chuỗi 4 chặng. Mã ch_<tên><chặng>. sau:N là số tháng tới chặng kế.
// N: tên chuỗi (chỉ ở chặng 1).
// 1: 2: 3:  câu mở đầu theo lựa chọn ở chặng ngay trước.
// -1 -2 -3  phương án thứ ba của chặng 3, tùy lựa chọn ở chặng 1.
// =1 =2 =3  kết cục của lựa chọn ở chặng 1, cộng thêm khi quyết xong chặng 4.
(function (root) {
  root.WLS.addContent(String.raw`
@ch_dap1 ht dr 0 not:sg bo:nl sau:8
Con đập lớn nhất lịch sử
N: Con đập lớn
Kỹ sư trình bản vẽ một con đập đủ điện cho nửa nước. Thung lũng phía sau nó có 31 ngôi làng, và một quán trà mở từ thời ông nội của kỹ sư trưởng.
- Xây đúng bản vẽ lớn | bud-8 gro+3 nd-4 | Tấm bản vẽ được đóng khung. Quán trà vẫn bán, giá vẫn cũ.
- Xây nhỏ hơn, giữ lại 20 làng | bud-5 mt-1 nd-1 | Kỹ sư trưởng xóa một nửa bản vẽ và giữ cục tẩy làm kỷ niệm.
- Xây nhiều đập nhỏ | bud-6 mt+2 gro-1 | Bản đồ có thêm 40 chấm xanh. Không chấm nào đủ lớn để cắt băng.

@ch_dap2 xh hg - bo:nl sau:9
Những người không chịu dời đi
1: Con đập lớn đã đổ xong phần móng.
2: Con đập cỡ vừa đã đổ xong phần móng.
3: Đập nhỏ đầu tiên đã đổ xong phần móng.
Còn 200 gia đình không ký giấy di dời. Họ trồng thêm cây ăn quả, loại phải bảy năm mới có trái.
- Trả gấp ba để họ đi | bud-5 nd+2 | Một nửa ký ngay. Nửa kia hỏi giá của bảy năm là bao nhiêu.
- Cưỡng chế theo luật | nd-6 tin-4 gro+2 | Xe ủi dừng lại trước một cây xoan, rồi đi vòng qua nó.
- Dời cả làng, theo đúng hình cũ | bud-7 nd+4 gi+3 | Làng mới giữ nguyên hàng xóm cũ, kể cả những người ghét nhau.

@ch_dap3 ht dt - bo:nl sau:8
Vết nứt số mười bảy
1: Các gia đình cuối cùng đã nhận tiền và rời thung lũng.
2: Thung lũng đã trống sau đợt cưỡng chế.
3: Làng mới trên đồi đã lên đèn.
Một thợ bê tông phát hiện vết nứt dài bằng cánh tay trên thân đập. Nhà thầu nói đó là "nếp nhăn của tuổi trẻ".
- Dừng thi công, kiểm tra toàn bộ | bud-5 gro-2 tin+3 | Đếm được 64 vết nứt. Vết số mười bảy là vết hiền nhất.
- Vá lại và đi tiếp | gro+2 thn+3 tin-2 | Lớp vữa mới sáng màu hơn một chút.
-1 Hạ mực nước của đập lớn xuống hai phần ba | gro-3 mt+2 tin+2 | Đập lớn nhất lịch sử trở thành đập lớn thứ ba. Không ai nứt thêm.
-2 Dùng số tiền tiết kiệm được để gia cố | bud-2 tin+3 | Vì đã xây nhỏ hơn, vẫn còn tiền để làm cho đúng.
-3 Bỏ đập này, các đập khác chạy bù | gro-1 tin+3 | Một chấm trên bản đồ tắt đi. Ba mươi chín chấm còn lại vẫn sáng.

@ch_dap4 ht ch + bo:nl
Ngày mở cửa xả
1: Sau đợt kiểm tra, con đập muộn nửa năm nhưng chắc chắn.
2: Con đập xong đúng hẹn, với nhiều chỗ vữa mới.
3: Con đập xong theo phương án điều chỉnh.
{A} được mời bấm nút phát điện. Chủ quán trà năm xưa cũng có mặt, mang theo một ấm nước.
- Dành điện giá rẻ cho dân đã dời đi | bud-3 nd+6 tin+3 | Ấm nước đầu tiên sôi bằng điện của con đập.
- Dành điện cho nhà máy | gro+6 dn+5 nd-3 | Ba nhà máy mở cửa trong một tháng.
- Bán điện ra nước ngoài | bud+6 world+3 tin-2 | Dòng điện đi qua đường dây xuất khẩu mà không cần hộ chiếu.
=1 gro+6 mt-5 | Con đập lớn cho nhiều điện nhất. Phía hạ lưu, cá không còn về.
=2 gro+3 tin+2 | Hai mươi ngôi làng được giữ lại đã mở nhà nghỉ bên hồ.
=3 mt+4 nd+3 | Những con đập nhỏ có tổng công suất kém hơn, và không con sông nào bị chặn hẳn.

@ch_tien1 ns qs 0 bo:tc sau:7
Đồng tiền không có tờ nào
N: Đồng tiền số
{X} đang được trả bằng điện thoại ở khắp nơi. Ngân hàng trung ương muốn phát hành tiền số quốc gia. Một câu hỏi còn để ngỏ: nhà nước có được xem ai mua gì không?
- Nhà nước xem được mọi giao dịch | thn-4 tin-3 tr-3 | Thống kê đầu tiên: cả nước mua kem nhiều nhất lúc 22 giờ.
- Ẩn danh hoàn toàn, như tiền giấy | tr+3 tin+2 thn+3 | Không ai biết ai mua gì. Các cơ quan thuế thở dài.
- Ẩn danh với khoản nhỏ, kiểm tra khoản lớn | vc-3 tin+1 | Ngưỡng "nhỏ" được tranh luận bằng đơn vị tủ lạnh.

@ch_tien2 xh dr 0 bo:tc sau:6
Bà cụ và cái điện thoại gập
1: Tiền số có kiểm soát đã chạy thử ở ba tỉnh.
2: Tiền số ẩn danh đã chạy thử ở ba tỉnh.
3: Tiền số hai mức đã chạy thử ở ba tỉnh.
Giới trẻ bỏ hẳn ví. Một bà cụ không mua được bánh mì, vì tiệm không còn nhận tiền giấy. Câu chuyện của bà lên trang nhất.
- Bắt mọi tiệm phải nhận tiền giấy | gi+5 dn-3 | Bà cụ mua một ổ bánh bằng tờ tiền phẳng phiu nhất.
- Phát thẻ và dạy người già | bud-3 gi+3 tr+1 | Lớp học nhanh chóng chuyển sang dạy cách gọi video cho cháu.
- Hẹn ngày bỏ tiền giấy | gro+3 gi-6 thn-2 | Nhiều người già bắt đầu tin vào ngăn tủ hơn ngân hàng.

@ch_tien3 an kh - bo:tc sau:7
Bốn giờ không ai mua được gì
1: Tiền giấy vẫn còn trong mọi tiệm, và hôm nay ai cũng nhớ ra điều đó.
2: Người già đã có thẻ, và hôm nay thẻ nào cũng báo lỗi.
3: Tiền giấy sắp hết hạn, và hôm nay ai cũng tiếc nó.
Hệ thống tiền số sập bốn giờ. Cả nước đứng trước quầy thu ngân, nhìn nhau. Ở vài nơi, người ta bắt đầu ghi nợ vào giấy.
- Xây hệ thống dự phòng | bud-5 tin+2 | Hệ thống thứ hai nằm trong một ngọn núi, rất mát.
- Cho ngân hàng tư vận hành | bud+2 dn+3 tin-2 | Ứng dụng mới đẹp hơn và có quảng cáo.
-1 Dùng dữ liệu đã lưu để khôi phục từng đồng | tin+3 tr-2 | Vì mọi giao dịch đều được ghi lại, không ai mất một xu. Nhiều người thấy hơi rợn.
-2 Cho phép trả tiền trực tiếp giữa hai điện thoại | tr+4 thn+2 tin+2 | Tiền ẩn danh không cần máy chủ. Các cơ quan thuế thở dài lần nữa.
-3 Cho khoản nhỏ chạy không cần mạng | bud-2 tin+4 | Lần sập sau, bánh mì vẫn bán được. Tủ lạnh thì chờ.

@ch_tien4 ns lp 0 bo:tc
Đồng tiền một tuổi
1: Hệ thống dự phòng chưa phải dùng lần nào.
2: Ngân hàng tư vận hành trơn tru và thu phí đều đặn.
3: Cách sửa sau sự cố đã được ba nước khác xin học hỏi.
Tiền số tròn một năm. {QH} muốn một đạo luật cố định vai trò của nó, và hỏi ai được bật công tắc khóa ví của một người.
- Chỉ tòa án | tin+5 tr+3 vc-3 | Công tắc được đặt trong phòng xử, dưới một lớp kính.
- Bộ Tài chính, khi khẩn cấp | thn-3 tin-4 inf-2 | Chữ "khẩn cấp" được định nghĩa trong chín trang.
- Không ai cả | tr+5 thn+3 dn+2 | Công tắc bị tháo. Người thợ giữ lại con ốc.
=1 thn-5 tr-4 | Tham nhũng giảm rõ, vì phong bì không còn chỗ để giấu. Người trẻ bắt đầu đổi hàng lấy hàng.
=2 tr+3 thn+4 | Đồng tiền ẩn danh được yêu thích nhất ở những nơi không ai muốn nói tên.
=3 tin+4 gro+2 | Giải pháp nửa vời hóa ra là giải pháp không ai phàn nàn.

@ch_benh1 yt kh - bo:yt sau:2
Chín người cùng ho một kiểu
N: Căn bệnh lạ
Một bác sĩ ở {P} gửi thư: chín bệnh nhân, cùng một cơn ho lạ, không liên quan đến nhau. Bà viết thêm: "Có thể tôi lo quá. Tôi mong là vậy."
- Cách ly cả khu ngay | gro-3 tin+1 dn-3 | Con phố im đến mức nghe được tiếng máy giặt.
- Điều tra lặng lẽ trước | vc-1 | Ba nhà khoa học đến, giả làm khách du lịch.
- Công bố hết, nhờ thế giới giúp | world+4 tin+2 dn-4 | Trong một đêm có 300 phòng thí nghiệm cùng nhìn vào một giọt nước.

@ch_benh2 yt qs - bo:yt sau:4
Bốn nghìn giường bệnh
1: Khu bị cách ly sớm, và bệnh đi chậm hơn dự đoán.
2: Cuộc điều tra cho ra một cái tên virus và thêm 600 ca.
3: Nhờ thế giới giúp, xét nghiệm có sau ba tuần.
Bệnh đã ra khỏi {P}. Bộ Y tế cần quyết định ưu tiên: đóng cửa, mở cửa, hay chỉ bảo vệ người yếu.
- Đóng cửa cả nước sáu tuần | gro-7 all+1 gi+4 une+3 | Người ta học làm bánh. Bột mì hết trước cả thuốc.
- Giữ mở cửa, tăng giường bệnh | bud-6 gro-2 gi-5 dn+3 | Trường thể thao biến thành phòng bệnh. Bảng tỷ số vẫn sáng.
- Chỉ bảo vệ người già và người bệnh | bud-3 gi+2 tr-2 gro-3 | Cháu chào bà qua cửa kính. Bà giơ lên một đĩa bánh.

@ch_benh3 cn dr 0 bo:yt sau:5
Liều vắc xin đầu tiên
1: Cả nước vừa mở cửa lại và chớp mắt vì nắng.
2: Nền kinh tế còn đứng, và các bác sĩ thì ngủ đứng.
3: Những ô cửa kính đầy dấu tay trẻ con.
Phòng thí nghiệm của {Q} có một loại vắc xin hiệu quả, nhưng mới thử trên 900 người. Chờ đủ dữ liệu mất thêm bốn tháng.
- Tiêm ngay cho ai tình nguyện | all+2 tin+1 | Hàng người xếp từ lúc nửa đêm, có mang theo ghế.
-- 25 | tin-6 gi-2 | Một lô bị hỏng lạnh. Niềm tin cũng vậy.
- Chờ đủ dữ liệu | tin+4 gi-4 | Bốn tháng dài. Báo cáo cuối cùng dày và yên tâm.
-1 Thử trước ở khu từng bị cách ly | tin+3 all+1 | Người dân con phố đó nói họ đã quen là người đầu tiên.
-2 Đổi công thức lấy vắc xin của nước khác | world+3 all+2 tin-2 | Vì đã giấu tin ban đầu, ta phải trả giá cao hơn.
-3 Cùng sản xuất với các nước đã giúp | world+6 bud+3 all+1 | Trên nhãn lọ có tên của 14 phòng thí nghiệm.

@ch_benh4 yt lt 0 bo:yt
Bác sĩ viết lá thư đầu tiên
1: Phần lớn người dân đã tiêm, sớm hơn mọi nước khác.
2: Vắc xin đến muộn nhưng không ai nghi ngờ nó.
3: Vắc xin đến theo một con đường không ai ngờ.
Dịch đã lùi. Vị bác sĩ viết lá thư đầu tiên hỏi {A}: lần tới, ai sẽ được quyền nói trước, và có bị phạt không nếu nói sai?
- Luật bảo vệ người báo động sớm | tin+5 tl+3 | Hộp thư mới nhận 40 báo động mỗi tuần. Ba mươi chín là cảm cúm.
- Lập cơ quan phòng dịch thường trực | bud-5 all+1 gi+3 | Một căn phòng đầy người chờ điều họ mong không đến.
- Trao huân chương và trở lại bình thường | tin+1 gro+3 | Bà đeo huân chương vào ca trực tối hôm đó.
=1 gi+3 dn-2 | Con phố bị cách ly đầu tiên được xem là nơi đã cứu cả nước. Vài cửa tiệm ở đó không mở lại.
=2 tin-5 | Báo chí tìm ra ngày mà chính phủ biết tin, và ngày mà người dân được biết.
=3 world+4 tin+2 | Nhiều nước gọi cách làm này là khuôn mẫu. Họ dùng tên của {Q} cho nó.

@ch_togiac1 ct dt - bo:tt sau:4
Chiếc túi vải để ở quầy lễ tân
N: Người tố giác
Một kế toán để lại trước Bộ thanh tra một chiếc túi vải: 4.000 trang chứng từ về các hợp đồng công. Người đó chỉ xin một điều, là đừng hỏi tên.
- Bảo vệ danh tính, điều tra kín | thn-2 vc-2 | Trong hồ sơ, người đó được gọi là "Túi Vải".
- Công bố hết ngay hôm nay | tin+4 dn-4 qh-4 | Cả nước thức đêm đọc chứng từ. Nhiều người lần đầu hiểu chữ "phụ lục".
- Trả túi lại, yêu cầu làm theo quy trình | qh+3 tin-3 thn+2 | Quy trình cần một chữ ký. Chữ ký là của người bị tố.

@ch_togiac2 ct dt - bo:tt sau:5
Cái tên ở trang 2.711
1: Cuộc điều tra kín đã đọc đến trang 2.711.
2: Người dân đã đọc đến trang 2.711 trước cả thanh tra.
3: Một bản sao của chiếc túi vải vừa xuất hiện trên mạng.
Trang đó có tên một người thân cận của {A}. Người ấy nói chữ ký là thật, còn ký cái gì thì không nhớ.
- Đình chỉ ngay người thân cận | tin+5 vc-5 thn-3 | Văn phòng bên cạnh trống. Cái cây trong đó được giao cho người khác tưới.
- Chờ kết luận rồi mới xử | tin-3 vc+1 | Mỗi ngày báo chí đếm một con số trên trang nhất.
- Nhận lỗi trước truyền hình | tin+3 vc-3 all+1 | Bài phát biểu dài ba phút. Không có câu nào bắt đầu bằng "tuy nhiên".

@ch_togiac3 tp dp - bo:tt sau:6
Nhà thầu muốn mặc cả
1: Việc đình chỉ khiến nhiều người khác bắt đầu nhớ ra điều mình đã ký.
2: Bản kết luận vẫn chưa xong, và con số trên trang nhất đã lên 140.
3: Lời nhận lỗi khiến các nhân chứng mạnh dạn hơn.
Nhà thầu lớn nhất đề nghị trả lại một nửa số tiền và khai hết, đổi lấy việc không phải ngồi tù.
- Nhận đề nghị | bud+6 thn-5 tin-3 | Bản khai dài đến mức phải có mục lục.
- Từ chối, đưa ra tòa | tin+4 thn-3 bud-2 | Phiên tòa được truyền hình. Giờ chiếu phim bị lùi.
-1 Cho Túi Vải đối chất qua rèm | thn-6 tin+3 | Vì danh tính được giữ kín, người đó chịu nói. Giọng rất bình tĩnh.
-2 Để người dân góp chứng cứ | thn-4 all+1 dn-2 | Một cụ già tìm ra lỗi cộng mà ba kiểm toán viên bỏ sót.
-3 Xin lỗi người tố giác và mời trở lại | tin+3 vc-3 thn-4 | Người đó quay lại, với một chiếc túi to hơn.

@ch_togiac4 ct lp 0 bo:tt
Luật mang tên chiếc túi
1: Tiền đã về ngân khố, và nhà thầu đã về nhà.
2: Bản án đã tuyên, đúng vào giờ chiếu phim.
3: Lời khai mới đã khép lại phần khó nhất của vụ án.
{QH} soạn luật bảo vệ người tố giác, dân gọi là "Luật Túi Vải". Doanh nghiệp xin thêm hình phạt cho người tố sai.
- Bảo vệ tối đa | thn-6 tin+3 dn-3 | Cửa hàng túi vải trước cổng bộ bán hết trong một ngày.
- Bảo vệ, kèm phạt nếu cố ý tố sai | thn-3 dn+2 tin+1 | Cả hai phía đều nói mình thắng.
- Chưa cần luật | qh+4 tin-4 thn+3 | Quầy lễ tân được dặn không nhận đồ không rõ chủ.
=1 tin+3 | Đến nay vẫn không ai biết Túi Vải là ai. Mỗi năm có một tấm thiệp gửi đến, không ký tên.
=2 tin+2 tl-2 | Người tố giác bị nhận ra trong một tuần. Người đó đã đổi nghề và đổi thành phố.
=3 thn+3 tin-2 | Nhiều người nhớ lần đầu chiếc túi bị trả lại. Họ không mang túi của mình đến.

@ch_trang1 cn dr + bo:kc sau:9
Con tàu lên mặt trăng
N: Lên mặt trăng
Các nhà khoa học xin tiền đưa một con tàu nhỏ lên mặt trăng. Con tàu chỉ bằng cái tủ lạnh. Họ đã đặt tên cho nó trước khi xin tiền.
- Duyệt toàn bộ | bud-6 tr+5 | Phòng điều khiển được xây trong một rạp chiếu phim cũ.
- Duyệt một nửa, nửa kia kêu gọi quyên góp | bud-3 tr+4 all+1 | Học sinh góp tiền lẻ. Tên các em được khắc lên một con ốc.
- Mời một nước khác làm chung | bud-3 world+3 tr+2 | Hai nhóm kỹ sư tranh luận bằng hai hệ đo lường.

@ch_trang2 cn tt - bo:kc sau:8
Quả tên lửa đầu tiên rơi xuống biển
1: Tiền đủ, người đủ, và thời tiết hôm ấy rất đẹp.
2: Một triệu người góp tiền đã cùng xem trực tiếp.
3: Hai nước cùng đếm ngược, lệch nhau nửa giây.
Tên lửa bay được 80 giây. Trong phòng điều khiển, không ai nói gì suốt bốn phút. Rồi có người bắt đầu ghi chép.
- Làm lại từ đầu | bud-5 tr+4 tin+1 | Trên bảng có dòng chữ: "Lần này ốc vặn chiều kia".
- Thuê tên lửa của nước khác | bud-3 world+2 tr-1 | Con tàu tủ lạnh lên đường trong thùng xốp.
- Dừng chương trình, giữ lại nhóm kỹ sư | bud+2 tr-4 | Họ làm máy bơm nước, và đặt tên cho từng cái.

@ch_trang3 gd tt + bo:kc sau:7
Giọng nói từ xa
1: Lần phóng thứ hai thành công, và cả nước học được từ "quỹ đạo".
2: Con tàu đi nhờ tên lửa của người khác đang đến gần mặt trăng.
3: Nhóm kỹ sư làm máy bơm đã lén hoàn thiện con tàu vào buổi tối, và một trường đại học trả tiền phóng.
Trước khi đáp, con tàu có thể phát một câu nói của loài người ở {Q}. Phải chọn giọng của ai.
- Giọng của {A} | tin+2 vc+3 tr-2 | Câu nói dài sáu giây. Đã thu 41 lần.
- Giọng một em bé bảy tuổi | tr+4 all+2 | Em nói: "Chào mặt trăng, ở đây đang là giờ ngủ trưa."
-1 Tiếng các nhà khoa học ở rạp chiếu phim cũ | tr+3 tin+2 | Lẫn trong đó có tiếng ai đó bóc kẹo.
-2 Đọc tên những em đã góp tiền lẻ | tr+5 all+2 | Mất 19 phút. Không ai tắt đài.
-3 Hai câu, bằng hai thứ tiếng | world+5 tr+2 | Cả hai câu đều có nghĩa là "chúng tôi đến rồi".

@ch_trang4 cn ch + bo:kc
Chiếc tủ lạnh trên mặt trăng
1: Giọng của {A} đã vang lên giữa im lặng.
2: Câu chào của em bé được in lên áo khắp nơi.
3: Lời nhắn từ con tàu khiến nhiều người lớn phải quay mặt đi.
Con tàu đáp xuống, hơi nghiêng. Nó hoạt động tốt và gửi về 600 tấm ảnh. Giờ các nhà khoa học lại đứng trước cửa phòng {A}.
- Duyệt chuyến tiếp theo, có người lái | bud-9 tr+6 gro+4~20 | Ở vòng tuyển đầu tiên có 70.000 người, gồm một ông cụ 82 tuổi.
- Biến công nghệ thành sản phẩm trên mặt đất | gro+5 dn+5 tr-1 | Một loại chảo mới không dính bất cứ thứ gì.
- Dừng ở đây, khi còn đẹp | bud+3 tin+1 tr-3 | Phòng điều khiển lại chiếu phim. Phim đầu tiên nói về mặt trăng.
=1 tr+3 gro+3 | Ngành vũ trụ của {Q} giờ có nghìn kỹ sư trẻ, do chính nhà nước nuôi lớn.
=2 all+3 | Con ốc khắc tên học sinh vẫn nằm trên mặt trăng. Có em nay đã thành kỹ sư.
=3 world+5 | Nước cùng làm ngỏ ý làm chung một cây cầu, lần này bằng một hệ đo lường.

@ch_thudo1 ht dr 0 not:sg bo:dp sau:10
Một thủ đô chưa có trên bản đồ
N: Thủ đô mới
Thủ đô đang lún, kẹt xe và hết chỗ đặt nghĩa trang. Có người đề xuất xây thủ đô mới trên một vùng đất trống. Nơi ấy hiện có 12 con bò.
- Xây thủ đô mới | bud-9 gro+4 gi-3 | Viên đá đầu tiên được đặt. Một con bò đứng xem.
- Chỉ dời một nửa số bộ | bud-5 gro+2 ld-1 | Các bộ rút thăm. Bộ trúng thăm không cười.
- Ở lại, cứu thủ đô cũ | bud-6 gi+4 | Kế hoạch đầu tiên là bơm nước xuống đất để nó bớt lún.

@ch_thudo2 ct dt - bo:dp sau:8
Ai mua đất trước
1: Giá đất quanh thủ đô mới đã tăng 40 lần.
2: Giá đất quanh khu hành chính mới đã tăng 15 lần.
3: Giá nhà ở những quận sắp được cứu đã tăng gấp ba.
Thanh tra tìm ra người mua nhiều nhất đã mua ba tuần trước khi có công bố. Người đó đi ăn tối với ba nghị sĩ.
- Thu hồi toàn bộ đất đó | thn-5 tin+4 dn-4 qh-4 | Ba nghị sĩ cùng nhớ ra mình ăn chay và không hề ăn tối.
- Đánh thuế thật nặng | bud+6 dn-2 thn-1 | Người mua nộp thuế và vẫn lãi.
- Bỏ qua để kịp tiến độ | gro+3 thn+5 tin-4 | Công trường chạy ngày đêm. Bữa tối cũng vậy.

@ch_thudo3 xh hg 0 bo:dp sau:9
Công chức không muốn dọn nhà
1: Đất đã về tay nhà nước và các tòa nhà đang mọc lên.
2: Tiền thuế đất đủ xây thêm một nhà ga.
3: Các tòa nhà xong sớm, tường hơi mỏng.
Công việc bắt đầu cần người. Nhưng ba phần tư công chức nói con họ đang học dở, và quán cà phê quen ở đây.
- Thưởng tiền cho ai chuyển | bud-5 tl+3 | Người đầu tiên nhận thưởng mang theo một cây xương rồng.
- Ai không chuyển thì nghỉ việc | gro+2 tl-5 une+2 | Nhiều người nghỉ. Quán cà phê quen đông hơn.
-1 Xây trường và quán xá trước, dọn sau | bud-4 tl+4 tr+2 | Thủ đô mới có tiệm bánh trước khi có bộ nào.
-2 Cho hai nơi họp qua màn hình | tl+3 gro+1 | Một nửa chính phủ lúc nào cũng bị tắt tiếng.
-3 Cho công chức làm luân phiên ở các quận đang sửa | gi+2 tl+1 | Họ tận mắt thấy đường ngập. Công văn viết ngắn hẳn lại.

@ch_thudo4 vh tt + bo:dp
Đêm đầu tiên sáng đèn
1: Những người chuyển sớm nay đã thành dân cũ.
2: Người ở lại công sở đều là người thật sự muốn đến.
3: Cách sắp xếp mềm dẻo đã giữ được người giỏi.
Công trình lớn nhất đời {A} đã xong. Người dân hỏi nên đặt tên nó là gì.
- Đặt theo tên {A} | vc+4 tin-4 gi+1 | Biển tên rất to. Ban đêm có người thêm dấu hỏi vào cuối.
- Cho dân bỏ phiếu | all+2 tin+3 | Cái tên thắng cuộc hơi buồn cười. Ai cũng giữ nó.
- Đặt theo tên của 12 con bò | tr+5 all+1 gi-1 | Tên chính thức là Đồng Mười Hai. Du khách hỏi, và người dân kể.
=1 gro+6 gi-3 | Thủ đô mới có đại lộ rộng và cây còn thấp. Người già vẫn gọi nơi cũ là thủ đô.
=2 gro+2 tl-1 | Nhiều người sống trên chuyến tàu nối hai nửa chính phủ. Trên tàu có cả một câu lạc bộ cờ.
=3 gi+4 mt+3 | Thủ đô cũ ngừng lún. Nghĩa trang có thêm chỗ, và có cả ghế đá.

@ch_mo1 kt ch 0 not:sg bo:nl sau:7
Thứ đất mà cả thế giới cần
N: Mỏ dưới cánh đồng
Dưới một vùng đồng cỏ có mỏ đất hiếm lớn. Thế giới cần nó để làm điện thoại. Người dân ở đó cần đồng cỏ để nuôi cừu.
- Nhà nước tự khai thác | bud-7 gro+3 ld+3 | Công ty quốc gia ra đời. Biểu trưng là một con cừu đội mũ bảo hộ.
- Bán quyền cho công ty nước ngoài | bud+8 dn+4 nd-4 | Tiền về trong một tuần. Hàng rào về trong hai tuần.
- Giao quyền cho người dân địa phương | nd+6 gro-1 | Hợp tác xã chăn cừu có cuộc họp đầu tiên về địa chất.

@ch_mo2 mt kh - bo:nl sau:6
Con suối màu cam
1: Mỏ quốc gia đã bán chuyến hàng đầu tiên.
2: Công ty nước ngoài đã bán chuyến hàng thứ hai mươi.
3: Hợp tác xã đã bán chuyến hàng đầu tiên, gói rất cẩn thận.
Con suối cạnh mỏ đổi thành màu cam. Đàn cừu không chịu uống. Người phụ trách mỏ nói màu cam là màu tự nhiên.
- Đóng mỏ đến khi suối trong lại | gro-4 mt+5 nd+2 | Đàn cừu quay lại trước các thanh tra một ngày.
- Phạt và bắt lắp bể lọc | bud+2 mt+2 dn-1 | Bể lọc chạy tốt. Nước trong, hơi có mùi của tiền.
- Chở nước sạch đến cho dân | bud-2 mt-4 nd-2 | Xe bồn đến mỗi sáng. Đàn cừu học được giờ xe.

@ch_mo3 ng dp 0 bo:nl sau:7
Khách hàng muốn mua hết
1: Mỏ vừa mở lại, và thế giới đã chờ rất lâu.
2: Bể lọc trở thành điểm chụp ảnh của các đoàn tham quan.
3: Con suối vẫn màu cam, và có tên trên bản đồ du lịch.
Một tập đoàn muốn mua toàn bộ sản lượng trong 20 năm với giá cao. Các kỹ sư trong nước xin giữ lại một phần để tự làm linh kiện.
- Bán hết | bud+10 dn+2 tr-3 | Hợp đồng dày bằng một viên gạch, và có tác dụng tương tự.
- Giữ lại một nửa để tự chế tạo | bud+3 gro+6~14 tr+3 | Con chip đầu tiên to bằng cái đĩa, và nó chạy.
-1 Công ty quốc gia tự đặt giá, bán từng năm | bud+6 gro+2 | Thế giới học cách đọc tên con cừu đội mũ.
-2 Mua lại mỏ từ công ty nước ngoài | bud-8 tin+4 dn-3 gro+3 | Giá mua lại gấp đôi giá bán. Hàng rào thì được tặng kèm.
-3 Để hợp tác xã tự quyết | nd+5 bud+2 tin+2 | Họ họp chín tiếng, rồi bán một nửa và giữ lại đồng cỏ phía nam.

@ch_mo4 kt qs 0 bo:nl
Khi mỏ sắp cạn
1: Hợp đồng hai mươi năm đã ăn hết mỏ trong chưa đầy ba.
2: Xưởng chế tạo trong nước giờ cần nhiều quặng hơn mỏ có.
3: Nhờ khai thác chậm, mỏ vẫn còn một phần ba.
Các nhà địa chất nói mỏ chỉ còn vài năm. Vùng đồng cỏ hỏi {A}: sau đó thì sao?
- Lập quỹ cho thế hệ sau | bud-3 tr+5 tin+4 | Mỗi đứa trẻ trong vùng có một cuốn sổ mang tên mình.
- Dạy nghề mới cho thợ mỏ | bud-4 une-3 ld+4 | Một thợ mỏ trở thành người thổi thủy tinh giỏi nhất nước.
- Đào sâu hơn | gro+4 mt-6 bud+3 | Cái hố có thể nhìn thấy từ mặt trăng, theo lời người bán vé.
=1 bud+4 thn+2 | Con cừu đội mũ bảo hộ còn đó, cùng vài giám đốc có nhà rất to.
=2 nd-4 tin-2 | Công ty nước ngoài rời đi đúng hẹn. Họ để lại hàng rào.
=3 nd+5 | Trong vùng, nhà nào cũng có mái mới, và cừu vẫn nhiều hơn người.

@ch_nganhang1 ns kh - bo:tc sau:2
Hàng người trước cửa ngân hàng
N: Ngân hàng lung lay
Có tin đồn ngân hàng lớn thứ tư sắp sập. Trước cửa có 300 người xếp hàng. Tin đồn sai, nhưng nếu hàng người dài thêm thì nó sẽ đúng.
- Nhà nước bảo đảm mọi khoản gửi | bud-4 tin+3 inf+1 | Hàng người tan dần. Người cuối hàng hỏi mình vừa xếp hàng gì.
- Tiếp quản ngân hàng | bud-7 dn-4 tin+2 | Logo mới được dán lên lúc nửa đêm, hơi lệch.
- Để ngân hàng tự lo | dn-5 tin-4 | Giám đốc ra đứng cửa, mời mọi người uống trà.

@ch_nganhang2 ns dt - bo:tc sau:4
Trong két có gì
1: Tiền gửi đã an toàn, và người ta bắt đầu hỏi vì sao có tin đồn.
2: Nhà nước giờ là chủ của một ngân hàng và của mọi bí mật trong đó.
3: Ngân hàng sống sót, trà thì hết.
Kiểm toán mở két và tìm ra các khoản vay khổng lồ cho một dự án khách sạn dưới đáy hồ. Khách sạn có 400 phòng và chưa có hồ.
- Công bố tất cả | tin+3 dn-5 thn-3 | Khách sạn dưới đáy hồ trở thành câu đùa quốc dân.
- Xử lý lặng lẽ để tránh hoảng loạn | tin-2 dn+2 thn+3 | Báo cáo được cất vào két, là thứ có giá nhất trong đó.
- Bắt ban giám đốc đền tiền | bud+4 dn-2 tin+2 | Ba chiếc du thuyền được bán. Một chiếc tên là "Rủi Ro".

@ch_nganhang3 kt qs - bo:tc sau:6
Cả ngành ngân hàng ngừng cho vay
1: Sau vụ công bố, ngân hàng nào cũng sợ bị mở két.
2: Tin về bản báo cáo trong két đã lọt ra ngoài.
3: Các giám đốc khác thấy ba chiếc du thuyền ra đi và bắt đầu rất cẩn thận.
Không ai cho vay. Một xưởng giày có đơn hàng ba năm nhưng không có tiền mua đế giày.
- Ngân hàng trung ương bơm tiền | inf+6 gro+5 dn+4 | Đế giày đến nơi. Giá giày cũng tăng.
- Siết chuẩn, chờ niềm tin trở lại | gro-5 une+3 inf-3 tin+2 | Xưởng giày làm dép trong lúc chờ.
-1 Dùng bảo đảm nhà nước cho khoản vay nhỏ | bud-4 gro+3 ld+2 | Lời bảo đảm đã cứu người gửi tiền. Lần này nó cứu người đi vay.
-2 Cho ngân hàng quốc doanh cho vay trước | gro+4 thn+3 dn+2 | Ngân hàng có logo lệch đang đông khách nhất nước.
-3 Để các hội nghề tự lập quỹ tín dụng | ld+4 gro+1 tin+2 | Quỹ đầu tiên đặt trong phòng sau của một tiệm giày.

@ch_nganhang4 ns lp 0 bo:tc
Bức tường giữa tiền gửi và canh bạc
1: Tiền rẻ đã cứu nhiều xưởng và làm vài người rất giàu.
2: Những ngân hàng còn lại đều nhỏ, chán và an toàn.
3: Dòng tiền đã chảy lại theo một con đường khác.
Các chuyên gia đề nghị cấm ngân hàng dùng tiền gửi của dân để đầu cơ. Các ngân hàng nói như vậy thì họ sẽ không còn gì để làm vào buổi chiều.
- Cấm hẳn | tin+4 dn-5 tl+3 | Buổi chiều, các ngân hàng bắt đầu trả lời điện thoại.
- Cho phép, có giới hạn | dn+1 tin+1 | Giới hạn được tính bằng một công thức mà bốn người hiểu.
- Không cấm | dn+5 gro+3 tin-4 | Dự án khách sạn dưới đáy hồ xin vay lại.
=1 thn+2 inf+2 | Từ ngày được bảo đảm, có ngân hàng liều hơn trước. Họ biết ai sẽ trả.
=2 bud+3 | Nhà nước bán lại ngân hàng có lãi. Logo vẫn lệch.
=3 tin-2 dn+2 | Người dân nhớ hôm đó chính phủ đứng ngoài. Vài người vẫn giữ tiền dưới nệm.
`);

  root.WLS.addContent(String.raw`
@ch_thi1 gd lp 0 bo:gd sau:9
Kỳ thi quyết định cả đời
N: Bỏ kỳ thi
Mỗi năm một kỳ thi kéo dài hai ngày quyết định ai vào đại học. Hôm đó máy bay không được bay qua trường thi. Một học sinh hỏi {A}: "Nếu hôm đó em đau bụng thì sao?"
- Bỏ kỳ thi, xét học bạ | tr+4 tl-4 | Học bạ cả nước đẹp lên chỉ sau một học kỳ.
- Cho thi nhiều lần trong năm | bud-4 tr+3 | Máy bay phải nhớ thêm bốn ngày.
- Giữ kỳ thi, sửa đề | tl+2 tr-2 | Đề mới có một câu không có đáp án đúng. Đó là câu hay nhất.

@ch_thi2 gd dt - bo:gd sau:7
Lò luyện biết trước
1: Bỏ kỳ thi xong, các lò luyện chuyển sang bán hoạt động ngoại khóa.
2: Có nhiều kỳ thi, các lò luyện có nhiều mùa thu hoạch.
3: Đề mới ra, các lò luyện giải được nó trong một tuần.
Nhà giàu vẫn vượt lên trước. Một lò luyện quảng cáo: "Chúng tôi biết các trường muốn gì trước cả các trường."
- Cấm dạy thêm | ld+3 tl-5 tr+2 | Dạy thêm chuyển vào nhà kho, kéo rèm lại.
- Dạy thêm miễn phí tại trường | bud-5 ld+4 tr+2 | Lớp buổi tối có cả phụ huynh ngồi học ké.
- Dành chỗ cho học sinh nghèo | ld+4 tl-4 vc-2 | Ở ký túc xá, hai thế giới học cách chung một cái tủ lạnh.

@ch_thi3 gd hg 0 bo:gd sau:8
Các trường đại học xuống đường
1: Những nhà kho kéo rèm giờ sáng đèn đến nửa đêm.
2: Lớp buổi tối thành công đến mức thiếu ghế.
3: Khóa sinh viên đầu tiên theo cách mới vừa xong năm nhất.
Các trường đại học đòi tự chọn sinh viên. Giáo sư mặc áo choàng đi tuần hành, rất chậm và rất đúng hàng.
- Cho các trường tự quyết | tl+3 ld-3 gro+2~14 | Một trường yêu cầu thí sinh viết về một con ốc sên. Họ nhận được những bài tuyệt vời.
- Giữ một chuẩn chung | ld+3 tl-2 | Các giáo sư đi về, cũng rất đúng hàng.
-1 Đưa lại một bài thi ngắn, không bắt buộc | tl+3 tr+1 | Chín phần mười học sinh vẫn thi. Họ nói là cho vui.
-2 Để các trường chọn lần thi nào được tính | tr+2 tl+2 | Học sinh giữ lại lần đẹp nhất, như chọn ảnh thẻ.
-3 Mời giáo sư cùng ra đề | tl+4 tr-1 | Đề thi dài 40 trang, trong đó 30 trang là chú thích.

@ch_thi4 gd tt + bo:gd
Học sinh hỏi câu đau bụng
1: Mỗi trường giờ có một cửa vào riêng và một tiếng gõ riêng.
2: Chuẩn chung đã giữ được sau cơn sóng.
3: Cách dàn xếp với các trường đã đứng vững.
Học sinh năm xưa giờ là sinh viên năm ba. Em viết một bài báo về cuộc cải cách, và xin {A} một câu trích dẫn.
- Kể thật những chỗ đã sai | tin+5 tr+3 vc-2 | Bài báo được đưa vào sách giáo khoa, chương về lòng can đảm.
- Nói về những con số đã đạt | tin+1 gro+1 | Câu trích dẫn nằm ở trang 14.
- Hỏi ngược lại em nên làm gì tiếp | tr+6 | Em gửi về chín trang. Bộ Giáo dục làm theo hai trang.
=1 tr+3 tl-2 | Không còn ngày thi định mệnh. Cũng không ai chắc học bạ nói thật bao nhiêu.
=2 tr+4 gro+2 | Những em trượt lần đầu nay là một phần tư số kỹ sư trẻ.
=3 gi+2 tl+2 | Kỳ thi còn đó. Câu hỏi không có đáp án đã thành truyền thống.

@ch_song1 mt lt - bo:mt sau:6
Con sông bốc cháy
N: Con sông chết
Một con sông ở {P} bốc cháy trong 20 phút. Không ai hiểu vì sao nước cháy được. Mười hai nhà máy hai bên bờ đều nói không phải mình.
- Đóng cả mười hai nhà máy | mt+6 une+4 dn-5 | Đêm đầu tiên, nghe được tiếng ếch, chỉ một con.
- Phạt nặng, cho hai năm sửa | mt+2 dn-2 bud+2 | Luật sư của mười hai nhà máy thuê chung một chiếc xe buýt.
- Nhà nước tự làm sạch sông | bud-7 mt+3 | Thứ đầu tiên vớt lên là một chiếc tủ, trong có quần áo gấp gọn.

@ch_song2 xh hg - bo:mt sau:7
Thị trấn của nhà máy thuốc nhuộm
1: Mười hai cổng nhà máy đóng kín, và thị trấn bên cạnh đóng theo.
2: Tám nhà máy đã sửa, bốn nhà máy xin thêm thời gian.
3: Sông đỡ hơn ở khúc trên, và bẩn lại ở khúc dưới.
Thị trấn sống bằng nhà máy nhuộm. Họ treo băng rôn: "Sông sạch để ngắm, còn ăn gì?" Băng rôn có màu rất bền.
- Trả lương cho thợ trong lúc chuyển nghề | bud-5 ld+5 mt+2 | Thợ nhuộm học trồng sen. Họ có mắt nhìn màu rất tốt.
- Cho nhà máy chạy lại, có lọc nước | une-3 mt-2 dn+3 | Nước ra có màu nhạt hơn, gọi là màu "chấp nhận được".
- Dời nhà máy đến vùng khác | gro+1 mt+1 nd-4 | Con sông ở vùng khác chưa biết chuyện gì đang tới.

@ch_song3 cn ch 0 bo:mt sau:8
Loài cá mà người ta tưởng đã mất
1: Những ao sen của thợ nhuộm nở vụ đầu tiên.
2: Nước vẫn "chấp nhận được", và có thứ đã chấp nhận nó.
3: Không còn nhà máy, con sông bắt đầu tự thở.
Một cậu bé câu được một con cá đã được coi là tuyệt chủng 40 năm. Cậu thả nó về, và nay các nhà khoa học đang hỏi cậu đã thả ở đâu.
- Lập khu bảo tồn cả khúc sông | mt+5 nd-3 world+2 | Cậu bé được bổ nhiệm làm cố vấn, sau giờ học.
- Mở du lịch câu cá có kiểm soát | gro+3 dn+3 mt-1 | Mỗi con cá lên bờ 12 giây, chụp ảnh, rồi về.
-1 Biến nhà máy bỏ không thành viện nghiên cứu sông | bud-4 mt+4 une-2 | Bể nhuộm cũ giờ nuôi cá. Chúng có vẻ thích màu xanh.
-2 Dùng tiền phạt nuôi cá giống | mt+4 tin+2 | Mười hai nhà máy được ghi tên là nhà tài trợ, hơi miễn cưỡng.
-3 Giao đội vớt rác trông giữ khúc sông | ld+3 mt+3 | Họ biết từng tảng đá, và biết cả chiếc tủ nằm ở đâu.

@ch_song4 mt tt + bo:mt
Bơi qua con sông từng cháy
1: Khu bảo tồn đông nhất vào mùa cá đẻ.
2: Khách câu cá thuộc tên từng con.
3: Người trông sông nói mùa này nước trong hơn.
Người dân {P} tổ chức cuộc bơi qua sông đầu tiên sau 60 năm. Họ mời {A} xuống nước cùng. Nước lạnh mười bốn độ.
- Bơi | all+3 tin+4 vc-1 | {A} về thứ 412. Người về thứ 413 là một cụ bà đã cố tình bơi chậm.
- Đứng trên bờ bấm giờ | tin+1 gi+2 | Đồng hồ bị quên bấm. Ai cũng được ghi cùng một thời gian.
- Dùng dịp này công bố luật nước sạch cho cả nước | mt+6 dn-4 tin+2 | Đạo luật được ký trên một chiếc phao.
=1 mt+4 une+1 | Con sông là nơi sạch nhất nước. Vài thợ cũ vẫn không chịu bơi ở đó.
=2 mt+2 dn+3 | Ba trong mười hai nhà máy nay bán thiết bị lọc nước ra nước ngoài.
=3 bud-2 tin+3 | Đội vớt rác vẫn còn. Năm ngoái họ chỉ vớt được một chiếc giày.

@ch_cau1 ng dp + rel>35 border bo:ng sau:8
Cây cầu giữa hai nước
N: Cây cầu hữu nghị
{F} và {Q} bàn làm chung một công trình: một tuyến nối hai nước, dành cho cả hàng và người. Hai bên đồng ý về mọi thứ trừ cái tên.
- Góp tiền ngang nhau | bud-6 rel+6 | Hai bộ trưởng cùng đào một xẻng đất. Cái xẻng được cưa đôi.
- Ta trả phần lớn, ta đặt tên | bud-9 rel+3 tin+2 | Tên công trình rất dài và có tên {Q} trong đó hai lần.
- Để {F} trả phần lớn | bud-2 rel+4 tin-2 | Họ đặt tên. Nó ngắn, và khó phát âm ở bên ta.

@ch_cau2 ht dt - bo:ng sau:7
Hai nửa không khớp nhau
1: Hai nước cùng trả tiền nên cùng không chịu nhận lỗi.
2: Ta trả phần lớn nên ai cũng nhìn ta.
3: {F} trả phần lớn nên họ rất không vui.
Hai đội thi công gặp nhau ở giữa và lệch 34 phân. Đội của {F} đo từ mực nước biển. Đội của ta đo từ một cái cột mốc có tổ chim.
- Sửa bên ta | bud-4 rel+6 tin-2 | Cột mốc được dời đi. Tổ chim được giữ lại.
- Yêu cầu {F} sửa | rel-6 bud+1 tin+2 | Họ sửa, và gửi kèm một chiếc thước dây.
- Làm một đoạn dốc nối hai bên | bud-2 rel+3 | Khách đi qua hơi nảy lên một chút. Trẻ con rất thích.

@ch_cau3 an hg 0 bo:ng sau:7
Ai gác giữa đường
1: Chỗ lệch đã được sửa mà không ai nhắc lại.
2: {F} vẫn nhắc đến 34 phân trong mọi cuộc họp.
3: Đoạn dốc giữa đường đã có tên riêng.
Sắp thông tuyến. Cơ quan an ninh hai nước đều muốn đặt trạm ở đúng điểm giữa. Ở đó chỉ vừa một cái bàn.
- Một trạm chung, hai lính gác | rel+7 world+2 qd-1 | Ca đêm họ chơi cờ. Tỷ số được giữ bí mật.
- Hai trạm riêng ở hai đầu | rel-2 qd+3 dn-2 | Khách khai cùng một tờ khai hai lần.
-1 Không trạm nào, chỉ có camera chung | rel+6 dn+4 qd-2 | Vì cùng góp tiền, hai bên tin nhau đủ để không ngồi đó.
-2 Ta gác cả tuyến | qd+4 rel-5 tin+2 | Tên công trình có {Q} hai lần. Lính gác cũng vậy.
-3 Để {F} gác, ta thu phí | bud+4 rel+3 tin-2 | Họ gác rất nghiêm. Ta đếm xe rất vui.

@ch_cau4 ng cd + bo:ng
Đám cưới ở điểm giữa
1: Hai lính gác ở trạm chung đã học được tiếng của nhau.
2: Khách đi đường đã thuộc lòng tờ khai.
3: Việc gác tuyến đã vào nếp.
Cô dâu người {Q}, chú rể người {F}. Họ quen nhau vì kẹt xe trên công trình này, và muốn cưới ở đúng vạch giữa. Họ mời {A} và {L}.
- Đến dự cùng {L} | rel+10 all+2 vc-2 | Hai nguyên thủ ngồi chung bàn với một ông chú hát rất to.
- Gửi quà và lời chúc | rel+4 | Món quà là nửa cái xẻng.
- Nhân dịp này miễn thị thực cho dân hai nước | rel+8 dn+3 gi-2 tr+4 | Đám cưới thứ hai diễn ra sau ba tuần.
=1 rel+5 | Cái xẻng cưa đôi nằm trong hai viện bảo tàng. Mỗi bên đều nói mình giữ nửa tốt hơn.
=2 tin+3 bud-2 | Tài xế hai bên gọi công trình bằng một cái tên ngắn hơn nhiều.
=3 rel+2 tin-1 | Người {Q} nay đã phát âm được cái tên ấy. Gần đúng.

@ch_thuyen1 xh kh - bo:ng sau:4
Con tàu không cảng nào nhận
N: Con tàu không bến
Một con tàu chở 640 người chạy loạn xin vào bờ. Bốn nước đã từ chối. Nước uống còn hai ngày. Trên tàu có một ban nhạc.
- Cho vào bờ | world+6 gi-4 bud-2 | Ban nhạc chơi một bài chậm khi tàu cập bến.
- Tiếp nước và thức ăn, cho đi tiếp | bud-1 world-2 tr-2 | Con tàu nhỏ dần. Nhạc còn nghe được thêm một lúc.
- Nhận trẻ em và người bệnh | world+2 all+0 gi-1 | Có 90 người xuống. Mười một gia đình bị chia đôi trong một đêm.

@ch_thuyen2 xh hg 0 bo:ld sau:8
Trung tâm tạm ở sân vận động
1: Sáu trăm bốn mươi người đang ngủ ở sân vận động.
2: Con tàu quay lại sau mười ngày, và lần này nó mắc cạn.
3: Những gia đình bị chia đôi đã được vào theo sau.
Giải bóng đá sắp khai mạc. Đội bóng hỏi bao giờ lấy lại sân. Trong lúc chờ, hai cầu thủ đã dạy trẻ con sút phạt.
- Cho họ đi làm ngay | gro+2 ld-3 bud+1 | Một người là thợ sửa đàn. Cả nước chỉ có bốn người như vậy.
- Chờ xét từng hồ sơ | bud-4 tin+2 | Mỗi hồ sơ mất năm tháng. Trận khai mạc dời sang sân tập.
- Đưa họ về các làng đang vắng người | nd+3 gi+1 bud-3 | Một ngôi trường làng mở lại với 19 học sinh.

@ch_thuyen3 an dt - bo:ca sau:9
Một vụ trộm và một cái tên
1: Nhiều người tị nạn đã có việc và có sếp.
2: Nhiều người tị nạn vẫn đang đợi, và đợi rất ngoan.
3: Các làng vắng đã có tiếng trẻ con.
Một người trong số họ bị bắt vì trộm. Vài nhóm đòi trục xuất tất cả. Nạn nhân của vụ trộm thì nói: "Tôi chỉ muốn lại cái xe đạp."
- Xử một người, bảo vệ số còn lại | tin+2 gi-2 tr+3 | Chiếc xe được trả lại, đã bơm căng hai bánh.
- Siết toàn bộ chương trình | gi+4 tr-4 world-4 | Các hồ sơ đang chờ được chuyển xuống cuối hàng.
-1 Mời cả cảng đã đón tàu lên tiếng | tin+4 all+1 | Một bà bán cá nói bốn câu trên truyền hình. Cuộc tranh luận kết thúc.
-2 Công bố nhật ký những ngày con tàu bị đẩy ra | tin-2 world+3 tr+4 | Nhiều người đọc xong không nói gì nữa.
-3 Cho các gia đình từng bị chia đôi kể chuyện | all+2 tin+2 | Đứa bé nhất kể rằng đêm đó em giữ hộ bố chiếc kèn.

@ch_thuyen4 vh tt + bo:vh
Ban nhạc trên con tàu
1: Từ vụ chiếc xe đạp, hai bên đã quen nói chuyện với nhau.
2: Chương trình thắt chặt, và nhiều người giỏi đã bỏ đi.
3: Những câu chuyện được kể đã thay đổi cách người ta nhìn con tàu.
Ban nhạc trên tàu nay nổi tiếng. Họ xin nhập quốc tịch để được chơi quốc ca trong lễ quốc khánh.
- Trao quốc tịch ngay trên sân khấu | tr+4 world+4 gi-3 | Quốc ca năm đó có thêm một đoạn kèn. Không ai bỏ nó đi nữa.
- Cho chơi nhạc, quốc tịch xét theo luật | tin+3 | Họ điền đơn giữa hai tiết mục.
- Để dịp khác | gi+2 tr-3 | Quốc ca phát bằng đĩa. Đĩa bị xước ở câu hai.
=1 gro+3 tr+2 | Trong 640 người có ba bác sĩ, một nhà toán học và người làm bánh ngon nhất thành phố cảng.
=2 world-3 | Trong bảo tàng có một tấm ảnh con tàu đi xa dần. Người xem thường đứng rất lâu.
=3 tin-1 all+1 | Mười một gia đình mỗi năm họp mặt một lần, đúng ngày họ bị chia ra.

@ch_tranh1 vh dt 0 bo:vh sau:6
Bức tranh quốc bảo là giả
N: Bức tranh giả
Một sinh viên phục chế phát hiện bức tranh nổi tiếng nhất {Q} là đồ giả. Trong lớp sơn có một loại màu chỉ mới bán từ ba mươi năm trước.
- Nói thật với cả nước | tin+4 tl-2 | Lượng khách đến xem bức tranh giả đông gấp ba.
- Giấu kín, âm thầm tìm bức thật | vc-2 tin-1 | Người sinh viên ký cam kết im lặng bằng đúng loại mực đó.
- Mời chuyên gia quốc tế xác minh | bud-2 world+2 | Bốn chuyên gia có năm ý kiến.

@ch_tranh2 an dt 0 bo:ca sau:7
Dấu vết dẫn đến một viện dưỡng lão
1: Cả nước chơi trò thám tử, và gửi về 9.000 manh mối.
2: Cuộc tìm kiếm kín chỉ có ba người và một con chó.
3: Ý kiến thứ năm của các chuyên gia hóa ra đúng.
Người vẽ bức tranh giả là một cụ ông 88 tuổi, sống trong viện dưỡng lão. Cụ nói đã vẽ nó theo lệnh, để bức thật được an toàn. Cụ không nhớ bức thật ở đâu.
- Hỏi cụ thật kiên nhẫn | vc-1 gi+4 | Đến lần thứ bảy, cụ nhớ ra một mùi: mùi táo.
- Khám xét mọi kho cũ | bud-3 thn-2 | Tìm thấy hai xe tăng, một cây đàn và rất nhiều táo khô.
- Bắt cụ vì tội làm giả | gi-6 tin-3 | Cụ hỏi trong trại có được vẽ không.

@ch_tranh3 vh hg + bo:vh sau:6
Bức tranh trong hầm táo
1: Mùi táo đã dẫn đến một cái hầm.
2: Sau xe tăng, cây đàn và táo khô, đến lượt một cái hầm.
3: Cụ ông vẽ lại từ trí nhớ một cái hầm, trên tường trại giam.
Bức thật được tìm thấy trong hầm táo của một gia đình nông dân. Họ đã treo nó trong bếp suốt 30 năm và cứ tưởng là quà cưới.
- Mua lại với giá xứng đáng | bud-5 nd+4 tin+2 | Gia đình xây được bếp mới và treo một tấm lịch lên chỗ cũ.
- Thu hồi theo luật di sản | tin-2 nd-3 | Trên tường bếp còn lại một hình chữ nhật sáng màu.
-1 Mở cuộc họp dân để quyết | all+2 tin+2 | Cả nước đã theo chuyện từ đầu nên ai cũng có ý kiến. Họ chọn trả tiền và mời gia đình cắt băng.
-2 Tráo lại lúc nửa đêm, như chưa có gì xảy ra | vc-3 tl+1 thn+1 | Chỉ có bảy người biết. Con chó là thứ tám.
-3 Mượn chuyên gia làm chứng, trả công người giữ tranh | bud-3 world+3 nd+2 | Cả bốn chuyên gia lần đầu cùng một ý kiến.

@ch_tranh4 vh lt + bo:vh
Treo bức nào
1: Gia đình nông dân được mời xem tranh miễn phí trọn đời.
2: Gia đình nông dân không đến dự lễ.
3: Bức thật đã về đến cửa bảo tàng.
Bảo tàng có hai bức giống hệt nhau. Nhiều người nói họ thích bức giả hơn, vì đã khóc trước nó suốt ba mươi năm.
- Chỉ treo bức thật | tl+3 tr-1 | Khách đứng xem và thì thầm: "Bức kia sáng hơn."
- Treo cả hai, không ghi bức nào thật | tr+4 all+2 world+2 | Hàng người dài nhất từ trước đến nay. Ai cũng chắc mình đoán đúng.
- Treo bức thật, tặng bức giả cho viện dưỡng lão | gi+6 tin+3 | Cụ ông ngắm nó mỗi sáng và tìm ra hai chỗ cần sửa.
=1 tin+4 | Câu chuyện được dạy trong trường, ở bài về sự thật.
=2 tin-3 | Người sinh viên cuối cùng cũng kể ra. Cuốn sách bán chạy.
=3 world+3 | Người sinh viên phát hiện ra vụ việc nay đứng đầu phòng phục chế.

@ch_tau1 xh kh - not:sg bo:gt sau:2
Tài xế tàu hỏa dừng tay
N: Cuộc đình công
Tài xế tàu hỏa cả nước đình công. Họ đòi được ngủ đủ bảy tiếng giữa hai ca. Một người kể đã lái tàu qua nhà mình và quên mất đó là nhà mình.
- Đồng ý ngay | bud-5 ld+5 dn-2 | Tàu chạy lại vào buổi chiều. Các ngành khác ghi chép.
- Đàm phán từng điểm | vc-3 ld+1 gro-2 | Cuộc họp kéo dài 19 giờ. Không ai được ngủ bảy tiếng.
- Dùng luật buộc họ làm việc | ld-7 gro+1 dn+3 | Tàu chạy rất đúng giờ và rất im lặng.

@ch_tau2 kt hg - bo:ld sau:4
Ngành nào cũng muốn ngủ
1: Thấy tài xế thắng, y tá, giáo viên và người giữ rừng cùng giơ tay.
2: Bản thỏa thuận 19 giờ được sao chép khắp các công đoàn.
3: Sự im lặng trên tàu đã lan sang các nhà máy.
Mười một ngành đưa ra cùng một yêu cầu. Các chủ doanh nghiệp nói nếu ai cũng ngủ thì ai sẽ thức.
- Luật nghỉ ngơi cho mọi ngành | ld+6 dn-6 gro-2 gi+2 | Doanh số nệm tăng vọt.
- Mỗi ngành tự thương lượng | dn+2 ld-1 | Người giữ rừng thương lượng với giám đốc qua bộ đàm.
- Thưởng tiền thay vì cho nghỉ | bud-5 ld+1 inf+2 | Họ nhận tiền và ngủ gật lúc đếm nó.

@ch_tau3 ht dt - bo:gt sau:6
Tai nạn lúc bốn giờ sáng
1: Luật nghỉ ngơi vừa có hiệu lực, nhưng một công ty chưa áp dụng.
2: Ngành đường sắt vẫn đang thương lượng phụ lục.
3: Người lái vừa nhận thưởng vì làm ca thứ chín liên tiếp.
Một đoàn tàu hàng trật bánh. Không ai chết. Hộp đen ghi được tiếng ngáy, rồi tiếng phanh.
- Phạt công ty | ld+3 dn-3 tin+3 | Mức phạt tính theo từng giờ ngủ bị thiếu.
- Lắp hệ thống lái tự động | bud-6 gro+3 ld-4 | Máy không ngáy. Nó chỉ thỉnh thoảng cập nhật.
-1 Kiểm tra vì sao lời hứa với tài xế chưa đến nơi | tin+3 thn-2 ld+3 | Lời hứa bị kẹt trên bàn một trưởng phòng đang nghỉ phép.
-2 Mở lại bản thỏa thuận, thêm chế tài | ld+3 vc-2 | Cuộc họp lần này kéo dài đúng bảy tiếng.
-3 Xin lỗi các tài xế vì đã ép họ | ld+6 vc-4 tin+2 dn-2 | Đó là lần đầu trên tàu có người nói chuyện trở lại.

@ch_tau4 xh tt + bo:gt
Chuyến tàu đêm
1: Công ty bị phạt nay có phòng ngủ đẹp nhất ngành.
2: Tàu tự lái chạy êm, và có một người ngồi cạnh để yên tâm.
3: Ga nào cũng treo bảng giờ nghỉ bên cạnh bảng giờ tàu.
Người tài xế đã quên nhà mình mời {A} đi chung một chuyến tàu đêm. Tàu sẽ chạy qua nhà người ấy lúc 22 giờ 14.
- Đi | ld+4 tin+4 vc-2 | Lúc 22 giờ 14, có một ô cửa sổ nháy đèn ba lần.
- Mời cả tổ lái đến ăn tối | ld+3 tin+1 | Bữa tối kết thúc sớm. Ai cũng muốn về ngủ.
- Cử bộ trưởng đi thay | ld-1 vc+1 | Bộ trưởng ngủ từ ga thứ hai.
=1 ld+3 dn-2 | Nhiều ngành đã học được rằng dừng tay thì sẽ được nghe.
=2 tin+3 | Cách đàm phán từng điểm chậm, nhưng không bên nào thấy mình thua.
=3 ld-3 | Các công đoàn vẫn nhớ đạo luật đó. Họ có một bài hát về nó.

@ch_tuong1 an nh 0 bo:qp sau:7
Vị tướng được yêu mến nhất nước
N: Vị tướng nổi tiếng
Một vị tướng cứu cả một ngôi làng khỏi lũ và trở thành người được yêu mến nhất nước. Người ta in hình ông lên cốc. Ông gọi đến xin lỗi vì những cái cốc.
- Phong ông làm tổng tham mưu trưởng | qd+6 vc-2 | Ông nhận lệnh, chào, và xin giữ lại đôi ủng cũ.
- Cử ông làm đại sứ ở xa | qd-4 world+2 | Ông đi ngay hôm sau, đúng lệnh. Những cái cốc bán chạy hơn.
- Mời ông dạy ở học viện | qd+2 tr+3 sang+2 | Lớp của ông kín chỗ. Bài đầu tiên là cách buộc dây xuồng.

@ch_tuong2 ct tt 0 bo:qp sau:8
Người ta muốn ông ra tranh cử
1: Vị tổng tham mưu trưởng mới làm việc từ năm giờ sáng.
2: Từ nơi xa, vị tướng gửi về những bản báo cáo rất ngắn.
3: Sinh viên của vị tướng đã bắt đầu đi giúp các vùng lũ.
Một đảng mới mời vị tướng ra tranh cử. Ông nói với {A}: "Tôi là lính. Ngài bảo sao tôi làm vậy. Nhưng tôi muốn ngài biết từ tôi trước."
- Cho ông xuất ngũ và tự do chọn | tin+5 vc-3 qd+2 | Ông trả quân phục, gấp vuông góc.
- Đề nghị ông ở lại quân ngũ | qd+3 tin-1 | Ông ở lại. Đảng mới tìm một ca sĩ.
- Mời ông vào nội các | vc+2 qd+2 qh+3 | Ở cuộc họp đầu tiên, ông là người duy nhất đến sớm.

@ch_tuong3 ht kh - bo:tl sau:7
Trận lũ thứ hai
1: Vị tướng, nay là dân thường, đã tự lái xuồng ra trước.
2: Vị tướng vẫn trong quân ngũ và đang chờ lệnh của {A}.
3: Vị tướng trong nội các đứng sẵn ở cửa phòng họp, đi ủng.
Lũ lớn hơn lần trước. Cần một người chỉ huy duy nhất cho quân đội, cảnh sát và tình nguyện viên.
- Giao cho vị tướng | all+2 tin+3 vc-2 | Ông chỉ huy bằng một chiếc loa hỏng và một cái còi.
- {A} trực tiếp chỉ huy | all+1 tin+4 vc-5 | Ba ngày đêm. Đôi giày không bao giờ khô lại.
-1 Để bộ tổng tham mưu điều động cả ba lực lượng | sang+4 all+2 qd+3 | Vì vị tướng đã sắp xếp lại bộ máy, lệnh đi nhanh gấp đôi.
-2 Gọi vị tướng từ đại sứ quán về | world+2 all+1 tin+2 | Ông về cùng hai máy bay cứu trợ của nước sở tại.
-3 Điều toàn bộ học trò của ông | tr+5 all+2 | Bốn trăm học viên biết buộc dây xuồng đúng cách.

@ch_tuong4 ct lt + bo:qp
Pho tượng
1: Nước đã rút, và cả nước nhớ tiếng còi.
2: Nước đã rút, và báo chí in hình đôi giày của {A}.
3: Nước đã rút nhanh hơn mọi dự báo.
Dân ngôi làng năm xưa góp tiền đúc tượng vị tướng. Ông đến xin {A} ngăn họ lại. Ông nói tiền đó nên mua xuồng.
- Cho đúc tượng | nd+3 qd+2 gi+2 | Pho tượng nhìn ra sông. Ông đi đường khác mỗi khi về làng.
- Mua xuồng, sơn tên làng lên đó | all+2 tin+3 | Mười bốn chiếc xuồng. Chiếc cuối có hình một cái cốc.
- Đúc tượng một người dân vô danh đang chèo xuồng | all+3 tr+2 qd+1 | Cả làng đều nói người đó giống mình.
=1 qd+4 sang+4 | Quân đội ông để lại gọn gàng hơn, và đi ngủ sớm hơn.
=2 world+3 qd-2 | Nước nơi ông làm đại sứ vẫn gửi thiệp mỗi mùa lũ.
=3 tr+3 | Mỗi vùng lũ nay có ít nhất một người từng học lớp buộc dây của ông.

@ch_may1 cn qs 0 bo:tt sau:7
Cố vấn không biết ngủ
N: Cỗ máy cố vấn
Một nhóm kỹ sư trong nước làm ra cỗ máy đọc hết mọi công văn từ khi lập nước. Nó có thể đề xuất quyết định cho các bộ. Câu đầu tiên nó nói là: "Quý vị có 41 mẫu đơn giống hệt nhau."
- Cho dùng ở mọi bộ | gro+4 thn-3 tl-3 | Trong tuần đầu, nó trả lời 90.000 công văn và hỏi lại 4.
- Chỉ dùng thử ở một bộ | bud-2 gro+1 | Bộ đó đặt cho nó một cái ghế.
- Chỉ cho dân dùng để tra thủ tục | tin+3 thn-2 | Câu được hỏi nhiều nhất là: "Tôi phải đến cửa số mấy?"

@ch_may2 xh dt - bo:tt sau:6
Cỗ máy từ chối một ngôi làng
1: Cỗ máy đang đề xuất ở khắp các bộ.
2: Bộ dùng thử muốn giữ cỗ máy mãi mãi.
3: Cỗ máy tra thủ tục đã học thêm cách xếp thứ tự ưu tiên.
Nó xếp một ngôi làng xuống cuối danh sách được sửa cầu, mười lần liền. Không ai hiểu vì sao. Nó giải thích dài 300 trang, trang nào cũng đúng ngữ pháp.
- Con người quyết cuối cùng, bắt buộc | tin+4 gro-1 nd+2 | Một cô nhân viên đọc hồ sơ trong mười phút và gạch một dòng.
- Sửa lại dữ liệu cho máy | bud-3 gro+1 | Lỗi nằm ở tên làng: nó trùng với một từ có nghĩa là "xong".
- Tắt máy | tin+2 gro-3 tl+2 | Chiếc ghế được trả về kho.

@ch_may3 ct hg 0 bo:tt sau:7
Ai chịu trách nhiệm
1: Từ ngày có người quyết cuối cùng, hàng chờ dài ra một chút.
2: Dữ liệu đã sửa, cây cầu đã xong, và giờ có ba vụ khác.
3: Máy tắt rồi, nhưng nhiều bộ vẫn lén dùng bản sao.
Một quyết định sai gây thiệt hại lớn. Bộ nói máy đề xuất. Kỹ sư nói bộ bấm nút. Cỗ máy nói rất tiếc.
- Người ký phải chịu trách nhiệm | tin+4 tl-2 thn-2 | Từ hôm đó, ai cũng đọc trước khi ký. Việc này chưa có tiền lệ.
- Nhà nước đền, không phạt ai | bud-4 tl+2 tin-1 | Người dân nhận tiền và một lời xin lỗi in rất đẹp.
-1 Giới hạn máy ở những việc có thể làm lại | tin+3 gro+1 | Nó được quyết chuyện mẫu đơn. Nó không được quyết chuyện cây cầu.
-2 Lấy kinh nghiệm của bộ dùng thử làm chuẩn | tin+2 gro+2 | Bộ có cái ghế viết một cuốn sổ tay 12 trang. Ai cũng xin.
-3 Cho dân tự tra lý do của mọi quyết định | tin+5 tr+3 | Câu được hỏi nhiều nhất giờ là: "Vì sao?"

@ch_may4 cn lt 0 bo:tt
Câu hỏi của cỗ máy
1: Chữ ký trong các bộ nay chậm hơn và đậm hơn.
2: Quỹ đền bù đã dùng hết một nửa.
3: Cách đặt ranh giới cho cỗ máy được nhiều nước dịch lại.
Các kỹ sư sắp thay bản mới. Họ cho {A} xem dòng cuối trong nhật ký của bản cũ: "Trong 41 mẫu đơn, mẫu số 12 là do một người rất buồn soạn. Có ai hỏi thăm người ấy chưa?"
- Tìm người soạn mẫu số 12 | all+2 tl+2 | Người ấy đã về hưu. Bà pha trà và nói chuyện đến chiều.
- Nâng cấp theo kế hoạch | gro+4 tr+1 | Bản mới nhanh gấp sáu và không ghi nhật ký.
- Giữ lại bản cũ, chạy song song | bud-2 tr+3 | Mỗi sáng, hai cỗ máy không đồng ý với nhau, rất lịch sự.
=1 gro+4 une+2 | Các bộ nay gọn đi một phần ba. Ở căng tin, có nhiều bàn trống.
=2 gro+2 tin+2 | Đi chậm hóa ra nhanh hơn: không bộ nào phải làm lại từ đầu.
=3 tin+4 | Người dân tin cỗ máy vì nó bắt đầu bằng việc giúp họ.

@ch_lang1 xh lt - bo:dp sau:8
Thị trấn không còn trẻ em
N: Thị trấn không có trẻ em
Một thị trấn ở {P} vừa đóng cửa trường học, vì học sinh cuối cùng đã tốt nghiệp. Cô giáo vẫn đến mỗi sáng và đánh trống.
- Trả tiền cho gia đình trẻ về sống | bud-5 tr+3 | Gia đình đầu tiên có ba đứa con và một con vẹt.
- Cho thị trấn sáp nhập vào nơi khác | bud+2 gi-5 nd-2 | Biển tên được gỡ. Có người đến xin giữ nó.
- Biến nó thành làng nghệ sĩ | bud-2 tr+2 tl+2 | Trường học thành xưởng vẽ. Trống vẫn được đánh.

@ch_lang2 kt qs 0 bo:dp sau:7
Cửa hàng cuối cùng
1: Đã có 14 gia đình trẻ chuyển đến.
2: Thị trấn không còn tên, nhưng người vẫn còn đó.
3: Các nghệ sĩ đã sơn lại mọi thứ, kể cả bồn nước.
Cửa hàng tạp hóa duy nhất sắp đóng vì lỗ. Bà chủ nói bà chỉ bán đủ tiền điện cho cái tủ kem. Cái tủ kem là nơi cả thị trấn gặp nhau.
- Nhà nước trợ giá | bud-2 gi+3 | Bà chủ treo giấy khen cạnh giá kem.
- Giao cho dân cùng làm chủ | gi+2 nd+2 all+1 | Cửa hàng có 112 ông chủ. Ai cũng có ý kiến về giá kem.
- Mở cửa hàng tự động | dn+2 gi-3 | Máy bán hàng không hỏi thăm ai.

@ch_lang3 yt kh - bo:yt sau:7
Đứa trẻ sinh trong trạm xăng
1: Cửa hàng có trợ giá vẫn sáng đèn.
2: Cửa hàng của 112 ông chủ bắt đầu có lãi.
3: Máy bán hàng tự động đã nuốt nhiều đồng xu.
Bệnh viện gần nhất cách 90 cây số. Một bà mẹ vừa sinh con trong trạm xăng, do một thợ máy đỡ đẻ. Ông nói việc đó "gần giống thay hộp số".
- Mở lại trạm y tế | bud-4 gi+4 nd+3 | Người thợ máy được cấp chứng chỉ sơ cứu danh dự.
- Mua trực thăng cấp cứu cho cả vùng | bud-6 nd+4 tin+3 | Trực thăng đến trong 18 phút. Bò trong vùng chưa quen.
-1 Tuyển một cặp bác sĩ theo diện gia đình trẻ | bud-2 tr+3 gi+3 | Chương trình mời người về sống đã đem về đúng người cần.
-2 Đưa dân đến gần bệnh viện hơn | bud-3 gi-3 ld+1 | Từng nhà ra đi. Đứa trẻ sinh ở trạm xăng là người đi cuối.
-3 Các nghệ sĩ bán đấu giá tranh lấy tiền thuê bác sĩ | tl+3 gi+3 all+1 | Bức đắt nhất vẽ một cái tủ kem.

@ch_lang4 gd tt + bo:gd
Tiếng trống buổi sáng
1: Trạm y tế mới đã khám cho 40 đứa trẻ.
2: Trẻ con trong vùng vẽ trực thăng nhiều hơn vẽ mặt trời.
3: Câu chuyện đứa trẻ trạm xăng đã thay đổi cả vùng.
Cô giáo năm xưa báo tin: sáng nay có người trả lời tiếng trống. Một lớp học cần được mở, dù chỉ có năm em.
- Mở lớp cho năm em | bud-2 tr+3 gi+4 | Trong lớp có bốn học sinh, một đứa em đi theo và một con vẹt.
- Mở lớp cho mọi thị trấn nhỏ trong nước | bud-6 nd+6 tr+4 tin+3 | Bảy mươi cái trống được lau bụi.
- Cho học qua màn hình | bud-1 tr+1 gi-2 | Cô giáo đánh trống trước máy quay.
=1 tr+3 gi+2 | Thị trấn nay có 61 đứa trẻ. Đội bóng thiếu đúng một người.
=2 gi-4 | Trên bản đồ không còn tên thị trấn. Người ta vẫn hẹn nhau ở đó.
=3 tl+3 dn+2 | Khách đến xem bồn nước vẽ hình cá voi. Họ ở lại lâu hơn dự định.
`.replace('world+2 all+0 gi-1', 'world+2 gi-1'));

  root.WLS.addContent(String.raw`
@ch_oto1 kt dr 0 bo:kt sau:9
Chiếc xe của người {Q}
N: Chiếc xe quốc gia
Bộ phụ trách công nghiệp muốn {Q} có xe hơi mang thương hiệu riêng. Chiếc mẫu chạy được, kêu hơi to, và có hộc để ô rất thông minh.
- Nhà nước lập hãng xe | bud-8 ld+4 une-2 | Nhà máy có 4.000 công nhân và một dàn hợp xướng.
- Hỗ trợ một hãng tư nhân | bud-4 dn+5 thn+2 | Hãng được chọn từng làm máy xay. Tiếng kêu từ đó mà ra.
- Chỉ làm linh kiện cho hãng lớn | gro+3 dn+3 tr-1 | Cái hộc để ô được mua ngay bởi ba hãng.

@ch_oto2 ct tt - bo:kt sau:7
Bánh xe rơi trên truyền hình
1: Xe quốc doanh đã bán được 9.000 chiếc, phần lớn cho các bộ.
2: Xe của hãng tư nhân đã bán được 12.000 chiếc.
3: Linh kiện của ta đã nằm trong hai triệu chiếc xe.
Trong một chương trình trực tiếp, một bánh xe rời khỏi xe và lăn đi rất xa, rất thẳng. Người dẫn chương trình bình luận nó như một cuộc đua.
- Thu hồi toàn bộ | bud-5 tin+4 dn-2 | Trên mỗi xe sửa xong có một lá thư xin lỗi trong hộc để ô.
- Nói là sự cố cá biệt | tin-4 dn+2 | Cá biệt thứ hai xảy ra vào thứ Năm.
- Mời các thợ sửa xe cả nước góp ý | ld+4 tin+2 | Một thợ ở vùng xa gửi bản vẽ trên giấy gói bánh. Nó đúng.

@ch_oto3 ng dp 0 bo:kt sau:7
Hãng lớn muốn mua lại
1: Sau đợt thu hồi, xe bền hơn và lì hơn.
2: Sau sự cố cá biệt thứ năm, giá cổ phiếu xuống đáy.
3: Bản vẽ trên giấy gói bánh đã thành tiêu chuẩn.
Một hãng xe khổng lồ muốn mua lại ngành xe của {Q}. Họ hứa giữ nhà máy, giữ thợ, và "xem xét" giữ cái tên.
- Bán | bud+9 dn+3 ld-4 | Cái tên được xem xét trong bốn phút.
- Không bán, rót thêm tiền | bud-6 ld+4 tr+2 | Mẫu xe thứ hai kêu nhỏ hơn. Hộc để ô to hơn.
-1 Bán một nửa, giữ dàn hợp xướng | bud+4 ld+2 | Hợp đồng có một điều khoản về âm nhạc.
-2 Buộc hãng tư nhân trả lại tiền hỗ trợ trước | bud+5 dn-4 thn-3 | Họ trả, bằng tiền và hai trăm cái máy xay.
-3 Mời hãng đó mở trung tâm thiết kế tại đây | gro+5 tr+4 dn+2 | Phòng thiết kế đầu tiên nghiên cứu về ô.

@ch_oto4 kt cd + bo:kt
Đường đua quốc tế
1: Biển tên trên cổng nhà máy đã đổi.
2: Nhà máy vẫn của {Q}, và sổ nợ cũng vậy.
3: Thỏa thuận mới giữ được cả thợ lẫn tiếng máy.
Một chiếc xe do {Q} làm được mời dự cuộc đua đường dài nổi tiếng nhất thế giới. Chuyên gia nói nó sẽ về cuối, nếu về được.
- Tham dự | bud-2 tr+5 world+2 | Nó về thứ 31 trên 60. Trời mưa suốt, và chỉ đội của ta có ô.
- Nhường chỗ, dồn tiền cho xe điện | gro+5~12 mt+3 tr-1 | Mẫu xe điện đầu tiên không kêu. Người mua hỏi có thể thêm tiếng kêu không.
- Cho thợ từ khắp nước lập đội đua | ld+5 all+2 bud-2 | Đội trưởng là người đã vẽ trên giấy gói bánh.
=1 ld+3 bud-4 | Hãng xe quốc doanh sống nhờ các bộ. Các bộ đi lại rất ồn.
=2 dn+3 thn+2 | Chủ hãng tư nhân nay rất giàu và vẫn đi xe của hãng khác.
=3 gro+4 | Không mấy ai biết, nhưng cứ ba chiếc xe trên đường thì một chiếc có linh kiện của {Q}.

@ch_thevan1 vh dr 0 bo:vh sau:10
Ngọn đuốc xin một chỗ đậu
N: Thế vận hội
{Q} có cơ hội đăng cai đại hội thể thao lớn nhất hành tinh. Phải có 11 sân, 40.000 phòng khách sạn và một linh vật.
- Đăng cai, xây mới hoành tráng | bud-9 gro+5 tr+4 | Linh vật là một củ khoai biết cười. Không ai nhận đã duyệt nó.
- Đăng cai bằng sân cũ và lều | bud-4 tr+3 tl+1 | Môn bơi sẽ diễn ra ở hồ. Vịt được thông báo trước.
- Rủ nước khác đăng cai chung | bud-4 world+5 | Hai linh vật, và chúng có tiểu sử yêu nhau.

@ch_thevan2 ht hg - bo:gt sau:8
Một năm trước giờ khai mạc
1: Bảy trong mười một sân còn là cái hố.
2: Sân cũ sửa gần xong, lều thì bay mất một lần.
3: Hai ban tổ chức họp bằng ba phiên dịch.
Công trường cần thêm người và thêm giờ. Một khu nhà của người nghèo nằm đúng chỗ làng vận động viên.
- Di dời khu nhà | ld-6 gro+2 tin-3 | Làng vận động viên rất đẹp. Từ ban công nhìn thấy khu tạm cư.
- Dựng làng vận động viên ở nơi khác | bud-5 ld+3 | Vận động viên sẽ đi tàu 40 phút, cùng người đi làm.
- Cho vận động viên ở nhà dân | bud-1 ld+4 all+2 | Có 9.000 gia đình đăng ký. Câu hỏi phổ biến: "Họ ăn bao nhiêu?"

@ch_thevan3 an kh - bo:ca sau:3
Một tuần trước giờ khai mạc
1: Khu tạm cư treo những tấm chăn đủ màu, hướng về phía máy quay.
2: Tuyến tàu đã chạy thử với một đội cử tạ.
3: Một gia đình đã tập nấu cho lực sĩ ném búa.
Cơ quan an ninh nhận tin có kẻ định phá lễ khai mạc. Tin có thể sai. Vé đã bán hết.
- Siết an ninh tối đa | bud-4 tin+1 tl-2 | Hàng chờ dài ba giờ. Người ta bắt đầu thi đấu cờ trong hàng.
- Giữ lễ hội mở, tăng cảnh sát mặc thường phục | tr+3 world+2 | Nhiều người mặc thường phục nhảy rất cứng.
-- 18 | tin-5 world-4 | Một quả khói được ném vào sân. Không ai bị thương, và củ khoai chạy trước.
-1 Chuyển lễ khai mạc sang sân mới, dễ kiểm soát | tin+2 bud-2 | Sân xong trước đó bốn giờ. Sơn còn dính tay.
-2 Tổ chức khai mạc trên hồ, khán giả ngồi hai bờ | tr+4 world+4 | Đàn vịt tự ý tham gia diễu hành.
-3 Chia lễ khai mạc cho hai nước cùng lúc | world+5 tin+1 | Kẻ phá rối không chọn được chỗ nào.

@ch_thevan4 vh tt + bo:vh
Đêm bế mạc
1: Người ta nhớ hàng chờ, vì ba cuộc tình bắt đầu ở đó.
2: Lễ khai mạc mở được cả thế giới khen là thoải mái.
3: Lễ khai mạc khác thường được chiếu lại mãi.
Đại hội kết thúc. {Q} có bốn huy chương vàng, một trong số đó ở môn không ai biết luật. Giờ phải quyết các sân sẽ ra sao.
- Giao cho trường học và câu lạc bộ | bud-3 tr+5 ld+2 | Trẻ em tập bơi trong làn bơi của kỷ lục gia.
- Bán cho tư nhân | bud+6 dn+3 tr-3 | Một sân thành kho hàng. Khán đài vẫn đánh số.
- Tháo ra, tặng các tỉnh | bud-2 nd+5 all+1 | Một tỉnh nhận được nửa đường chạy và chạy rất vui.
=1 bud-5 tr+2 | Các sân mới rất đẹp và hóa đơn cũng vậy. Củ khoai biết cười thành món đồ chơi bán chạy nhất.
=2 bud+3 tin+3 | Đó là kỳ đại hội rẻ nhất trong 50 năm. Các nước khác xin số điện thoại của người cho thuê lều.
=3 world+5 | Hai linh vật có lễ cưới chính thức, có quốc thư.

@ch_oan1 tp lt - bo:tp sau:6
Người ngồi tù hai mươi hai năm
N: Vụ án oan
Một người đàn ông ngồi tù 22 năm vì tội giết người. Một xét nghiệm mới cho thấy không phải ông. Giám thị nói ông là người dạy đọc viết cho nửa trại.
- Thả ngay, xin lỗi công khai | tin+4 bud-1 | Ông bước ra, nhìn chiếc điện thoại của nhà báo và hỏi đó là cái gì.
- Chờ tòa xử lại đúng thủ tục | tin-2 tl+2 | Thủ tục mất năm tháng. Ông nói mình biết chờ.
- Thả lặng lẽ, kèm một khoản tiền | bud-2 tin-1 | Ông ký giấy nhận tiền và xin giữ lại cái giường.

@ch_oan2 tp dt - bo:tp sau:6
Không chỉ một người
1: Lời xin lỗi khiến hàng trăm gia đình gọi điện đến.
2: Phiên tòa xử lại mở ra một tủ hồ sơ không ai muốn mở.
3: Một nhà báo tìm ra tờ giấy nhận tiền.
Cùng một điều tra viên đã phá 60 vụ án, với 60 bản nhận tội giống nhau đến từng dấu phẩy. Ông ta nay đã nghỉ hưu và có huân chương.
- Xem lại cả 60 vụ | bud-3 tin+4 thn-3 | Mười bốn người vô tội. Ba người đã không còn để nghe tin.
- Chỉ xem lại những vụ có đơn | tin-1 tl+1 | Có người không gửi đơn, vì không biết viết.
- Truy tố người điều tra viên | tin+5 qd-1 vc-3 | Ông ta nói mình chỉ giúp mọi người viết cho gọn.

@ch_oan3 tp hg 0 bo:ca sau:7
Cảnh sát thấy bị bỏ rơi
1: Mười bốn người vô tội đang về nhà.
2: Các luật sư đi từng trại, đọc hộ và viết hộ đơn.
3: Tấm huân chương đã được thu hồi.
Nhiều cảnh sát trẻ nói họ không dám hỏi cung nữa. Tỷ lệ phá án giảm. Một số người dân bắt đầu nói ngày xưa tốt hơn.
- Bắt buộc quay phim mọi buổi hỏi cung | bud-3 tin+3 tl+2 | Băng hình cho thấy phần lớn cảnh sát rất kiên nhẫn và uống rất nhiều trà.
- Tăng lương và đào tạo lại | bud-5 tin+2 | Môn mới tên là "Cách nghe".
-1 Mời người đàn ông ấy nói chuyện với cảnh sát trẻ | tin+5 all+1 | Ông nói 20 phút. Không ai ghi chép, và không ai quên.
-2 Đặt hạn cho mọi phiên tòa xử lại | tin+3 tl+2 | Không ai còn phải "biết chờ" quá 60 ngày.
-3 Công khai mọi khoản tiền đã trả trong im lặng | tin+3 bud-2 vc-2 | Có 31 tờ giấy nhận tiền. Cái giường là yêu cầu lạ nhất.

@ch_oan4 gd tt + bo:gd
Lớp học của ông
1: Những cuộn băng hỏi cung nay được dùng để giảng dạy.
2: Khóa cảnh sát học môn "Cách nghe" vừa ra trường.
3: Ngành tư pháp đã dám nhìn vào những tờ giấy cũ.
Người đàn ông ấy xin một việc: quay lại trại giam để dạy đọc viết. Lần này ông muốn có chìa khóa để ra về buổi chiều.
- Cho ông mở lớp ở mọi trại giam | bud-3 tin+4 ld+2 | Cuốn vở đầu tiên được chấm bằng bút đỏ. Ông khen nét chữ.
- Mời ông vào hội đồng cải cách tư pháp | tin+4 thn-2 | Ông luôn hỏi một câu: "Người ấy đã ăn gì chưa?"
- Cảm ơn và khuyên ông nghỉ ngơi | tin-1 | Ông vẫn đến cổng trại mỗi sáng thứ Hai, với một túi sách.
=1 tin+4 | Lời xin lỗi công khai được khắc ở sảnh tòa án. Học sinh đi ngang thường đọc thành tiếng.
=2 tl+2 | Bản án mới của ông dài hai trang và không có chỗ nào để nghi ngờ.
=3 tin-4 | Với nhiều người, tờ giấy nhận tiền vẫn là thứ họ nhớ nhất.

@ch_chim1 mt ch 0 bo:mt sau:8
Bốn con chim cuối cùng
N: Bốn con chim
Một loài chim chỉ còn bốn con, sống trong ống khói một nhà máy ở {P}. Nhà máy sắp được phá để xây khu căn hộ.
- Hoãn công trình | dn-4 mt+4 tr+2 | Căn hộ chờ. Chim không biết mình đang có luật sư.
- Bắt chim về trung tâm nuôi | bud-2 mt+1 | Cả bốn con không chịu ăn, cho đến khi có người thổi khói.
- Xây căn hộ quanh ống khói | bud-2 dn+1 mt+2 | Kiến trúc sư bán căn hộ "có hàng xóm quý hiếm".

@ch_chim2 cn dt 0 bo:mt sau:8
Quả trứng đầu tiên sau chín năm
1: Trong ống khói được giữ lại có một quả trứng.
2: Trong trung tâm nuôi đầy khói giả có một quả trứng.
3: Giữa khu căn hộ, trên cao, có một quả trứng.
Các nhà khoa học chia hai phe: ấp bằng máy, hay để chim tự ấp. Chim mẹ từng làm rơi hai quả.
- Ấp bằng máy | bud-1 mt+2 | Kỹ thuật viên hát cho trứng nghe, vì trong phòng không ai cấm.
- Để chim tự ấp | mt+3 tr+1 | Cả nước nín thở xem qua một máy quay nhỏ.
-- 40 | mt-3 all-1 | Một đêm gió. Sáng ra, nhiều người đến muộn chỗ làm.
- Xin ghép đôi với chim ở vườn thú nước khác | world+3 bud-1 | Con chim nước ngoài đến bằng ghế hạng nhất.

@ch_chim3 kt hg - bo:nn sau:9
Ba trăm con chim và một cánh đồng
1: Chim nuôi bằng máy được thả, và chúng đi theo tiếng người hát.
2: Cả đàn đã học bay ngay trước ống kính.
3: Đàn chim lai nói hai giọng.
Đàn chim đã có 300 con. Chúng thích ống khói vào ban đêm và hạt giống mới gieo vào ban ngày. Nông dân dựng bù nhìn, và chim làm tổ trên đầu bù nhìn.
- Đền tiền cho nông dân | bud-3 nd+3 mt+2 | Đơn đền tiền có mục "thái độ của con chim".
- Cho xua đuổi trong mùa gieo | nd+4 mt-3 tr-2 | Dùng pháo giấy. Chim nhặt giấy về lót tổ.
-1 Trồng sẵn một cánh đồng riêng cho chim | bud-2 mt+4 nd+1 | Khu đất của căn hộ năm xưa thành cánh đồng hướng dương.
-2 Trung tâm nuôi nhận bớt đàn | bud-3 nd+3 mt+1 | Chúng về, và đòi khói.
-3 Dựng thêm ống khói trong phố để kéo chim về | tr+3 tl+2 nd+2 | Quận nào cũng xin một cái.

@ch_chim4 vh lt + bo:vh
Con chim trên đồng tiền
1: Nông dân và chim đã đạt một nền hòa bình có hóa đơn.
2: Chim tránh đồng ruộng, và bớt hát.
3: Đàn chim đã chọn được nơi ở mới.
Loài chim đã ra khỏi danh sách nguy cấp. Ngân hàng muốn in hình nó lên đồng tiền mới. Trẻ em hỏi vì sao không in hình cái ống khói.
- In hình chim | tl+2 tr+2 | Con chim trên đồng xu trông hơi ngạc nhiên.
- In cả chim và ống khói | tr+4 all+1 | Đồng xu đẹp nhất năm, theo một hội sưu tầm ở rất xa.
- Để dành tiền đó cứu loài tiếp theo | mt+5 tin+2 | Loài tiếp theo là một con ốc rất chậm. Có nhiều thời gian.
=1 mt+3 dn-1 | Ống khói được xếp hạng di tích. Nó là di tích duy nhất có mùi.
=2 mt+1 bud-1 | Trung tâm nuôi nay chăm 11 loài khác, nhờ học được một điều: hãy hỏi chúng nhớ gì.
=3 dn+3 tl+2 | Căn hộ quanh ống khói đắt nhất thành phố. Bốn giờ sáng rất ồn.

@ch_sau1 kt kh - bo:nn sau:3
Loài sâu không ngủ
N: Dịch sâu
Một loài sâu lạ ăn hết 4.000 héc ta lương thực trong một tuần. Nông dân nói ban đêm nghe được tiếng chúng nhai.
- Phun thuốc mạnh từ máy bay | bud-3 nd+3 mt-6 | Sâu chết. Ong cũng vậy.
- Đốt các cánh đồng nhiễm | nd-5 inf+3 mt-2 | Khói bay qua ba tỉnh. Vành đai cháy giữ được phần còn lại.
- Thả loài kiến ăn sâu | bud-2 mt+2 nd-2 | Đàn kiến đến trong những chiếc hộp có ghi "đừng lắc".

@ch_sau2 ns qs - bo:nn sau:4
Giá bánh mì
1: Sâu hết, và không còn ong thụ phấn cho vườn quả.
2: Sâu dừng lại trước vành đai cháy.
3: Kiến ăn chậm mà chắc, và sâu ăn nhanh mà ít dần.
Mùa màng hụt một phần tư. Giá lương thực tăng. Ở các chợ, người ta mua bánh mì theo lát.
- Mở kho dự trữ | inf-5 bud-3 ld+3 | Trong kho có lương thực cho năm tháng và một gia đình mèo.
- Nhập khẩu gấp | bud-5 inf-3 nd-3 | Bánh mì có vị hơi khác. Trẻ con nhận ra đầu tiên.
- Áp giá trần | inf-4 dn-4 ld+2 gro-2 | Giá đứng yên. Bánh mì thì nhỏ lại.

@ch_sau3 cn dr 0 bo:nn sau:8
Hạt giống sâu không thích
1: Kho dự trữ chỉ còn lại những con mèo.
2: Hàng nhập đã lấp chỗ trống, và nông dân thấy mình thừa ra.
3: Ổ bánh mì nhỏ nhất từ trước đến nay đã vào bảo tàng.
Phòng thí nghiệm có giống cây mới mà sâu không ăn. Công ty làm ra nó muốn nông dân mua lại hạt giống mỗi năm.
- Nhà nước mua đứt bản quyền | bud-7 nd+5 gro+3~12 | Hạt giống được phát trong những túi giấy có hình con sâu buồn.
- Để công ty bán theo giá thị trường | dn+4 nd-4 gro+2~10 | Cánh đồng xanh tốt. Sổ nợ cũng vậy.
-1 Chi tiền đưa ong trở lại trước | bud-4 mt+6 nd+2 | Mười nghìn tổ ong lên xe tải ban đêm, rất khẽ.
-2 Cho gieo trên những cánh đồng đã cháy | nd+4 gro+2~10 | Đất tro tốt đến mức cây mọc lệch hàng.
-3 Nhân rộng đàn kiến, không cần giống mới | mt+4 nd+3 bud-1 | Sách hướng dẫn nuôi kiến bán chạy thứ nhì trong năm.

@ch_sau4 vh tt + bo:nn
Lễ tạ mùa
1: Những túi hạt giống của nhà nước đã đến mọi làng.
2: Giống mới phủ khắp nơi, và công ty vừa xây trụ sở 40 tầng.
3: Cách làm riêng của {Q} đã chặn được loài sâu.
Mùa này được nhất trong hai mươi năm. Nông dân mời {A} dự lễ tạ mùa. Theo lệ, khách quý phải ăn một món do làng chọn. Năm nay là sâu chiên.
- Ăn | nd+6 tin+3 all+1 | Món ấy giòn. {A} xin thêm muối, và cả làng vỗ tay.
- Từ chối khéo | nd-2 vc-1 | Người ta cười và đưa bánh mì. Ổ bánh rất to.
- Dùng bài phát biểu hứa bảo hiểm mùa màng | bud-4 nd+7 tin+2 | Lời hứa được viết lên cửa kho thóc, bằng sơn.
=1 mt-3 nd+1 | Có những vườn quả phải thụ phấn bằng tay, bằng chổi lông nhỏ, suốt nhiều năm sau.
=2 nd-1 mt+1 | Vành đai cháy năm ấy nay là một hàng cây, trồng để nhớ.
=3 mt+4 | Đàn kiến nay là vật nuôi được luật bảo vệ.

@ch_phim1 vh tt 0 bo:vh sau:5
Bộ phim về một người rất quen
N: Bộ phim về bạn
Một đài truyền hình làm phim dài tập về một nguyên thủ hay quên kính, sống trong dinh thự có mái dột. Cả nước đều biết đó là ai. Diễn viên nhại giọng {A} rất giống.
- Không can thiệp | tr+4 tin+3 | Tập một có 60 phần trăm dân số xem. {A} cũng xem, và tìm kính.
- Yêu cầu sửa kịch bản | tin-5 tr-4 | Nhân vật giờ không quên kính nữa. Phim hết vui, và ai cũng biết vì sao.
- Mời đoàn phim đến quay trong dinh thật | tin+3 vc-1 all+1 | Đạo diễn thất vọng: mái không dột.

@ch_phim2 vh lt 0 bo:vh sau:5
Nhân vật được yêu thích hơn bạn
1: Phim chiếu tự do và ai cũng trích lời thoại.
2: Bản bị cắt được chiếu, bản đầy đủ được chuyền tay.
3: Khách du lịch xếp hàng đòi xem phòng có mái dột.
Khảo sát cho thấy nhân vật trong phim được ủng hộ hơn {A} chín điểm. Nhân vật vừa hứa miễn phí tàu cho người già. Người già đang hỏi ở các nhà ga.
- Thực hiện lời hứa của nhân vật | bud-4 gi+7 tin+2 | Vé in câu thoại ấy. Biên kịch bắt đầu viết cẩn thận hơn.
- Giải thích rằng đó là phim | gi-2 tin-1 | Trưởng ga dán thông báo. Có người thêm vào: "Tiếc nhỉ."
- Tự đóng một cảnh trong phim | tin+3 tr+3 vc-2 | {A} đóng vai người sửa mái. Bị cắt còn bốn giây, rất đạt.

@ch_phim3 ct hg - bo:vh sau:5
Tập phim về cuộc khủng hoảng
1: Người già đi tàu miễn phí và gọi đó là "vé phim".
2: Từ sau thông báo ở ga, phim càng gay gắt.
3: Bốn giây của {A} được xem 80 triệu lần.
Tập tới kể một nguyên thủ giấu tin xấu suốt ba tháng. Câu chuyện là bịa, nhưng có chi tiết giống thật đến lạ. Có người trong văn phòng đã kể ra ngoài.
- Tìm người kể chuyện | tin-3 vc-2 | Đó là người tưới cây. Ông nghĩ ai cũng biết rồi.
- Tự công bố tin xấu trước khi phim chiếu | tin+5 dn-2 | Đêm đó hai bản tin nói cùng một điều. Phim nói hay hơn.
-1 Xem tập đó cùng nhân viên, trong phòng họp | tin+2 vc+3 | Không ai cười trong mười phút đầu. Sau đó có người bắt đầu kể thật.
-2 Bỏ lệnh sửa kịch bản năm xưa, và nói rõ là đã sai | tin+5 tr+4 vc-2 | Nhân vật quên kính trở lại. Cả nước gửi kính đến đài.
-3 Mở dinh cho dân vào xem sổ công việc | tin+4 thn-2 | Phòng được xem nhiều nhất là phòng bếp.

@ch_phim4 vh tt + bo:vh
Tập cuối
1: Người tưới cây vẫn tưới cây, và nói ít hơn.
2: Từ hôm đó, báo chí hỏi {A} trước rồi mới hỏi đoàn phim.
3: Văn phòng {A} nay dễ thở hơn.
Đoàn phim hỏi {A} nhân vật nên kết thúc thế nào. Họ đã viết ba cái kết và không ngủ được.
- Nhân vật rời ghế, về nhà trồng cây | tin+5 tr+2 | Cảnh cuối: ông tìm thấy chiếc kính, trên đầu mình.
- Nhân vật ở lại sửa nốt cái mái | ld+3 gi+3 | Cảnh cuối: trời mưa, và không có gì rơi xuống.
- Không trả lời, để họ tự quyết | tr+4 tl+2 | Họ chọn cái kết thứ tư. Cả nước tranh luận suốt một năm.
=1 tin+3 | Các đài khác nay cũng dám làm phim. Có phim rất dở, và đó là dấu hiệu tốt.
=2 tr-3 | Giới làm phim vẫn gửi kịch bản đi duyệt, dù không ai yêu cầu.
=3 gro+2 all+1 | Dinh thự nay có lượng khách hơn cả bảo tàng quốc gia. Nhân viên làm một cái mái dột giả.

@ch_hienphap1 tp lp 0 not:cn g:pres,parl y>1 bo:tp sau:8
Viết lại bản hiến pháp
N: Bản hiến pháp mới
Bản hiến pháp hiện tại có 212 lần sửa và một trang dán băng keo. Các luật gia đề nghị viết bản mới. Câu hỏi đầu tiên: ai cầm bút?
- Một hội đồng luật gia | tl+3 ld-2 | Bản nháp đầu rất chính xác. Không ai đọc hết trang một.
- Công dân được chọn ngẫu nhiên | tin+5 qh-4 | Hội đồng có một thợ cắt tóc, hai nông dân và một người tưởng mình trúng số.
- Quốc hội | qh+6 tin-2 | Điều đầu tiên họ thống nhất là chỗ đậu xe.

@ch_hienphap2 ct lt 0 not:cn bo:tp sau:7
Điều khoản về nhiệm kỳ
1: Các luật gia đã viết đến chương về quyền lực.
2: Người thợ cắt tóc đọc to chương về quyền lực cho cả phòng.
3: Quốc hội đã đến chương về quyền lực và đóng cửa phòng.
Phải quyết định một người được cầm quyền bao lâu. Ai cũng tránh nhìn {A} khi đọc điều này.
- Giới hạn rõ ràng, áp dụng cho cả {A} | tin+7 vc-5 world+3 | Có người đánh rơi bút. Đó là âm thanh duy nhất.
- Giới hạn, từ người kế nhiệm trở đi | tin-3 vc+3 | Điều khoản có một dấu hoa thị. Dấu hoa thị rất nhỏ.
- Không giới hạn, để cử tri quyết | tin-2 qh+3 tr-3 | Câu "để cử tri quyết" xuất hiện trên nhiều bức tường, có thêm dấu hỏi.

@ch_hienphap3 xh hg 0 not:cn bo:tp sau:6
Cả nước tranh cãi một dấu phẩy
1: Điều khoản nhiệm kỳ được vỗ tay, và giờ ai cũng muốn thêm điều của mình.
2: Ai cũng nói về dấu hoa thị.
3: Chương về quyền lực vẫn là chương bị bôi bút nhiều nhất.
Bản thảo được gửi đến mọi nhà. Một dấu phẩy ở điều 9 làm thay đổi quyền của người thuê nhà. Hai bên xuống đường, một bên giơ bảng có dấu phẩy.
- Giữ dấu phẩy, lợi cho người thuê | ld+5 dn-3 tl-2 | Chủ nhà in bảng có dấu chấm.
- Bỏ dấu phẩy, lợi cho chủ nhà | dn+3 ld-5 tl+2 | Dấu phẩy được chôn cất trong một đám tang giả rất đông.
-1 Mời giáo viên dạy văn viết lại cho dễ hiểu | tin+4 tr+2 | Điều 9 còn một câu. Các luật gia đọc xong, hơi buồn.
-2 Để hội đồng công dân quyết | tin+4 all+1 | Người thợ cắt tóc đề nghị cắt cả câu. Mọi người đồng ý.
-3 Quốc hội biểu quyết từng dấu câu | qh+3 tin-1 | Phiên họp dài nhất lịch sử. Dấu chấm phẩy thắng sát nút.

@ch_hienphap4 tp tt + not:cn bo:tp
Ngày bỏ phiếu
1: Người thuê nhà đến điểm bỏ phiếu từ sáng sớm.
2: Nhiều người thuê nhà nói họ sẽ ở nhà, căn nhà họ thuê.
3: Điều 9 mới là điều được đọc nhiều nhất.
Cả nước bỏ phiếu về bản hiến pháp mới. {A} có bài phát biểu cuối cùng trước khi phòng phiếu mở.
- Kêu gọi bỏ phiếu thuận | tin+2 vc-2 qh+2 | Bản mới được thông qua với 58 phần trăm. Trang dán băng keo vào bảo tàng.
-- 30 | tin-4 vc-5 | Bị bác sát nút. Băng keo được mua thêm.
- Chỉ kêu gọi mọi người đi bỏ phiếu | tin+5 | Tỷ lệ đi bầu cao nhất từ trước đến nay. Bản mới được thông qua.
- Đọc điều mình không thích trong đó | tin+6 vc-3 | Đọc xong, {A} nói vẫn sẽ bỏ phiếu thuận. Khán phòng im rất lâu.
=1 tl+3 | Các luật gia nước khác khen bản hiến pháp. Học sinh học nó khá vất vả.
=2 tin+5 all+1 | Người thợ cắt tóc treo một bản trong tiệm. Khách đọc trong lúc chờ.
=3 qh+3 thn+2 | Ở điều 140 có một quyền miễn trừ mới. Chỉ các nghị sĩ nhận ra.

@ch_giandiep1 an dt - bo:ca sau:4
Câu nói chỉ bảy người biết
N: Người nghe lén
Một tờ báo nước ngoài in nguyên văn câu {A} nói trong phòng họp kín. Trong phòng hôm đó có bảy người, và một chậu cây.
- Nghe lén cả bảy người | tin-3 vc-3 sang+2 | Phát hiện đầu tiên: không ai trong bảy người thích họp.
- Gài bảy tin giả khác nhau | vc-1 sang+3 | Mỗi người được kể một chuyện về con mèo của {A}. {A} không nuôi mèo.
- Hỏi thẳng cả bảy người | vc-2 tin+1 | Sáu người nhìn {A}. Một người nhìn chậu cây.

@ch_giandiep2 an dt - bo:ca sau:4
Chậu cây
1: Băng nghe lén không có gì, trừ tiếng lạo xạo ở gần cửa sổ.
2: Cả bảy chuyện về con mèo đều lên báo, cùng một ngày.
3: Người nhìn chậu cây đã đúng.
Trong chậu cây có một máy ghi âm nhỏ. Chậu cây là quà của một hãng hoa có cửa hàng ở mọi bộ.
- Gỡ hết chậu cây trong một đêm | sang+4 world+1 | Có 1.100 chậu. Phòng họp nào cũng trông buồn hơn.
- Để nguyên, nói cho họ nghe điều ta muốn | sang+5 vc-2 | Các bộ trưởng tập đọc kịch bản. Hai người có năng khiếu thật sự.
- Công bố cho cả nước | tin+3 world-2 dn-1 | Doanh số cây giả tăng gấp bốn.

@ch_giandiep3 ng hg 0 bo:ng sau:6
Người cắm hoa
1: Mất tai nghe, kẻ nghe lén vội liên lạc, và bị lộ.
2: Kẻ nghe lén tin kịch bản đến mức gửi về lời khen.
3: Vụ việc công khai, và một người bán hoa không kịp rời đi.
Người cắm hoa bị bắt là gián điệp chuyên nghiệp. Cô nói sẽ khai tất cả, nếu được ở lại {Q}. Cô thật lòng thích cắm hoa.
- Trao đổi lấy người của ta bị giữ ở ngoài | world+3 qd+2 sang+2 | Cuộc trao đổi diễn ra trong một vườn bách thảo.
- Xét xử công khai | tin+4 world-3 | Phòng xử án được trang trí rất sơ sài, có chủ ý.
-1 Xin lỗi bảy người bị nghe lén, rồi nhờ họ giúp hỏi cung | vc+3 sang+3 | Cô khai với bà bộ trưởng ít nói nhất.
-2 Tiếp tục dùng chuyện con mèo để gài cấp trên của cô | sang+6 vc-1 | Cơ quan bên kia gửi quà cho con mèo.
-3 Cho cô ở lại và làm việc cho ta | sang+5 tin-2 | Các bó hoa của đại sứ quán ta bỗng đẹp hẳn lên.

@ch_giandiep4 ct lt 0 bo:ca
Phòng họp không có cây
1: Người của ta về nhà, và gửi tặng vườn bách thảo một cái cây.
2: Bản án đã tuyên, và không có hoa.
3: Mạng lưới nghe lén đã bị gỡ từ bên trong.
Cơ quan an ninh đề nghị quy định mới: kiểm tra mọi món quà, mọi điện thoại, mọi người vào dinh, mãi mãi. Nhân viên dọn phòng hỏi: "Cả tôi nữa à?"
- Áp dụng đầy đủ | sang+6 tin-3 tl-2 | Bà dọn phòng xếp hàng mỗi sáng, sau hai vị tướng.
- Chỉ áp dụng cho phòng họp kín | sang+3 tin+2 | Phòng kín có một bức tranh vẽ cái cây.
- Bỏ họp kín, họp công khai tối đa | tin+6 sang-3 vc-3 | Ở cuộc họp công khai đầu tiên, có người ngủ ở hàng ghế cuối. Anh ta là nhà báo.
=1 vc-3 | Bảy người ấy vẫn làm việc giỏi. Họ không kể chuyện riêng trong phòng họp nữa.
=2 vc+2 tr+1 | Con mèo không có thật nay có trang riêng và 2 triệu người theo dõi.
=3 vc+4 | Người nhìn chậu cây trở thành cố vấn mà {A} tin nhất.
`);
})(typeof window !== 'undefined' ? window : globalThis);
