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

Mở `demo/index.html` để xem. Mã nguồn ở `src/scene.js` (three.js), sửa xong thì chạy `npm install && npm run build` để tạo lại `js/scene.js`.
