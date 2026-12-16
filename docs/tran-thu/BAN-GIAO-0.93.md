# Luân Hồi Đạo · Bàn giao cho Claude · 16/12/2026

Bản thử Android 0.93, mã phiên bản 41. Gói cài thử vn.tranthu.game.preview. Bản chụp mã nguồn độc lập dựa trên 0.92. Thay đổi 0.90–0.93 nằm trong gói này. Khi đối chiếu GitHub, main có mốc c8a3ddd và PR #2 là 0.89. So sánh trước khi tích hợp để tránh mất thay đổi song song. Thông tin bên dưới mô tả mốc 0.93. Xem [ghi nhớ Act 1](GAME-DESIGN-ACT-1.md) để đọc các quyết định sau mốc này.

## Mục tiêu thiết kế

Giữ chiến đấu dễ đọc, tạo chiều sâu bằng tương tác. Người chơi có thể lợi dụng quy tắc địch để chủ động chuyển hướng đòn. Ngẫu nhiên ở đầu vào, kết quả dự báo nhất quán. Phương án biến thể ngẫu nhiên 80/20 chưa được duyệt. Tên game vẫn tạm dùng.

### Chọn mục tiêu · thử nghiệm 0.93

Chủ dự án chọn bốn quy tắc phổ thông để thử. Hai vị trí dành cho miniboss và boss còn mở. Bảng 0.92 nằm trong lịch sử. Mỗi loại quái có một quy tắc cố định trong bản này.

| Hành vi | Đích cho đòn đơn | Phân bổ thử |
|---|---|---|
| Kết Liễu | Máu hiện tại chia máu tối đa thấp nhất. Bỏ qua khiên. | Quỷ Nha, Liệp Khuyển |
| Quấy Rối | Tướng hợp lệ đầu tiên trên dòng thời gian ngay sau lượt của quái. | Phong Linh |
| Trả Đũa | Người gần nhất làm chính quái đó mất máu. | Lữ Khách, Thạch Tâm |
| Báo Thù | Người gần nhất làm một đồng đội khác của quái mất máu. | Giáp Trùng |

Tên Kết Liễu chỉ mô tả lựa chọn mục tiêu. Không thêm sát thương hay xử tử. Trong 0.92, tên Báo Thù cũ chỉ việc đánh trả cho bản thân. Từ 0.93 ý nghĩa cũ chuyển sang Trả Đũa.

**Quy ước đang thử**

- Loại tướng gục và đang ẩn mình. Ưu tiên Khiêu khích trong nhóm còn lại, sau đó xét hành vi. Nếu hòa hoặc không có người gây sát thương hợp lệ, chọn theo thứ tự ô của đội. Không có đích thì chờ. Tạo khiên và đòn toàn đội giữ luật riêng.
- Quấy Rối xét thời điểm hành động, kể cả thay đổi do Nhanh, Chậm. Nếu trùng giờ thì ai có Tốc cao hơn đi trước, rồi theo ô. Dự báo khi chưa đến lượt quái giả định lịch hiện tại tiếp tục, cập nhật lại sau mỗi thay đổi.
- Mỗi quái có bộ nhớ riêng kể từ lượt trước của nó. Chỉ mất HP mới tính. Đòn bị khiên đỡ hết không ghi đè. Đòn lan, phản, diện rộng và đòn hạ gục đồng đội đều tính nếu thực sự gây mất HP. Đánh chính quái Báo Thù không xóa ký ức về đồng đội.
- Mỗi lần đến lượt, quái chọn hành động rồi xóa ký ức, kể cả khi tạo khiên, chờ hoặc bị Khiêu khích. Phản sát thương phát sinh sau đó tính cho lượt tiếp theo. Không truy ngược người đánh cũ khi người mới nhất không hợp lệ.
- Ví dụ Vô Ảnh đánh Lữ Khách khiến cả Lữ Khách và Giáp Trùng nhớ Vô Ảnh. Huyết Luyện đánh Giáp Trùng không đổi hai ký ức này. Nếu Huyết Luyện đánh Quỷ Nha, Giáp Trùng chuyển sang Huyết Luyện còn Lữ Khách vẫn nhắm Vô Ảnh. Giả định tất cả còn sống, không ẩn mình, không Khiêu khích và quái chưa hành động xen giữa.
- Trên sân hiện tiêu chí, hành động và đích. Đỏ khi Khiêu khích, xanh khi xem trước. Bảng Mục tiêu giải thích đủ bốn hành vi. Dự báo dùng bản sao trạng thái, hủy chọn không đổi đích thật. Nhật ký trận ghi người gây sát thương, nạn nhân và quyết định chọn đích khi đến lượt.

## Lịch sử cần biết

- 0.89 thêm dự báo và xác nhận, đặt Ấn bên trái kỹ năng.
- 0.90 thử 7 điểm cho 1 sát thương cơ bản, lính 100 điểm, trận thường 3v3.
- 0.91 Huyết Luyện hút 50% máu địch thực mất, thưởng Quỷ tộc thành 60%. Toái Cốt cộng 2 sát thương mỗi Chiến Ý, đủ 15 đánh một lần toàn phe địch.
- 0.92 thử sáu hành vi. 0.93 thay bằng bốn quy tắc ở trên. Không dùng lại bảng 0.92 khi thiết kế quái mới.

## Kiểm tra và tiếp tục

- Đọc AGENTS.md, CLAUDE.md, docs/tran-thu/DESIGN.md, NHAT-KY.md và KE-HOACH.md. Mã game ở games/tran-thu/index.html. Xem AIM, targetOf, nextAfter, battleEngine.rememberHit (hàm cục bộ), strike, zap, enemyTurn, aimHUD và aimGuide.
- Chạy node --test tests/*.test.cjs với Node 22 trở lên. Đã đạt 26/26. Đã kiểm chữ ký APK, đối chiếu tài nguyên, thử ngoại tuyến trên Chromium, mở trận và tiếp tục sau tải lại, kiểm bố cục ở năm cỡ màn hình. Chưa cài máy thật. Khóa ký không nằm trong gói. Cấu hình gốc dùng mã gói chính, bản APK thử dùng hậu tố .preview.
- Bot ưu tiên Thủ khi còn nhiều địch, không dùng Ấn, thử bốn tổ hợp lính ở từng tầng 1, 5, 9 với đầy máu đầu trận. Qua 12/12, không mất tướng. Bình quân lượt phe ta 10, 9,75 và 11,25. Khiêu khích có thể che khác biệt giữa các hành vi. Đây là các trận độc lập, chưa đánh giá toàn run.
- Mục tiêu tiếp theo là chốt hai quy tắc đặc biệt, thiết kế thêm một tinh anh và một boss để thử run trọn vẹn. Hiện tầng 10 vẫn dùng hai tinh anh. Hai ý tưởng sau chưa triển khai và chưa được chủ dự án chốt.
- Miniboss · Truy Công. Nhắm tướng gây tổng sát thương thực lên miniboss cao nhất từ lượt trước. Hiện bộ đếm để người chơi chia sát thương hoặc giành đích.
- Boss · Điểm Danh. Tạm loại các tướng đã bị boss đánh đơn trong chu kỳ. Trong nhóm còn lại chọn ai sắp đến lượt nhất. Hiện dấu trên từng tướng. Cần chốt tương tác với tàng hình, Khiêu khích và điều kiện đặt lại chu kỳ.
