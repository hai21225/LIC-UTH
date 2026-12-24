# Bến tri thức UTH — v9

Trang chủ chuyển sang một mô hình sách, tàu container và đường ô tô có chiều sâu. Màu xanh UTH, vàng và nền giấy kế thừa hệ màu hiện tại. Các thành phần mới dùng CSS/SVG và ảnh bìa có sẵn, không thêm thư viện.

- Mô hình nghiêng theo chuột, tàu nhấp nhô và xe chạy trên đường. Sách mở trang chi tiết; nhãn Hàng hải và Logistics dẫn tới kết quả tra cứu.
- Tủ học liệu có thành kệ, cạnh trang sách và hiệu ứng rút sách khi hover hoặc focus. Các nhóm sách in, giáo trình số, luận văn và tạp chí vẫn sử dụng dữ liệu hiện có.
- Ba lối vào Hàng hải, Logistics và Kỹ thuật ô tô dùng hình phương tiện để mở tài liệu tương ứng.
- Nút tạm dừng dùng được bằng bàn phím. Chuyển động dừng khi mô hình ra khỏi màn hình và tắt theo `prefers-reduced-motion`. Chế độ cảm ứng không dùng nghiêng theo chuột.

## Kiểm tra

`node check.cjs`: đạt 126 trang, 896 URL; kiểm tra tài nguyên, danh mục và bộ lọc.

`node check-browser.cjs`: đạt cả 11 nhóm kiểm tra Chromium, gồm tương tác mô hình, tạm dừng/tiếp tục, thay đổi reduced motion, liên kết học liệu, tra cứu, lưu sách, đặt phòng, menu, lịch sử điều hướng và bố cục. Bộ kiểm tra máy bay giấy được thay bằng kiểm tra mô hình mới.

Kiểm tra bố cục ở 320, 375, 390, 768, 1024, 1366 và 1440 px. Kiểm tra bổ sung sau chỉnh kích thước mô hình ở 320/768/1024/1440: không tràn ngang, một h1, nút tìm kiếm chiếm toàn chiều rộng trên điện thoại.

Ảnh minh chứng nằm trong [minh-chung/v9](minh-chung/v9). Chưa kiểm tra trên thiết bị di động thật, screen reader và hiệu năng GPU trên máy yếu.

## Conventions check

- Tokens: project system; giữ các biến màu, font, radius và easing hiện có.
- Icons: Reicon hiện có; hình phương tiện là minh họa SVG, không thay hệ icon.
- States: kế thừa các trạng thái dữ liệu; chuyển động có chạy/tạm dừng, ngoài màn hình và reduced motion. Không thêm tác vụ bất đồng bộ.
- Responsive: 320/768/1024/1440 đã kiểm tra; CTA tìm kiếm toàn chiều rộng dưới 768 px.
- Hierarchy: một tiêu điểm mô hình + tiêu đề, tìm kiếm là hành động chính; mỗi phần có một nhiệm vụ.
- Typography: một h1, h2/h3 nối tiếp; hai họ font hiện có.
- A11y: kiểm tra tên truy cập, liên kết và điều khiển native, focus bàn phím và reduced motion. Không tuyên bố kiểm định WCAG đầy đủ.
- WebGL: không dùng; mô hình là CSS perspective và SVG.
- Shell: kế thừa menu, tài khoản và điều hướng hiện có; không thay cấu trúc shell.
- Landing: tìm kiếm → tủ sách → học liệu theo ngành → nghiên cứu → chủ đề → cơ sở → tin tức → đối tác → footer.
- Motion: 3D & Perspective + Hover & Interaction; spatial-stack, tilt-3d-card, lift-hover. Hai chuyển động lặp cùng nằm trong một mô hình; có tạm dừng và dừng ngoài màn hình. Hiệu ứng xuất hiện nội dung cũ được giữ.
- Design domains: kiểu chữ biên tập, xanh UTH + giấy ấm, bề mặt sách/kệ, nội dung tiếng Việt gắn học liệu.
- Foundations: hai cột tìm kiếm/mô hình trên desktop, xếp dọc trên điện thoại; các lối vào ngành lệch nhịp trên desktop và thành hàng trên mobile.
- Control geometry: tái sử dụng nút và icon có sẵn; điều khiển mới là nút chữ tạm dừng/tiếp tục với focus, pressed và disabled. Không có pending vì không gửi yêu cầu mạng; không hỗ trợ RTL trong phạm vi dự án.
