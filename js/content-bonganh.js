// Đợt 1 của lộ trình: tình huống gắn với bộ ngành, lấp 8 mảng còn mỏng. Cú pháp: docs/07-he-thong-tinh-huong.md
(function (root) {
  root.WLS.addContent(String.raw`
@tp_banhkem tp dt - bo:tp
Chiếc bánh kem trong phòng thẩm phán
Một thẩm phán ở {P} nhận bánh sinh nhật từ bị cáo. Dưới lớp kem là chìa khóa một căn hộ. Người giao bánh là người báo tin.
- Đình chỉ và mở lại mọi vụ ông ấy từng xử | bud-3 tin+6 thn-4 dn-2 | 214 vụ án được lật lại. Mười một người được về nhà.
- Xử riêng vụ này thật nhanh | tin+2 thn-2 | Tòa tuyên trong chín ngày. Bánh được lưu làm tang vật, trong tủ lạnh.
- Cho nghỉ hưu sớm vì sức khỏe | tin-6 thn+3 vc+3 | Ông ấy khỏe lên rất nhanh ở căn hộ mới.

@tp_thuake tp hg 0 bo:tp
Bảy người con và một mảnh vườn
Vụ tranh chấp thừa kế ở {P} kéo dài 31 năm. Nguyên đơn đầu tiên đã mất, người viết đơn hiện nay là cháu nội. Cả nước có 90.000 vụ như thế.
- Lập tổ hòa giải ở mỗi xã | bud-3 tin+4 nd+4 gi+3 | Bảy gia đình chia vườn bằng một sợi dây và một ấm trà.
- Đặt hạn xử tối đa hai năm | tin+3 dn+2 qh-2 vc-3 | Các tòa án sáng đèn đến khuya.
-- 30 | tin-4 gi-3 | Án xử vội, kháng cáo tăng gấp đôi.
- Tăng án phí để bớt kiện tụng | bud+3 ld-4 nd-4 tin-3 | Đơn kiện giảm hẳn. Cãi nhau thì không.

@tp_luatsu tp qs - bo:tp
Luật sư của người nghèo xin nghỉ hết
Các luật sư chỉ định nhận tiền công mỗi vụ bằng một bữa trưa. Sáng nay cả đoàn ở {P} nộp đơn. 400 phiên tòa không có người bào chữa.
- Tăng thù lao gấp ba | bud-4 tin+5 ld+4 | Họ quay lại, kèm danh sách những vụ phải xem lại.
- Bắt buộc hãng luật lớn nhận án miễn phí | tin+3 dn-4 ld+3 | Một luật sư thương mại lần đầu khóc ở tòa.
- Xử không cần luật sư với án nhẹ | bud+1 tin-6 ld-5 | Trung bình mỗi phiên kéo dài sáu phút.

@tp_treem tp lt - bo:tp
Cậu bé mười ba tuổi trước vành móng ngựa
Em lấy trộm thuốc cho mẹ ở {P}. Chủ hiệu thuốc muốn rút đơn, nhưng luật không cho rút. Chân em chưa chạm sàn khi ngồi ghế bị cáo.
- Sửa luật, lập tòa riêng cho trẻ em | bud-3 tin+5 tr+5 vc-3 | Phòng xử mới có ghế thấp và không có song sắt.
- Ân xá cho riêng em | tin+3 all+1 | Chủ hiệu thuốc nhận em làm thêm cuối tuần.
- Luật là luật | tin-4 tr-4 tl+2 | Bản án treo sáu tháng. Tấm ảnh thì treo lâu hơn.

@tp_hopdong tp dt - y>1 bo:tp
Dòng chữ nhỏ ở trang 47
Hai triệu người vay tiền qua một hợp đồng có điều khoản lãi 300%. Cỡ chữ 4. Công ty nói: khách hàng đã ký.
- Tuyên vô hiệu mọi hợp đồng loại này | ld+7 tin+4 dn-6 | Công ty phá sản trong một tuần. Đơn cảm ơn viết bằng chữ rất to.
- Bắt buộc tóm tắt hợp đồng trong một trang | tl+4 tin+3 dn-1 | Nhiều người lần đầu đọc thứ mình đã ký.
- Khuyên người dân cẩn thận hơn | ld-6 tin-4 dn+3 | Lời khuyên được in, cũng bằng chữ nhỏ.

@tp_tudothach tp ch + bo:tp
Thợ mộc trong trại giam số 4
Phạm nhân ở {P} đóng bàn ghế cho trường học. Năm ngoái, trong 300 người mãn hạn chỉ có sáu người quay lại tù.
- Mở xưởng ở mọi trại | bud-4 tin+3 une-2~10 ld+2 | Một nghìn trường học có bàn mới, mặt dưới khắc tên người đóng.
- Cho doanh nghiệp vào đặt hàng | gro+2 dn+3 bud+1 thn+1 | Hàng bán chạy. Tranh cãi về tiền công bắt đầu.
- Khen thưởng trại giam số 4 | tin+2 | Giám thị treo bằng khen cạnh cái bàn đầu tiên.

@tp_vuan_lanh tp dt 0 bo:tp
Hộp hồ sơ dưới chân cầu thang
Dọn kho ở {P}, nhân viên tìm thấy một vụ mất tích 22 năm trước chưa ai mở lại. Trong hộp có cuốn băng ghi âm còn nghe được.
- Lập đội chuyên án cũ | bud-2 tin+5 gi+2 >tp_vuanlanh2@6 | Hai điều tra viên về hưu xin làm không lương.
- Giao cho công an địa phương | tin+1 | Cái hộp đổi sang một cầu thang khác.
- Số hóa toàn bộ kho án cũ | bud-3 thn-2 tin+3~6 | Máy quét chạy suốt mùa đông. Có thêm 71 cái hộp như vậy.

@tp_vuanlanh2 tp tt + q bo:tp
Cuốn băng đã có người nhận ra giọng
Đội án cũ tìm được cô gái mất tích năm xưa: còn sống, đổi tên, có hai con. Cô ấy muốn gặp mẹ, và không muốn gặp báo chí.
- Giữ kín địa điểm gặp | tin+5 all+1 | Cả nước biết họ đã gặp nhau. Không ai biết ở đâu.
- Mời báo chí, có sự đồng ý của gia đình | tin+2 tl+3 | Một tấm ảnh chụp từ sau lưng là đủ.
- Mở rộng đội ra toàn quốc | bud-3 tin+4 gi+3 | Đường dây nóng nhận 4.000 cuộc gọi trong ngày đầu.

@tp_thamphan_tre tp nh 0 bo:tp
Ghế chánh án và hai ứng viên
Một người 71 tuổi, chưa từng sai. Một người 44 tuổi, từng xử thua chính phủ ba lần. Giới luật chia đôi.
- Chọn người từng xử thua chính phủ | tin+6 vc-5 qh-2 | Phán quyết đầu tiên: chính phủ lại thua. Đúng luật.
- Chọn người lớn tuổi | gi+2 qh+3 | Phiên tòa đúng giờ đến từng phút.
- Chọn người bạn học cũ | vc+7 tin-7 thn+3 | Ông ấy nhớ ơn. Báo chí cũng nhớ.

@tp_kienkhihau tp tt 0 tr>40 bo:tp
Hai mươi mốt đứa trẻ kiện chính phủ
Nhóm học sinh ở {P} kiện chính phủ vì không bảo vệ không khí các em sẽ thở. Luật sư của các em vừa đủ tuổi lái xe.
- Không kháng cáo, lập kế hoạch bắt buộc | mt+8 tr+7 bud-5 dn-3 | Bị cáo bắt tay nguyên đơn. Nguyên đơn nhỏ nhất xin chụp ảnh.
- Tranh tụng đến cùng | tr-7 dn+3 tin-2 | Chính phủ thắng ở phiên thứ ba, và không ai chúc mừng.
- Mời các em vào hội đồng tư vấn | tr+4 tin+2 mt+2 | Cuộc họp đầu tiên kết thúc sớm vì các em có tiết kiểm tra.

@tp_dinhdanh tp lp 0 bo:tp
Người đàn ông không tồn tại
Ông cụ 64 tuổi ở {P} chưa từng có giấy tờ. Không khai sinh, không bệnh án, không được kiện ai. Ước tính có 200.000 người như thế.
- Cấp giấy theo lời chứng của hàng xóm | tin+4 nd+4 ld+3 bud-2 | Ông chọn ngày sinh là hôm nay.
- Lập đội lưu động xác minh từng người | bud-4 tin+3 nd+3 | Chậm, kỹ, và phải đi bộ khá nhiều.
- Yêu cầu họ tự chứng minh | tin-5 nd-4 | Giấy tờ cần nộp gồm: giấy tờ tùy thân.

@tp_nhaxuong tp hg + bo:tp
Phiên tòa dưới gốc cây
Một thẩm phán lưu động ở {P} xử án ngay tại làng, ngồi ghế nhựa, xong trong ngày. Bộ Tư pháp hỏi nên cấm hay nên nhân rộng.
- Nhân rộng ra vùng xa | bud-2 nd+6 tin+4 | Đoàn có ba xe, một con dấu và mười hai chiếc ghế nhựa.
- Dựng phòng xử nhỏ ở mỗi huyện | bud-5 nd+4 tin+3 | Có mái che. Người lớn tuổi vẫn nhớ cái cây.
- Yêu cầu xử đúng trụ sở | nd-4 tin-2 tl+1 | Trụ sở cách làng 80 cây số.

@gt_oga ht tt - bo:gt
Cái ổ gà có sinh nhật
Dân {P} tổ chức sinh nhật ba tuổi cho một ổ gà, có bánh và nến. Đoạn phim được xem 40 triệu lần.
- Đích thân đến, vá ngay hôm đó | tl+4 tin+3 bud-1 | Người ta vỗ tay, rồi chỉ sang cái bên cạnh.
- Công khai bản đồ ổ gà toàn quốc | tin+5 bud-4 tl+3 | 61.000 chấm đỏ. Mỗi tuần bớt đi một ít.
- Coi đó là trò đùa | tl-5 tin-3 | Năm sau ổ gà tròn bốn tuổi, khách mời đông hơn.

@gt_taixe ht dp - bo:gt
Tài xế công nghệ tắt ứng dụng
80.000 tài xế cùng tắt máy lúc sáu giờ sáng. Họ nói thuật toán cắt tiền công ngày sinh nhật của một đồng nghiệp.
- Buộc các hãng trả mức tối thiểu | ld+7 dn-4 inf+2 tr+2 | Giá cước nhích lên. Người ta chào tài xế nhiều hơn.
- Cho họ lập hiệp hội để tự thương lượng | ld+4 tin+2 dn-2 | Cuộc họp đầu tiên diễn ra ở một bãi đỗ xe.
- Đứng ngoài, để thị trường lo | dn+4 ld-6 tl-2 | Ba ngày sau ứng dụng bật lại. Có người thì không.

@gt_phalatau ht kh - t:bien bo:gt
Chuyến phà chở gấp đôi số áo phao
Phà ở {P} nghiêng giữa sông vì {C}. Cả 300 người được cứu, nhưng trên tàu chỉ có 140 áo phao.
C: chở quá tải; động cơ hỏng; hàng hóa không chằng buộc
- Dừng mọi phà cũ để kiểm tra | bud-4 tin+5 nd-3 | Một tháng đi đường vòng, và không có tang lễ nào.
- Xử lý chủ phà này | tin+1 ld+1 | Chủ phà khác mua thêm áo phao. Một số người thì mua sơn mới.
- Xây cầu | bud-9 nd+7 tin+3 gro+3~20 | Người lái phà hỏi có tuyển thợ không.

@gt_bienbao ht lp + bo:gt
Cụ bà vẽ lại biển báo
Một cô giáo về hưu ở {P} tự sơn lại vạch qua đường trước cổng trường vì xin mãi không được. Từ đó không còn tai nạn. Cụ bị phạt.
- Xóa phạt, trao quyền cho khu phố tự đề xuất | tl+5 gi+4 tin+3 | Một nghìn vạch qua đường mới, có cái vẽ hình phím đàn.
- Mời cụ tư vấn an toàn trường học | tr+3 tin+3 bud-1 | Cụ nhận lời, với điều kiện được giữ cây cọ.
- Giữ mức phạt, rồi âm thầm trả giúp | tin+1 tl-1 | Chuyện lộ ra sau hai ngày.

@gt_sanbay ht dr 0 t:dulich bo:gt
Sân bay mới hay ruộng muối cũ
Đoàn du khách phải bay vòng 40 phút chờ hạ cánh. Chỗ đất phẳng duy nhất ở {P} là cánh đồng muối ba trăm năm tuổi.
- Xây sân bay ở đó | bud-8 gro+8~16 dn+6 nd-6 mt-4 | Hạt muối cuối cùng được bỏ trong lọ kính ở sảnh đến.
- Mở rộng sân bay cũ, làm ban đêm | bud-5 gro+4~8 tl-3 | Cư dân quanh đó được phát cửa kính hai lớp.
- Chia khách sang tàu hỏa | bud-4 mt+4 gro+2~6 nd+2 | Chậm hơn hai tiếng, có cửa sổ mở được.

@gt_cauvuot ht dt - thn>30 bo:gt
Cây cầu vượt không dẫn đến đâu
Ở {P} có cây cầu dài 800 mét, hai đầu là ruộng. Hồ sơ ghi công trình đã hoàn thành và được khen thưởng.
- Truy trách nhiệm đến cùng | thn-6 tin+5 vc-4 qh-2 | Bằng khen được thu hồi trước cả bản vẽ.
- Làm nốt con đường | bud-5 nd+4 tin+1 | Cuối cùng thì cây cầu cũng có lý do.
- Biến thành chợ trên cao | bud-1 nd+3 tr+2 tin+2 | Chợ họp mỗi sáng. Gió rất mát.

@gt_denkhuya ht ch + t:dothi bo:gt
Chuyến xe buýt hai giờ sáng
Một tài xế ở {P} tự lái thêm chuyến đêm cho y tá và thợ làm bánh về nhà. Anh ấy trả tiền xăng suốt bốn năm.
- Mở mạng xe buýt đêm toàn thành phố | bud-4 ld+7 tl+2 tin+2 | Mười hai tuyến. Tuyến số 1 mang số hiệu chiếc xe của anh.
- Trả lại tiền xăng và tặng huy hiệu | tin+3 ld+3 | Anh ấy dùng tiền đó mua thêm một chiếc xe.
- Nhờ doanh nghiệp tài trợ | dn+2 ld+3 | Xe có quảng cáo bánh mì. Mùi cũng thế.

@gt_trucxe ht qs - inf>5 bo:gt
Xe tải nằm chờ ở trạm thu phí
Giá dầu tăng, mỗi chuyến hàng lỗ một ngày công. 5.000 xe tải nối đuôi trước trạm {P}, rau bắt đầu héo trên thùng.
- Miễn phí đường ba tháng cho xe hàng | bud-4 inf-5 ld+4 dn+3 | Rau đến chợ. Trạm thu phí nghe được tiếng chim.
- Trợ giá dầu cho vận tải | bud-6 inf-7 mt-2 dn+4 | Cây xăng đông trở lại trong một giờ.
- Điều cảnh sát giải tỏa | ld-6 inf+3 tin-3 | Đường thông. Các tài xế ở nhà.

@gt_trenray ht tt + bo:gt
Ga tàu chỉ có một hành khách
Ga nhỏ ở {P} lỗ nhiều năm. Mỗi ngày chỉ có một nữ sinh lên tàu lúc 7 giờ 4 phút. Em còn một năm nữa thì tốt nghiệp.
- Giữ ga đến ngày em ra trường | bud-1 tin+6 tr+4 all+1 | Hôm tốt nghiệp, trưởng ga thổi còi lâu hơn thường lệ.
- Đóng ga, có xe đưa đón riêng | bud+1 tin+1 | Bác tài xế đến đúng 7 giờ 4 phút.
- Mở lớp học và quán cà phê trong ga | bud-2 nd+4 gro+1~8 | Giờ có bảy hành khách, và một con mèo.

@gt_tunglai ht qs 0 t:congnghe bo:gt
Chiếc taxi không người lái nhường đường quá mức
Xe tự lái được thử ở {P}. Nó an toàn tuyệt đối và đã đứng chờ 50 phút trước một đàn vịt. Đường tắc sáu cây số.
- Cho chạy trên làn riêng | bud-4 gro+5~12 tr+3 ld-3 | Đàn vịt có lối đi riêng ở phía dưới.
- Dừng thử nghiệm | ld+5 gro-2 tr-2 | Các tài xế taxi mời nhau một bữa.
- Cho thử tiếp, hãng phải chịu mọi thiệt hại | gro+4~10 dn-2 tin+2 | Bản cập nhật tuần sau có thêm mục: vịt.

@ca_luadao an dt - bo:ca
Giọng nói của con trai bà
Một cụ bà ở {P} chuyển hết tiền tiết kiệm vì nghe đúng giọng con trai kêu cứu. Con trai bà đang ngủ. Máy đã bắt chước giọng anh.
- Buộc ngân hàng giữ lại giao dịch lạ 24 giờ | gi+7 tin+4 dn-2 | Tháng đầu tiên chặn được 9.000 cuộc chuyển tiền.
- Lập đội săn lừa đảo xuyên biên giới | bud-3 tin+3 world+1 gi+3 | Một tòa nhà sáng đèn ở rất xa vụt tắt.
- Chiếu phim cảnh báo mỗi tối | bud-1 gi+2 | Cụ bà là người dẫn chương trình. Rất nghiêm khắc.

@ca_camera an lt 0 t:dothi bo:ca
Mười triệu con mắt
Bộ phụ trách an ninh xin lắp máy nhận diện khuôn mặt khắp {P}. Thử nghiệm bắt được 40 kẻ trộm, và nhận nhầm một linh mục ba lần.
- Lắp toàn bộ | tl+4 tr-6 tin-3 bud-5 | Trộm giảm một nửa. Người ta bắt đầu đội mũ rộng vành.
- Chỉ dùng khi có lệnh của tòa | tin+4 tl+2 bud-2 | Vị linh mục được mời kiểm tra hệ thống.
- Không lắp, thêm cảnh sát khu vực | tin+3 tr+3 bud-4 | Anh cảnh sát mới thuộc tên cả khu phố sau một tháng.

@ca_chaynha an kh - t:dothi bo:ca
Khói ở tầng mười một
Chung cư ở {P} cháy lúc nửa đêm vì {C}. Thang cứu hỏa chỉ vươn tới tầng tám. Hàng xóm nối chăn thành dây.
C: ổ điện quá tải; tấm ốp rẻ tiền; xe điện sạc ở hành lang
- Kiểm tra mọi tòa nhà cao tầng | bud-5 tin+5 tl+4 dn-4 | 3.000 tòa nhà trượt. Danh sách dán ngay trước cửa.
- Mua thang cao và đồ bảo hộ | bud-4 tin+3 tl+3 | Lính cứu hỏa lần đầu có găng tay không thủng.
- Truy tố chủ đầu tư này | tin+3 dn-2 | Phiên tòa đông. Những tòa nhà khác vẫn như cũ.

@ca_bangnhom an qs - une>6 bo:ca
Những đứa trẻ canh góc phố
Băng nhóm ở {P} trả tiền cho trẻ 12 tuổi đứng canh. Lương một tuần bằng nửa tháng lương của cha mẹ các em.
- Truy quét mạnh | tl+4 ld-3 tr-5 bud-3 | Góc phố sạch. Những đứa khác đứng ở góc bên cạnh.
- Mở nhà thiếu niên đến nửa đêm | bud-4 tr+6 tin+3 une-1~8 | Có bóng rổ, cơm nóng và máy sấy quần áo.
- Đánh vào tiền của kẻ cầm đầu | thn-4 bud+2 tin+3 | Tài khoản bị khóa. Không ai được trả lương nữa.
-- 35 | tin-3 vc-3 | Hồ sơ bị rò rỉ trước một đêm.

@ca_choran an hg + bo:ca
Cảnh sát trả lại con vẹt
Đồn cảnh sát ở {P} nuôi một con vẹt đi lạc. Nó đọc rành rọt số điện thoại của chủ. Cả nước theo dõi cuộc đoàn tụ.
- Nhân dịp này mở ngày hội đồn mở cửa | tin+4 tr+3 bud-1 | Trẻ con được thử còi. Nhiều lần.
- Lập trang tìm đồ thất lạc toàn quốc | tin+4 tl+3 bud-1 | Vật được trả nhiều nhất: chiếc ô bên trái.
- Để anh em trong đồn tự vui | tin+2 | Con vẹt học thêm được mã liên lạc nội bộ.

@ca_bientruong an lt - bo:ca
Đoạn phim dài bốn mươi giây
Cảnh sát ở {P} đánh một người bán hàng rong. Người quay phim là một học sinh. Cấp trên nói đoạn phim bị cắt ghép.
- Đình chỉ, điều tra độc lập | tin+6 ld+4 qd-2 | Bản đầy đủ dài bốn phút. Nó còn tệ hơn.
- Bắt buộc đeo máy quay khi làm nhiệm vụ | bud-3 tin+5 thn-2 | Khiếu nại giảm một nửa. Ở cả hai phía.
- Đứng về phía lực lượng | qd+4 tin-8 tr-6 | Em học sinh chuyển trường. Đoạn phim thì ở lại.

@ca_nhakho an ch + bo:ca
Kho tang vật đầy xe đạp
Các đồn cảnh sát giữ 120.000 chiếc xe đạp không ai nhận. Một trung sĩ ở {P} xin sửa lại để tặng học sinh.
- Đồng ý, làm toàn quốc | tr+6 nd+3 tin+3 | Chuông xe kêu inh ỏi trên con đường đất.
- Bán đấu giá, gây quỹ an sinh | bud+2 ld+2 | Một nhà sưu tầm mua hết những chiếc màu đỏ.
- Cho thuê giá rẻ trong thành phố | tl+3 mt+3 bud-1 | Mỗi xe có một mẩu giấy: "Từng bị trộm, xin nhẹ tay".

@ca_matuy yt dt - bo:ca
Viên kẹo màu cầu vồng
Bốn học sinh ở {P} nhập viện vì một loại kẹo lạ. Nó được giao tận nơi, gói quà, có thiệp viết tay.
- Cảnh báo cả nước ngay trong đêm | tin+5 tl+3 tr-1 | Phụ huynh lục cặp sách. Người ta tìm thấy thêm 600 viên.
- Âm thầm lần theo người giao hàng | thn-2 tin+3 | Đường dây bị phá sau mười một ngày.
-- 35 | tin-7 tr-5 | Thêm hai em nhập viện trước khi họ kịp hành động.
- Phạt thật nặng người sử dụng | tl+2 tr-6 | Các em không dám gọi cấp cứu nữa.

@ca_baove an nh 0 y>1 bo:ca
Đội cận vệ và chiếc xe đạp của {A}
{A} muốn đạp xe đi làm mỗi sáng thứ Sáu. Đội cận vệ trình bản đánh giá rủi ro dày 90 trang, có hình minh họa.
- Vẫn đạp xe | all+3 tin+2 vc-2 | Một em bé vượt lên trước {A}, và kể chuyện đó suốt đời.
-- 15 | tin+2 vc-5 qd-2 | {A} ngã ở khúc cua. Cánh tay bó bột xuất hiện trên mọi trang báo.
- Đi tàu điện thay thế | tl+3 tin+2 | Không ai nhường ghế. {A} coi đó là tín hiệu tốt.
- Nghe lời đội cận vệ | qd+2 tl-1 | Chiếc xe đạp được gắn vào tường phòng làm việc.

@tl_setdanh mt kh - bo:tl
Cơn mưa của cả một năm
Trong chín giờ, {P} nhận lượng mưa của mười hai tháng. Nước dâng nhanh hơn tin nhắn cảnh báo. 2.000 người ở trên mái nhà.
- Huy động mọi thuyền, kể cả của dân | bud-5 tin+6 nd+3 qd+2 | Chiếc thuyền thiên nga ở công viên cứu được 60 người.
- Điều trực thăng quân đội | bud-7 qd+4 tin+4 | Phi công bay mười chín tiếng. Họ thay nhau uống cà phê.
- Chờ đánh giá đầy đủ tình hình | tin-9 nd-6 all-2 | Bản đánh giá xong lúc nước đã rút.

@tl_canhbao mt dt - bo:tl
Còi báo động kêu nhầm
Lúc 8 giờ 7 phút, mọi điện thoại ở {P} báo: "Thảm họa sắp tới. Không phải diễn tập." 38 phút sau mới có tin đính chính. Một người bấm nhầm nút.
- Nhận lỗi, làm lại toàn bộ hệ thống | bud-4 tin+4 | Nút mới nằm dưới nắp kính và cần hai chìa khóa.
- Đuổi việc người bấm nút | tin-2 ld-1 | Hai nút vẫn nằm cạnh nhau, cùng một màu.
- Coi như buổi diễn tập, công bố bài học | tin+2 gi-2 tl+1 | Hóa ra chỉ một phần ba số hầm trú ẩn có chìa khóa.

@tl_dapnut mt kh - #cat_baotri bo:tl
Vết nứt trên thân đập
Đập nước phía trên {P} rò rỉ. Kỹ sư từng xin tiền sửa ba năm liền. 70.000 người sống ở hạ lưu, phần lớn đang ngủ.
- Sơ tán ngay | bud-6 tin+6 nd+2 | Con đập đứng vững. Không ai than phiền vì bị gọi dậy.
- Xả nước khẩn cấp, ngập ruộng để cứu đập | bud-4 nd-7 tin+3 mt-3 | Lúa mất trắng. Thị trấn còn nguyên.
- Vá tạm và theo dõi | bud-2 | Miếng vá giữ được. Kỹ sư vẫn ngủ trong xe cạnh đập.
-- 40 | bud-12 nd-12 tin-12 all-4 | Đập vỡ lúc bình minh. Danh sách dài ba trang.

@tl_baotri ns qs 0 bo:tl
Khoản tiền cho những thứ chưa hỏng
Cơ quan ứng phó khẩn cấp xin tiền sửa đê, đập và máy bơm. "Chưa có gì hỏng cả", bộ phụ trách ngân sách nhận xét.
- Duyệt đủ | bud-6 tin+2 nd+3 | Không có gì xảy ra. Đó chính là kết quả.
- Duyệt một nửa, ưu tiên nơi đông dân | bud-3 tin+1 nd-2 | Danh sách những nơi còn lại được cất vào ngăn kéo.
- Gác lại sang năm | bud+3 #cat_baotri | Kỹ sư trưởng gửi đơn lần nữa, kèm ảnh chụp.

@tl_tinhnguyen xh ch + bo:tl
Hai nghìn người xếp hàng xin giúp
Sau trận lũ nhỏ ở {P}, người tình nguyện đến đông hơn người bị nạn. Họ mang theo 40 tấn quần áo mùa đông. Đang là mùa hè.
- Lập lực lượng tình nguyện được huấn luyện | bud-2 tin+5 tr+4 | Khóa đầu tiên dạy cách nói: "Bác cần gì ạ?"
- Đăng danh sách thứ đang thiếu, cập nhật từng giờ | tin+4 nd+3 | Xẻng, bỉm, sạc điện thoại. Không có áo len.
- Cảm ơn và mời mọi người về | tin-1 | Áo len được chuyển đến vùng núi vào tháng mười hai.

@tl_satlo mt lt - t:dongdat bo:tl
Ngôi làng dưới sườn núi đang trượt
Sườn núi phía trên {P} trượt hai phân mỗi tuần. 340 hộ không chịu rời: mồ mả tổ tiên ở đó, và núi vẫn trượt từ thời ông nội họ.
- Dời cả làng, cả nghĩa trang, giữ nguyên tên đường | bud-8 nd+5 tin+5 | Nhà ai vẫn cạnh nhà nấy. Con chó lạc đường ba hôm.
- Cưỡng chế di dời | bud-4 nd-6 tin-2 gi-3 | Núi đổ vào đêm thứ 19. Làng trống. Không ai cảm ơn.
- Lắp cảm biến và còi, để dân tự chọn | bud-2 nd+2 | Một nửa số nhà để sẵn túi đồ cạnh cửa.
-- 35 | bud-5 nd-8 tin-8 | Còi kêu bốn phút trước. Bốn phút là không đủ.

@tl_nangnong yt kh - t:nong bo:tl
Bốn mươi bảy độ trong bóng râm
Nhựa đường ở {P} chảy dính dép. Thợ xây gục trên giàn giáo, bệnh viện hết nước đá. Dự báo còn mười ngày nữa.
- Cấm làm việc ngoài trời từ 11 giờ đến 16 giờ | ld+6 gi+3 dn-4 gro-2 | Công trường im lặng giữa trưa, sáng đèn ban đêm.
- Mở trường học và siêu thị làm nơi tránh nóng | bud-3 gi+6 tin+4 | Các cụ chơi cờ giữa quầy sữa chua.
- Phát nước và lời khuyên | bud-1 gi-5 ld-3 | Lời khuyên: hãy ở nơi mát. Câu hỏi: ở đâu?

@tl_diemtuyet mt kh - t:lanh bo:tl
Ba nghìn chiếc xe dưới tuyết
Bão tuyết chặn cao tốc gần {P}. 3.000 xe mắc kẹt qua đêm. Một xe chở bánh mở thùng, chia hết hàng cho mọi người.
- Đưa xe ủi quân đội vào | bud-3 qd+3 tin+4 | Con đường thông lúc 5 giờ sáng. Có hai em bé ra đời.
- Nhờ dân dọc đường mở cửa nhà | tin+5 nd+3 all+1 | Có nhà đón 31 người. Họ vẫn gửi thiệp mỗi năm.
- Chờ tuyết ngừng | tin-7 tl-5 | Tuyết ngừng vào chiều hôm sau.

@tl_giadinhcho mt ch + t:dongdat bo:tl
Chú chó cứu hộ nghỉ hưu
Sau 11 năm và 63 người được tìm thấy, chú chó cứu hộ già nhất nước về hưu ở {P}. Người huấn luyện không đủ tiền thuốc cho nó.
- Lập chế độ hưu cho động vật phục vụ | bud-1 tin+4 tr+4 all+1 | Chú ta nhận lương bằng khúc xương. Đúng hạn.
- Mở trung tâm huấn luyện mới | bud-3 tin+3 qd+2 nd+2 | Khóa đầu có 40 chú chó con, và rất nhiều đôi giày hỏng.
- Trao huân chương | tin+2 tr+2 | Chú ta nhai dải ruy băng ngay trên sân khấu.

@qp_thukhat an tt - bo:qp
Lá thư từ trạm gác xa nhất
Một binh nhì ở {P} viết cho {A}: cả đội ăn mì gói 40 ngày, và trưởng trạm thì có tủ rượu mới.
- Kiểm tra bếp ăn toàn quân, không báo trước | qd+6 thn-3 tin+3 | Tủ rượu được tìm thấy. Nó có khóa vân tay.
- Trả lời thư và gửi thực phẩm | qd+4 bud-1 | Lá thư của {A} được dán trong nhà bếp.
- Chuyển cho cấp chỉ huy xử lý | qd-6 tin-3 | Cấp chỉ huy xử lý người viết thư.

@qp_tuongve an nh - qd>45 bo:qp
Vị tướng không chịu nghỉ hưu
Ông đã 68 tuổi, được lính yêu quý, và vừa trả lời phỏng vấn rằng đất nước cần "một bàn tay vững". Hạn nghỉ là thứ Hai.
- Cho nghỉ đúng hạn, lễ tiễn long trọng | qd-4 tin+4 vc+3 | Ông chào lần cuối rất lâu. Mọi người đều nín thở.
- Gia hạn hai năm | qd+5 tin-4 vc-5 | Ông cảm ơn. Văn phòng ông bắt đầu đông khách.
- Cử làm đại sứ ở một nước đẹp | qd-1 vc-3 world+1 | Ông gửi về tấm ảnh câu cá. Nét mặt khó đoán.

@qp_drone an ch + t:congnghe bo:qp
Máy bay giấy của trung úy
Một nữ trung úy ở {P} làm máy bay không người lái bằng bìa cứng. Giá bằng một phần trăm hàng nhập, và bay xa hơn.
- Lập xưởng, giao cho trung úy phụ trách | bud-3 qd+5 gro+3~10 tr+3 | Văn phòng của trung úy đầy hộp các tông.
- Dùng cho cứu hộ và đo đạc | nd+4 tin+3 qd+2 bud-1 | Nó thả thuốc xuống một bản bị lũ cô lập.
- Giữ hợp đồng nhập khẩu đã ký | dn+3 qd-4 thn+3 | Hàng nhập đến nơi, trong những thùng các tông rất tốt.

@qp_bommin an dt - bo:qp
Cái chậu hoa bằng sắt
Một gia đình ở {P} dùng quả đạn cũ làm chậu trồng hoa suốt 30 năm. Chuyên gia vừa xem ảnh đã gọi sơ tán cả phố.
- Rà phá toàn vùng | bud-5 nd+5 tin+4 | Đội rà phá tìm thấy thêm 212 chiếc. Cây hoa được cứu.
- Trả tiền cho người báo tin | bud-2 nd+4 tin+3 | Điện thoại reo cả ngày. Có người mang đến tận nơi, rất đáng sợ.
- Phát tờ rơi | nd-3 tin-2 | Tờ rơi được dùng để gói hạt giống.

@qp_nusi an lp 0 bo:qp
Phi công giỏi nhất khóa
Người đứng đầu khóa bay là một phụ nữ. Quy định cũ không cho cô lái máy bay chiến đấu. Nó được viết năm chưa có máy bay phản lực.
- Bỏ quy định cũ | tin+4 tr+5 qd-2 gi-1 | Chuyến đầu tiên, cô hạ cánh êm hơn cả thầy dạy.
- Thử nghiệm một năm | tr+2 tin+1 | Một năm sau, báo cáo chỉ có một dòng: "Nên làm từ lâu".
- Giữ quy định | qd+2 tr-6 tin-3 | Cô chuyển sang lái máy bay chở khách. Khách rất hài lòng.

@qp_kholuong an dt - thn>35 bo:qp
Tiểu đoàn ma
Kiểm toán phát hiện một tiểu đoàn 500 người ở {P} nhận lương đủ mười năm. Không ai từng gặp họ. Họ cũng chưa từng xin nghỉ phép.
- Điểm danh toàn quân trong một ngày | thn-7 qd-4 bud+5 tin+4 | Cả nước có thêm 3.000 chiếc giường trống.
- Cho một tháng để tự sửa sổ sách | bud+2 thn-2 qd+1 tin-3 | Tiểu đoàn ma giải ngũ trong im lặng.
- Giữ kín vì an ninh | thn+4 tin-5 qd+3 | Tiểu đoàn được thăng hạng.

@qp_cauhang an ch + bo:qp
Đơn vị công binh xây cầu cho trẻ đi học
Lính công binh ở {P} thấy học sinh đu dây qua suối, bèn dựng cầu trong một đêm. Họ chưa xin phép ai.
- Giao thêm 200 cây cầu nữa | bud-4 nd+7 qd+5 tin+3 | Mỗi cây cầu có tên của đơn vị và tên của ngôi làng.
- Khen thưởng | qd+4 tin+2 | Phần thưởng được đổi thành sách vở.
- Nhắc nhở vì làm trái quy trình | qd-5 tin-3 nd-3 | Văn bản nhắc nhở dài hơn cây cầu.

@qp_tamly an lt - bo:qp
Những người không ngủ được
Cựu binh ở {P} mất vì tự sát nhiều hơn mất trên chiến trường. Đường dây tư vấn có hai nhân viên, làm giờ hành chính.
- Mở trung tâm chăm sóc, trực suốt đêm | bud-4 qd+6 tin+4 gi+2 | Cuộc gọi đầu tiên lúc 3 giờ 10. Có người nhấc máy.
- Nhờ cựu binh giúp cựu binh | bud-1 qd+5 tin+3 | Họ không hỏi nhiều. Họ đến ngồi cạnh.
- Tăng trợ cấp | bud-3 qd+3 | Tiền đến đúng hạn. Đêm vẫn dài.

@qp_daotao an cd 0 bo:qp
{A} thử nhảy dù
Binh chủng dù mời {A} nhảy thử trong lễ kỷ niệm. Bác sĩ nói không. Người viết diễn văn nói: xin đừng.
- Nhảy | qd+8 all+2 vc+2 | {A} đáp xuống một ruộng cải. Nông dân được đền bù.
-- 25 | qd+6 tin+1 vc-6 | {A} mắc trên cây 40 phút. Lính dù hát cho đỡ buồn.
- Gấp dù cùng lính mới | qd+5 tin+2 | Chiếc dù {A} gấp được kiểm tra lại. Hai lần.
- Ngồi trên khán đài | qd+1 | Ghế rất êm. Không ai nhớ bài diễn văn.

@nl_thocham ht qs 0 t:bien bo:nl
Một trăm cột gió trước bãi tắm
Trang trại điện gió ngoài khơi {P} đủ điện cho hai triệu nhà. Chủ khách sạn nói du khách đến để ngắm chân trời.
- Xây đúng kế hoạch | bud-6 mt+8 inf-4~14 dn-3 | Du khách đi thuyền ra xem cột gió.
- Lùi ra xa thêm mười cây số | bud-9 mt+7 inf-3~18 tin+2 | Chỉ ngày rất trong mới thấy, như hàng tăm trắng.
- Hủy dự án | mt-4 dn+4 tr-5 | Chân trời còn nguyên, phía sau là ống khói.

@nl_thoxang ht hg - bo:nl
Một đêm, cả nước đổ xăng
Tin đồn giá xăng tăng gấp đôi từ nửa đêm. Hàng xe ở {P} dài bốn cây số. Có người đổ xăng vào can, xô, và một bể cá.
- Lên truyền hình cam kết giữ giá một tháng | bud-4 tin+4 inf-3 | Hàng xe tan. Bể cá là vấn đề riêng.
- Giới hạn mỗi xe 20 lít | tl-3 inf-1 tin+1 | Mọi người quay lại lần hai bằng xe của vợ.
- Để giá tăng thật | bud+4 inf+7 ld-6 | Tin đồn hóa ra chỉ sai có hai tiếng.

@nl_thanmo ht lt - t:tainguyen bo:nl
Mỏ cuối cùng của thị trấn
Mỏ ở {P} lỗ và bẩn, nhưng nuôi cả thị trấn từ năm đời nay. Thợ trẻ nhất 19 tuổi, vừa thi đậu vào làm hôm qua.
- Đóng mỏ, trả lương đến khi học nghề mới xong | bud-7 mt+7 ld+3 une+1 | Lớp học lắp tua bin có mặt cả ba thế hệ một nhà.
- Đóng ngay | bud+2 mt+8 ld-9 une+4 nd-3 | Đèn mũ treo kín hàng rào trước cổng.
- Giữ mỏ thêm mười năm | bud-3 mt-6 ld+5 tr-4 | Cậu thợ 19 tuổi sẽ 29 khi câu hỏi này quay lại.

@nl_locap ht ch + bo:nl
Ngôi làng bán điện cho thành phố
Cả làng ở {P} chung tiền mua pin mặt trời. Năm nay họ thừa điện, và hóa đơn của thành phố gửi ngược về làng.
- Cho mọi xã làm theo, vay không lãi | bud-5 nd+7 mt+6 inf-3~10 | Máy kéo chạy điện. Quán cà phê cũng có tên mới: "Quán Vôn".
- Mua điện của họ theo giá tốt | nd+5 mt+3 bud-2 | Làng xây sân bóng có đèn, dĩ nhiên.
- Đánh phí nối lưới | bud+2 nd-6 mt-2 | Họ cắt dây, và vẫn sáng đèn.

@nl_hoadon ht qs - inf>4 bo:nl
Hóa đơn điện của ông lão
Ông lão ở {P} được báo phải trả tiền điện bằng sáu năm lương hưu. Công ty điện nói máy không sai. Nhà ông có một bóng đèn.
- Kiểm tra lại mọi công tơ thông minh | bud-2 tin+5 gi+4 ld+3 | 400.000 công tơ sai. Cái của ông lão đếm cả nhà bên.
- Giá ưu đãi cho hộ dùng ít | bud-4 ld+6 gi+5 inf-2 | Ông mua thêm một bóng đèn nữa.
- Xin lỗi riêng ông lão | tin-2 gi+1 | Hôm sau có 9.000 ông lão xếp hàng.

@nl_ongdan ht kh - bo:nl
Đường ống nổ trong đêm
Đường ống khí gần {P} nổ. Ngọn lửa cao bằng tòa nhà 20 tầng, thấy từ ba tỉnh. Nguyên nhân ban đầu: {C}.
C: ống quá tuổi dùng; một chiếc máy xúc đào nhầm; khoan trộm khí
- Cắt khí, sửa toàn tuyến | bud-5 inf+4 tin+4 tl-2 | Cả vùng nấu ăn bằng bếp điện mượn của nhau.
- Nối tạm, sửa dần | bud-2 inf+2 tin-1 | Các bà nội trợ vặn bếp rất chậm.
-- 30 | bud-6 tin-9 ld-5 | Ngọn lửa thứ hai thấy từ bốn tỉnh.
- Chuyển hẳn khu vực sang điện | bud-8 mt+5 inf+1 tl+2 | Đường ống cũ thành nhà của một gia đình chồn.

@nl_pin cn ch + t:congnghe bo:nl
Cục pin nhớ được mùa hè
Nhóm nghiên cứu ở {P} trữ được nhiệt mùa hè trong cát để sưởi mùa đông. Thiết bị trông như một cái lu. Nó là một cái lu.
- Xây thử cho cả một thị trấn | bud-4 mt+6 inf-4~12 gro+3~12 | Tháng giêng, người ta mặc áo mỏng trong thư viện.
- Bán bản quyền | bud+4 dn+3 gro+1 | Ba năm sau ta mua lại những cái lu, giá gấp bảy.
- Đợi thêm nghiên cứu | tr-2 | Nhóm nghiên cứu ấm áp, và buồn.

@nl_rosi ht nh - thn>30 bo:nl
Giám đốc điện lực và mỏ tiền ảo
Vùng {P} mất điện hằng đêm. Hóa ra dưới hầm công ty điện lực có 4.000 máy tính đào tiền ảo, chạy điện miễn phí.
- Bắt và thu máy cho trường học | thn-5 tin+5 tr+4 | Một nghìn phòng tin học có máy rất mạnh, và rất nóng.
- Cách chức, giữ kín số tiền | bud+3 tin-3 thn-1 | Số tiền vào ngân sách với tên gọi "thu khác".
- Cho nộp phạt rồi ở lại | bud+4 thn+4 tin-6 | Đèn sáng trở lại. Hầm thì khóa kỹ hơn.

@gd_giaovien gd kh - bo:gd
Ngày khai giảng thiếu 12.000 giáo viên
Một trường ở {P} để bác bảo vệ dạy toán. Bác dạy rất hay. Nhưng không phải trường nào cũng có bác bảo vệ như vậy.
- Tăng lương giáo viên 20% | bud-8 tl+4 tr+4 gro+4~24 | Lá đơn đầu tiên xin vào ngành là của bác bảo vệ.
- Mời người về hưu và sinh viên đứng lớp | bud-3 gi+3 tr+3 | Có lớp được bà nội của bạn lớp trưởng dạy văn.
- Ghép lớp, mỗi lớp 60 em | bud+1 tr-6 tl-4 | Ba em một bàn. Em ngồi giữa không viết được.

@gd_dienthoai gd lp 0 bo:gd
Chiếc hộp đựng điện thoại
Một trường ở {P} thu điện thoại từ sáng đến chiều. Điểm số tăng, đánh nhau giảm, và thư viện hết chỗ ngồi. Học sinh gọi đó là nhà tù.
- Áp dụng cả nước | tl+5 tr-5 gro+2~18 gi+2 | Giờ ra chơi ồn trở lại.
- Để từng trường bỏ phiếu, học sinh cũng được bầu | tr+4 tl+2 tin+3 | 61% học sinh chọn chiếc hộp. Không ai nhận là mình.
- Không can thiệp | tr+2 tl-3 | Thư viện vắng. Rất yên tĩnh.

@gd_benlop gd lt - bo:gd
Cô bé đứng ngoài cửa lớp
Em gái tám tuổi ở {P} đứng ngoài cửa sổ nghe giảng mỗi ngày, vì gia đình không có hộ khẩu. Em làm được cả bài tập về nhà.
- Mọi trẻ em đều được đi học, không cần giấy tờ | bud-4 ld+6 tin+5 gro+2~20 | Em có ghế ngồi. Em chọn cái cạnh cửa sổ.
- Mở lớp tình thương buổi tối | bud-1 ld+3 tin+1 | Lớp có 40 em, và một cô giáo chưa ăn tối.
- Giữ đúng quy định nhập học | ld-5 tin-5 | Trường lắp rèm cửa sổ.

@gd_vietbai gd qs - t:congnghe bo:gd
Ba trăm bài văn giống hệt nhau
Đề văn: "Tả bà của em". 300 học sinh ở {P} nộp cùng một bài, do máy viết. Trong bài, bà có mùi oải hương.
- Thi bằng giấy và thi vấn đáp | tr-2 tl+4 tin+2 bud-2 | Có em kể về bà mình suốt 20 phút. Giám khảo quên chấm.
- Dạy cách dùng máy cho đúng | bud-3 tr+5 gro+3~16 | Đề mới: "Máy viết sai điều gì về bà của em?"
- Cấm hoàn toàn | tr-5 gi+3 | Sang tuần, bà có mùi hoa nhài.

@gd_truongvung gd qs - t:gia bo:gd
Trường học có một học sinh và chín thầy cô
Trường ở {P} còn đúng một học sinh lớp sáu. Giờ thể dục em đá bóng với thầy hiệu trưởng. Thầy luôn thua.
- Giữ trường, mở cửa cho người lớn học | bud-2 gi+6 nd+4 tin+3 | Lớp của em giờ có thêm tám bạn học, trung bình 70 tuổi.
- Đưa em sang trường lớn bằng xe riêng | bud+1 tr+2 nd-3 | Ngày đầu tiên em có 34 bạn. Thầy hiệu trưởng giữ quả bóng.
- Trợ cấp gia đình trẻ chuyển về đây | bud-5 nd+5 tr+3 gro+2~18 | Ba gia đình đến. Sân trường có tiếng cãi nhau đầu tiên.

@gd_thaydongphuc gd hg + bo:gd
Thầy giáo mặc váy đi dạy
Một nam sinh ở {P} bị cười vì mặc váy. Hôm sau thầy giáo mặc váy đến lớp. Hôm sau nữa là cả phòng giáo viên.
- Công khai ủng hộ thầy | tr+6 gi-4 tin+2 | {A} nhận được một chiếc váy qua bưu điện. Đúng cỡ.
- Để trường tự quyết đồng phục | tr+2 tl+1 | Trường họp. Biên bản ghi: "Mặc gì thì mặc, đừng đi muộn".
- Yêu cầu theo đúng quy định | gi+4 tr-6 | Thầy mặc quần. Học sinh cả lớp mặc váy.

@gd_nganhhot gd lp 0 bo:gd
Không còn ai thi vào khoa Sử
Khoa Sử lâu đời nhất ở {P} năm nay có hai thí sinh. Khoa Quản trị có 40.000. Hiệu trưởng hỏi có nên đóng cửa.
- Miễn học phí các ngành cơ bản | bud-3 tr+3 gi+3 tin+2 | Hai thí sinh thành 300. Một em viết về chính khoa Sử.
- Gộp vào các khoa khác | bud+2 gi-3 tr-1 | Sinh viên quản trị học về những đế chế sụp đổ. Rất chăm.
- Để thị trường quyết định | bud+1 dn+2 tin-2 | Tấm bảng tên khoa được đưa vào bảo tàng.

@gd_bepan gd dt - bo:gd
Con sâu trong khay cơm
Bữa trưa ở trường {P} có sâu. Nhà thầu nói sâu chứng tỏ rau sạch. Nhà thầu là em rể của giám đốc sở.
- Để phụ huynh luân phiên kiểm tra bếp | tl+5 tin+4 thn-3 | Một bà mẹ là đầu bếp nhà hàng. Thực đơn đổi hẳn.
- Nhà nước tự nấu | bud-5 tr+5 ld+3 tin+2 | Món được chọn nhiều nhất vẫn là trứng.
- Phạt nhà thầu, giữ hợp đồng | tin-4 tl-4 thn+2 | Rau tuần sau rất sạch. Không có rau.

@nn_chauchau kt kh - t:nongnghiep bo:nn
Đám mây có tiếng nhai
Một đám mây châu chấu dài 30 cây số đang bay về {P}. Trong một ngày nó ăn phần lương thực của 35.000 người.
- Phun thuốc diện rộng | bud-4 nd+5 mt-8 inf-2 | Châu chấu chết. Ong cũng chết.
- Thả 100.000 con vịt | bud-2 nd+5 mt+3 tr+2 | Đàn vịt hành quân qua cánh đồng, đội ngũ chỉnh tề.
-- 35 | nd-7 inf+5 | Vịt no trước khi châu chấu hết.
- Mua lúa của dân ngay trước khi mất | bud-6 nd+4 inf+3 | Máy gặt chạy đua với một đám mây.

@nn_thuonglai kt dt - t:nongnghiep bo:nn
Cà chua giá một xu, siêu thị giá ba mươi
Nông dân ở {P} đổ cà chua ra đường. Cách đó 60 cây số, một quả cà chua đắt gấp ba mươi lần. Ở giữa có sáu người trung gian.
- Mở chợ bán thẳng ở các thành phố | bud-3 nd+6 ld+4 inf-4 dn-3 | Người mua được trả giá với chính người trồng.
- Giá sàn cho nông sản chính | bud-4 nd+7 inf+3 | Không ai đổ cà chua nữa. Kho của nhà nước thì đầy.
- Thương lượng với chuỗi siêu thị | nd+2 dn+1 inf-1 | Nhãn mới: "Công bằng". Giá thêm hai xu.

@nn_datbo kt hg - t:gia bo:nn
Cánh đồng không người cấy
Ở {P}, nông dân trẻ nhất 61 tuổi. Cỏ mọc trên một phần ba số ruộng. Thanh niên về quê chỉ để chụp ảnh.
- Cho người trẻ thuê đất giá một đồng | bud-3 tr+5 nd+4 gro+2~12 | Một cặp vợ chồng lập trình viên trồng củ cải. Củ cải hơi cong.
- Dồn ruộng cho máy móc lớn | gro+4~8 dn+4 nd-3 gi-3 | Một người trông cả thung lũng, qua màn hình.
- Trả lại đất cho rừng | mt+7 nd-2 gi-2 | Lợn rừng là chủ mới. Chúng cũng đào đất.

@nn_phanbon kt qs - inf>5 bo:nn
Phân bón đắt hơn lúa
Một bao phân ở {P} giờ đổi được hai bao lúa. Nông dân tính: không trồng thì lỗ ít hơn.
- Trợ giá một nửa | bud-5 nd+7 inf-4~5 | Xe chở phân đến đúng ngày mưa đầu mùa.
- Dạy làm phân hữu cơ | bud-2 nd+3 mt+5 inf+1 | Cả vùng có mùi của tương lai.
- Chờ giá tự hạ | nd-8 inf+6~6 | Giá phân hạ vào tháng bảy. Lúc đó đã hết mùa.

@nn_giongco kt ch + t:nongnghiep bo:nn
Hũ hạt giống của bà cố
Một hũ hạt lúa 80 năm tuổi nảy mầm ở {P}. Giống này chịu mặn, chịu hạn, và không ai còn nhớ tên. Một công ty đã gọi điện hỏi mua.
- Giữ làm tài sản chung, phát cho nông dân | nd+7 gro+3~12 dn-2 tin+2 | Họ đặt tên giống theo tên bà cố.
- Bán quyền cho công ty | bud+4 dn+4 nd-5 | Năm sau, nông dân mua lại giống của bà cố mình.
- Lập ngân hàng hạt giống quốc gia | bud-3 nd+4 mt+3 gi+2 | 6.000 hũ khác được gửi đến, kèm thư tay.

@nn_thitgia cn qs 0 t:congnghe bo:nn
Miếng thịt không có con bò
Một phòng thí nghiệm ở {P} nuôi được thịt trong bồn thép. Ăn thử mù, 7 trong 10 người chọn nó. Nông dân chăn nuôi đã nổ máy kéo.
- Cho bán, ghi nhãn rõ | gro+4~8 mt+4 tr+3 nd-5 | Nhãn ghi: "Chưa từng có ai kêu bò".
- Cấm, bảo vệ chăn nuôi | nd+7 tr-3 gro-2 | Phòng thí nghiệm chuyển sang nước khác. Món nướng ở lại.
- Cho bán và lập quỹ giúp nông dân chuyển nghề | bud-4 nd+1 mt+4 gro+3~10 | Một trang trại giờ nuôi cả hai loại.

@nn_ong kt lt - t:nongnghiep bo:nn
Mùa xuân im lặng ở vườn cây
Ong ở {P} chết hàng loạt. Nông dân trèo cây, thụ phấn cho từng bông hoa bằng cọ vẽ. Nghi phạm là loại thuốc trừ sâu bán chạy nhất.
- Cấm loại thuốc đó | mt+8 nd-3 dn-5 gro+2~10 | Hai mùa sau, vườn cây lại có tiếng vo ve.
- Cho thuê đàn ong lưu động | bud-3 nd+4 mt+2 | Xe tải chở ong đi khắp nước. Tài xế lái rất êm.
- Chờ nghiên cứu thêm | nd-4 mt-5 dn+3 | Cọ vẽ bán hết ở mọi cửa hàng.

@ca_lehoi an qs 0 t:dothi bo:ca
Nửa triệu người trên một con phố
Đêm hội ở {P} đông gấp ba dự tính. Con phố hẹp, có dốc, và người ta vẫn đang đổ tới. Sĩ quan trực gọi về: "Tôi thấy không ổn."
- Dừng hội ngay, mở mọi lối ra | tin+3 tr-4 dn-3 | Ai cũng bực. Ai cũng về đến nhà.
- Cho đi một chiều, đóng ga tàu gần nhất | tl+3 tr+2 bud-2 | Dòng người chảy chậm, như mật ong.
-- 20 | tin-6 tr-5 | Một hàng rào đổ. 40 người bị thương.
- Tin vào ban tổ chức | tr+3 dn+3 | Pháo hoa rất đẹp. Viên sĩ quan không xem.
-- 45 | tin-10 tr-9 all-3 | Con dốc, rồi im lặng. Cuộc gọi của viên sĩ quan được phát lại nhiều tuần.

@tl_bandocu mt lp 0 bo:tl
Bản đồ ngập làm giá nhà rơi
Cơ quan ứng phó vừa vẽ xong bản đồ: 400.000 căn nhà ở {P} nằm trong vùng sẽ ngập. Chủ nhà xin đừng công bố. Người sắp mua nhà thì chưa biết gì.
- Công bố toàn bộ | tin+6 tl-5 dn-3 | Giá nhà rơi trong một tuần. Không ai mua nhầm nữa.
- Công bố kèm quỹ nâng nền nhà | bud-6 tin+5 tl+2 | Cả khu phố cao thêm một mét. Con mèo mất ba ngày để quen.
- Giữ kín, nghiên cứu thêm | tl+2 dn+2 tin-2 | Bản đồ nằm trong ngăn kéo.
-- 40 | tin-9 tl-6 | Bản đồ bị lộ, đúng vào mùa mưa.
`);
})(typeof window !== 'undefined' ? window : globalThis);
