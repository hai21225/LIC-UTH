# Sách tương tác và bố cục banner — v12

Gáy sách chủ đề nhô ra và lộ bìa khi hover hoặc focus. Hai cuốn ngoài cùng mở bìa về phía trong để tránh tràn màn hình. Bấm, Enter hoặc chạm mở hộp thoại dạng sách; bên trong là danh sách tài liệu cùng chủ đề, thao tác lưu và liên kết xem chi tiết. Liên kết gốc tới bộ lọc vẫn dùng được khi mở tab mới.

Hộp thoại dùng `dialog` có sẵn. Có nút đóng, Escape, trả focus về gáy sách và giữ vị trí khi quay lại từ tài liệu. Trên điện thoại, nội dung xếp dọc và nút đóng nằm trong tiêu đề ghim khi cuộn. Reduced motion bỏ chuyển động rút/mở sách.

Banner dùng một mô hình trải ngang: tiêu đề phía trên trái, ba sách ở các vị trí khác nhau, tàu ở giữa, đường và xe ở phía dưới. Tablet điều chỉnh kích thước bìa và nhãn; mobile xếp tiêu đề trước mô hình và hiển thị hai sách. Không thêm khẩu hiệu hoặc nút tìm kiếm trong banner.

## Kiểm tra

- `node check.cjs`: đạt 126 trang, 896 URL.
- `node check-browser.cjs`: đạt 14 nhóm; bổ sung `bookInteractions`, cập nhật `subjectCabinet` cho hộp thoại.
- Kiểm tra hover, mở bằng Enter, lưu tài liệu, vào chi tiết rồi quay lại, đóng bằng Escape, trả focus, reduced motion và cảm ứng qua context có `hasTouch`/`isMobile`.
- Bố cục toàn bộ URL đạt 320/375/390/768/1024/1366/1440 px. Kiểm tra bổ sung sau chỉnh tablet: mô tả và nhãn không chồng nhau ở 768 px; không tràn ngang.
- Khung đọc tại 320 px không tràn ngang; nút đóng còn trong viewport khi cuộn tới tài liệu cuối. Mở/đóng liên tiếp không để lại trạng thái sách được chọn.
- Ảnh: [banner desktop](minh-chung/v12/hero-desktop.png), [tablet](minh-chung/v12/hero-tablet.png), [mobile](minh-chung/v12/hero-mobile.png), [rút sách](minh-chung/v12/pull-book.png), [mở sách](minh-chung/v12/open-book.png), [mở sách mobile](minh-chung/v12/open-book-mobile.png).

## Conventions check

- Tokens: hệ màu, font, bo góc và easing hiện có.
- Icons: Reicon và minh họa SVG hiện có.
- States: danh sách tài liệu, không có dữ liệu, lưu/bỏ lưu, mở/đóng, reduced motion; không thêm yêu cầu mạng.
- Responsive: các cỡ nêu trên; CTA trong khung đọc toàn chiều rộng trên mobile.
- Hierarchy: tiêu đề và mô hình chung một bố cục banner; hộp thoại có một danh sách tài liệu theo chủ đề.
- Typography: giữ một h1, h2/h3 và hai họ font.
- A11y: `aria-haspopup`, `aria-expanded`, dialog native, Enter/Escape, focus và không bắt buộc hover. Chưa thử screen reader.
- WebGL: không dùng; CSS perspective, transform và SVG.
- Shell: giữ header và kính lúp.
- Landing: giữ thứ tự các phần; thay bố cục mô hình banner.
- Motion: 3D & Perspective + Hover & Interaction; kéo gáy, mở bìa và chuyển động mô hình. Hủy hiệu ứng xuất hiện khi con trỏ tới gáy để tránh tranh chấp transform; dừng mô hình ngoài màn hình và hỗ trợ tạm dừng.
- Design domains: giữ câu chữ thông thường, dùng dữ liệu và bìa sách có sẵn.
- Foundations: mô hình trải ngang desktop, xếp dọc mobile; danh sách đọc có vùng cuộn trên desktop, cuộn cả dialog trên mobile.
- Control geometry: dùng nút đóng, lưu và CTA có sẵn; kiểm tra trạng thái lưu, focus và chạm. Không có pending mới vì không gửi yêu cầu mạng.

Chưa thử trên điện thoại thật hoặc đo hiệu năng GPU trên thiết bị yếu.
