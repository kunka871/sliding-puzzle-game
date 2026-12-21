# Sổ việc của Claude

Việc đã chốt nhưng chưa cài vào game. Claude làm theo thứ tự, xong thì ghi phiên bản và chuyển sang **Xong**. Việc giao Codex nằm ở [sổ việc Codex](VIEC-CODEX.md).

| # | Việc | Trạng thái | Chốt ngày |
|---|---|---|---|
| 1 | Vô Ảnh: tàng hình có lựa chọn | Chờ làm | 21/12 |
| 2 | Lục Thiểm: dựng, lan, nổ | Chờ làm | 21/12 |

### 1. Vô Ảnh: tàng hình có lựa chọn

Mục tiêu: mỗi lượt đang hồi chiêu, VA có từ hai lựa chọn trở lên. Không thêm chiêu mới.

- **Bỏ lượt khi đang tàng hình** thì giữ tàng hình sang lượt kế. Tối đa 1 lần liền; lượt sau phải ra tay. Không dùng được khi VA là tướng duy nhất còn sống. Chí mạng của lượt kế **vẫn giữ** sang lượt ra tay.
- **Đánh thường gây sát thương khi đang tàng hình** thì giảm 1 lượt hồi cho cả Sát Cơ và Đoạt Mệnh.
- Mọi đòn gây sát thương vẫn làm lộ tàng hình như hiện nay.
- Sơ Hở đếm theo lượt của **quái bị Sơ Hở** (quy ước lượt 21/12).
- Sau khi cài: đo lại bằng `tools/budget/search`, mục tiêu giá trị bộ chiêu VA gần LT (~75 điểm). Lệch thì chỉnh mức giảm hồi chiêu, không đổi cơ chế.

### 2. Lục Thiểm: dựng, lan, nổ

Mục tiêu: LT là tướng khắc chế đám đông, có một combo bùng nổ (nối được với VA kết liễu), và mỗi lựa chọn trong lượt là **nước đúng ở một tình huống hợp lý**.

1. **Kim Lôi Thần Khí lên địch** gây 100% sát thương cơ bản rồi đặt Thương như cũ. Đòn này không kích Thương vừa đặt.
2. **Chưởng Tâm Lôi vào con mang Thương** thì dấu Thương lan sang mọi địch.
3. **Lôi Kiếp kích nổ dấu**: thêm sát thương lên mỗi con mang dấu, rồi xóa dấu.
4. Mỗi con một dấu, không cộng dồn. Dấu tồn tại khoảng 3 lượt của con mang dấu. Giữ giới hạn "LT kích Thương một lần mỗi lượt".
5. Sét phản từ Kim Lôi Giáp tính cho **người đeo** (Trả Đũa, Báo Thù nhắm người đeo).
6. Giáp và Khiên của Giáp đếm theo lượt người đeo, tồn tại 2 lượt.
7. Xóa vật phẩm Lôi Thú (Thú Hồn Thức Tỉnh); chuyển mô tả vào `luu-tru/`.
8. Xem lại Âm Dương Lôi Hoàn (dấu trên nhiều con làm Giáp cạn nhanh).
9. Mức nổ và thời hạn dấu do bot đo.

**Tiêu chí cân bằng:** dùng `tools/budget/search`, đếm tỉ lệ bot chọn từng nước theo loại trận (lính, tinh anh, boss). Không nước nào gần 0% hay gần 100% ở mọi loại trận; mỗi nước phải là lựa chọn chính ở ít nhất một tình huống dưới đây. Lệch thì chỉnh con số trước, cơ chế sau.

| Nước | Tình huống nên đúng |
|---|---|
| Giáp | Đồng đội sắp bị dồn đánh, có quái Trả Đũa hoặc Báo Thù |
| Thương + 100% | Mở trận, địch đông |
| Đánh thường | Tích trống, tự kích Thương |
| Chưởng Tâm Lôi đánh thẳng | Một con nguy hiểm phải hạ ngay, boss, kết thúc |
| Chưởng Tâm Lôi lan dấu | Từ 3 địch, trận còn đủ dài để nổ |
| Lôi Kiếp sớm, ít dấu | Dấu sắp tan, đồng đội sắp gục |
| Lôi Kiếp nổ đủ dấu | Đám đông đã mang dấu |
