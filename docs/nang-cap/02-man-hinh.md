# 02 · Đặc tả màn hình và trạng thái

[Tổng quan](README.md) · [Thiết kế](01-thiet-ke.md) · [Nhiệm vụ](03-cong-viec.md) · [Nghiệm thu](04-nghiem-thu.md)

Các đoạn bắt đầu bằng `#/` là phần cuối địa chỉ trong bản mẫu. Tên hàm và tệp giúp tìm đúng nơi cần xem khi triển khai. Những hành vi ghi “đề xuất” chưa có trong bản hiện tại.

## 1. Khung dùng chung

**Điểm chạm** · `index.html`, `data.js` với `nav`, `resourceLinks`, `aboutLinks`, `pages.js` với `utility`, `header`, `footer`, `app.js` với `render`, `mobile`, `closeMenus`, `updateScroll`.

| Người đọc chọn | Đích đến | Điều kiện |
|---|---|---|
| Logo LIC | `#/` | Tên truy cập cho biết về trang chủ. Giữ liên kết bỏ qua điều hướng tới nội dung chính |
| Tài nguyên | `#/tai-nguyen` | Bao gồm tra cứu, sách in, kho số, cơ sở dữ liệu, tài nguyên mở, bộ sưu tập và chủ đề |
| Dịch vụ | `#/dich-vu` | Mượn trả, đặt phòng, dịch vụ CNTT. Có đường mở trang tổng hợp dù mục có menu con |
| Hướng dẫn | `#/huong-dan` | Giữ đủ tám tài liệu hướng dẫn và các quy trình theo việc |
| Giới thiệu | `#/gioi-thieu` | Giữ đường tới lịch sử, nội quy, cơ sở và cộng tác viên |
| Đã lưu, Tài khoản | `#/da-luu`, `#/tai-khoan` | Có tên truy cập cho nút chỉ có biểu tượng. Số lượng cập nhật sau khi lưu |
| Menu mở rộng | `#/tin-tuc`, `#/thong-bao`, `#/lien-he`, `#/co-so` và các trang phụ | Trên điện thoại menu có cả bốn nhóm chính, đóng được bằng Escape và nút đóng |
| Tìm nhanh khi ô chính đã khuất | Ô tìm đang có hoặc `#/tra-cuu` | Nếu ở trang chủ, đưa về ô tìm và đặt tiêu điểm. Tránh sinh hai biểu mẫu có cùng mã định danh |

**Đầu trang.** Hiện tại `index.html` có vùng tiện ích riêng. Khi chuyển thông tin liên hệ xuống dưới, rà cả điểm khởi tạo vùng này, khoảng đệm cuộn, vị trí menu và kiểm thử dựng HTML. Ở trang con luôn đọc được menu trước khi cuộn. Khi đổi kích thước qua ngưỡng menu di động, phải bỏ khóa cuộn, lớp phủ và trạng thái mở còn sót.

**Chân trang.** Giữ điện thoại, email, ba địa chỉ, liên kết công vụ và cổng hỗ trợ. Chỉ một nút hỗ trợ nổi. Giữ nguyên hai nội dung sau, desktop cùng hàng và màn hình hẹp được phép xuống hàng.

