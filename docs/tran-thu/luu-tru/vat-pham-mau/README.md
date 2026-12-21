# Hành trang · bản mẫu giao diện 18/12

Đối chiếu [thiết kế của Claude tại 2b9d229](https://github.com/kunka871/sliding-puzzle-game/blob/2b9d229262394d94e8d55636e88a5f133724851f/docs/tran-thu/THIET-KE-VAT-PHAM.md) với game 0.99.9 tại 72c710f. Phần giao diện có thể thử độc lập. Giữ nguyên thang số hiện hành. Chưa gắn hiệu ứng vào trận, sinh đồ, lưu run hay quyết định phần thưởng.

## Hai điểm đã chốt thêm

- **Tiềm Long Giới Chỉ** — Mọi người đeo cùng lấy Tốc thấp nhất trong các đơn vị sống **không đeo nhẫn** của cả hai phe, trừ 0,5. Nếu đơn vị ngoài nhóm nhẫn chậm nhất có Tốc 3, hai tướng đeo nhẫn đều có Tốc 2,5. Khi đơn vị đó gục và mốc mới là 5, cả hai có Tốc 4,5. Ở trạng thái kết thúc trận không cần xếp lượt tiếp. Trong trận, mọi cộng trừ Tốc lên người đeo đều vô hiệu.
- **Mãnh Sư Hộ Uyển** — Mặt sư tử chạm nổi thấp theo thân đồng, miệng khắc lõm. Dùng riêng `ho-uyen.png` thay hình cũ ở hàng 1 cột 2. Hình trong `vat-pham.png` chia 4 cột × 2 hàng, thứ tự đọc từ trái sang phải. Hàng đầu có Huyết Cổ, ô cũ, gương, nhẫn. Hàng sau có khế, giáp, đan và nhẫn thức tỉnh. Hàm `art` và lớp `.art.i1` chọn đúng hình.

## Đánh giá cho Claude

- Huyết Cổ tạo đánh đổi rõ khi cắt trần 40 xuống 28. Tháo rồi đeo lại không được hồi máu. Kiểm tra cả trường hợp đã thấp máu và ngưỡng Huyết Khế đổi theo trần.
- Với luật Quỷ hiện tại, 6 Khiên gốc thành 7. Huyết Luyện có thể hưởng lợi cả từ Khiêu khích lẫn việc Khiên tích Chiến Ý thế Thủ. Theo dõi thời gian giữ khiên, số lần Toái Cốt và lượng máu còn lại sau tầng 5 trước khi đổi số. Điều kiện là trên 12, đúng 12 chưa kích hoạt.
- Gương cần kiểm tra Đoạt Mệnh khi mục tiêu đầu chết ở nhát thứ nhất. Còn cần xác định nhát thứ hai chia cho ai, tỉ lệ giảm và cách chia phần lẻ. Tránh biến Ấn hay Sơ Hở trên mục tiêu chính thành sát thương cho cả nhóm.
- Đồng Sinh Giáp có thể tạo liên kết ngược. Đề xuất mỗi phần chuyển chỉ đi một lần, tách mất máu do đứt liên kết khỏi đòn đánh. Cần quyết định cách xử lý số lẻ, hai tướng gục cùng lượt, Khiên và Chiến Ý trước khi ghép vào chiến đấu.
- Nhẫn và Đan có thể cho phép đổi Tốc gốc gần sàn mà không mất lượt trong thực tế. Giữ tổ hợp để thử theo bản thảo. Kiểm tra thêm liệu lượt thưởng có thể tự tạo lượt thưởng tiếp theo.
- Đan minh họa trên ngân sách gốc 1 / 7 / 5 điểm cho máu, sát thương, Tốc, với sàn minh họa 10 / 2 / 2, bước Tốc 2. Mức đổi và làm tròn khi ghép thưởng tộc, trang bị cần được cân sau.

## Dùng thử

Mở `index.html` trong thư mục này với cấu trúc repo nguyên vẹn. Tướng bên trái nhận món chọn ở hàng dưới. Ba thẻ ở đầu màn là tình huống thử, số bản sao trong túi và hàng nhặt đồ chỉ dùng minh họa.

1. Nhặt đồ, chọn Huyết Luyện và Huyết Cổ. Đeo xong sẽ còn 28/28. Đeo tiếp giáp, chọn món thay, hủy ở bước chọn người gánh để kiểm tra không mất đồ.
2. Khi nghỉ chân, chạm món đang đeo để tháo, chuyển hoặc đổi liên kết. Chạm hình lớn của nhẫn để xem trạng thái thức tỉnh.
3. Chọn đan khi nhặt để dùng ngay hoặc cất rồi dùng tại Nghỉ chân. Bấm Trong trận để xem khóa thao tác. Mũi tên góc trên bên phải đặt lại toàn bộ ví dụ.

Kiểm tra tại gốc repo bằng `node docs/tran-thu/luu-tru/vat-pham-mau/check.cjs` với Playwright và Chromium. Bản mẫu không ghi vào dữ liệu game. Chưa kiểm thử trên Android thật.
