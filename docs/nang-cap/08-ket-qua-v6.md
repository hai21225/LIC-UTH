# V6 · Xử lý 18 điểm sau đối chiếu UTH-FE

Bản trình diễn ngày 20/12/2026. [Mở trang chủ](../../index.html) · [Bản ZIP](../../Thu-vien-UTH-v6.zip) · [Báo cáo gốc](07-doi-chieu-v5.md) · [Ảnh toàn trang](minh-chung/v6/full.jpg)

Đã triển khai lần lượt P1, P2 và P3 trên cấu trúc HTML, CSS và JavaScript sẵn có. Áp dụng AGENTS.md tại workspace, Codebase Memory trước sửa, ponytail mức full và frontend-expert. Giữ dữ liệu và các đường học liệu. Giao dịch trong bản trình diễn tiếp tục là mô phỏng cục bộ.

## Đối chiếu từng điểm

| Mã | Mức | Thay đổi |
|---|---|---|
| 01 | P1 | Lưu ngữ cảnh trang trong phiên duyệt. Back khôi phục ô nhập, nhóm học liệu, cơ sở, vị trí kệ, cuộn trang và liên kết sách vừa mở. Dữ liệu tài khoản và chi tiết được dựng từ trạng thái mới. |
| 02 | P1 | Sắp xếp dùng từ khóa đang nhập. Nâng cao nhận bộ lọc nháp. Gửi ô tra cứu kết hợp bộ lọc hiện tại. |
| 03 | P1 | Sự kiện lưu từ tab khác cập nhật nút lưu khi hộp xác nhận đang mở, giữ hộp và tiêu điểm. Thao tác xác nhận vẫn đọc lại dữ liệu trước khi ghi. |
| 04 | P1 | Hai đầu kệ xác định từ thẻ đang nhìn thấy. Theo dõi đổi kích thước kệ để cập nhật khi chuyển từ desktop sang mobile. |
| 05 | P1 | Nút hết đường đi có aria-disabled, giữ được tiêu điểm. Không thực thi cuộn khi bị vô hiệu. Có chỉ báo vị trí trên tổng tài liệu. |
| 06 | P1 | Chuyển tiếp đường kết quả gốc khi mở sách cùng chủ đề. Liên kết quay lại giữ từ khóa và bộ lọc. |
| 07 | P1 | Giờ mở cửa dẫn vào đúng cơ sở đã chọn. Trang chi tiết đặt tên, địa chỉ và lịch trước ảnh trên mobile. Có lựa chọn cơ sở tại chỗ. |
| 08 | P2 | Gợi ý học liệu và dịch vụ trong ô nhập. Từ khóa dịch vụ như gia hạn ưu tiên khớp cụm đầy đủ trong học liệu, tránh 22 kết quả từ mảnh từ rời. Liên kết dịch vụ vẫn hiện khi gửi. |
| 09 | P2 | Mã học liệu tồn tại ngoài nhóm được báo ngay dưới phạm vi tìm, kèm nút tìm trong tất cả học liệu. Không đưa gợi ý dịch vụ chung lên trước cách khắc phục bộ lọc. |
| 10 | P2 | Gợi ý ô nhập thay theo Nhan đề, Tác giả, Chủ đề, Mã tài liệu. Trong kho số, nhãn mặc định ghi Toàn bộ kho số. |
| 11 | P2 | Phạm vi tìm có lời dẫn riêng. Kệ có số lượng từng nhóm và chỉ báo vị trí. Hai nhóm hoạt động độc lập để giữ từ khóa. |
| 12 | P2 | Tên học liệu trên kệ được đọc đầy đủ, giữ tác giả, năm và loại. Không thay bìa gốc. Thẻ tự bố trí theo độ dài nội dung. |
| 13 | P2 | Điều khiển kệ nằm cùng chỉ báo vị trí ở cuối kệ. Nút tìm của hộp nâng cao bám đáy vùng cuộn. |
| 14 | P2 | Khu tài nguyên đổi thành ba việc riêng, gồm tìm bài báo, đọc từ xa và tìm nguồn mở. Kho thông báo có nhãn đích cụ thể. Không tự tạo thông báo khẩn. |
| 15 | P3 | Cân lại tỷ lệ chữ, khoảng cách, vùng tối và vị trí ảnh trên mobile. Rút gọn ở 320 px để bìa sách còn bắt đầu trong khung 640 px. |
| 16 | P3 | Phân nhóm liên hệ trong menu mobile, dùng nhãn đích cụ thể, giảm độ nổi của tên tác giả ở sách in. Chuẩn hóa điều khiển kệ và chú thích. |
| 17 | P3 | Chờ ảnh cơ sở sẵn sàng rồi chuyển nhẹ. Bỏ phản hồi ảnh cũ khi đã chuyển trang. Chế độ giảm chuyển động đưa thời gian chuyển về 0. |
| 18 | P3 | Bổ sung nhóm kiểm thử upgrade cho các tình huống mới, giữ bộ kiểm tra dữ liệu và ma trận URL trên bảy chiều rộng. |