- Bên trái hiển thị “Copyright © 2022. Bản quyền thuộc về UTH”.
- Bên phải hiển thị “Bản thiết kế minh họa trang thư viện · Website chính thức của trường tại [https://lic.ut.edu.vn/](https://lic.ut.edu.vn/)”. Liên kết có gạch chân, mở thẻ mới an toàn. Không thay năm hoặc URL khi đổi phong cách.

## 2. Tìm kiếm trên trang chủ

**Luồng chính** · Mở `#/` → chọn phạm vi nếu cần → nhập từ khóa → Enter hoặc Tìm kiếm → kết quả → chi tiết → quay lại đúng danh sách.

- Đề xuất tiêu đề chính “Thư viện UTH”. Ô nhập có nhãn riêng “Từ khóa tra cứu”, gợi ý “Tên sách, tác giả, chủ đề hoặc mã tài liệu”. Một tiêu đề cấp một trên mỗi trang. Tránh lặp tên thư viện hai lần trong tiêu đề thẻ trình duyệt do `render` đang nối hậu tố.
- Mặc định tìm mọi loại và mọi trường. Giữ các trường nhan đề, tác giả, chủ đề, mã tài liệu. Không bắt buộc chọn bộ lọc trước khi gõ. Truy vấn rỗng mở danh mục với phạm vi đang chọn.
- Máy tính chọn phạm vi bằng dãy nút, điện thoại dùng danh sách chọn. Hai cách phải gửi cùng giá trị. Đổi kích thước giữa lúc nhập vẫn giữ từ khóa và loại đã chọn. Không xóa từ khóa khi mở rồi đóng tìm nâng cao.
- Giữ hai khái niệm tách biệt. **Phạm vi tìm** tác động đến lần gửi biểu mẫu. **Nhóm trên kệ** chỉ thay đổi tài liệu đang xem. Đổi nhóm trên kệ không được sửa tiêu chí tìm.
- Không gửi nội dung tìm kiếm đến hệ thống ngoài trong lúc nhập. Nếu làm gợi ý, dùng danh mục cục bộ, tối đa năm kết quả có tên và loại. Phím lên/xuống đổi mục, Escape đóng, Enter gửi truy vấn nếu chưa chọn mục. Khi có bộ gõ tiếng Việt, đợi người dùng kết thúc ghép chữ.

### Quy ước loại tài liệu

| Lựa chọn | Đích xem đầy đủ | Kết quả với bộ mẫu hiện tại |
|---|---|---|
| Tất cả | `#/tra-cuu` | 40 mục |
| Sách in | `#/tra-cuu?type=1` | 24 sách in |
| Giáo trình và bài giảng số | `#/thu-vien-so?type=2` | 8 mục. Đây là nhóm hiện mang tên “Tài liệu số” trong mảng loại |
| Luận văn | `#/thu-vien-so?type=3` | 4 mục |
| Tạp chí | `#/thu-vien-so?type=4` | 4 mục |
| Thư viện số | `#/thu-vien-so` | Cả 16 mục thuộc ba nhóm số |

Các đường trên dành cho liên kết mở nhóm. Biểu mẫu tìm chung vẫn có thể trả về `#/tra-cuu?type=3&q=...`. Giữ giá trị số cũ trong URL. Trên trang kho số, danh sách chọn đã bỏ sách in nên vị trí hiển thị lệch một đơn vị so với giá trị URL. Kiểm tra cả thao tác áp dụng và gỡ bộ lọc. Nếu đổi tên nhóm số, chỉ đổi nhãn hiển thị cần thiết, rà lại từ khóa tìm hiện có.

### Lối tắt

| Nhãn | Đích |
|---|---|
| Thư viện số | `#/thu-vien-so` |
| Cơ sở dữ liệu | `#/co-so-du-lieu` |
| Mượn và trả sách | `#/muon-tra`, giữ đường tới sách đang mượn |
| Đặt phòng học | `#/dat-phong` |
| Giờ mở cửa | Đưa đến vùng cơ sở trên trang chủ hoặc `#/co-so` nếu mở trang riêng |
| Hướng dẫn trên điện thoại | `#/huong-dan` |

Nếu cuộn trong trang, tránh thay phần địa chỉ mà bộ định tuyến đang dùng. Sau khi chuyển, tiêu đề vùng phải ở dưới thanh điều hướng và có thể tiếp tục bằng Tab.

## 3. Kệ học liệu và thẻ sách

**Điểm chạm** · `home`, `shelf`, `bookCard`, `quickSave`, `bookUrl`, `digitalRow`, `featuredBooks`, `digitalBooks`.

1. Kệ mặc định dùng danh sách sách in đã biên tập. Đề xuất nhãn “Sách giới thiệu” và liên kết “Xem sách in” tới `#/sach-moi`. Danh sách hiện xếp theo thứ tự giới thiệu, không có ngày nhập kho để hứa “mới nhất”.
2. Các nhóm còn lại gồm Giáo trình số, Luận văn và Tạp chí. Dùng ba đường có tham số loại ở bảng trên. Lối vào toàn bộ kho số nằm trong dịch vụ và tài nguyên. Không thêm nhóm trùng nội dung.
3. Mỗi lần đổi nhóm đưa kệ về đầu nhóm đó. Tính giới hạn theo số mục trong nhóm. Khi chỉ có bốn mục và đủ chỗ cho sáu, hiện bốn mục duy nhất và tắt điều khiển thừa. Không lấp chỗ trống bằng sách lặp.
4. Một thẻ có vùng mở chi tiết và nút lưu riêng. Không lồng nút vào liên kết. Hiển thị tên, tác giả, năm, loại. Sách in có trạng thái theo ngày chụp OPAC. Tài liệu số có đường vào biểu ghi. Giữ tên đầy đủ ở trang chi tiết.
5. Khi không có dữ liệu, ẩn nhóm rỗng hoặc giải thích và dẫn tới danh mục đầy đủ. Khi ảnh lỗi vẫn mở được tài liệu. Nội dung tĩnh không cần màn hình tải giả.

**Rủi ro cần giải quyết trước khi thêm nút lưu.** Hiện `finish` có thể gọi `render(true)`, đặt lại `slide` và `offset`. Nếu đang ở cuối kệ, nút vừa bấm có thể biến mất trước bước trả tiêu điểm. Cần cập nhật cục bộ hoặc khôi phục đúng nhóm, vị trí, cơ sở và từ khóa trước khi trả tiêu điểm. Thử cả tình huống bỏ lưu mục cuối tại `#/da-luu`. Nếu nút đã bị gỡ, chuyển tiêu điểm tới mục kế tiếp hoặc tiêu đề trạng thái trống.

## 4. Tài nguyên và chủ đề

- Khu tài nguyên có năm liên kết trực tiếp tới ba nhóm số, `#/co-so-du-lieu` và `#/tai-nguyen-mo`. Mỗi mục cho biết loại nội dung và điều kiện truy cập nếu có. Trên desktop ảnh hoặc mô tả đổi khi rê chuột hay dùng bàn phím. Trên điện thoại chạm một lần là đến đích.
- `subjects` đang được tạo theo thứ tự gặp chủ đề trong `books`. Sinh liên kết theo chỉ số gốc, bỏ mục “Mọi chủ đề”. Nếu sắp xếp lại tên để trình bày, giữ cặp tên và chỉ số ban đầu. Không dùng vị trí mới của danh sách đã sắp.
- Chọn “Logistics” phải thấy sách 27290. Chọn “Công nghệ thông tin” phải tìm thấy 3869 trong kết quả thích hợp. Không dựng nhóm ngành giả để đủ số ô. Khi có nhiều mục, dùng “Tất cả chủ đề” tới `#/tai-nguyen`.
- Nếu chưa có ảnh được phép sử dụng cho một nguồn, giữ tên và mô tả. Không lấy ảnh từ website tham khảo để lấp chỗ trống.

## 5. Cơ sở và lịch

| Cơ sở trong bản mẫu | Chi tiết | Mở đặt phòng | Giá trị lọc điểm nhận trong tra cứu |
|---|---|---|---|
| Võ Oanh | `#/co-so/0` | `#/dat-phong?campus=0` | 1 |
| An Khánh | `#/co-so/1` | `#/dat-phong?campus=1` | 2 |
| Trung Mỹ Tây | `#/co-so/2` | `#/dat-phong?campus=2` | 3 |

Chọn An Khánh mặc định để thống nhất với ảnh mở đầu hiện có. Khi đổi cơ sở, cập nhật cùng lúc tên, ảnh, mô tả ảnh, phòng, địa chỉ, giờ trong tuần, thứ Bảy và liên kết. Giữ ba lựa chọn nhìn thấy được. Gắn nhãn “Lịch minh họa” cạnh giờ. Không suy ra “Đang mở cửa”, sức chứa hay số chỗ trống thực tế. Ghim chỉ đường cần đối chiếu theo [bảng nguồn](../nguon-va-noi-dung.md).

Tham số `campus=0` ở bộ lọc tra cứu có nghĩa tất cả điểm nhận, còn trang đặt phòng dùng nó cho Võ Oanh. Không truyền thẳng giá trị từ bộ lọc sang đặt phòng.

## 6. Hoạt động và thông báo

**Thứ tự chọn** · Nội dung liên quan trực tiếp tới dịch vụ LIC còn hiệu lực → hướng dẫn hữu ích có nguồn → bài lưu trữ có ngày rõ ràng. Không tự chuyển tin chung của trường sang nhãn “Hoạt động thư viện”.

- Có thể dùng bài `#/tin-tuc/hop-tac-thu-vien-bach-khoa-2025` làm ví dụ hoạt động, kèm ngày 09/07/2025. Tránh nhắc lại cùng chủ đề ở danh sách bên cạnh. Nếu chỉ có bài lưu trữ, đổi tiêu đề phù hợp hoặc thu gọn thành liên kết kho.
- Thông báo hiển thị tối đa ba mục. Phân biệt ngày đăng và hạn tham gia. Khảo sát đã kết thúc không xuất hiện như lời mời. Khi không có thông báo phù hợp, không tự điền ba mục mới nhất của trường.
- Giữ hai kho `#/tin-tuc` và `#/thong-bao`, lọc năm, tìm tiêu đề, nguồn và tệp PDF. Liên kết mã chữ và mã số cũ phải mở cùng nội dung. Không đổi thứ tự dữ liệu gốc để ép bài lên đầu.

## 7. Các trang bên trong

| Trang | Cấu trúc cần có | Trạng thái cần xử lý |
|---|---|---|
| Tra cứu, Sách mới, Thư viện số | Ô tìm gọn, tổng kết quả, bộ lọc đang áp dụng, sắp xếp, danh sách và phân trang tám mục | Có kết quả, hết sách, rỗng, gỡ một lọc, xóa tất cả, mở OPAC hoặc DSpace theo từ khóa |
| Chi tiết sách in | Bìa cạnh nhan đề và tác giả, số bản và ngày chụp, Đặt mượn, Lưu, thông tin xuất bản, kho và OPAC | Còn, hết, đã đặt, đã lưu. Nếu đến từ kết quả thì quay về đúng `from` gồm cả lọc và trang |
| Chi tiết tài liệu số | Tên, tác giả, loại, năm, đơn vị, liên kết mở biểu ghi, Lưu | Không đưa nút mượn sách in, không hứa tải được tệp. Nêu điều kiện truy cập của nguồn |
| Tài liệu đã lưu | Cùng cách nhận diện tài liệu với kết quả | Trống, thêm, bỏ, còn dữ liệu mẫu cũ, lưu cục bộ bị hạn chế |
| Tài khoản | Nhãn mẫu, sách đang mượn và hạn trả trước, phiếu chờ, lịch phòng, yêu cầu hỗ trợ | Gia hạn thử một lần, hủy có xác nhận, hủy thao tác giữ nguyên dữ liệu. Đặt lại dữ liệu tách khỏi tác vụ hằng ngày |
| Đặt phòng | Cơ sở, ngày, số người, phòng, giờ và xác nhận | Phòng A tối đa 6, B tối đa 10 theo mẫu. Ngày không còn giờ phải có lý do và cách đổi ngày. Không tự chọn lại giờ đã mất hiệu lực |
| Hướng dẫn, dịch vụ và tài nguyên | Nhóm theo việc, hiển thị loại tài nguyên và nơi sẽ mở | Giữ 8 hướng dẫn, 6 bộ sưu tập, nguồn mở, hỗ trợ Turnitin. Thể hiện rõ khi rời trang |
| Giới thiệu, liên hệ, cơ sở và trang phụ | Tiêu đề gọn, đường quay về, thông tin theo nguồn | Báo lỗi cạnh trường nhập, xác nhận chỉ lưu chủ đề hỗ trợ cục bộ, không gửi thư thật |
| Kho và chi tiết bài | Nguồn, ngày, tiêu đề, nội dung, liên kết gốc và bài khác | Không khớp bộ lọc, bài lưu trữ, mã cũ, bài không tồn tại, quay về danh sách |

Khi trình duyệt chặn lưu trữ, vẫn dùng được chức năng trong phiên và thông báo dữ liệu có thể mất khi tải lại. Khi liên kết ngoài cần mạng, giữ nội dung đã có và đường quay về. Không thêm luồng xác thực, thanh toán hoặc xác nhận giao dịch thật vào bản trình bày.
