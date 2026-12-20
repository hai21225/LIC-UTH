# Kịch bản duyệt bản thử

[Kế hoạch](ke-hoach.md) · [Nguồn cần đối chiếu](nguon-va-noi-dung.md)

Mở `index.html` sau khi giải nén, hoặc chạy `npm start` rồi mở [trang chủ](http://127.0.0.1:4173/#/). Các đường dẫn bắt đầu bằng `#/` là phần cuối địa chỉ. Dùng dữ liệu thử cho biểu mẫu. Trang ngoài và PDF cần mạng.

> Bản v5 có [kịch bản trình bày và kết quả kiểm tra mới](nang-cap/06-ket-qua.md). Các ca bên dưới lưu lại luồng của bản đầu.

## Buổi trình bày với trường

| Bước | Thao tác | Kết quả cần thấy |
|---|---|---|
| 1. Tìm sách | Gõ “dinh gia huy” theo tác giả hoặc “27290” theo mã tài liệu. | Có bìa, tác giả, thông tin xuất bản, ngày lấy dữ liệu và liên kết biểu ghi OPAC. |
| 2. Tìm tài liệu số | Mở Thư viện số, gõ “kientruc” rồi thử lại với “kiến trúc máy tính”. | Có hướng dẫn khi không khớp. Chọn giáo trình, mở đúng biểu ghi trên DSpace. Không hứa quyền tải tệp. |
| 3. Xem thông báo | Từ trang chủ chọn “Xem tất cả” ở mục Thông báo. | Trang chủ chỉ có 3 mục. Kho có 4 thông báo của thư viện và 3 của trường. Không trùng bài. |
| 4. Đọc văn bản | Mở `#/thong-bao/5`, sau đó mở `#/thong-bao/4`. | Bài khảo sát ghi rõ đã kết thúc. Bài mượn liên thư viện có văn bản riêng. Mỗi PDF mở đúng tài liệu của LIC trong thẻ mới. |
| 5. Đọc tin | Mở bài đầu, cuộn xuống, chọn “Tin khác”, dùng nút lên đầu. | Thanh điều hướng vẫn truy cập được. Có tối đa 3 bài khác, không lặp bài đang đọc. Trên điện thoại danh sách nằm dưới bài. |
| 6. Tìm nơi phục vụ | Mở từng cơ sở từ trang chủ, kiểm tra giờ và địa điểm. | Lịch có nhãn minh họa. Ghi lại sai lệch để trường xác nhận, không dùng để hẹn bạn đọc. |
| 7. Thử giao dịch | Lưu sách, tạo và hủy phiếu, thử đặt phòng, mở liên hệ. | Thao tác chỉ tồn tại trên trình duyệt. Không gửi email, đặt chỗ thật hay thay đổi OPAC. Không nhập thông tin cá nhân thật. |

## Trước mỗi lần gửi bản xem thử

- [ ] Chạy `npm test`. Kiểm tra liên kết nội bộ, ảnh, số lượng bài và nguồn. Kiểm thử này không kiểm tra tình trạng máy chủ ngoài.
- [ ] Thử các chiều rộng 320, 375, 768, 1024 và 1440 px. Kiểm tra tiêu đề dài, menu, nút quay lên và không tràn ngang.
- [ ] Thử Tab, Enter, Escape và chế độ giảm chuyển động. Kiểm tra thứ tự di chuyển, viền tập trung và nút đóng.
- [ ] Kiểm tra từng nguồn được chỉnh, đặc biệt ngày đăng, ngày kết thúc và tệp PDF. Không biến bài lưu trữ thành lời mời đang mở.
- [ ] Giải nén gói bàn giao vào thư mục riêng, mở trang chủ và kiểm tra một bài tin, một thông báo và một tài liệu số.

Ghi lỗi theo mẫu **Trang · Thiết bị · Thao tác · Kết quả thực tế · Kết quả mong đợi**. Các ô trên là danh sách cho mỗi lần duyệt, không phải biên bản nghiệm thu của trường.
