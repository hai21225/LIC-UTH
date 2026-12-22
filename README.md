# Thư viện UTH · Bản thử nghiệm giao diện

**[V8 · Kệ tự trượt và ảnh tự chuyển](docs/nang-cap/10-tu-dong-trinh-chieu-v8.md)** · [Mở website](index.html) · [Video tự chạy](docs/nang-cap/minh-chung/v8/autoplay.mp4) · [Tải gói v8](Thu-vien-UTH-v8.zip). Các mục v7 trở về trước được giữ làm hồ sơ.

**[V7 · Chuyển động giao diện](docs/nang-cap/09-chuyen-dong-v7.md)** · [Mở website](index.html) · [Video xem trước](docs/nang-cap/minh-chung/v7/animation.mp4) · [Gói chạy v7](Thu-vien-UTH-v7.zip). V6 và v5 bên dưới lưu lại các đợt trước.

**[V6 · Xử lý 18 điểm P1–P3](docs/nang-cap/08-ket-qua-v6.md)** · Mở [trang chủ](index.html) hoặc giải nén [Thu-vien-UTH-v6.zip](Thu-vien-UTH-v6.zip). V5 bên dưới là hồ sơ của lần nâng cấp trước.

**[Bản trình diễn v5 · Kết quả P0–P5](docs/nang-cap/06-ket-qua.md)** · Mở [trang chủ](index.html) hoặc giải nén `Thu-vien-UTH-v5.zip` rồi mở `index.html`. Đây là gói v5 được giữ làm mốc trước v6.

**[Đối chiếu LIC, bản mẫu và UTH-FE](docs/nang-cap/05-diem-nghen.md)** · Điểm nghẽn theo mức ảnh hưởng, ảnh minh chứng và thông tin cần xác nhận trước khi công bố.

**Đợt nâng cấp giao diện** — [Định hướng và phạm vi](docs/nang-cap/README.md) · [Nhiệm vụ theo đợt](docs/nang-cap/03-cong-viec.md) · [Nghiệm thu](docs/nang-cap/04-nghiem-thu.md). Các đánh dấu trong danh sách nhiệm vụ áp dụng cho bản v5.

**Tài liệu dự án** — [Kế hoạch theo đợt](docs/ke-hoach.md) · [Nguồn và thông tin chờ duyệt](docs/nguon-va-noi-dung.md) · [Kịch bản trình bày và kiểm thử](docs/kiem-thu.md) · [Bàn giao và chuyển hướng](docs/ban-giao-va-chuyen-huong.md)

Mở index.html bằng trình duyệt. Gói ZIP cần giải nén trước khi mở. Phần tra cứu và các chức năng mô phỏng chạy ngoại tuyến. Các nguồn học thuật, bản đồ và cổng trường là liên kết ngoài, cần có mạng.

## Kiểm tra nhanh

1. Gõ “logistics” để xem 7 tài liệu. Thử tìm “dinh gia huy” theo tác giả hoặc “27290” theo mã tài liệu.
2. Mở Giáo trình Quản trị Logistics, chọn Lưu tài liệu và Đặt mượn thử. Kiểm tra phiếu ở Tài khoản, thử hủy đặt và gia hạn một cuốn khác.
3. Chọn Thư viện số, tìm “kiến trúc máy tính” rồi bấm “Mở tại Thư viện số”. Xem thử bộ lọc Luận văn và Tạp chí.
4. Dùng mũi tên hoặc vuốt trên ảnh bìa để xem ba phòng đọc. Chọn một gáy sách ở phần Duyệt theo chủ đề để lọc tài liệu. Trong phần Cơ sở & giờ mở cửa, chọn cơ sở rồi bấm Đặt phòng học, chọn ngày và giờ rồi bấm Lưu lịch phòng mẫu. Xem và hủy lịch ở Tài khoản.
5. Dùng Tài khoản → Đặt lại dữ liệu mẫu để bắt đầu lại. Dữ liệu lưu riêng theo trình duyệt và địa chỉ trang. Một số trình duyệt có thể giới hạn lưu trữ khi mở tệp trực tiếp.
6. Mở một tin hoặc thông báo, cuộn xuống rồi thử menu và nút “Lên đầu trang”. Trên màn hình dưới 1360 px, nút nằm trong thanh điều hướng để tránh che nội dung. Các bài khác nằm bên phải trên màn hình rộng hoặc bên dưới bài trên màn hình nhỏ. Khi bật giảm chuyển động, nút đưa bạn về đầu trang ngay lập tức.

