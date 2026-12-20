# Bàn giao giao diện và bảng chuyển hướng

[Trở về kế hoạch](ke-hoach.md) · [Nguồn và nội dung cần duyệt](nguon-va-noi-dung.md) · [Kịch bản kiểm tra](kiem-thu.md)

Cập nhật cho [bản trình diễn v5](nang-cap/06-ket-qua.md) ngày 20/12/2026.

> Ứng dụng xử lý tên đường cũ sau `#/` bằng `legacyRoutes` trong `data.js`. Các đường trùng tên mới đi thẳng vào trang. Hai tên cơ sở chưa rõ dẫn về danh sách cho bạn đọc chọn. Bảng này áp dụng cho bản trình diễn, chưa kiểm tra chuyển hướng trên máy chủ. [Đối chiếu nguồn](nang-cap/05-diem-nghen.md).

## 1. Bảng chuyển hướng đường dẫn cũ → mới

Các đường dẫn dạng `#/...` là trang trong bản giao diện thử nghiệm. Các đường dẫn cũ của trường hoặc tài liệu gốc vẫn do hệ thống UTH lưu trữ.

| Đường dẫn cũ / nguồn | Đường dẫn mới trong bản thử | Ghi chú |
|---|---|---|
| `https://lic.ut.edu.vn/` | `#/` | Trang chủ giữ ô tìm kiếm, 5 lối tắt chính, kệ 4 nhóm, 1 tin LIC, 3 thông báo lưu trữ và bộ chọn cơ sở. |
| `https://lic.ut.edu.vn/co-so-binh-thanh/` | `#/co-so/0` | Cơ sở 1 · Võ Oanh. Chưa công bố số ghế/số máy chờ duyệt. |
| `https://lic.ut.edu.vn/co-so-quan-12/` | `#/co-so` | Trang chủ cũ gắn nhãn An Khánh vào đường dẫn Quận 12. Cần đối chiếu tên và ghim bản đồ trước khi chuyển hướng chính thức. |
| `https://lic.ut.edu.vn/co-so-tp-thu-duc/` | `#/co-so` | Trang chủ cũ gắn nhãn Trung Mỹ Tây vào đường dẫn TP Thủ Đức. Cần đối chiếu tên và ghim bản đồ trước khi chuyển hướng chính thức. |
| `https://lic.ut.edu.vn/tai-nguyen-thong-tin-thu-vien/` | `#/tai-nguyen` | Tổng hợp mục lục, thư viện số, 6 bộ sưu tập DSpace bổ sung và chủ đề. |
| `https://lic.ut.edu.vn/tai-nguyen-thong-tin-thu-vien/nguon-tai-nguyen-mo/` | `#/tai-nguyen-mo` | Đã rà soát 18 mục ngoài DOAJ; nhóm theo Tiếng Việt và Ngoại văn kèm điều kiện truy cập. |
| `https://lic.ut.edu.vn/dich-vu-thu-vien/tra-cuu-tai-lieu-va-tim-kiem-thong-tin/` | `#/tra-cuu-sach` | Gắn PDF hướng dẫn OPAC. |
| `https://lic.ut.edu.vn/dich-vu-thu-vien/huong-dan-su-dung-tai-nguyen-thu-vien/` | `#/tai-nguyen-so` | Gắn PDF DSpace, video ProQuest Central và các PDF CSDL. |
| `https://lic.ut.edu.vn/dich-vu-thu-vien/phuc-vu-muon-tra-tai-lieu/` | `#/muon-tra` | Tách rõ thao tác thử nghiệm và quy định chờ trường xác nhận. |
| `https://lic.ut.edu.vn/dich-vu-thu-vien/phuc-vu-phong-doc/` | `#/phong-doc` | Kèm lối tới trang đặt phòng mô phỏng `#/dat-phong`. |
| `https://lic.ut.edu.vn/dich-vu-thu-vien/su-dung-may-tinh-internet/` | `#/may-tinh` | Hướng dẫn sử dụng máy tra cứu. |
| `https://lic.ut.edu.vn/dich-vu-thu-vien/photo-scan-tai-lieu/` | `#/tap-huan` | Gắn PDF tập huấn sử dụng thư viện (11/2024). |
| `https://lic.ut.edu.vn/dich-vu-thu-vien/xuat-ban-phat-hanh-tai-lieu/` | `#/xuat-ban` | Quy trình tiếp nhận phát hành tài liệu. |
| `https://lic.ut.edu.vn/nghiep-vu-thu-vien/` | `#/nghiep-vu` | Biên mục và báo sai sót mục lục. |
| `https://lic.ut.edu.vn/phat-trien-tai-nguyen-thong-tin/` | `#/bo-sung` | Đề xuất bổ sung tài liệu. |
| `https://lic.ut.edu.vn/dich-vu-thu-vien/ho-tro-nhanh/` | `#/ho-tro` | Gom kênh hỗ trợ theo nhóm người dùng và câu hỏi thường gặp. |
| `https://lic.ut.edu.vn/dich-vu-cong-nghe-thong-tin/` | `#/cntt` | Trang chọn dịch vụ CNTT. |
| `https://lic.ut.edu.vn/dich-vu-cong-nghe-thong-tin/phan-mem-quan-ly-truong-hoc/` | `#/phan-mem` | Hướng dẫn hỗ trợ phần mềm quản lý. |
| `https://lic.ut.edu.vn/dich-vu-cong-nghe-thong-tin/he-thong-dao-tao-truc-tuyen/` | `#/truc-tuyen` | Hướng dẫn truy cập đào tạo trực tuyến. |
| `https://lic.ut.edu.vn/dich-vu-cong-nghe-thong-tin/giai-phap-cntt/` | `#/giai-phap` | Tư vấn mạng và hạ tầng CNTT. |
| `https://lic.ut.edu.vn/dich-vu-cong-nghe-thong-tin/website-va-lap-trinh-phan-mem/` | `#/website` | Yêu cầu phát triển website/ứng dụng. |
| `https://lic.ut.edu.vn/dich-vu-cong-nghe-thong-tin/quan-tri-tai-khoan-he-thong-thong-tin/` | `#/quan-tri` | Chuyển yêu cầu khôi phục quyền sang `support.ut.edu.vn`. |
| `https://lic.ut.edu.vn/dich-vu-cong-nghe-thong-tin/dich-vu-quet-trung-lap/` | `#/kiem-tra` | Hướng dẫn Turnitin tách riêng SV/GV/VC UTH và bạn đọc ngoài trường. |
| `https://lic.ut.edu.vn/quan-ly-phong-lab-phong-hoc-phong-hop-truc-tuyen/` | `#/phong-lab` | Hỗ trợ phòng lab và phòng họp trực tuyến. |
| `https://lic.ut.edu.vn/quan-tri-mang-du-lieu-website-csdl/` | `#/du-lieu` | Quản trị website và cơ sở dữ liệu. |
| `https://lic.ut.edu.vn/trung-tam-thong-tin-thu-vien/` | `#/gioi-thieu` | Chức năng 2 bộ phận, liên hệ công vụ; chưa đăng nhân sự cá nhân. |
| `https://lic.ut.edu.vn/lich-su-hinh-thanh/` | `#/lich-su` | Dòng thời gian 1991–2021 theo QĐ 856/QĐ-ĐHGTVT. |
| `https://lic.ut.edu.vn/cong-tac-vien/` | `#/cong-tac-vien` | Chia theo năm (2025, 2024, 2023), 4 thẻ ẩn danh/năm kèm chữ viết tắt và 2 nút email và điện thoại của Trung tâm. |
| `https://lic.ut.edu.vn/ho-tro-nghiep-vu/` | `#/ho-tro-nghiep-vu` | Trang chờ cập nhật nội dung, giữ nguyên từ chân trang gốc LIC. |
| `https://lic.ut.edu.vn/ho-tro-tu-van/` | `#/ho-tro-tu-van` | Trang chờ cập nhật nội dung, giữ nguyên từ chân trang gốc LIC. |
| `https://lic.ut.edu.vn/lap-trinh-phan-mem/` | `#/lap-trinh-phan-mem` | Tổng quan 3 mảng thiết kế website, ứng dụng quản lý, ứng dụng di động. |
| `https://lic.ut.edu.vn/thu-vien-dien-tu/` | `#/thu-vien-dien-tu` | Lối vào nhanh OPAC, DSpace, STINET và 4 bước mượn trả. |
| `https://lic.ut.edu.vn/quan-tri-he-thong-thong-tin/` | `#/quan-tri-he-thong-thong-tin` | Trang chờ cập nhật nội dung, bỏ đoạn văn mẫu tiếng Anh cũ. |
| `https://lic.ut.edu.vn/noi-quy-thu-vien-2/` | `#/noi-quy` | Dẫn tới văn bản gốc và ghi chú chờ xác nhận. |
| `https://lic.ut.edu.vn/quy-dinh-muon-tra-tai-lieu/` | `#/noi-quy` | Văn bản cũ năm 2022; giữ tham chiếu đối chiếu. |
| `https://lic.ut.edu.vn/lien-he/` | `#/lien-he` | Dùng chung thông tin liên hệ `siteInfo`; biểu mẫu chỉ lưu cục bộ. |
| `https://lic.ut.edu.vn/gioi-thieu-ve-truong/` | `#/uth` | Giới thiệu trường. |
| `https://lic.ut.edu.vn/he-thong-mang-may-tinh/` | `#/giai-phap` | Hỗ trợ hạ tầng. |
| `https://lic.ut.edu.vn/phuc-vu-ban-doc/` | `#/ban-doc` | Hỗ trợ bạn đọc. |
| `https://lic.ut.edu.vn/xuat-ban-phat-hanh/` | `#/xuat-ban` | Hướng dẫn phát hành. |
| `https://lic.ut.edu.vn/quan-ly-he-thong-hoc-thi-va-ho-tro-truc-tuyen/` | `#/truc-tuyen` | Hỗ trợ học trực tuyến. |
| `https://lic.ut.edu.vn/category/thong-bao/` | `#/thong-bao` | Hỗ trợ tìm tiêu đề và lọc năm; giữ nhóm LIC và Trường khi không lọc. |
| `https://lic.ut.edu.vn/category/tin-tuc/` | `#/tin-tuc` | Hỗ trợ tìm tiêu đề, lọc năm và phân trang. |

