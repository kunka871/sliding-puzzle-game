# Sổ việc của Claude

Việc đã chốt nhưng chưa cài vào game. Claude làm theo thứ tự, xong thì ghi phiên bản và chuyển sang **Xong**. Việc giao Codex nằm ở [sổ việc Codex](VIEC-CODEX.md).

| # | Việc | Trạng thái | Chốt ngày |
|---|---|---|---|
| 1 | Vô Ảnh: tàng hình có lựa chọn | Chờ làm | 21/12 |

### 1. Vô Ảnh: tàng hình có lựa chọn

Mục tiêu: mỗi lượt đang hồi chiêu, VA có từ hai lựa chọn trở lên. Không thêm chiêu mới.

- **Bỏ lượt khi đang tàng hình** thì giữ tàng hình sang lượt kế. Tối đa 1 lần liền; lượt sau phải ra tay. Không dùng được khi VA là tướng duy nhất còn sống. Chí mạng của lượt kế **vẫn giữ** sang lượt ra tay.
- **Đánh thường gây sát thương khi đang tàng hình** thì giảm 1 lượt hồi cho cả Sát Cơ và Đoạt Mệnh.
- Mọi đòn gây sát thương vẫn làm lộ tàng hình như hiện nay.
- Sơ Hở đếm theo lượt của **quái bị Sơ Hở** (quy ước lượt 21/12).
- Sau khi cài: đo lại bằng `tools/budget/search`, mục tiêu giá trị bộ chiêu VA gần LT (~75 điểm). Lệch thì chỉnh mức giảm hồi chiêu, không đổi cơ chế.
