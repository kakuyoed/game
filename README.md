# Công Thành Chiến

Game chiến thuật hai đội: trả lời đúng câu hỏi thì được bắn. Trúng ô giấu kỹ năng thì nhận kỹ năng, hạ thủ lĩnh thì được thưởng Thảm họa hạt nhân, đội nào hết người trước thì thua. Hết 30 câu hỏi, ai còn sống sót là người đó thắng, không phân biệt đội. Xong câu 10, 20 và 25, đội đang có ít đạn hơn được tặng một viên (danh sách ở `CTC.GIFTS` trong `js/config.js`). Xong câu 15, mỗi đội quay vòng quay 14 ô một lần (`CTC.WHEEL`) (số câu đổi được trong Cài đặt). Đất mỗi bên giấu đủ mọi loại đạn, kể cả Thảm họa hạt nhân. Bảng **Các loại đạn** hiện lúc vào trận và mở lại được từ thanh trên cùng; hình trong bảng nằm ở `img/dan.webp`.

## Chạy

Mở `index.html` bằng Chrome hoặc Edge, không cần cài gì. Đây là màn của MC. Bấm **Màn chiếu** để mở cửa sổ thứ hai, kéo sang máy chiếu. Lỡ biến nhầm cửa sổ thành màn chiếu thì rê chuột, bấm **Quay lại màn điều khiển** ở góc trên.

## Cấu trúc

| File | Việc |
|---|---|
| `js/config.js` | Kỹ năng, tỷ lệ, loại nhà, sức chứa, luật mặc định |
| `js/fx.js` | Lớp WebGL: khói lửa mô phỏng chất lỏng, cầu lửa 3D, sóng xung kích, ánh sáng. Máy không hỗ trợ thì tự tắt |
| `js/map.js` | Tọa độ và bố trí công trình |
| `js/rules.js` | Toàn bộ luật chơi, không dính giao diện |
| `js/questions.js` | Câu hỏi mẫu, kiểm tra và nhập JSON |
| `js/board.js` | Vẽ bản đồ, đạn, vụ nổ, âm thanh |
| `js/scene.js` | Phim lúc lính bị loại, dựng từ `src/` |
| `js/link.js` | Nối cửa sổ MC với màn chiếu |
| `js/app.js` | Giao diện và thao tác |

Kiểm thử luật chơi: `node --test`

## Phim lúc lính bị loại

Đạn đang bay mà sắp trúng người thì bản đồ quay chậm, zoom vào ngôi nhà rồi phim mở ra từ đó. Phim được dựng ngầm từ lúc bắn nên không phải chờ. Hết phim, khung hình khép lại và bản đồ chạy tiếp: đạn chạm đất, nhà sập, vật phẩm bay ra. Người chết ở mấy nhà thì khung chia thành bấy nhiêu ô, mỗi ô một phim, chạy cùng lúc. Có màn chiếu thì phim chỉ phát trên màn chiếu, cửa sổ MC có nút **Bỏ qua phim**. Tắt phim trong Cài đặt. Xem riêng từng phim ở `demo/index.html`. Tên người hi sinh và vương miện của thủ lĩnh chỉ hiện ở cảnh cuối phim để giữ hồi hộp.

Có 5 phim chibi, mỗi phim khoảng 12 giây, dùng chung màu và nét viền với bàn cờ:

| Phim | Khi nào dùng | Bối cảnh |
|---|---|---|
| `solo` Một mình | 1 lính bị loại | Đêm trăng, ngồi coi ảnh nhớ nhà |
| `duo` Hai người chung nhà | 2 người | Trời mưa, đang đánh bài, ôm nhau khóc |
| `trio` Ba người | 3 người | Chiều tà, đang nấu mì, lấy nắp nồi làm khiên |
| `king` Bên bàn bản đồ | 1 lính bị loại (luân phiên với `solo`) | Bình minh, bên bàn bản đồ, giơ tay chào |
| `squad` Cả nhóm | Từ 4 người | Ban ngày, chạy tán loạn khỏi nhà |

Mã nguồn ở `src/`: `missile.js` (hình và mặt từng loại đạn), `show.js` (chia ô và phát phim), `scene.js` (một ô phim), `films.js` (kịch bản 5 phim), `xuan.js` (bối cảnh Tết: trời giao thừa, đèn lồng, mai đào, áo dài khăn đóng), `chibi.js` (nhân vật, nét mặt, hồn ma), `world.js` (nhà, đất, bầu trời), `toon.js` (tô màu và viền mực), `gloss.js` (sơn bóng, đinh tán, mặt nổi của đạn), `fx.js` (lửa, khói, tàn lửa, sóng nổ, quầng sáng, mưa; cùng công thức với `js/fx.js` của bàn cờ), `sound.js`. Sửa xong thì chạy `npm install && npm run build` để tạo lại `js/scene.js`; nếu đổi hình đạn thì chạy thêm `node tools/dan.js` (cần playwright) để chụp lại `img/dan.webp` và `js/sprites.js`. Đồ họa dùng three.js (giấy phép MIT).

`js/life.js` vẽ người đi lại (chỉ trang trí), `js/party.js` lo nhạc nền, pháo hoa và chibi. Nút "Xem thử" cho coi từng hiệu ứng.

## Trang trí Tết

Hình nằm ở `js/tet.js`, màu và giao diện ở `tet.css`. Bật tắt trong Cài đặt, mục "Trang trí Tết" (`tet` trong `js/config.js`). Lời chúc và tên năm sửa ở đầu `js/tet.js`.

Đạn bản Tết: hình 3D ở `src/phao.js`, chụp bằng `node tools/dan.js tet` ra `img/phao.webp` và `js/phao.js`. Pháo hoa trên bản đồ ở `js/phaohoa.js`, trong phim ở `src/pyro.js` (sửa xong chạy `npm run build`). Số năm hiện bằng pháo hoa là `num` ở đầu `js/tet.js`. Tiếng pháo Tết dựng ở `CTC.tetWave` trong `js/blast.js`. Tên đạn mùa Tết là `NAMES` trong `js/tet.js`.
