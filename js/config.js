/* Cấu hình mặc định. Đổi luật ở đây hoặc trong màn Cài đặt, không cần sửa rules.js */
(function (root) {
  const CTC = root.CTC = root.CTC || {};

  /* type: 'target' tự chọn n ô | 'random' máy chọn n ô | 'area' một vùng w × h
           'multi' chọn n vùng w × h | 'rain' trực thăng thả n quả dọc bản đồ
           'scatter' máy chọn n vùng w × h */
  // name: tên gọi, note: tác dụng, hiện kèm tên cho dễ nhớ
  // art: hình viên đạn (xem ART trong board.js), càng mạnh càng to
  CTC.WEAPONS = {
    shot:   { name: 'Bắn tỉa', note: '1 ô tự chọn', type: 'target', n: 1, art: 'shell' },
    r4:     { name: 'Đạn lạc', note: '4 ô ngẫu nhiên', type: 'random', n: 4, art: 'rocket' },
    r6:     { name: 'Cuồng phong', note: '6 ô ngẫu nhiên', type: 'random', n: 6, art: 'twin' },
    r8:     { name: 'Bão lửa', note: '8 ô ngẫu nhiên', type: 'random', n: 8, art: 'cruise' },
    s4:     { name: 'Mắt diều hâu', note: '4 ô tự chọn', type: 'target', n: 4, art: 'rocket' },
    s6:     { name: 'Sát thủ bóng đêm', note: '6 ô tự chọn', type: 'target', n: 6, art: 'twin' },
    s8:     { name: 'Tử thần gọi tên', note: '8 ô tự chọn', type: 'target', n: 8, art: 'cruise' },
    p33:    { name: 'Búa trời', note: '1 vùng 3×3 tự chọn', type: 'area', w: 3, h: 3, art: 'heavy' },
    m33:    { name: 'Địa chấn', note: '4 vùng 3×3 ngẫu nhiên', type: 'scatter', n: 4, w: 3, h: 3, art: 'heavy' },
    p66:    { name: 'San phẳng', note: '1 vùng 6×6 tự chọn', type: 'area', w: 6, h: 6, art: 'mega' },   // máy bay ném bom thả
    rain:   { name: 'Trực thăng oanh tạc', note: '16 ô ngẫu nhiên', type: 'rain', n: 16, art: 'bomb' },
    arrow:  { name: 'Bom rải thảm', note: '32 ô ngẫu nhiên', type: 'random', n: 32, art: 'bomb' },   // 32 quả bom, mỗi quả một ô ngẫu nhiên
    doom:   { name: 'Kết thúc mọi thứ', note: '12 vùng 2×2 ngẫu nhiên', type: 'scatter', n: 12, w: 2, h: 2, art: 'meteor' },   // 12 thiên thạch
    cannon: { name: 'Thảm họa hạt nhân', note: '4 vùng 3×3 tự chọn', type: 'multi', n: 4, w: 3, h: 3, art: 'nuke' },
  };
  CTC.SKILLS = ['r4', 'r6', 'r8', 's4', 's6', 's8', 'p33', 'm33', 'p66', 'rain', 'arrow', 'doom', 'cannon'];   // giấu trong các ô, mỗi bên đất có đủ mọi loại
  CTC.LEAST = k => ['p66', 'arrow', 'doom', 'cannon'].includes(k) ? 1 : 2;   // mỗi bên đất có ít nhất bấy nhiêu ô giấu loại này
  CTC.BONUS = 'cannon';                                                 // thưởng thêm khi hạ thủ lĩnh

  // Quà cho đội đang có ít đạn hơn: xong câu số mấy thì bốc một loại trong danh sách nào
  CTC.GIFTS = {
    10: ['r8', 's6', 's8', 'p33'],
    20: ['m33', 'rain', 'p66'],
    25: ['p66', 'arrow', 'doom', 'cannon'],
  };

  // Vòng quay sau câu này: đủ 14 ô bằng nhau, xếp xen kẽ cho siêu phẩm nằm rải đều. Trúng ô shot là hụt
  CTC.WHEEL = { at: 15, items: ['p66', 'r4', 's6', 'm33', 'arrow', 'r6', 's8', 'shot', 'doom', 's4', 'rain', 'r8', 'cannon', 'p33'] };

  // cap: số người tối đa trong một công trình (mỗi ô luôn chỉ chứa một người)
  CTC.KINDS = {
    small:  { name: 'Nhà nhỏ',     w: 1, h: 1, cap: 1, count: 10 },
    long:   { name: 'Nhà dài',     w: 2, h: 1, cap: 2, count: 5 },
    big:    { name: 'Nhà lớn',     w: 3, h: 1, cap: 2, count: 4 },
    barr:   { name: 'Doanh trại',  w: 2, h: 2, cap: 3, count: 3 },
    fort:   { name: 'Pháo đài',    w: 3, h: 2, cap: 4, count: 2 },
    castle: { name: 'Thành chính', w: 4, h: 2, cap: 5, count: 1 },
    temple: { name: 'Đền thờ',     w: 2, h: 2, cap: 3, count: 1 },
    market: { name: 'Chợ',         w: 3, h: 1, cap: 2, count: 1 },
    forge:  { name: 'Lò rèn',      w: 2, h: 1, cap: 2, count: 1 },
    barn:   { name: 'Kho thóc',    w: 2, h: 1, cap: 2, count: 1 },
    tower:  { name: 'Chòi canh',   w: 1, h: 1, cap: 1, count: 1 },
  };

  CTC.DEFAULTS = {
    cols: 32,              // số cột
    depth: 7,              // số hàng đất của mỗi đội
    randomMap: false,      // true: xếp nhà ngẫu nhiên mỗi trận
    hpPerCell: 1,          // số lần trúng để hỏng một ô
    death: 'cell',         // 'cell': trúng ô đang đứng là chết | 'building': nhà sập mới chết
    first: 'alternate',    // 'alternate': câu lẻ đội A trả lời trước, câu chẵn đội B | 'a': đội A luôn trả lời trước
    turns: 30,             // số câu hỏi tối đa của một trận, hết thì ai còn sống là thắng | 0: không giới hạn
    shuffle: true,         // trộn thứ tự câu hỏi
    leader: 'bonus',       // 'bonus': hạ thủ lĩnh được thưởng pháo, chơi tiếp | 'win': thắng ngay
    tet: true,             // trang trí Tết: hoa mai, hoa đào, múa lân, lì xì, nhạc xuân
    wheel: true,           // vòng quay sau câu CTC.WHEEL.at
    drama: true,           // dừng vài giây cho hồi hộp trước khi báo đúng sai
    life: true,            // người dân, lính gác đi lại trên bản đồ
    gifts: true,           // tặng quà ở các mốc trong CTC.GIFTS
    film: true,            // chiếu phim ngắn khi có người bị loại
    skillCells: 25,        // số ô giấu kỹ năng trên đất mỗi đội (trong nhà lẫn đất trống), mỗi loại có ít nhất CTC.LEAST ô
    skillWeights: { r4: 10, r6: 4, r8: 0, s4: 6, s6: 0, s8: 0, p33: 0, m33: 0, p66: 0, rain: 0, arrow: 0, doom: 0, cannon: 0 },   // cho các suất còn lại; toàn đạn nhẹ để trận kéo dài gần đủ 30 câu
    start: { shot: -1, r4: 0, r6: 0, r8: 0, s4: 1, s6: 0, s8: 0, p33: 0, m33: 0, p66: 0, rain: 0, arrow: 0, doom: 0, cannon: 0 },   // -1: vô hạn
  };

  CTC.NAMES = {
    a: ['Minh', 'Khoa', 'Dũng', 'Sơn', 'Bảo', 'Phúc', 'An'],
    b: ['Long', 'Hải', 'Nam', 'Tâm', 'Quân', 'Việt', 'Hòa'],
  };
})(typeof window === 'undefined' ? globalThis : window);