7. Trên điện thoại, chọn Luận văn trong ô “Mọi loại” và tìm 27290. Gỡ nhãn Luận văn để thấy sách in mà vẫn giữ từ khóa. Thử lưu ngay tại danh sách rồi mở chi tiết và quay lại. Mở một sách khác từ trang chủ để kiểm tra đường dẫn về danh mục.
8. Dùng Tab, Shift+Tab và Escape trong menu di động. Thử đổi cơ sở ở trang đặt phòng để xem ảnh phòng đọc tương ứng.

## Phạm vi

Danh mục gồm 24 sách in từ OPAC UTH và 16 tài liệu từ Thư viện số UTH. Bản lưu sách in ngày 19/12/2026 gồm nhan đề, tác giả, năm, nhà xuất bản, số trang, DDC, mã kho, số bản rỗi và tổng số bản. Mỗi trang sách có liên kết tới biểu ghi gốc để kiểm tra lại. Ảnh bìa JPEG 160 × 210 lấy trực tiếp từ biểu ghi tương ứng, lưu tại assets/books/opac-{mã}.jpg. Chủ đề, mô tả ngắn và thứ tự giới thiệu trên trang chủ do người dựng demo biên tập. Danh mục chưa tự đồng bộ.

Thư viện số gồm 8 giáo trình và bài giảng, 4 luận văn và 4 bài tạp chí từ https://thuvienso.ut.edu.vn/home. Mỗi mục giữ mã Handle và liên kết đến biểu ghi của UTH. Ảnh xem trước được lưu tại assets/books/ds*.jpg. Một số bài cùng dùng ảnh bìa số tạp chí. Quyền xem tệp gốc do hệ thống của trường quản lý. Bản thử nghiệm không lưu tệp toàn văn.

