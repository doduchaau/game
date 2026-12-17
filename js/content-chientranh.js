// Tình huống chiến tranh, căng thẳng, mua sắm và nghiên cứu quốc phòng.
// Điều kiện riêng: war (ta đang có chiến tranh, {F} là đối phương), chien (F và F2 đang đánh nhau), minh (F là đồng minh), cang>N, luc<N, vk:ma, vkdang.
// Hiệu ứng riêng: tran (thế mặt trận), kho (lực lượng), sang (mức sẵn sàng), cang (căng thẳng với F), met (dân mệt mỏi).
(function (root) {
  root.WLS.addContent(String.raw`
@ct_thanhpho an lt - war bo:qp
Thành phố không thể giữ
Các tướng đề nghị rút khỏi {P} để lập phòng tuyến mới. Còn 60.000 người dân trong đó. {F} sẽ đến ngoại ô trong ba ngày.
- Rút quân, sơ tán dân trước | tran-9 tin+4 bud-3 met-4 | Chiếc xe buýt cuối cùng rời đi lúc bốn giờ sáng. Đèn đường vẫn bật.
- Giữ bằng mọi giá | tran+7 kho-5 met+9 qd-3 | Thành phố đứng vững. Danh sách dài bốn mươi trang.
-- 40 | tran-14 kho-8 met+12 qd-6 | Phòng tuyến vỡ trước khi dân kịp đi hết.
- Tuyên bố thành phố mở, không chiến đấu trong đó | tran-12 world+5 gi+3 qd-4 | Không một ngôi nhà nào sập. Lá cờ trên tòa thị chính thì đổi.

@ct_cautruc an qs - war bo:qp
Cây cầu duy nhất qua sông
Cây cầu đưa hàng tiếp tế cho ta, và có thể đưa xe tăng của {F} sang. Công binh đã gài xong. Họ chờ một cuộc gọi.
- Phá cầu | tran+8 kho-3 gro-3 nd-2 | Tiếng nổ nghe rõ từ hai thị trấn. Mặt trận yên ba tuần.
- Giữ cầu, dồn quân bảo vệ | tran+3 kho-4 sang+4 | Mỗi đêm có một cuộc giao tranh ở đầu cầu. Cây cầu vẫn còn.
-- 35 | tran-13 kho-4 | Họ qua cầu trong sương mù.
- Dựng cầu phao bí mật rồi phá cầu chính | bud-5 tran+6 vc-2 | Trên bản đồ của {F}, cây cầu phao không tồn tại.

@ct_tuongke an nh 0 war bo:qp
Hai kế hoạch, hai vị tướng
Một người muốn tổng phản công ngay trong tháng này. Người kia muốn chờ thời gian và thiếu hụt tiếp tế bào mòn {F}. Cả hai đã tranh luận bốn giờ liền. Giờ họ im lặng, chờ lệnh của {A}.
- Chọn phản công | tran+14 kho-6 met+5 qd+3 | Cuộc tấn công bắt đầu lúc 4 giờ 50 sáng.
-- 42 | tran-12 kho-9 met+8 qd-6 | Mũi tấn công sa lầy ở cây số mười chín.
- Chọn chờ đợi | tran-2 kho+4 met+3 sang+6 | Thời gian trôi chậm. Thiếu tiếp tế không đứng về phía ai.
- Bắt hai người soạn chung một kế hoạch | tran+5 sang+3 vc-4 met+2 | Kế hoạch chung có mũi phản công của người này và bài toán tiếp tế của người kia.

@ct_tubinh an lt 0 war bo:qp
Bốn nghìn tù binh
Trại tù binh thiếu lương thực và chỗ ngủ. Một số lính canh có anh em đã mất ngoài mặt trận. {F} đang giữ 2.600 người của ta.
- Đối xử đúng công ước, mở cửa cho thanh tra quốc tế | bud-3 world+6 tin+3 qd-2 | Một tù binh dạy lính canh chơi cờ. Trận đấu hòa.
- Đề nghị trao đổi toàn bộ | met-8 all+4 cang-5 kho+2 | Trên một cây cầu ngập gió, hai đoàn người đi ngược chiều nhau.
-- 30 | met+3 tin-2 | {F} đòi thêm điều kiện. Những chiếc xe quay về trống.
- Bắt họ lao động để nuôi trại | bud+2 world-7 tr-4 | Một bức ảnh lọt ra ngoài. Sáu nước triệu đại sứ.

@ct_thunguoinha vh tt - war bo:qp
Những lá thư báo tử
Văn phòng chỉ còn đủ người để gửi thư in sẵn. Một trung sĩ hỏi liệu có thể viết tay. Tuần này có 412 lá.
- {A} tự tay ký và viết một dòng cho mỗi lá | tin+5 gi+3 vc-4 met-4 | Dòng chữ cuối cùng gần như không đọc được. Không ai phàn nàn.
- Cử sĩ quan đến tận nhà | bud-2 qd+3 tin+2 | Cả nước học cách sợ một chiếc xe màu xanh dừng trước cổng.
- Tạm ngừng công bố số thương vong | met-6 tin-7 tr-4 | Con số biến mất khỏi báo. Nó không biến mất khỏi các gia đình.

@ct_haucan an qs - war bo:nl
Xe tăng hết dầu
Mặt trận cần gấp đôi nhiên liệu. Trạm xăng trong nước chỉ còn đủ mười một ngày. Không thể có cả hai.
- Ưu tiên mặt trận, phát tem xăng cho dân | tran+8 all-3 gro-4 inf+4 met+4 | Những con phố đầy xe đạp. Một số người thấy thích.
- Ưu tiên dân sinh | tran-8 all+2 sang-6 | Ở mặt trận, người ta kéo pháo bằng máy kéo.
- Mua giá cao qua nước thứ ba | bud-8 tran+3 inf+3 thn+3 | Ba con tàu mang cờ của một nước không có biển.

@ct_tinbao an dt - war bo:ca
Kế hoạch tác chiến trên tay đối phương
Tình báo chặn được một tài liệu: {F} có bản sao kế hoạch phản công của ta, ngày in mới năm ngày trước. Chỉ mười bốn người từng cầm nó.
- Đổi kế hoạch, để lộ bản giả | tran+10 vc-3 | Họ chuẩn bị rất kỹ ở nhầm chỗ.
-- 35 | tran-8 qd-3 | Họ biết đó là bản giả. Họ cũng biết bản thật.
- Điều tra cả mười bốn người | qd-5 tin+1 tran-3 thn-2 | Người làm lộ là một chiếc máy in.
- Im lặng và theo dõi | tran-4 vc+2 sang+3 | Đến tuần thứ sáu, người đó gọi một cuộc điện thoại quá dài.

@ct_nhamaychien kt qs 0 war bo:kt
Chuyển nhà máy ô tô sang làm xe quân sự
Bộ trưởng kinh tế có bản kế hoạch chuyển một phần ba công nghiệp sang phục vụ chiến tranh. Làm nhanh thì dễ, quay lại thì không.
- Chuyển một phần ba | kho+9 gro-5 une-4 dn-4 inf+4 | Dây chuyền xe gia đình cho ra chiếc xe bọc thép đầu tiên, sơn đúng màu cũ.
- Chuyển một phần nhỏ, trả giá cao | kho+4 bud-6 dn+4 | Các chủ hãng trở nên rất yêu nước.
- Giữ kinh tế dân sự nguyên vẹn | gro+2 tran-5 tl+2 | Cửa hàng vẫn đầy hàng. Mặt trận vẫn thiếu xe.

@ct_bieutinhphanchien xh hg - war not:cn bo:ca
Nửa triệu người đòi hòa bình
Đoàn người kéo dài bảy cây số, dẫn đầu là những bà mẹ. Một nhóm cựu binh đứng hai bên đường. Họ chưa chọn sẽ làm gì.
- Gặp đại diện các bà mẹ | met-9 tin+4 vc-4 qd-3 | Cuộc gặp dài hai tiếng. {A} nói rất ít.
- Cấm tuần hành thời chiến | met+8 tr-7 tin-5 qd+3 #dan_ap | Quảng trường trống. Các ban công thì không.
- Để họ tuần hành, không đáp lại | met+2 tr+1 tin-1 | Một cựu binh bước xuống lòng đường và đi cùng.

@ct_thonghoa ng hg 0 war bo:ng
Bức thư từ phía bên kia
Một nhà ngoại giao già chuyển thư tay của người đứng đầu {F}. Ba trang đầu là lời trách móc. Dòng cuối hỏi: "Chúng ta đã định dừng ở đâu?"
- Trả lời, đề nghị gặp kín | met-5 cang-8 tran-2 vc-3 world+3 | Hai phái đoàn gặp nhau trong một khách sạn đã đóng cửa vì hết mùa.
- Công bố bức thư | tin+3 tran+4 world-4 met+4 | Cả nước cười. Nhà ngoại giao già không chuyển thư nữa.
- Đợi một trận thắng rồi mới trả lời | tran+3 met+4 kho-2 | Bức thư nằm dưới tập bản đồ.

@ct_tanconghatang an kh - war bo:nl
Lưới điện bị đánh trúng
Một nửa số nhà máy điện hỏng trong một đêm. Nhiệt độ ngoài trời đang giảm. Bộ Quốc phòng có sẵn danh sách mục tiêu tương tự của {F}.
- Sửa điện, lập 4.000 điểm sưởi ấm | bud-8 all+3 tin+4 met-4 | Trong lớp học cũ, người lạ chia nhau ổ cắm và cà phê.
- Đáp trả vào lưới điện của {F} | tran+6 world-8 met+3 tr-4 | Hai đất nước ngồi trong cùng một bóng tối.
- Dồn phòng không về các thành phố | tran-6 all+2 sang+3 | Bầu trời thành phố yên hơn. Bầu trời mặt trận thì không.

@ct_tinhnguyen xh ch + war bo:qp
Hàng người trước trạm tuyển quân
Tám vạn người tình nguyện trong một tuần. Trong số đó có một giáo sư 61 tuổi và một cậu bé khai thêm hai tuổi.
- Nhận người đủ điều kiện, huấn luyện đủ ba tháng | kho+5 bud-3 sang+4 | Giáo sư được phân về đơn vị bản đồ. Cậu bé được phân về nhà.
- Đưa ra mặt trận ngay | tran+7 kho+2 met+7 qd-3 | Họ đi với tinh thần rất cao và đôi giày rất mới.
- Lập lực lượng dân phòng | tin+3 tl+2 gi+2 | Họ học băng bó, học dập lửa, và học tên hàng xóm.

@ct_phongvien ng tt 0 war bo:ng
Phóng viên quốc tế xin ra tiền tuyến
Bốn mươi hãng tin muốn vào vùng chiến sự. Họ sẽ kể câu chuyện của ta cho thế giới, gồm cả những phần ta không muốn kể.
- Cho vào tự do | world+6 tin+2 tran-2 qd-3 | Bức ảnh nổi tiếng nhất chụp một người lính đang tưới cây.
- Cho vào, có sĩ quan đi cùng | world+2 qd+1 | Họ thấy những gì được thấy, và viết về những gì không được thấy.
- Từ chối | world-5 tran+2 | Thế giới nghe câu chuyện từ phía {F}.

@ct_lechviet vh ch + war bo:vh
Một đêm không có tiếng súng
Đêm lễ lớn nhất năm. Ở một đoạn chiến hào, lính hai bên tự ngừng bắn và ném kẹo cho nhau. Bộ chỉ huy hỏi nên làm gì.
- Đề nghị {F} ngừng bắn chính thức ba ngày | met-9 world+5 all+3 tran-2 | Ba ngày. Có người đá bóng. Không ai nhớ tỷ số.
- Làm ngơ | met-3 qd+2 | Báo cáo hôm đó ghi: "Tình hình yên tĩnh".
- Kỷ luật đơn vị | qd-6 tran+2 tr-3 | Đoạn chiến hào nổ súng lại đúng nửa đêm.

@ct_congnghemoi an qs 0 war bo:kc
Vũ khí tự chọn mục tiêu
Một nhóm kỹ sư đưa ra hệ thống tự tìm và tự quyết định bắn. Nó giảm một nửa thương vong của ta. Không ai chắc nó phân biệt được xe cứu thương.
- Đưa vào sử dụng | tran+12 world-6 tr-4 | Hiệu quả vượt mong đợi. Báo cáo sự cố được đóng dấu mật.
-- 30 | tran+6 world-12 tin-7 met+6 | Nó đã không phân biệt được.
- Chỉ dùng khi có người bấm nút | tran+6 bud-3 tin+2 | Một trung úy 23 tuổi bấm nút. Cô xin chuyển đơn vị sau đó.
- Từ chối, đề xuất cấm trên toàn thế giới | world+6 tran-3 tr+3 | Đề xuất được 70 nước ủng hộ, không có {F}.

@ct_danthuong ng kh - q war bo:ng
Ngôi trường không có trên bản đồ mục tiêu
Đòn đánh của ta vào {F} trúng một ngôi trường dùng làm nơi trú ẩn. Ảnh đã ở khắp thế giới. Bộ Quốc phòng chưa biết nên gọi đó là gì.
- Nhận lỗi, mở điều tra độc lập | world+6 tin+4 qd-4 vc-3 | Bản báo cáo dài 90 trang. Trang đầu tiên là danh sách tên.
- Nói rằng đối phương dùng dân làm lá chắn | world-3 qd+3 tr-4 | Một nửa thế giới tin. Nửa kia có ảnh vệ tinh.
- Tạm ngừng các đòn đánh tầm xa | world+4 tran-6 met-4 | Bầu trời {F} im lặng ba tuần.

@ct_dehoahatnhan an kh - war hn bo:ng
Đối phương nhắc đến nút bấm
Người đứng đầu {F} nói trên truyền hình rằng "mọi vũ khí đều đã sẵn sàng". Các siêu thị trong nước hết nước đóng chai trong hai giờ.
- Nhắn kín rằng ta không tìm cách lật đổ họ | cang-10 tran-4 tin-1 world+4 | Hai hôm sau, bài phát biểu biến mất khỏi trang web của họ.
- Mở hầm trú ẩn, diễn tập toàn dân | bud-5 met+6 tin+3 sang+4 | Trẻ em học cách xếp hàng xuống tàu điện ngầm. Chúng thấy vui.
- Coi là lời dọa suông | tran+4 tin-4 gi-3 | Không có gì xảy ra. Cả nước mất ngủ một tháng để biết điều đó.

@ct_tuonglinhhatnhan an lt - war co:rande bo:qp
Chiếc cặp màu đen
Các tướng đề nghị được tự quyết dùng vũ khí hạt nhân nếu mất liên lạc với {A}. Họ nói đó là thủ tục. Bản dự thảo chỉ dài một trang.
- Từ chối, chỉ mình {A} được ra lệnh | tin+4 qd-4 world+3 | Chiếc cặp vẫn đi theo {A}, kể cả khi đi khám răng.
- Đồng ý, cần ba chữ ký | qd+4 sang+4 tin-3 | Ba người đó không được đi chung một chuyến bay.
- Cất đầu đạn xa tên lửa | world+6 sang-5 tr+4 qd-3 | Đầu đạn nằm ở kho riêng, cách xa bệ phóng. Ai cũng ngủ ngon hơn một chút.

@ct_sauhatnhan ng kh - q bo:ng
Thế giới sau vụ phóng
Đại sứ của nhiều nước rời {Q} trong cùng một buổi sáng. Bác sĩ hỏi có được sang phía bên kia cứu người không. Không ai trong nội các nhìn vào mắt nhau.
- Mở cửa cho mọi đoàn cứu trợ | world+10 tran-8 met-10 bud-8 | Đoàn xe đầu tiên đi trong im lặng. Người lái xe đeo khẩu trang và khóc.
- Bảo vệ quyết định trước toàn dân | qd+3 tin-5 tr-6 world-4 | Bài phát biểu dài 40 phút. Không ai hỏi câu nào.
- Cam kết không bao giờ dùng lần thứ hai | world+6 tin+2 qd-3 | Lời cam kết được ghi nhận. Không ai ghi là tin.

@ct_thangtran ng dp + q bo:ng
Bàn hòa bình của người thắng
{F} chờ nghe điều kiện. Trong phòng có ba bản dự thảo. Một bản sẽ được vỗ tay hôm nay, một bản sẽ được cảm ơn sau ba mươi năm.
- Đòi bồi thường đầy đủ | bud+22 rel-12 tin+3 world-4 cang+25 | Họ ký mà không ngẩng đầu. Đứa cháu của người ký nhìn rất chăm chú.
- Giúp họ tái thiết | bud-10 rel+30 world+10 tr+4 qd-4 | Cây cầu đầu tiên được dựng lại mang tên cả hai nước.
- Chỉ đòi giải trừ quân bị | rel-4 qd+5 world+2 tin+2 | Các kho vũ khí được niêm phong bằng sáp đỏ.

@ct_hoaca xh lt 0 q bo:qp
Những người trở về
Hai trăm nghìn người lính trở về cùng lúc. Một số không ngủ được. Một số không còn việc để quay lại. {F} cũng đang đón những người lính của họ.
- Luật cựu binh: nhà ở, chữa trị, việc làm | bud-10 qd+8 ld+4 tin+4 | Phòng khám đầu tiên do chính một cựu binh trông coi.
- Giữ họ lại trong quân đội | bud-6 qd+4 une-2 kho+4 | Doanh trại đông. Nhiều người thấy thế dễ chịu hơn là về nhà.
- Một lễ đón lớn rồi ai về nhà nấy | qd-5 all+2 une+4 | Cuộc diễu hành dài ba tiếng. Sáng hôm sau rất im lặng.

@ct_thuatran ct kh - q bo:tt
Đất nước sau thất bại
Lá cờ {F} đã rời đi, hóa đơn thì ở lại. Đám đông hỏi ai chịu trách nhiệm. Các tướng nhìn chính phủ. Chính phủ nhìn các tướng.
- Nhận trách nhiệm trước toàn dân | tin+8 vc-10 qd+3 | Bài phát biểu ngắn nhất trong sự nghiệp của {A}. Không ai la ó.
- Đưa các tướng ra ủy ban điều tra | tin+3 qd-10 gi-2 | Phiên điều trần dài bốn tháng. Doanh trại theo dõi từng ngày.
- Kêu gọi đoàn kết, nhìn về phía trước | tin-4 all+2 vc+2 | Đất nước nhìn về phía trước, thỉnh thoảng ngoái lại.

@ct_phiabenkia ng qs - chien bo:ng
{F} xin vũ khí
{F} và {F2} đang giao tranh. {F} gửi một danh sách dài và lời nhắn: "Chúng tôi không xin người, chỉ xin đạn". {F2} nói ai giúp sẽ bị coi là một bên tham chiến.
- Gửi vũ khí | rel+18 relb-20 kho-5 bud-3 tr-2 | Những thùng hàng không ghi tên người gửi. Ai cũng biết.
- Chỉ gửi thuốc và lương thực | rel+7 relb-3 bud-3 world+4 | Bác sĩ của {Q} mổ cho lính cả hai bên.
- Từ chối, giữ trung lập | rel-9 relb+3 gi+2 | Lời cảm ơn vẫn được gửi đến, rất ngắn.

@ct_nguoitinanchien xh lt - chien bo:ld
Người chạy khỏi chiến sự
Hai triệu người đã rời {F}. Sân bay {Q} đón chuyến đầu tiên, nhiều trẻ em đi một mình, tên viết trên cánh tay. {F2} gọi đây là "tuyên truyền".
- Đón tất cả trẻ em và gia đình | bud-7 world+7 rel+8 gi-3 nd-2 #nhap_cu | Hàng nghìn gia đình ghi danh nhận nuôi trong một buổi tối.
- Lập trại ở gần biên giới của họ | bud-4 world+3 rel+3 | Trại có trường học. Không ai muốn gọi nó là trường học.
- Đóng góp tiền cho nước khác đón | bud-3 world-2 tr-3 | Biên lai được đóng khung gửi về.

@ct_trunggian ng hg 0 chien bo:ng
Chiếc bàn thứ ba
{F} và {F2} cùng kiệt sức và cùng không chịu nói trước. Cả hai hỏi riêng {Q}, cách nhau bốn mươi phút.
- Mời cả hai đến {Q} | vc-6 rel+10 relb+10 world+8 bud-2 | Họ ăn tối ở hai phòng. Đến món tráng miệng thì chỉ còn một phòng.
-- 45 | vc-6 rel-4 relb-4 world-1 | Cuộc gặp vỡ vì thứ tự treo cờ.
- Chuyển tin nhắn trong im lặng | rel+5 relb+5 vc-2 | Không ai biết {Q} đã làm gì. Tiếng súng thưa dần.
- Khuyên họ đến Liên Hợp Quốc | world+2 rel-2 relb-2 | Hồ sơ của họ xếp thứ mười bảy.

@ct_camvanchien kt lp - chien bo:kt
Cả thế giới cấm vận {F2}
Vì cuộc chiến với {F}, phần lớn các nước ngừng buôn bán với {F2}. {Q} mua của họ nhiều hơn mức các báo cáo dám viết.
- Tham gia cấm vận đầy đủ | relb-15 rel+8 world+6 inf+7 dn-4 | Kệ hàng thay đổi. Một số nhãn hiệu biến mất trong một đêm.
- Tham gia, trừ năng lượng và thuốc | relb-6 world+1 inf+2 tin-1 | Danh sách ngoại lệ dài hơn danh sách cấm.
- Không tham gia | relb+8 rel-8 world-7 bud+4 | Hàng giá rẻ chất đầy cảng. Điện thoại ngoại giao cũng đầy.

@ct_dongminhgoi ng dp - minh chien bo:qp
Đồng minh gọi lúc nửa đêm
{F} là đồng minh của {Q} và đang có chiến tranh với {F2}. Hiệp ước có hai dòng. Họ đọc lại cả hai dòng qua điện thoại.
- Gửi một sư đoàn viễn chinh | rel+20 relb-25 kho-9 bud-8 qd+3 tr-6 | Sư đoàn lên tàu trong đêm, có ban nhạc nhưng không chơi.
- Gửi không quân và tình báo | rel+9 relb-14 kho-4 bud-4 | Máy bay của {Q} không có mặt trong thông báo nào.
- Giải thích rằng hiệp ước cần được hiểu rộng | rel-24 world-5 gi+2 tin-3 | Họ lắng nghe hết. Rồi họ gác máy rất nhẹ.

@ct_tapkich an kh - cang>55 bo:qp
Một chiếc máy bay bay lạc
Máy bay quân sự của {F} vừa vào sâu không phận {Q} 90 cây số. Phi công của ta đang bay song song và hỏi: "Xin chỉ thị". Có bốn phút.
- Hộ tống ra ngoài | cang-12 rel+4 qd-3 | Hai phi công nhìn thấy mặt nhau. Một người vẫy tay.
- Bắn cảnh cáo | cang+10 qd+4 tin+2 | Vệt sáng trước mũi máy bay. Chiếc máy bay quay đầu.
-- 25 | cang+35 rel-15 world-5 | Phát cảnh cáo trúng cánh.
- Ép hạ cánh | cang+20 rel-8 tin+5 world-2 | Chiếc máy bay đỗ ở sân bay tỉnh. Trẻ con đến chụp ảnh.

@ct_duongdaynong ng dp 0 cang>40 bo:ng
Đường dây nóng chưa ai gọi
Giữa {Q} và {F} có một chiếc điện thoại đỏ, lắp từ 20 năm trước. Căng thẳng đang tăng. Không ai chắc nó còn hoạt động.
- Nhấc máy gọi trước | cang-25 rel+8 vc-3 qd-2 | Nó còn hoạt động. Đầu bên kia bắt máy sau một hồi chuông.
- Đề nghị lập vùng không bay và không tập trận | cang-15 rel+3 sang-4 | Hai bên lùi lại đúng số cây số bằng nhau, đo ba lần.
- Không gọi, đưa các đơn vị tuyến đầu vào trạng thái trực chiến | cang+18 sang+7 qd+3 world-2 | Bên kia cũng đếm được số đơn vị trực chiến.

@ct_tintinhbao an dt - cang>60 bo:ca
Báo cáo có dấu đỏ
Tình báo tin rằng {F} sẽ tấn công trong vòng hai tháng, độ chắc chắn 60%. Quân đội đề nghị đánh trước. Lịch sử đầy những báo cáo 60%.
- Đặt quân đội vào mức sẵn sàng cao nhất | sang+14 bud-4 cang+6 inf+2 | Các doanh trại sáng đèn suốt đêm. Vệ tinh của họ nhìn thấy.
- Công bố báo cáo cho cả thế giới | cang-12 world+5 tin+1 | {F} gọi đó là chuyện hoang đường, rồi lặng lẽ rút hai lữ đoàn.
- Cất báo cáo vào ngăn kéo | vc+2 sang-3 qd-4 | Người viết báo cáo gửi lại bản thứ hai, in đậm hơn.

@ct_khieukhich ng tt - cang>35 bo:ng
Lá cờ bị đốt trên truyền hình
Trong một cuộc biểu tình ở {F}, người ta đốt cờ {Q}. Đám đông trong nước đòi đáp trả. Đại sứ quán của {F} đã có người đứng trước cổng.
- Bảo vệ đại sứ quán và kêu gọi bình tĩnh | cang-10 rel+5 tin+1 gi-2 | Cảnh sát đứng thành hàng suốt đêm. Trời mưa, đám đông về sớm.
- Đòi xin lỗi chính thức | cang+6 tin+4 vc+2 | Họ gửi một lá thư có chữ "đáng tiếc".
- Trục xuất đại sứ | cang+20 rel-12 tin+5 world-3 | Đại sứ ra sân bay với hai va li và một con mèo.

@ct_goithau an dt - y>0 bo:qp
Ba hãng, một hợp đồng trăm năm
Hợp đồng trang bị lớn nhất lịch sử có ba nhà thầu. Một hãng rẻ nhất, một hãng tốt nhất, và một hãng có người anh rể ngồi ở Bộ Quốc phòng.
- Chọn hãng tốt nhất | bud-10 kho+10 thn-2 qd+3 | Hàng đến đúng hạn. Các tướng đọc hướng dẫn sử dụng dày 1.100 trang.
- Chọn hãng rẻ nhất | bud-5 kho+5 qd-2 | Áo giáp vừa với hai phần ba số lính.
- Đấu thầu lại, công khai toàn bộ | thn-6 tin+4 vc-4 sang-3 | Người anh rể nghỉ hưu sớm. Trang bị đến muộn một năm.

@ct_kysubodi cn nh - vkdang bo:kc
Trưởng nhóm thiết kế nhận được lời mời
Người đứng đầu chương trình vũ khí được một hãng nước ngoài trả lương gấp mười hai lần. Chị ấy không giấu chuyện này. Chị ấy chỉ muốn biết {Q} nghĩ gì.
- Lập quỹ giữ người tài quốc phòng | bud-5 qd+2 tr+3 gro+2~12 | Chị ở lại. Ba đồng nghiệp đang ở nước ngoài gọi điện hỏi thăm.
- Cấm xuất cảnh | tin-4 tr-5 qd+2 | Chị ở lại. Những ý tưởng hay thì không nói ra nữa.
- Để chị đi, đào tạo lớp kế tiếp | tr+2 qd-4 gro+3~18 | Buổi chia tay có bánh ngọt và một bản cam kết bảo mật dày.

@ct_bimat cn dt - vkdang bo:ca
Bản vẽ trong vali du khách
Hải quan tìm thấy bản vẽ của chương trình vũ khí đang chạy trong vali một du khách. Đó là bản vẽ thật, còn mới hơn bản của Bộ Quốc phòng.
- Siết an ninh mọi phòng thí nghiệm | bud-3 sang+3 tr-2 tin+1 | Các nhà khoa học phải qua bốn lớp cửa để lấy cà phê.
- Đổi người này lấy người của ta | tin+3 vc-2 world-1 | Cuộc trao đổi diễn ra ở một bãi đỗ xe, trong mưa.
- Cho lọt ra một bản vẽ sai | sang+4 vc-1 | Hai năm sau, một nước nào đó chế tạo rất cẩn thận một thứ không bay được.

@ct_thunghiemdan cn lt - vkdang bo:qp
Bãi thử cạnh ngôi làng
Bãi thử vũ khí mới cần mở rộng. Trong vùng có 900 gia đình và một nghĩa trang cổ. Thử ở nơi khác thì chậm một năm.
- Di dời dân với đền bù gấp ba | bud-6 nd-5 qd+3 | Ngôi làng mới có điện, nước và không có cây nào.
- Dời bãi thử ra xa | bud-3 nd+4 qd-4 sang-2 | Tiếng nổ giờ chỉ còn là chuyện kể.
- Thử theo lịch, sơ tán từng đợt | nd-3 mt-4 gi-2 | Mỗi thứ Năm, cả làng đi dã ngoại bắt buộc.

@ct_xuatkhauvukhi kt lt 0 vk:co bo:kt
Vũ khí mang nhãn {Q}
Một hãng quốc phòng trong nước xin giấy phép bán hàng loạt ra thế giới. Đơn hàng tạo 40.000 việc làm. Không ai cam kết được chúng sẽ bắn vào đâu.
- Cho phép, kiểm soát người mua cuối cùng | bud+8 une-3 vc-3 tr-2 | Danh sách khách hàng ngắn, và được đọc kỹ.
- Cho phép rộng rãi | bud+16 une-5 world-7 tr-6 | Hai năm sau, nhãn {Q} xuất hiện trong bức ảnh của một phóng viên.
- Cấm xuất khẩu | world+4 tr+4 une+2 dn-4 | Hãng ấy chuyển sang làm máy bơm. Máy bơm rất tốt.

@ct_quandoicu an qs - luc<38 bo:qp
Súng già hơn lính
Một nửa trang bị được sản xuất trước khi những người lính hiện nay ra đời. Một trung sĩ giữ xe tăng chạy được nhờ phụ tùng của bảo tàng.
- Chương trình thay mới năm năm | bud-12 kho+12 qd+5 | Chiếc xe tăng cũ về lại bảo tàng, cùng với phụ tùng của nó.
- Bỏ bớt đơn vị, giữ cái tốt | bud+2 kho-3 sang+10 qd-5 | Quân đội nhỏ đi và chạy được.
- Xin viện trợ trang bị cũ từ nước ngoài | kho+6 bud-2 tin-2 | Hướng dẫn sử dụng viết bằng sáu thứ tiếng, không có tiếng của {Q}.

@ct_giaitru ng cd + y>1 bo:ng
Hội nghị cắt giảm vũ khí
Lần đầu sau 40 năm, các nước cùng ngồi lại để bàn cắt giảm quân bị. Ai cũng sẵn sàng giảm, miễn là người khác giảm trước.
- Cắt trước để làm gương | world+9 kho-7 bud+5 qd-7 tr+5 | Cả hội trường vỗ tay. Bốn nước làm theo.
- Cắt theo tỷ lệ, có kiểm chứng | world+5 kho-3 bud+2 vc-4 | Thanh tra hai bên đếm đạn và trở thành bạn.
- Chỉ dự và chụp ảnh | world-2 qd+2 | Bức ảnh đẹp. Các kho đạn không thay đổi.
`);
})(typeof window !== 'undefined' ? window : globalThis);
