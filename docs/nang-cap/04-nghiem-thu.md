# 04 · Kịch bản nghiệm thu và biên bản

[Tổng quan](README.md) · [Thiết kế](01-thiet-ke.md) · [Màn hình](02-man-hinh.md) · [Nhiệm vụ](03-cong-viec.md)

**Mốc đối chiếu trước nâng cấp** · Tại phiên bản `188bd73`, lệnh `npm test` trả về 126 trang và 367 URL. Đây là kết quả của bản hiện hành. Tất cả các ca nghiệm thu giao diện mới bên dưới đều **chưa chạy**. Số URL có thể thay đổi khi thêm lối đi. So sánh danh sách đích và giải thích chênh lệch thay vì ép số đếm bằng nhau.

## 1. Chuẩn bị

- Dùng một hồ sơ trình duyệt thử riêng cho các thao tác ghi. Giữ thêm một hồ sơ thử có dữ liệu từ bản cũ để kiểm tra nâng cấp. Không xóa dữ liệu thật của người dùng.
- Tại thư mục dự án, chạy `npm test`. Dùng `npm start` và mở [bản cục bộ](http://127.0.0.1:4173/#/) nếu chưa có máy chủ. Thử lại bằng cách mở trực tiếp `index.html`. Hai cách mở có thể dùng vùng lưu trữ khác nhau.
- Ghi phiên bản, ngày, hệ điều hành, trình duyệt, kích thước khung xem, thu phóng và chế độ giảm chuyển động. Ảnh trước và sau cần cùng kích thước, cùng trang và cùng truy vấn. Không chụp thông tin cá nhân thật.
- Khi kiểm tra mạng, phân biệt đường dẫn đúng với dịch vụ đang hoạt động. Ghi riêng khi không thể xác minh quyền truy cập hoặc hệ thống bên ngoài. Không gửi yêu cầu hỗ trợ hay đăng ký dịch vụ thật.

## 2. Kịch bản trình bày khoảng ba phút

| Thời gian | Thao tác trực tiếp | Câu hỏi cần trả lời |
|---|---|---|
| 0:00–0:30 | Mở trang ở 1440 px và 390 px, chưa cuộn | Đây là thư viện nào? Nhập từ khóa ở đâu? Xem giờ thế nào? |
| 0:30–1:05 | Tìm “logistics”, mở sách 27290, lưu và quay lại | Có phân biệt được sách còn trong bản lưu với tình trạng thời gian thực? Bộ lọc có giữ nguyên? |
| 1:05–1:40 | Trở về kệ, chọn Giáo trình số, mở 3869 và chỉ liên kết tới kho | Tài liệu số khác sách in ở hành động nào? |
| 1:40–2:15 | Chọn An Khánh, xem lịch và mở đặt phòng | Cơ sở, ảnh và lịch có khớp? Người xem có biết lịch chỉ minh họa? |
| 2:15–2:45 | Mở tài khoản, xem sách đã lưu, xem mục cập nhật LIC | Đường quay lại việc đang làm có rõ không? Các tin chung của trường nằm ở đâu? |
| 2:45–3:00 | Chỉ dòng chú thích cạnh copyright, hỏi phần cần ưu tiên | Ghi nhận lựa chọn bố cục, nội dung cần xác nhận và phạm vi lần sau |

Ở mốc M1 chỉ trình diễn những phần đã có. Khi đánh giá khả năng tự sử dụng, để người xem tự tìm trước khi hướng dẫn. Ghi chỗ họ dừng, bấm nhầm hoặc cần trợ giúp. Ý kiến về thẩm mỹ và lỗi thao tác nên được ghi riêng.

## 3. Ca kiểm tra chức năng

### Q01–Q05 · Truy cập và tìm kiếm

| Mã | Thực hiện | Đạt khi |
|---|---|---|
| Q01 | Chạy bộ kiểm thử, mở `#/`, `#main`, đường dẫn tới sách và một đường dẫn không tồn tại | Không lỗi kiểm thử. Trang hợp lệ có đúng một tiêu đề cấp một, không xuất hiện giá trị thiếu. Đường sai có thông báo và lối về |
| Q02 | Đi lần lượt qua logo, bốn nhóm chính, các mục mở rộng, đã lưu, tài khoản, lối tắt. Mở menu điện thoại rồi tăng lên 1024 px | Đủ đích ở tài liệu 02. Thao tác bàn phím đến được mọi mục. Đóng menu trả tiêu điểm, lớp phủ và khóa cuộn biến mất. Không mất liên hệ |
| Q03 | Mở mới trang chủ ở 1366 × 768, 390 × 844 và 320 × 640. Cuộn qua ảnh, vào trang con và trở lại. Thử ảnh lỗi | Tên thư viện, ô nhập và nút tìm đọc được, gửi được ngay. Ở 1366 px thấy lối tắt và đầu khu học liệu. Header không đè nội dung, logo vẫn nhận ra khi ảnh lỗi |
| Q04 | Nhập “logistics”, tìm bằng nút rồi Enter. Tìm “dinh gia huy” theo tác giả với năm 2026, tìm 27290 theo mã. Mở rồi đóng nâng cao. Nếu có gợi ý, thử bộ gõ, mũi tên và Escape | “logistics” ra 7 mục. Tác giả và năm tìm thấy 27291, mã tìm đúng 27290. Không mất từ khóa khi đóng. Chọn gợi ý không gây gửi hai lần |
| Q05 | Mở lần lượt mọi loại, sách in và kho số. Trong kho số áp dụng từng nhóm rồi xóa lọc. Lặp lại từ liên kết trên kệ | Với bộ mẫu hiện hành có 40 mục, 24 in, 16 số. Ba nhóm số lần lượt 8, 4 và 4. Danh sách không lẫn sách in khi mở kho số. Kết quả chỉ gồm tài liệu số vẫn có cách mở và lưu |

### Q06–Q10 · Kệ, nguồn, cơ sở và bộ lọc

| Mã | Thực hiện | Đạt khi |
|---|---|---|
| Q06 | Nhập từ khóa chưa gửi, đổi nhóm kệ, chuyển đến cuối, đổi sang nhóm bốn tài liệu trên màn hình rộng. Thử vuốt và nút trước/sau trên điện thoại | Không lặp mục, không chuyển tới vùng trống. Nhóm ngắn không có nút thừa. “Xem tất cả” đến đúng nhóm. Không đổi phạm vi hoặc từ khóa của biểu mẫu tìm |
| Q07 | Đổi cơ sở, lưu tài liệu ở cuối kệ, tải lại, mở Đã lưu, xóa mục cuối. Lặp lại trong hồ sơ chặn lưu trữ và với hồ sơ có dữ liệu cũ | Ngay sau khi lưu vẫn ở đúng vị trí, nhóm, cơ sở và nút. Sau tải lại cùng địa chỉ, tài liệu vẫn còn khi được phép lưu. Khi bị chặn có cảnh báo. Không mất bản ghi cũ, không lỗi khi danh sách trống |
| Q08 | Chọn Logistics, Công nghệ thông tin và xem toàn bộ chủ đề. Mở ba nhóm số, cơ sở dữ liệu, tài nguyên mở, sáu bộ sưu tập và tám hướng dẫn. Nếu có lọc hướng dẫn, thử từ khóa vô nghĩa rồi xóa | Đúng chủ đề chứa 27290 và 3869 tương ứng. Link có tên, không phụ thuộc rê chuột. Đích ngoài khớp danh mục nguồn. Có đường quay lại hoặc xóa từ khóa |
| Q09 | Chọn lần lượt cả ba cơ sở. Mỗi lần đối chiếu ảnh, địa chỉ, phòng, giờ tuần và thứ Bảy, đường tới bản đồ, chi tiết và đặt phòng. Thử lại bằng bộ lọc điểm nhận | Chi tiết và đặt phòng dùng chỉ số 0, 1, 2. Điểm nhận dùng 1, 2, 3. Chọn An Khánh mở `#/dat-phong?campus=1` có ảnh cơ sở 2. Lịch có nhãn minh họa, không hiện “Đang mở cửa” |
| Q10 | Tìm 27290 ở Luận văn, gỡ lọc. Tìm “khongcotailieu”. Mở danh sách nhiều trang, sang trang hai, thay lọc hoặc sắp xếp, mở một sách rồi quay lại. Nếu có hai kiểu xem, chuyển giữa chúng | Gỡ Luận văn vẫn giữ 27290. Rỗng có hướng sửa và liên kết OPAC, DSpace mang từ khóa. Đổi lọc về trang đầu. Quay lại giữ chính xác truy vấn, bộ lọc, thứ tự, trang và kiểu xem nếu có |

### Q11–Q15 · Tài liệu, tài khoản và cập nhật

| Mã | Thực hiện | Đạt khi |
|---|---|---|
| Q11 | Mở 27290, 27265, 3869 và một tài liệu bằng liên kết trực tiếp. Từ danh sách mở một sách rồi quay lại | 27290 có dữ liệu OPAC ngày 19/12/2026, 50/50 bản trong mẫu sạch và mã kho. 27265 hết sách, không đặt được. 3869 mở biểu ghi DSpace, không có đặt mượn in. Liên kết trực tiếp không có nút quay lại kết quả giả |
| Q12 | Tại An Khánh chọn một ngày làm việc tương lai, phòng A và 7 người. Đổi sang B, chọn giờ trống và xác nhận. Thử thêm Chủ nhật, ngày không còn giờ và hủy lịch vừa tạo | Phòng A báo giới hạn 6 người. B cho phép nhóm 7. Ngày không khả dụng có giải thích và không gửi được. Tạo đúng một lịch mẫu trong tài khoản, hủy đúng lịch. Không tạo giao dịch ngoài |
| Q13 | Với hồ sơ thử mới, đặt 27290, thử hủy rồi quay lại, sau đó xác nhận hủy. Gia hạn một khoản đang mượn. Thử liên hệ thiếu nội dung rồi dùng dữ liệu giả hợp lệ | Chỉ tạo một phiếu. Đóng hộp thoại không làm mất phiếu. Gia hạn thử thêm 7 ngày một lần. Hỗ trợ báo lỗi rõ và chỉ lưu chủ đề. Không hiển thị thông báo đã gửi ra ngoài |
| Q14 | So trang chủ với danh sách bài LIC đã chọn. Mở kho tin và thông báo, lọc năm 2025 và tìm “olympic” ở kho tin. So mã cũ `#/thong-bao/5` và `#/thong-bao/4` với mã chữ | Tối đa một hoạt động và ba thông báo trên trang chủ. Kho có 5 tin, 7 thông báo gồm 4 LIC và 3 của trường. Năm 2025 có 2 thông báo. “olympic” có 1 bài. Khảo sát ghi đã kết thúc, mượn liên thư viện mở đúng văn bản |
| Q15 | Cuộn cuối trang chủ, trang chi tiết và bài viết. Dùng Tab đến liên hệ và liên kết LIC. Thử ở 320, 390, 900, 901, 1366 và 1440 px | Giữ nguyên hai câu ở tài liệu 02. Copyright trái, chú thích phải khi đủ rộng. Khi hẹp không bị nút nổi che. URL đúng `https://lic.ut.edu.vn/`, mở thẻ mới. Đủ ba địa chỉ và các kênh hỗ trợ |

## 4. Kiểm tra xuyên suốt

### Q16 · Ma trận kích thước

| Khung xem đề xuất | Tình huống trọng tâm |
|---|---|
| 320 × 640, 375 × 812 | Tiêu đề dài, nút tìm đủ rộng, thanh chọn, thông báo lỗi, copyright, vùng chạm |
| 390 × 844 | Vị trí bìa đầu, nhập với bàn phím ảo, vuốt kệ, chọn cơ sở, mở bộ lọc |
| 768 × 1024 | Đọc danh sách, độ rộng ô nhập, lưới sách, ảnh cơ sở, chuyển dọc sang ngang |
| 1024 × 768 | Chuyển menu, tránh lớp phủ còn sót. Kiểm thêm 1023 px nếu giữ ngưỡng hiện tại |
| 1366 × 768 | Thấy tìm kiếm, dịch vụ và đầu khu học liệu. Nút nổi không che nội dung |
| 1440 × 900 | Độ rộng dòng, tỷ lệ ảnh, kệ 5–6 cuốn nếu đủ dữ liệu, nhóm chỉ có 4 mục, căn mép footer |

Ở mỗi kích thước thử trang chủ, kết quả, chi tiết in và số. Thêm tài khoản, đặt phòng, menu, liên hệ, bài viết ở ít nhất một khung rộng và một khung hẹp. Không tràn ngang toàn trang. Chỉ vùng có chủ đích như kệ được cuộn ngang. Ghi rõ khi chỉ dùng khung mô phỏng.

### Q17 · Bàn phím, chữ và chuyển động

- [ ] Tab từ liên kết bỏ qua menu đến nội dung chính. Shift+Tab đi ngược đúng thứ tự, viền tập trung luôn thấy được.
- [ ] Dùng Enter và Space theo loại nút. Escape đóng đúng lớp đang mở, trả tiêu điểm về vị trí hợp lý. Hộp thoại giữ tiêu điểm bên trong khi mở.
- [ ] Thử cuộn tới ô nhập, đóng menu, chuyển kệ, đổi cơ sở, lưu sách và lên đầu khi bật giảm chuyển động. Không chờ hiệu ứng kết thúc mới thao tác được.
- [ ] Đo các cặp màu trong tài liệu 01 trên nền thực, đặc biệt chữ trên ảnh, trạng thái chọn, nút phụ, cảnh báo. Phóng to 200%, tên dài và thông báo lỗi không bị cắt.
- [ ] Kiểm tên và trạng thái nút lưu, nhãn bộ lọc, nội dung cảnh báo và thông báo cập nhật qua trình đọc màn hình nếu có. Ghi rõ công cụ và giới hạn.

### Q18 · Tải trang và ngoại tuyến

- [ ] So cùng thiết bị, khung xem và điều kiện mạng. Ghi dung lượng tải đầu, số yêu cầu ảnh, thời điểm dùng được ô tìm và dịch chuyển bố cục trong ba lượt tải mới. So giá trị giữa của ba lượt, ghi nguyên nhân nếu chậm hơn.
- [ ] Kiểm ảnh đầu có yêu cầu trùng, ảnh dưới màn hình có tải quá sớm, phông và biểu tượng có đường dẫn sai. Thử mất ảnh nền và một bìa, vẫn đọc và tìm được.
- [ ] Mở `index.html` từ thư mục riêng khi ngoại tuyến, tìm một tài liệu, mở chi tiết, chọn cơ sở. Không yêu cầu nguồn mạng để vẽ giao diện cơ bản. Các nguồn ngoài vẫn cần mạng.

### Q19 · Quyết định bàn giao

| Mức | Ví dụ | Cách xử lý |
|---|---|---|
| Chặn trình diễn | Không tìm được tài liệu, sai cơ sở, mất dữ liệu cục bộ, giao dịch thử bị hiểu là thật | Sửa và chạy lại ca liên quan trước khi gửi bản đó |
| Ảnh hưởng lớn | Menu kẹt, không thao tác bằng bàn phím, mất bộ lọc khi quay lại, nút chính bị che | Gắn mã nhiệm vụ, sửa và kiểm tra lại trên ít nhất hai kích thước |
| Hoàn thiện | Khoảng cách chưa đều, ảnh cắt chưa đẹp nhưng nội dung vẫn rõ | Ghi nhận cùng ảnh và ưu tiên cho đợt tiếp theo |
| Chờ xác nhận nội dung | Giờ, bản đồ, quyền ảnh, nội quy, điều kiện truy cập | Giữ nhãn minh họa hoặc ẩn thông tin chưa xác nhận. Tách quyết định công bố khỏi buổi xem mẫu |

Chỉ ghi sẵn sàng trình diễn cho phạm vi đã kiểm. Bằng chứng gồm kết quả lệnh, ảnh trạng thái chính, ca không đạt hoặc chưa thử, ghi chú thay đổi số URL và cách mở bản. Một bản xem thử đạt yêu cầu không đồng nghĩa trường đã duyệt công bố.

<a id="kiem-tra-bo-sung"></a>

### Kiểm tra bổ sung theo báo cáo ngày 20/12/2026

Mã trong cột đầu trỏ đến [báo cáo điểm nghẽn](05-diem-nghen.md). Thử trên hồ sơ tạm, dùng dữ liệu giả. Các điều kiện sau dùng để kiểm lại sau khi sửa, chưa đánh dấu đạt.

| Mục và ca gốc | Tình huống | Điều kiện đạt |
|---|---|---|
| 01–02, 37 · Q07 | Mở hai tab cùng địa chỉ trước khi lưu, lần lượt lưu 27291 và 27290, tải lại. Thử riêng hồ sơ thiếu rooms, một mã không tồn tại và sách cũ 9, 23. | Giữ được cả hai lần lưu. Trang vẫn dùng được, không tự xóa bản ghi cũ. Liên kết chủ đề không chứa chỉ số âm. |
| 03, 08, 10, 12 · Q04–05, Q10 | Mở nâng cao trong kho số, thử điểm nhận. Gửi lại tìm kiếm từ `#/tra-cuu?type=1&sort=2&available=on`. Thử từ khóa `0`, loại 99 và trang 1.5. | Không áp điều kiện của sách in lên kho số. Giữ lọc hợp lệ và từ khóa, đưa số trang về giá trị hợp lệ, không để bộ lọc ẩn. |
| 04–07, 11, 23 · Q16–Q17 | Cuộn nút lưu cột phải qua vùng hỗ trợ. Thử 40 và 150 chữ a liền nhau, Tab ra khỏi bộ chọn, nhập từ khóa chưa gửi rồi lưu. Gia hạn hoặc hủy bản ghi cuối. | Bấm đúng nút, không tràn ngang, ô nhập và viền tiêu điểm thấy rõ. Không mất bản nháp. Sau xác nhận, tiêu điểm trở lại vùng đang thao tác. |
| 09, 22 · Q14 | Gõ olympic trước khi chọn 2026, lọc, mở bài rồi dùng đường về trong bài. | Giữ từ khóa, năm và danh sách tương ứng. |
| 13–14, 39–40 · Q09, Q12 | Đổi cơ sở và phòng ở cùng giờ, giữ biểu mẫu qua thời điểm bắt đầu. Kiểm các ngày thứ Bảy. So ảnh, phòng, địa chỉ và giờ từ trang chủ tới phiếu. | Giải thích được giới hạn theo người hoặc phòng, không gửi giờ đã qua. Dùng cùng một lịch có nhãn minh họa cho đến khi có xác nhận. |
| 15, 41–47 · Q02, Q08, Q11–Q13 | Tìm 27265, 27290, 3869, Turnitin và giờ mở cửa. Tìm đường tới hai kho chính thức, kênh trợ giúp và thao tác mẫu ở màn hẹp. | Người dùng nhận biết phạm vi, ngày chụp, đích ngoài và giao dịch thử. Giữ 8 hướng dẫn, 6 cộng đồng và 12 đích cơ sở dữ liệu. |
| 33–34, 38, 48 · Q01, Q15, Q19 | Kiểm từng URL trong bảng gốc và năm đường vào bổ sung. So mục Thư viện điện tử với giờ mở cửa. Kiểm chức năng nút liên hệ và mở bản giải nén ngoại tuyến. | Mỗi đường cũ có một đích đã duyệt hoặc trạng thái chờ rõ ràng. Đối chiếu tên và đích nút với hồ sơ bàn giao. Nội dung gói trùng bản được duyệt. |

## 5. Mẫu ghi kết quả

Sao chép bảng cho mỗi đợt. Không đánh dấu các ca chưa thực hiện.

| Mốc và phiên bản | Mã việc | Ca | Thiết bị và khung xem | Kết quả thực tế | Đạt / lỗi / chưa thử / ngoài đợt | Ảnh hoặc mã lỗi |
|---|---|---|---|---|---|---|
| … | … | … | … | … | … | … |

**Phiếu lỗi** · Mã lỗi, mức ảnh hưởng, trang và dữ liệu đầu vào, bước tái hiện, mong đợi, thực tế, minh chứng, mã việc sửa, kết quả thử lại và ngày xác nhận.

**Ghi nhận phản hồi** · Người xem, việc được giao, thao tác đầu tiên, điểm dừng, hỗ trợ đã cần, nhận xét nguyên văn, thay đổi đề xuất và tiêu chí kiểm lại.
