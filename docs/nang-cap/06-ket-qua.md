# Thư viện UTH · Bản trình diễn v5

**20/12/2026** · [Trang chủ](../../index.html) · [Ảnh toàn trang](minh-chung/v5-full.jpg) · [Báo cáo gốc](05-diem-nghen.md) · [Danh sách công việc](03-cong-viec.md)

Bản này dùng cho buổi duyệt giao diện. LIC cung cấp nội dung và nhận diện. UTH-FE gợi ý cách phân tầng thông tin. Người xem có thể tra cứu, mở biểu ghi và thử các thao tác mà không cần tài khoản thật. Giao dịch chỉ lưu tại trình duyệt. Liên kết đến OPAC, DSpace, bản đồ và tài liệu bên ngoài cần mạng.

## Kịch bản trình thầy trong ba phút

1. Mở `index.html`. Đổi ảnh cơ sở, gõ **logistics** và nhấn Enter. Chỉ ra 7 kết quả, ngày chụp số bản và hai đường tìm trong kho của trường.
2. Mở **27290**, lưu và chọn **Đặt mượn thử**. Xem phiếu, thử gia hạn một sách đang mượn. Quay lại kệ để so với cuốn **27265** đã hết.
3. Chọn **Luận văn** trên kệ rồi **Xem tất cả**. Mở một tài liệu số để xem nguồn DSpace. Thử tìm **Turnitin** để thấy đường vào dịch vụ.
4. Chọn **An Khánh** trong phần giờ mở cửa. Xem phòng, lịch và đường đi. Chọn một ngày làm việc trong 30 ngày tới và lưu lịch phòng mẫu. Mở Tài khoản để hủy.
5. Thu cửa sổ xuống 390 px. Mở menu, thử tìm theo loại, đổi nhóm học liệu và kiểm tra tài liệu đã lưu. Chỉ dùng nút đặt lại khi muốn xóa dữ liệu thử của trình duyệt này.

## Thay đổi theo ưu tiên

Các số trong bảng là mã của [48 điểm đã kiểm kê](05-diem-nghen.md). P0–P5 là thứ tự xử lý của đợt này. Các hạng mục cần trường xác nhận được tách khỏi kết quả thử cục bộ.

| Mức | Mã | Kết quả trong bản trình diễn |
|---|---|---|
| P0 | 01–02, 07, 11, 29, 37 | Đọc lại trạng thái trước khi ghi, dùng Web Locks khi có và đồng bộ sự kiện lưu giữa các tab. Lọc bản ghi hỏng, giữ bản sao khi bộ nhớ cho phép. Giữ mã 9 và 23. Lưu tại chỗ giữ bản nháp và tiêu điểm. Bỏ lưu mục cuối chuyển tới liên kết tra cứu. |
| P0 | 13–14 | Một người chỉ giữ một phòng trong một khung giờ, kể cả khác cơ sở. Kiểm tra lại ca khi lưu. Đây là quy tắc mô phỏng. |
| P1 | 03–06, 08–10, 12, 22–23 | Ẩn lọc sách in trong kho số, giữ sắp xếp và từ khóa kể cả 0, chuẩn hóa tham số sai. Đóng danh sách khi Tab ra ngoài. Chuỗi dài tự xuống dòng. Giữ điều kiện khi trở lại kho tin. Di chuyển nút hỗ trợ khi màn hẹp và đổi viền tiêu điểm trên nền tối. |
| P1 | 30 | Chủ đề có chỉ số ổn định. Ánh xạ điểm nhận mẫu theo mã sách. Mã kho gốc vẫn nằm trong chi tiết. |
| P2 | 15–16, 19, 42 | Logo LIC trên nền trắng, bốn nhóm menu, liên hệ trong menu mở rộng và chân trang. Tìm kiếm ngay trên ảnh, tách Giáo trình số khỏi toàn bộ Thư viện số. Đưa Hỗ trợ bạn đọc vào Dịch vụ, phân biệt số nghiệp vụ và số chung. |
| P3 | 17–18, 20–21, 43 | Kệ Sách in, Giáo trình số, Luận văn và Tạp chí có 24, 8, 4 và 4 mục. Có nút lưu, giới hạn đầu cuối, trạng thái hết sách, năm và tác giả. Duyệt 12 chủ đề. Ảnh, lịch, địa chỉ, bản đồ và đặt phòng cùng cơ sở. Trang chủ chọn một tin và ba thông báo lưu trữ của LIC. Kho vẫn có 5 tin, 7 thông báo. |
| P4 | 41, 44–47 | Đưa phạm vi mẫu, ngày tồn kho và liên kết tìm tiếp lên trước danh sách. Gợi ý dịch vụ theo từ khóa sau khi tìm. Thêm hướng dẫn xuất trình thẻ và báo máy hỏng. Gắn nhãn thử cho phiếu, gia hạn, lịch phòng và liên hệ. |
| P4 | 24, 35–36, 39–40 | Giữ trang chờ và lối hỗ trợ. Chỉ dùng lịch, địa chỉ và nghiệp vụ mẫu. Chưa có xác thực hay đồng bộ kho trực tiếp. Không sửa website LIC và không bổ sung nội dung thiếu ở nguồn. |
| P5 | 25–28, 48 | Áp dụng AGENTS.md tại workspace. Kiểm thử theo đích liên kết, dữ liệu kệ và thao tác Chrome. Kiểm tra hai kênh chung trên từng thẻ cộng tác viên. Tài liệu mới có trong workspace và gói hồ sơ riêng. |
| P5 | 31–34, 38 | Chỉ nạp hai họ phông, giảm biểu tượng, yêu cầu kiểm tra lại cache. Hỗ trợ đường cũ sau dấu #. Hai tên cơ sở chưa rõ dẫn đến danh sách. Thư viện điện tử có một đích chính và liên kết sang lịch. Giữ riêng sáu ZIP cũ. |

