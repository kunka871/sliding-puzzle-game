# Luân Hồi Đạo · Thiết kế vật phẩm (chốt 18/12)

Bản ghi các quyết định đã chốt trong buổi thảo luận 18/12. Chưa có code.
Sẽ gộp vào `DESIGN.md` và `NHAT-KY.md` sau khi PR #3/#4 được gộp (tránh xung đột).
Mọi con số còn ở thang cũ; sẽ nhân ×10 toàn bộ sau khi gộp PR. Chủ dự án tự cân số.

## Quyết định chung

- **Câu giờ cuối trận:** để nguyên, theo dõi khi playtest. Dự phòng: Chiến Ý thế Thủ chỉ tính máu thật mất.
- **Phân vai:** Claude lo code và bàn cơ chế; Codex lo thiết kế (giao diện, hình ảnh).
- **Nhân ×10 toàn bộ chỉ số:** làm sau khi gộp PR. Trước khi làm, liệt kê các luật đổi đơn vị (Chiến Ý theo sát thương, trần 15, ngưỡng 12, Vụ Ảnh 1 sát thương, bảng điểm chỉ số) để chủ dự án duyệt.

## Ba loại vật phẩm

1. **Đặc biệt:** riêng cho từng tướng, 2–3 món mỗi tướng.
2. **Phụ trợ:** tiêu hao (máu, thuốc, bùa…).
3. **Trang bị:** gắn lên người. Ưu tiên đa dạng cơ chế chiến đấu; tăng chỉ số thuần rất ít hoặc không có.

## Luật ô đồ

- Mỗi tướng 3 ô dùng chung, đeo món gì cũng được. Tinh thần: tổ hợp càng dị càng hay.
- Nhặt được thì chọn người đeo ngay. Tướng đủ 3 ô được thay 1 món, món bị thay vào túi đồ chung. Không đeo thì món mới vào túi.
- Mọi tháo, đổi, chuyển khác phải đợi Nghỉ chân. Trong trận khoá đồ.
- Tướng gục thì mất đồ đang đeo.
- Rơi trùng thoải mái, cả đội đeo cùng loại được, nhưng một tướng không đeo 2 món giống nhau.

## Trang bị chung (6 món)

### Huyết Cổ (血蠱) · Crimson Gu
- Hình ảnh: cổ trùng đỏ thẫm quấn cổ tay, cắn vào mạch, hút máu chủ mà ban sức chiến đấu.
- +50% hút máu, −30% máu tối đa.
- Cộng dồn kiểu cộng với Huyết Chiến; làm tròn xuống một lần.
- Đeo vào: giữ máu hiện tại, chỉ cắt phần vượt trần mới. Tháo ra: trần trở lại, không hồi máu.

### Mãnh Sư Hộ Uyển (猛獅護腕) · Fierce Lion Bracer (tên Anh tạm)
- Hình ảnh: hộ uyển đồng có đầu sư tử, há miệng gầm khi kích hoạt.
- Tổng sát thương người đeo gây ra trong lượt của mình > 12 (mọi đích, tính cả phần Khiên địch đỡ, không tính trụ đá) → cuối lượt nhận 6 Khiên (tồn tại đến khi vỡ, cộng dồn) và bị khiêu khích tới đầu lượt kế của mình.
- Tàng hình ưu tiên hơn khiêu khích.
- Khiên đi qua thưởng tộc như mọi Khiên khác: Huyết Luyện (Quỷ ×1,2) nhận 7 (chốt 19/12).
- Còn mở: khiêu khích có vô tình thành buff cho Huyết Luyện không.

### Nguyệt Hoa Bảo Giám (月華寶鑑) · Moonlit Mirror
- Đòn đơn mục tiêu do người đeo chủ động chọn (đánh thường, Đoạt Mệnh, đòn chính Chưởng Tâm Lôi) được chia đều cho mọi địch chọn được; tổng sát thương giảm (% cân sau).
- Ấn và Sơ Hở chỉ áp lên đích được chọn.
- Tia nảy, Lôi Kiếp, Toái Cốt diện rộng, phản sát thương giữ luật riêng.
- Mỗi đích xét kết liễu riêng. Không lan sang trụ đá.
- Chỉ có 1 địch chọn được thì không chia, không giảm (chốt 19/12).

