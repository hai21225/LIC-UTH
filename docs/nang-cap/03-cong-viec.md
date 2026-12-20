# 03 · Danh sách nhiệm vụ triển khai

[Tổng quan](README.md) · [Thiết kế](01-thiet-ke.md) · [Màn hình](02-man-hinh.md) · [Kịch bản kiểm tra](04-nghiem-thu.md)

Mỗi ô là một việc có thể giao, làm và kiểm tra độc lập sau khi đủ điều kiện. Các ô đã đánh dấu ghi nhận phần đã triển khai cho bản v5. Ô còn trống gồm cả các mục mới thực hiện một phần. Xem [phạm vi đã kiểm tra và việc còn lại](06-ket-qua.md). Mã trong ngoặc vuông cuối dòng trỏ tới kịch bản kiểm tra trong tài liệu 04.

## Cách sử dụng

1. Chọn nhiệm vụ có đủ mã phụ thuộc. **Bắt đầu với A01**, tiếp theo làm A02–A04. Sau A01 có thể kiểm kê dữ liệu và xác định lối vào độc lập.
2. Đọc phần tương ứng trong đặc tả, xác định ảnh trước, màn hình liên quan, dữ liệu mẫu và bài kiểm tra đang ràng buộc giao diện cũ. Các tệp dưới đây chỉ là điểm bắt đầu.
3. Khi thay cấu trúc HTML, cập nhật bài kiểm tra tương ứng trong cùng nhiệm vụ. Giữ kiểm tra còn đúng, thay điều kiện đếm thành điều kiện kiểm tra hành vi khi phù hợp. Không đợi cuối đợt mới khôi phục kiểm thử.
4. Đánh dấu hoàn thành sau khi có đầu ra, chạy ca liên quan và lưu minh chứng. Ghi “chưa thử” nếu thiếu thiết bị, không ghi đạt thay cho chưa thử. Ghi riêng mã lỗi còn tồn.
5. Sau mỗi đợt, kiểm lại các luồng đã qua ở đợt trước. Nếu thay đổi một phần dùng chung, kiểm thêm ít nhất một trang không thuộc đợt đang làm.

**Phân công gợi ý** · Người phụ trách trải nghiệm dựng mẫu và đối chiếu bố cục. Người phụ trách giao diện xử lý mẫu trang và tương tác. Người phụ trách nội dung kiểm nguồn. Người kiểm thử ghi kết quả. Một người có thể đảm nhiệm nhiều vai trò. Không cần chia nhánh hoặc cài công cụ mới chỉ để theo dõi bảng này.

## M0 · Chốt phạm vi và dữ liệu