### Ánh xạ thông báo và tin tức (mã ổn định và mã cũ)

| Mã mới ổn định | Mã cũ (giữ tương thích) | Ngày | Nguồn gốc |
|---|---|---|---|
| `#/thong-bao/hoi-thao-5g-6g-duong-sat-2026` | `#/thong-bao/0` | 18/12/2026 | `ut.edu.vn/thong-bao-moi/...-29703.html` |
| `#/thong-bao/moi-viet-bai-ctst-2027` | `#/thong-bao/1` | 11/12/2026 | `ut.edu.vn/thong-bao-moi/...-29696.html` |
| `#/thong-bao/le-vinh-danh-2026` | `#/thong-bao/2` | 27/11/2026 | `ut.edu.vn/thong-bao-moi/...-29687.html` |
| `#/thong-bao/ngay-sach-van-hoa-doc-2026` | `#/thong-bao/3` | 21/04/2026 | `lic.ut.edu.vn/to-chuc-ngay-sach-va-van-hoa-doc-viet-nam-lan-thu-5-nam-2026/` |
| `#/thong-bao/muon-lien-thu-vien-bach-khoa` | `#/thong-bao/4` | 13/08/2025 | `lic.ut.edu.vn/v-v-trien-khai-dich-vu-muon-lien-thu-vien-.../` |
| `#/thong-bao/khao-sat-ban-doc-2024-2025` | `#/thong-bao/5` | 01/07/2025 | `lic.ut.edu.vn/thong-bao-v-v-khao-sat-y-kien-ban-hoc-2024-2025/` |
| `#/thong-bao/khai-thac-co-so-du-lieu-2022` | `#/thong-bao/6` | 06/09/2022 | `lic.ut.edu.vn/thong-bao-ve-viec-khai-thac-cac-co-so-du-lieu/` |
| `#/tin-tuc/olympic-tin-hoc-icpc-2026` | `#/tin-tuc/0` | 16/12/2026 | `ut.edu.vn/tin-tuc-su-kien/...-29701.html` |
| `#/tin-tuc/van-tai-bien-xanh-wmu-2026` | `#/tin-tuc/1` | 16/12/2026 | `ut.edu.vn/tin-tuc-su-kien/...-29700.html` |
| `#/tin-tuc/dang-thi-nguyet-aug-2026` | `#/tin-tuc/2` | 16/12/2026 | `ut.edu.vn/tin-tuc-su-kien/...-29702.html` |
| `#/tin-tuc/giai-ba-eureka-2026` | `#/tin-tuc/3` | 14/12/2026 | `ut.edu.vn/tin-tuc-su-kien/...-29698.html` |
| `#/tin-tuc/hop-tac-thu-vien-bach-khoa-2025` | `#/tin-tuc/4` | 09/07/2025 | `lic.ut.edu.vn/trung-tam-thong-tin-thu-vien-uth-va-thu-vien-.../` |

