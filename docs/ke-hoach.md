# Kế hoạch dựng lại giao diện Thư viện UTH

> **[Bản trình diễn v5](nang-cap/06-ket-qua.md)** · Xem [kế hoạch nâng cấp giao diện](nang-cap/README.md) và [các nhiệm vụ mới](nang-cap/03-cong-viec.md). Các dấu hoàn thành bên dưới thuộc đợt dựng bản thử ngày 19/12/2026.

**Bản trình bày ngày 19/12/2026** · [Nguồn và nội dung cần duyệt](nguon-va-noi-dung.md) · [Kịch bản kiểm tra](kiem-thu.md) · [Bàn giao và chuyển hướng](ban-giao-va-chuyen-huong.md)

Mục tiêu của bản trình bày là để sinh viên tìm được tài liệu, biết đến đâu và biết hỏi ai. Nhà trường có thể duyệt thứ tự thông tin, cách đọc trên điện thoại và đường đi tới các hệ thống đang vận hành ngay cả khi chưa có kết nối dữ liệu.

## Bố trí thông tin

| Nơi hiển thị | Việc bạn đọc cần làm | Giới hạn đề xuất |
|---|---|---|
| Trang chủ | Tra cứu, mở dịch vụ thường dùng, đọc tin mới, xem giờ | Giữ ô tìm kiếm, 5 lối tắt, kệ sách, 3 thông báo, 3 tin và lịch 3 cơ sở. Mục dài có “Xem tất cả”. |
| Tài nguyên | Chọn loại tài liệu hoặc nguồn tra cứu | Đặt danh mục đầy đủ, tài nguyên mở và liên kết ngoài tại đây. Không đưa dãy logo lên đầu trang chủ. |
| Dịch vụ | Tìm quy trình, biểu mẫu và người hỗ trợ | Tách trang chọn dịch vụ khỏi trang hướng dẫn thao tác. Đưa PDF hoặc video vào đúng bước cần dùng. |
| Tin tức và thông báo | Xem nội dung theo nguồn, mở văn bản gốc | Phân biệt thông báo LIC với thông báo chung của trường. Mỗi bài chỉ gợi ý tối đa 3 bài khác. |
| Giới thiệu và liên hệ | Tìm cơ sở, đơn vị phụ trách và cách liên lạc | Chuyển lịch sử, nhân sự, cộng tác viên và đối tác vào trang con. |

Nếu thêm một lối tắt trên trang chủ, xác định lối tắt nào có thể thay thế hoặc gộp trước. Số lượng trên là lựa chọn thiết kế cho bản thử, có thể điều chỉnh sau khi quan sát sinh viên sử dụng.

## Các đợt thực hiện

### Đợt 0 · Bản hiện tại để trình bày

- [x] Dựng luồng tìm sách, xem chi tiết và mở nguồn chính thức cho 24 sách in và 16 tài liệu số.
- [x] Giữ 5 tin và chọn 7 thông báo, gồm 4 của thư viện và 3 của trường. Có 3 văn bản PDF mở từ trang chi tiết.
- [x] Giới hạn số tin xuất hiện cùng lúc, bổ sung đường về đầu trang và cập nhật hướng dẫn mở tài liệu số.
- [x] Chỉ rõ lịch minh họa ở từng cơ sở. Tài khoản, phiếu mượn, phòng học và gửi hỗ trợ dùng dữ liệu cục bộ.

**Mốc duyệt** — Có thể trình diễn các luồng trong [kịch bản kiểm tra](kiem-thu.md). Những thông tin chưa được xác nhận vẫn mang nhãn thử nghiệm.

### Đợt 1 · Nguồn tin và hướng dẫn thiết yếu

Đây là đợt nên làm tiếp. Có thể chuẩn bị giao diện trong khi chờ trường xác nhận nghiệp vụ.

