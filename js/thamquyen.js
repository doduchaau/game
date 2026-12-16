// Thẩm quyền: việc gì lên bàn người đứng đầu, việc gì các bộ tự xử lý. Kèm trọng tâm quốc gia và cải cách lớn.
(function (root) {
  const W = root.WLS = root.WLS || {};
  // Những tình huống thuộc thẩm quyền bộ. Không có tên ở đây và không ghi "cap:bo" thì là việc tầm quốc gia.
  W.BO_LEVEL = new Set(`
kt_khoinghiep kt_nhamaydong yt_quatai yt_suco yt_tamthan gd_vungxa gd_sachgiaokhoa gd_giaiquocte gd_banggia gd_trungnghe
xh_thiennguyen xh_giacodon ht_giaiphong ht_xongsom ht_nuocban mt_xathai mt_dongvat cn_dotpha ct_saula tp_oansai tp_anxa
an_tainan an_buonlau an_cuuho vh_chungket vh_disan vh_tuongdai vh_phim vh_ngonngu vh_nhacsi
tp_banhkem tp_thuake tp_luatsu tp_treem tp_tudothach tp_vuan_lanh tp_vuanlanh2 tp_nhaxuong
gt_oga gt_taixe gt_phalatau gt_bienbao gt_cauvuot gt_denkhuya gt_trenray gt_tunglai
ca_luadao ca_chaynha ca_bangnhom ca_choran ca_bientruong ca_nhakho ca_matuy ca_baove ca_lehoi
tl_tinhnguyen tl_satlo tl_diemtuyet tl_giadinhcho qp_thukhat qp_drone qp_bommin qp_nusi qp_cauhang qp_tamly qp_daotao
nl_locap nl_hoadon nl_pin nl_rosi gd_dienthoai gd_benlop gd_vietbai gd_truongvung gd_thaydongphuc gd_nganhhot gd_bepan nn_giongco nn_ong
ng_congdan ng_hocsinh ng_thanthien ng_khachdl ng_thucpham ng_tranh ng_thethao ng_racthai ng_kieubao ng_vesinhvutru ng_cuuho
vn_giaicuu vn_tet cn_songbang cn_langtrong cn_tra ru_tau ru_cotuong jp_tau jp_robot kr_nhacidol in_ngoisao in_giomua ph_karaoke sg_hangrong
au_thucung au_thochan nz_banlanh us_duongcao us_bandieu ca_gau ca_songngu mx_lehoi mx_ngo br_bongda ar_tamly cl_samac cl_daihep gb_mua fr_banhmi
tp_hopdong tp_dinhdanh tp_togiac tp_usb tp_nhatu tp_caicach gt_trucxe tl_canhbao tl_baotri tl_bandocu qp_kholuong nl_thocham nl_thanmo nl_ongdan
gd_giaovien gd_lode nn_thuonglai nn_datbo nn_phanbon nn_thitgia yt_thieuthuoc xh_nhapcu ht_doivon mt_khongkhi cn_luatmang cn_vetinh kt_hualai kt_thuongngan
ng_daisu ng_bien ng_bauban ng_doitac ng_tapchung vn_xemay kr_thidaihoc in_tauhoa id_nghindao ph_xakieu au_sanho nz_cuu ar_bo cl_daihep ke_tienmat
id2_dulichbien nz2_dongvatla cl2_songthansong jp2_xuatkhaunoidung
de_giayto de_tauhoa no_cahoi no_demtoi ke_maraton ke_voi za_nhachat za_cauvong`.trim().split(/\s+/));
  W.levelOf = s => s.cap || (W.BO_LEVEL.has(s.id) ? 'bo' : 'qg');

  // Trọng tâm quốc gia: các mảng được dồn lực, những mảng khác phải chờ
  W.FOCUS = {
    vieclam: ['Tăng trưởng và việc làm', ['kt', 'ld', 'kc'], 'Dồn người giỏi và tiền cho sản xuất, lao động, công nghệ.'],
    ongia: ['Giữ giá và giữ ngân khố', ['tc', 'nn', 'nl'], 'Ưu tiên tài chính, lương thực, năng lượng. Lá chắn trước lạm phát.'],
    dansinh: ['Dân sinh', ['yt', 'gd', 'dp'], 'Bệnh viện, trường học và nhà ở được quyết trước.'],
    trongsach: ['Nhà nước trong sạch', ['tt', 'tp', 'ca'], 'Thanh tra, tòa án và công an được đi đến cùng.'],
    quocphong: ['Quốc phòng và đối ngoại', ['qp', 'ng'], 'Giữ quân đội vững và cửa ngoài mở.'],
    tuonglai: ['Hạ tầng và khí hậu', ['gt', 'mt', 'tl'], 'Đường, lưới điện, đê điều và không khí cho thế hệ sau.'],
  };

  // Cải cách lớn: mỗi việc làm được một lần trong cả thời gian cầm quyền. kho = mức gây tranh cãi
  W.REFORMS = {
    huutri: { name: 'Cải cách hưu trí', role: 'ld', kho: 16, eff: 'bud+14~12 bud+16~30 gi-9 ld-6 tr+4', desc: 'Nâng dần tuổi nghỉ hưu để quỹ không cạn.' },
    thue: { name: 'Đơn giản hóa hệ thống thuế', role: 'tc', kho: 10, eff: 'bud+12~8 gro+7~14 thn-4 dn-4', desc: 'Ít loại thuế hơn, ít ngoại lệ hơn.' },
    congvu: { name: 'Tinh gọn bộ máy', role: 'tt', kho: 12, eff: 'bud+14~8 thn-8 une+3 tl-4 tin+3', desc: 'Gộp cơ quan, bớt tầng nấc, trả lương xứng đáng.' },
    tuphap: { name: 'Tòa án độc lập', role: 'tp', kho: 9, eff: 'tin+8 thn-7~8 qd-2 gro+3~18', desc: 'Thẩm phán không còn do chính phủ điều động.' },
    datdai: { name: 'Luật đất đai mới', role: 'dp', kho: 13, eff: 'nd+7 gro+8~14 thn-4 dn-5', desc: 'Giá đền bù minh bạch, sổ sách công khai.' },
    canhtranh: { name: 'Luật chống độc quyền', role: 'kt', kho: 11, eff: 'dn-7 inf-8~8 ld+3 gro+5~14 tin+3', desc: 'Tách những công ty quá lớn.' },
    laodong: { name: 'Bộ luật lao động mới', role: 'ld', kho: 10, eff: 'ld+9 tr+4 dn-6 gro-2', desc: 'Giờ làm, hợp đồng và quyền thương lượng.' },
    yte: { name: 'Bảo hiểm y tế toàn dân', role: 'yt', kho: 8, eff: 'bud-18 ld+7 gi+9 nd+6 tin+4', desc: 'Không ai phải bán nhà để chữa bệnh.' },
    giaoduc: { name: 'Đổi mới giáo dục quốc gia', role: 'gd', kho: 7, eff: 'bud-12 tr+7 tl+3 gro+12~36', desc: 'Kết quả đến sau khi bạn đã quên mình từng ký.' },
    khihau: { name: 'Luật trung hòa carbon', role: 'mt', kho: 12, eff: 'bud-9 mt+14~8 inf+3 inf-7~30 dn-4 tr+6 world+3', desc: 'Lộ trình bắt buộc cho điện, xe và nhà máy.' },
    phanquyen: { name: 'Phân quyền cho địa phương', role: 'dp', kho: 8, eff: 'nd+6 qh+5 tin+3 thn+3 gro+4~18', desc: 'Địa phương tự thu, tự chi, tự chịu trách nhiệm.' },
    quandoi: { name: 'Đặt quân đội dưới giám sát dân sự', role: 'qp', kho: 14, eff: 'qd-10 tin+6 thn-5 qd+16~14', desc: 'Nguy hiểm lúc đầu, an toàn về sau.' },
  };
})(typeof window !== 'undefined' ? window : globalThis);