### Hệ thống và tệp giữ nguyên trên hạ tầng của trường

- **OPAC UTH**: `https://opacthuvien.ut.edu.vn/opac/` và tìm kiếm `Oshow.aspx?rdSearchOption=0&txtSearch=...`
- **Thư viện số DSpace UTH**: `https://thuvienso.ut.edu.vn/home`, tìm kiếm `/search?query=...`, biểu ghi `/items/<uuid>` và 6 bộ sưu tập `/communities/<uuid>`
- **Hệ thống đào tạo trực tuyến & Turnitin nội bộ**: `https://courses.ut.edu.vn/`
- **Cổng hỗ trợ UTH**: `https://support.ut.edu.vn/`
- **Cổng thông tin UTH**: `https://ut.edu.vn/`
- **Tệp PDF hướng dẫn & thông báo**: 8 hướng dẫn (7 PDF trên `lic.ut.edu.vn/wp-content/uploads/` + 1 video YouTube) và 3 PDF thông báo trên `lic.ut.edu.vn/wp-content/uploads/`. Không sao chép tệp toàn văn vào gói giao diện.

## 2. Phân loại thao tác: Rời trang hay cục bộ

| Thao tác | Nơi xử lý | Trạng thái |
|---|---|---|
| Tra cứu 24 sách in + 16 tài liệu số mẫu | Trình duyệt (dữ liệu tĩnh trong `data.js`) | Trình chiếu |
| Mở biểu ghi OPAC / DSpace / tìm kiếm đầy đủ / 6 bộ sưu tập DSpace | **Rời trang** (mở thẻ mới tới hệ thống trường) | Đã nối liên kết |
| Mở 8 hướng dẫn chính thức (7 PDF + 1 video), 3 PDF thông báo, bài gốc | **Rời trang** (mở thẻ mới) | Đã kiểm tra HTTP 200 ngày 19/12/2026 |
| Mở CSDL và 17 nguồn tài nguyên mở đã rà soát | **Rời trang** (mở thẻ mới) | Đã kiểm tra HTTP; điều kiện tải tùy nhà cung cấp |
| Mở bản đồ Google Maps của 3 cơ sở | **Rời trang** (mở thẻ mới) | Chờ xác nhận ghim bản đồ CS2/CS3 |
| Mở `courses.ut.edu.vn`, `support.ut.edu.vn`, `ut.edu.vn` | **Rời trang** (mở thẻ mới) | Kênh chính thức |
| Mở Facebook / YouTube (ở chân trang và `#/lien-he`) | **Rời trang** (mở thẻ mới) | Liên kết mẫu trỏ thẳng tới `facebook.com` và `youtube.com` khi demo |
| Lưu tài liệu, đặt mượn sách, hủy đặt, gia hạn thử 7 ngày | **Cục bộ** (`localStorage`, khóa `uth-library-demo-v1`) | Mô phỏng giao diện |
| Đặt phòng học nhóm, hủy lịch phòng | **Cục bộ** (`localStorage`) | Mô phỏng giao diện |
| Gửi biểu mẫu liên hệ | **Cục bộ** (`localStorage`, chỉ lưu chủ đề) | Mô phỏng giao diện |