## Bằng chứng

| Màn hình | Trước · 188bd73 | Sau · v5 |
|---|---|---|
| Trang chủ | [1440](minh-chung/check-current-1440.jpg) · [390](minh-chung/check-current-390.jpg) | [1440](minh-chung/v5-1440.jpg) · [768](minh-chung/v5-768.jpg) · [390](minh-chung/v5-390.jpg) · [320](minh-chung/v5-320.jpg) |
| Logistics | [1440](minh-chung/before-logistics-1440.jpg) · [390](minh-chung/before-logistics-390.jpg) | [1440](minh-chung/v5-logistics-1440.jpg) · [390](minh-chung/v5-logistics-390.jpg) |
| Sách 27290 | [1440](minh-chung/before-27290-1440.jpg) · [390](minh-chung/before-27290-390.jpg) | [1440](minh-chung/v5-27290-1440.jpg) · [390](minh-chung/v5-27290-390.jpg) |

Đã thử ảnh lệch phải ở [1440](minh-chung/alternative-1440.jpg) và [390](minh-chung/alternative-390.jpg). Hai cách giữ cùng diện tích tìm kiếm. Phương án tràn nền giữ được nhiều chi tiết phòng đọc hơn trên điện thoại. Nền xanh dự phòng vẫn cho phép tìm 27290 khi chặn tải ảnh.

| Tọa độ từ đầu trang, px | 1440 trước → sau | 390 trước → sau |
|---|---|---|
| Ô nhập | 330 → 330 | 229 → 248 |
| Bìa đầu | 668 → 655 | 773 → 688 |
| Chi tiết cơ sở | 1805 → 1764 | 2259 → 2069 |
| Thông báo đầu | 668 → 2317 | 1144 → 3276 |
| Chân trang | 2604 → 3110 | 4020 → 3845 |

Ở 320 × 640, bìa đầu lên từ 789 đến 604 px. Đường Giờ mở cửa nằm ngay sau ô tìm. Thông báo được đưa xuống sau khu học liệu và cơ sở. Kho tin và thông báo vẫn mở trực tiếp từ menu.

- `npm test` đạt 126 đường dẫn và 349 URL, gồm biến thể bộ lọc và liên kết nội bộ. Kiểm tra đích cũ riêng trong `check.cjs`. Trước nâng cấp có 126 đường dẫn và 367 URL. Số biến thể thay đổi theo liên kết được dựng.
- `node check-browser.cjs` đạt trên workspace và bản giải nén. Với mỗi chiều rộng 320, 375, 390, 768, 1024, 1366, 1440 px, Chrome dựng 349 URL và kiểm tra tiêu đề chính, chiều rộng, biểu tượng trống và giá trị thiếu. Kiểm thử tương tác chạy trên các luồng chọn lọc, gồm hai tab, hồ sơ cũ, chặn lưu trữ, nhập liệu, điều hướng bàn phím, lưu cuối kệ, gia hạn, đặt và hủy, liên hệ mẫu.
- Kiểm tra thêm ở 390 px cho đặt mượn, lọc luận văn, đặt phòng, Chủ nhật, hủy lịch và quay về kho tin đã lọc. Thử liên kết bản quyền ở 320, 390, 900, 901, 1366 và 1440 px. Thử cuộn kệ khi bật và tắt chuyển động.
- Đo một lần trên Chrome cục bộ với hồ sơ mới, cộng kích thước tệp được yêu cầu trước khi cuộn. 1440 px giảm từ 1.130.848 xuống 757.172 byte. 390 px giảm từ 930.624 xuống 769.622 byte. Phông giảm từ 15 xuống 12 tệp. `icons.js` giảm từ 105.606 xuống 84.726 byte. Đây là số đo tệp cục bộ, không dự báo tốc độ mạng thực tế.
- Gói chạy `Thu-vien-UTH-v5.zip` có 117 tệp, 6.530.676 byte. Đã giải nén vào thư mục riêng và so SHA-256 từng tệp. SHA-256 của ZIP là `F656F998E3704BB7A13C2EB5573133D41B5268935705A1A5DACA61C13FF37F2A`.

## Giới hạn và việc còn lại

- E02 và E04 còn mở. Khung 683 × 384 ở tỷ lệ điểm ảnh 2 hiển thị vừa trên bảy trang thử. Khi ép riêng CSS `body.style.zoom=2` ở 1366 px, trang tràn ngang do quy tắc theo chiều rộng màn hình chưa chuyển. Bản phát hành không ép thuộc tính này. Chưa xác nhận bằng zoom trình duyệt 200%, trình đọc màn hình, thao tác vuốt trên máy thật hoặc kiểm định WCAG đầy đủ.
- Cần nhà trường chốt thông tin cơ sở, giờ từng buổi, nghỉ lễ, quy định mượn, quyền truy cập và sử dụng hình ảnh nếu triển khai thật. Chưa kiểm thử máy chủ Vercel hoặc toàn bộ đích ngoài. Web Locks phụ thuộc trình duyệt. Trình duyệt chặn bộ nhớ chỉ giữ dữ liệu đến khi tải lại.
- Các mục tùy chọn F01–F03 nằm ngoài đợt này, gồm gợi ý trong lúc gõ, chuyển kiểu hiển thị kết quả và lọc hướng dẫn. Tham khảo [nguồn cần duyệt](../nguon-va-noi-dung.md) và [bảng đường dẫn](../ban-giao-va-chuyen-huong.md).
