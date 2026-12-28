/* Cấu hình mặc định. Đổi luật ở đây hoặc trong màn Cài đặt, không cần sửa rules.js */
(function (root) {
  const CTC = root.CTC = root.CTC || {};

  // type 'target': tự chọn n ô rời. type 'area': một vùng w × h ô.
  CTC.WEAPONS = {
    t4:  { name: 'Bắn 4 tia',    short: '4',   type: 'target', n: 4 },
    t6:  { name: 'Bắn 6 tia',    short: '6',   type: 'target', n: 6 },
    t8:  { name: 'Bắn 8 tia',    short: '8',   type: 'target', n: 8 },
    p33: { name: 'Power 3×3',    short: '3×3', type: 'area', w: 3, h: 3 },
    p44: { name: 'Power 4×4',    short: '4×4', type: 'area', w: 4, h: 4 },
    p16: { name: 'Power 16 tia', short: '16',  type: 'target', n: 16 },
  };

  // cap: số người tối đa trong một công trình (mỗi ô luôn chỉ chứa một người)
  CTC.KINDS = {
    small:  { name: 'Nhà nhỏ',     w: 1, h: 1, cap: 1, count: 6 },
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
    death: 'building',     // 'building': nhà sập mới chết | 'cell': trúng ô đang đứng là chết
    first: 'a',            // 'a': đội A luôn trả lời trước | 'alternate': luân phiên
    shuffle: true,         // trộn thứ tự câu hỏi
    dropRate: 60,          // % rơi vật phẩm khi phá nhà trống
    dropWeights: { t4: 0, t6: 35, t8: 25, p33: 20, p44: 12, p16: 8 },
    start: { t4: -1, t6: 1, t8: 0, p33: 1, p44: 0, p16: 0 },   // -1: vô hạn
  };

  CTC.NAMES = {
    a: ['Minh', 'Khoa', 'Dũng', 'Sơn', 'Bảo', 'Phúc', 'An'],
    b: ['Long', 'Hải', 'Nam', 'Tâm', 'Quân', 'Việt', 'Hòa'],
  };
})(typeof window === 'undefined' ? globalThis : window);
