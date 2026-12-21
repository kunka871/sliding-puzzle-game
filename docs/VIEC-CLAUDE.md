# Sổ việc của Claude

Việc đã chốt nhưng chưa cài vào game. Claude làm theo thứ tự, xong thì ghi phiên bản và chuyển sang **Xong**. Việc giao Codex nằm ở [sổ việc Codex](VIEC-CODEX.md).

| # | Việc | Trạng thái | Chốt ngày |
|---|---|---|---|
| 1 | Vô Ảnh: tàng hình có lựa chọn | Chờ làm | 21/12 |
| 2 | Lục Thiểm: Khu Lôi Quyết, trống theo hành động | Chờ làm | 21/12 |

### 1. Vô Ảnh: tàng hình có lựa chọn

Mục tiêu: mỗi lượt đang hồi chiêu, VA có từ hai lựa chọn trở lên. Không thêm chiêu mới.

- **Bỏ lượt khi đang tàng hình** thì giữ tàng hình sang lượt kế. Tối đa 1 lần liền; lượt sau phải ra tay. Không dùng được khi VA là tướng duy nhất còn sống. Chí mạng của lượt kế **vẫn giữ** sang lượt ra tay.
- **Đánh thường gây sát thương khi đang tàng hình** thì giảm 1 lượt hồi cho cả Sát Cơ và Đoạt Mệnh.
- Mọi đòn gây sát thương vẫn làm lộ tàng hình như hiện nay.
- Sơ Hở đếm theo lượt của **quái bị Sơ Hở** (quy ước lượt 21/12).
- Sau khi cài: đo lại bằng `tools/budget/search`, mục tiêu giá trị bộ chiêu VA gần LT (~75 điểm). Lệch thì chỉnh mức giảm hồi chiêu, không đổi cơ chế.

### 2. Lục Thiểm: Khu Lôi Quyết, trống theo hành động

Bản chốt cuối ngày 21/12, thay bản "dựng, lan, nổ" cùng ngày. Mục tiêu: LT khắc chế đám đông, hai nửa công và thủ cân xứng, mỗi nước là nước đúng ở một tình huống hợp lý.

1. **Lôi Kiếp** giữ nguyên (6 trống, 2 × Công lên mỗi địch, nhận 1 Ấn Lôi). Không kích nổ dấu.
2. **Kim Lôi Thần Khí** giữ như cũ (Giáp hoặc Thương, +2 trống, hồi 2 lượt). Thêm: **dùng lên địch gây 100% sát thương cơ bản** rồi đặt Thương; đòn này không kích Thương vừa đặt.
3. **Chưởng Tâm Lôi đổi tên thành Khu Lôi Quyết**, tiêu **cố định 3 trống**:
   - Đánh địch không mang Thương: một đòn đơn, Công × 3.
   - Đánh địch mang Thương: đòn như trên, và mọi địch khác nhận **dấu dùng một lần** (kích sét 1 lần khi trúng đòn phe mình rồi mất).
   - Dùng lên đồng đội mang Giáp: cả đội nhận Giáp bằng **20% máu tối đa của chính người nhận**, tồn tại 2 lượt người đeo, phản sét như Giáp gốc.
4. **Trống:** bỏ "+1 trống đầu lượt", thay bằng **+1 trống cho mỗi hành động** của LT, kể cả lượt tiêu trống. Bỏ lượt (chờ) không được trống. Các nguồn trống khác giữ nguyên (đánh thường, Thần Khí, giật sét, Ấn Lôi).
5. Sét phản từ Kim Lôi Giáp tính cho **người đeo** (Trả Đũa, Báo Thù nhắm người đeo).
6. Giáp và Khiên của Giáp đếm theo lượt người đeo, tồn tại 2 lượt.
7. Xóa vật phẩm Lôi Thú (Thú Hồn Thức Tỉnh); chuyển mô tả vào `luu-tru/`.
8. Xem lại Âm Dương Lôi Hoàn (có cả Giáp và Thương, dấu lan làm Giáp cạn nhanh).
9. Theo dõi riêng: AoE cuối run. Lôi Kiếp giữ số cố định nên có thể vẫn yếu ở tầng cao; nếu bot cho thấy vậy thì chỉnh riêng Lôi Kiếp.

**Tiêu chí cân bằng:** dùng `tools/budget/search`, đếm tỉ lệ bot chọn từng nước theo loại trận (lính, tinh anh, boss). Không nước nào gần 0% hay gần 100% ở mọi loại trận; mỗi nước là lựa chọn chính ở ít nhất một tình huống dưới đây. Lệch thì chỉnh con số trước, cơ chế sau.

| Nước | Tình huống nên đúng |
|---|---|
| Thần Khí · Giáp | Đồng đội sắp bị dồn đánh, có quái Trả Đũa hoặc Báo Thù |
| Thần Khí · Thương | Mở trận, cần sát thương và dựng Thương |
| Đánh thường | Tích trống, tự kích Thương |
| Khu Lôi Quyết đánh thẳng | Một con nguy hiểm phải hạ ngay, boss, kết thúc |
| Khu Lôi Quyết lan dấu | Từ 3 địch, đồng đội sắp ra nhiều đòn |
| Khu Lôi Quyết lan Giáp | Cả đội sắp chịu đòn diện rộng hoặc bị dồn |
| Lôi Kiếp | Địch còn đông, đủ 6 trống |