- [x] Bổ sung liên kết danh mục đầy đủ tới OPAC và DSpace ở trang kết quả, nhất là khi không có kết quả. Giữ bộ lọc và từ khóa khi quay lại.
- [x] Chia 8 hướng dẫn gốc theo việc cần làm. Ưu tiên OPAC, thư viện số, tìm bài báo và tập huấn. Kiểm tra từng tệp trước khi bật liên kết. (Cả 8 URL trả HTTP 200 ngày 19/12/2026.)
- [x] Làm rõ cách truy cập Turnitin và kênh hỗ trợ theo nhóm người dùng. Dùng địa chỉ do trường xác nhận. (Đang dùng `courses.ut.edu.vn` và `support.ut.edu.vn`; chờ trường xác nhận số điện thoại nghiệp vụ.)
- [x] Đối chiếu nội quy, quầy tiếp nhận, giờ từng buổi và số liên hệ theo [bảng cần duyệt](nguon-va-noi-dung.md). Dùng chung dữ liệu cho trang chủ, trang cơ sở, FAQ và các biểu mẫu. (Đã gom về `siteInfo` và `campuses`, giữ nhãn chờ xác nhận cho nội quy và lịch.)

**Mốc duyệt** — Một bạn đọc tìm được tài liệu nằm ngoài danh mục mẫu, mở được hướng dẫn và tìm được nơi hỗ trợ. Không có màn hình trình bày thời hạn, phí hoặc lịch minh họa như quy định chính thức.

### Đợt 2 · Hoàn thiện từng trang con

- [x] Bổ sung đường dẫn tới 6 nhóm còn thiếu trong kho số. Kiểm tra 18 mục tài nguyên mở chưa trùng URL với bản mới. Nhóm theo ngôn ngữ và điều kiện truy cập. (Còn `luanvan.moet.gov.vn` tạm giữ chờ kiểm tra tay.)
- [x] Mỗi cơ sở dùng một mẫu gồm địa chỉ, bản đồ, từng quầy, giờ, tiện ích và ảnh đã xác nhận. Chỉ hiện số ghế hoặc máy tính khi có dữ liệu được duyệt. (Đã ẩn số ghế/số máy chờ duyệt.)
- [x] Bổ sung lịch sử Trung tâm, chức năng từng bộ phận và thông tin liên hệ công vụ. Danh sách nhân sự, cộng tác viên và logo đối tác chỉ dùng khi được duyệt. (Đã thêm mốc 1991–2021 và 2 bộ phận; không đưa thông tin cá nhân.)
- [x] Nếu kho tin tăng, bổ sung lọc năm, phân trang và tìm tiêu đề. Dùng mã bài ổn định trước khi cho phép sắp xếp hoặc nhập thêm hàng loạt. (Giữ tương thích mã cũ `#/thong-bao/0..6` và `#/tin-tuc/0..4`.)

**Mốc duyệt** — Tìm được từng mục từ menu hoặc chân trang. Trang chủ giữ nguyên số khối. Liên kết cũ vẫn mở đúng bài sau khi thêm tin.

### Đợt 3 · Chuẩn bị bàn giao giao diện

- [x] Chạy [kiểm tra trên máy và điện thoại](kiem-thu.md). Ghi lỗi kèm trang, độ rộng, thao tác, kết quả thực tế và cách tái hiện. (Xem mục 4 trong [bàn giao và chuyển hướng](ban-giao-va-chuyen-huong.md).)
- [x] Lập bảng đường dẫn cũ → mới cho các bài còn giá trị, các trang dịch vụ và tệp được chia sẻ. Ghi rõ trang nào giữ nguyên trên hệ thống của trường.
- [x] Bàn giao mã nguồn, bản chạy cục bộ, danh sách nguồn, nội dung chờ duyệt và các thao tác đang giả lập. Đánh dấu riêng phần có thể dùng để trình chiếu và phần đã được phép công bố.

**Mốc duyệt** — Người nhận có thể tự mở bản thử và biết chính xác thao tác nào sẽ rời trang, thao tác nào chỉ tác động lên trình duyệt.

### Khi trường triển khai thật

Đây là phạm vi riêng sau khi duyệt giao diện. Xác định hệ thống nào chịu trách nhiệm đăng nhập, tồn kho, mượn trả, đặt phòng, tiếp nhận liên hệ và xuất bản tin. Nếu dịch vụ chưa có giao diện kết nối, dùng liên kết chính thức hoặc ẩn thao tác chưa hoạt động khi công bố. Không dùng thông báo thành công giả cho giao dịch thật.

Mỗi kết nối cần thử với tài khoản kiểm thử của trường, gồm trường hợp hết phiên, không có quyền, không còn bản sách hoặc phòng đã có người đặt. Việc này không cản trở duyệt giao diện.
