# Sổ chốt · Path of Infinity

Mỗi dòng là một quyết định chủ dự án đã chốt, mới nhất ở trên. Chi tiết nằm ở link nguồn và trong [thiết kế hiện hành](DESIGN.md). Luật dùng: [PHONG-HOP.md](../PHONG-HOP.md).

Quyết định trước ngày 20/12/2026 nằm trong thiết kế (nhãn [Chốt]), NHAT-KY.md và các PR cũ. Sổ này chỉ ghi lại những mục gần đây làm điểm bắt đầu.

## Đang mở (chưa chốt)

| Đề tài | Trạng thái | Nguồn |
|---|---|---|
| Giá Tốc; Tiềm Long −0,5 | Xem khi cân Tốc | [Phương án ×10](nhap/NHAN-10.md), [Cân bằng](thiet-ke/CAN-BANG.md) |
| Định giá sức mạnh: phương pháp đo, giá Tốc, giá Máu | Đang bàn | [PR #10](https://github.com/kunka871/sliding-puzzle-game/pull/10), [#11](https://github.com/kunka871/sliding-puzzle-game/pull/11), [#12](https://github.com/kunka871/sliding-puzzle-game/pull/12) |

| Thước đo giá trị bộ chiêu mỗi tướng (đo được, không cân theo cảm tính) | Đã đo lần đầu, [kết quả](do-luong/BO-CHIEU.md): HL > LT > VA. Bộ chiêu mới v1.2.0 cần đo lại sau khi chốt sức quái | Chat 21/12 |
| Số lượt tồn tại của từng loại Khiên | Chờ thước đo bộ chiêu | Chat 21/12 |
| Hiệu ứng đang đếm theo lượt người dùng chiêu (Kim Lôi Giáp, Sơ Hở…) | v1.2.0: Giáp, Thương đã đếm theo lượt người mang. Sơ Hở vẫn đếm theo lượt Vô Ảnh (đếm theo lượt quái thì hết trước khi VA kịp đánh); chờ chủ dự án xác nhận | [Báo cáo v1.2.0](bao-cao/V1.2.0.md#lệch-so-với-sổ-việc) |
| Sức quái sau bộ chiêu mới | Bot: 26/60 (v1.1.0) → 12/60 (v1.2.0); quái ×0,9 → 32/60; v1.2.1 (Tốc chẵn lẻ, bù Máu) 6/60. Chưa đổi; chờ chủ dự án chơi thử v1.2.0 | [Báo cáo v1.2.0](bao-cao/V1.2.0.md#đo-bằng-bot) |

## Đã chốt

| Ngày | Quyết định | Nguồn |
|---|---|---|
| 21/12 | **Hình Bạch Dạ:** áo trắng, tông đêm, tơ đỏ tươi là điểm nhấn duy nhất; gốc sợi chỉ đỏ Nguyệt Lão (bản tà). Tơ luồn ra từ nhẫn trên ngón tay, không dùng thanh điều khiển hay con rối. Biểu tượng Se Duyên (chỉ đỏ thắt nút), Thao Túng (tay đeo nhẫn, tơ kéo hình nhân), Thiên Hạ Đồng Mệnh (sen máu). Giao Codex mục 8. Nguyên văn: "Thao túng thì nên là sợi chỉ nối từ bàn tay luôn. Có thể là tay đeo nhẫn và sợi chỉ từ đó mà luồn ra, còn lại tôi đồng ý". | Chat với chủ dự án |
| 21/12 | **Địa Hỏa Long Tốc 6 → 5** theo luật chẵn lẻ, 5 điểm Tốc bù vào Máu (2210 → 2260). Cài ở v1.2.2. Nguyên văn: "Đồng ý địa hoả long xuống tốc 5". | Chat với chủ dự án |
| 21/12 | **Giữ luật chẵn lẻ Tốc** (phe mình chẵn, địch lẻ). Quái lệch luật đổi tạm: **Quỷ Nha 8 → 7, Lữ Khách 4 → 5, Thạch Tâm 2,5 → 3**; điểm Tốc chênh bù vào Máu (510 / 435 / 615 máu), Công giữ nguyên. Cài ở v1.2.1. Nguyên văn: "giữ luật chẵn lẻ" · "Quỷ nha xuống 7, lữ khách lên 5, Thạch lên 3, tạm thời là như thế" · "Nhớ bù stat cho chúng nó nhé". | Chat với chủ dự án |
| 21/12 | **Tên tạm Path of Infinity**, đổi khi có tên hay hơn. File APK đặt theo tên game (`path-of-infinity-<phiên bản>.apk`), không theo tên thư mục. Nguyên văn: "Từ giờ tạm gọi tên game là path of infinity, khi nào nghĩ ra tên hay hơn sẽ đổi sau, apk cũng đặt tên như vậy". | Chat với chủ dự án |
| 21/12 | **Chưa đổi chỉ số quái** sau bộ chiêu mới; chủ dự án chơi thử v1.2.0 rồi cho ý kiến. Nguyên văn: "hiện tại chưa cần thay đổi chỉ số của mob, tôi chơi thử đã rồi cho ý kiến". | Chat với chủ dự án |
| 21/12 | **Mô tả hai lớp**: dòng chính ngắn kèm số, thuật ngữ định nghĩa một lần trong bảng thuật ngữ bên dưới. Thay cách viết đầy đủ trong từng chiêu (quá dài trên điện thoại). Nguyên văn: "Đồng ý, viết lại theo kiểu hai lớp đi". | Chat với chủ dự án |
| 21/12 | **Chữ mô tả trong game:** rõ ràng, đầy đủ, trung tính, viết cho người chưa biết gì về game. Nguyên văn: "các miêu tả skill cần rõ ràng, đầy đủ, trung tính, phải mặc định người đọc ko có thông tin gì, ko phải viết cho mình tôi đọc". | Chat với chủ dự án |
| 21/12 | **Thanh chiêu chỉ có hình:** nút chiêu bỏ chữ bên dưới; tên hiện ở dòng hướng dẫn khi chọn, mô tả hiện khi giữ nút. Đánh thường dùng một biểu tượng chung cho mọi tướng; chiêu riêng có biểu tượng riêng tự nói chiêu làm gì. Vô Ảnh giữ biểu tượng hiện tại. Nguyên văn: "tôi nghĩ icon đánh thường cần giống nhau cho mọi tướng, nhìn icon là biết làm gì, còn skill 1 và 2 của tướng cần có icon và có cách hiển thị khác" · "A Là cách chuyên nghiệp nhất". | Chat với chủ dự án, [sổ việc Codex](../VIEC-CODEX.md) |
| 21/12 | **Biểu tượng Khu Lôi Quyết:** tay kết ấn kiếm chỉ, tia sét chạy dọc hai ngón duỗi rồi phóng ra. **Nút đổi thế của Huyết Luyện:** hai biểu tượng, hiện hình của thế sắp chuyển sang. Nguyên văn: "Chọn tay kết ấn kiếm chỉ, nếu tia sét đi theo ngón tay thì đẹp" · "về icon của HL thì tôi đồng ý cách miêu tả của bạn, viết cho codex". | Chat với chủ dự án, [sổ việc Codex](../VIEC-CODEX.md) |
| 21/12 | **Huyết Quỷ Chiến Khôi giữ nguyên.** Gói Huyết Luyện mới làm HL hết cách chồng Khiên liên tục. Theo dõi lượng Khiên mang qua trận khi đo sau khi cài. Nguyên văn: "Về chiến khôi thì ko phải lo, tôi nghĩ con HL ko spam dc khiên nữa đâu". | Chat với chủ dự án |
| 21/12 | **Giữ nút chiêu để xem mô tả đầy đủ**, để người chơi không quên luật. Nguyên văn: "Khi bấm giữ 1 skill nào thì phải hiện đầy đủ mô tả của skill đó để đọc, như vậy mới ko quên". | Chat với chủ dự án, [sổ việc](../VIEC-CLAUDE.md) |
| 21/12 | **Huyết Luyện:** thế Thủ không còn khiêu khích toàn bộ; đánh thường ở thế Thủ (100%) khiêu khích con bị đánh đến hết lượt kế của nó, nhận đòn ở thế Thủ tích Chiến Ý. Thế Công: đánh thường +50%, hút máu, tích Chiến Ý. Toái Cốt hút máu ở thế Thủ, +50% sát thương ở thế Công (đảo với đánh thường, có chủ ý). Bỏ nút Giữ thế. Chưa cài, xem [sổ việc](../VIEC-CLAUDE.md). Nguyên văn: "Thế thủ ko khiêu khích nữa, đòn đánh thường ở thế Thủ khiêu khích mục tiêu dc chọn, ở thế thủ khi nhận dmg (kể cả vào khiên) cũng sẽ tăng chiến ý. Thế Công thì đòn đánh thường gây thêm dmg (50%) và có hút máu, có tích chiên ý. Toái cốt hút máu ở thế thủ, dc tăng 50% dmg ở thế công". | Chat với chủ dự án |
| 21/12 | Tên chiêu thay Chưởng Tâm Lôi là **Khu Lôi Quyết** (thay tên tạm Dẫn Lôi Quyết, vì đánh thẳng một con thì không "dẫn"). Nguyên văn: "Khu Lôi Quyết". | Chat với chủ dự án |
| 21/12 | **Lục Thiểm · bản cuối** (thay dòng "dựng, lan, nổ" ngay dưới): Lôi Kiếp giữ nguyên; Thần Khí như cũ và dùng lên địch gây 100% sát thương cơ bản; Chưởng Tâm Lôi đổi tên Khu Lôi Quyết, tiêu cố định 3 trống, đánh con mang Thương thì địch khác nhận dấu dùng một lần, dùng lên đồng đội mang Giáp thì cả đội nhận Giáp 20% máu của chính họ trong 2 lượt; +1 trống mỗi hành động thay cho tự gõ đầu lượt, bỏ lượt không được trống. Nguyên văn: "1. Không bỏ. Vẫn gây 100% dmg cơ bản 2. a 3. Không có gì khác biệt nhưng nó hợp lý hơn việc tự gõ, đồng thời bỏ lượt thì ko dc gì. Hướng B". | Chat với chủ dự án, [sổ việc](../VIEC-CLAUDE.md) |
| 21/12 | (Đã thay) **Lục Thiểm · dựng, lan, nổ:** Thần Khí lên địch gây 100% rồi đặt Thương; Chưởng Tâm Lôi vào con mang Thương làm dấu lan sang mọi địch; Lôi Kiếp kích nổ dấu. Sét phản từ Giáp tính cho người đeo. Xóa Lôi Thú. Cân bằng sao cho mỗi nước là nước đúng ở một tình huống hợp lý. Chưa cài, xem [sổ việc](../VIEC-CLAUDE.md). Nguyên văn: "Cần phải cân bằng, cho nó các lựa chọn đúng trong trường hợp hợp lý". | Chat với chủ dự án |
| 21/12 | **Nguyên tắc lựa chọn:** mỗi tướng có nhiều lựa chọn trong lượt, lựa chọn nào cũng có sức nặng chiến thuật. Nguyên văn: "tôi cũng muốn mỗi tướng có nhiều lựa chọn trong turn của mình mà mỗi lựa chọn đều có sức nặng về chiến thuật". | Chat với chủ dự án |
| 21/12 | **Vô Ảnh · tàng hình có lựa chọn:** bỏ lượt khi tàng hình thì giữ tàng hình (tối đa 1 lần liền, giữ chí mạng lượt sau); đánh thường gây sát thương khi tàng hình giảm 1 lượt hồi Sát Cơ và Đoạt Mệnh. Không làm chiêu đẩy lùi lượt. Chưa cài, xem [sổ việc](../VIEC-CLAUDE.md). Nguyên văn: "Không làm chiêu đẩy lùi lượt, chúng ta thêm cái tôi nói và làm theo đề xuất của bạn, tuy nhiên giữ lại việc lượt sau vẫn chí mạng được". | Chat với chủ dự án |
| 21/12 | **Giá trị tướng = cống hiến cho cả run về dài hạn**, đo bằng tỉ lệ thắng trọn run. Nguyên văn: "giá trị chúng ta cần cũng là khả năng cống hiến cho 1 run về dài hạn". | Chat với chủ dự án, [đo lường](do-luong/BO-CHIEU.md) |
| 21/12 | **Quy ước lượt:** "N lượt" của một hiệu ứng mặc định là lượt của **đơn vị nhận hiệu ứng**. Ngoại lệ phải ghi rõ. Nguyên văn: "khi nói về lượt thì nên hiểu mặc định là lượt của chủ thể được nhận hiệu ứng". | Chat với chủ dự án |
| 21/12 | **Khiên có hạn:** Khiên mất sau N lượt của người nhận, N tùy tính chất từng chiêu (chưa định số). Nguyên văn: "khiên mất sau N lượt tùy thuộc tính chất skill sẽ hợp lý hơn". | Chat với chủ dự án |
| 21/12 | **Tốc mốc 5** cho mọi đơn vị, cả quái: chỉ tính điểm phần Tốc chênh so với 5. Trước mắt điểm dư đẩy sang Máu hoặc Công. Giá mỗi Tốc chênh chưa chốt. Nguyên văn: "Tôi đồng ý tốc 5 là mốc mặc định, trước mắt chỉ số dư thừa đẩy sang máu hoặc công". | Chat với chủ dự án |
| 21/12 | Việc giao Codex ghi vào [sổ việc](../VIEC-CODEX.md); gom đủ rồi chủ dự án bảo Codex làm theo. | Chat với chủ dự án |
| 21/12 | ×10 · Thạch Tâm Tốc 2,5 và Tiềm Long −0,5 giữ nguyên, xem lại khi cân Tốc. | Chat với chủ dự án |
| 21/12 | ×10 · Chiến Ý giữ tỉ lệ 1 điểm mỗi điểm sát thương, trần 15 → 150, Toái Cốt vẫn +2 mỗi điểm. | Chat với chủ dự án |
| 21/12 | **Nhân ×10 chỉ số** để giữ nguyên các cơ chế tính theo % (chiêu tăng theo Công khi có đồ). Thay quyết định "giữ số nhỏ nguyên" cùng ngày. ×10 thuần, không đổi cân bằng; Tốc giữ nguyên. | Chat với chủ dự án, [phương án](nhap/NHAN-10.md) |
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
