# V8 · Kệ tự trượt và ảnh cơ sở tự chuyển

[Mở website](../../index.html) · [Video ghi thực tế](minh-chung/v8/autoplay.mp4) · [Gói chạy v8](../../Thu-vien-UTH-v8.zip)

Kệ Khám phá học liệu tự tiến một cuốn khoảng mỗi 4,2 giây. Mỗi bước tăng tốc và giảm tốc trong khoảng 1,05 giây. Tới cuối, kệ đổi chiều và tiếp tục chạy. Giữ nguyên danh sách học liệu, không nhân bản các thẻ hoặc thay thứ tự dữ liệu.

Ảnh cơ sở ở vùng tra cứu tự đổi khoảng mỗi 6,8 giây. Ảnh hiện tại được giữ trong khi tải ảnh tiếp theo, rồi chồng mờ trong 1,2 giây. Tên cơ sở, lịch mẫu và lối đặt phòng cập nhật cùng lựa chọn. Ảnh chỉ tự chạy khi vùng đầu trang đang hiện.

Cả hai có nút dừng/phát riêng. Rê chuột lên vùng tương ứng sẽ tạm dừng và rời chuột sẽ chạy tiếp. Nhập tìm kiếm, chọn sách, chạm, vuốt hoặc bấm điều khiển thủ công sẽ dừng vùng đó cho tới khi chọn phát lại. Việc này giữ nguyên vị trí đang đọc và từ khóa đang nhập.

Khi trang ở nền, khu vực ra khỏi màn hình, menu hoặc hộp thoại đang mở, bộ hẹn không tự tiến nội dung. Khi bật giảm chuyển động của hệ thống, trình chiếu tự động tắt và vẫn dùng được các nút chuyển thủ công.

Đã dùng Codebase Memory trước sửa và tiếp tục áp dụng ponytail full cùng frontend-expert. Chuyển động mới thuộc nhóm Carousel & Continuous Flow, theo các mẫu filmstrip và fade-carousel. Các con số nhịp là lựa chọn ban đầu cho bản này.

npm test đạt 126 đường dẫn và 732 URL. Bộ Chrome bổ sung nhóm autoplayPlayback để kiểm tra tự chuyển ảnh, lớp ảnh chồng, dừng khi nhập, kệ tự trượt, nút dừng/phát, di động, đổi chiều ở cuối và giảm chuyển động. Các nhóm tìm kiếm, tài khoản, nâng cấp trước đó và motionPlayback vẫn được giữ. Ma trận bố cục có bảy chiều rộng từ 320 đến 1440 px.

Video được ghi từ Chrome cục bộ và xuất 24 khung hình mỗi giây. Video thể hiện cách chuyển động chạy, không dùng làm phép đo FPS. Có [ảnh đầu trang sau khi tự đổi](minh-chung/v8/hero.jpg) và [kệ sau khi tự tiến](minh-chung/v8/shelf.jpg).

Chưa đo độ ổn định khung hình trên điện thoại thật hoặc kiểm định trình đọc màn hình đầy đủ. Các chức năng giao dịch và giờ phục vụ vẫn theo phạm vi mô phỏng. Không commit hoặc push.
