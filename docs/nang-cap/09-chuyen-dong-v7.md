# V7 · Chuyển động cho giao diện thư viện

[Mở bản chạy](../../index.html) · [Xem video thực tế](minh-chung/v7/animation.mp4) · [Ảnh động xem nhanh](minh-chung/v7/animation.gif) · [Gói chạy v7](../../Thu-vien-UTH-v7.zip)

Ba vùng được nâng cấp theo các ảnh người dùng gửi.

| Vùng | Chuyển động |
|---|---|
| Đầu trang | Chữ và ô tra cứu xuất hiện theo hai nhịp, chú thích ảnh hiện tiếp sau. Lấy nét ô nhập sẽ kết thúc hiệu ứng trên vùng nhập để dùng ngay. |
| Khám phá học liệu | Tiêu đề và sách hiện khi cuộn tới. Đổi nhóm làm các bìa đang nhìn thấy xuất hiện lần lượt. Chiều cao kệ chuyển giữa hai kích thước đã đo. Nền của lựa chọn trượt tới nút được chọn. |
| Cơ sở & giờ mở cửa | Lựa chọn có nền trượt. Thông tin mới hiện lên, ảnh mở dần sau khi sẵn sàng. Áp dụng thêm cho trang chi tiết cơ sở. |
| Phản hồi thao tác | Bìa nâng nhẹ khi rê chuột, mũi tên đi theo hướng liên kết, nút có phản hồi nhấn. Thiết bị chạm giữ thao tác trực tiếp. |

Áp dụng codebase-memory trước sửa, ponytail mức full và các skill motion, motion-inspection, polish trong frontend-expert. Hai nhóm chuyển động là Reveal & Wipe và Hover & Interaction. Các mẫu gồm fade-up, stagger-children, mask-wipe, page-crossfade, lift-hover và underline-slide. Thời gian 180–700 ms và khoảng cách 12–22 px là lựa chọn cho bản này, có thể tinh chỉnh theo buổi duyệt.

Các hiệu ứng có thể bị ngắt khi người dùng đổi lựa chọn, lấy nét hoặc rời trang. Hiệu ứng vào vùng đã đọc không tự phát lại khi quay về. Không cài thêm thư viện. Bộ điều khiển trong motion.js dùng Web Animations và các observer có sẵn của trình duyệt. Các thành phần vẫn hiển thị khi tắt chuyển động.

Đã quan sát bắt đầu, giữa và kết thúc trên Chrome. Nhóm motionPlayback kiểm tra giá trị hiển thị ở ba mốc của phần đầu trang, các bìa khi đổi nhóm, trạng thái cuối khi đổi cơ sở liên tục, lấy nét ô tìm ngay khi đang chuyển và rời trang giữa hiệu ứng. Đã thử đổi thiết lập giảm chuyển động trong phiên. Khi bật, nội dung và lựa chọn cập nhật ngay.

npm test đạt 126 đường dẫn và 732 URL. Bộ Chrome gồm searchAndSync, library, upgrade, motionPlayback và layout. Ma trận bố cục gồm 320, 375, 390, 768, 1024, 1366 và 1440 px. Đã kiểm tra không tràn ngang trong ma trận này. Ở 320 × 640, bìa đầu bắt đầu khoảng 615 px.

Video ghi từ Chrome cục bộ, xuất 1280 × 800 ở 24 khung hình mỗi giây. Đây là bản ghi để duyệt chuyển động, không phải phép đo FPS của website. Ảnh tĩnh gồm [phần đầu](minh-chung/v7/hero.jpg), [kệ](minh-chung/v7/shelf.jpg), [cơ sở](minh-chung/v7/campus.jpg), [điện thoại](minh-chung/v7/mobile.jpg) và [kệ trên điện thoại](minh-chung/v7/mobile-shelf.jpg).

Chưa đo hiệu năng GPU trên điện thoại thật hoặc kiểm định trợ năng đầy đủ. Giao dịch và giờ phục vụ tiếp tục theo phạm vi mô phỏng của v6. Không commit hoặc push.
