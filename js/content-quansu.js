// Đợt Quân sự: 60 tình huống, sáu nhóm, mỗi nhóm 10.
// Nguyên tắc: quân đội luôn thi hành lệnh của người đứng đầu. Họ góp ý trước khi có quyết định, không từ chối.
// Điều kiện riêng của đợt này: vd:... (vừa ra lệnh tấn công), tran, met, thangct, sang, dm, cuuthu, minhb, nguon, co:ma. Xem docs/07.
(function (root) {
  // ---------- 1. Trước chiến tranh ----------
  root.WLS.addContent(String.raw`
@qs_donquan an kh - cang>45 border bo:qp
Bốn trăm đoàn tàu đi về một phía
Ảnh vệ tinh cho thấy {F} đang chuyển quân đến gần {Q}. Họ gọi đó là "luân chuyển thường lệ". Bộ Quốc phòng đếm được bệnh viện dã chiến, thứ không ai mang theo khi tập trận.
- Đưa quân lên tuyến trước | sang+9 cang+10 bud-4 qd+2 | Hai đội quân nhìn nhau qua ống nhòm. Người ta bắt đầu nhận ra mặt nhau.
- Công bố ảnh vệ tinh cho mọi nước cùng xem | cang-10 world+4 rel-6 | Ba ngày sau, những chiếc lều chữ thập được gỡ xuống.
- Hỏi thẳng {L} qua điện thoại | cang-16 vc-4 sang-3 | Cuộc gọi dài chín phút, trong đó có bốn phút im lặng.

@qs_taptran an qs 0 cang>30 border bo:qp
Cuộc tập trận sát hàng rào
{F} tập trận cách {Q} hai mươi cây số, có bắn đạn thật. Bộ Quốc phòng trình ba cách trả lời, cách nào cũng có bản đồ kèm theo.
- Tập trận lớn gấp đôi | bud-5 sang+8 cang+12 qd+3 | Một vùng đồng cỏ đã chịu hai cuộc tập trận trong một tháng. Đàn bò dời đi nơi khác.
- Xin cử quan sát viên sang xem | cang-9 rel+4 | Quan sát viên của ta được mời cà phê và một chỗ ngồi rất đẹp, hơi xa.
- Không phản ứng, tăng trinh sát | sang+3 cang+2 tin-1 | Họ tập mười ngày. Ta ghi lại được cả mười.

@qs_tau1 ng kh - cang>35 bo:ng
Con tàu bị giữ
{F} giữ một tàu hàng của {Q} cùng 21 thủy thủ, nói rằng tàu "đi quá gần". Người thuyền trưởng gửi được một tin nhắn: "Mọi người khỏe. Cơm ngon. Không biết bao giờ về."
- Đàm phán kín để đưa người về | vc-4 cang-4 >qs_tau2@2 | Cuộc gặp đầu tiên diễn ra trong một quán ăn không có khách.
- Giữ lại một tàu của {F} | cang+16 tin+4 rel-8 >qs_tau2@2 | Giờ có hai con tàu, hai thủy thủ đoàn và một câu hỏi.
- Đưa việc này ra trọng tài quốc tế | world+3 tin-3 cang-2 >qs_tau2@3 | Hồ sơ được nhận. Phiên đầu tiên sẽ họp khi lịch cho phép.

@qs_tau2 ng dp 0 q bo:ng
{F} ra giá cho con tàu
{F} đồng ý thả người nếu {Q} công khai xin lỗi. Gia đình các thủy thủ dựng một chiếc bàn dài trước Bộ Ngoại giao, để sẵn 21 cái bát.
- Xin lỗi bằng một câu thật mơ hồ | tin-3 cang-12 rel+6 >qs_tau3@1 | Các nhà ngôn ngữ học của hai nước cãi nhau về câu đó suốt một tuần.
- Trả tiền phạt thay cho lời xin lỗi | bud-4 cang-8 >qs_tau3@1 | Biên lai ghi: "phí neo đậu".
- Từ chối, gửi tàu chiến đến gần | cang+14 qd+4 sang+3 >qs_tau3@2 | Hai chiếc tàu chiến đứng ngoài khơi, đèn sáng suốt đêm.

@qs_tau3 vh tt + q bo:ng
Hai mươi mốt người xuống cảng
Con tàu về đến nơi lúc bình minh. Thuyền trưởng xin phép ăn sáng trước khi trả lời báo chí. Cả nước muốn biết chính phủ rút ra điều gì.
- Lập đội hộ tống cho tàu hàng | bud-5 tin+4 dn+3 sang+2 | Phí bảo hiểm hàng hải giảm ngay trong tháng.
- Ký thỏa thuận về đường biển với {F} | cang-12 rel+7 qd-1 | Bản thỏa thuận có kèm một số điện thoại hoạt động cả ngày lẫn đêm.
- Trao huân chương cho thủy thủ đoàn | tin+3 all+2 cang+3 | Người đầu bếp của tàu nhận huân chương và xin lại cái chảo.

@qs_tinbaotrai an dt 0 cang>50 bo:ca
Hai cơ quan, hai sự thật
Tình báo quân đội nói {F} sẽ tấn công. Tình báo dân sự nói họ chỉ dọa. Cả hai dùng cùng một bức ảnh. Hai bản báo cáo nằm cạnh nhau trên bàn {A}.
- Tin bên quân đội, chuẩn bị chiến tranh | sang+10 bud-5 cang+7 inf+3 | Các kho gạo được đếm lại. Siêu thị cũng tự đếm.
- Tin bên dân sự, giữ bình thường | vc+3 sang-4 | Cuộc sống tiếp tục. Một người trong phòng họp vẫn không ngủ.
-- 25 | cang+18 sang-6 tin-5 | Tuần sau, ba trạm gác bị pháo kích.
- Bắt hai bên làm chung một bản | vc-3 sang+3 thn-2 | Bản chung dài gấp ba và dùng chữ "có thể" 44 lần.

@qs_kieudan ng kh - cang>55 bo:ng
Chín nghìn công dân ở bên kia
Chín nghìn người {Q} đang sống và làm việc ở {F}. Nếu chiến tranh nổ ra, họ sẽ kẹt lại. Nếu gọi họ về, {F} sẽ hiểu đó là một lời tuyên bố.
- Gọi tất cả về ngay | bud-4 cang+9 tin+3 une+1 | Sân bay đông đến mức có người nhận ra bạn học cũ.
- Nhắn riêng từng gia đình | cang+2 vc-2 tin+1 | Tin nhắn chỉ có một dòng. Một nửa số người đã mua vé.
- Không báo động, giữ đại sứ quán mở | cang-4 tin-2 | Đèn ở đại sứ quán sáng cả đêm. Cô thư ký học cách nấu ăn cho 40 người.

@qs_hamtruan ht dr 0 cang>40 cap:bo bo:qp
Chìa khóa của những căn hầm
Một nửa số hầm trú ẩn bị khóa và không ai biết ai giữ chìa. Một căn đã thành quán cà phê, khá ngon.
- Phá khóa, sửa lại toàn bộ | bud-4 sang+5 tin+2 | Trong một căn hầm có kho đồ hộp cũ và một cây đàn piano.
- Sửa những căn gần trường học trước | bud-2 sang+2 tin+2 | Học sinh vẽ biển cả và cá voi lên tường hầm.
- Cho thuê, kèm điều khoản trả lại khi cần | bud+2 sang-1 dn+1 | Quán cà phê in điều khoản đó lên thực đơn.

@qs_luongthuc ns qs 0 cang>45 cap:bo bo:nn
Bao nhiêu ngày gạo
Kho dự trữ quốc gia đủ cho 38 ngày. Bộ Quốc phòng muốn 120. Mua nhiều một lúc thì giá tăng, và mọi người sẽ hỏi vì sao.
- Mua dần trong im lặng | bud-4 sang+3 inf+1 | Những đoàn xe tải đi ban đêm. Người bán hàng rong ven đường là người biết đầu tiên.
- Mua ngay, nói thẳng lý do | bud-6 sang+6 inf+4 nd+4 | Nông dân bán được giá tốt nhất trong mười năm.
- Giữ nguyên, dựa vào thị trường | tin-1 sang-2 | Con số 38 được đóng dấu mật.

@qs_tuyenlinhthu an ch + cang>30 cap:bo bo:qp
Lớp huấn luyện cuối tuần
Nhiều người dân xin học sơ cứu, đọc bản đồ và sửa máy phát điện. Bộ Quốc phòng có sân, có thầy và có rất nhiều lều cũ.
- Mở lớp miễn phí khắp nơi | bud-3 sang+4 tl+2 tin+2 | Lớp sửa máy phát điện đông nhất. Học viên lớn tuổi nhất 81 tuổi.
- Chỉ nhận người dưới 40 tuổi | sang+3 gi-2 tr+2 | Một cụ bà gửi đơn khiếu nại rất mạch lạc.
- Giao cho các trường học tự tổ chức | sang+1 tr+1 | Thầy thể dục được gọi là "tư lệnh". Thầy không phản đối.
`);

  // ---------- 2. Điều hành mặt trận ----------
  root.WLS.addContent(String.raw`
@qs_mattranhai an qs - war thangct>1 bo:qp
Mặt trận thứ hai
Bộ Quốc phòng trình kế hoạch mở hướng tấn công mới, nơi {F} để lại rất ít quân. Để làm được, phải rút một phần tư quân khỏi mặt trận chính.
- Mở mặt trận thứ hai | tran+13 kho-5 met+5 bud-3 | {F} phải chia quân trong đêm. Mưa xuống cho cả hai phía.
-- 38 | tran-11 kho-8 met+7 | Mặt trận chính lõm xuống đúng chỗ vừa rút quân.
- Giả vờ mở, để họ chia quân | tran+6 vc-2 sang+2 | Xe tăng bơm hơi lừa được vệ tinh. Một con quạ làm thủng một chiếc.
-- 30 | tran-3 vc-2 | Họ cũng có một con quạ, và một người quan sát rất kỹ.
- Dồn toàn lực cho mặt trận chính | tran+4 kho-2 met+2 | Kế hoạch kia được cất vào ngăn kéo, bên cạnh những kế hoạch khác.

@qs_vay1 an kh - war bo:qp
Lữ đoàn bị vây
Ba nghìn người bị vây ở {P}. Họ còn đạn cho sáu ngày và còn đùa được qua bộ đàm. Cứu họ thì phải bỏ ngỏ một đoạn phòng tuyến khác.
- Mở đường máu vào cứu | tran-5 kho-4 qd+6 >qs_vay2@1 | Đoàn xe đầu tiên lên đường lúc nửa đêm, không bật đèn.
- Thả tiếp tế bằng đường không, lệnh họ giữ vững | bud-3 tran+3 met+3 >qs_vay2@1 | Một nửa số dù rơi đúng chỗ. Trong một thùng có nhầm 400 đôi găng tay trượt tuyết.
- Lệnh họ phá vây trong đêm | kho-5 tran-2 qd+2 >qs_vay2@1 | Họ đi thành từng hàng, người sau nắm ba lô người trước.

@qs_vay2 yt lt 0 q war bo:yt
Những người vừa ra khỏi vòng vây
Hơn hai nghìn người đã về. Bệnh viện dã chiến chỉ có 600 giường. Họ xin được nằm cùng nhau, dù phải nằm dưới đất.
- Trưng dụng khách sạn làm bệnh viện | bud-4 qd+5 dn-3 tin+3 >qs_vay3@3 | Bác sĩ đi khám bằng thang máy có nhạc nhẹ.
- Chuyển họ về nhiều tỉnh | bud-2 qd-2 sang+2 >qs_vay3@3 | Mỗi bệnh viện nhận hai chục người. Họ viết thư cho nhau mỗi ngày.
- Nhờ một nước trung lập nhận ca nặng | world+3 vc-3 all+1 >qs_vay3@3 | Chiếc máy bay sơn trắng cất cánh giữa hai đợt còi báo động.

@qs_vay3 an nh + q war bo:qp
Lữ đoàn xin trở lại
Lữ đoàn từng bị vây đã nghỉ ba tháng. Họ xin được nhận nhiệm vụ mới và gửi kèm một lá cờ vá bằng vải dù.
- Giao họ mũi tiến công chính | tran+9 kho-3 qd+4 | Họ đi qua đúng con đường đã rút. Biển chỉ đường vẫn còn.
- Cho họ huấn luyện các đơn vị khác | sang+9 qd+2 | Bài học đầu tiên: luôn mang theo một cuộn chỉ.
- Cho họ về nhà | met-7 all+3 tran-3 | Lá cờ vá được treo trong một trường tiểu học.

@qs_thieudan ns kh - war thangct>2 bo:tc
Đạn chỉ còn cho mười chín ngày
Mặt trận bắn nhanh gấp bốn lần nhà máy sản xuất. Bộ Tài chính hỏi lấy tiền ở đâu. Bộ Quốc phòng hỏi câu đó có quan trọng không.
- Phát hành trái phiếu chiến tranh | bud+6 tran+5 tl-3 inf+3 | Một cụ ông mua trái phiếu bằng tiền để dành mua quan tài. Cụ nói chưa vội.
- Mua gấp của nước ngoài | bud-9 tran+8 | Hàng đến trong những thùng gỗ ghi "máy khâu".
- Lệnh mặt trận tiết kiệm đạn | tran-7 kho-2 sang-3 | Pháo binh học cách chờ. Đối phương học rất nhanh rằng ta đang chờ.

@qs_phancong an qs 0 war tran<0 bo:qp
Mũi tên trên bản đồ
Đã đến lúc phản công. Bộ Quốc phòng vẽ ba mũi tên: một qua đồng trống, một qua đầm lầy, một qua thành phố. Không mũi nào rẻ.
- Qua đồng trống, nhanh và lộ | tran+15 kho-7 met+5 | Đến trưa, bản đồ phải vẽ lại.
-- 42 | tran-9 kho-10 met+7 | Không có gì để nấp, ngoài lúa mì.
- Qua đầm lầy, chậm và bất ngờ | tran+9 kho-3 sang-3 | Xe tăng đi trên những tấm ván do dân làng góp, gồm cả vài cánh cửa.
-- 28 | tran-4 kho-5 | Đầm lầy giữ lại mười một chiếc xe.
- Qua thành phố, chắc và đẫm máu | tran+10 kho-6 met+8 world-4 | Từng con phố một. Có con phố đổi chủ bốn lần.

@qs_muadong an qs - war thangct>3 cap:bo bo:qp
Đôi ủng không chịu được bùn
Mùa mưa đến sớm. Ủng của lính rã ra sau hai tuần. Nhà thầu nói hợp đồng ghi "ủng đi bộ", không ghi "đi trong bùn".
- Mua ủng đi rừng ngoài chợ | bud-3 sang+5 qd+3 | Lính đi ủng đủ bảy màu. Trinh sát xin loại không phát sáng.
- Bắt nhà thầu làm lại | thn-2 sang-2 tin+1 | Đợt ủng mới đến cùng mùa khô.
- Mở quyên góp trong dân | all+1 sang+3 met-2 | Trong mỗi đôi ủng có một mảnh giấy. Có mảnh chỉ ghi: "Cỡ 42, xin lỗi nếu chật".

@qs_thuthu vh ch + war cap:bo bo:vh
Đoàn văn công ra mặt trận
Một nhà hát xin biểu diễn ở tuyến hai. Họ có 14 diễn viên, một con rối khổng lồ và không biết sợ là gì.
- Cho đi, có xe bọc thép hộ tống | bud-1 met-5 qd+3 | Con rối được cả đại đội ký tên lên lưng.
- Diễn qua sóng phát thanh | met-3 all+1 | Vở kịch phải ngừng hai lần vì còi báo động. Khán giả tưởng là dàn dựng.
- Để họ diễn cho trẻ em sơ tán | all+2 tin+2 met-2 | Lần đầu sau một tháng, trong nhà ga có tiếng cười.

@qs_xethien an dt - war thangct>2 cap:bo bo:tt
Xe cứu thương chở thuốc lá
Thanh tra phát hiện ba xe cứu thương mặt trận chở thuốc lá lậu. Tài xế nói họ chỉ chở lúc xe trống. Bác sĩ nói xe không bao giờ trống.
- Xử nghiêm, công khai | thn-5 tin+3 qd-2 | Phiên xử diễn ra trong nhà kho, cạnh tang vật.
- Cho họ lái xe tuyến đầu để chuộc lỗi | qd+1 sang+2 tin-1 | Một người trong số họ cứu được 63 người.
- Gắn máy định vị lên mọi xe quân y | bud-2 thn-3 sang+2 | Trên màn hình, những chấm nhỏ đi lại cả đêm.

@qs_dulich kt ch 0 war tran>25 cap:bo bo:dp
Thị trấn vừa lấy lại
Một thị trấn vừa yên tiếng súng. Người dân về sớm hơn cả đội dò mìn. Một bà chủ tiệm bánh đã nhóm lò.
- Cho về theo từng khu, dò mìn trước | bud-3 tin+3 met-3 | Biển "Đã an toàn" đầu tiên được cắm trước tiệm bánh.
- Cho về ngay, ai cũng muốn vậy | all+3 met-4 tin+1 | Cả thị trấn ăn chung một bữa ngoài đường.
-- 35 | all-3 tin-5 | Quả mìn nằm dưới một cây táo.
- Giữ làm khu quân sự thêm sáu tháng | tran+4 all-2 tin-2 | Tiệm bánh bán cho quân đội. Bà chủ tăng giá.
`);

  // ---------- 3. Sau lệnh tấn công. Chỉ xuất hiện ngay sau một lệnh thật của người chơi. ----------
  root.WLS.addContent(String.raw`
@qs_traidua an kh - war vd:trung bo:qp
{F} trả đũa
Đòn đánh vào {MT} đã trúng. Hai hôm sau, {F} bắn vào {P} của ta. Họ nói đó là "câu trả lời tương xứng". Bộ Quốc phòng đã có sẵn câu trả lời cho câu trả lời.
- Đánh tiếp ngay, không cho họ nghỉ | tran+8 kho-3 met+6 world-3 | Hai bên trả lời nhau suốt một tuần. Không ai nhớ câu hỏi nữa.
- Dồn phòng không về các thành phố | tran-3 all+3 tin+2 sang+3 | Bầu trời thành phố có thêm những vệt sáng lạ. Trẻ em học cách đếm chúng.
- Nhắn qua trung gian: dừng ở đây | met-5 tran-4 world+3 | Tin nhắn đến nơi. Tuần đó yên tĩnh hơn một chút.

@qs_truot an dt - war vd:truot bo:qp
Vì sao đòn đánh trượt
{VK} đã không trúng {MT}. Bộ Quốc phòng đưa ra ba lời giải thích: thời tiết, bản đồ cũ, hoặc đối phương biết trước. Họ không thích lời giải thích thứ ba.
- Lùng người làm lộ | tin-1 qd-3 tran+4 thn-2 | Người làm lộ là một ứng dụng đếm bước chân.
- Mua bản đồ và ảnh vệ tinh mới | bud-4 sang+6 | Trên bản đồ cũ, mục tiêu là một trại gà.
- Đánh lại vào đúng chỗ đó | tran+7 bud-2 kho-2 | Họ không nghĩ ta sẽ quay lại.
-- 45 | tran-4 kho-4 qd-3 | Họ nghĩ đúng như vậy.

@qs_roinham ng kh - war vd:tenlua nearb bo:ng
Mảnh vỡ rơi nhầm nước
Một mảnh tên lửa của ta rơi xuống cánh đồng ở {F2}. Không ai bị thương, trừ một cái máy kéo. {F2} không tham chiến và muốn giữ như vậy.
- Xin lỗi, đền máy kéo mới | bud-2 relb+6 world+2 | Người nông dân xin giữ lại mảnh vỡ làm máng nước.
- Nói đó là tên lửa của {F} | relb-10 tran+1 world-3 | Trên mảnh vỡ có in số điện thoại bảo hành của ta.
- Mời {F2} cùng điều tra | relb+3 vc-3 world+3 | Bản kết luận chung dùng chữ "đáng tiếc" đúng bảy lần, chia đều cho các bên.

@qs_dancu1 an lt - war vd:trung+chihuy bo:qp
Sở chỉ huy mới nằm dưới bệnh viện
Sau đòn đánh, {F} chuyển sở chỉ huy xuống tầng hầm một bệnh viện đang hoạt động. Bộ Quốc phòng có tọa độ chính xác, và có cả danh sách bệnh nhân.
- Công bố bằng chứng cho thế giới | world+5 tran-3 vc-2 >qs_dancu2@1 | Các nhà báo đếm được 40 sĩ quan đi vào bằng cửa cấp cứu.
- Cắt điện và sóng của tòa nhà trong một đêm | tran+6 world-3 met+2 >qs_dancu2@1 | Bệnh viện có máy phát. Sở chỉ huy thì quên mang dầu.
- Chờ họ dời đi rồi mới đánh | tran-5 tin+2 world+2 >qs_dancu2@2 | Trinh sát nằm chờ trên một sân thượng, cạnh dây phơi quần áo.

@qs_dancu2 ng hg 0 q war bo:ng
Ba giờ để đưa bệnh nhân ra
Một tổ chức nhân đạo đứng ra dàn xếp: {F} rút sĩ quan khỏi bệnh viện, ta ngừng bắn ba giờ để đưa bệnh nhân ra. Không bên nào tin bên nào.
- Đồng ý, cử người giám sát | world+6 met-5 tran-3 >qs_dancu3@2 | Ba giờ kéo thành năm. Không ai nhắc đồng hồ.
- Đồng ý, và theo dõi xem sĩ quan đi đâu | tran+9 world+1 >qs_dancu3@2 | Đoàn xe của họ dẫn thẳng đến sở chỉ huy kế tiếp.
-- 35 | tran-2 world-6 | Chiếc máy bay trinh sát bị phát hiện trên đầu đoàn xe cứu thương.
- Từ chối | tran+3 world-7 tin-3 >qs_dancu3@2 | Tầng hầm vẫn sáng đèn. Tầng ba cũng vậy.

@qs_dancu3 yt ch + q war bo:yt
Đứa trẻ sinh trong ba giờ
Trong những giờ ở bệnh viện đó, một đứa trẻ đã ra đời. Người mẹ là công dân {F}, bác sĩ đỡ đẻ là người của ta. Cô xin phép được gửi quà.
- Cho gửi, và cho báo chí biết | world+4 met-4 tin+2 | Món quà là một đôi tất len. Nó hơi to.
- Cho gửi trong im lặng | met-2 qd+1 vc+1 | Ba tuần sau có thư trả lời, không ghi người gửi.
- Để sau chiến tranh | tran+1 met+1 | Đôi tất nằm trong ngăn kéo của cô bác sĩ.

@qs_phicongroi an kh - war vd:truot+nguoi bo:qp
Phi công rơi sau phòng tuyến
Một phi công nhảy dù xuống vùng {F} kiểm soát. Máy định vị vẫn phát tín hiệu từ một khu rừng. Đội cứu hộ xin lệnh trong vòng một giờ.
- Cứu ngay trong đêm | qd+8 kho-1 tin+4 | Cô được tìm thấy trên cây, đang ăn thanh sô cô la cuối cùng.
-- 40 | qd+2 kho-4 tin-2 | Đội cứu hộ giờ cũng cần được cứu.
- Nhờ người dân địa phương giấu | qd+3 vc-3 | Cô ở trong một hầm rượu 19 ngày và học được một công thức.
- Đề nghị đổi tù binh | qd+1 tran-3 world+2 | Cuộc trao đổi diễn ra ở một trạm thu phí bỏ hoang.

@qs_nemnham ct lp - war vd:dan not:cn g:pres,parl bo:tp
Quốc hội đòi xem danh sách mục tiêu
Sau khi dân thường thiệt mạng trong đòn đánh bằng {VK}, Quốc hội đòi được duyệt trước mọi mục tiêu. Các tướng nói chiến tranh không chờ biểu quyết.
- Cho một ủy ban nhỏ xem kín | qh+6 qd-3 tran-2 vc-2 | Năm nghị sĩ đọc danh sách trong một căn phòng không cửa sổ. Hai người ra ngoài rất im lặng.
- Từ chối, {A} chịu trách nhiệm cuối cùng | qh-7 qd+4 tin-2 tran+3 | Chữ ký trên mỗi lệnh từ nay chỉ có một.
- Công bố quy tắc chọn mục tiêu | world+5 tin+3 qh+2 tran-4 | Bản quy tắc dài bốn trang. {F} cũng đọc rất kỹ.

@qs_toidien ht qs - war vd:trung+dien cap:bo bo:nl
Họ tối, ta cũng phải giảm đèn
Sau khi lưới điện của {F} bị đánh, họ nhắm vào lưới điện của ta. Bộ phụ trách năng lượng đề nghị chuẩn bị trước đợt đáp trả.
- Che chắn các trạm biến áp | bud-4 all+1 sang+3 | Những khối bê tông xám mọc quanh các trạm. Học sinh được phép vẽ lên.
- Cắt điện luân phiên để dự phòng | all-3 gro-2 met+2 sang+2 | Lịch cắt điện chính xác đến từng phút, lần đầu tiên trong lịch sử.
- Mua máy phát cho bệnh viện | bud-3 tin+2 | Một bác sĩ hôn lên chiếc máy phát khi nó nổ máy.

@qs_congxuong kt ch + war vd:trung cap:bo bo:kt
Xưởng làm {VK} xin thêm ca đêm
Sau đòn đánh trúng {MT}, xưởng sản xuất {VK} nhận được hàng nghìn lá thư. Công nhân xin làm thêm ca đêm và xin một cái loa mới cho nhà ăn.
- Trả lương ca đêm gấp đôi | bud-3 kho+3 ld+3 une-1 | Chiếc loa phát nhạc đến bốn giờ sáng. Hàng xóm viết thư, lần này là phàn nàn.
- Mở thêm xưởng ở vùng xa | bud-4 kho+2 nd+3 gro+2~8 | Xưởng mới nằm trong một nhà máy đường cũ. Thép ở đó có mùi ngọt.
- Giữ nhịp cũ, tránh lỗi | sang+2 kho+1 | Cái loa thì vẫn được mua.
`);

  // ---------- 4. Vũ khí và mua sắm ----------
  root.WLS.addContent(String.raw`
@qs_thutruoccam an tt - vkdang bo:qp
Quả tên lửa bay ngược
Buổi bắn thử có mời 200 nhà báo và ba phái đoàn nước ngoài. Quả tên lửa bay lên, suy nghĩ một lát, rồi quay lại. Không ai bị thương. Mọi máy quay đều đang chạy.
- Cười cùng cả nước, công bố nguyên nhân | tin+5 qd-3 world+1 | Nguyên nhân là một con ốc lắp ngược. Con ốc được đưa vào bảo tàng.
- Nói đó là thử nghiệm khả năng quay về | tin-5 qd+1 tr-3 | Câu này sống lâu hơn cả chương trình.
- Chuyển mọi đợt thử vào bãi kín | bud-3 sang+3 tin-1 | Từ nay chỉ có lũ hải âu biết kết quả.

@qs_sanluong an qs 0 vk:co bo:qp
Một trăm chiếc tốt hay một nghìn chiếc đủ dùng
Cùng một số tiền, {Q} có thể làm một trăm vũ khí rất tốt, hoặc một nghìn cái đủ dùng. Hai nhóm kỹ sư không còn ngồi ăn cùng bàn.
- Một trăm chiếc thật tốt | sang+8 bud-6 dn+2 | Mỗi chiếc có tên riêng. Lính lau chúng bằng khăn mềm.
- Một nghìn chiếc đủ dùng | kho+9 sang-4 bud-6 une-2 | Sách hướng dẫn ghi: "Nếu kẹt, hãy gõ vào bên trái".
- Chia đôi | kho+4 sang+2 bud-7 | Hai nhóm kỹ sư cùng không hài lòng. Đó được coi là thỏa hiệp tốt.

@qs_saochep1 cn dt - vk:co bo:kc
Bản sao giống đến từng vết xước
Ở một triển lãm nước ngoài, có người bày bán vũ khí giống hệt của {Q}, kể cả vết xước trên nắp. Giá chỉ bằng một nửa.
- Truy tìm nguồn rò rỉ | bud-2 vc-2 >qs_saochep2@3 | Danh sách người từng chạm vào bản vẽ có 211 cái tên.
- Kiện ra tòa quốc tế | world+2 bud-2 dn+2 >qs_saochep2@5 | Luật sư bên kia đến với bộ hồ sơ cũng giống hệt của ta.
- Mua một cái về xem | bud-1 sang+2 >qs_saochep2@3 | Bản sao chạy tốt hơn bản gốc ở hai điểm. Không ai muốn viết điều đó vào báo cáo.

@qs_saochep2 tp dt - q bo:tp
Người bán bản vẽ
Người làm lộ là một kỹ sư sắp nghỉ hưu. Ông bán bản vẽ để chữa bệnh cho vợ. Ông không chối và hỏi có thể nộp lại phần tiền còn thừa không.
- Xử theo luật | sang+3 thn-2 ld-3 >qs_saochep3@4 | Bản án dài hai trang. Đơn xin giảm án có chữ ký của cả xưởng.
- Giảm án, đổi lấy lời khai đầy đủ | sang+4 tin+1 >qs_saochep3@4 | Lời khai dẫn đến một công ty chỉ có hộp thư.
- Chữa bệnh cho người vợ, vẫn xử ông | bud-1 all+2 tin+3 >qs_saochep3@4 | Bà đến phiên tòa bằng xe lăn và ngồi ở hàng đầu.

@qs_saochep3 cn ch 0 q bo:kc
Kẻ sao chép muốn hợp tác
Công ty đã sao chép vũ khí của {Q} gửi thư. Họ đề nghị trả tiền bản quyền, và chỉ cho ta hai chỗ họ làm tốt hơn.
- Nhận tiền và nhận cả hai chỗ đó | bud+7 sang+5 tin-3 | Bản mới của ta có ghi lời cảm ơn, cỡ chữ rất nhỏ.
- Từ chối, tự sửa lấy | bud-3 tr+3 gro+2~12 | Nhóm kỹ sư trẻ tìm ra chỗ thứ ba.
- Nhận hợp tác nhưng đòi đóng xưởng của họ | bud+3 dn+3 world-2 | Xưởng đóng cửa. Một xưởng khác mở ở phố bên cạnh.

@qs_dieukien ng dp - nguon bo:ng
Người bán thêm một dòng vào hợp đồng
{F} bán vũ khí cho {Q}, và vừa thêm một dòng: muốn dùng phải hỏi họ trước. Lô linh kiện tiếp theo nằm ở cảng, chờ chữ ký.
- Ký, giữ nguồn linh kiện | sang+5 rel+6 tin-4 | Lô hàng đến ngay hôm sau, gói giấy rất đẹp.
- Từ chối, tự làm linh kiện | bud-7 sang-4 gro+3~12 rel-6 dn+3 | Cái vòng đệm đầu tiên làm trong nước được chụp ảnh từ sáu góc.
- Sửa "hỏi trước" thành "báo trước" | vc-4 rel+1 sang+3 | Cuộc đàm phán về hai chữ kéo dài ba tuần.

@qs_linhkien kt qs - vk:co cap:bo bo:kt
Con chip trong máy giặt
Vũ khí của ta thiếu một loại chip. Kỹ sư phát hiện máy giặt đời cũ dùng đúng loại đó. Trong kho bãi có 30.000 chiếc.
- Thu mua máy giặt cũ | bud-2 kho+3 | Người dân bán máy giặt cũ và hỏi quân đội định giặt gì.
- Đặt nhà máy chip trong nước | bud-6 gro+4~14 tr+2 | Nhà máy cần hai năm và một dòng sông rất sạch.
- Đổi thiết kế, dùng loại phổ biến | sang-2 kho+2 | Vũ khí mới nặng hơn 300 gram và dễ sửa hơn.

@qs_thaymoi an nh 0 y>1 cap:bo bo:qp
Người thợ duy nhất
Cả nước chỉ còn một người biết hiệu chỉnh loại pháo cũ. Bác ấy 67 tuổi, làm việc không cần giấy tờ và muốn nghỉ để nuôi ong.
- Trả lương cao, xin bác dạy mười người | bud-2 sang+4 gi+1 | Bác dạy bằng cách gõ. Sau sáu tháng, mười người nghe được sự khác nhau.
- Quay phim lại mọi thao tác | bud-1 sang+2 | Đoạn phim dài 300 giờ, trong đó 40 giờ nói về ong.
- Loại bỏ pháo cũ | kho-4 bud+2 sang+3 | Bác nhận một khẩu làm kỷ niệm. Ong làm tổ trong nòng.

@qs_thaudien mt lt - y>1 cap:bo bo:mt
Đất quanh kho đạn cũ
Nước giếng quanh một kho đạn cũ có mùi kim loại. Bộ Quốc phòng nói kho đóng cửa đã 30 năm. Cây quanh đó lá vàng cả bốn mùa.
- Làm sạch toàn bộ, quân đội trả tiền | bud-5 mt+7 nd+3 qd-2 | Xe chở đất chạy suốt một mùa. Giếng đầu tiên trong lại vào tháng Tư.
- Di dời 70 gia đình | bud-3 nd-3 mt+1 | Một cụ bà mang theo cả cánh cửa.
- Đo lại thêm một năm | tin-3 mt-2 | Phép đo lần hai ra đúng con số lần một.

@qs_hoicho kt ch + vk:co cap:bo bo:kt
Gian hàng đông nhất triển lãm
Ở hội chợ quốc phòng, gian của {Q} đông nhất nhờ cái lều dã chiến tự dựng trong 40 giây. Vũ khí thì ít người hỏi.
- Bán lều cho cả dân sự | bud+3 dn+3 une-1 | Một nửa khách mua là các gia đình thích cắm trại.
- Dùng lều làm quà ngoại giao | world+3 bud-1 | Một nguyên thủ dựng thử trong phòng khách và không gấp lại được.
- Tập trung bán vũ khí | bud+4 world-2 tr-2 | Nhân viên bán hàng được dặn đừng mở cái lều nữa.
`);

  // ---------- 5. Hạt nhân và răn đe ----------
  root.WLS.addContent(String.raw`
@qs_baodong1 an kh - y>1 bo:qp
Ba giờ mười một phút sáng
Hệ thống cảnh báo báo có năm tên lửa đang bay tới. Một sĩ quan trực nghĩ rằng máy sai, vì không ai khai chiến bằng năm quả. {A} có bảy phút.
- Chờ thêm, tin vào người sĩ quan | tin+3 vc+3 >qs_baodong2@1 | Phút thứ tám đến. Không có gì xảy ra. Có người bật khóc.
- Đưa toàn quân vào báo động | sang+6 world-5 inf+2 >qs_baodong2@1 | Ở nước khác, những màn hình khác cũng sáng lên. Rồi tắt.
- Gọi ngay cho các nước qua đường dây khẩn | world+3 vc-3 >qs_baodong2@1 | Bốn nước bắt máy. Một nước để lại lời nhắn thoại.

@qs_baodong2 an dt 0 q bo:qp
Thủ phạm là mặt trăng
Điều tra cho thấy hệ thống đã nhầm ánh trăng trên mây với tên lửa. Hệ thống này 34 tuổi. Bản cập nhật gần nhất ghi trên đĩa mềm.
- Thay toàn bộ hệ thống | bud-8 sang+8 >qs_baodong3@3 | Chiếc đĩa mềm được cất trong két, phòng khi cần.
- Thêm bước kiểm tra bằng người | sang+3 tin+2 >qs_baodong3@3 | Quy trình mới có một dòng: "Hãy nhìn ra cửa sổ".
- Giữ kín chuyện này | vc+2 tin-2 >qs_baodong3@4 | Bản báo cáo được xếp cạnh ba bản tương tự từ những năm trước.

@qs_baodong3 vh tt + q bo:qp
Người sĩ quan không bấm nút
Câu chuyện đêm đó lộ ra. Cả thế giới muốn gặp người sĩ quan trực. Anh nói mình chỉ làm đúng việc: báo cáo điều mình nghĩ và chờ lệnh.
- Trao huân chương cao nhất | tin+4 qd+3 world+3 | Anh đeo huân chương một lần, rồi cất vào hộp kim chỉ của mẹ.
- Mời anh huấn luyện các kíp trực | sang+6 qd+2 | Bài đầu tiên anh dạy là cách uống nước chậm.
- Để anh được yên | qd+3 tr+2 | Anh tiếp tục trực đêm. Người ta để hoa trước cổng trại.

@qs_thanhtra ng dp 0 co:rande bo:ng
Thanh tra quốc tế gõ cửa
Một đoàn thanh tra muốn xem nơi {Q} cất vũ khí hạt nhân. Họ mang theo máy đo, sổ tay và giày bọc vải. Các tướng xin {A} cho biết mở đến cửa nào.
- Mở mọi cửa | world+10 qd-5 sang-4 | Họ đếm hai lần. Con số khớp. Một người trong đoàn thở ra rất to.
- Mở một nửa | world+3 qd-1 tin-1 | Bản báo cáo có một trang trắng với dòng chữ "chúng tôi đã hỏi".
- Không mở | world-9 qd+4 tr-3 | Họ đứng trước cổng 40 phút rồi chụp một tấm ảnh.

@qs_cheocho ng dp 0 co:rande minh bo:ng
Đồng minh xin đứng dưới chiếc ô
{F} đề nghị {Q} cam kết dùng vũ khí hạt nhân để bảo vệ họ. Nếu gật đầu, một cuộc chiến của họ có thể thành cuộc chiến cuối cùng của ta.
- Cam kết rõ ràng | rel+18 world-5 tin-3 qd+3 | Văn bản chỉ có một câu. Ai đọc cũng đọc lại.
- Cam kết mơ hồ | rel+7 vc-2 | Câu văn được viết để mỗi người hiểu theo ý mình. Nó thành công.
- Chỉ hứa giúp bằng vũ khí thường | rel-8 world+4 tin+2 | Họ cảm ơn và bắt đầu hỏi giá lò phản ứng.

@qs_hothu ng kh - hn cang>25 bo:ng
Mặt đất rung ở {F}
Máy đo địa chấn ghi một cơn rung lạ ở {F}. Không phải động đất. Họ vừa thử vũ khí hạt nhân và gọi đó là "khảo sát địa chất".
- Kêu gọi cấm vận chung | world+5 rel-10 cang+8 dn-3 | Mười bốn nước tham gia. Ba nước tham gia nhưng xin đừng nói ra.
- Đề nghị đàm phán cắt giảm | rel+4 cang-7 vc-4 tin-1 | Họ nhận lời họp, ở một hòn đảo không có sóng điện thoại.
- Tăng tốc phòng thủ của ta | bud-7 sang+8 cang+4 gi+2 | Những chiếc còi báo động được thử mỗi trưa thứ Năm. Chó trong vùng thuộc lịch.

@qs_bomban mt lt - co:rande cap:bo bo:mt
Chất thải cần nằm yên mười nghìn năm
Chương trình hạt nhân để lại 800 thùng chất thải. Phải tìm nơi chôn, và phải viết một biển cảnh báo mà người của mười nghìn năm sau còn hiểu.
- Chôn sâu dưới tầng đá | bud-6 mt+5 nd-2 | Biển báo cuối cùng không có chữ, chỉ có một khuôn mặt sợ hãi.
- Để tạm trong kho có canh gác | bud-1 mt-3 tin-2 | Chữ "tạm" trên cửa được sơn lại mỗi mười năm.
- Trả tiền cho nước khác nhận | bud-4 world-4 mt+3 | Những thùng sắt lên tàu vào một đêm không trăng.

@qs_iot yt qs 0 y>2 cap:bo bo:yt
Những viên thuốc hết hạn
Kho thuốc chống phóng xạ của quốc gia đã hết hạn từ bốn năm trước. Không ai để ý, vì không ai muốn mở căn phòng đó.
- Mua mới đủ cho cả nước | bud-4 tin+2 gi+2 sang+2 | Mỗi nhà nhận một hộp nhỏ, kèm hy vọng là không phải mở.
- Mua cho các thành phố lớn | bud-2 nd-2 sang+1 | Bản đồ phân phát dừng lại ở vành đai ba.
- Thử nghiệm xem thuốc cũ còn dùng được không | bud-1 vc+1 | Thuốc vẫn còn tốt. Nhà sản xuất có vẻ không vui.

@qs_giaothuc an qs 0 co:rande bo:qp
Ai quyết, nếu {A} không còn
Bộ Quốc phòng trình bản quy định mới: ai có quyền ra lệnh hạt nhân nếu {A} mất khả năng chỉ huy. Trang đầu có một ô trống để điền tên chức vụ.
- Người kế nhiệm dân sự | tin+4 qd-2 world+3 | Người đó được phát một chiếc điện thoại không có trò chơi.
- Bộ trưởng quốc phòng | qd+4 sang+4 tin-2 | Ông bộ trưởng ký nhận và tối đó về nhà sớm.
- Không ai cả | world+6 sang-5 tr+3 | Ô trống được để trống. Có người cho rằng đó là câu trả lời can đảm nhất.

@qs_tranhluan gd tt + co:rande cap:bo bo:gd
Bài văn của học sinh lớp bảy
Đề văn hỏi: "Nếu em giữ chiếc cặp màu đen". Một học sinh viết rằng em sẽ để trong đó bánh mì, vì người cầm nó chắc phải thức khuya. Bài văn lan khắp nước.
- Đọc bài văn trong lễ khai giảng | tr+4 tin+3 qd-1 | Từ đó, có người lặng lẽ để bánh mì ở trạm gác.
- Mời em đến gặp {A} | tin+3 vc+1 | Em hỏi chiếc cặp có nặng không. Câu trả lời mất một lúc lâu.
- Nhắc giáo viên chọn đề khác | tr-3 tin-2 qd+1 | Đề thi năm sau hỏi về mùa thu.
`);

  // ---------- 6. Đồng minh và hậu chiến ----------
  root.WLS.addContent(String.raw`
@qs_chiavien ns qs 0 war dm>0 bo:tc
Viện trợ đến, ai được trước
Đồng minh gửi 300 toa hàng: đạn, sữa bột và máy phát điện. Mặt trận, bệnh viện và các tỉnh sơ tán đều nói mình cần trước.
- Mặt trận trước | tran+8 all-2 met+2 | Những toa sữa bột chờ ở ga. Tài xế pha thử một cốc.
- Bệnh viện và trẻ em trước | all+4 met-5 tran-3 tin+3 | Đèn phòng mổ sáng lại. Mặt trận nhận được thư cảm ơn thay vì đạn.
- Chia đều, có kiểm đếm công khai | tran+2 all+1 thn-3 vc-2 | Bảng kiểm đếm được dán ở mọi nhà ga. Có người đọc nó như đọc báo.

@qs_dmrut ng dp - war thangct>2 minhb bo:ng
Đồng minh đã mệt
{F2} nói họ đã gửi đủ và cử tri của họ bắt đầu hỏi. Cuộc chiến với {F} không phải là cuộc chiến của họ. Họ nói câu đó rất nhẹ nhàng.
- Nhường một hiệp định thương mại có lợi cho họ | dn-5 relb+12 tran+4 | Nho của họ tràn ngập chợ ta. Nho ngọt.
- Để họ ra đi trong danh dự | relb+4 tran-5 tin-1 | Đoàn quân y cuối cùng để lại chiếc máy pha cà phê.
- Nói thẳng với người dân của họ | vc-4 tran+3 relb-4 world+2 | Bài phát biểu được phát ở quảng trường của họ. Một nửa vỗ tay.

@qs_bommin1 ht dr 0 cuuthu bo:qp
Một trăm sáu mươi nghìn quả mìn
Chiến tranh với {F} đã xong, nhưng mìn thì chưa biết. Nông dân không dám ra đồng. Với số người hiện có, dọn sạch sẽ mất 27 năm.
- Huy động công binh dọn trong ba năm | bud-8 nd+6 sang-3 >qs_bommin2@4 | Mỗi cánh đồng sạch được cắm một lá cờ trắng nhỏ.
- Đề nghị {F} đưa bản đồ mìn | rel+6 vc-4 bud-3 >qs_bommin2@3 | Bản đồ đến trong một phong bì dày. Bên lề có những dòng chữ viết tay: "cẩn thận chỗ này".
- Rào lại, dọn vùng trù phú trước | bud-3 nd-3 >qs_bommin2@5 | Những hàng rào chạy dài. Hươu nai là loài đầu tiên không tôn trọng chúng.

@qs_bommin2 cn ch + q bo:kc
Đàn chuột biết ngửi thuốc nổ
Một nhóm sinh viên dạy chuột tìm mìn. Chuột quá nhẹ để mìn nổ, và chỉ đòi trả công bằng chuối. Bộ Quốc phòng hỏi có thể viết vào báo cáo là "thiết bị sinh học" không.
- Cấp tiền cho cả đàn | bud-2 nd+5 tr+4 >qs_bommin3@6 | Con giỏi nhất tìm được 71 quả và nhận một huy hiệu cỡ rất nhỏ.
- Dùng máy bay không người lái | bud-5 nd+3 sang+2 >qs_bommin3@6 | Máy tìm nhanh hơn. Dân làng vẫn thích chuột.
- Dùng cả hai, cho thi đua | bud-5 nd+5 tin+2 >qs_bommin3@5 | Chuột thắng ở bãi cỏ. Máy thắng ở bãi cát. Khán giả đông.

@qs_bommin3 xh ch + q bo:nn
Vụ mùa đầu tiên
Cánh đồng từng đầy mìn nay chín vàng. Nông dân mời {A} gặt nhát đầu. Họ cũng hỏi khéo xem {A} có biết cầm liềm không.
- Về gặt cùng họ | nd+6 tin+4 vc-2 | Nhát đầu tiên hơi lệch. Không ai nói gì, nhưng ai cũng chụp ảnh.
- Mời cả nông dân bên kia sang | rel+12 nd+3 qd-2 world+4 | Hai bên so lúa, so liềm, rồi so cách nấu cơm.
- Gửi lúa giống cho các vùng còn lại | bud-2 nd+5 inf-2 | Những bao giống ghi tên cánh đồng cũ.

@qs_taithiet ht dr 0 cuuthu bo:dp
Xây lại y như cũ hay xây mới
{P} cần được xây lại sau chiến tranh. Kiến trúc sư muốn một thành phố của tương lai. Người dân muốn đúng con phố cũ, kể cả cái ổ gà trước tiệm tạp hóa.
- Xây lại y như cũ | bud-9 gi+5 tl+3 gro+2~10 | Tấm ảnh cưới của người dân trở thành bản vẽ. Cái ổ gà được phục dựng.
- Xây mới hoàn toàn | bud-10 gro+6~12 tr+5 gi-4 | Xe điện chạy êm đến mức người già nói là đáng sợ.
- Đưa tiền cho dân tự xây | bud-7 all+3 thn+4 | Mỗi nhà một kiểu. Du khách sau này sẽ tưởng là cố ý.

@qs_traotra xh hg 0 cuuthu cap:bo bo:ng
Những người còn ở lại bên kia
Ba trăm người của ta vẫn ở {F} sau khi tiếng súng dừng. Một số chờ giấy tờ. Một số đã lấy vợ lấy chồng và không chắc muốn về.
- Đưa về tất cả ai muốn về | bud-2 all+3 rel+3 | Chuyến tàu chở 260 người, 11 con mèo và một cái tủ.
- Cho họ giữ hai quốc tịch | rel+7 tr+2 gi-2 | Họ trở thành những phiên dịch giỏi nhất của hai nước.
- Đòi danh sách đầy đủ trước | tin+2 rel-4 | Danh sách có 304 tên. Không ai biết bốn người kia là ai.

@qs_cuubinh kt ch + cuuthu cap:bo bo:ld
Cựu binh mở tiệm sửa xe
Sau chiến tranh với {F}, một nhóm lính xe tăng xin vay vốn mở chuỗi tiệm sửa xe. Họ hứa sửa được mọi thứ có bánh, và một số thứ không có bánh.
- Lập quỹ vay cho cựu binh | bud-4 une-3 qd+4 dn+2 | Tiệm đầu tiên có biển: "Không nhận xe đang cháy, trừ khi đặt trước".
- Cho họ thuê doanh trại cũ giá rẻ | bud+1 une-2 qd+3 | Nhà ăn cũ thành chỗ ngồi chờ. Món súp vẫn như xưa.
- Đưa họ vào dạy ở trường nghề | une-1 tr+3 qd+2 | Học viên học được cách sửa hộp số và cách im lặng khi cần.

@qs_daituongniem vh lt 0 cuuthu cap:bo bo:vh
Bức tường có bao nhiêu cái tên
Đài tưởng niệm chiến tranh với {F} sắp dựng. Có người hỏi: tường có ghi tên người của bên kia không? Người thợ đá nói vẫn còn chỗ.
- Ghi tên cả hai bên | rel+10 world+5 qd-4 tr+3 | Hai cụ bà đến từ hai nước, tìm cùng một họ.
- Chỉ ghi người của ta | qd+4 tin+2 rel-3 | Bức tường dài 90 mét. Người ta đi dọc nó rất chậm.
- Không ghi tên, chỉ một khoảng trống | tr+3 tin-1 | Khách đứng trước khoảng trống lâu hơn trước những bức tường khác.

@qs_minhchung an dp + minh sang>45 cap:bo bo:qp
Cuộc tập trận chung và món súp
Quân của {F} sang tập trận với ta. Hai đội quân dùng hai loại bộ đàm không nghe được nhau, nhưng hai đầu bếp thì hiểu nhau ngay.
- Thống nhất thiết bị liên lạc | bud-4 sang+6 rel+4 | Câu đầu tiên truyền qua hệ thống mới là hỏi giờ ăn trưa.
- Tập trận thường niên | bud-3 sang+4 rel+6 cang-5 | Giải bóng đá giữa hai đội quân được giữ kín tỷ số.
- Chỉ giao lưu nhỏ | bud-1 rel+2 | Công thức món súp được đóng dấu mật của cả hai bên.
`);
})(typeof window !== 'undefined' ? window : globalThis);
