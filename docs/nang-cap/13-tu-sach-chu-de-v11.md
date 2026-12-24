# Tủ sách chủ đề — v11

- Bỏ nút tìm học liệu và liên kết lặp trong banner. Giữ kính lúp trên header.
- Đổi phần chủ đề thành tủ hai tầng, mỗi tầng sáu gáy sách. Các gáy giữ liên kết chủ đề và số tài liệu hiện có; hỗ trợ hover, focus và reduced motion.
- Trang Tài nguyên tiếp tục dùng danh sách chủ đề thông thường.
- Sửa câu chữ: “Mở sách. Mở chân trời.” → “Thư viện UTH”; “Cuốn sách bạn tìm, hành trình bạn chọn.” → “Tra cứu tài liệu”; “Bạn muốn đi đến đâu?” → “Học liệu chuyên ngành”. Bỏ các khẩu hiệu trên mô hình và thay tiêu đề thẻ bằng tên ngành.

## Kiểm tra

`node check.cjs` đạt 126 trang, 896 URL. Nhóm `subjectCabinet` kiểm tra hai tầng, đủ 12 chủ đề, kích thước gáy sách, số tài liệu, liên kết và danh sách trên trang Tài nguyên ở 320/390/768/1024/1440 px. `searchStation` kiểm tra banner không còn nút tìm.

`node check-browser.cjs` đạt cả 13 nhóm kiểm tra, gồm kiểm tra bố cục toàn bộ URL ở 320/375/390/768/1024/1366/1440 px.

Ảnh: [desktop](minh-chung/v11/subjects-desktop.png), [mobile](minh-chung/v11/subjects-mobile.png), [banner](minh-chung/v11/hero.png). Ảnh mobile chụp riêng phần chủ đề, ẩn header và nút nổi trong phiên chụp.

## Conventions check

- Tokens: hệ màu và font có sẵn; khung tủ dùng biến bronze và night.
- Icons: Reicon hiện có; không thêm icon.
- States: số tài liệu, liên kết và trang không có kết quả giữ nguyên; không thêm yêu cầu mạng.
- Responsive: tủ co theo chiều rộng; desktop có phần giới thiệu bên trái, mobile xếp dọc.
- Hierarchy: tiêu đề phần chủ đề, tủ và một dòng hướng dẫn.
- Typography: một h1; giữ h2/h3 và hai họ font hiện có.
- A11y: liên kết native, tên chủ đề, số tài liệu và viền focus; chưa thử screen reader.
- WebGL: không dùng.
- Shell: giữ kính lúp và điều hướng hiện tại.
- Landing: giữ các phần nội dung; thay bố cục phần chủ đề.
- Motion: giữ hiệu ứng dựng gáy sách; hover/focus nâng gáy; reduced motion tắt nâng và nghiêng.
- Design domains: bỏ khẩu hiệu, dùng tên chức năng và chuyên ngành.
- Foundations: hai tầng sáu gáy dùng chung đường đáy, khung và ván kệ.
- Control geometry: không thêm nút mới; các gáy là liên kết đủ kích thước, có trạng thái hover/focus.

Chưa thử trên điện thoại thật.