## Kiểm chứng

- npm test đạt 126 đường dẫn và 732 URL. Số URL tăng do các gợi ý mới tạo thêm lối vào có từ khóa. Số này mô tả các biến thể được dựng và kiểm tra, không phải số luồng người dùng.
- check-browser.cjs có bốn nhóm, gồm searchAndSync, library, upgrade và layout. Nhóm upgrade kiểm tra các lỗi P1, gợi ý, nhãn mã tài liệu, mã ngoài phạm vi, tên kệ dài và hộp nâng cao.
- Ma trận gồm 320, 375, 390, 768, 1024, 1366 và 1440 px. Kiểm tra chiều rộng, tiêu đề chính, biểu tượng trống và giá trị thiếu trên các URL.
- Gói chạy có 117 tệp, đã giải nén riêng và so SHA-256 từng tệp với nguồn. Bộ Chrome được chạy lại từ bản giải nén.
- Ảnh minh chứng ở [1440](minh-chung/v6/home-1440.jpg), [1366](minh-chung/v6/home-1366.jpg), [768](minh-chung/v6/home-768.jpg), [390](minh-chung/v6/home-390.jpg), [320](minh-chung/v6/home-320.jpg), [gợi ý](minh-chung/v6/suggestions.jpg), [lịch cơ sở](minh-chung/v6/hours.jpg), [mã ngoài nhóm](minh-chung/v6/scope.jpg), [kệ đọc tên đầy đủ](minh-chung/v6/shelf.jpg).
- Bìa đầu trên ảnh kiểm tra bắt đầu khoảng 615 px ở 320 × 640, 707 px ở 390 × 844 và 710 px ở 1440 × 900. V6 dành thêm diện tích cho gợi ý và phân biệt phạm vi so với v5.

## Rà chất lượng

| Hạng mục | Kết quả |
|---|---|
| Hệ màu, kiểu chữ, bán kính | Dùng hệ màu LIC và hai họ phông cục bộ sẵn có. Điều khiển giữ kích thước khi đổi trạng thái. |
| Phân cấp | Tra cứu là hành động chính. Duyệt kệ, nguồn học thuật và cơ sở nằm thành các vùng riêng. |
| Responsive | Đã kiểm tra bảy chiều rộng, nút chính trên mobile, menu, bộ lọc và kệ cuộn. |
| Bàn phím | Đã kiểm tra Tab, Escape, hộp thoại, nút kệ và khôi phục tiêu điểm. Liên kết gợi ý dùng phần tử a gốc. |
| Chuyển động | Đã kiểm tra phản hồi ảnh và thiết lập giảm chuyển động. |
| Trạng thái | Có kết quả rỗng, mã ngoài nhóm, hết sách, dữ liệu cũ và cảnh báo khi không thể lưu. |
| Phạm vi giao diện | Đây là cổng thư viện. Tiếp tục dùng Tài khoản để mở hồ sơ mẫu. Không bổ sung theme hoặc danh mục tài khoản không phục vụ yêu cầu. |

V6 khắc phục những đứt đoạn đã tái hiện trong v5 và bổ sung khả năng tìm theo nhu cầu. Ô tra cứu mở và các thao tác học liệu vẫn là lợi thế so với UTH-FE. Nhận định về vẻ đẹp và mức độ vượt trội toàn diện cần được người dùng duyệt trên các ảnh và bản chạy. Chưa có nghiên cứu người dùng hoặc phép đo so sánh cùng tác vụ giữa hai sản phẩm.

Chưa kiểm định WCAG đầy đủ, trình đọc màn hình, zoom trình duyệt 200%, bàn phím ảo hoặc thao tác vuốt trên thiết bị thật. Thông tin nghiệp vụ, lịch và quyền sử dụng tài sản cần nhà trường duyệt khi triển khai thật. Không commit hoặc push.
