# Hiệu ứng lật trang — v13

Thay hiệu ứng xoay một lớp phủ bằng bìa và hai tờ giấy có mặt trước/sau. Bìa mở trước, hai tờ giấy lật lần lượt quanh gáy, mép giấy uốn và bóng đổi vị trí. Kết thúc sau 1,6 giây bằng giao diện hai trang giấy có rãnh gáy và số trang.

Danh sách tài liệu giữ nguyên. Trong lúc mở, phần tương tác trên trang phải dùng `inert` để tránh bấm vào nội dung đang bị che. Nút đóng và Escape vẫn hoạt động; hoàn thành hoặc hủy chuyển động đều mở lại tương tác. Reduced motion hiển thị ngay nội dung.

## Kiểm tra

- `node check.cjs`: đạt 126 trang, 896 URL.
- Bộ kiểm tra trình duyệt đạt 15 nhóm. Sau chỉnh mặt sau bìa và vùng cắt, chạy lại `pageTurning` và `bookInteractions`: đạt.
- `pageTurning` lấy mẫu khung hình tại 0/700/1250 ms, xác minh giấy thu hẹp khi quay cạnh, đi từ phải qua gáy sang trái, mép giấy thay đổi góc, bóng xuất hiện và nội dung hiện dần.
- Kiểm tra kết thúc/hủy animation, đổi reduced motion khi đang mở, đóng sớm rồi mở lại, lưu tài liệu, focus khi quay lại và thao tác cảm ứng giả lập.
- [Ảnh động](minh-chung/v13/page-turn.gif), [video không âm thanh](minh-chung/v13/page-turn.mp4), [mobile khi lật](minh-chung/v13/turn-mobile.png), [mobile khi mở xong](minh-chung/v13/open-mobile.png).

## Conventions check

- Tokens, Icons, Typography, Shell, Landing: kế thừa hệ màu/font, Reicon, một h1 và bố cục hiện có.
- States: đang mở, hoàn tất, hủy, reduced motion; dữ liệu không đổi.
- Responsive: hai trang desktop, danh sách dọc mobile; đã kiểm tra bố cục 320–1440 và cảm ứng giả lập.
- Hierarchy, Foundations: rãnh gáy chia hai trang; một danh sách tài liệu và CTA cũ.
- A11y: dialog native, Escape, trả focus, khóa tương tác bị che trong lúc mở; chưa thử screen reader.
- WebGL: không dùng; CSS 3D và Web Animations API theo dõi kết thúc.
- Motion: 3D & Perspective; lật bìa, hai lá giấy và mép giấy; không lặp, có bản tĩnh và xử lý hủy.
- Design domains: bề mặt giấy, gáy, cạnh trang; câu chữ thông thường.
- Control geometry: giữ nút đóng/lưu/CTA; không đổi vị trí điều khiển trong lúc mở.

Ảnh động/video được chụp từ giao diện thật tại các mốc animation. Chưa thử trên điện thoại thật hoặc đo GPU trên thiết bị yếu.