### Tiềm Long Giới Chỉ (潛龍戒指) · Sleeping Dragon Ring
- Hình ảnh: nhẫn có con rồng cuộn quanh vòng, mắt nhắm; mở mắt khi được lượt thêm. Nguồn: "Tiềm long vật dụng" (Kinh Dịch).
- Hạ gục địch trong lượt của mình → được thêm 1 lượt ngay. Chỉ 1 lượt thêm, không nối: lượt thêm có hạ địch cũng không sinh lượt nữa (chốt 19/12). Hạ gục bằng phản ứng ngoài lượt không tính.
- Cái giá: Tốc người đeo luôn = Tốc thấp nhất trong các unit còn sống khác − 0.5 (sau ×10: −5). Tính lại mỗi khi danh sách unit đổi. Mọi hiệu ứng cộng/trừ Tốc lên người đeo vô tác dụng.
- Tổ hợp đã biết: đeo nhẫn rồi dùng Hoán Cốt Đan đổi hết Tốc sang chỉ số khác. Giữ, theo dõi.

### Huyết Khế (血契)
- Hình ảnh: cuộn huyết thư, khế ước ký với quỷ cổ đại.
- Máu ≤ 50% máu tối đa → +2 Tốc và +30% sát thương cơ bản.
- Không có cái giá thêm: giá là một ô đồ và phải giữ máu thấp cả run (hút máu, thuốc hồi chống lại món này).
- Tốc mới áp từ lần xếp lượt kế, không giật lượt đang chờ. Đeo chung Tiềm Long Giới Chỉ thì phần +Tốc vô tác dụng.

### Đồng Sinh Giáp (同生甲)
- Hình ảnh: giáp sống, phập phồng như đang thở, nhiều sợi tơ máu bủa ra; trong trận các sợi tơ nối sang đồng đội gánh đòn.
- Khi đeo chọn 1 đồng đội (đổi người ở Nghỉ chân).
- Một chiều, người đeo hưởng lợi: người đeo bị đánh → người đeo nhận 50%, đồng đội được chọn nhận 50%.
- 1 trong 2 chết → người còn lại mất máu = 50% máu tối đa của chính mình.
- Mặc định đề xuất (chưa bị phản đối): phần chuyển sang trừ vào Khiên trước và tích Chiến Ý thế Thủ như bị đánh thật.

### Ý tưởng đã bỏ
- 6 món trang bị đổi chỉ số cố định (Hoán Cốt Đan thay thế).
- Đẩy lùi địch trên timeline, Thế Mạng, Tử Bạo, Phản Kích.

## Phụ trợ

### Hoán Cốt Đan (換骨丹) · Marrowshift Pill
- Nguồn: "thoát thai hoán cốt".
- Vật phẩm Phụ trợ hiếm, không chiếm ô đồ. Mỗi run chỉ 1 viên; đã nhặt thì không rơi lại.
- Nhặt được: chọn nuốt ngay hoặc cất túi. Chỉ dùng ngoài trận.
- Dùng: menu chọn tướng, chỉ số giảm, chỉ số tăng (Máu / Sát thương / Tốc). Ngang giá theo bảng điểm chỉ số (mức có thể lớn, cân sau).
- Viên mất sau khi dùng; đổi vĩnh viễn, không đảo ngược. Giữ mức sàn chỉ số; Tốc giữ bước 2 và chẵn lẻ.

## Lục Thiểm · nguồn trống (chốt 19/12)

- Ấn Lôi do bất kỳ tướng nào dùng: mỗi tia lan cho Lục Thiểm +1 trống. Khi Lục Thiểm đang hóa Lôi Thú, trống đó thành tia bắn Con Mồi ngay trong lượt của đồng đội.
- Lý do: Ấn Lôi là hệ của Lục Thiểm; đồng đội dùng Ấn Lôi để nuôi trống là sợi dây phối hợp đội. Con số (có giới hạn trống mỗi đòn hay không) chủ dự án tự cân.

## Đang bàn dở

- **Đồ Đặc biệt Huyết Luyện**, ứng viên: Truyền Huyết (hút máu dư truyền sang đồng đội thấp máu nhất), Song Thế (đổi thế để lại dư chấn), Toái Giáp (Toái Cốt phá sạch Khiên trước khi đánh), Nâng trần Chiến Ý lên 25. Đề xuất giữ Truyền Huyết + Song Thế + một trong hai món còn lại.
- Đồ Đặc biệt Vô Ảnh, Lục Thiểm; vật phẩm Phụ trợ; vòng phần thưởng (nháp "chọn 1 trong 3, được bỏ qua"); vàng và cửa hàng.

## Cất vào BAI-DO

- Tên dòng quỷ của Huyết Luyện: gọi "dòng Huyết Quỷ", không gọi "tộc" (tộc dành cho 4 tộc lớn). Ứng viên: Raktasura (Huyết Tu La) hoặc Raktapreta.
