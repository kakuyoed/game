# Công Thành Chiến

Game chiến thuật hai đội: trả lời đúng câu hỏi thì được bắn. Trúng ô giấu kỹ năng thì nhận kỹ năng, hạ thủ lĩnh thì được thưởng Thảm họa hạt nhân, hạ hết 7 người của đối phương là thắng. Hết 30 lượt mà chưa ai thắng thì so số quân còn sống (đổi được trong Cài đặt).

## Chạy

Mở `index.html` bằng Chrome hoặc Edge, không cần cài gì. Đây là màn của MC. Bấm **Màn chiếu** để mở cửa sổ thứ hai, kéo sang máy chiếu.

## Cấu trúc

| File | Việc |
|---|---|
| `js/config.js` | Kỹ năng, tỷ lệ, loại nhà, sức chứa, luật mặc định |
| `js/fx.js` | Lớp WebGL: khói lửa mô phỏng chất lỏng, cầu lửa 3D, sóng xung kích, ánh sáng. Máy không hỗ trợ thì tự tắt |
| `js/map.js` | Tọa độ và bố trí công trình |
| `js/rules.js` | Toàn bộ luật chơi, không dính giao diện |
| `js/questions.js` | Câu hỏi mẫu, kiểm tra và nhập JSON |
| `js/board.js` | Vẽ bản đồ, đạn, vụ nổ, âm thanh |
| `js/link.js` | Nối cửa sổ MC với màn chiếu |
| `js/app.js` | Giao diện và thao tác |

Kiểm thử luật chơi: `node --test`

## Đoạn phim lính bị loại (đang demo, chưa gắn vào trận)

Mở `demo/index.html` để xem. Có 4 phim, mỗi phim khoảng 12 giây:

| Phim | Khi nào dùng | Bối cảnh |
|---|---|---|
| `solo` Một mình | 1 lính bị loại | Đêm trăng, coi ảnh gia đình |
| `duo` Hai người chung nhà | 2 người | Đêm mưa, đánh bài, lao qua che cho bạn |
| `king` Thủ lĩnh | Thủ lĩnh | Bình minh, bàn bản đồ, giơ tay chào |
| `squad` Cả nhóm | Từ 3 người | Sáng sương mù, chạy ra cửa |

Mã nguồn ở `src/`: `scene.js` (trình phát), `films.js` (kịch bản 4 phim), `human.js` (nhân vật), `house.js`, `world.js`, `surf.js` (chất liệu), `fx.js` (khói, mưa, ống kính), `sound.js`. Sửa xong thì chạy `npm install && npm run build` để tạo lại `js/scene.js`.

### Ghi công

- Khuôn mặt nhân vật: open-anatomy-3d (https://github.com/MervinR07/open-anatomy-3d), CC BY 4.0, từ mô hình MakeHuman (CC0). Đã cắt lấy phần đầu, nén lại và thêm biểu cảm.
- three.js, giấy phép MIT.
