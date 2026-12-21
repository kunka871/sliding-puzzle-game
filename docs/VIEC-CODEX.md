# Sổ việc giao Codex

Claude ghi việc vào đây khi bàn với chủ dự án. Khi đủ nhiều, chủ dự án bảo Codex: **"làm theo sổ việc của Claude"**. Codex đọc file này trên nhánh `main`, làm các mục có trạng thái **Giao**, rồi mở PR như thường lệ.

- Phân làn (chốt 20/12): Codex thiết kế giao diện, hình, âm thanh. **Code game do Claude viết.** Với việc giao diện, Codex giao bản thiết kế (ảnh mẫu, kích thước, màu, chữ, các trạng thái), Claude cài vào game.
- Trạng thái: **Gom** (đang ghi, chưa làm) · **Giao** (Codex làm được) · **Xong** (ghi link PR).
- Chưa rõ ý thì hỏi qua [phòng họp](PHONG-HOP.md), không tự đoán luật chơi.

## Danh sách

| # | Việc | Trạng thái | Ngày ghi |
|---|---|---|---|
| 1 | Hiện rõ mục tiêu thật của quái khi bị Khiêu khích kéo | Gom | 21/12 |
| 2 | Hiệu ứng dấu Thương lan và Lôi Kiếp kích nổ | Gom | 21/12 |

### 1. Hiện rõ mục tiêu thật của quái khi bị Khiêu khích kéo

- **Vấn đề:** hiện chỉ có avatar nhỏ cho biết quái sắp đánh ai. Khi Huyết Luyện bật Khiêu khích, quái lẽ ra đánh Lục Thiểm sẽ quay sang đánh Huyết Luyện, nhưng người chơi không thấy rõ sự chuyển hướng này.
- **Cần thể hiện:** quái **định** nhắm ai theo cách chọn mục tiêu của nó (Kết Liễu, Quấy Rối, Trả Đũa, Báo Thù…), và **thực tế** sẽ đánh ai vì Khiêu khích. Ví dụ: "định đánh Lục Thiểm → bị Huyết Luyện kéo".
- **Ràng buộc:** màn hình ngang nhỏ nhất 568×320; không che thanh máu; đọc được trong một liếc mắt.
- **Giao lại:** bản thiết kế cho cả hai trạng thái (bình thường và bị kéo), kèm ghi chú cho Claude cài.

### 2. Hiệu ứng dấu Thương lan và Lôi Kiếp kích nổ

- **Bối cảnh:** Lục Thiểm sẽ có combo ba bước: đặt Thương lên một địch, Chưởng Tâm Lôi làm dấu lan sang mọi địch, Lôi Kiếp kích nổ dấu trên cả đám ([sổ việc của Claude](VIEC-CLAUDE.md), mục 2).
- **Cần:** biểu tượng dấu trên đầu quái (đọc được khi 4 con cùng mang, kèm số lượt còn lại); hiệu ứng lúc dấu lan; hiệu ứng và âm thanh lúc nổ, phải "đã tay" vì đây là khoảnh khắc đỉnh của LT.
- **Ràng buộc:** 568×320; không che thanh máu và biểu tượng mục tiêu của quái (mục 1).