5 tin và 7 thông báo được chọn từ [cổng UTH](https://ut.edu.vn/) và [Trung tâm Thông tin – Thư viện](https://lic.ut.edu.vn/). Kho thông báo tách 4 bài của thư viện và 3 bài của trường. Trang chủ chỉ hiển thị 3 thông báo. Ngày hiển thị là ngày cập nhật trên cổng trường hoặc ngày đăng của thư viện. Tiêu đề và phần giới thiệu được biên tập ngắn gọn. Ảnh ở assets/news lấy từ bài gốc. Xem trường source và pdf trong data.js để đối chiếu.

Tài khoản sinh viên, điểm nhận sách và phiếu mượn đều là mô phỏng. Tài liệu mẫu của phiên bản trước chỉ còn để duy trì liên kết và dữ liệu đã lưu. Không có xác thực, cơ sở dữ liệu dùng chung, gửi email hay giao dịch với nhà trường. Biểu mẫu hỗ trợ chỉ lưu tên chủ đề để mô phỏng lịch sử. Giờ phục vụ, lịch phòng, quy định mượn, tin tức và trích đoạn cần được duyệt trước khi công bố.

## Phát triển

- npm start chạy máy chủ tại http://127.0.0.1:4173/ với Node.js. Không cần npm install để dùng giao diện hoặc chạy kiểm thử.
- Kiểm thử tùy chọn bằng Chrome cần gói Playwright cho Node.js. Có thể cài riêng bằng `npm install --no-save --package-lock=false playwright` rồi chạy `node check-browser.cjs`. Để thử bản đã giải nén, truyền đường dẫn tới tệp `index.html` sau tên lệnh. Kiểm thử dùng hồ sơ mới và không gửi yêu cầu tới trường.
- `npm test` (hoặc `node check.cjs`) kiểm tra mẫu trang, liên kết nội bộ, ảnh, tìm kiếm, giữ bộ lọc khi quay lại, 8 hướng dẫn chính thức, 6 bộ sưu tập DSpace, nguồn tài nguyên mở, dữ liệu cơ sở và lọc tin tức/thông báo.
- npm ci rồi npm run prepare-assets nếu cần tạo lại tập biểu tượng và phông chữ. Chỉnh danh mục tại data.js, mẫu trang tại pages.js, tương tác tại app.js và giao diện tại styles.css.
- Hệ màu tùy chỉnh theo UTH. Các phông chữ Be Vietnam Pro và Source Serif 4 có giấy phép kèm theo ở assets/fonts. Biểu tượng Reicon, giấy phép MIT.
- Trang chủ dùng tìm kiếm làm trọng tâm, có các lối tắt, thông báo, sách, tin và cơ sở. Chuyển động nhẹ cho menu, sách và hộp thoại có hỗ trợ giảm chuyển động. Bản mẫu đồng bộ có trạng thái trống, lỗi nhập liệu và hết sách. Không có tác vụ chờ API hay WebGL.
- Đã kiểm tra hiển thị không tràn ngang trên 320, 375, 390, 768, 1024, 1366 và 1440 px, menu di động, ngăn bộ lọc, nút lên đầu trang, giữ từ khóa/bộ lọc và bàn phím cơ bản. Chi tiết ghi tại [kết quả kiểm thử](docs/nang-cap/06-ket-qua.md). Chưa kiểm định WCAG đầy đủ hoặc thử với trình đọc màn hình.

## Nguồn tư liệu

Thông tin điều hướng tham khảo https://lic.ut.edu.vn/ và https://opacthuvien.ut.edu.vn/opac/. Logo LIC do chủ dự án cung cấp ở assets/LOGOLIC.png. Biểu tượng tab dùng bản thu nhỏ assets/lic-icon.png. Chân trang dùng Facebook của LIC. Trang liên hệ giữ các kênh Facebook và YouTube của UTH. Màu #018486 lấy từ https://ut.edu.vn/themes/ut/css/styles.css?v=1.11 và #01878A từ https://lic.ut.edu.vn/wp-content/themes/flatsome-child/style.css. Đây là tham chiếu từ website, chưa xác nhận bằng bộ quy chuẩn thương hiệu.

Ảnh cơ sở lấy từ các trang của Trung tâm Thông tin – Thư viện. Tên cơ sở sắp theo địa chỉ ở trang chủ. Cần đối chiếu lại với trường khi triển khai do các trang nguồn dùng tên cũ.

- https://lic.ut.edu.vn/co-so-binh-thanh/
- https://lic.ut.edu.vn/co-so-tp-thu-duc/
- https://lic.ut.edu.vn/co-so-quan-12/

Ảnh bìa kệ sách và ảnh ở mục Tài nguyên nghiên cứu là ảnh minh họa có sẵn trong dự án. Ba ảnh phòng đọc tiếp theo và ảnh trong biểu mẫu đặt phòng lấy từ LIC. Đây là hình minh họa theo cơ sở, không phải ảnh riêng của từng phòng học nhóm. Bản xem trước của ảnh cơ sở và tin tức có đuôi -preview.jpg. Ảnh minh họa Unsplash từ phiên bản cũ có nguồn bên dưới.

- https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0
- https://images.unsplash.com/photo-1523240795612-9a054b0db644

Sách in lấy từ https://opacthuvien.ut.edu.vn/opac/ODetail.aspx?intItemId=27290&searchWord= và các biểu ghi tương ứng với mã trong printBooks. Ảnh trên bìa mẫu tự dàn trang từ Unsplash. Bìa ngoại văn ở phiên bản mẫu cũ lấy qua https://covers.openlibrary.org/ theo ISBN. Cần kiểm tra quyền sử dụng hình ảnh trước khi xuất bản công khai.

