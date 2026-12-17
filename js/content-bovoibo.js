// Đợt 3: bộ với bộ. Hai bộ tranh cãi, người đứng đầu phân xử.
// bo: là bên thứ nhất {B1}, vs: là bên thứ hai {B2}. Dòng A: và B: là lý lẽ của từng bên.
// Phương án 1 nghiêng về {B1}, phương án 2 nghiêng về {B2}, phương án 3 là cách thứ ba. Tinh thần hai bộ tự thay đổi theo đó,
// trừ khi ghi rõ ba+N (bên thứ nhất) hoặc bb-N (bên thứ hai).
(function (root) {
  // ---------- Giành tiền ----------
  root.WLS.addContent(String.raw`
@bb_tienthua ns hg 0 bo:gd vs:qp
Khoản tiền thừa cuối năm
Ngân sách năm nay thừa ra một khoản nhỏ, chuyện chưa từng có. {B1} và {B2} cùng gửi công văn xin, cách nhau bốn phút.
A: Bốn trăm trường đang dột. Học sinh biết chỗ nào nên đặt chậu.
B: Trường dột thì học vẫn được. Hàng rào thủng thì không.
- Sửa mái trường | bud-4 tr+4 tl+3 qd-3 | Những chiếc chậu được đem trồng hoa.
- Sửa doanh trại và hàng rào | bud-4 qd+5 tr-3 | Hàng rào mới rất thẳng. Mái trường vẫn giữ nhịp khi trời mưa.
- Trả bớt nợ công | bud+4 ba-3 bb-3 vc-2 | Hai bộ lần đầu tiên đồng ý với nhau: đó là ý tồi.

@bb_luonggiaovien ns qs 0 bo:tc vs:gd
Lương giáo viên tăng hay chưa
{B2} đã hứa tăng lương giáo viên trên truyền hình. {B1} xem truyền hình mới biết.
A: Không ai hỏi chúng tôi. Lời hứa đó chưa có tiền ở phía sau.
B: Thầy cô đã nghe rồi. Rút lại bây giờ thì ai còn đứng lớp?
- Hoãn một năm | bud+3 tl-4 tr-3 tin-3 | Giáo viên dạy học sinh nghĩa của từ "dự kiến".
- Tăng ngay như đã hứa | bud-7 tl+5 tr+3 inf+2 | Một cô giáo mua đôi giày mới và kể cho cả lớp.
- Tăng cho vùng khó khăn trước | bud-3 nd+3 tl-1 | Có giáo viên thành phố hỏi đường lên núi.

@bb_thuocdatvsno yt lt - bo:yt vs:tc
Viên thuốc giá một căn nhà
Một loại thuốc mới cứu được 600 bệnh nhân hiếm mỗi năm. Giá mỗi người bằng một căn nhà. {B2} tính ra số tiền đó mua được vắc xin cho cả nước.
A: Sáu trăm người này có tên. Tôi có danh sách.
B: Những người được vắc xin cứu cũng có tên. Chỉ là chưa ai biết.
- Chi trả toàn bộ | bud-7 tin+4 gi+2 | Trong 600 người có một cậu bé muốn làm kế toán.
- Dùng tiền cho vắc xin | bud-4 all+2 tin-4 | Biểu đồ rất đẹp. Danh sách kia được cất đi.
- Ép hãng thuốc giảm giá | bud-3 vc-5 tin+2 dn-2 | Hãng giảm một nửa, rồi gọi đó là lòng tốt.
-- 35 | vc-5 tin-3 | Hãng rút thuốc khỏi thị trường trong im lặng.

@bb_duongvaruong ht qs 0 bo:gt vs:nn
Con đường chạy qua ruộng
{B1} muốn mở cao tốc thẳng qua vùng trồng trọt tốt nhất. {B2} đã cắm cọc ở đó, loại cọc có hoa.
A: Đi vòng tốn thêm 60 cây số và ba năm.
B: Đất này cho ba vụ một năm. Nhựa đường thì chỉ cho một.
- Làm đường thẳng | gro+6~18 nd-6 bud-5 inf+2 | Con đường rất nhanh. Người ta lái qua mà không biết mình vừa đi qua cái gì.
- Làm đường vòng | bud-8 nd+4 gro+3~24 | Con đường có thêm 14 khúc cua và một quán nước nổi tiếng.
- Xây cầu cạn trên ruộng | bud-12 nd+2 gro+5~24 mt+1 | Nông dân gặt lúa dưới bóng râm, lần đầu tiên trong lịch sử.

@bb_quydubao ns hg - inf>6 bo:ld vs:tc
Trợ cấp tăng theo giá
Giá cả tăng nhanh. {B1} muốn trợ cấp tự động tăng theo. {B2} nói cách đó sẽ làm giá tăng nhanh hơn nữa.
A: Người nghèo không ăn được lời giải thích.
B: Nếu mọi thứ đều chạy theo giá, giá sẽ không bao giờ đứng lại.
- Tăng tự động theo giá | bud-6 inf+5 gi+5 ld+4 | Tháng sau giá tăng. Tháng sau nữa, trợ cấp cũng vậy.
- Giữ nguyên mức trợ cấp | inf-3 gi-6 ld-4 | Những người già đi chợ muộn hơn, khi hàng giảm giá.
- Phát lương thực thay vì tiền | bud-5 gi+2 nd+3 thn+2 | Các bà nội trợ lập ra một thị trường đổi dầu ăn lấy bột.

@bb_vetinh cn dr 0 bo:kc vs:nn
Vệ tinh nhìn lúa hay nhìn sao
Chỉ có tiền cho một vệ tinh. {B1} muốn nghiên cứu vũ trụ. {B2} muốn biết khi nào ruộng cần nước.
A: Con người ngẩng lên trời trước rồi mới học trồng trọt.
B: Và họ ngẩng lên để xem có mưa không.
- Vệ tinh khoa học | bud-5 tr+4 gro+3~24 world+2 nd-2 | Bức ảnh đầu tiên rất mờ và rất đẹp.
- Vệ tinh nông nghiệp | bud-5 nd+5 inf-2~12 | Nông dân nhận tin nhắn từ trên trời, theo đúng nghĩa đen.
- Thuê chung vệ tinh với nước khác | bud-2 world+2 tr-1 ba-2 bb-1 | Mỗi thứ Ba, vệ tinh thuộc về chúng ta.

@bb_sanvandong vh dr 0 bo:vh vs:yt
Sân vận động hay bệnh viện
Mảnh đất cuối cùng ở thủ đô vừa trống. {B1} có bản vẽ sân vận động. {B2} có bản vẽ bệnh viện. Cả hai bản vẽ đều có cây xanh.
A: Người ta tập thể thao thì đỡ phải vào bệnh viện.
B: Cổ động viên của họ sẽ cần bệnh viện ngay trận đầu.
- Sân vận động | bud-6 tr+5 ld+2 gi-3 | Trận khai mạc hòa không bàn thắng. Cả thành phố vẫn khóc.
- Bệnh viện | bud-7 gi+5 all+1 tr-2 | Đứa trẻ đầu tiên sinh ở đó được tặng một quả bóng.
- Bệnh viện có sân tập trên mái | bud-10 all+2 | Bệnh nhân khoa xương khớp có chỗ ngắm người khác chạy.

@bb_xangdau ns qs - bo:nl vs:tc
Thuế xăng đi về đâu
{B1} đòi giữ lại thuế xăng để làm lưới điện mới. {B2} đã tiêu số tiền đó từ tháng Hai.
A: Tiền từ xăng phải dùng để ngày mai bớt cần xăng.
B: Ngày mai rất quan trọng. Lương tháng này cũng vậy.
- Dành riêng cho lưới điện | bud-4 mt+4 gro+3~18 | Một cột điện mới được đặt tên theo một loại thuế.
- Giữ trong ngân sách chung | bud+3 mt-2 | Khoản tiền biến mất đúng theo kế hoạch.
- Chia đôi, công khai hằng quý | bud-1 tin+3 mt+1 | Bản báo cáo quý đầu tiên có một lỗi cộng. Cả nước cùng tìm.

@bb_thuongtet ns nh 0 bo:tt vs:tc
Tiền thưởng cho người tiết kiệm
{B1} đề nghị thưởng cơ quan nào tiết kiệm được ngân sách. {B2} nói thưởng thì không còn là tiết kiệm.
A: Không ai tắt đèn nếu tắt đèn không được gì.
B: Họ sẽ tắt đèn cả trong giờ làm việc.
- Thưởng theo số tiền tiết kiệm | bud+3 thn-3 all-1 | Một cơ quan tiết kiệm đến mức không ai tìm thấy nó.
- Không thưởng, cắt đều 3% | bud+5 ld-2 gro-1 | Cắt đều nghĩa là bàn nào cũng thiếu một chân.
- Thưởng bằng ngày nghỉ | bud+2 tl+2 gro-1 ba+2 bb+2 | Đèn tắt hẳn vào thứ Sáu.

@bb_tienlu ht kh - bo:tl vs:dp
Ai trả tiền cho cơn bão vừa rồi
Tiền cứu trợ bão có hạn. {B1} muốn mua xuồng và trực thăng cho lần sau. {B2} muốn dựng lại nhà cho lần này.
A: Bão không hẹn, nhưng nó luôn quay lại.
B: Người ta không thể chờ cơn bão sau trong một căn nhà không có mái.
- Mua phương tiện cứu hộ | bud-5 tin-2 nd-2 all+1~14 | Những chiếc xuồng màu cam nằm chờ trong kho, rất sẵn sàng.
- Dựng lại nhà | bud-6 nd+5 tin+3 | Mái nhà mới sáng đến mức phi công phải đeo kính.
- Cho vay không lãi để dân tự xây | bud-3 nd+1 tl+1 tin-1 | Có người xây cao hơn một mét, phòng xa.
`);

  // ---------- Giành quyền ----------
  root.WLS.addContent(String.raw`
@bb_drone an hg 0 bo:qp vs:gt
Bầu trời của ai
Máy bay không người lái chở hàng đầy trời. {B1} muốn cấm bay gần doanh trại, tức là gần như mọi nơi. {B2} đã cấp 40.000 giấy phép.
A: Từ dưới đất, một gói hàng và một quả bom trông giống nhau.
B: Từ trên ứng dụng thì rất khác. Khách còn chấm sao.
- Quân đội kiểm soát bầu trời | qd+4 dn-5 gro-3 | Đồ ăn lại đến bằng xe máy, còn nóng hơn.
- Dân sự kiểm soát | dn+4 gro+3 qd-4 tr+2 | Một gói trà sữa hạ cánh giữa lễ chào cờ.
- Chia tầng: thấp cho hàng, cao cho quân đội | bud-3 qd+1 dn+1 | Chim bay ở cả hai tầng và không xin phép ai.

@bb_dulieu cn lp 0 bo:ca vs:kc
Chìa khóa vào mọi điện thoại
{B1} muốn các ứng dụng mở cửa sau để bắt tội phạm. {B2} nói cửa sau thì ai cũng đi vào được.
A: Kẻ bắt cóc dùng ứng dụng này. Chúng tôi đứng ngoài, gõ cửa.
B: Làm một chiếc chìa cho người tốt thì kẻ xấu sẽ đánh thêm.
- Buộc mở cửa sau | tin-4 tr-5 dn-3 all+1 | Ba tuần sau, có người rao bán chiếc chìa.
- Cấm mọi cửa sau | tr+4 dn+3 tin+1 gi-3 | Tội phạm nhắn tin an toàn. Người dân cũng vậy.
- Chỉ mở khi tòa đồng ý | tin+2 tr-1 vc-3 | Thẩm phán trực đêm học được rất nhiều biểu tượng cảm xúc.

@bb_bienmau ng hg 0 bo:ng vs:vh
Ai đưa dàn nhạc ra nước ngoài
Dàn nhạc quốc gia được mời lưu diễn. {B1} chọn nước vì ngoại giao. {B2} chọn nước vì khán phòng có âm thanh tốt.
A: Một bản giao hưởng đúng chỗ bằng ba vòng đàm phán.
B: Ở chỗ họ chọn, cây vĩ cầm nghe như cửa kêu.
- Theo {B1} | world+5 tr-1 bud-2 | Vị chủ nhà ngủ từ chương hai và ký mọi thứ ở chương bốn.
- Theo {B2} | tl+3 tr+3 world+1 bud-2 | Khán giả đứng dậy vỗ tay chín phút. Không có văn kiện nào được ký.
- Cho dàn nhạc tự chọn | tl+2 ba-2 bb-1 | Họ chọn nơi có đồ ăn ngon.

@bb_nguon_nuoc mt hg - bo:mt vs:nl
Con đập giữ nước quá lâu
Hạ lưu cạn. {B1} muốn xả đập để cứu con sông. {B2} muốn giữ nước để đủ điện qua mùa nóng.
A: Sông cạn thì cá chết trước, rồi đến lượt những người sống nhờ cá.
B: Mất điện giữa mùa nóng thì không ai hỏi thăm cá.
- Xả đập | mt+6 nd+4 gro-4 dn-3 | Con sông trở lại. Quạt máy thì đứng im hai giờ mỗi trưa.
- Giữ nước phát điện | gro+3 dn+3 mt-6 nd-5 | Điện không mất phút nào. Trẻ con đi bộ qua lòng sông.
- Xả ban đêm, giữ ban ngày | mt+2 nd+1 gro-1 vc-2 | Người dân hạ lưu học cách tưới ruộng lúc hai giờ sáng.

@bb_thanhtracanhsat tp dt - not:cn bo:tt vs:ca
Ai thanh tra người đi bắt người khác
{B1} muốn vào xem sổ sách của lực lượng cảnh sát. {B2} nói sổ sách có tên người cung cấp tin, và cửa đang khóa.
A: Một cánh cửa khóa từ bên trong luôn có lý do.
B: Lý do là để những người giúp chúng tôi còn sống.
- Mở cửa cho thanh tra | thn-7 tin+4 ld-1 vc-3 | Trong sổ có 14 người cung cấp tin không tồn tại. Họ lĩnh lương đều.
- Giữ kín sổ sách | thn+4 tin-4 | Cánh cửa được sơn lại.
- Một thẩm phán xem trước rồi mới đưa | thn-3 tin+2 | Vị thẩm phán đọc xong, xin một ly nước.

@bb_hocnghe gd qs 0 bo:gd vs:ld
Trường nghề thuộc về ai
{B1} coi trường nghề là trường. {B2} coi trường nghề là nghề. Học viên có hai loại thẻ và hai loại lịch nghỉ.
A: Các em cần học cả những thứ không bán được ngay.
B: Các em cần tiền thuê nhà tháng này.
- Giao cho {B1} | tr+3 gro+2~20 une+1 | Thợ hàn trẻ bây giờ trích được thơ. Mối hàn vẫn chắc.
- Giao cho {B2} | une-3 ld+3 dn+3 tr-1 | Một nửa học viên có việc trước ngày tốt nghiệp.
- Giao cho doanh nghiệp tự dạy | bud+3 dn+4 ld-3 ba-4 bb-4 | Môn đầu tiên là lịch sử công ty.

@bb_cuakhau an hg 0 hasborder bo:ca vs:kt
Cửa khẩu chậm hay cửa khẩu hở
{B1} muốn soi từng xe tải. {B2} có một đoàn xe dài 30 cây số đang chờ, chở đầy xoài.
A: Tháng trước, dưới lớp xoài có thứ không phải xoài.
B: Tháng này, dưới lớp xoài chỉ còn nước ép.
- Soi từng xe | tin+3 gro-4 dn-5 nd-2 | Giá nước ép xoài giảm mạnh.
- Cho qua nhanh | gro+4 dn+4 thn+3 tin-2 | Xe qua trong bốn phút. Không ai hỏi về thứ kia.
- Mua máy soi hiện đại | bud-6 dn+2 tin+2 | Máy phát hiện một con mèo đã vượt biên 11 lần.

@bb_kiemduyet vh lt - bo:vh vs:tt
Vở kịch chế giễu công chức
Một vở hài kịch có nhân vật trưởng phòng ngủ trong giờ làm. {B2} nói đó là bôi nhọ và có thể đoán ra phòng nào. {B1} nói vé đã bán hết.
A: Nếu họ nhận ra mình, vở kịch đã thành công.
B: Ba người đã xin chuyển công tác. Một người xin chữ ký diễn viên.
- Cho diễn | tr+3 tl+3 thn-2 | Các phòng ban mua vé theo nhóm để đoán xem là ai.
- Yêu cầu sửa vở | tr-4 tl-3 | Trưởng phòng bây giờ thức. Vở kịch không còn buồn cười.
- Mời {B2} diễn một vai | tin+4 all+1 ba+3 bb+2 | Vị thanh tra thủ vai chiếc ghế và diễn rất đạt.

@bb_thuocnam yt hg 0 bo:yt vs:nn
Cây này là rau hay là thuốc
Một loại lá chữa ho bán khắp chợ. {B1} muốn quản lý như thuốc. {B2} muốn để nó yên trong bó rau.
A: Ba người đã nhập viện vì uống quá nhiều.
B: Ba trăm nghìn người khác chỉ thấy đỡ ho.
- Quản lý như thuốc | gi-3 nd-4 tin+2 | Các bà bán rau cần bằng dược sĩ. Hai bà đã có.
- Để là rau | nd+4 gi+3 tin-1 | Trên bó lá có mảnh giấy: "Đừng ăn hết một lần".
- Ghi liều lượng lên sạp | nd+2 gi+1 vc-1 ba+1 bb+1 | Đơn vị đo chính thức mới là "một nắm vừa tay".

@bb_giongnoi gd qs 0 bo:gd vs:kc
Máy chấm bài
{B2} tặng các trường một chiếc máy chấm văn trong ba giây. {B1} cho nó chấm thử một bài thơ nổi tiếng. Máy cho bốn điểm.
A: Nó đếm được dấu phẩy. Nó không biết khi nào nên khóc.
B: Nó không mệt lúc mười một giờ đêm, sau bài thứ chín mươi.
- Cấm máy chấm văn | tl+2 tr+1 gro-1 | Giáo viên chấm bài đến khuya và vẫn khóc đúng chỗ.
- Dùng máy toàn quốc | bud-3 gro+2 tr-3 tl-1 | Học sinh học cách viết văn cho máy. Điểm tăng, thơ giảm.
- Máy chấm chính tả, người chấm văn | bud-2 tl+3 ba+1 bb+1 | Máy và thầy giáo cãi nhau về một dấu hỏi.
`);

  // ---------- Đổ lỗi ----------
  root.WLS.addContent(String.raw`
@bb_cauquay ht dt - bo:gt vs:kc
Cây cầu quay nhầm hướng
Cây cầu quay tự động của thủ đô đã quay lúc không có tàu, và không quay lúc có tàu. {B1} đổ cho phần mềm. {B2} đổ cho cây cầu.
A: Cầu này quay đúng suốt 50 năm, cho đến khi nó biết suy nghĩ.
B: Phần mềm chỉ làm điều cảm biến nói. Cảm biến bị chim làm tổ.
- Trả về quay tay | bud-1 ld+2 gro-1 | Người gác cầu cũ được mời lại. Bác mang theo chiếc ghế của mình.
- Giữ tự động, thay cảm biến | bud-3 gro+2 | Cảm biến mới có lưới chống chim. Lũ chim chuyển sang cột đèn.
- Bắt cả hai bộ cùng trực ở cầu một tháng | tin+3 ba-3 bb-3 | Đến tuần thứ ba, họ bắt đầu chơi cờ với nhau.

@bb_ngodoc yt kh - bo:yt vs:nn
Bữa trưa của 800 công nhân
Tám trăm công nhân ngộ độc sau bữa trưa. {B1} nói rau có thuốc sâu. {B2} nói bếp không rửa tay. Nhà thầu nói họ chưa từng nghe đến bữa trưa đó.
A: Mẫu rau có bốn loại hóa chất. Một loại đã cấm từ lâu.
B: Ở ruộng thì rau sạch. Chúng tôi có ảnh, có cả người nông dân đang ăn.
- Siết thuốc trừ sâu | ld+3 mt+4 nd-5 inf+2 | Rau có thêm lỗ sâu. Người bán gọi đó là chứng nhận.
- Siết bếp ăn tập thể | ld+4 dn-4 | Mỗi bồn rửa tay có một tấm gương và một câu nhắc.
- Kiểm tra cả hai, công bố mọi kết quả | bud-3 tin+4 nd-1 dn-1 ba-1 bb-1 | Thủ phạm là chiếc thùng đựng canh.

@bb_tinhkeo tp dt - bo:tp vs:ca
Tên trộm được thả vì thiếu dấu
Một tên trộm nổi tiếng được thả vì hồ sơ thiếu con dấu. {B2} nói họ bắt đúng người. {B1} nói họ bắt sai cách. Tên trộm gửi lời cảm ơn cả hai.
A: Luật không có ngoại lệ cho người ta ghét.
B: Con dấu nằm ở tầng ba. Tên trộm chạy ở tầng một.
- Giữ nguyên, hồ sơ sai thì thả | tin-2 tl+2 thn-2 | Lớp tập huấn về con dấu đông chưa từng thấy.
- Cho phép sửa lỗi nhỏ trong hồ sơ | tin+3 tl-2 thn+2 | Định nghĩa của "lỗi nhỏ" lớn dần theo năm.
- Bỏ con dấu, dùng chữ ký điện tử | bud-3 thn-2 tr+2 | Con dấu cuối cùng được tên trộm mua trong phiên đấu giá.

@bb_camera xh dt - bo:dp vs:ca
Con hẻm không có đèn
Một vụ cướp xảy ra trong con hẻm tối. {B2} nói chính quyền không lắp đèn. {B1} nói cảnh sát không đi tuần. Con hẻm đúng là không có cả hai.
A: Đèn không bắt được cướp.
B: Cảnh sát không nhìn được trong bóng tối.
- Tăng tuần tra | bud-3 tin+3 tr-1 ba+4 bb-3 | Cảnh sát quen mặt mọi con mèo trong hẻm.
- Lắp đèn mọi hẻm | bud-4 all+2 mt-1 ba-3 bb+4 | Một cụ già lần đầu thấy màu thật của cửa nhà mình.
- Giao dân phòng tự lo, cấp đèn pin | bud-1 ld+1 tin-1 | Các đội dân phòng đi tuần theo mùi bánh nướng.

@bb_mayquet ns dt - bo:kc vs:tt
Phần mềm nghìn tỷ in ra trang trắng
Hệ thống quản lý mới của nhà nước in ra toàn trang trắng. {B1} nói người dùng bấm sai. {B2} nói hợp đồng có một dòng rất lạ.
A: Trang trắng là do họ chưa nhập gì. Chúng tôi có video.
B: Video do chính nhà thầu quay, trong nhà của giám đốc.
- Cho thêm sáu tháng sửa | bud-4 gro+2~10 thn+2 | Trang giấy giờ có tiêu đề.
- Hủy hợp đồng, điều tra | thn-6 bud-2 tin+3 | Dòng lạ đó là số tài khoản.
- Quay lại dùng sổ giấy | bud+1 gi+2 tr-3 ba-3 bb-1 | Các cô văn thư không nói gì. Họ chỉ mỉm cười.

@bb_khoibui mt dt - bo:mt vs:gt
Ai làm bầu trời xám
Bụi ở thủ đô vượt ngưỡng 40 ngày liền. {B1} đổ cho xe cộ. {B2} đổ cho việc đốt rơm. Gió thổi theo hướng không có lợi cho bộ nào.
A: Xe tải chạy dầu đời cũ. Chúng tôi đếm được từng ống khói.
B: Hôm cấm xe, trời vẫn xám. Hôm mưa, trời xanh.
- Cấm xe cũ vào thành phố | mt+6 ld-4 dn-3 tl+2 | Những chiếc xe cũ bắt đầu cuộc đời mới ở vùng quê.
- Cấm đốt rơm | mt+4 nd-5 bud-2 | Rơm được mua để làm ống hút, nón và một con bò giả.
- Phun nước đường phố, chờ mùa mưa | bud-2 mt+1 tin-2 ba-2 bb+1 | Đường rất sạch. Trời vẫn vậy.

@bb_vukhimat an dt - bo:qp vs:ca
Bảy khẩu súng không ai nhận
Cảnh sát thu được bảy khẩu súng của quân đội trong một vụ án. {B1} nói sổ sách đủ. {B2} đặt bảy khẩu súng lên bàn.
A: Kho chúng tôi đủ. Có thể đây là súng giả rất tốt.
B: Chúng tôi đã bắn thử. Chúng rất thật.
- Để quân đội tự điều tra | qd+4 tin-4 thn+3 | Bản kết luận nói súng đã "tự luân chuyển".
- Cho cảnh sát vào kho | qd-5 thn-5 tin+4 | Trong kho có 211 thùng ghi "súng" và đựng gạch.
- Tổng kiểm kê toàn quốc | bud-3 thn-4 qd-1 sang+2 | Họ tìm thấy thêm một chiếc trực thăng không có trong sổ.

@bb_sutkem gd dt - bo:gd vs:yt
Vì sao trẻ con ngủ trong lớp
Một phần ba học sinh ngủ gật tiết đầu. {B1} nói các em thức khuya. {B2} nói trường vào học quá sớm. Các em không có ý kiến vì đang ngủ.
A: Lùi giờ học thì cha mẹ đi làm sẽ gửi con cho ai?
B: Não của trẻ 14 tuổi chưa mở cửa trước tám giờ rưỡi.
- Giữ giờ học, phát động ngủ sớm | tl+1 tr-3 | Khẩu hiệu "Ngủ sớm" được treo trong lớp. Các em gối đầu ngay dưới đó.
- Lùi giờ học một tiếng | tr+5 ld-3 gro-1 gi+1 | Điểm toán tăng. Ông bà được giao thêm việc.
- Cho ngủ trưa tại trường | bud-3 tr+3 tl+2 | Bốn mươi chiếc chiếu, bốn mươi tư thế ngủ.

@bb_matdien ht kh - bo:nl vs:gt
Tàu điện đứng giữa hầm
Hai nghìn người kẹt dưới hầm tàu điện trong hai giờ. {B2} nói lưới điện yếu. {B1} nói tàu dùng điện quá mức vào đúng giờ đó, ngày nào cũng vậy.
A: Ba đoàn tàu khởi động cùng lúc bằng cả một thành phố bật ấm nước.
B: Đó gọi là giờ cao điểm. Nó có trong mọi từ điển.
- Bắt tàu điện giãn giờ chạy | ld-3 tl-3 gro-1 | Giờ cao điểm dài gấp đôi và thấp hơn một nửa.
- Xây trạm điện riêng cho tàu | bud-7 tl+4 gro+3~15 | Trạm điện mới sáng trưng, kêu êm như tủ lạnh.
- Lắp pin dự phòng trong hầm | bud-4 tl+2 tin+2 | Lần mất điện sau, đèn hầm vẫn sáng và có người tiếp tục đọc sách.

@bb_thatlac xh dt - bo:ld vs:tc
Trợ cấp gửi cho người đã mất
Suốt ba năm, 4.000 người đã mất vẫn nhận trợ cấp. {B1} nói dữ liệu từ {B2} gửi sang. {B2} nói họ chỉ chuyển tiền theo danh sách.
A: Chúng tôi lập danh sách người sống. Ai đó đã sao chép nhầm cột.
B: Tiền đi đúng địa chỉ. Chỉ có người nhận là không còn ở đó.
- Cho {B1} tự làm sạch danh sách | thn-2 gi-1 tin-1 | Trong danh sách mới, vài người sống bị ghi là đã mất. Họ đến tận nơi phản đối.
- Giao {B2} khóa chi đến khi rõ | bud+4 gi-6 tin-2 | Bốn triệu người sống chờ hai tuần vì bốn nghìn người kia.
- Đến gõ cửa từng nhà | bud-3 gi+4 tin+4 thn-3 | Nhân viên gõ cửa được mời cơm nhiều đến mức phải xin đổi ca.
`);

  // ---------- Hai lẽ phải ----------
  root.WLS.addContent(String.raw`
@bb_honuoc mt lt 0 bo:vh vs:nl
Ngôi đền dưới lòng hồ
Đập thủy điện mới sẽ nhấn chìm một ngôi đền 900 năm tuổi. {B2} cần điện. {B1} cần ngôi đền ở lại đúng chỗ của nó.
A: Ngôi đền đã chờ qua bốn triều đại. Cái đập không chờ được ba năm sao?
B: Hai triệu gia đình cũng đang chờ, trong bóng tối.
- Giữ ngôi đền, dời con đập | bud-7 tl+4 gi+4 gro-2 | Con đập mới nhỏ hơn. Trong tua du lịch có cả hai.
- Xây đập đúng kế hoạch | gro+6~16 gi-5 tl-4 mt-3 | Mùa khô, đỉnh mái đền nhô lên khỏi mặt nước.
- Cưa ngôi đền thành khối, dời lên đồi | bud-9 tl+2 gi+1 gro+5~20 | Có 4.112 khối đá được đánh số. Thiếu số 2.077.

@bb_caycopho mt hg 0 bo:gt vs:mt
Hàng cây hay làn xe
Con đường chính ở thủ đô kẹt cứng mỗi sáng. {B1} muốn chặt 300 cây cổ thụ để thêm một làn xe. {B2} đã buộc mình vào cây, theo nghĩa bóng.
A: Xe đứng yên dưới bóng cây vẫn là xe đứng yên.
B: Làn xe mới sẽ kín trong hai năm. Cây thì cần tám mươi năm.
- Chặt cây, mở đường | gro+4 mt-6 tl-3 ld+2 | Hai năm sau, đường lại kẹt, và nóng hơn.
- Giữ cây, bỏ một làn cho xe buýt | mt+5 tl+2 dn-2 ld+1 | Xe buýt chạy nhanh hơn ô tô. Có người vẫy chào.
- Chuyển 300 cây đi nơi khác | bud-6 mt-1 gro+3 tl+1 | Những cây to đi trong đêm trên xe tải, chậm như đám rước.

@bb_tuvantuyen xh lt 0 bo:qp vs:gd
Học sinh giỏi nhất chọn áo lính
Quân đội đến các trường tuyển người, tặng học bổng hào phóng. {B2} nói các em còn quá trẻ để chọn. {B1} nói ở tuổi đó họ đã giữ biên giới.
A: Chúng tôi trả học phí, dạy nghề và dạy dậy sớm.
B: Và các em ký giấy trước khi học xong chương về chiến tranh.
- Cho tuyển trong trường | qd+5 tr-2 une-1 sang+3 | Câu lạc bộ dậy sớm có 300 thành viên.
- Chỉ tuyển sau tốt nghiệp | tr+3 tl+2 qd-4 | Quầy tuyển quân dời sang bên kia đường, trước hàng kem.
- Cho vào trường, kèm một cựu binh kể thật | qd+1 tr+3 tin+3 | Người cựu binh nói mười phút. Học sinh hỏi suốt hai tiếng.

@bb_luadoi cn hg 0 bo:kc vs:vh
Hạt giống mới và lễ hội lúa
Giống lúa mới cho năng suất gấp rưỡi nhưng không có mùi thơm. Lễ hội lúa lớn nhất nước đã mất khách. {B1} và {B2} cùng gửi {A} một phần ăn thử.
A: Thơm không làm no được ai.
B: Nếu chỉ cần no, người ta đã không mở lễ hội.
- Phổ biến giống mới | nd+3 inf-3~10 gi-3 | Kho đầy. Bữa ăn yên lặng hơn.
- Bảo vệ giống cũ | gi+4 nd-2 tl+3 | Hương lúa trở lại, cùng ba chuyến xe khách.
- Trả tiền để lai cả hai | bud-4 gro+2~18 nd+1 ba+2 bb+1 | Sáu năm nữa mới biết. Các nhà khoa học ăn thử mỗi ngày để kiểm tra.

@bb_tunhan tp lt - bo:tp vs:tc
Nhà tù đầy gấp đôi
Nhà tù chứa gấp đôi sức chứa. {B2} không có tiền xây thêm. {B1} đề nghị thả sớm người phạm tội nhẹ. Báo chí đã nghĩ xong tít.
A: Một nửa trong số họ trộm thứ rẻ hơn tiền nuôi họ một tuần.
B: Thả thì rẻ. Giải thích thì rất đắt.
- Thả sớm người phạm tội nhẹ | bud+3 tin-4 ld+2 gi-3 | Một người quay lại ngay hôm sau, để lấy chiếc áo để quên.
- Giữ nguyên, không xây thêm | tin-1 tr-2 ld-2 | Tù nhân ngủ theo ca.
- Cho lao động công ích thay án | bud+1 tin+2 ld+1 vc-2 | Công viên chưa bao giờ sạch như thế.

@bb_tinhnguoi xh lt 0 bo:ca vs:ld
Những quầy hàng trên vỉa hè
{B1} muốn dẹp hàng rong để giữ trật tự. {B2} tính ra 90.000 gia đình sống bằng vỉa hè. Bữa sáng của cả hai bộ đều mua ở đó.
A: Xe cứu thương không qua được vì một nồi súp.
B: Dẹp nồi súp thì xe cứu thương sẽ có thêm khách.
- Dẹp toàn bộ | tl+2 ld-6 une+3 tin-1 | Vỉa hè rộng, sạch và rất buồn.
- Cho bán tự do | ld+5 tl-2 une-2 | Xe cứu thương giờ có còi mới và thuộc tên các chủ quán.
- Kẻ vạch, cấp chỗ, thu phí nhỏ | bud+1 ld+2 tl+2 thn+1 | Vạch vàng rất nhỏ. Nồi súp rất to.

@bb_tienganh gd qs 0 bo:ng vs:gd
Ngoại ngữ nào là bắt buộc
{B1} muốn dạy ba ngoại ngữ từ lớp một. {B2} nói các em còn đang học cầm bút.
A: Trong phòng họp quốc tế, chúng ta là bên cười muộn nhất.
B: Một đứa trẻ sáu tuổi không cần ba từ để gọi quả táo.
- Ba ngoại ngữ từ lớp một | bud-5 world+2 tr-2 gro+3~30 | Trẻ em cãi nhau bằng thứ tiếng mà cha mẹ không hiểu.
- Một ngoại ngữ, từ lớp ba | tr+2 tl+2 world-1 | Quả táo tạm thời vẫn chỉ là quả táo.
- Cho mỗi vùng tự chọn | bud-2 nd+2 tl+1 | Một huyện chọn tiếng Latinh. Không ai rõ vì sao.

@bb_dinhcu xh hg - bo:ld vs:ca
Người lao động không giấy tờ
Hơn 200.000 người làm việc không giấy tờ, phần lớn ở đồng ruộng và công trường. {B1} muốn cấp phép. {B2} muốn đưa họ ra khỏi nước.
A: Nếu họ đi hết trong một đêm, sáng ra không ai hái quả.
B: Nếu giấy tờ không quan trọng, hãy nói điều đó với những người đã xếp hàng.
- Cấp phép cho người có việc làm | une-1 gro+4 bud+3 ld-3 gi-3 | Hàng người xin giấy dài đến tận vườn cam.
- Đưa về nước | gro-4 inf+3 ld+2 world-4 nd-3 | Cam rụng đầy vườn. Mùi rất thơm.
- Cấp phép theo mùa | gro+2 nd+3 tin-1 | Giấy phép có hình bốn mùa. Công trường hỏi mình thuộc mùa nào.

@bb_rungvasan mt hg 0 t:rung bo:mt vs:ld
Những người thợ rừng cuối cùng
{B1} muốn đóng cửa rừng. {B2} có danh sách 12.000 thợ rừng chưa biết làm nghề khác. Một số gửi kèm ảnh chiếc rìu của ông nội.
A: Mười năm nữa sẽ không còn rừng để làm thợ rừng.
B: Mười năm là rất dài khi tháng này phải trả tiền ăn.
- Đóng cửa rừng | mt+8 une+3 ld-5 | Tiếng cưa dừng lại. Ba hôm sau, chim bắt đầu nói nhiều hơn.
- Cho khai thác tiếp, có hạn ngạch | ld+4 mt-5 gro+2 thn+2 | Hạn ngạch được tuân thủ, theo lời những người đếm gỗ.
- Trả lương cho họ giữ rừng | bud-5 mt+5 ld+3 ba+3 bb+3 | Không ai biết chỗ kẻ trộm gỗ hay đi rõ hơn họ.

@bb_khachsan kt qs 0 bo:vh vs:dp
Khu phố cổ không còn người ở
Khu phố cổ nổi tiếng nhất nước toàn nhà cho khách du lịch thuê. {B1} vui vì đông khách. {B2} đếm được bảy gia đình còn ở lại.
A: Mỗi ngày có 20.000 người đến để ngắm cuộc sống nơi này.
B: Cuộc sống đó đã chuyển ra ngoại ô từ năm ngoái.
- Ưu tiên du lịch | bud+4 dn+4 ld-3 tr-2 | Một công ty thuê diễn viên đóng vai người dân.
- Hạn chế cho thuê ngắn ngày | tr+4 ld+3 dn-5 bud-2 | Trong khu phố lại có mùi bữa tối và tiếng mắng con.
- Thu thuế khách, sửa nhà cho dân | bud+2 ld+2 dn-2 vc-2 | Khách trả thêm một khoản nhỏ và được mắng miễn phí.
`);

  // ---------- Phối hợp hỏng ----------
  root.WLS.addContent(String.raw`
@bb_daoduong ht hg - bo:gt vs:nl
Con đường bị đào bốn lần
Một con đường giữa thủ đô vừa trải nhựa thì bị đào lên để chôn cáp điện. Đây là lần thứ tư trong năm. Dân đã đặt tên cho cái hố.
A: Chúng tôi trải nhựa xong mới nhận được công văn về dây cáp.
B: Công văn gửi từ tháng Ba. Nó nằm dưới lớp nhựa thứ hai.
- Cấm đào trong ba năm sau khi trải | ld+1 gro-2 tin+3 | Dây cáp đi đường vòng, dài gấp ba.
- Cho ngành điện đào trước, làm đường sau | gro+3 tl-3 | Cả thành phố chờ nhựa. Cái hố có trang riêng trên mạng.
- Lập một bản đồ chung bắt buộc | bud-3 thn-2 tin+3 vc-2 ba+1 bb+1 | Bản đồ cho thấy dưới đường còn một đường khác.

@bb_haibotrang ct hg 0 bo:tt vs:dp
Một giấy phép, mười một con dấu
Để mở một tiệm bánh cần 11 con dấu từ hai bộ. Một ông chủ đóng khung tờ giấy phép. Bánh thì chưa bán được cái nào.
A: Mỗi con dấu đều ra đời vì một vụ lừa đảo.
B: Và mỗi con dấu đều có một cái phong bì đi kèm.
- Giữ dấu, rút ngắn thời hạn | thn-1 dn+1 tl-1 | Mười một con dấu trong mười một ngày. Đó là kỷ lục.
- Bỏ chín con dấu | dn+5 gro+4 thn-3 une+1 | Mùi bánh mì lan ra cả khu phố.
- Một cửa, một người chịu trách nhiệm | bud-2 dn+3 tin+3 thn-2 vc-3 ba-2 bb-1 | Người đó nhận được rất nhiều bánh và từ chối tất cả.

@bb_tiemchung yt kh - bo:yt vs:gd
Tiêm ở trường hay ở trạm xá
Dịch sởi bắt đầu lan. {B1} muốn tiêm ngay tại lớp. {B2} nói phụ huynh sẽ kiện, và trường không có chỗ cho trẻ khóc.
A: Mỗi ngày chờ là thêm 300 ca.
B: Mỗi đứa khóc sẽ làm ba mươi đứa khác khóc theo.
- Tiêm tại lớp, ngay tuần này | all+3 tin+2 tl-3 | Cả nước nghe thấy tiếng khóc. Dịch dừng lại.
- Tiêm ở trạm xá, có phụ huynh | tl+3 all-2 gi-1 | Một nửa đến. Dịch đi thêm hai tỉnh.
- Tiêm tại trường, có chú hề | bud-2 all+2 tr+2 ba+2 bb+1 | Chú hề tiêm trước và khóc to nhất.

@bb_muaban kt hg 0 bo:kt vs:nn
Nhập khẩu ngũ cốc đúng mùa gặt
{B1} nhập ngũ cốc để hạ giá. Tàu cập cảng đúng ngày nông dân gặt vụ lớn nhất năm. {B2} gửi lời chúc mừng bằng một bao thóc đổ trước cổng.
A: Hợp đồng ký lúc giá đang cao. Tàu thì đi chậm.
B: Cánh đồng thì không đi đâu cả. Họ có thể hỏi.
- Cho bán hàng nhập | inf-4 nd-7 ld+3 | Bữa ăn rẻ hơn. Nông dân cũng ăn rẻ hơn, lần này bằng tiền vay.
- Cất hàng nhập vào kho | bud-4 nd+4 inf-1 | Kho đầy đến mức mở cửa phải cẩn thận.
- Bán lại cho nước khác | bud-2 nd+2 world+2 dn-1 | Con tàu quay đầu. Thuyền trưởng đòi thêm tiền nhớ nhà.

@bb_anninhmang cn kh - bo:kc vs:qp
Trang web quân đội dùng mật khẩu 123456
Tin tặc vào được trang web của quân đội và đổi ảnh bộ trưởng thành ảnh con mèo. {B1} muốn quản lý mọi hệ thống. {B2} nói quân đội tự lo.
A: Mật khẩu là 123456. Chúng tôi đã nhắc sáu lần.
B: Bây giờ là 1234567. Vấn đề đã giải quyết xong.
- Giao hết cho {B1} | sang+4 qd-4 bud-2 | Các tướng phải đổi mật khẩu mỗi tháng và ghi nó ra giấy.
- Quân đội tự lo | qd+4 sang-3 bud-3 tin-2 | Con mèo quay lại vào tháng Chín.
- Thuê chính nhóm tin tặc đó | bud-2 sang+6 tr+3 tin-1 ba-1 bb-1 | Họ bắt đầu bằng việc xin lỗi con mèo.

@bb_chayrung mt kh - t:khohan bo:tl vs:qp
Trực thăng chờ chữ ký
Rừng cháy. {B1} cần trực thăng của quân đội. {B2} nói cần công văn. Công văn cần chữ ký của một người đang đi nghỉ ở gần đám cháy.
A: Lửa không đọc công văn.
B: Lần trước cho mượn, trực thăng về với một tổ ong bên trong.
- Cho {B1} quyền điều trực thăng | mt+4 tin+3 qd-4 | Trực thăng cất cánh trong chín phút. Có kiểm tra ong.
- Quân đội giữ quyền, rút gọn thủ tục | qd+3 mt-2 tin-1 | Công văn giờ chỉ còn một trang, in cả hai mặt.
- Mua đội bay chữa cháy riêng | bud-7 mt+4 nd+2 bb-1 | Phi công đầu tiên từng là người nuôi ong.

@bb_khachquocte ng hg 0 bo:ng vs:ca
Đoàn khách bị giữ ở sân bay
Một phái đoàn cấp cao bị cảnh sát sân bay giữ ba giờ vì trưởng đoàn trùng tên với một kẻ lừa đảo. {B1} đã xin lỗi. {B2} thì chưa.
A: Ông ấy mang theo một hiệp định. Giờ ông ấy mang nó về.
B: Kẻ lừa đảo lần trước cũng nói y như vậy.
- Xin lỗi chính thức | world+4 tin-2 vc-2 | Vị khách nhận lời xin lỗi và một giỏ trái cây rất to.
- Bảo vệ cảnh sát sân bay | tin+2 world-5 | Hai tuần sau, họ bắt được kẻ lừa đảo thật. Hắn cũng mang theo một hiệp định.
- Lập lối đi riêng cho khách ngoại giao | bud-2 world+2 | Kẻ lừa đảo hỏi lối đó ở đâu.

@bb_caucang ht hg 0 bo:kt vs:gt
Cảng mới không có đường vào
{B1} xây xong cảng lớn nhất nước. {B2} chưa xây đường. Con tàu đầu tiên đến nơi, dỡ hàng, rồi mọi người cùng nhìn nhau.
A: Chúng tôi đã mời họ tới lễ động thổ.
B: Thư mời ghi giờ, ghi món ăn và không ghi cần một con đường.
- Ưu tiên làm đường ngay | bud-7 gro+6~10 dn+4 | Con đường hoàn thành nhanh đến mức không ai kịp đào nó lên.
- Làm đúng kế hoạch cũ, ba năm nữa | dn-5 bud+1 gro-1 tin-2 | Cảng trở thành nơi câu cá tốt nhất vùng.
- Chở hàng bằng sà lan theo sông | bud-3 gro+2 mt+1 dn+1 | Những chiếc sà lan đi chậm, có treo quần áo phơi.

@bb_lichnghi vh hg + bo:vh vs:kt
Kỳ nghỉ dài hay tháng sản xuất
Năm nay hai ngày lễ cách nhau một ngày làm việc. {B1} muốn nối thành kỳ nghỉ chín ngày. {B2} muốn mọi người quên ngày đó đi.
A: Người ta chỉ cần một ngày để nhớ ra gia đình mình.
B: Chín ngày là đủ để quên mật khẩu máy tính.
- Nghỉ chín ngày | all+4 gro-3 dn-3 | Đường về quê kín xe. Trên xe có tiếng hát.
- Làm bình thường | gro+2 dn+2 all-3 | Ngày hôm đó, cả nước ngồi ở bàn và nhìn ra cửa sổ.
- Nghỉ, rồi làm bù một thứ Bảy | all+1 gro-1 dn-1 | Thứ Bảy làm bù trở thành ngày nhiều người ốm nhất năm.

@bb_thumoi ct tt 0 bo:tt vs:vh
Hai bài phát biểu cho cùng một ngày
Lễ quốc khánh có một diễn giả là {A} và hai bài phát biểu. Bài của {B1} có 31 con số. Bài của {B2} có một con hạc giấy.
A: Dân muốn biết chúng ta đã làm được gì.
B: Dân muốn biết vì sao nên ở lại đến cuối bài.
- Đọc bài có con số | tin+3 tl+2 tr-2 | Có người ngồi chép lại, và tìm ra một số sai.
- Đọc bài có con hạc | all+2 tr+3 tin-1 | Hôm sau, trước cổng có hàng nghìn con hạc giấy.
- Tự viết lấy | vc-4 tin+4 all+1 ba-1 bb-1 | Bài phát biểu dài bốn phút. Không ai biết nên vỗ tay ở đoạn nào, nên họ vỗ cả bài.
`);

  // ---------- Chuyện người và chuyện nhỏ hóa lớn ----------
  root.WLS.addContent(String.raw`
@bb_haibotruong ct nh 0 bo:tc vs:ld
Hai bộ trưởng không nhìn nhau
Bộ trưởng của {B1} và {B2} đã bốn tháng không nói chuyện. Họ gửi công văn cho nhau qua một hành lang dài sáu mét.
A: Tôi nói chuyện với con số của họ. Con số không trả lời.
B: Ông ta gọi người nghỉ hưu là "dòng thứ bốn mươi".
- Đứng về phía {B1} | bud+3 gi-3 ld-2 | Dòng thứ bốn mươi vẫn là dòng thứ bốn mươi.
- Đứng về phía {B2} | bud-3 gi+4 ld+2 | Bảng tính được đặt lại tên, lần này có tên người.
- Bắt hai người dùng chung một văn phòng | vc-3 tin+2 ba+1 bb+1 | Sau một tháng, họ có chung một ấm trà và một kẻ thù là máy in.

@bb_nguoigioi cn nh 0 bo:kc vs:qp
Nhà toán học được hai nơi mời
Một nhà toán học 26 tuổi được cả {B1} và {B2} mời về. Cô gửi thư hỏi {A} nơi nào có cửa sổ.
A: Cô ấy có thể giải một bài toán 200 năm tuổi.
B: Cô ấy có thể phá mật mã của nước khác trong một buổi chiều.
- Về {B1} | tr+3 gro+3~20 sang-1 | Cô giải được bài toán và làm đổ cà phê lên nó.
- Về {B2} | sang+6 tr-2 | Phòng của cô không có cửa sổ. Người ta vẽ cho cô một cái.
- Để cô tự chọn | tr+4 vc-1 ba-1 bb-1 | Cô chọn một trường cấp ba ở {P}. Ở đó có sáu cửa sổ.

@bb_chuyengia yt nh - bo:yt vs:ld
Y tá bỏ sang nước khác
Mỗi tháng có 900 y tá ra nước ngoài làm việc. {B1} muốn giữ họ lại. {B2} nói tiền họ gửi về nuôi cả một tỉnh.
A: Bệnh viện có máy thở và không có người đứng cạnh.
B: Cấm người ta đi không làm người ta muốn ở.
- Buộc phục vụ ba năm mới được đi | gi+3 tr-4 ld-3 | Nhiều người đếm ngược bằng lịch treo tường.
- Cho đi tự do, dạy thêm người mới | bud-3 ld+3 gi-3 gro+1 | Ở nước ngoài có hẳn một khoa nói tiếng của {Q}.
- Tăng lương y tá | bud-7 ld+3 gi+4 inf+1 | Một nửa số va li được mở ra lại.

@bb_anhbia vh tt 0 bo:nn vs:vh
Quả gì là quả quốc gia
Phải chọn một loại quả làm biểu tượng quốc gia. {B1} chọn quả bán chạy nhất. {B2} chọn quả có trong thơ. Hai vùng trồng đã treo băng rôn.
A: Quả này nuôi sống 600.000 gia đình.
B: Quả kia nuôi sống 400 nhà thơ. Gần như vậy.
- Quả bán chạy | nd+4 dn+2 tl-2 | Nó có mặt trên đồng xu, trông hơi giống củ khoai.
- Quả trong thơ | tl+3 gi+3 nd-2 | Giá quả tăng gấp ba. Các nhà thơ không mua nổi nữa.
- Cho trẻ em bỏ phiếu | tr+4 all+1 ba-1 bb-1 | Trẻ em chọn cây kem.

@bb_xecongvu ct dt - bo:tt vs:ng
Xe sang để đón khách
{B2} mua 12 chiếc xe sang để đón nguyên thủ. {B1} phát hiện chúng đi chợ mỗi cuối tuần. Trong một cốp xe có cá.
A: Con cá không có hộ chiếu ngoại giao.
B: Xe phải chạy thường xuyên thì máy mới tốt.
- Bán xe, kỷ luật người dùng | bud+2 thn-5 tin+4 world-1 | Người mua xe nói vẫn còn mùi cá.
- Giữ xe, ghi lịch trình | world+2 thn+1 tin-3 | Lịch trình cuối tuần ghi: "bảo dưỡng".
- Dùng xe làm trong nước để đón khách | dn+4 tin+2 world-1 ba+1 bb-2 | Một vị khách hỏi mua. Không ai chắc là ông ấy nói đùa.

@bb_giosu kt hg 0 bo:nl vs:mt
Cánh quạt gió và đàn sếu
Cánh đồng điện gió mới nằm đúng đường bay của đàn sếu. {B1} nói đây là điện sạch. {B2} nói đàn sếu không hiểu từ đó.
A: Bỏ dự án này thì phải đốt thêm hai triệu tấn than.
B: Chúng bay qua đây từ trước khi có chúng ta.
- Dựng quạt đúng chỗ đó | gro+4~10 mt+1 bud-4 tr-3 | Quạt quay đều. Năm sau, đàn sếu ít đi.
- Dời quạt ra nơi khác | bud-7 mt+4 gro+2~16 | Đàn sếu bay qua như thường lệ và không cảm ơn ai.
- Dừng quạt ba tuần mỗi mùa di cư | bud-4 gro+3~10 mt+3 ba+1 bb+1 | Ba tuần im gió mỗi năm trở thành một lễ hội ngắm sếu.

@bb_amnhac xh hg 0 bo:dp vs:vh
Tiếng trống lúc năm giờ sáng
Một ngôi làng cổ giữa khu đô thị mới đánh trống lúc năm giờ mỗi sáng, suốt 400 năm nay. Cư dân chung cư mới về được bốn tháng.
A: Mười hai nghìn người đóng tiền nhà để được ngủ.
B: Tiếng trống có trước cả khái niệm "đóng tiền nhà".
- Dời giờ đánh trống sang bảy giờ | tl+3 gi-4 | Người đánh trống vẫn dậy lúc năm giờ, ngồi nhìn cái trống.
- Giữ nguyên lệ cũ | gi+4 tl-3 tr+1 | Chung cư quảng cáo căn hộ "có báo thức di sản".
- Lắp kính cách âm bằng ngân sách | bud-3 tl+2 gi+2 | Kính tốt đến mức một cư dân xuống làng để nghe cho rõ.

@bb_thongke ns dt - y>1 bo:tt vs:kt
Con số tăng trưởng quá đẹp
{B2} công bố tăng trưởng cao hơn dự báo. {B1} cộng lại và ra một con số khác. Cả hai con số đều nằm trên bàn {A}, mặt hướng lên.
A: Họ tính một cây cầu hai lần, mỗi bờ một lần.
B: Nếu sửa lại, nhà đầu tư sẽ hỏi chúng ta còn sửa gì nữa.
- Công bố con số thấp hơn | tin+5 dn-4 gro-2 thn-3 | Có một hôm chứng khoán giảm. Rồi người ta tin cả những con số khác.
- Giữ con số đẹp | dn+4 gro+2 thn+4 tin-3~10 | Cây cầu tiếp tục được tính hai lần.
- Sửa lặng lẽ vào quý sau | tin-1 dn+1 vc-2 | Trong chú thích số 47 có một lời giải thích.

@bb_quantrong xh hg 0 bo:tl vs:nn
Đàn thú rừng và vườn quả
Một đàn thú hoang lớn kéo vào một vùng trồng cây ăn quả. {B2} muốn đuổi đi. {B1} nói đuổi lúc này thì chúng sẽ chạy vào thị trấn.
A: Chúng tôi có kế hoạch. Kế hoạch là đứng yên.
B: Mỗi giờ đứng yên là bốn tấn quả.
- Đứng yên, sơ tán dân | all+1 nd-4 mt+2 bud-1 | Chúng ăn xong, ngủ một giấc rồi đi về phía núi.
- Dùng pháo sáng đuổi đi | nd+3 mt-2 | Chúng chạy đúng hướng.
-- 35 | all-3 bud-4 tin-3 | Chúng chạy qua chợ. Một quầy mũ không còn chiếc nào.
- Rải quả chín làm đường dẫn về rừng | bud-2 nd+1 mt+3 tin+2 ba+2 bb+1 | Đoàn thú đi theo hàng, rất trật tự, trong tiếng vỗ tay nhỏ.

@bb_hopchung ct ch + y>0 bo:tp vs:tt
Hai bộ cùng xin một việc
Lần đầu tiên, {B1} và {B2} gửi chung một văn bản. Họ muốn bỏ 900 quy định đã lỗi thời, gồm một điều cấm dắt lợn qua cầu sau chín giờ tối.
A: Không ai còn nhớ con lợn đó là của ai.
B: Chúng tôi đã kiểm tra. Cây cầu cũng không còn.
- Giao {B1} rà soát trước | thn-2 dn+2 vc-1 ba+4 bb-1 | Mỗi quy định được chôn cất kèm một trang thuyết minh.
- Giao {B2} bỏ ngay trong tháng | dn+4 gro+3 thn-1 tin-1 ba-1 bb+4 | Có ba quy định bị bỏ nhầm. Một trong số đó là luật về đèn đỏ.
- Cho dân gửi thêm đề nghị | all+2 tin+3 bud-1 ba+3 bb+3 | Dân gửi 40.000 thư. Một nửa nói về cùng một cái cột điện.
`);
})(typeof window !== 'undefined' ? window : globalThis);
