/* Ngân hàng câu hỏi: dữ liệu mẫu, kiểm tra, lưu trong trình duyệt */
(function (root) {
  const CTC = root.CTC, Q = CTC.questions = {};
  // Bộ mẫu cũ, giữ lại để nhận ra và thay bằng bộ mới
  const OLD = [
    ['Lịch sử', 'Chiến thắng Điện Biên Phủ diễn ra vào năm nào?', '1954', '1945', '1968', '1975'],
    ['Lịch sử', 'Ai đọc Tuyên ngôn Độc lập ngày 2/9/1945?', 'Hồ Chí Minh', 'Võ Nguyên Giáp', 'Phạm Văn Đồng', 'Trường Chinh'],
    ['Lịch sử', 'Ngô Quyền đánh tan quân Nam Hán trên sông nào?', 'Bạch Đằng', 'Hồng', 'Hương', 'Mã'],
    ['Lịch sử', 'Vị vua nào dời đô về Thăng Long năm 1010?', 'Lý Thái Tổ', 'Lê Lợi', 'Quang Trung', 'Trần Nhân Tông'],
    ['Khoa học', 'Hành tinh nào gần Mặt Trời nhất?', 'Sao Thủy', 'Sao Kim', 'Trái Đất', 'Sao Hỏa'],
    ['Khoa học', 'Ở áp suất thường, nước sôi ở bao nhiêu độ C?', '100', '80', '90', '120'],
    ['Khoa học', 'Ký hiệu hóa học của vàng là gì?', 'Au', 'Ag', 'Fe', 'Cu'],
    ['Khoa học', 'Cây xanh hút khí nào khi quang hợp?', 'CO₂', 'O₂', 'N₂', 'H₂'],
    ['Khoa học', 'Hành tinh nào lớn nhất hệ Mặt Trời?', 'Sao Mộc', 'Sao Thổ', 'Trái Đất', 'Sao Hải Vương'],
    ['Khoa học', 'Con vật nào là động vật có vú?', 'Cá heo', 'Cá mập', 'Cá ngừ', 'Cá chép'],
    ['Địa lý', 'Thủ đô của Nhật Bản là thành phố nào?', 'Tokyo', 'Osaka', 'Kyoto', 'Nagoya'],
    ['Địa lý', 'Đỉnh núi cao nhất Việt Nam là gì?', 'Fansipan', 'Bà Đen', 'Bạch Mã', 'Langbiang'],
    ['Địa lý', 'Đại dương nào rộng nhất?', 'Thái Bình Dương', 'Đại Tây Dương', 'Ấn Độ Dương', 'Bắc Băng Dương'],
    ['Địa lý', 'Vịnh Hạ Long thuộc tỉnh nào?', 'Quảng Ninh', 'Thanh Hóa', 'Nghệ An', 'Khánh Hòa'],
    ['Địa lý', 'Thủ đô của Pháp là thành phố nào?', 'Paris', 'Lyon', 'Marseille', 'Nice'],
    ['Văn học', 'Tác giả của Truyện Kiều là ai?', 'Nguyễn Du', 'Nguyễn Trãi', 'Hồ Xuân Hương', 'Nguyễn Khuyến'],
    ['Văn học', 'Chí Phèo là tác phẩm của ai?', 'Nam Cao', 'Ngô Tất Tố', 'Vũ Trọng Phụng', 'Tô Hoài'],
    ['Văn học', 'Ai viết Dế Mèn phiêu lưu ký?', 'Tô Hoài', 'Nam Cao', 'Xuân Diệu', 'Kim Lân'],
    ['Văn học', 'Romeo và Juliet là vở kịch của ai?', 'Shakespeare', 'Victor Hugo', 'Molière', 'Chekhov'],
    ['Thể thao', 'Mỗi đội bóng đá có bao nhiêu cầu thủ trên sân?', '11', '9', '10', '12'],
    ['Thể thao', 'Thế vận hội Mùa hè thường tổ chức mấy năm một lần?', '4', '2', '3', '5'],
    ['Thể thao', 'Mỗi đội bóng rổ có bao nhiêu người trên sân?', '5', '6', '7', '11'],
    ['Đời sống', 'Một năm nhuận có bao nhiêu ngày?', '366', '365', '364', '367'],
    ['Đời sống', 'Trộn màu xanh dương với màu vàng ra màu gì?', 'Xanh lá', 'Tím', 'Cam', 'Nâu'],
  ];
  [[12, 12], [7, 8], [15, 6], [9, 9], [25, 4], [13, 7], [11, 11], [18, 5], [6, 14], [16, 8]].forEach(([a, b]) =>
    OLD.push(['Toán học', `${a} × ${b} bằng bao nhiêu?`, a * b, a * b + 10, a * b - a, a * b + b]));
  [[45, 38], [125, 75], [64, 57], [99, 46], [250, 175], [83, 29]].forEach(([a, b]) =>
    OLD.push(['Toán học', `${a} + ${b} bằng bao nhiêu?`, a + b, a + b + 10, a + b - 10, a + b + 1]));
  [[90, 37], [120, 45], [200, 86], [71, 28], [300, 125], [64, 19], [150, 72], [88, 49], [500, 235], [102, 57]].forEach(([a, b]) =>
    OLD.push(['Toán học', `${a} − ${b} bằng bao nhiêu?`, a - b, a - b + 10, a - b - 10, a - b + 1]));
  [[96, 8], [144, 12], [81, 9], [125, 5], [84, 7], [132, 11], [72, 6], [150, 10], [91, 13], [64, 4]].forEach(([a, b]) =>
    OLD.push(['Toán học', `${a} : ${b} bằng bao nhiêu?`, a / b, a / b + 1, a / b - 1, a / b + 2]));
  [[12, 7], [15, 6], [13, 8], [14, 9], [25, 4], [18, 5], [16, 7], [11, 11], [35, 3], [22, 6]].forEach(([a, b]) =>
    OLD.push(['Toán học', `${a} × ${b} bằng bao nhiêu?`, a * b, a * b + 10, a * b - 6, a * b + 4]));
  [[128, 47], [256, 65], [75, 86], [149, 51], [330, 95], [67, 58], [212, 189], [48, 77], [405, 116], [93, 39]].forEach(([a, b]) =>
    OLD.push(['Toán học', `${a} + ${b} bằng bao nhiêu?`, a + b, a + b + 10, a + b - 10, a + b + 1]));
  // Bộ Happy Hour cũ, chỉ cần giữ câu hỏi để nhận ra
  ["Quốc gia nào có nhiều kim tự tháp hơn Ai Cập?",
    "Thị trấn Longyearbyen, nơi mặt trời không mọc suốt nhiều tuần mùa đông, thuộc quốc gia nào?",
    "Quốc gia nào có hình dạng gần giống chiếc ủng trên bản đồ?",
    "Ở quốc gia nào, trẻ em có thể gửi thư đến văn phòng ông già Noel tại Rovaniemi?",
    "Quốc gia nào có nhiều hồ tự nhiên nhất thế giới?",
    "Khi pha màu đỏ với màu vàng trong hội họa, ta thu được màu gì?",
    "Thủ đô của Australia là thành phố nào?",
    "Việt Nam có đường biên giới trên đất liền với bao nhiêu quốc gia?",
    "Hành tinh nào gần Mặt Trời nhất?",
    "Nước có công thức hóa học là gì?",
    "Cơ quan nào có chức năng bơm máu đi khắp cơ thể?",
    "Một năm thông thường có bao nhiêu tháng?",
    "Khí nào chiếm tỷ lệ lớn nhất trong không khí?",
    "Trong quá trình quang hợp, cây xanh hấp thụ khí nào?",
    "Kim loại nào ở thể lỏng trong điều kiện nhiệt độ phòng thông thường?",
    "Theo cách phân loại phổ biến, con người có bao nhiêu giác quan?",
    "Ai là người đọc bản Tuyên ngôn Độc lập ngày 2/9/1945?",
    "Ngày Quốc khánh Việt Nam là ngày nào?",
    "Vị vua nào dời đô từ Hoa Lư về Thăng Long?",
    "Tết Trung thu diễn ra vào ngày nào âm lịch?",
    "Ai là tác giả của Truyện Kiều?",
    "Bánh chưng thường gắn liền với dịp lễ nào?",
    "Sherlock Holmes là nhân vật nổi tiếng trong lĩnh vực nào?",
    "Nhạc cụ nào có 88 phím tiêu chuẩn?",
    "Giải thưởng Oscar nổi tiếng trong lĩnh vực nào?",
    "Google chủ yếu được sử dụng để làm gì?",
    "Quốc gia nào có tên nghi lễ đầy đủ của thủ đô dài nhất thế giới?",
    "Loài động vật nào nổi tiếng với khả năng mang thai và sinh con ở con đực?",
    "Nhân vật hoạt hình nào sống trong một quả dứa dưới đáy biển?",
    "Thác Niagara nằm giữa hai quốc gia nào?",
    "Hai nhân vật chính trong bộ phim Titanic có tên là gì?",
    "Nhóm nhạc nào thể hiện ca khúc “Happy New Year”?",
    "Trong môn cờ vua, quân cờ nào chỉ di chuyển theo đường chéo?",
    "Quốc gia nào nổi tiếng với lễ hội hoa tulip?",
    "Tour de France là giải đấu nổi tiếng của môn thể thao nào?",
    "Ai là người đầu tiên đặt chân lên Mặt Trăng?",
    "Bức tượng Nữ thần Tự do là món quà của quốc gia nào dành cho Hoa Kỳ?",
    "Ca khúc “My Heart Will Go On” gắn liền với bộ phim nào?",
    "Thương hiệu nào nổi tiếng với slogan “Just Do It”?",
    "Loại gia vị nào từng được sử dụng như một dạng tiền tệ trong lịch sử?",
    "Quốc gia nào có một thị trấn mà mặt trời không mọc trong nhiều tuần vào mùa đông?",
    "Ở quốc gia nào, trẻ em có thể gửi thư đến văn phòng ông già Noel?"].forEach(q => OLD.push(['', q]));
  // Bộ câu hỏi Tết: 4 mức từ dễ đến khó, mỗi mức 25 câu
  // [chủ đề, câu hỏi, 4 đáp án, vị trí đáp án đúng, giải thích hiện khi mở đáp án]
  const RAW = [[   // Dễ
      ["Phong tục", "Ông Công ông Táo cưỡi con gì về trời?", ["Hạc trắng", "Ngựa hồng", "Cá chép", "Rùa vàng"], 2, "Cá chép vượt vũ môn hóa rồng, nên được chọn làm “phương tiện” đưa ông Táo về trời."],
      ["Phong tục", "Nhà nhà cúng tiễn ông Táo vào ngày nào âm lịch?", ["15 tháng Chạp", "23 tháng Chạp", "30 tháng Chạp", "Mùng 1 tháng Giêng"], 1, "Ông Táo lên trời ngày 23 tháng Chạp rồi trở về vào đêm giao thừa."],
      ["Dân gian", "Ông Táo lên trời để làm gì?", ["Báo cáo chuyện bếp núc, gia đình", "Xin Ngọc Hoàng thưởng Tết", "Dự tiệc tất niên thiên đình", "Nghỉ phép thăm quê"], 0, "Ông Táo tâu với Ngọc Hoàng mọi chuyện tốt xấu trong nhà suốt một năm."],
      ["Phong tục", "Tháng Chạp là tháng thứ mấy của năm âm lịch?", ["Tháng 1", "Tháng 10", "Tháng 11", "Tháng 12"], 3, "Tháng Chạp là tháng cuối năm âm lịch, còn tháng đầu năm gọi là tháng Giêng."],
      ["Dân gian", "Điền tiếp: “Thịt mỡ, dưa hành, câu đối đỏ. Cây nêu, tràng pháo, …”", ["Giò lụa trắng", "Bánh chưng xanh", "Mứt gừng cay", "Rượu nếp thơm"], 1, "Hai câu này gom đủ sáu món không thể thiếu của Tết xưa."],
      ["Dân gian", "Trong sự tích Lang Liêu, chiếc bánh chưng hình vuông tượng trưng cho gì?", ["Đất", "Trời", "Núi", "Biển"], 0, "Người xưa quan niệm trời tròn đất vuông: bánh chưng là Đất, bánh giầy là Trời."],
      ["Phong tục", "Miền Bắc chuộng hoa đào. Miền Nam ngày Tết chuộng hoa gì nhất?", ["Hoa sữa", "Phượng đỏ", "Bằng lăng", "Mai vàng"], 3, "Mai vàng ưa nắng ấm, nở đúng dịp Tết phương Nam."],
      ["Con giáp", "Con giáp nào đứng đầu trong 12 con giáp?", ["Trâu", "Hổ", "Chuột", "Rồng"], 2, "Tương truyền chuột nhảy lên lưng trâu rồi phóng xuống về đích đầu tiên."],
      ["Con giáp", "Con giáp nào không có thật ngoài đời?", ["Rắn", "Dê", "Khỉ", "Rồng"], 3, "Rồng là linh vật tưởng tượng duy nhất trong 12 con giáp."],
      ["Con giáp", "Tết Nguyên đán 2027 mở đầu năm con gì?", ["Dê", "Ngựa", "Khỉ", "Gà"], 0, "Mùng 1 Tết rơi vào ngày 6/2/2027, mở đầu năm Đinh Mùi."],
      ["Ẩm thực", "Mâm ngũ quả miền Nam “cầu vừa đủ xài”. Chữ “vừa” là quả gì?", ["Dưa hấu", "Dứa", "Dừa", "Bưởi"], 2, "Mãng cầu, dừa, đu đủ, xoài. Người miền Nam đọc “dừa” nghe y như “vừa”."],
      ["Âm nhạc", "“Tết Tết Tết Tết đến rồi, Tết đến trong …” gì?", ["Nhà mọi người", "Tim mọi người", "Mơ mọi người", "Ví mọi người"], 1, "Đây là bài “Ngày Tết quê em” của nhạc sĩ Từ Huy."],
      ["Dân gian", "“Mùng 1 Tết cha, mùng 2 Tết mẹ, mùng 3 Tết …” ai?", ["Sếp", "Bạn", "Người yêu", "Thầy"], 3, "Tục ngữ nhắc nhớ ơn cha mẹ và thầy cô trong ba ngày Tết."],
      ["Phong tục", "Vì sao mùng 1 Tết người ta kiêng quét nhà?", ["Sợ quét mất tài lộc", "Sợ ông Táo thức giấc", "Sợ gãy chổi xui cả năm", "Sợ khách tưởng bị đuổi"], 0, "Người xưa tin Thần Tài có thể nằm lẫn trong rác, quét đi là mất lộc."],
      ["Phong tục", "Thời khắc chuyển từ năm cũ sang năm mới gọi là gì?", ["Tất niên", "Khai xuân", "Giao thừa", "Nguyên tiêu"], 2, "Đúng 0 giờ mùng 1 là lúc năm cũ bàn giao cho năm mới."],
      ["Phong tục", "Bữa tiệc cuối năm để chia tay năm cũ gọi là tiệc gì?", ["Tân niên", "Tất niên", "Tân gia", "Thôi nôi"], 1, "“Tất” là hết, “niên” là năm. Còn tiệc đầu năm mới gọi là tân niên."],
      ["Phong tục", "Người đầu tiên bước vào nhà trong năm mới gọi là gì?", ["Người gác cổng", "Người mở hàng", "Người khai bút", "Người xông đất"], 3, "Nhiều nhà chọn sẵn người hợp tuổi, vui tính tới xông đất lấy hên."],
      ["Trò chơi", "Con vật nào KHÔNG có trên bàn bầu cua?", ["Nai", "Gà", "Vịt", "Tôm"], 2, "Sáu hình trên bàn là bầu, cua, tôm, cá, gà, nai."],
      ["Truyền hình", "Chương trình hài nào gắn liền với tối giao thừa trên VTV?", ["Táo Quân", "Gala cười", "Thư giãn cuối tuần", "Ơn giời, cậu đây rồi!"], 0, "Tên đầy đủ là “Gặp nhau cuối năm”, phát sóng từ năm 2003."],
      ["Ẩm thực", "Món nào hay ăn kèm bánh chưng cho đỡ ngấy?", ["Chè đậu", "Dưa hành", "Sữa chua", "Mứt dừa"], 1, "Vị chua cay của dưa hành cân lại độ béo của nếp và thịt mỡ."],
      ["Dân gian", "Mai An Tiêm ra đảo hoang và trồng được quả gì, nay hay bày ngày Tết?", ["Thanh long", "Sầu riêng", "Dưa hấu", "Phật thủ"], 2, "Ông khắc tên lên dưa rồi thả trôi biển, nhờ vậy vua Hùng biết ông còn sống."],
      ["Đố mẹo", "Cây gì không rễ, không lá um tùm, mà Tết đến lại mọc giữa sân?", ["Cây quất", "Cây đào", "Cây mai", "Cây nêu"], 3, "Cây nêu là thân tre dựng trước nhà để xua đuổi tà ma."],
      ["Phong tục", "Điền chữ còn thiếu: “An khang … vượng”", ["Hưng", "Thịnh", "Phát", "Đại"], 1, "Câu chúc có nghĩa là bình yên, khỏe mạnh và ngày càng phát đạt."],
      ["Ẩm thực", "Nồi thịt kho trứng ngày Tết miền Nam thường kho với nước gì?", ["Nước dừa", "Nước mía", "Nước chè", "Nước cam"], 0, "Nước dừa cho vị ngọt thanh và màu cánh gián đẹp mắt."],
      ["Ẩm thực", "Món nem rán miền Bắc, vào miền Nam gọi là gì?", ["Gỏi cuốn", "Bò bía", "Nem nướng", "Chả giò"], 3, "Miền Trung còn có tên khác nữa là ram."],
    ], [   // Vừa
      ["Đố mẹo", "Tháng nào trong năm dương lịch có 28 ngày?", ["Chỉ tháng 2", "Tháng 2 năm nhuận", "Tháng nào cũng có", "Không tháng nào"], 2, "Tháng nào chẳng có ngày 28, chỉ là đa số có thêm vài ngày nữa."],
      ["Đố mẹo", "Mẹ của Xuân có 4 người con. Ba đứa tên Mai, Lan, Cúc. Đứa còn lại tên gì?", ["Trúc", "Đào", "Tết", "Xuân"], 3, "Đọc lại đi: “Mẹ của Xuân” mà."],
      ["Đố mẹo", "Nhà có 17 con dê, chạy mất hết chỉ trừ 9 con. Còn lại mấy con?", ["9 con", "8 con", "17 con", "Không còn con nào"], 0, "“Chỉ trừ 9 con” nghĩa là 9 con đó vẫn ở lại."],
      ["Đố mẹo", "Đêm 30 Tết ngẩng lên trời, trăng trông thế nào?", ["Tròn vành vạnh", "Gần như không thấy trăng", "Đúng nửa vầng", "Tròn và có màu đỏ"], 1, "Cuối tháng âm lịch là kỳ trăng non, nên mới có câu “tối như đêm ba mươi”."],
      ["Con giáp", "Việt Nam có năm con Mèo. Trung Quốc thay bằng con gì?", ["Cáo", "Sóc", "Thỏ", "Báo"], 2, "Cùng là năm Mão, Việt Nam lấy mèo còn Trung Quốc lấy thỏ."],
      ["Lịch sử", "Vị vua nào đại phá quân Thanh đúng dịp Tết Kỷ Dậu 1789?", ["Gia Long", "Lê Lợi", "Trần Nhân Tông", "Quang Trung"], 3, "Đại quân Tây Sơn hành quân thần tốc rồi thắng lớn ở Ngọc Hồi, Đống Đa."],
      ["Văn học", "“Mỗi năm hoa đào nở, lại thấy ông đồ già” là thơ của ai?", ["Nguyễn Bính", "Vũ Đình Liên", "Xuân Diệu", "Chế Lan Viên"], 1, "Bài thơ “Ông đồ” ra đời năm 1936, tiếc nuối một nét Tết xưa."],
      ["Âm nhạc", "Đen Vâu hát “Đi về nhà” cùng ai?", ["JustaTee", "Binz", "MIN", "Soobin"], 0, "Bản nhạc Tết này ra mắt tháng 12/2020."],
      ["Âm nhạc", "Ai mở màn loạt nhạc Tết “Đi để trở về” năm 2017?", ["Sơn Tùng M-TP", "Noo Phước Thịnh", "Trúc Nhân", "Soobin Hoàng Sơn"], 3, "Bài hát sau đó thành chuỗi nhạc Tết kéo dài nhiều năm."],
      ["Âm nhạc", "Tết về bị họ hàng hỏi chuyện cưới xin, Bích Phương có bài nào nói hộ?", ["Bùa yêu", "Gửi anh xa nhớ", "Bao giờ lấy chồng?", "Đi đu đưa đi"], 2, "Bài này ra mắt đầu năm 2016 và thành “quốc ca” của hội độc thân mỗi dịp Tết."],
      ["Tết thế giới", "Giao thừa, người Tây Ban Nha ăn 12 quả gì theo 12 tiếng chuông?", ["Dâu tây", "Nho", "Ô liu", "Anh đào"], 1, "Mỗi tiếng chuông một quả, ăn kịp hết 12 quả thì may mắn cả năm."],
      ["Tết thế giới", "Tết Songkran ở Thái Lan nổi tiếng với trò gì?", ["Té nước", "Ném cà chua", "Đấu bò", "Thi leo tháp"], 0, "Té nước để gột rửa xui xẻo, diễn ra vào giữa tháng 4."],
      ["Tết thế giới", "Đêm giao thừa, người Nhật ăn mì gì để cầu sống lâu?", ["Mì udon", "Mì soba", "Mì ramen", "Mì Ý"], 1, "Sợi soba dài tượng trưng cho sống thọ, lại dễ cắn đứt nên cũng là cắt bỏ xui xẻo năm cũ."],
      ["Tết thế giới", "Nước nào đã bỏ Tết âm lịch từ thế kỷ 19, nay chỉ ăn Tết ngày 1/1?", ["Hàn Quốc", "Trung Quốc", "Nhật Bản", "Singapore"], 2, "Nhật Bản chuyển sang dương lịch từ năm 1873, thời Minh Trị."],
      ["Tết thế giới", "Người Hàn Quốc ăn món gì ngày Tết thì được tính thêm một tuổi?", ["Canh bánh gạo", "Kim chi", "Gà hầm sâm", "Mì lạnh"], 0, "Món này tên là tteokguk. Hỏi khéo tuổi trẻ con Hàn: “Con ăn mấy bát canh bánh gạo rồi?”"],
      ["Tết thế giới", "Quả cầu ánh sáng ở Quảng trường Thời đại hạ xuống đêm 31/12. Đó là thành phố nào?", ["London", "Sydney", "Las Vegas", "New York"], 3, "Màn thả quả cầu ở Times Square có từ đêm giao thừa năm 1907."],
      ["Dân gian", "Theo truyền thuyết Trung Hoa, quái vật Niên sợ màu gì?", ["Đỏ", "Đen", "Trắng", "Xanh lá"], 0, "Niên sợ màu đỏ, ánh lửa và tiếng nổ, nên Tết mới treo đèn đỏ và đốt pháo."],
      ["Dân gian", "“Đầu năm mua muối, cuối năm mua …” gì?", ["Gạo", "Vàng", "Đường", "Vôi"], 3, "Muối mặn mà đem lại may mắn đầu năm. Vôi dùng quét nhà, xua tà lúc cuối năm."],
      ["Dân gian", "“Tháng Giêng là tháng ăn chơi, tháng Hai trồng đậu, tháng Ba trồng …” gì?", ["Khoai", "Ngô", "Cà", "Mía"], 2, "Ăn chơi một tháng thôi rồi phải ra đồng nhé cả nhà."],
      ["Phong tục", "Nhiều nhà miền Nam kiêng bày chuối ngày Tết vì nghe giống từ nào?", ["Chua chát", "Chúi nhủi", "Chậm chạp", "Chán chường"], 1, "Miền Bắc thì ngược lại, nải chuối xanh gần như bắt buộc phải có."],
      ["Phong tục", "Ngày vía Thần Tài, dân tình xếp hàng mua gì?", ["Muối", "Gạo", "Vàng", "Vé số"], 2, "Vía Thần Tài là mùng 10 tháng Giêng, tiệm vàng đông từ tờ mờ sáng."],
      ["Ẩm thực", "Bánh tét miền Nam thường gói bằng lá gì?", ["Lá dong", "Lá chuối", "Lá sen", "Lá bàng"], 1, "Lá dong dành cho bánh chưng miền Bắc."],
      ["Địa lý", "Làng đào Nhật Tân nổi tiếng nằm ở đâu?", ["Hà Nội", "Đà Lạt", "Huế", "Hải Phòng"], 0, "Tương truyền vua Quang Trung gửi cành đào Nhật Tân vào Phú Xuân báo tin thắng trận."],
      ["Địa lý", "Đường hoa Tết nổi tiếng nhất trung tâm Sài Gòn nằm trên đường nào?", ["Bùi Viện", "Lê Lợi", "Hai Bà Trưng", "Nguyễn Huệ"], 3, "Đường hoa Nguyễn Huệ mở cửa mỗi Tết từ năm 2004."],
      ["Truyền hình", "Trong Táo Quân, ai gắn liền với vai Ngọc Hoàng?", ["Chí Trung", "Quốc Khánh", "Quang Thắng", "Tự Long"], 1, "Nghệ sĩ Quốc Khánh ngồi ngai Ngọc Hoàng từ năm 2004."],
    ], [   // Khó
      ["Phong tục", "Chữ “Tết” là đọc trại từ chữ Hán Việt nào?", ["Tất", "Tế", "Tích", "Tiết"], 3, "“Tiết” chỉ các mốc thời tiết trong năm, như trong “tiết khí”."],
      ["Phong tục", "“Nguyên đán” nghĩa gốc là gì?", ["Tháng đầu tiên", "Buổi sáng đầu tiên", "Lời chúc đầu tiên", "Vị khách đầu tiên"], 1, "“Nguyên” là khởi đầu, “đán” là buổi sớm mai."],
      ["Dân gian", "Theo sự tích tiền mừng tuổi, đêm giao thừa con yêu quái hay làm gì trẻ đang ngủ?", ["Xoa đầu", "Giấu giày", "Cù chân", "Hát ru"], 0, "Trẻ bị xoa đầu sẽ giật mình khóc thét. Tiền gói giấy đỏ đặt bên gối sẽ xua nó đi."],
      ["Dân gian", "Trong sự tích ông Táo, bếp nhà mình có mấy ông, mấy bà?", ["1 ông 1 bà", "1 ông 2 bà", "2 ông 1 bà", "3 ông"], 2, "“Thế gian một vợ một chồng, chẳng như vua bếp hai ông một bà.”"],
      ["Lịch sử", "Việt Nam bắt đầu cấm đốt pháo nổ từ Tết năm nào?", ["1995", "1986", "1990", "2000"], 0, "Chỉ thị 406-TTg cấm pháo nổ có hiệu lực từ ngày 1/1/1995."],
      ["Toán vui", "10 người gặp nhau đầu năm, ai cũng bắt tay nhau đúng một lần. Có mấy cái bắt tay?", ["90", "50", "45", "100"], 2, "Mỗi người bắt tay 9 người khác, 10 × 9 rồi chia 2 vì mỗi cái bắt tay cần hai người."],
      ["Toán vui", "Bao lì xì và tấm thiệp giá 11.000đ. Thiệp đắt hơn bao 10.000đ. Bao lì xì giá mấy đồng?", ["1.000đ", "500đ", "100đ", "5.500đ"], 1, "Bao 500đ, thiệp 10.500đ, cộng lại 11.000đ. Nếu bao 1.000đ thì tổng thành 12.000đ."],
      ["Toán vui", "Cắt bánh chưng 3 nhát thẳng từ trên xuống, không dời miếng nào. Nhiều nhất được mấy miếng?", ["6", "8", "9", "7"], 3, "Ba nhát cắt nhau ở ba điểm khác nhau sẽ ra 7 miếng, dĩ nhiên miếng to miếng nhỏ."],
      ["Con giáp", "2027 là năm Đinh Mùi. Năm Đinh Mùi liền trước là năm nào?", ["2015", "1967", "1979", "1955"], 1, "Can chi lặp lại sau đúng 60 năm. Năm 2015 cũng con Dê nhưng là Ất Mùi."],
      ["Dân gian", "“Khôn ngoan đến cửa quan mới biết, giàu có … mới hay.” Điền gì?", ["Rằm tháng Giêng", "Mùng một Tết", "Ngày cưới con", "Ba mươi Tết"], 3, "Ngày cuối năm phải trả nợ và sắm sửa, ai dư dả là lộ ra liền."],
      ["Phong tục", "Theo tục xưa, cây nêu được hạ xuống vào ngày nào?", ["Mùng 7 tháng Giêng", "Mùng 1 tháng Giêng", "Mùng 2 tháng Giêng", "Rằm tháng Hai"], 0, "Lễ hạ nêu còn gọi là khai hạ, báo hiệu hết Tết."],
      ["Lễ hội", "Hội gò Đống Đa ở Hà Nội diễn ra vào ngày nào?", ["Mùng 1 Tết", "Mùng 8 Tết", "Mùng 5 Tết", "Rằm tháng Giêng"], 2, "Ngày này nhắc lại chiến thắng mùng 5 Tết Kỷ Dậu 1789."],
      ["Lễ hội", "Hội Lim ở Bắc Ninh, ngày 13 tháng Giêng, nổi tiếng với loại hát nào?", ["Ca trù", "Hát xoan", "Cải lương", "Quan họ"], 3, "Liền anh, liền chị hát đối đáp trên thuyền rồng và trên đồi Lim."],
      ["Lễ hội", "Chợ Viềng một năm chỉ họp một phiên đầu xuân. Người ta đến để làm gì?", ["Thi nấu cơm", "Mua may bán rủi", "Xin chữ ông đồ", "Chọi trâu"], 1, "Chợ họp đêm mùng 7 rạng mùng 8 tháng Giêng, mua bán ít ai mặc cả."],
      ["Lễ hội", "Ngày Thơ Việt Nam được tổ chức vào dịp nào?", ["Mùng 1 Tết", "Rằm tháng Tám", "Rằm tháng Giêng", "23 tháng Chạp"], 2, "Ngày này gắn với bài thơ “Nguyên tiêu” Bác Hồ viết đúng rằm tháng Giêng năm 1948."],
      ["Mỹ thuật", "Trong tranh Đông Hồ “Đám cưới chuột”, họ nhà chuột mang quà biếu con gì?", ["Mèo", "Hổ", "Rắn", "Chó"], 0, "Muốn cưới yên ổn, họ nhà chuột phải biếu chim, biếu cá cho mèo già."],
      ["Truyền hình", "Trong Táo Quân, ai thủ vai Bắc Đẩu?", ["Xuân Bắc", "Chí Trung", "Công Lý", "Quang Thắng"], 2, "Xuân Bắc là Nam Tào, đứng cạnh “cô Đẩu” Công Lý."],
      ["Âm nhạc", "“Rồi dặt dìu mùa xuân theo én về…” là nhạc của ai?", ["Trịnh Công Sơn", "Phạm Tuyên", "Trần Tiến", "Văn Cao"], 3, "Đó là câu mở đầu bài “Mùa xuân đầu tiên”, viết dịp Tết 1976."],
      ["Âm nhạc", "Bài “Ly rượu mừng” tiệc nào cũng hát là sáng tác của ai?", ["Phạm Duy", "Phạm Đình Chương", "Lam Phương", "Trần Thiện Thanh"], 1, "Bài hát ra đời đầu thập niên 1950, chúc từ người nông dân tới anh binh sĩ."],
      ["Tết thế giới", "Đêm giao thừa, người Đan Mạch ném gì vào cửa nhà bạn bè để chúc may mắn?", ["Bát đĩa cũ", "Trứng sống", "Bánh mì cứng", "Bóng tuyết"], 0, "Sáng ra trước cửa càng nhiều mảnh vỡ thì càng được nhiều người quý."],
      ["Tết thế giới", "Người Ý mặc đồ lót màu gì đêm giao thừa để lấy hên?", ["Trắng", "Đen", "Vàng", "Đỏ"], 3, "Màu đỏ được tin là đem lại may mắn và tình yêu trong năm mới."],
      ["Tết thế giới", "Đón năm mới ở biển Brazil, người ta nhảy qua mấy con sóng để cầu may?", ["3", "5", "7", "12"], 2, "Mỗi con sóng một điều ước, thường mặc đồ trắng để cầu bình an."],
      ["Tết thế giới", "Đêm giao thừa, chùa ở Nhật thỉnh bao nhiêu tiếng chuông?", ["108", "12", "99", "365"], 0, "Theo đạo Phật, 108 tiếng chuông xua đi 108 phiền não của con người."],
      ["Tết thế giới", "Nước nào đón năm mới dương lịch sớm nhất thế giới?", ["New Zealand", "Kiribati", "Nhật Bản", "Fiji"], 1, "Quần đảo Line của Kiribati theo múi giờ UTC+14, đón giao thừa trước Việt Nam 7 tiếng."],
      ["Tết thế giới", "“Auld Lang Syne”, bài hát lúc giao thừa ở phương Tây, bắt nguồn từ xứ nào?", ["Đức", "Mỹ", "Scotland", "Áo"], 2, "Lời bài hát do nhà thơ Scotland Robert Burns ghi lại năm 1788."],
    ], [   // Siêu khó
      ["Đố mẹo", "Hôm kia Tí còn 8 tuổi, sang năm Tí tròn 11. Vậy sinh nhật Tí là ngày nào?", ["1/1", "31/12", "30/12", "29/2"], 1, "Hôm nay là 1/1. Hôm qua Tí vừa tròn 9, cuối năm nay tròn 10, cuối năm sau tròn 11."],
      ["Toán vui", "Đồng hồ gõ 6 tiếng mất 5 giây. Đúng giao thừa gõ 12 tiếng thì mất mấy giây?", ["10 giây", "12 giây", "11 giây", "60 giây"], 2, "Chỉ tính khoảng nghỉ: 6 tiếng có 5 khoảng, 12 tiếng có 11 khoảng."],
      ["Toán vui", "Chơi bầu cua, đặt một ô Cua. Khả năng ra ít nhất một con cua trong 3 viên là khoảng?", ["42%", "50%", "33%", "17%"], 0, "Khả năng không ra con nào là (5/6)³, khoảng 58%. Vậy còn 42%, nhà cái luôn có lợi."],
      ["Lịch Tết", "Sau Tết 2024, phải đợi tới Tết năm nào mới lại có ngày 30 tháng Chạp?", ["2027", "2029", "2040", "2033"], 3, "Từ 2025 đến 2032, tháng Chạp năm nào cũng thiếu, chỉ có 29 ngày."],
      ["Lịch Tết", "Năm 1985, Tết Việt Nam đến sớm hơn Tết Trung Quốc bao lâu?", ["1 ngày", "1 tuần", "1 tháng", "3 ngày"], 2, "Do lệch múi giờ khi tính lịch, Việt Nam ăn Tết ngày 21/1 còn Trung Quốc tới 20/2."],
      ["Lịch Tết", "Tết Nguyên đán luôn rơi vào khoảng nào của dương lịch?", ["21/1 đến 21/2", "1/1 đến 31/1", "10/1 đến 10/2", "1/2 đến 10/3"], 0, "Vì có tháng nhuận nên Tết không bao giờ trôi ra khỏi khoảng này."],
      ["Lịch Tết", "Âm lịch cứ 19 năm thì có mấy năm nhuận?", ["4", "5", "9", "7"], 3, "Bảy tháng nhuận trong 19 năm giúp âm lịch theo kịp Mặt Trời."],
      ["Lịch sử", "Quang Trung cho quân ăn Tết sớm rồi hẹn mùng mấy vào Thăng Long ăn mừng?", ["Mùng 3", "Mùng 7", "Mùng 10", "Mùng 1"], 1, "Hẹn mùng 7 nhưng ngay mùng 5 ông đã vào thành, sớm hơn hai ngày."],
      ["Lịch sử", "Bài báo “Tết trồng cây” của Bác Hồ đăng trên báo Nhân Dân năm nào?", ["1959", "1946", "1954", "1968"], 0, "Bài đăng ngày 28/11/1959, mở đầu phong trào trồng cây mỗi dịp xuân."],
      ["Lịch sử", "Ai ban hành bộ lịch lấy 1/1 làm ngày đầu năm, dùng từ năm 45 trước Công nguyên?", ["Augustus", "Nero", "Julius Caesar", "Alexander Đại đế"], 2, "Lịch Julius được dùng suốt hơn 1.600 năm trước khi có lịch Gregory."],
      ["Dân gian", "Điền chữ: “Chiều ba mươi, nợ hỏi tít mù, co cẳng đạp thằng … ra cửa”", ["Nợ", "Bần", "Xui", "Quỷ"], 1, "Vế sau: “Sáng mồng một, rượu say túy lúy, giơ tay bồng ông Phúc vào nhà”. Bần là nghèo."],
      ["Văn học", "Câu đối Tết “…ních chặt lại kẻo ma vương đưa quỷ tới” tương truyền của ai?", ["Bà Huyện Thanh Quan", "Đoàn Thị Điểm", "Nguyễn Khuyến", "Hồ Xuân Hương"], 3, "Vế kia: “Sáng mồng một, lỏng then tạo hóa, mở toang ra cho thiếu nữ rước xuân vào”."],
      ["Văn học", "“Lẳng lặng mà nghe nó chúc nhau” là bài thơ giễu chuyện chúc Tết của ai?", ["Nguyễn Trãi", "Tú Xương", "Tản Đà", "Tố Hữu"], 1, "Trong bài “Năm mới chúc nhau”, Tú Xương giễu từ người chúc sống lâu tới kẻ chúc giàu sang."],
      ["Văn học", "Thanh Hải viết bài thơ “Mùa xuân nho nhỏ” trong hoàn cảnh nào?", ["Đang hành quân", "Ngày cưới con gái", "Du học xa nhà", "Nằm trên giường bệnh"], 3, "Ông viết tháng 11/1980, khoảng một tháng trước khi qua đời."],
      ["Âm nhạc", "“Xuân này con không về” ký tên Trịnh Lâm Ngân. Bút danh này ghép từ mấy nhạc sĩ?", ["3", "1", "2", "4"], 0, "Trần Trịnh, Lâm Đệ và Nhật Ngân góp mỗi người một chữ."],
      ["Mỹ thuật", "Giấy điệp in tranh Đông Hồ óng ánh là nhờ quét lên thứ gì?", ["Bột vàng", "Nhũ bạc", "Bột vỏ sò điệp", "Phấn hoa"], 2, "Vỏ điệp nghiền mịn trộn với hồ rồi quét lên giấy dó."],
      ["Khoa học", "Muốn pháo hoa nổ ra màu xanh lá, người ta thường dùng hợp chất của kim loại nào?", ["Natri", "Bari", "Stronti", "Canxi"], 1, "Natri cho màu vàng, stronti màu đỏ, canxi màu cam."],
      ["Khoa học", "Trong ngày 1/1, phi hành gia trên trạm ISS ngắm được khoảng mấy lần bình minh?", ["16", "1", "4", "100"], 0, "Trạm bay một vòng Trái Đất chỉ mất chừng 90 phút."],
      ["Lễ hội", "Chol Chnam Thmay là Tết cổ truyền của đồng bào nào?", ["Chăm", "Ê Đê", "Khmer", "Mông"], 2, "Tết của người Khmer Nam Bộ diễn ra vào giữa tháng 4 dương lịch."],
      ["Con giáp", "Ở Nhật Bản, năm Hợi không phải năm con lợn nhà mà là con gì?", ["Nhím", "Gấu", "Lửng chó", "Lợn rừng"], 3, "Người Nhật gọi là inoshishi, tượng trưng cho sự can đảm, lao thẳng tới trước."],
      ["Tết thế giới", "Vào Nyepi, năm mới của người Bali, có chuyện lạ gì?", ["Mọi người đổi nhà cho nhau", "Cả đảo đốt pháo suốt đêm", "Sân bay đóng cửa cả ngày", "Ai cũng phải mặc đồ đen"], 2, "Cả đảo im lặng 24 giờ: không ra đường, không bật đèn, không làm việc."],
      ["Tết thế giới", "Tsagaan Sar, tên Tết cổ truyền Mông Cổ, nghĩa là gì?", ["Tháng Trắng", "Ngựa Vàng", "Gió Lớn", "Cỏ Xanh"], 0, "Màu trắng gợi sự tinh khiết, và mùa sữa sắp trở lại khi xuân về."],
      ["Tết thế giới", "Nước nào dùng lịch 13 tháng và đón năm mới vào tháng 9?", ["Iran", "Ethiopia", "Ấn Độ", "Mông Cổ"], 1, "Mười hai tháng 30 ngày, cộng một tháng cuối năm chỉ có 5 hoặc 6 ngày."],
      ["Tết thế giới", "Nowruz, năm mới của người Ba Tư, bắt đầu đúng vào thời điểm nào?", ["Hạ chí", "Đông chí", "Thu phân", "Xuân phân"], 3, "Nowruz rơi vào khoảng 20 hoặc 21/3, nghĩa là “ngày mới”."],
      ["Tết thế giới", "Tháng 1 (January) đặt theo tên vị thần La Mã nào có hai khuôn mặt?", ["Janus", "Jupiter", "Juno", "Apollo"], 0, "Một mặt Janus nhìn về năm cũ, một mặt hướng tới năm mới."],
    ]];
  const TIME = [20, 20, 25, 30];   // số giây trả lời của từng mức
  Q.LEVELS = ['Dễ', 'Vừa', 'Khó', 'Siêu khó'];
  Q.sample = () => RAW.flatMap((rows, l) => rows.map(([category, question, answers, correctAnswer, note]) => ({ question, answers: answers.slice(), correctAnswer, timeLimit: TIME[l], category, level: l + 1, note }))).map((q, i) => ({ id: i + 1, ...q }));
  // Ngân hàng đã lưu từ bản cũ: bỏ câu mẫu cũ, giữ câu người dùng tự thêm, xếp sau bộ mới
  Q.upgrade = bank => { const old = new Set(OLD.map(r => r[1])), out = Q.sample(); for (const q of Array.isArray(bank) ? bank : []) if (!old.has(q.question)) out.push({ ...q, id: Q.nextId(out) }); return out; };

  Q.check = q => {
    if (!q || typeof q !== 'object') throw new Error('không phải một câu hỏi');
    const question = String(q.question ?? '').trim(), answers = Array.isArray(q.answers) ? q.answers.map(a => String(a ?? '').trim()) : [];
    if (!question) throw new Error('thiếu nội dung câu hỏi');
    if (answers.length !== 4 || answers.some(a => !a)) throw new Error('cần đủ 4 đáp án');
    if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) throw new Error('correctAnswer phải từ 0 đến 3');
    const timeLimit = q.timeLimit === undefined ? 20 : Number(q.timeLimit);
    if (!(timeLimit >= 5 && timeLimit <= 600)) throw new Error('thời gian phải từ 5 đến 600 giây');
    const level = q.level === undefined || q.level === null ? 0 : Number(q.level);
    if (![0, 1, 2, 3, 4].includes(level)) throw new Error('level phải từ 1 đến 4');
    return { id: q.id, question, answers, correctAnswer: q.correctAnswer, timeLimit, category: String(q.category ?? '').trim() || 'Chung', ...(level ? { level } : {}), ...(String(q.note ?? '').trim() ? { note: String(q.note).trim() } : {}) };
  };
  Q.nextId = bank => bank.reduce((m, q) => Math.max(m, Number(q.id) || 0), 0) + 1;
  // Trả về ngân hàng mới; một câu hỏng thì không nhập câu nào
  Q.merge = (bank, text, replace) => {
    let d; try { d = JSON.parse(text); } catch (e) { throw new Error('Đây không phải JSON hợp lệ.'); }
    if (!Array.isArray(d)) d = d && Array.isArray(d.questions) ? d.questions : [d];
    if (!d.length) throw new Error('Danh sách trống.');
    const out = replace ? [] : bank.slice();
    d.forEach((x, i) => {
      let q; try { q = Q.check(x); } catch (e) { throw new Error(`Câu thứ ${i + 1}: ${e.message}.`); }
      if (!Number.isInteger(q.id) || out.some(o => o.id === q.id)) q.id = Q.nextId(out);
      out.push(q);
    });
    return out;
  };
})(typeof window === 'undefined' ? globalThis : window);
