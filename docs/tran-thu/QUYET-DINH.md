# Sổ chốt · Path of Infinity

Mỗi dòng là một quyết định chủ dự án đã chốt, mới nhất ở trên. Chi tiết nằm ở link nguồn và trong [thiết kế hiện hành](DESIGN.md). Luật dùng: [PHONG-HOP.md](../PHONG-HOP.md).

Quyết định trước ngày 20/12/2026 nằm trong thiết kế (nhãn [Chốt]), NHAT-KY.md và các PR cũ. Sổ này chỉ ghi lại những mục gần đây làm điểm bắt đầu.

## Đang mở (chưa chốt)

| Đề tài | Trạng thái | Nguồn |
|---|---|---|
| Chuyển sang số nhỏ nguyên: chốt từng mục | Đang chốt lần lượt | [Danh sách](nhap/SO-NGUYEN.md) |
| Định giá sức mạnh: phương pháp đo, giá Tốc, giá Máu | Đang bàn | [PR #10](https://github.com/kunka871/sliding-puzzle-game/pull/10), [#11](https://github.com/kunka871/sliding-puzzle-game/pull/11), [#12](https://github.com/kunka871/sliding-puzzle-game/pull/12) |

## Đã chốt

| Ngày | Quyết định | Nguồn |
|---|---|---|
| 21/12 | **Giữ số nhỏ, không nhân ×10, làm triệt để.** Hiệu ứng lên Công và sát thương chỉ cộng thẳng hoặc nhân số nguyên; % chỉ dùng trên Máu và Khiên. Chốt lại toàn bộ hiệu ứng đang dùng %. | Chat với chủ dự án, [danh sách](nhap/SO-NGUYEN.md) |
| 20/12 | Sắp xếp lại tài liệu: DESIGN.md làm tổng quan, chi tiết chia theo chủ đề trong `thiet-ke/`, bản cũ vào `luu-tru/`, nháp vào `nhap/`. | Chat với chủ dự án, [mục lục](README.md) |
| 20/12 | Bàn cơ chế: mặc định Claude bàn với chủ dự án; **khi gặp tình huống khó hoặc cần thêm ý kiến, Codex cùng tham gia** (qua bàn phòng họp). Chủ dự án vẫn là người chốt. | Chat với chủ dự án |
| 20/12 | **Phân làn mới.** Claude: xây toàn bộ code game, bàn cơ chế với chủ dự án, đo cân bằng, build APK. Codex: thiết kế mọi thứ về asset (hình, giao diện, âm thanh) và **kiểm chéo một chiều** code của Claude. Chỉ Claude sửa code game. Thay phân vai 18/12. | Chat với chủ dự án |
| 20/12 | Chủ dự án không cần dùng GitHub: bàn và chốt trong chat, AI lo ghi lên GitHub, gộp PR khi chủ dự án nói trong chat. | Chat với chủ dự án |
| 20/12 | Dùng phòng họp trên GitHub (issue nhãn `phòng họp`) cho bàn thiết kế ba bên; sổ chốt là file này. | PR dựng phòng họp |
| 19/12 | Nguyệt Hoa Bảo Giám không giảm 20% khi chỉ có 1 địch chọn được. | [PR #6](https://github.com/kunka871/sliding-puzzle-game/pull/6#issuecomment-7870592019) |
| 19/12 | Mãnh Sư Hộ Uyển cho Huyết Luyện 7 Khiên qua thưởng tộc Quỷ như mọi Khiên. | [PR #6](https://github.com/kunka871/sliding-puzzle-game/pull/6#issuecomment-7870435972) |
| 19/12 | Ấn Lôi do đồng đội dùng vẫn cho Lục Thiểm trống (thành tia Lôi Thú khi hóa thú). | [PR #6](https://github.com/kunka871/sliding-puzzle-game/pull/6#issuecomment-7870385770) |
| 19/12 | Tiềm Long Giới Chỉ chỉ cho 1 lượt thêm, không nối lượt. | [PR #6](https://github.com/kunka871/sliding-puzzle-game/pull/6#issuecomment-7869490491) |
| 18/12 | Bộ trang bị chung (Huyết Cổ, Mãnh Sư Hộ Uyển, Nguyệt Hoa Bảo Giám, Tiềm Long Giới Chỉ, Huyết Khế, Đồng Sinh Giáp), Hoán Cốt Đan và luật ô đồ. | [Vật phẩm](thiet-ke/VAT-PHAM.md), bản gốc [lưu trữ](luu-tru/THIET-KE-VAT-PHAM-18-12.md) |
