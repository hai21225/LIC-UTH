# Nâng cấp giao diện Thư viện UTH

**Mới nhất** · [V8 tự trượt kệ và trình chiếu ảnh cơ sở](10-tu-dong-trinh-chieu-v8.md).

**Mới nhất** · [V7 có chuyển động cho đầu trang, kệ và cơ sở](09-chuyen-dong-v7.md).

**Mới nhất** · [V6 đã xử lý 18 điểm sau đối chiếu](08-ket-qua-v6.md). Báo cáo v5 bên dưới được giữ làm mốc.

**Trạng thái** · Đã dựng [bản trình diễn v5 và kiểm tra P0–P5](06-ket-qua.md). Các số đo trong phần đánh giá ban đầu thuộc phiên bản trước. Tài liệu phục vụ buổi trao đổi với giảng viên và các đợt phát triển tiếp theo. Các quyết định bên dưới là đề xuất của nhóm thiết kế, chưa phải quy chuẩn do trường ban hành.

| Bạn cần làm gì? | Mở tài liệu |
|---|---|
| Xem v5 đã vượt UTH-FE ở đâu và 18 điểm cần xử lý tiếp | [Đối chiếu trực tiếp sau nâng cấp](07-doi-chieu-v5.md) |
| Xem bản mẫu đang vướng ở đâu và phần nào cần giữ từ LIC | [Đối chiếu ba phiên bản và điểm nghẽn](05-diem-nghen.md) |
| Trao đổi với thầy về nhận xét “hiện đại lên em” | Đọc trang này và [định hướng thị giác](01-thiet-ke.md) |
| Dựng giao diện, quyết định từng nút dẫn đi đâu | [Đặc tả màn hình và trạng thái](02-man-hinh.md) |
| Chọn việc tiếp theo, xem điều kiện bắt đầu và kết thúc | [Danh sách nhiệm vụ theo đợt](03-cong-viec.md) |
| Chạy thử, báo lỗi, kiểm tra trước khi gửi | [Kịch bản nghiệm thu và biên bản](04-nghiem-thu.md) |

## Đề xuất để trao đổi với giảng viên

> Em đề xuất giữ màu xanh UTH và ảnh phòng đọc thật, dùng một thanh điều hướng gọn trên ảnh nền, đặt ô tra cứu ngay trong màn hình đầu tiên. Sau đó sinh viên có thể duyệt kệ học liệu, tìm theo chủ đề và chọn cơ sở. Những thông báo ảnh hưởng đến việc sử dụng thư viện được ưu tiên. Em sẽ trình bày cả bản điện thoại và luồng tìm một cuốn sách để thầy đánh giá giao diện qua thao tác cụ thể.