## 3. Phân tách nội dung trình chiếu và chờ duyệt công bố

- **Bản trình diễn v5** · Tra cứu, lọc, duyệt kệ và chủ đề, chọn cơ sở, xem tin, vào nguồn học liệu, lưu tài liệu và thử các thao tác trên tài khoản mẫu. Xem [kịch bản trình thầy](nang-cap/06-ket-qua.md).
- **Chờ nhà trường xác nhận trước khi công bố chính thức**:
  - Thời hạn mượn, số lượng sách, mức phạt và quy định gia hạn hiện hành.
  - Giờ mở cửa từng buổi, nghỉ trưa, thứ Bảy, ngày lễ của cả 3 cơ sở.
  - Tên cơ sở, vị trí phòng và ghim bản đồ của CS2 (An Khánh/Quận 12 cũ) và CS3 (Trung Mỹ Tây/TP Thủ Đức cũ).
  - Số điện thoại nghiệp vụ `(028) 38 035 654` so với liên hệ chung `(028) 35 126 169`.
  - Số ghế ngồi, số máy tính tại từng cơ sở (đã ẩn khỏi giao diện cho tới khi có số liệu duyệt).
  - Danh sách nhân sự, cộng tác viên, logo đối tác và quyền sử dụng hình ảnh.
  - Kết quả kiểm tra thủ công cho `luanvan.moet.gov.vn/?page=1.31` (máy chủ trả HTTP 406 khi kiểm tra tự động).

