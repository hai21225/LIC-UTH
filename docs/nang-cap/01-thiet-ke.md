# 01 · Định hướng thị giác và bố cục

[Tổng quan](README.md) · [Màn hình](02-man-hinh.md) · [Nhiệm vụ](03-cong-viec.md) · [Nghiệm thu](04-nghiem-thu.md)

## 1. Điều cần học từ trang tham khảo

| Quan sát ở [UTH-FE](https://lytrungtruc04.github.io/UTH-FE/) | Cách áp dụng cho LIC | Giới hạn |
|---|---|---|
| Logo và menu nằm trên ảnh nền, đổi sang nền trắng khi cuộn | Dùng cho trang chủ. Trang con có nền sáng ngay từ đầu | Giữ logo nguyên tỷ lệ. Nếu logo gốc khó đọc, dùng nền sáng ngay từ đầu thay vì tự đổi màu logo |
| Tiêu đề chữ có chân lớn, một số từ nghiêng có màu nhấn | Dùng cho tên thư viện và tiêu đề học liệu, giữ chữ thao tác giản dị | Trong bộ phông cục bộ hiện tại chỉ thấy khai báo kiểu đứng. Chưa cần thêm phông để tạo hiệu ứng nghiêng |
| Khu tra cứu nhanh nằm sau phần giới thiệu | Đưa ô nhập thẳng lên ảnh phòng đọc. Tận dụng cách nhóm gợi ý của thanh tìm kiếm | Không buộc người đọc mở tìm kiếm lần thứ hai hoặc tìm giữa các ô rải rác |
| Phần hỗ trợ sinh viên dùng ảnh phòng đọc An Khánh kèm nội dung | Dùng ảnh cơ sở để người đọc nhận ra nơi cần tới | Ảnh đại diện cơ sở không được mô tả là ảnh chính xác của phòng đặt |
| Có khu nghiên cứu, đào tạo, bản đồ và tin tức với bố cục khác nhau | Biến đổi bố cục theo việc tìm sách, chọn nguồn và xem cơ sở | Chỉ hiển thị ba cơ sở trong dữ liệu LIC. Không đưa nguyên bản đồ sáu địa điểm của trường vào |
| Nền chuyển động, chuyển slide và chữ chạy | Chuyển nhẹ khi người dùng chủ động đổi nội dung | Không tự đổi lựa chọn khi đang đọc, không chặn thao tác để đợi hiệu ứng |

## 2. Sơ đồ trang chủ

Thứ tự đọc từ trên xuống. Bên trái và phải trong bảng là hai vùng của cùng một hàng trên màn hình rộng. Cột cuối xác định thứ tự khi không còn đủ chỗ.

| Vùng | Desktop | Điện thoại |
|---|---|---|
| 01 · Điều hướng | Logo LIC bên trái, bốn nhóm ở giữa, đã lưu, tài khoản và menu ở cuối | Logo, đã lưu, tài khoản, menu. Tìm kiếm vẫn nhìn thấy trong phần mở đầu |
| 02 · Tra cứu | Một ảnh tràn chiều rộng, tiêu đề, loại tài liệu, một ô tìm, nút chính và tìm nâng cao | Tiêu đề gọn, chọn loại và trường, nhập từ khóa, nút tìm đủ rộng, tìm nâng cao |
| 03 · Dịch vụ | Năm lối tắt đọc được bằng chữ, cùng một hàng khi đủ rộng | Hai hoặc ba cột tùy độ dài. Có thể dùng Hướng dẫn làm mục thứ sáu như bản cũ |
| 04 · Khám phá học liệu | Kệ ngang trên nền sáng, nút điều hướng và liên kết đến nhóm đang xem | Thấy hai bìa nếu vừa. Có thể vuốt và chuyển bằng nút, tên sách không bị cắt nửa dòng |
| 05 · Tài nguyên học thuật | Một vùng xanh sâu, tên nguồn và mô tả bên trái, danh sách nguồn bên phải | Danh sách liên kết có mô tả ngắn. Không buộc chạm lần một để xem ảnh rồi lần hai mới mở |
| 06 · Theo chủ đề | Danh sách hai hoặc ba cột bám vào chủ đề có thật | Một hoặc hai cột, cho phép tên dài xuống dòng |
| 07 · Không gian thư viện | Bộ chọn, địa chỉ, lịch và hành động bên trái. Một ảnh lớn bên phải | Chọn cơ sở, đọc giờ và địa chỉ trước ảnh. Luôn thấy nhãn lịch minh họa |
| 08 · Cập nhật từ LIC | Một hoạt động có nguồn ở bên trái, tối đa ba thông báo bên phải | Ưu tiên thông báo còn hiệu lực, tiếp đến hoạt động. Nếu ít nội dung, thu gọn khoảng trống |
| 09 · Liên kết và chân trang | Đối tác gọn, nhóm liên hệ, dịch vụ. Copyright trái, chú thích và liên kết phải | Xếp nhóm dọc. Hai phần bản quyền xuống hàng, tránh nút hỗ trợ nổi |

**Thử nghiệm quan trọng nhất** · Ở 1366 × 768, người xem thấy tên thư viện, ô tìm, nút tìm, các lối tắt và dấu hiệu bắt đầu khu vực học liệu. Ở 390 × 844, họ có thể nhập và gửi ngay mà không cuộn. Nếu thiếu chỗ, giảm câu giới thiệu, khoảng trống và chiều cao ảnh theo thứ tự đó. Không giảm cỡ chữ nhập liệu hoặc bỏ đường vào tìm nâng cao.

## 3. Hệ màu thử nghiệm

Giữ các biến thương hiệu có sẵn khi có thể. Bảng này xác định vai trò thị giác để dựng mẫu, chưa phải bảng màu đã được trường duyệt. Mỗi cặp chữ và nền thực tế vẫn phải đo sau khi ghép ảnh.

| Vai trò | Màu đề xuất | Quy tắc |
|---|---|---|
| Nhận diện | `#018486` | Dấu nhận biết, viền chọn, chi tiết thương hiệu |
| Hành động chính | `#006F73` | Nút tìm trên nền trắng, chữ trắng. Thử thêm trạng thái rê chuột, nhấn, tập trung |
| Nền sâu | `#003D3E` | Phần mở đầu khi ảnh chưa tải và khu tài nguyên |
| Chân trang | `#002C2D` | Chữ trắng, đường phân cách tiết chế |
| Điểm nhấn | `#D9B86C` | Chi tiết nhỏ trên nền tối. Không dùng cho chữ nhỏ trên nền trắng |
| Nền đọc | `#FFFFFF`, `#F8F8F5` | Ưu tiên trắng cho tra cứu và trang dữ liệu |
| Nền chọn | `#EDF7F6` | Kết hợp với nhãn hoặc dấu chọn để nhận ra trạng thái |
| Chữ chính | `#182C32` | Giữ màu mực hiện có để giảm thay đổi ngoài ý muốn |
| Cảnh báo | `#992D24` | Có thông báo bằng chữ, chỉ rõ trường cần sửa |

Chỉ chọn một nút nổi bật cho mỗi nhóm tác vụ. Kệ sách không cần sáu nút đặt mượn cùng màu cạnh tranh với tìm kiếm. Nút lưu là thao tác phụ. Khi một cuốn đã lưu, hiển thị cả thay đổi biểu tượng và tên thao tác “Bỏ lưu”.

## 4. Chữ, khoảng cách và ảnh

| Thành phần | Rộng | Hẹp | Lưu ý |
|---|---|---|---|
| Tiêu đề trang chủ | 60–76 px | 34–42 px | Source Serif 4, ưu tiên một đến hai dòng, kiểm tra dấu tiếng Việt |
| Tiêu đề khu vực lớn | 40–52 px | 26–32 px | Giới hạn ở phần học liệu và tài nguyên |
| Tiêu đề trang nghiệp vụ | 32–40 px | 24–30 px | Tên luận văn dài được phép xuống nhiều dòng |
| Tên tài liệu | 16–18 px | 15–17 px | Be Vietnam Pro đậm vừa, ưu tiên phân biệt các giáo trình có bìa giống nhau |
| Nội dung và biểu mẫu | 16 px | 16 px | Khoảng cách dòng khoảng 1,5–1,65 cho đoạn văn |
| Nguồn, năm, tác giả | 13–15 px | 13–15 px | Tránh chữ mảnh trên ảnh. Tên dài phải đọc được trên trang chi tiết |

- Bắt đầu từ khung nội dung hiện tại rộng tối đa 1200 px. Ảnh nền và màu nền có thể kéo hết chiều ngang. Căn mép logo, ô tìm, kệ và chân trang theo cùng khung.
- Dùng bước khoảng cách 4 px. Biểu tượng đến nhãn 8 px, nội dung liên quan 12–16 px, giữa nhóm 24–32 px, giữa khu vực 48–80 px trên desktop và 32–48 px trên mobile. Đây là điểm xuất phát để chỉnh trên màn hình thật.
- Giữ bo góc vừa phải. Dùng bóng nhẹ ở bìa sách và vùng nổi. Không bọc mỗi đoạn văn trong một thẻ. Tránh gạch ngang ở mọi ranh giới.
- Giữ Reicon và tài sản cục bộ. Thử bỏ Roboto Condensed khỏi thanh liên hệ và chân trang sau khi kiểm tra xuống dòng. Chỉ loại tệp phông nếu chắc chắn không còn nơi dùng.
- Bìa OPAC gốc 160 × 210 px. Đặt cả bìa trong khung, giữ tỷ lệ, tránh phóng quá kích thước nguồn. Dùng khoảng cách và chữ để tăng sức nặng của kệ. Khi thiếu ảnh, vẫn có tên, tác giả và đường vào chi tiết.
- Ảnh nền cần có vùng đủ tối sau chữ. Thử cắt ảnh trên màn hình dọc và ngang, kiểm tra ảnh lỗi, phông chưa tải và kết nối chậm. Nếu đổi ảnh đầu, đối chiếu ảnh tải sớm trong `index.html` để tránh tải hai bản không cần thiết.

## 5. Chuyển động và khả năng tiếp cận

| Thao tác | Phản hồi đề xuất | Khi bật giảm chuyển động |
|---|---|---|
| Cuộn qua phần mở đầu | Đổi nền thanh điều hướng trong 150–220 ms, giữ kích thước và vị trí | Đổi ngay |
| Tập trung vào ô tìm | Viền rõ, con trỏ và nhãn ổn định | Giữ viền |
| Rê lên bìa sách | Nâng tối đa 3–4 px, bóng nhẹ | Chỉ đổi viền hoặc bóng |
| Đổi nhóm sách hoặc cơ sở | Cập nhật nội dung ngay, chuyển mờ ảnh tối đa 200 ms | Thay ảnh ngay |
| Lưu tài liệu | Đổi tên nút, trạng thái, số lượng và thông báo ngắn | Cùng phản hồi, không dịch chuyển |

Mục tiêu kiểm tra nội bộ gồm chữ thường đạt tương phản 4,5:1, chữ lớn và dấu hiệu điều khiển thiết yếu đạt 3:1, vùng chạm chính khoảng 44 × 44 px trở lên. Kiểm tra điều hướng chỉ với bàn phím, phóng to 200%, chế độ giảm chuyển động và ít nhất một lượt đọc tên nút bằng trình đọc màn hình khi có thiết bị. Ghi phần chưa thử vào biên bản. Các mục tiêu này chưa đủ để tuyên bố đạt chứng nhận khả năng tiếp cận.

## 6. Tiêu chí chọn giữa hai phương án hình ảnh

Dựng cùng nội dung ở hai kích thước 1440 × 900 và 390 × 844. Phương án chính dùng ảnh phòng đọc tràn nền. Phương án dự phòng dùng nền xanh sâu ở vùng chữ và ảnh lệch về một bên, hòa màu ở mép. Ưu tiên phương án đọc được tiêu đề và ô tìm trên cả hai màn hình, giữ logo rõ, không cắt mất chủ thể quan trọng. Chụp thêm trạng thái ảnh chưa tải để chứng minh tìm kiếm vẫn dùng được. Ghi lại phương án chọn và lý do trong nhật ký quyết định.