Trang [UTH-FE thầy gửi](https://lytrungtruc04.github.io/UTH-FE/) cho thấy cách tạo ấn tượng bằng ảnh lớn, tiêu đề có phân cấp, thanh điều hướng đổi nền khi cuộn và các phần sáng tối xen kẽ. LIC phục vụ cả người lần đầu đến thư viện lẫn người quay lại nhiều lần để tra cứu. Vì vậy, ô nhập từ khóa phải dùng được ngay khi mở trang. Giữ các chức năng đang hữu ích ở trang kết quả và mang một phần thông tin ấy lên kệ sách.

### Ba câu hỏi cho lần xem mẫu đầu

1. Với hai ảnh chụp 1440 × 900 và 390 × 844, thầy có nhận ra đây là thư viện UTH và thấy ngay nơi tìm giáo trình không?
2. Khi xem tiếp, thầy muốn ưu tiên khám phá học liệu, lịch phục vụ hay một thông báo cụ thể của LIC? Đề xuất mặc định là học liệu, kèm đường tắt xem giờ.
3. Phiên bản logo nào được dùng trên nền ảnh? Nếu chưa có bản phù hợp, giữ logo gốc trên nền sáng. Ghi riêng phản hồi về nhận diện và xác nhận về nghiệp vụ.

## Vấn đề cần giải quyết

Các số đo dưới đây lấy từ lần xem giao diện hiện hành trước khi thêm dòng chú thích cuối trang. Số đo mô tả bố cục, chưa phản ánh hành vi của sinh viên. Không dùng tổng chiều cao trang cũ làm chỉ tiêu nghiệm thu.

| Quan sát | Hệ quả cần kiểm tra | Quyết định cho bản mới |
|---|---|---|
| Đầu trang desktop có hai tầng cao khoảng 120 px, tiếp theo là hai mảng xanh và ảnh tách rời | Thanh liên hệ cạnh tranh với công cụ chính | Một hàng điều hướng, ảnh phòng đọc làm nền liền mạch. Liên hệ vẫn truy cập được từ menu và chân trang |
| Trên 1440 px, ảnh tin chính khoảng 633 × 324 px, mỗi bìa 160 × 210 px. Cỡ chữ tiêu đề tin 26 px, tên sách 15 px | Một bài tin thu hút hơn cả hàng sách | Dành toàn chiều rộng cho tài liệu. Tên và tình trạng đọc được trước khi mở chi tiết |
| Ba thông báo và ba tin đầu trang đều thuộc cấp trường | Thông tin chỉ có tại thư viện khó tìm | Chọn theo nguồn LIC, giá trị sử dụng và thời hạn. Giữ kho đầy đủ ở trang riêng |
| Trên 390 × 844, bìa đầu bắt đầu quanh y = 773 px, giờ cụ thể đầu tiên quanh y = 2586 px | Cuộn lâu nếu bỏ qua lối tắt | Bỏ ảnh tách rời sau ô tìm, đặt lối tắt có chữ “Giờ mở cửa”, chỉ hiển thị chi tiết một cơ sở mỗi lần |
| Chức năng lưu và trạng thái sách có ở kết quả nhưng thiếu trên kệ | Bạn đọc phải mở thêm trang để quyết định | Dùng chung thông tin sách và phản hồi lưu. Duy trì đúng nhóm, vị trí cuộn và tiêu điểm sau thao tác |

## Phạm vi và thứ tự bàn giao

| Mốc | Sản phẩm có thể xem | Điều kiện đi tiếp |
|---|---|---|
| M0 · Hiện trạng | Ảnh đối chiếu, dữ liệu thử, sơ đồ điều hướng | Biết những liên kết, dữ liệu và hành vi cần giữ |
| M1 · Màn hình đầu | Bản desktop và mobile có tìm kiếm, menu, lối tắt và chân trang | Có thể gõ từ khóa, mở kết quả thật của bản mẫu và quay lại |
| M2 · Trang chủ | Kệ sách, tài nguyên, chủ đề, cơ sở, cập nhật LIC | Chọn đúng học liệu, lưu, đổi cơ sở và đến đúng dịch vụ |
| M3 · Trang con | Tìm kiếm, chi tiết, tài khoản, đặt phòng và các trang thông tin đồng bộ | Hoàn tất luồng in, số và dịch vụ với dữ liệu thử |
| M4 · Bản trình bày | Bằng chứng kiểm thử, hướng dẫn và danh sách tồn đọng | Mở được từ thư mục giải nén, biết rõ thao tác mô phỏng và liên kết ngoài |

**Ưu tiên cho lần xem đầu** là M0 → M1 → kệ học liệu của M2. Cho thầy xem một luồng dùng được từ đầu đến chi tiết sách. Có thể tiếp tục dùng trang chi tiết hiện hành ở mốc này. Không cần chờ hoàn thiện hiệu ứng hay toàn bộ trang con.

### Ranh giới của bản nâng cấp

- Giữ HTML, CSS, JavaScript và các đường dẫn dạng `#/`. Bản trình bày vẫn mở được từ `index.html` và máy chủ cục bộ.
- Dữ liệu tra cứu hiện có 24 sách in và 16 tài liệu số. Dữ liệu OPAC chụp ngày 19/12/2026. Không suy rộng thành quy mô của thư viện hoặc số bản còn ở thời điểm truy cập.
- Lưu, đặt mượn, gia hạn, đặt phòng, liên hệ là mô phỏng trên trình duyệt. Giữ khóa `uth-library-demo-v1` và khả năng đọc dữ liệu cũ. Không đặt lại dữ liệu của người dùng để thử giao diện.
- Đăng nhập thật, đồng bộ kho, thanh toán, gửi thư, máy chủ giao dịch, công bố website và thay đổi hạ tầng thuộc phạm vi khác. Bản trình bày không thay đổi trạng thái của các hệ thống UTH.
- Gợi ý khi nhập, chế độ lưới/danh sách và lọc hướng dẫn là phần mở rộng có nhiệm vụ riêng. Ảnh nền tĩnh là lựa chọn mặc định. Chưa đưa video nền, chữ chạy và thống kê trang trí vào kế hoạch.

## Quan hệ với tài liệu cũ

[Kế hoạch ngày 19/12](../ke-hoach.md) và [kịch bản cũ](../kiem-thu.md) mô tả bản đang chạy. Những ô đã đánh dấu ở đó chỉ áp dụng cho bản đó. Khi thực hiện nâng cấp, dùng [danh sách mới](03-cong-viec.md) để theo dõi thay đổi bố cục. Tiếp tục dùng [bảng nguồn](../nguon-va-noi-dung.md) cho nội dung cần xác nhận và [bảng chuyển hướng](../ban-giao-va-chuyen-huong.md) cho liên kết cũ. Nếu có khác biệt về giờ, tên cơ sở hoặc quy định, giữ nhãn minh họa và ghi điểm cần xác nhận.

### Nhật ký quyết định

| Chủ đề | Lựa chọn ban đầu | Khi nào cần xem lại |
|---|---|---|
| Màn hình đầu | Ảnh thực, ô tra cứu luôn mở | Nếu chữ khó đọc hoặc điện thoại không thấy nút tìm, giảm phần trang trí trước |
| Kệ học liệu | Phân nhóm theo dữ liệu hiện có | Nếu LIC cung cấp phân loại giáo trình in riêng, rà lại tên nhóm và liên kết |
| Tin và thông báo | Nội dung của LIC có ngày rõ ràng | Khi có lịch thay đổi khẩn, ưu tiên thông báo đang hiệu lực |
| Màu và logo | Dùng tài sản hiện có, màu phụ thử nghiệm | Khi trường cung cấp bộ nhận diện, đối chiếu trước khi thay |
| Kết quả buổi duyệt | Chưa ghi nhận | Ghi ngày, người góp ý, màn hình, quyết định, mã nhiệm vụ và lý do thay đổi |
