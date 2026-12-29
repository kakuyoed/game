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
  // Bộ câu hỏi Happy Hour: [chủ đề, câu hỏi, 4 đáp án, vị trí đáp án đúng, giải thích hiện khi mở đáp án]
  const RAW = [
    ["Địa lý", "Quốc gia nào có nhiều kim tự tháp hơn Ai Cập?", ["Mexico", "Sudan", "Peru", "Ethiopia"], 1, "Sudan có nhiều kim tự tháp cổ thuộc vương quốc Kush hơn Ai Cập."],
    ["Địa lý", "Thị trấn Longyearbyen, nơi mặt trời không mọc suốt nhiều tuần mùa đông, thuộc quốc gia nào?", ["Iceland", "Canada", "Na Uy", "Thụy Điển"], 2, "Tại Longyearbyen thuộc quần đảo Svalbard, hiện tượng đêm vùng cực khiến mặt trời không mọc trong một khoảng thời gian dài."],
    ["Địa lý", "Quốc gia nào có hình dạng gần giống chiếc ủng trên bản đồ?", ["Tây Ban Nha", "Hy Lạp", "Bồ Đào Nha", "Ý"], 3, "Hình dáng lãnh thổ nước Ý thường được ví như một chiếc ủng."],
    ["Địa lý", "Ở quốc gia nào, trẻ em có thể gửi thư đến văn phòng ông già Noel tại Rovaniemi?", ["Phần Lan", "Đan Mạch", "Thụy Sĩ", "Đức"], 0, "Văn phòng ông già Noel tại Rovaniemi tiếp nhận thư từ trẻ em trên khắp thế giới."],
    ["Địa lý", "Quốc gia nào có nhiều hồ tự nhiên nhất thế giới?", ["Nga", "Canada", "Mỹ", "Phần Lan"], 1, "Canada sở hữu số lượng hồ tự nhiên rất lớn, chiếm tỷ lệ đáng kể trong tổng số hồ trên thế giới."],
    ["Đời sống", "Khi pha màu đỏ với màu vàng trong hội họa, ta thu được màu gì?", ["Tím", "Xanh lá", "Cam", "Nâu"], 2, "Đây là kết quả khi pha hai màu đỏ và vàng."],
    ["Địa lý", "Thủ đô của Australia là thành phố nào?", ["Sydney", "Melbourne", "Brisbane", "Canberra"], 3, "Đây là thủ đô của Australia, không phải Sydney hay Melbourne."],
    ["Địa lý", "Việt Nam có đường biên giới trên đất liền với bao nhiêu quốc gia?", ["2", "3", "4", "5"], 1, "Bao gồm Trung Quốc, Lào và Campuchia."],
    ["Khoa học", "Hành tinh nào gần Mặt Trời nhất?", ["Sao Kim", "Sao Hỏa", "Sao Thủy", "Sao Mộc"], 2, "Đây là hành tinh nằm gần Mặt Trời nhất trong Hệ Mặt Trời."],
    ["Khoa học", "Nước có công thức hóa học là gì?", ["CO₂", "O₂", "NaCl", "H₂O"], 3, "Một phân tử nước gồm 2 nguyên tử hydro và 1 nguyên tử oxy."],
    ["Khoa học", "Cơ quan nào có chức năng bơm máu đi khắp cơ thể?", ["Tim", "Phổi", "Gan", "Thận"], 0, "Tim co bóp liên tục để đưa máu đến các cơ quan và mô trong cơ thể."],
    ["Đời sống", "Một năm thông thường có bao nhiêu tháng?", ["10 tháng", "11 tháng", "12 tháng", "13 tháng"], 2, "Một năm theo lịch Gregory có 12 tháng."],
    ["Khoa học", "Khí nào chiếm tỷ lệ lớn nhất trong không khí?", ["Oxy", "Nitơ", "Carbon dioxide", "Hydro"], 1, "Nitơ chiếm khoảng 78% thể tích không khí."],
    ["Khoa học", "Trong quá trình quang hợp, cây xanh hấp thụ khí nào?", ["Oxy", "Hydro", "Nitơ", "Carbon dioxide"], 3, "Cây sử dụng CO₂, nước và ánh sáng để tạo ra chất dinh dưỡng."],
    ["Khoa học", "Kim loại nào ở thể lỏng trong điều kiện nhiệt độ phòng thông thường?", ["Sắt", "Đồng", "Thủy ngân", "Nhôm"], 2, "Đây là kim loại có thể tồn tại ở thể lỏng trong điều kiện nhiệt độ phòng."],
    ["Khoa học", "Theo cách phân loại phổ biến, con người có bao nhiêu giác quan?", ["3", "4", "5", "6"], 2, "Bao gồm thị giác, thính giác, khứu giác, vị giác và xúc giác."],
    ["Lịch sử", "Ai là người đọc bản Tuyên ngôn Độc lập ngày 2/9/1945?", ["Võ Nguyên Giáp", "Phạm Văn Đồng", "Trường Chinh", "Chủ tịch Hồ Chí Minh"], 3, "Người đã đọc bản Tuyên ngôn tại Quảng trường Ba Đình, Hà Nội."],
    ["Lịch sử", "Ngày Quốc khánh Việt Nam là ngày nào?", ["30/4", "2/9", "19/5", "7/5"], 1, "Đây là ngày Chủ tịch Hồ Chí Minh tuyên bố thành lập nước Việt Nam Dân chủ Cộng hòa năm 1945."],
    ["Lịch sử", "Vị vua nào dời đô từ Hoa Lư về Thăng Long?", ["Lý Thái Tổ", "Lý Thánh Tông", "Trần Thái Tông", "Lê Đại Hành"], 0, "Năm 1010, vua ban Chiếu dời đô và chuyển kinh đô về Đại La, sau đổi tên thành Thăng Long."],
    ["Văn hóa", "Tết Trung thu diễn ra vào ngày nào âm lịch?", ["1/1", "5/5", "15/8", "10/10"], 2, "Đây là dịp trăng tròn, thường gắn với hoạt động rước đèn và phá cỗ."],
    ["Văn hóa", "Ai là tác giả của Truyện Kiều?", ["Hồ Xuân Hương", "Nguyễn Du", "Nguyễn Trãi", "Nguyễn Đình Chiểu"], 1, "Truyện Kiều là tác phẩm nổi tiếng được viết bằng thể thơ lục bát."],
    ["Văn hóa", "Bánh chưng thường gắn liền với dịp lễ nào?", ["Tết Trung thu", "Tết Đoan Ngọ", "Tết Hàn thực", "Tết Nguyên đán"], 3, "Bánh chưng là món ăn truyền thống gắn với ngày Tết của người Việt."],
    ["Văn hóa", "Sherlock Holmes là nhân vật nổi tiếng trong lĩnh vực nào?", ["Trinh thám", "Khoa học viễn tưởng", "Phiêu lưu", "Hài kịch"], 0, "Đây là nhân vật thám tử hư cấu do nhà văn Arthur Conan Doyle sáng tạo."],
    ["Giải trí", "Nhạc cụ nào có 88 phím tiêu chuẩn?", ["Organ", "Guitar", "Piano", "Violin"], 2, "Một cây đàn piano tiêu chuẩn thường có 88 phím, gồm phím trắng và phím đen."],
    ["Giải trí", "Giải thưởng Oscar nổi tiếng trong lĩnh vực nào?", ["Âm nhạc", "Điện ảnh", "Thể thao", "Văn học"], 1, "Đây là giải thưởng nhằm tôn vinh các thành tựu nổi bật trong ngành công nghiệp phim ảnh."],
    ["Đời sống", "Google chủ yếu được sử dụng để làm gì?", ["Chỉnh sửa video", "Thiết kế đồ họa", "Gửi thư điện tử", "Tìm kiếm thông tin"], 3, "Google là một trong những công cụ tìm kiếm phổ biến nhất trên Internet."],
    ["Địa lý", "Quốc gia nào có tên nghi lễ đầy đủ của thủ đô dài nhất thế giới?", ["Nhật Bản", "Thái Lan", "Ấn Độ", "Indonesia"], 1, "Tên nghi lễ đầy đủ của Bangkok rất dài, thường được ghi nhận trong sách kỷ lục Guinness."],
    ["Khoa học", "Loài động vật nào nổi tiếng với khả năng mang thai và sinh con ở con đực?", ["Cá voi", "Cá mập", "Cá ngựa", "Cá heo"], 2, "Cá ngựa đực mang trứng trong túi ấp cho đến khi con non ra đời."],
    ["Giải trí", "Nhân vật hoạt hình nào sống trong một quả dứa dưới đáy biển?", ["SpongeBob", "Patrick", "Doraemon", "Mickey Mouse"], 0, "Nhân vật này sống trong một quả dứa tại thành phố Bikini Bottom dưới đáy biển."],
    ["Địa lý", "Thác Niagara nằm giữa hai quốc gia nào?", ["Mỹ và Mexico", "Canada và Mexico", "Mỹ và Cuba", "Mỹ và Canada"], 3, "Thác Niagara nằm trên biên giới giữa hai quốc gia này."],
    ["Giải trí", "Hai nhân vật chính trong bộ phim Titanic có tên là gì?", ["Edward và Bella", "Jack và Rose", "Harry và Sally", "Noah và Allie"], 1, "Đây là cặp nhân vật trung tâm trong câu chuyện tình cảm của bộ phim Titanic."],
    ["Giải trí", "Nhóm nhạc nào thể hiện ca khúc “Happy New Year”?", ["Queen", "The Beatles", "ABBA", "Boney M."], 2, "Đây là nhóm nhạc pop nổi tiếng đến từ Thụy Điển."],
    ["Thể thao", "Trong môn cờ vua, quân cờ nào chỉ di chuyển theo đường chéo?", ["Mã", "Xe", "Hậu", "Tượng"], 3, "Quân tượng di chuyển theo đường chéo trên bàn cờ."],
    ["Địa lý", "Quốc gia nào nổi tiếng với lễ hội hoa tulip?", ["Hà Lan", "Pháp", "Bỉ", "Thụy Sĩ"], 0, "Hoa tulip là một trong những biểu tượng gắn liền với đất nước này."],
    ["Thể thao", "Tour de France là giải đấu nổi tiếng của môn thể thao nào?", ["Đua ô tô", "Đua xe đạp", "Chạy marathon", "Đua thuyền"], 1, "Đây là giải đua xe đạp đường trường nổi tiếng được tổ chức tại Pháp."],
    ["Lịch sử", "Ai là người đầu tiên đặt chân lên Mặt Trăng?", ["Yuri Gagarin", "Buzz Aldrin", "Neil Armstrong", "Michael Collins"], 2, "Ông là phi hành gia thuộc sứ mệnh Apollo 11 của NASA."],
    ["Lịch sử", "Bức tượng Nữ thần Tự do là món quà của quốc gia nào dành cho Hoa Kỳ?", ["Anh", "Đức", "Italy", "Pháp"], 3, "Bức tượng được trao tặng nhân dịp kỷ niệm 100 năm Tuyên ngôn Độc lập Hoa Kỳ."],
    ["Giải trí", "Ca khúc “My Heart Will Go On” gắn liền với bộ phim nào?", ["Titanic", "Avatar", "The Notebook", "Pretty Woman"], 0, "Ca khúc do Celine Dion thể hiện và trở thành nhạc phim nổi tiếng toàn cầu."],
    ["Đời sống", "Thương hiệu nào nổi tiếng với slogan “Just Do It”?", ["Adidas", "Nike", "Puma", "Reebok"], 1, "Đây là khẩu hiệu gắn liền với thương hiệu thể thao của Mỹ."],
    ["Lịch sử", "Loại gia vị nào từng được sử dụng như một dạng tiền tệ trong lịch sử?", ["Đường", "Tiêu", "Muối", "Quế"], 2, "Muối từng là hàng hóa có giá trị cao, được sử dụng để trao đổi và bảo quản thực phẩm."],
  ];
  Q.sample = () => RAW.map(([category, question, answers, correctAnswer, note], i) => ({ id: i + 1, question, answers: answers.slice(), correctAnswer, timeLimit: 20, category, note }));
  // Ngân hàng đã lưu từ bản cũ: bỏ câu mẫu cũ, giữ câu người dùng tự thêm, xếp sau bộ mới
  Q.upgrade = bank => { const old = new Set(OLD.map(r => r[1])), out = Q.sample(); for (const q of Array.isArray(bank) ? bank : []) if (!old.has(q.question)) out.push({ ...q, id: Q.nextId(out) }); return out; };

  // Hai câu sửa lại cho rõ, đổi cả trong ngân hàng đã lưu
  const FIX = { 'Quốc gia nào có một thị trấn mà mặt trời không mọc trong nhiều tuần vào mùa đông?': 'Thị trấn Longyearbyen, nơi mặt trời không mọc suốt nhiều tuần mùa đông, thuộc quốc gia nào?', 'Ở quốc gia nào, trẻ em có thể gửi thư đến văn phòng ông già Noel?': 'Ở quốc gia nào, trẻ em có thể gửi thư đến văn phòng ông già Noel tại Rovaniemi?' };
  Q.fix = bank => bank.map(q => FIX[q.question] ? { ...q, question: FIX[q.question] } : q);

  Q.check = q => {
    if (!q || typeof q !== 'object') throw new Error('không phải một câu hỏi');
    const question = String(q.question ?? '').trim(), answers = Array.isArray(q.answers) ? q.answers.map(a => String(a ?? '').trim()) : [];
    if (!question) throw new Error('thiếu nội dung câu hỏi');
    if (answers.length !== 4 || answers.some(a => !a)) throw new Error('cần đủ 4 đáp án');
    if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) throw new Error('correctAnswer phải từ 0 đến 3');
    const timeLimit = q.timeLimit === undefined ? 20 : Number(q.timeLimit);
    if (!(timeLimit >= 5 && timeLimit <= 600)) throw new Error('thời gian phải từ 5 đến 600 giây');
    return { id: q.id, question, answers, correctAnswer: q.correctAnswer, timeLimit, category: String(q.category ?? '').trim() || 'Chung', ...(String(q.note ?? '').trim() ? { note: String(q.note).trim() } : {}) };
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
