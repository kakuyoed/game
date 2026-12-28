/* Ngân hàng câu hỏi: dữ liệu mẫu, kiểm tra, lưu trong trình duyệt */
(function (root) {
  const CTC = root.CTC, Q = CTC.questions = {};
  // [chủ đề, câu hỏi, đáp án đúng, ba đáp án sai]
  const RAW = [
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
    RAW.push(['Toán học', `${a} × ${b} bằng bao nhiêu?`, a * b, a * b + 10, a * b - a, a * b + b]));
  [[45, 38], [125, 75], [64, 57], [99, 46], [250, 175], [83, 29]].forEach(([a, b]) =>
    RAW.push(['Toán học', `${a} + ${b} bằng bao nhiêu?`, a + b, a + b + 10, a + b - 10, a + b + 1]));
  [[90, 37], [120, 45], [200, 86], [71, 28], [300, 125], [64, 19], [150, 72], [88, 49], [500, 235], [102, 57]].forEach(([a, b]) =>
    RAW.push(['Toán học', `${a} − ${b} bằng bao nhiêu?`, a - b, a - b + 10, a - b - 10, a - b + 1]));
  [[96, 8], [144, 12], [81, 9], [125, 5], [84, 7], [132, 11], [72, 6], [150, 10], [91, 13], [64, 4]].forEach(([a, b]) =>
    RAW.push(['Toán học', `${a} : ${b} bằng bao nhiêu?`, a / b, a / b + 1, a / b - 1, a / b + 2]));
  [[12, 7], [15, 6], [13, 8], [14, 9], [25, 4], [18, 5], [16, 7], [11, 11], [35, 3], [22, 6]].forEach(([a, b]) =>
    RAW.push(['Toán học', `${a} × ${b} bằng bao nhiêu?`, a * b, a * b + 10, a * b - 6, a * b + 4]));
  [[128, 47], [256, 65], [75, 86], [149, 51], [330, 95], [67, 58], [212, 189], [48, 77], [405, 116], [93, 39]].forEach(([a, b]) =>
    RAW.push(['Toán học', `${a} + ${b} bằng bao nhiêu?`, a + b, a + b + 10, a + b - 10, a + b + 1]));
  Q.sample = () => RAW.map(([category, question, ...ans], i) => {
    const correctAnswer = (i * 7 + 1) % 4, answers = ans.slice(1).map(String);
    answers.splice(correctAnswer, 0, String(ans[0]));
    return { id: i + 1, question, answers, correctAnswer, timeLimit: category === 'Toán học' ? 15 : 20, category };
  });

  Q.check = q => {
    if (!q || typeof q !== 'object') throw new Error('không phải một câu hỏi');
    const question = String(q.question ?? '').trim(), answers = Array.isArray(q.answers) ? q.answers.map(a => String(a ?? '').trim()) : [];
    if (!question) throw new Error('thiếu nội dung câu hỏi');
    if (answers.length !== 4 || answers.some(a => !a)) throw new Error('cần đủ 4 đáp án');
    if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) throw new Error('correctAnswer phải từ 0 đến 3');
    const timeLimit = q.timeLimit === undefined ? 20 : Number(q.timeLimit);
    if (!(timeLimit >= 5 && timeLimit <= 600)) throw new Error('thời gian phải từ 5 đến 600 giây');
    return { id: q.id, question, answers, correctAnswer: q.correctAnswer, timeLimit, category: String(q.category ?? '').trim() || 'Chung' };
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
