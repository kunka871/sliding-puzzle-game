# Sổ việc giao Codex

Claude ghi việc vào đây khi bàn với chủ dự án. Khi đủ nhiều, chủ dự án bảo Codex: **"làm theo sổ việc của Claude"**. Codex đọc file này trên nhánh `main`, làm các mục có trạng thái **Giao**, rồi mở PR như thường lệ.

- Phân làn (chốt 20/12): Codex thiết kế giao diện, hình, âm thanh. **Code game do Claude viết.** Với việc giao diện, Codex giao bản thiết kế (ảnh mẫu, kích thước, màu, chữ, các trạng thái), Claude cài vào game.
- Trạng thái: **Gom** (đang ghi, chưa làm) · **Giao** (Codex làm được) · **Xong** (ghi link PR).
- Chưa rõ ý thì hỏi qua [phòng họp](PHONG-HOP.md), không tự đoán luật chơi.

## Danh sách

| # | Việc | Trạng thái | Ngày ghi |
|---|---|---|---|
| 1 | Hiện rõ mục tiêu thật của quái khi bị Khiêu khích kéo | Gom | 21/12 |
| 3 | Kiểm chéo v1.1.0 (thang ×10) theo [báo cáo](tran-thu/bao-cao/V1.1.0.md) | **Giao** | 21/12 |
| 2 | Lục Thiểm: biểu tượng Khu Lôi Quyết, dấu lan, Giáp lan | Gom | 21/12 |

### 1. Hiện rõ mục tiêu thật của quái khi bị Khiêu khích kéo

- **Vấn đề:** hiện chỉ có avatar nhỏ cho biết quái sắp đánh ai. Khi Huyết Luyện bật Khiêu khích, quái lẽ ra đánh Lục Thiểm sẽ quay sang đánh Huyết Luyện, nhưng người chơi không thấy rõ sự chuyển hướng này.
- **Cập nhật 21/12:** Khiêu khích của Huyết Luyện sẽ thành **từng con** (đánh thường ở thế Thủ khiêu khích đúng con bị đánh, đến hết lượt kế của con đó). Cần biểu tượng cho biết con nào đang bị khiêu khích và còn bao lâu.
- **Cần thể hiện:** quái **định** nhắm ai theo cách chọn mục tiêu của nó (Kết Liễu, Quấy Rối, Trả Đũa, Báo Thù…), và **thực tế** sẽ đánh ai vì Khiêu khích. Ví dụ: "định đánh Lục Thiểm → bị Huyết Luyện kéo".
- **Ràng buộc:** màn hình ngang nhỏ nhất 568×320; không che thanh máu; đọc được trong một liếc mắt.
- **Giao lại:** bản thiết kế cho cả hai trạng thái (bình thường và bị kéo), kèm ghi chú cho Claude cài.

### 2. Lục Thiểm: biểu tượng Khu Lôi Quyết, dấu lan, Giáp lan

- **Bối cảnh:** Chưởng Tâm Lôi đổi tên **Khu Lôi Quyết**: đánh con mang Thương thì mọi địch khác nhận dấu dùng một lần; dùng lên đồng đội mang Giáp thì Giáp lan cả đội ([sổ việc của Claude](VIEC-CLAUDE.md), mục 2).
- **Cần:** biểu tượng chiêu mới thay hình bàn tay chưởng, mang ý "dẫn sét"; biểu tượng dấu dùng một lần trên đầu quái, phân biệt với Thương gốc; hiệu ứng lúc dấu lan và lúc Giáp lan.
- **Ràng buộc:** 568×320; không che thanh máu và biểu tượng mục tiêu của quái (mục 1).
