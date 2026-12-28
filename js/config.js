/* Cấu hình mặc định. Đổi luật ở đây hoặc trong màn Cài đặt, không cần sửa rules.js */
(function (root) {
  const CTC = root.CTC = root.CTC || {};

  /* type: 'target' tự chọn n ô | 'random' máy chọn n ô | 'area' một vùng w × h
           'multi' chọn n vùng w × h | 'rain' trực thăng thả n quả dọc bản đồ
           'scatter' máy chọn n vùng w × h */
  // art: hình viên đạn (xem ART trong board.js), càng mạnh càng to
  CTC.WEAPONS = {
    shot:   { name: 'Bắn thường',     type: 'target', n: 1, art: 'shell' },
    r4:     { name: '4 tia',          type: 'random', n: 4, art: 'rocket' },
    r6:     { name: '6 tia',          type: 'random', n: 6, art: 'twin' },
    r8:     { name: '8 tia',          type: 'random', n: 8, art: 'cruise' },
    s4:     { name: '4 tia tự chọn',  type: 'target', n: 4, art: 'rocket' },
    s6:     { name: '6 tia tự chọn',  type: 'target', n: 6, art: 'twin' },
    s8:     { name: '8 tia tự chọn',  type: 'target', n: 8, art: 'cruise' },
    p33:    { name: 'Power 3×3',      type: 'area', w: 3, h: 3, art: 'heavy' },
    m33:    { name: 'Power 3×3 ngẫu nhiên', type: 'scatter', n: 4, w: 3, h: 3, art: 'heavy' },
    p66:    { name: 'Siêu bom 6×6',   type: 'area', w: 6, h: 6, art: 'mega' },   // máy bay ném bom thả
    rain:   { name: 'Mưa đạn',        type: 'rain', n: 16, art: 'bomb' },
    arrow:  { name: 'Mưa tên 32×1',   type: 'scatter', n: 1, w: 32, h: 1, art: 'arrow' },   // quét trọn một hàng ngang bất kỳ
    doom:   { name: 'Kết thúc mọi thứ', type: 'scatter', n: 12, w: 2, h: 2, art: 'meteor' },   // 12 thiên thạch
    cannon: { name: 'Pháo 3×3 bốn phát', type: 'multi', n: 4, w: 3, h: 3, art: 'nuke' },
  };
  CTC.SKILLS = ['r4', 'r6', 'r8', 's4', 's6', 's8', 'p33', 'm33', 'p66', 'rain', 'arrow', 'doom'];   // giấu trong các ô
  CTC.BONUS = 'cannon';                                                 // thưởng khi hạ thủ lĩnh

  // cap: số người tối đa trong một công trình (mỗi ô luôn chỉ chứa một người)
  CTC.KINDS = {
    small:  { name: 'Nhà nhỏ',     w: 1, h: 1, cap: 1, count: 10 },
    long:   { name: 'Nhà dài',     w: 2, h: 1, cap: 2, count: 5 },
    big:    { name: 'Nhà lớn',     w: 3, h: 1, cap: 2, count: 4 },
    barr:   { name: 'Doanh trại',  w: 2, h: 2, cap: 3, count: 3 },
    fort:   { name: 'Pháo đài',    w: 3, h: 2, cap: 4, count: 2 },
    castle: { name: 'Thành chính', w: 4, h: 2, cap: 5, count: 1 },
  };

  CTC.DEFAULTS = {
    cols: 32,              // số cột
    depth: 6,              // số hàng đất của mỗi đội
    randomMap: false,      // true: xếp nhà ngẫu nhiên mỗi trận
    hpPerCell: 1,          // số lần trúng để hỏng một ô
    death: 'cell',         // 'cell': trúng ô đang đứng là chết | 'building': nhà sập mới chết
    first: 'alternate',    // 'alternate': đội vừa bắn xong thì nhường đội kia trả lời trước | 'a': đội A luôn trả lời trước
    turns: 30,             // số câu hỏi tối đa của một trận, hết thì so số quân còn sống | 0: không giới hạn
    shuffle: true,         // trộn thứ tự câu hỏi
    leader: 'bonus',       // 'bonus': hạ thủ lĩnh được thưởng pháo, chơi tiếp | 'win': thắng ngay
    skillCells: 30,        // số ô giấu kỹ năng trên đất mỗi đội (trong nhà lẫn đất trống), mỗi loại có ít nhất một
    skillWeights: { r4: 0, r6: 4, r8: 10, s4: 2, s6: 8, s8: 12, p33: 10, m33: 14, p66: 12, rain: 12, arrow: 10, doom: 8 },   // cho các suất còn lại
    start: { shot: -1, r4: 1, r6: 1, r8: 0, s4: 1, s6: 0, s8: 0, p33: 0, m33: 0, p66: 0, rain: 0, arrow: 0, doom: 0, cannon: 0 },   // -1: vô hạn
  };

  CTC.NAMES = {
    a: ['Minh', 'Khoa', 'Dũng', 'Sơn', 'Bảo', 'Phúc', 'An'],
    b: ['Long', 'Hải', 'Nam', 'Tâm', 'Quân', 'Việt', 'Hòa'],
  };
})(typeof window === 'undefined' ? globalThis : window);