## 4. Ghi nhận kiểm tra ngày 19/12/2026

- **Kiểm tra tự động (`node check.cjs`)**: `Passed: 126 pages, 165 URLs. Local images and catalogue filters verified.`
- **Kiểm tra hiển thị & bàn phím trên trình duyệt** (`http://127.0.0.1:4174/`):
  - Không tràn ngang tại 320, 375, 768, 1024 và 1440 px trên 12 trang chính (`#/`, `#/tra-cuu?q=khongco`, `#/thu-vien-so`, `#/tai-nguyen-mo`, `#/huong-dan`, `#/kiem-tra`, `#/co-so/0`, `#/gioi-thieu`, `#/lich-su`, `#/thong-bao`, `#/thong-bao/5`, `#/tin-tuc/olympic-tin-hoc-icpc-2026`).
  - Tiêu đề dài xuống dòng gọn, menu di động và ngăn bộ lọc đóng/mở được, nút CTA chính rộng 100% dưới 768 px.
  - Nút **Lên đầu trang** hiện khi cuộn xuống trên `#/tin-tuc/olympic-tin-hoc-icpc-2026` và đưa về đầu trang khi bấm.
  - Bàn phím hoạt động trên menu con **Tài nguyên**, hộp chọn `.picker` và `Escape` đóng `<dialog id="modal">`.
  - Luồng giữ bộ lọc: `#/tra-cuu?q=logistics&type=1` → `#/sach/27290` → **Quay lại kết quả tìm kiếm** giữ nguyên từ khóa `logistics`, bộ lọc `Sách in` và 4 kết quả.
  - Không có lỗi console hoặc tài nguyên cục bộ lỗi (50 yêu cầu cục bộ HTTP 200).
- **Mục cần lưu ý kiểm tra lại khi duyệt trực tiếp**:
  - **#/, #/tra-cuu · 1440px · Focus nút “Tìm kiếm nâng cao” rồi nhấn Enter · Công cụ kiểm thử tự động báo không mở được `<dialog>` bằng `Enter` (nhấn `Space` và click mở được, nhấn `Escape` đóng được); tuy nhiên trong mã nguồn `<button type="button" class="advanced">` nằm ngoài `<form id="search">` và không chặn `Enter`. · Cần thử tay trên trình duyệt thật khi trình bày.**
  - Chưa chạy kiểm định WCAG bằng axe/Lighthouse hoặc trình đọc màn hình (NVDA/VoiceOver).