Đọc [báo cáo đối chiếu](05-diem-nghen.md) khi lập mốc. A02 cần phân biệt URL nguồn, tên trên menu và đích thực tế ở mục 33, 38, 40. A03 đối chiếu lịch, kho, quyền sử dụng và nhãn mô phỏng ở 35, 39, 44–46. A04 giữ các [ca kiểm bổ sung](04-nghiem-thu.md#kiem-tra-bo-sung), đặc biệt lỗi mất dữ liệu giữa hai tab và chủ đề của sách cũ. Các phát hiện mô tả phiên bản hiện hành, chưa đánh dấu hoàn thành bất kỳ nhiệm vụ nâng cấp nào.

- [x] **A01 · Lập mốc đối chiếu** — Không phụ thuộc. Ghi phiên bản đang chạy, kết quả `npm test`, chụp trang chủ, kết quả “logistics” và sách 27290 ở 1440 và 390 px. Đánh dấu vị trí ô tìm, kệ, thông báo, giờ và footer. Đầu ra là bộ ảnh có tên, kích thước và kết quả chạy kèm theo. [Q01]
- [x] **A02 · Kiểm kê đường dẫn** — Sau A01. Đối chiếu `renderPage`, `nav`, `resourceLinks`, `aboutLinks` và bảng chuyển hướng. Mỗi mục dự kiến rời header phải có nơi mở mới. Ghi cả mã bài cũ và nút trở về. [Q02, Q14]
- [x] **A03 · Kiểm kê nội dung** — Sau A01. Đối chiếu `data.js` với bảng nguồn. Ghi số lượng mỗi loại, ngày chụp OPAC, danh sách bài LIC, ảnh cơ sở, logo và quyền sử dụng cần xác nhận. Phân loại thành dùng ngay trong bản mẫu, cần nhãn minh họa, chờ công bố. [Q05, Q09, Q14]
- [x] **A04 · Lập danh sách kiểm thử bị ảnh hưởng** — Sau A01. Tìm các điều kiện trong `check.cjs` đang cố định số mục, tên tiêu đề, thứ tự menu và mẫu HTML. Gắn từng nhóm với nhiệm vụ thay đổi theo bảng cuối tài liệu. Lưu danh sách bất biến về dữ liệu và URL. [Q01, Q02]
- [x] **A05 · Chọn bố cục đầu trang** — Sau A02, A03. Dựng hai phương án ảnh theo tài liệu 01 ở desktop và mobile. Giữ cùng từ khóa, ảnh, logo và nội dung để so sánh. Chọn một dựa trên khả năng đọc, diện tích tìm kiếm và chỗ còn lại cho dịch vụ. [Q03, Q16]

**Mốc ra** · Có bằng chứng trước khi sửa, sơ đồ điều hướng, danh sách nguồn cần xem lại và một phương án để triển khai. A04 cần hoàn thành trước khi sửa mã.

## M1 · Màn hình đầu và khung dùng chung

- [x] **B01 · Chuẩn hóa màu và chữ** — Sau A04, A05. Rà biến trong `styles.css`, phông cục bộ, cỡ tiêu đề và nội dung. Tạo mẫu thử với tên tài liệu dài, liên kết, lỗi, nút chính trên nền sáng và nền tối. Chữ tiếng Việt không mất dấu hoặc bị cắt. [Q16, Q17]
- [x] **B02 · Chuẩn hóa bố cục và điều khiển** — Sau B01. Thống nhất khung, khoảng cách, nút chữ, nút biểu tượng, ô nhập, danh sách chọn, trạng thái nhấn, vô hiệu và tiêu điểm. Kiểm tra cả trang chi tiết trước khi áp dụng quy tắc chung. [Q16, Q17]
- [x] **B03 · Sắp lại điều hướng** — Sau B02. Chỉnh `nav` và `header`. Đưa bốn nhóm chính lên hàng đầu, các đích phụ vào menu mở rộng. Logo đưa về trang chủ. Đã lưu và Tài khoản vẫn có tên truy cập. Từng đích A02 mở được. [Q02]
- [x] **B04 · Chuyển liên hệ và giữ bản quyền** — Sau B03. Rà vùng `utility` trong `index.html`, điểm khởi tạo ở `app.js` và `footer`. Bỏ khoảng trống tầng cũ. Giữ điện thoại, email, địa chỉ, công vụ, hỗ trợ, copyright trái và câu minh họa có liên kết phải. [Q02, Q15]
- [x] **B05 · Hoàn thiện menu hẹp** — Sau B03. Điều chỉnh `mobile`, `closeMenus`, lớp phủ và luồng bàn phím. Mở, chuyển bằng Tab hai chiều, đóng, trở về nút mở, đổi chiều rộng khi đang mở. Không để nền tiếp tục bị khóa. [Q02, Q17]
- [x] **B06 · Dựng ảnh và tiêu đề trang chủ** — Sau B04. Rà `home`, `campusPhoto` và ảnh tải sớm. Giữ một tiêu đề chính và tên thẻ trang đúng. Có nền thay thế khi ảnh lỗi. Không tải đồng thời ảnh lớn và nhỏ cho cùng một lượt xem. [Q03, Q18]
- [x] **B07 · Đồng bộ header với ảnh** — Sau B05, B06. Rà `updateScroll`, trạng thái menu, đường vào trang con và cuộn về đầu. Logo và chữ đọc rõ trên mọi nền, không nhảy chiều cao. Không để phần đầu che tiêu điểm. [Q02, Q03, Q17]
- [x] **B08 · Tổ chức lại ô tra cứu** — Sau B06. Rà `searchBox`, `choice`, `selectCategory`, `advanced` và sự kiện gửi biểu mẫu. Thống nhất phạm vi ở desktop và điện thoại. Gửi bằng Enter và nút cho cùng truy vấn, mở rồi đóng nâng cao giữ nguyên dữ liệu. [Q03, Q04, Q05]
- [x] **B09 · Làm gọn lối tắt** — Sau B08. Rà `quick` và `home`. Đưa Giờ mở cửa vào hàng dịch vụ, trước khi có vùng mới có thể dùng `#/co-so`. Kiểm tra đủ năm đích và Hướng dẫn ở màn hình hẹp. [Q02, Q09, Q16]
- [x] **B10 · Kiểm tra M1** — Sau B07, B09. Lưu cặp ảnh trước và sau. Trình diễn tìm “logistics”, mở 27290 và quay lại. Xem lại với phông chưa tải và ở 320 px. Ghi quyết định, vị trí lỗi và nhiệm vụ sửa. [Q01–Q05, Q15–Q18]

**Mốc ra** · Có thể trình diễn phần đầu mới với kết quả hiện hành. Nếu cần buổi duyệt có cả sách ở trang chủ, hoàn thành tiếp C01–C04 trước khi chụp.

## M2 · Khám phá học liệu và sử dụng thư viện

- [x] **C01 · Tách dữ liệu kệ** — Sau B10. Dùng `featuredBooks` và từng loại trong `digitalBooks`. Xác định thứ tự, giới hạn, đích xem đủ và trạng thái thiếu dữ liệu. Không đổi `books`, mã hoặc thứ tự gốc của chủ đề. [Q05, Q06]
- [x] **C02 · Đồng bộ thẻ sách** — Sau C01. Rà `cover`, `bookCard`, `digitalRow`, `quickSave`. Hiện loại, năm, tác giả, tình trạng kèm ngày cho sách in. Giữ nút lưu độc lập với liên kết mở. Kiểm tra 27290, 27265, 3869 và tên dài. [Q06, Q07]
- [x] **C03 · Điều hướng kệ** — Sau C02. Rà `shelf`, `offset` và thao tác trước/sau. Chuyển nhóm về đầu, không lặp sách khi nhóm ngắn. Vuốt và các nút đều dùng được. Danh mục tìm kiếm không đổi theo kệ. [Q06, Q16]
- [x] **C04 · Giữ trạng thái sau khi lưu** — Sau C03. Rà `save`, `finish`, `render` và `persist`. Lưu ở cuối nhóm, cập nhật bộ đếm, giữ vị trí, từ khóa, nhóm, cơ sở và tiêu điểm. Bỏ mục cuối ở trang đã lưu không gây lỗi. [Q07]
- [x] **C05 · Tạo vùng tài nguyên học thuật** — Sau C01. Dùng ba nhóm số và hai trang nguồn. Có mô tả, ảnh tùy nguồn và liên kết thật. Chạm một lần hoặc Enter đến đúng đích, vẫn dùng được khi không có ảnh. [Q05, Q08]
- [x] **C06 · Duyệt theo chủ đề** — Sau C01. Dùng `subjects` hiện hành. Giữ chỉ số khi sắp xếp tên, ẩn nhóm trống, thêm đường tới danh sách đầy đủ. Xác minh chủ đề Logistics và Công nghệ thông tin. [Q08]
- [x] **C07 · Chọn cơ sở** — Sau B10. Chuyển `schedule` trên trang chủ thành ba lựa chọn và một vùng chi tiết dùng `campuses`. Rà các nơi khác gọi hàm trước khi đổi. Đổi ảnh, địa chỉ, lịch và nhãn minh họa đồng thời. [Q09]
- [x] **C08 · Nối chỉ đường và đặt phòng** — Sau C07. Rà `branch`, `booking`, `updateSlots`. Đảm bảo từng cơ sở dẫn đúng trang, đúng chỉ số và ảnh. Kiểm tra lại thao tác lưu trên kệ sau khi chọn cơ sở. [Q07, Q09, Q12]
- [x] **C09 · Chọn nội dung LIC** — Sau B10. Rà `notices`, `stories`, nguồn, ngày, trạng thái lưu trữ. Ghi danh sách mã chọn và lý do. Không đưa khảo sát hết hạn lên như thông báo mới, không sắp xếp lại kho gốc. [Q14]
- [x] **C10 · Thu gọn tin và đối tác** — Sau C09. Rà `noticeList`, `storyList`, `partnersBand`. Tối đa một hoạt động và ba thông báo. Thử khi không có bài phù hợp, giữ hai đích vào kho và đối tác ở vùng phụ. [Q14, Q15]
- [x] **C11 · Kiểm tra M2** — Sau C04, C05, C06, C08, C10. Đối chiếu thứ tự toàn trang với sơ đồ, ảnh trước và sau, đo vị trí bìa đầu và đường đến lịch ở 390 px. Thử kệ ít mục, lưu rồi đổi cơ sở và ngược lại. [Q01, Q03, Q05–Q09, Q14–Q18]

**Mốc ra** · Trang chủ dùng được từ đầu tới cuối. Nếu có ít thời gian, giữ đường dẫn thông thường thay cho hiệu ứng ảnh. Không cắt các đường vào thư viện số, giờ phục vụ hay nguồn chính thức.

## M3 · Đồng bộ trang con

- [x] **D01 · Kết quả tìm kiếm** — Sau C11. Thu gọn `results`, `resultList`. Tổng số, sắp xếp, nhãn lọc và phân trang nhìn thấy rõ. Tên tài liệu phân biệt được dù bìa giống nhau. [Q04, Q05, Q10]
- [x] **D02 · Bộ lọc và kết quả rỗng** — Sau D01. Rà `withParams`, `advanced`, `externalCatalogue`. Màn hình hẹp có cách mở và đóng lọc, gỡ từng lọc vẫn giữ từ khóa, thay lọc về trang đầu. Khi rỗng vẫn có đường mở OPAC và DSpace. [Q04, Q10, Q17]
- [x] **D03 · Chi tiết sách in** — Sau D02. Rà `detail`, `bookUrl`, `backTarget`. Đặt bìa, tên và thao tác gần nhau. Cho thấy ngày lấy số bản, kho và biểu ghi. Chặn đặt mượn khi hết. Thử liên kết trực tiếp và quay lại danh sách đã lọc. [Q10, Q11]
- [x] **D04 · Chi tiết tài liệu số** — Sau D02. Rà `digitalDetail` và `communityList`. Hiển thị đúng tác giả, đơn vị và biểu ghi. Bỏ mọi gợi ý mượn sách in hoặc tải tệp không có quyền. Kiểm tra sáu bộ sưu tập. [Q05, Q08, Q11]
- [x] **D05 · Đã lưu và tài khoản** — Sau D03, D04. Rà `account`, danh sách đã lưu và hộp xác nhận. Ưu tiên hạn trả, phiếu đặt, lịch phòng. Kiểm tra dữ liệu cũ, hủy thao tác, gia hạn thử một lần và trạng thái trống. [Q07, Q11, Q13]
- [x] **D06 · Đặt phòng và chi tiết cơ sở** — Sau D05. Rà ngày, giờ, phòng, số người và phần lịch tài khoản. Phòng vượt sức chứa hoặc không còn giờ phải có hướng xử lý. Thử tạo và hủy một lịch mẫu tại cơ sở đã chọn. [Q09, Q12, Q13]
- [x] **D07 · Tài nguyên và hướng dẫn** — Sau C11. Đồng bộ `resources`, `guide`, `guideDocList`, trang dịch vụ, CNTT, hướng dẫn và tài nguyên mở. Không mất nguồn, PDF, video và điều kiện truy cập. [Q08, Q13]
- [x] **D08 · Kho tin và bài viết** — Sau C11. Rà `news`, `newsArchiveBar`, bộ lọc, bài khác và nút lên đầu. Thử bài hết hạn, mã cũ, bộ lọc rỗng và đường về. [Q14, Q17]
- [x] **D09 · Giới thiệu, liên hệ và trang phụ** — Sau D07. Rà `contact`, `volunteersPage`, `placeholderPage` và các nhánh còn lại của `renderPage`. Có đường ra hữu ích, biểu mẫu chỉ mô phỏng, trang lỗi có cách quay về. [Q02, Q13, Q15]
- [x] **D10 · Kiểm tra M3** — Sau D06, D08, D09. Đối chiếu toàn bộ URL đã kiểm kê ở A02. Thực hiện liên tiếp luồng sách in, kho số, tài khoản và phòng trên desktop và điện thoại. Ghi khác biệt còn lại. [Q01–Q17]

## M4 · Hoàn thiện và bàn giao

- [x] **E01 · Chuyển động** — Sau D10. Đo lại khi cuộn, đổi kệ, lưu, đổi cơ sở và mở menu. Tắt chuyển động để thử chức năng tương đương. Không dùng hiệu ứng chặn nhập liệu. [Q17]
- [ ] **E02 · Kiểm tra hiển thị và truy cập** — Sau E01. Chạy ma trận chiều rộng, bàn phím, tương phản, phóng to và trình đọc màn hình nếu có. Gắn ảnh và lỗi với từng trang. [Q16, Q17]
- [x] **E03 · Tài sản, hiệu năng và ngoại tuyến** — Sau E01. Kiểm tra ảnh tải sớm, phông, kích thước tài sản, đường dẫn phân biệt hoa thường, lỗi ảnh và mở tệp trực tiếp. So sánh với mốc trước trong cùng điều kiện. [Q18]
- [ ] **E04 · Tổng kiểm tra** — Sau E02, E03. Chạy bộ tự động và các ca Q01–Q18. Kiểm lại lỗi đã sửa, phân loại phần chưa thử và nguồn cần xác nhận. Không gắn nhãn đã kiểm tra cho thao tác chưa thực hiện. [Q19]
- [x] **E05 · Hồ sơ bàn giao** — Sau E04. Cập nhật hướng dẫn sử dụng theo giao diện đã làm, bảng nguồn, ảnh trước/sau, biên bản và kịch bản trình bày. Nếu có gói bàn giao, giải nén vào thư mục riêng để thử. Ghi rõ giới hạn bản minh họa. [Q19]

## Phần mở rộng có thể chọn riêng

- [ ] **F01 · Gợi ý khi gõ** — Sau D02. Dùng dữ liệu cục bộ, hỗ trợ bộ gõ tiếng Việt và bàn phím. Chọn mục, bỏ chọn và gửi từ khóa tự do đều đúng. [Q04, Q17]
- [ ] **F02 · Chuyển lưới và danh sách** — Sau D04. Giữ truy vấn, trang, thứ tự, tiêu điểm khi đổi kiểu. Phân biệt sách in và tài liệu số. [Q05, Q10]
- [ ] **F03 · Lọc hướng dẫn** — Sau D07. Tìm theo tên và nhóm, thông báo khi rỗng, xóa từ khóa khôi phục đủ tài liệu. [Q08]

Nếu chọn F01–F03, làm trước E04 và chạy lại các ca liên quan. Nếu chưa chọn, ghi “ngoài đợt” trong biên bản. Không để nút chưa hoạt động trên bản trình diễn.

## Các điều kiện tự động cần chuyển đổi

| Điều kiện hiện tại trong `check.cjs` | Đổi cùng nhiệm vụ | Điều cần chứng minh sau thay đổi |
|---|---|---|
| Dựng `utility()+header()`, kiểm tra liên hệ ở đầu và sáu mục menu cố định | B03–B05 | Đủ đích, đúng nơi đặt liên hệ, vai trò điều hướng và cách đóng menu. Rà cả hàm dựng trang thử và ca `#main` |
| Khớp chính xác tiêu đề “Tra cứu tài liệu” khi mở `#main` | B06 | Một tiêu đề chính đúng trang, có ô tra cứu và liên kết bỏ qua điều hướng |
| Đếm bốn đường dẫn ảnh OPAC tại trang chủ | C01–C03 | Đúng nhóm, mã không lặp, mở đúng sách và có ảnh phù hợp. Kiểm số bìa thực sự thấy bằng trình duyệt |
| Đếm ba thẻ cơ sở có lớp CSS cũ | C07–C08 | Ba cơ sở chọn được, một chi tiết hiện hành, đúng lịch và tham số |
| Ba tin, ba thông báo và điều kiện lấy ba mục đầu theo thứ tự mảng | C09–C10 | Đúng mã đã chọn, đúng nguồn, đúng số tối đa, kho gốc đầy đủ và mã cũ vẫn mở |
| Ràng buộc biểu tượng hoặc tên lớp trong trang phụ | D07–D09 | Đích còn truy cập được, tài nguyên và tên thao tác không mất |

Giữ nguyên các kiểm tra dữ liệu còn đúng về số tài liệu, quyền truy cập, mã nguồn ngoài, dữ liệu cũ, tính an toàn khi hiển thị từ khóa, tính đầy đủ của hình ảnh và liên kết. Kiểm tra HTML tĩnh không xác nhận được vị trí thị giác hay thao tác bàn phím.
