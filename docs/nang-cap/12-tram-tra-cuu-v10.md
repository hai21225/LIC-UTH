# Trạm tra cứu riêng — v10

Tách form tìm kiếm khỏi banner trên cả desktop và điện thoại. Thứ tự mới: banner sách–tàu → trạm tra cứu → dịch vụ nhanh → tủ sách. Banner giữ tiêu đề, mô hình và nút đưa tới tìm kiếm/kệ sách.

Trên điện thoại, form chỉ có ô từ khóa và nút tìm kiếm toàn chiều rộng. Chọn loại học liệu bằng hàng tab cuộn ngang; chọn trường tìm kiếm và bộ lọc chi tiết trong hộp Nâng cao. Nút Nâng cao nằm phía trên form để danh sách gợi ý không che nút. Kính lúp trên header luôn hiện ở trang chủ và đưa focus tới ô nhập; phím `/` vẫn hoạt động.

## Xác minh

- `node check.cjs`: đạt 126 trang và 896 URL.
- `node check-browser.cjs`: đạt 12 nhóm kiểm tra, gồm nhóm mới `searchStation`.
- Nhóm mới kiểm tra 320/390/768/1024/1440: form ở ngoài banner, chỉ một form, không tràn ngang, kính lúp đưa focus tới ô nhập đang hiển thị, CTA mobile toàn chiều rộng, truy cập Nâng cao, đồng bộ tab loại học liệu và gửi tra cứu.
- Bộ kiểm tra bố cục toàn bộ URL đạt 320/375/390/768/1024/1366/1440.
- [Ảnh phần đầu trên điện thoại](minh-chung/v10/mobile-top.png), [trạm tra cứu mobile](minh-chung/v10/mobile-search.png), [trạm tra cứu desktop](minh-chung/v10/desktop-search.png).

## Conventions check

- Tokens: hệ biến có sẵn; xanh UTH và nền giấy ấm.
- Icons: Reicon hiện có.
- States: giữ gợi ý, không có kết quả, bộ lọc và lỗi dữ liệu hiện có; không thêm tác vụ mạng.
- Responsive: đã kiểm tra các cỡ nêu trên, CTA mobile toàn chiều rộng.
- Hierarchy: banner giới thiệu; trạm tra cứu có một nhiệm vụ tìm học liệu.
- Typography: một h1; h2 trạm tra cứu; hai họ font hiện có.
- A11y: section gắn nhãn bằng tiêu đề, điều khiển native, focus qua header/phím tắt và Nâng cao được kiểm tra; chưa thử screen reader.
- WebGL: không dùng.
- Shell: hiện kính lúp trang chủ; tài khoản, menu và tài liệu đã lưu được giữ.
- Landing: banner → tra cứu → dịch vụ → tủ sách → các phần nội dung cũ.
- Motion: giữ mô hình và reduced motion; không thêm chuyển động cho form.
- Design domains: tiêu đề và màu kế thừa, form tách khỏi bề mặt mô hình.
- Foundations: desktop chia tiêu đề/form theo hai cột; tablet và mobile xếp dọc.
- Control geometry: tái sử dụng nút chữ, icon, nút có icon và bộ chọn có sẵn; kiểm tra focus, gửi tìm kiếm và trạng thái pressed của tab. Không có pending mới vì không thêm yêu cầu mạng.

Chưa thử trên điện thoại thật.
