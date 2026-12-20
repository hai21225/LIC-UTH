# 05 · Điểm nghẽn của cổng Thư viện UTH

[Tổng quan](README.md) · [Nhiệm vụ](03-cong-viec.md) · [Nghiệm thu](04-nghiem-thu.md) · [Nguồn cần duyệt](../nguon-va-noi-dung.md) · [Bảng chuyển hướng](../ban-giao-va-chuyen-huong.md)

> **Sau nâng cấp** · Xem [kết quả xử lý 48 điểm và ảnh v5](06-ket-qua.md). Các bước tái hiện, số đo và số dòng bên dưới được lưu làm mốc trước khi sửa.

**Cập nhật ngày 20/12/2026** · Ứng dụng tại `188bd73` trên nhánh `main`. Đọc [AGENTS.md đang có trong workspace](../../AGENTS.md), kể cả thay đổi chưa commit. Đã mở được [LIC của trường](https://lic.ut.edu.vn/) và [UTH-FE](https://lytrungtruc04.github.io/UTH-FE/) trong trình duyệt. Kết quả này thay thế giới hạn truy cập LIC của lần đo trước.

**Điều cần giữ là khả năng tra cứu ngay khi mở trang.** Bản mẫu cho phép nhập từ khóa ngay trên màn hình đầu ở cả sáu kích thước đã kiểm. Họ vẫn có thể bỏ sót nguồn chính thức, hiểu nhầm số bản đang có, mất lựa chọn sau khi lưu hoặc chọn nhầm điểm đến. Ưu tiên sửa các luồng này trước khi dành thêm diện tích cho ảnh và chuyển động.

**Cách đọc 48 mục** · Giữ nguyên mã 01–36. Trong đó 01–12 là lỗi tái hiện trên Chrome ở cùng phiên bản, 25 đã đóng, 36 là giới hạn phạm vi. Bổ sung 37–48 sau khi kiểm tra lại. Các mục gồm lỗi, rủi ro, quyết định nội dung và việc thiết kế. Một nguyên nhân có thể ảnh hưởng nhiều mục. Số mục không biểu thị số lỗi độc lập.

| Quyết định | Việc làm trước | Điều kiện kiểm lại |
|---|---|---|
| Trước buổi trình diễn | Bảo toàn dữ liệu, sửa lọc sai, nút bị che, mất bản nháp và tiêu điểm. Dùng bản đang chạy thay cho ZIP cũ. | 01–12, 34, 37. Thử hai tab, dữ liệu cũ, điện thoại, bàn phím và đường trở về. |
| Lần duyệt bố cục | Giữ ô nhập mở. Đưa tên thư viện, lối vào nguồn chính thức, giờ phục vụ và tình trạng sách lên đúng chỗ. | 15–23, 41–47. Người xem tự tìm 27290, mở 3869, phân biệt số liệu mẫu và tìm được giờ theo cơ sở. |
| Trước khi công bố | Chốt địa chỉ, ảnh, giờ, quy định, đường chuyển hướng, thời hạn cache và trách nhiệm cập nhật. | 13–14, 24, 30–36, 38–40, 48. Chỉ dùng thông tin vận hành đã được trường xác nhận. |

## Đối chiếu ba phiên bản

LIC là nguồn đối chiếu nội dung và chức năng. UTH-FE chỉ cung cấp ý tưởng tổ chức giao diện. Mỗi nhận xét về ưu tiên là đề xuất của nhóm rà soát, chưa có thử nghiệm với sinh viên.

| Việc của bạn đọc | [LIC hiện hành](https://lic.ut.edu.vn/) | [Bản trong workspace](../../index.html) | [UTH-FE](https://lytrungtruc04.github.io/UTH-FE/) | Quyết định cho thư viện |
|---|---|---|---|---|
| Nhận diện | Logo LIC, hai tầng liên hệ và điều hướng, ảnh luân phiên có chữ nằm trong ảnh. Trên điện thoại có chữ bị cắt ở mép. | Hai tầng tương tự, tiêu đề “Tra cứu tài liệu”, ảnh phòng đọc riêng. | Một hàng trên ảnh nền, tiêu đề lớn, thanh sáng sau khi cuộn. | Dùng tên thư viện bằng văn bản thật, logo đúng tỷ lệ. Ưu tiên nền sáng nếu ảnh làm giảm độ rõ. |
| Tìm ngay | Trang đầu desktop không thấy ô nhập. Menu di động có ô tìm trang, mục lục OPAC nằm trong Tài nguyên. | Nhập ngay trên cả hai cỡ. Tìm cả từ khóa không dấu, mã, nhan đề và tác giả trong 40 mục. | Kính lúp mở hộp gợi ý. “Tra cứu nhanh” cuộn tới [vùng khám phá](https://lytrungtruc04.github.io/UTH-FE/#discovery). | Giữ ô nhập ở màn hình đầu. Phân biệt tìm sách, tìm dịch vụ và tìm toàn kho. |
| Tới nguồn chính thức | Hai nhãn OPAC dùng cùng URL. Có lối trực tiếp tới DSpace cùng các cơ sở dữ liệu. | Mục Thư viện số mở 16 bản mẫu. Đường ra kho đầy đủ ở sau kết quả hoặc trong Cơ sở dữ liệu. | Lối “Thư viện thông minh” đi tới [giới thiệu cơ sở vật chất](https://lytrungtruc04.github.io/UTH-FE/pages/gioi-thieu/co-so-vat-chat.html). | Đặt liên kết OPAC và DSpace cạnh phạm vi, cho biết mở trang ngoài. Giữ truy vấn. |
| Chọn dịch vụ | Sáu mục chính, tách CNTT và thư viện. Chín ô dịch vụ nổi bật, gồm cả trang thiếu nội dung. | Sáu mục chính, gom CNTT trong Dịch vụ. Năm lối tắt desktop, sáu trên điện thoại. | Ba nhóm chính ở desktop, menu mở rộng và các lối tắt theo nhu cầu. | Ưu tiên Tài nguyên, Dịch vụ, Hướng dẫn, Giới thiệu. Giữ đường đến hỗ trợ, CNTT, tin và liên hệ. Kiểm bằng đích đến. |
| Khám phá sách | Dịch vụ đứng trước, chưa thấy kệ tra cứu ở trang đầu. | Kệ bốn cuốn in, hai bìa thấy trên màn hẹp. Loại và nút lưu nằm ở kết quả. | Tiêu đề, ảnh và phần nội dung thay đổi theo nhóm. | Thay nhóm tuyển sinh bằng nhóm học liệu thực có. Đưa lưu, loại và ngày chụp tồn kho vào thẻ sách. |
| Tìm giờ và phòng | Ba điểm phục vụ, lịch ở trang [Thư viện điện tử](https://lic.ut.edu.vn/thu-vien-dien-tu/). Một số nhãn và đích khác nhau. | Lịch ba thẻ sau tin. Ảnh đầu mặc định An Khánh, lối Đặt phòng chung mặc định Võ Oanh. | [Bộ chọn sáu địa điểm](https://lytrungtruc04.github.io/UTH-FE/#campuses) có cả giảng đường. Cơ sở 2 của trường ghi Bình An, Đồng Nai. | Học cách chọn một địa điểm và xem một khối thông tin. Dùng đúng ba điểm LIC. Không lấy số thứ tự của UTH-FE để ghép dữ liệu. |
| Đọc cập nhật | [Kho tin](https://lic.ut.edu.vn/category/tin-tuc/) và [kho thông báo](https://lic.ut.edu.vn/category/thong-bao/) cùng hiện bài Ngày Sách ở đầu khi kiểm tra. | Ba tin và ba thông báo đều từ cấp trường. Bài thư viện vẫn còn trong hai kho. | Có bài nổi bật, điều khiển đổi bài và đường xem tất cả. | Chọn theo mức ảnh hưởng đến bạn đọc, hạn và nguồn. Tránh lặp bài giữa hai khối. |
| Cần trợ giúp | Có [Hỗ trợ nhanh](https://lic.ut.edu.vn/dich-vu-thu-vien/ho-tro-nhanh/), biểu mẫu liên hệ, nút nổi và chân trang. | Nút nổi ra cổng UTH, biểu mẫu lưu chủ đề cục bộ, trang hỗ trợ theo nhóm khó tìm. | Tách tìm kiếm, menu, nhóm liên kết và nút lên đầu. | Đặt trợ giúp gần vấn đề. Giữ tên kênh thật, tránh nút nổi che thao tác và chỉ rõ khi chưa gửi yêu cầu. |

### Đo cùng khung xem

Tọa độ dọc xấp xỉ, tính theo pixel CSS từ đầu tài liệu trong trình duyệt tích hợp. LIC đo tiêu đề Dịch vụ nổi bật, workspace đo ô gõ, bìa đầu và tiêu đề Giờ mở cửa, UTH-FE đo ô gõ tại vùng khám phá khi chưa mở kính lúp. Đây là các mốc khác nhau phục vụ việc xem thứ tự nội dung. Chiều cao ảnh luân phiên và thanh cuộn có thể làm số đo thay đổi.

| Khung | LIC · dịch vụ | Workspace · ô gõ | Workspace · bìa | Workspace · giờ | UTH-FE · ô khám phá |
|---|---:|---:|---:|---:|---:|
| 320 × 640 | 593 | 224 | 789 | 2.396 | 1.123 |
| 390 × 844 | 592 | 229 | 772 | 2.273 | 1.084 |
| 768 × 1024 | 682 | 285 | 619 | 1.954 | 1.211 |
| 1024 × 768 | 799 | 304 | 630 | 1.604 | 1.161 |
| 1366 × 768 | 799 | 326 | 664 | 1.736 | 1.161 |
| 1440 × 900 | 799–861 | 330 | 667 | 1.742 | 1.293 |

Ở 390 × 844, chỉ còn khoảng 72 px cho phần đầu bìa. Ở 320 × 640, bìa nằm ngoài màn hình đầu. Bản mẫu đã đưa phần cơ sở lên sớm hơn LIC nhưng tiêu đề “Giờ mở cửa” vẫn ở xa nếu người đọc bỏ qua “Cơ sở thư viện”. Không có tràn ngang toàn trang trong 18 trạng thái trang chủ này. Mục 05 xảy ra ở kết quả với dữ liệu dài.

**Điểm có thể kiểm trực tiếp ở buổi duyệt** · Giao bốn việc cho người chưa xem bản mẫu. Tìm sách 27290, xác định ngày ghi nhận số bản, mở biểu ghi 3869 và tìm giờ thứ Bảy của An Khánh. Sau đó hỏi thông tin nào cần được trường xác nhận. Ghi thao tác đầu tiên, thời gian, số lần quay lại và chỗ cần trợ giúp. Không coi chiều cao trang hay số hiệu ứng là thước đo chất lượng.

## 1. Các lỗi đã tái hiện trên Chrome

Đã tái hiện trong lần đo Chrome trước trên cùng mã ứng dụng, dùng hồ sơ tạm. Lần này kiểm tra lại mã và các luồng liên quan, chưa lặp lại toàn bộ 12 ca. Những ca dữ liệu hỏng chỉ mô phỏng tình huống, chưa có bằng chứng dữ liệu thật của ai đã mất. Mức chặn áp dụng theo tác động trong Q19 của [kế hoạch nghiệm thu](04-nghiem-thu.md).

| Mã | Mức | Cách tái hiện và hậu quả | Vị trí và điều kiện đạt lại |
|---|---|---|---|
| 01 | Chặn khi dùng nhiều tab | Mở hai tab cùng địa chỉ máy chủ trước khi lưu. Tab A lưu 27291, tab B lưu 27290. Đọc lại kho chỉ còn 27290. Tab sau ghi toàn bộ bản cũ. | app.js dòng 8–18, 96–100, 145–148. Cập nhật theo thao tác trên dữ liệu mới nhất, đồng bộ tab. Thử cả thêm, bỏ, hủy phiếu và đặt lại. |
| 02 | Chặn khi gặp dữ liệu lệch | Đặt một mã thử không tồn tại vào saved rồi tải lại Đã lưu. Trang chính trống do đọc title trên giá trị thiếu. Hồ sơ thiếu rooms làm Tài khoản trống vì gọi map. Dữ liệu cũ hợp lệ [7, 27291] vẫn hiển thị cả hai. | app.js dòng 10, pages.js dòng 63–70, 289–295, 327. Kiểm tra kiểu và ID trước khi dựng. Giữ bản ghi hợp lệ và dữ liệu gốc để phục hồi. |
| 03 | Cao | Mở Thư viện số → nâng cao → chọn điểm nhận đầu tiên. 16 mục thành 0, dù kho số không có trường campus. Lọc Luận văn kèm Còn sách cũng ra 0. | app.js dòng 54–56, pages.js dòng 145–166, data.js dòng 141–144. Ẩn hoặc bỏ điều kiện riêng của sách in khi phạm vi chỉ gồm tài liệu số. |
| 04 | Cao | Ở trang kết quả 390 × 844, cuộn nút lưu cột phải qua vùng hỗ trợ. Tâm nút Lưu nhận liên kết hỗ trợ. Có thể mở nhầm tab ngoài. [Ảnh](minh-chung/check-save-overlap.jpg) | styles.css dòng 123, 238, 441 và pages.js dòng 42. Chừa vùng tương tác hoặc thay vị trí nút hỗ trợ. Thử ở nhiều vị trí cuộn. |
| 05 | Cao | Tìm chuỗi 150 chữ a liền nhau, đúng giới hạn nhập. Trang rộng 858 trên khung 320, 893 trên 390, 1714 trên 768, 1768 trên 1024 và 1873 trên 1440. Chỉ 40 ký tự cũng gây tràn ở 320. [Ảnh](minh-chung/check-search-long.jpg) | pages.js dòng 123–134, styles.css dòng 551–554, 620–621. Cho nhãn liên kết OPAC và DSpace xuống dòng, kiểm cả biểu tượng bên phải. |
| 06 | Cao | Mở Tất cả trường trên điện thoại, Tab qua hết các lựa chọn. Con trỏ đến ô nhập nhưng danh sách vẫn che phần gõ và một phần nút tìm. [Ảnh](minh-chung/check-keyboard.jpg) | app.js dòng 107, 202–216, pages.js dòng 15–17. Đóng khi tiêu điểm rời bộ chọn. Escape phải về đúng nút mở. |
| 07 | Cao | Trong kết quả logistics, thay từ khóa nhưng chưa gửi rồi lưu 27290. Ô nhập trở về logistics. Trên điện thoại, bộ lọc đang mở cũng đóng sau thao tác lưu. | app.js dòng 29–44, 96–100, 144–149. Cập nhật trạng thái lưu và bộ đếm tại chỗ. Giữ bản nháp, nhóm, cuộn và tiêu điểm. |
| 08 | Cao | Mở #/tra-cuu?type=1&sort=2&available=on. Mở nâng cao và tìm lại không đổi gì. Chỉ còn type=1. Thứ tự và Còn sách biến mất. | app.js dòng 175–178. Giữ lựa chọn còn tương thích, chỉ đưa số trang về đầu. |
| 09 | Vừa | Trong Tin tức gõ olympic rồi chọn 2026 trước khi bấm Lọc. Trang tự chuyển đến ?year=2026 và xóa từ khóa vừa nhập. | app.js dòng 130–133, 185–188. Áp dụng cả hai giá trị của biểu mẫu cùng lúc. |
| 10 | Vừa | Tìm đúng ký tự 0. Truy vấn bị xóa, cả 40 mục xuất hiện. | app.js dòng 19–24. Chỉ bỏ giá trị mặc định 0 ở trường lựa chọn. |
| 11 | Vừa | Sau xác nhận gia hạn, hủy phiếu hoặc hủy lịch, tiêu điểm trở về BODY. Người dùng bàn phím mất vị trí thao tác. | app.js dòng 96–100, 154–162. Chuyển tới bản ghi cập nhật hoặc tiêu đề nhóm nếu đã xóa mục cuối. |
| 12 | Vừa | #/tra-cuu?type=99 trả 0 mục mà không có nhãn lọc để gỡ. ?page=1.5 không có số trang được đánh dấu. Mã bài không tồn tại lại hiện kho tin bình thường. | pages.js dòng 145–171, 246–255. Chuẩn hóa tham số, giới hạn theo danh mục, phân biệt mã bài sai với kho. |

## 2. Các quyết định nghiệp vụ và khoảng cách giao diện

Các mục dưới đây gồm hành vi cần chốt, rủi ro đọc từ mã và việc đã có trong kế hoạch. Không tính chúng là 12 lỗi tái hiện ở trên.

| Mã | Quan sát | Hướng xử lý |
|---|---|---|
| 13 | Đã đặt phòng A ở An Khánh lúc 08–10 thì Võ Oanh cũng khóa giờ đó. app.js dòng 68, 191 chỉ so ngày và giờ. Phòng A còn khóa cứng khung thứ hai. | Chốt giới hạn theo người hay theo phòng. Nếu theo người, giải thích trùng lịch cá nhân. Nếu theo phòng, xét cả cơ sở và phòng. Nêu rõ giờ bận mô phỏng. |
| 14 | Giờ đã qua chỉ được kiểm khi dựng danh sách. Lúc gửi, app.js dòng 189–193 chỉ xét số người, tồn tại khung và trùng lịch. | Kiểm tra lại giờ ngay trước khi xác nhận. Thử để biểu mẫu mở qua giờ bắt đầu. Đây là rủi ro đọc từ mã. |
| 15 | Nhãn Tài liệu số ở bộ chọn dẫn đến 8 giáo trình và bài giảng, trong khi Thư viện số có 16 mục gồm thêm 4 luận văn và 4 tạp chí. | Đổi nhãn nhóm 8 mục cho rõ. Giữ mã type=2 và lối vào toàn kho. Xem data.js dòng 1, 124–145. |
| 16 | Thanh liên hệ và menu chiếm 120 px ở desktop, 102 px ở 390. Tiêu đề chỉ ghi Tra cứu tài liệu. Ảnh phòng đọc nằm tách bên cạnh hoặc bên dưới. | B03–B08. Thử một hàng điều hướng và tiêu đề có tên thư viện trên ảnh thật. Giữ ô nhập và tìm nâng cao thấy ngay, dùng nền sáng cho logo khi cần. |
| 17 | Bìa đầu ở y≈789–790 trên 320 × 640 và y≈772–773 trên 390 × 844. Ở 1440 × 900 bìa bắt đầu tại y≈667–668, tên sách sát mép dưới. Kệ luân phiên 24 sách in, mỗi lượt dựng bốn bìa rồi ẩn bớt bằng CSS trên màn hẹp. | C01–C04. Giảm phần ảnh phụ trên điện thoại. Dùng kệ có nhóm, điều khiển bàn phím, vuốt và giới hạn đầu cuối. pages.js dòng 95–111, styles.css dòng 482–483. |
| 18 | 27265 hết sách vẫn lên kệ mà chưa có trạng thái. Trang chủ bỏ qua năm, loại, tồn kho và lưu nhanh. Đã lưu cũng không có nút bỏ trực tiếp. | C02, D05. Dùng chung thông tin và nút lưu riêng. Hiện ngày chụp cạnh tồn kho khi cần. pages.js dòng 58–70, 196–202, 327. |
| 19 | Trang chủ thiếu đường duyệt nhanh theo chủ đề và từng nhóm số. Menu hiện có sáu mục, Hướng dẫn nằm dưới Dịch vụ. Sau khi cuộn chưa có lối tìm nhanh riêng ở header. | B03, B08, C05–C06. Tổ chức lại lối vào, giữ mọi đích và kiểm lại bằng bàn phím. data.js dòng 295–305, pages.js dòng 25–28, 95–106. |
| 20 | Lối tắt ghi Cơ sở thư viện, lịch chi tiết đứng sau tin. Ba cơ sở cùng hiển thị. Ảnh đầu có thể đổi riêng, còn lối Đặt phòng chung mặc định về cơ sở 1. | B09, C07–C08. Thêm nhãn Giờ mở cửa, nối ảnh, lịch, bản đồ và đặt phòng theo cơ sở đã chọn. Điểm nhận dùng 1–3, đặt phòng dùng 0–2. |
| 21 | Ba tin và ba thông báo đầu lấy theo vị trí mảng đều từ cấp trường. Hoạt động và hướng dẫn của LIC bị đẩy xuống. | C09–C10. Chọn theo mã, nguồn, thời hạn và ích lợi cho bạn đọc. Giữ kho gốc và mã số cũ. pages.js dòng 103–104, data.js dòng 149–163. |
| 22 | Mở bài từ kho đã lọc rồi dùng liên kết kho trong bài sẽ mất điều kiện. Tin không mang from như trang sách. | D08. Giữ truy vấn ở đường về. Phân biệt với nút Back của trình duyệt. pages.js dòng 73–79, 268–270. |
| 23 | Viền focus đỏ #b72025 trên nền xanh #018486 chỉ khoảng 1,43 trên 1, dưới mốc nội bộ 3 trên 1 cho dấu hiệu điều khiển. Chữ trắng trên màu xanh này khoảng 4,52 trên 1. | B01, E02. Dùng viền có tương phản riêng trên nền tối. Đo lại khi ghép ảnh. styles.css dòng 3, 22, 40, 71. |
| 24 | Ba trang Hỗ trợ nghiệp vụ, Hỗ trợ tư vấn và Quản trị hệ thống thông tin có thông báo chờ nội dung. | D09. Giữ kênh thay thế khi trình diễn, xác nhận nội dung trước khi giới thiệu như dịch vụ hoàn chỉnh. pages.js dòng 310–312, 343–345. |

## 3. Điểm nghẽn kỹ thuật và bàn giao

| Mã | Phát hiện | Ưu tiên đề xuất |
|---|---|---|
| 25 | **Đã đóng.** [AGENTS.md](../../AGENTS.md) dòng 17 đã đổi sang `ponytail-full`. Môi trường cài `ponytail` với mức `full` mặc định. | Dùng mức full khi làm mã. Không cần cài một skill riêng cho tên mức. |
| 26 | **Theo dõi bàn giao.** Tại lần rà soát, thư mục `docs/nang-cap/` chưa được Git theo dõi. Sao chép riêng từ HEAD sẽ bỏ sót kế hoạch và báo cáo. | Gửi kèm tài liệu và ảnh đúng phiên bản khi bàn giao. 41 nhiệm vụ chính và 3 tùy chọn vẫn là kế hoạch. |
| 27 | check.cjs dòng 17–23 dùng DOM giả, bỏ xử lý sự kiện và bỏ nhánh đặt phòng khi dựng trang. Số 126 là số chuỗi đường dẫn trước dấu hỏi. 367 là số URL nội bộ từ liên kết và bộ dữ liệu. Kiểm tra URL chưa chứng minh người dùng hoàn tất thao tác. | Giữ kiểm thử nhanh. Thêm ca trên trình duyệt cho mục 01–12, đặt phòng, tải lại, dữ liệu cũ và bàn phím. |
| 28 | Test cố định 4 bìa, 3 tin, 3 thẻ cơ sở, thứ tự 6 menu, ba bài đầu, tên lớp và một số đoạn SVG. Đổi giao diện đúng đặc tả vẫn có thể làm test đỏ. | A04. Thay từng ràng buộc hình thức bằng kiểm tra đích, nội dung, nguồn và hành vi cùng đợt sửa. check.cjs dòng 55, 101, 162, 172–184, 222–224. |
| 29 | Khi giữ nguyên trang, `finish` gọi `render(true)`, thay nội dung header, main, footer và đặt lại `slide`, `offset`. Mẫu giao diện, trạng thái và xử lý thao tác phụ thuộc biến chung, thứ tự script và chuỗi data-op. | Gỡ nguyên nhân chung của 07 và 11 trước khi thêm Lưu trên kệ. Không cần đổi framework. app.js dòng 29–44, 96–100, index.html dòng 17–20. |
| 30 | URL chủ đề dựa trên thứ tự gặp dữ liệu, điểm nhận lấy ký tự từ mã kho cuối. Thêm hoặc sắp lại sách có thể thay nghĩa liên kết cũ. | Duy trì ánh xạ ổn định. Kiểm mẫu 27290 và 3869 khi thay danh mục. Điểm nhận chỉ là mô phỏng. pages.js dòng 115, 151, data.js dòng 117–121. |
| 31 | Trang chủ tải 15 tệp phông, 349.372 byte. Riêng assets/icons.js 105.606 byte, gần 47% dung lượng JS tải đầu. Đây là chi phí đo được, chưa chứng minh gây chậm với sinh viên. | E03. Rà phông, độ đậm và biểu tượng dùng thực tế, ưu tiên phần nhìn thấy. Giữ dấu tiếng Việt và khả năng ngoại tuyến. prepare.mjs, assets/fonts/styles.css, index.html. |
| 32 | vercel.json đặt cache một năm immutable cho cả assets, trong khi icons.js, CSS phông và nhiều ảnh có tên cố định. Đổi nội dung cùng URL có nguy cơ giữ bản cũ. | Trước khi triển khai, giới hạn immutable cho URL có phiên bản hoặc dùng chính sách kiểm tra lại cho tên cố định. Chưa kiểm trên Vercel thật. |
| 33 | Bảng chuyển hướng mô tả đích riêng. Cấu hình chung giữ nguyên tên đường cũ sau #/. Ví dụ #/co-so-binh-thanh/ hiện Không tìm thấy trang, trong khi bảng ghi #/co-so/0. Máy chủ cục bộ chỉ phục vụ tệp cho phép. | Trước khi tiếp nhận URL cũ, kiểm ánh xạ từng đường dẫn và dấu gạch cuối. Đây là kiểm tra đích mô phỏng, chưa thử chuyển hướng trên dịch vụ thật. vercel.json, server.cjs, docs/ban-giao-va-chuyen-huong.md dòng 15–18. |
| 34 | Sáu ZIP ở thư mục gốc đều khác mã hiện tại sau khi chuẩn hóa xuống dòng. Ngay cả Thu-vien-LIC-v4.zip cũng khác pages.js và styles.css. Thu-vien-UTH.zip thiếu assets/icons.js theo đúng đường dẫn. | M4. Đóng một gói có mã phiên bản từ bản đã kiểm, so nội dung và mở ngoại tuyến sau giải nén. Không gửi lại gói cũ chỉ vì tên có v4. |
| 35 | 24 sách in, 16 tài liệu số và số bản rỗi ngày 19/12/2026 là dữ liệu chụp. Giờ, hạn mượn, mức phạt, quầy, cơ sở 2–3, số hỗ trợ và quyền ảnh còn cần xác nhận theo hồ sơ nhóm. | Giữ nhãn, ngày và nguồn ngay nơi quyết định. Đối chiếu [bảng nguồn](../nguon-va-noi-dung.md) trước công bố. Không dùng ảnh cơ sở làm cam kết về phòng cụ thể. |
| 36 | Tài khoản, hỗ trợ, gia hạn, đặt mượn và phòng chỉ chạy cục bộ. Chưa có xác thực hay giao dịch thật. Trải nghiệm tra cứu phụ thuộc JS và dữ liệu đi kèm. | **Giới hạn phạm vi.** Đây là giới hạn đã thống nhất trong [phạm vi](README.md). Tách quyết định vận hành thật khỏi buổi duyệt giao diện. |

## 4. Bổ sung sau đối chiếu trực tiếp

| Mã | Bằng chứng và ảnh hưởng | Việc cần làm và ca kiểm |
|---|---|---|
| 37 | **Lỗi đã tái hiện khi dựng trang.** Hai mã cũ `#/sach/9` và `#/sach/23` có chủ đề Vận tải không thuộc 12 chủ đề hiện tại. Cả tên chủ đề lẫn Xem tất cả tạo `subject=-1`, trả 0 tài liệu và không có nhãn để gỡ. | D03–D05, Q07, Q10. Bảo toàn hai tài liệu cũ. Khi không có chủ đề tương ứng, cho phép quay về danh mục mà không sinh chỉ số âm. [pages.js](../../pages.js) dòng 115, 200–203. |
| 38 | **Chuyển hướng mơ hồ.** Một URL Thư viện điện tử được ghi hai đích. Năm đường vào khác trên LIC thiếu dòng riêng. Trang [Phục vụ bạn đọc](https://lic.ut.edu.vn/phuc-vu-ban-doc/) hiển thị lỗi 404 ngay tại nguồn. | A02, Q01–Q02. Dùng một đích chính cho mỗi URL và lối đi phụ trong trang. Xem bảng bên dưới. |
| 39 | **Giờ khác ở cả ba cơ sở.** Ví dụ lịch đặt tại An Khánh cho phép ca 15–17 giờ trong ngày thường trong khi trang lịch nguồn ghi kết thúc 16 giờ 30. | A03, C07–C08, D06, Q09, Q12. Giữ nhãn minh họa. Khi được duyệt, dùng cùng các khoảng phục vụ cho trang chủ, chi tiết và đặt phòng. |
| 40 | **Địa điểm mâu thuẫn.** Cơ sở 1 có ba mô tả vị trí. Liên kết cơ sở 2 và 3 đi đến nội dung khác nhãn. Mỗi mã đường dẫn và ảnh cần kiểm riêng. | A02–A03, C08, Q09. Chưa tự đổi thứ tự, ảnh, bản đồ hoặc điểm nhận. Xin xác nhận từng cặp địa chỉ và phòng. |
| 41 | **Rủi ro nhầm toàn kho với bộ mẫu.** Có đủ 10 URL cơ sở dữ liệu riêng biệt trong 11 mục ngoài của nhóm tài nguyên LIC, thêm DOAJ và OpenStax. Người vào từ nút Thư viện số vẫn phải đi qua kết quả mẫu mới thấy liên kết DSpace trên trang đó. | B08, C05, D02, Q05, Q08. Đặt phạm vi và đường ra trước danh sách, giữ từ khóa khi chuyển nguồn, thử cả lúc không có kết quả. [data.js](../../data.js) dòng 165–178, pages.js dòng 123–134, 168–173. |
| 42 | **Thiếu lối hỗ trợ theo nhu cầu.** Trong các liên kết nội bộ đã duyệt, `#/ho-tro` chỉ được trỏ đến từ Nội quy và hai trang chờ. Menu Dịch vụ chưa có Hỗ trợ nhanh. Nút tai nghe đi thẳng sang cổng ngoài. | B03, D07, Q02. Đưa trang hỗ trợ theo nhóm vào menu, giữ đường ra cổng UTH riêng. Phân biệt số chung với số hỗ trợ nghiệp vụ. |
| 43 | **Tên kệ và thứ tự chưa có căn cứ về ngày bổ sung.** Kệ “Sách mới” dùng mã chọn sẵn, có sách xuất bản 2021 và đang hết. “Mới bổ sung” dùng thứ tự mảng. Dữ liệu không ghi thời điểm nhập từng cuốn. | C01–C03, D01, Q06. Dùng “Sách giới thiệu” và “Thứ tự mặc định” nếu chưa có ngày nhập. Năm xuất bản và ngày nhập kho là hai trường khác nhau. |
| 44 | **Tồn kho dễ bị hiểu là tức thời.** Kết quả ghi “Còn 50 bản”, ngày chụp nằm ở bộ lọc có thể bị thu gọn. Chi tiết 27265 ghi “Còn 0/1 bản” dù nút đã khóa. 18/24 sách có nhiều mã kho nhưng chỉ lấy một điểm nhận mẫu. | C02, D03, Q11. Hiện ngày bên trạng thái, dùng “Hết sách” khi bằng 0. Tách mã kho khỏi điểm nhận. Ví dụ 27290 có KS1V và KS2V nhưng lọc điểm nhận 1 ra 0, điểm 2 ra 1. |
| 45 | **Thiếu hướng dẫn tại chỗ.** LIC đề cập xuất trình thẻ ở [phòng đọc](https://lic.ut.edu.vn/dich-vu-thu-vien/phuc-vu-phong-doc/) và [phòng máy](https://lic.ut.edu.vn/dich-vu-thu-vien/su-dung-may-tinh-internet/). Bản mẫu tập trung đặt phòng và đăng nhập, còn thiếu bước chuẩn bị và cách báo hỏng theo nguồn. | D06–D07, Q08–Q09. Giữ hướng dẫn ngắn theo việc và dẫn về nguồn. Phân biệt dùng phòng đọc với đặt nhóm thử nghiệm. |
| 46 | **Dễ nhầm thao tác mô phỏng với yêu cầu thật.** Phiếu và chi tiết có chú thích, nhưng nút gia hạn và trạng thái giữ sách có thể đọc tách khỏi chúng. LIC nêu điều kiện khác bản mẫu. | D03, D05, D09, Q11–Q13. Đặt nhãn thử cạnh thao tác và kết quả. Giữ đường tới nguồn chính thức khi cần mượn thật. |
| 47 | **Khó tìm dịch vụ bằng từ khóa.** LIC có ô tìm trang trong menu hẹp. UTH-FE cho gợi ý theo nhu cầu. Trường “Tất cả trường” của workspace chỉ lọc biểu ghi, nên kết quả rỗng cho “Turnitin” hoặc “giờ mở cửa” chỉ gợi ý tìm tiếp trên OPAC và DSpace. | B08–B09, D02, D07. Ghi rõ phạm vi học liệu. Đặt đường sang Hướng dẫn, Dịch vụ và Giờ mở cửa ở trạng thái rỗng phù hợp. Gợi ý khi gõ vẫn là F01 tùy chọn. |
| 48 | **Hồ sơ bàn giao lệch giao diện.** Bảng cũ ghi bốn nút mỗi cộng tác viên. [pages.js](../../pages.js) dòng 308 dựng hai nút dùng kênh chung. Bài kiểm tra đếm 12 nhóm liên hệ, chưa kiểm tên và đích từng nút. | D09, E05, Q13, Q15. Đối chiếu theo vai trò và đích, tránh khiến người dùng hiểu nhầm là số cá nhân. Giữ dữ liệu ẩn danh. |

### Đối chiếu cơ sở và giờ

Đối chiếu [trang chủ LIC](https://lic.ut.edu.vn/), [Hỗ trợ nhanh](https://lic.ut.edu.vn/dich-vu-thu-vien/ho-tro-nhanh/), [lịch LIC](https://lic.ut.edu.vn/thu-vien-dien-tu/) và [dữ liệu mẫu](../../data.js) dòng 28–59. Tất cả giờ là thông tin so sánh. Nhà trường chưa xác nhận lịch vận hành trong hồ sơ dự án.

| Điểm LIC | Nguồn và mâu thuẫn | Giờ nguồn quan sát | Giờ mẫu | Đích trong workspace |
|---|---|---|---|---|
| 1 · Võ Oanh | Trang chủ ghi B301A, lầu 3 khu B. [Chi tiết](https://lic.ut.edu.vn/co-so-binh-thanh/) ghi tầng 1 dãy C. Hỗ trợ ghi lầu 3 khu D. Có thể là các quầy khác chức năng. | T2–T6 07:30–20:30, T7 đến 17:30 | T2–T6 07:30–19:00, T7 đến 16:30 | `#/co-so/0`, đặt phòng 0, điểm nhận 1 |
| 2 · An Khánh | Chân trang ghi số 10 đường số 12, Hỗ trợ ghi P003 số 17 đường số 12. Bấm nhãn An Khánh tới [Quận 12](https://lic.ut.edu.vn/co-so-quan-12/) ghi 70 Tô Ký. | T2–T6 07:30–12:00 và 13:00–16:30. Không thấy nêu T7 ở nguồn này. | T2–T6 07:30–17:00 liền buổi, T7 đến 11:30 | `#/co-so/1`, đặt phòng 1, điểm nhận 2 |
| 3 · Trung Mỹ Tây | Chân trang và Hỗ trợ ghi khu vực 70 Tô Ký. Bấm nhãn tới [TP Thủ Đức](https://lic.ut.edu.vn/co-so-tp-thu-duc/) ghi số 17 Trần Não. | T2–T7 07:30–16:30 | T2–T6 07:30–17:00, nghỉ T7 | `#/co-so/2`, đặt phòng 2, điểm nhận 3 |

**Mượn trả** · [Trang dịch vụ](https://lic.ut.edu.vn/dich-vu-thu-vien/phuc-vu-muon-tra-tai-lieu/) nêu 45 ngày và một lần gia hạn 45 ngày. [Nội quy](https://lic.ut.edu.vn/noi-quy-thu-vien-2/) cũng nêu 45 ngày. [Quy định cũ](https://lic.ut.edu.vn/quy-dinh-muon-tra-tai-lieu/) có mốc học kỳ. Mẫu cộng 7 ngày một lần. Chờ văn bản áp dụng theo nhóm độc giả. Không tự thay bằng con số gặp nhiều nhất.

**Liên hệ** · [Trang liên hệ](https://lic.ut.edu.vn/lien-he/) ghi (028) 35.126.169. [Hỗ trợ nhanh](https://lic.ut.edu.vn/dich-vu-thu-vien/ho-tro-nhanh/) ghi (028) 38 035 654. Workspace đã tách hai số ở Liên hệ. Xác nhận nhiệm vụ từng kênh trước khi áp dụng đồng nhất cho trang Hỗ trợ.

### Kiểm tra đường dẫn

[Bảng hiện trạng](../ban-giao-va-chuyen-huong.md) có 39 dòng, 38 URL nguồn riêng biệt gồm trang chủ và 38 đích nội bộ riêng biệt. Các đích đã ghi đều dựng được. Khi thử lấy nguyên phần đường dẫn LIC làm hash, **30/37 đường dẫn ngoài trang chủ trả về “Không tìm thấy trang”**. Bảy đường trùng tên dựng được. Đây là phép thử bộ định tuyến của mẫu theo mẫu chuyển hướng trong [vercel.json](../../vercel.json), chưa phải kết quả từ máy chủ Vercel. Trang hiện hành của trường vẫn ở tên miền riêng.

| Đường LIC | Quan sát trực tiếp | Đề xuất cho A02, chờ kiểm trước triển khai |
|---|---|---|
| [Thư viện điện tử](https://lic.ut.edu.vn/thu-vien-dien-tu/) | Bảng ghi cả `#/thu-vien-dien-tu` và `#/co-so` | Giữ đích đầu, dùng liên kết “Cơ sở & giờ mở cửa” đã có tới đích sau. |
| [Giới thiệu trường](https://lic.ut.edu.vn/gioi-thieu-ve-truong/) | Khi mở trở về trang chủ LIC | Cân nhắc `#/uth`, giữ `#/gioi-thieu` cho Trung tâm. |
| [Hệ thống mạng](https://lic.ut.edu.vn/he-thong-mang-may-tinh/) | Chờ nội dung | `#/giai-phap` nếu Trung tâm duyệt phạm vi. |
| [Phục vụ bạn đọc](https://lic.ut.edu.vn/phuc-vu-ban-doc/) | Màn hình 404 | `#/ban-doc`, đường hỗ trợ dự phòng `#/ho-tro`. |
| [Xuất bản](https://lic.ut.edu.vn/xuat-ban-phat-hanh/) | Đường từ ô dịch vụ khác [đường trong menu](https://lic.ut.edu.vn/dich-vu-thu-vien/xuat-ban-phat-hanh-tai-lieu/), cùng nội dung khi xem | Cả hai đến `#/xuat-ban`. |
| [Học và thi trực tuyến](https://lic.ut.edu.vn/quan-ly-he-thong-hoc-thi-va-ho-tro-truc-tuyen/) | Chờ nội dung | `#/truc-tuyen` kèm lối hỗ trợ, chưa hứa chức năng thi. |

Năm đường cuối chưa có dòng riêng trong bảng gốc. Giữ riêng bảng đề xuất này để tránh biến một giả định thành quy tắc chuyển hướng. Đặc biệt, hai URL cơ sở đang mâu thuẫn phải được duyệt theo nội dung và điểm đến.

### Phần đã có và cần bảo toàn

- **Tra cứu** · “logistics” trả 7 mục. Chủ đề Logistics có 27290. Công nghệ thông tin có 3869. Giữ 24 sách in, 16 tài liệu số chia 8/4/4 và khóa `uth-library-demo-v1`.
- **Hướng dẫn** · Đã đối chiếu đích của 8 tài liệu gồm 1 [OPAC](https://lic.ut.edu.vn/dich-vu-thu-vien/tra-cuu-tai-lieu-va-tim-kiem-thong-tin/), 6 [hướng dẫn số](https://lic.ut.edu.vn/dich-vu-thu-vien/huong-dan-su-dung-tai-nguyen-thu-vien/) và 1 [tập huấn](https://lic.ut.edu.vn/dich-vu-thu-vien/photo-scan-tai-lieu/). Chưa mở lại từng tệp đính kèm trong lần so sánh này.
- **Nguồn học thuật** · Giữ 12 đích trong Cơ sở dữ liệu, 17 nguồn mở đã chọn và 6 cộng đồng DSpace. Các nhóm có giao nhau. [Danh mục LIC](https://lic.ut.edu.vn/tai-nguyen-thong-tin-thu-vien/) và [bảng nguồn mở](https://lic.ut.edu.vn/tai-nguyen-thong-tin-thu-vien/nguon-tai-nguyen-mo/) là cơ sở đối chiếu. Chưa kiểm quyền đọc toàn văn.
- **Dịch vụ** · Bản mẫu gom 8 trang CNTT và phân luồng [Turnitin](https://lic.ut.edu.vn/dich-vu-cong-nghe-thong-tin/dich-vu-quet-trung-lap/) theo nhóm. Hai trang [nghiệp vụ](https://lic.ut.edu.vn/ho-tro-nghiep-vu/) và [tư vấn](https://lic.ut.edu.vn/ho-tro-tu-van/) của LIC chỉ thấy tiêu đề. [Quản trị hệ thống](https://lic.ut.edu.vn/quan-tri-he-thong-thong-tin/) còn câu mẫu tiếng Anh. Giữ chỉ dẫn thay thế và nhãn chờ cập nhật ở 24.
- **Tin, chân trang và nhận diện** · Giữ 5 tin, 7 thông báo, mã cũ, ba địa chỉ cần kiểm chứng, 4 đối tác, kênh hỗ trợ, bản quyền và liên kết LIC. Không dùng hình ảnh, số liệu tuyển sinh hoặc tên cơ sở của UTH-FE để xác nhận nghiệp vụ.

## 5. Bằng chứng và giới hạn

**Lần đối chiếu này** · Chạy lại `npm test`, đối chiếu các đường dẫn bằng bộ dựng trang, kiểm tra ba trang chủ trên sáu khung và xem các trang dịch vụ LIC trong trình duyệt. Đã thử menu di động, tìm kiếm của UTH-FE, lối Tra cứu nhanh và các màn hình nguồn trong bản mẫu. Tìm `Turnitin` hoặc `gio mo cua` ở danh mục mẫu trả 0 mục. Tìm `gia han` trả 22 tài liệu do khớp từng phần, không dẫn đến hướng dẫn gia hạn.

**Kết quả Chrome đã lưu ở cùng mã ứng dụng** · Các con số dưới đây thuộc lần đo cục bộ trước, có thể chênh vài pixel với trình duyệt tích hợp.

- npm test đạt 126 đường dẫn và 367 URL. Trên Chrome, dựng lần lượt 367 URL qua hàm render ở 320, 390, 768, 1024 và 1440 px. Mỗi lần có một h1, không thấy tràn ngang ở trạng thái mặc định. Đây là kiểm tra bố cục tự động, chưa thao tác hết từng URL.
- Kiểm thêm 11 trang ở 320, 375, 390, 768, 1023, 1024, 1366 và 1440 px. Nút tìm vừa hàng ở điện thoại. [Trang chủ 390](minh-chung/check-current-390.jpg) · [Trang chủ 1440](minh-chung/check-current-1440.jpg).
- Đã thử tìm logistics ra 7 mục, lưu 27290, quay đúng truy vấn, đặt và hủy mượn. Phòng A từ chối 7 người, B nhận nhóm 7, hủy được lịch. Escape trả tiêu điểm về nút mở menu và tìm nâng cao. Dùng chế độ giảm chuyển động khi kiểm các luồng này.
- Đo trên máy cục bộ qua HTTP với hồ sơ mới, ba lượt mỗi kích thước. Đếm các mục tài nguyên và tài liệu điều hướng sau khi tải, lấy tổng encodedBodySize, không gồm tiêu đề HTTP. Thời gian dưới đây là lúc ô nhập xuất hiện trong DOM, chưa đo độ trễ khi gõ.

| Khung | Yêu cầu | Dung lượng | Ảnh | Phông | Trung vị ô nhập | Trung vị CLS quan sát lúc tải |
|---|---:|---:|---:|---:|---:|---:|
| 390 × 844 | 32 | 929.792 byte | 10 | 15 | 111 ms | 0,00094 |
| 1440 × 900 | 35 | 1.130.016 byte | 13 | 15 | 121 ms | 0,00239 |

- Chưa chạy Lighthouse, axe, trình đọc màn hình, phóng to 200%, thiết bị thật, mạng chậm hay đầy đủ các ca cho giao diện tương lai. Chưa xác minh tất cả liên kết ra ngoài, điều kiện truy cập tài liệu có bản quyền, hoạt động Vercel và nghiệp vụ thực tế. Không gửi biểu mẫu tới trường.
- Cấu trúc và quan hệ gọi hàm đã được rà qua Codebase Memory và đối chiếu tệp nguồn. Ảnh minh chứng là từ bản cục bộ. Đường dẫn nguồn công khai nằm cạnh các quan sát. Khi trang nguồn thay đổi, đối chiếu lại trước khi công bố.

## 6. Thứ tự xử lý

1. **M0** · Chốt cách đọc các nguồn xung đột, URL cũ và bằng chứng kiểm thử. Ưu tiên bảo toàn dữ liệu 01–02, 37. Không xóa kho cũ để xử lý lỗi.
2. **M1** · Sửa 03–12 khi thay phần tìm kiếm, điều hướng và trạng thái. Thử ngay trên 320, 390 và 1366 px. Giữ các đích nguồn ở 41–42 và cách phân biệt dịch vụ ở 47.
3. **M2–M3** · Nối kệ, tài liệu, cơ sở và dịch vụ. Kiểm lại 13–24, 29–30, 39–46. Chưa đưa quy định chưa duyệt vào giao dịch.
4. **M4** · Rà gói, tài nguyên, mục bàn giao và các URL ở 26–35, 38, 48. Dùng [ca kiểm bổ sung](04-nghiem-thu.md#kiem-tra-bo-sung) cùng Q01–Q19. Tách quyết định trình diễn và quyết định đưa lên hệ thống thật.
