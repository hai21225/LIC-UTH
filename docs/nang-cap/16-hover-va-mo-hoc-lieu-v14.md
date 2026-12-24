# Hover và mở học liệu — v14

Gáy sách chủ đề chỉ nhô khoảng 10 px, tiến nhẹ theo trục Z và nghiêng quanh phần dưới cuốn sách. Đã xóa markup/CSS bìa phụ. Bấm, Enter hoặc chạm vẫn mở hiệu ứng lật trang hiện có.

Các tài liệu trong bốn nhóm Khám phá học liệu cũng mở bằng hiệu ứng lật trang. Bìa mở là ảnh của tài liệu được chọn; bên trong có tác giả, tóm tắt, chủ đề, nhà xuất bản, lưu tài liệu và liên kết xem chi tiết. Các danh sách ở trang tra cứu và trang tài nguyên giữ điều hướng trực tiếp.

Hai kiểu mở dùng chung khung sách và animation. Liên kết gốc vẫn dùng được khi mở tab mới. Khi quay lại từ trang chi tiết, cache phân biệt gáy/kệ sách với các liên kết trùng URL trong banner để trả focus đúng vị trí.

## Kiểm tra

- `node check.cjs`: đạt 126 trang, 896 URL.
- `node check-browser.cjs`: đạt 16 nhóm, gồm nhóm mới `discoveryOpening` cho cả bốn nhóm học liệu, bìa đúng tài liệu, mở chi tiết, quay lại nhóm đã chọn và focus đúng sách.
- Đã kiểm tra cảm ứng giả lập ở 320 px, đóng khung đọc, không tràn ngang; các kiểm tra lật trang, giảm chuyển động và thao tác chủ đề tiếp tục đạt.
- Bố cục toàn bộ URL đạt 320/375/390/768/1024/1366/1440 px.
- [Hover chủ đề](minh-chung/v14/subject-hover.png), [ảnh động mở học liệu](minh-chung/v14/discovery-opening.gif), [khung đọc desktop](minh-chung/v14/discovery-open.png), [mobile](minh-chung/v14/discovery-mobile.png).

## Conventions check

- Tokens, Icons, Typography: giữ hệ biến, Reicon và hai họ font; một h1.
- States: mở/đóng, danh sách chủ đề, thông tin từng tài liệu, lưu/bỏ lưu, reduced motion; không thêm yêu cầu mạng.
- Responsive: kiểm tra các cỡ trên; CTA trong khung đọc toàn chiều rộng trên mobile.
- Hierarchy, Foundations: giữ tủ và kệ; một cuốn được nâng khi hover; thông tin tài liệu nằm trong hai trang giấy.
- A11y: liên kết native có `aria-haspopup`/`aria-expanded`, Enter/Escape, trả focus và hỗ trợ chạm; chưa thử screen reader.
- WebGL: không dùng.
- Shell, Landing: giữ cấu trúc trang và header.
- Motion: Hover & Interaction + 3D & Perspective; nghiêng gáy nhẹ, tái sử dụng lật trang; không thêm vòng lặp.
- Design domains: không thêm câu quảng bá; dùng bìa và dữ liệu hiện có.
- Control geometry: dùng nút đóng/lưu/CTA có sẵn; kiểm tra focus và trạng thái lưu.

Chưa thử trên điện thoại thật.
