# Nhật ký · Path of Infinity

Mới nhất ở trên. Mỗi quyết định chốt hoặc bản chơi thử mới: một dòng ở đây, và sửa file thiết kế liên quan ([DESIGN.md](DESIGN.md) hoặc [thiet-ke/](thiet-ke/)). Quyết định của chủ dự án từ 20/12 ghi thêm ở [sổ chốt](QUYET-DINH.md).

## Quyết định thiết kế

### 2026-12-26
- **Quái Mê Vụ tiến hóa (tạm ghi)** · Quái Mê Vụ có bản thường để làm quen và bản tiến hóa hung hăng hơn về sau. Thiết Giáp Trùng chỉ dựng Khiên cho mình, không phá kịp thì nổ cả đội, một tướng phá trọn trong một lượt thì nổ ngược. Còn có thể đổi, chưa cài. [Nháp](nhap/QUAI-CA-TINH.md#tạm-ghi-2612-còn-có-thể-đổi).
- **Lữ Khách tiến hóa (tạm ghi)** · Vận sức một lượt rồi chém, luân phiên nhát đơn 350% Công bỏ qua khiêu khích và nhát chém cả đội. Về sau xếp tổ hợp quái thủ công, ví dụ Giáp Trùng thường che cho nó. Chưa cài. Sửa hai chỗ sai trong nháp: Thao Túng đã bẻ được Vỏ Sương; ô thời gian của phương án giảm hồi 30% chưa từng đo.

### 2026-12-22
- **Quái có cá tính** · Chủ dự án chơi trọn run v1.3.1 (BD, HL, VA): trận kéo dài vì đội hồi nhiều mà giết chậm, Thao Túng thiếu đích vì quái ít chiêu ra hồn, Vô Ảnh mờ nhạt (nghi do Tiềm Long). Bot đo năm hướng (giảm hồi, đổi chỉ số quái, tăng sát thương hai phe, quái nổi giận dần, đổi hồi lấy sát thương cho BD), chưa chọn. Chốt hướng: quái có đòn mạnh báo trước, giải bằng điều kiện trong luật trận, có thể làm lại màn và giảm số quái. [Nháp](nhap/QUAI-CA-TINH.md).
- **v1.3.1 (71)** · Hiệu ứng mục 9 của Codex (65/72 cảnh, chưa có dự báo 66–72), sửa review Codex (Huyết Ti truyền cả khi trả Nợ, Kết liễu, Đứt Đồng Sinh). [PR #45](https://github.com/kunka871/sliding-puzzle-game/pull/45).

### 2026-12-21
- **Bạch Dạ · tơ vĩnh viễn** · Tơ không tự hết hạn (thay 2 lượt). Bot: thắng Tinh anh thêm 0–6/100, chủ yếu Thao Túng sẵn hơn. Giao Codex đợt 1a mục 9: hiệu ứng cho mọi tình huống của tơ. Code ở v1.3.1 ([PR #45](https://github.com/kunka871/sliding-puzzle-game/pull/45)).
- **Hiệu ứng cho mọi sự kiện** · Chủ dự án chơi thử v1.3.0: phải nghĩ nước đi nhiều, Bạch Dạ, Huyết Luyện, Lục Thiểm đều hay, nhưng hiệu ứng chưa đủ để nhìn ra chuyện gì xảy ra. Chốt mọi sự kiện phải có hình; giao Codex mục 9 trong [sổ việc Codex](../VIEC-CODEX.md).
- **Bạch Dạ · Miễn khống chế** · Boss sắp tung chiêu 2 miễn mọi khống chế. Code Bạch Dạ ngay để chơi thử; các điểm còn bàn dùng mặc định tạm ghi trong [nháp](nhap/BACH-DA-CHOT.md#mặc-định-tạm-khi-code-v130-thử).
- **Ấn nguyên tố (làm sau)** · Giữ Ấn, tích bằng bình sát thương theo hệ; hệ đến từ vật phẩm; quái kháng vật lý hoặc nguyên tố ~25%. Ghi vào [sổ việc Claude](../VIEC-CLAUDE.md) mục 6. [Nháp](nhap/AN-NGUYEN-TO.md).
- **Hình Bạch Dạ** · Chốt hướng hình (áo trắng, tơ đỏ luồn từ nhẫn, gốc chỉ đỏ Nguyệt Lão) và ba biểu tượng chiêu. Giao Codex mục 8 trong [sổ việc Codex](../VIEC-CODEX.md).
- **v1.2.2 (69) · Địa Hỏa Long Tốc 5** · Theo luật chẵn lẻ; 5 điểm Tốc bù vào Máu (2210 → 2260).
- **v1.2.1 (68) · Tốc quái theo luật chẵn lẻ** · Giữ luật phe mình chẵn, địch lẻ. Quỷ Nha 8 → 7, Lữ Khách 4 → 5, Thạch Tâm 2,5 → 3 (tạm); điểm chênh bù vào Máu: 450 → 510, 485 → 435, 640 → 615. [Cân bằng](thiet-ke/CAN-BANG.md). [Sổ chốt](QUYET-DINH.md).
- **Tên tạm Path of Infinity** · File APK đổi thành `path-of-infinity-<phiên bản>.apk` (khóa `APK` trong `game.conf`). Chưa đổi chỉ số quái, chờ chủ dự án chơi thử v1.2.0.
- **Mô tả hai lớp** · Chốt và cài trong v1.2.0: dòng chính ngắn kèm số, bảng thuật ngữ dùng chung (mỗi thuật ngữ định nghĩa một lần). Kim Lôi Thần Khí từ khoảng 150 chữ còn khoảng 25 chữ ở dòng chính. [Giao diện](thiet-ke/GIAO-DIEN.md#4-biểu-tượng-chiêu-chốt-1512).
- **v1.2.0 (67) · Bộ chiêu mới ba tướng** · Cài sổ việc Claude mục 1–5: VA ẩn thân có lựa chọn, LT Khu Lôi Quyết và trống theo hành động, xóa Lôi Thú, HL khiêu khích từng con và hai thế đảo nhau, giữ nút xem mô tả (thả tay vẫn mở), thanh chiêu chỉ có hình, viết lại mọi mô tả. Bot đội không đồ: 26/60 (v1.1.0) → 12/60; phần tụt do HL, chờ chốt chỉnh sức quái. Sửa theo review Codex ở PR #19. [Báo cáo](bao-cao/V1.2.0.md).
- **Giao diện thanh chiêu** · Chốt nút chiêu chỉ có hình (tên hiện khi chọn, mô tả khi giữ nút), Đánh thường dùng một biểu tượng chung, chiêu riêng có biểu tượng tự nói chiêu làm gì. Chốt hình Khu Lôi Quyết (kiếm chỉ dẫn sét) và hai hình nút đổi thế Huyết Luyện. Chốt chuẩn viết mô tả: rõ ràng, đầy đủ, trung tính. Giao Codex mục 2 (biểu tượng), 4, 5 trong [sổ việc Codex](../VIEC-CODEX.md).
- **Giao diện** · Giữ nút chiêu để xem mô tả đầy đủ. Chưa cài.
- **Huyết Luyện** · Chốt khiêu khích có chọn lọc (đánh thường ở thế Thủ), hút máu và bùng nổ đảo nhau giữa hai thế, bỏ Giữ thế. Chưa cài.
- **Lục Thiểm bản cuối** · Khu Lôi Quyết (thay Chưởng Tâm Lôi, 3 trống, lan dấu hoặc lan Giáp), Thần Khí lên địch gây 100%, trống +1 mỗi hành động, Lôi Kiếp giữ nguyên. Thay bản "dựng, lan, nổ" cùng ngày. Chưa cài.
- **Lục Thiểm** · Chốt hướng khắc chế đám đông: dựng Thương, Chưởng Tâm Lôi lan dấu, Lôi Kiếp kích nổ; sét phản từ Giáp tính cho người đeo; xóa Lôi Thú. Chốt nguyên tắc mỗi lựa chọn có sức nặng chiến thuật. Chưa cài, xem [sổ việc](../VIEC-CLAUDE.md).
- **Vô Ảnh** · Chốt hướng nâng bằng cơ chế: tàng hình có lựa chọn (bỏ lượt giữ tàng hình, đánh thường khi tàng hình giảm hồi chiêu). Chưa cài. Mở [sổ việc của Claude](../VIEC-CLAUDE.md).
- **Đo bộ chiêu** · Thêm bot tự tìm nước đi (`tools/budget/search`). Giá trị bộ chiêu quy ra điểm: VA ~30–35, LT ~77, HL trên 100; giá trị HL chủ yếu là giữ đồng đội sống. Chốt nguyên tắc đo theo cống hiến cho cả run. [Kết quả](do-luong/BO-CHIEU.md).
- **Quy ước lượt và Khiên có hạn** · "N lượt" mặc định tính theo lượt của đơn vị nhận hiệu ứng. Khiên mất sau N lượt người nhận, N tùy chiêu. Mở thêm: thước đo bộ chiêu, cân lại Chiến Khôi. [Sổ chốt](QUYET-DINH.md).
- **Tốc mốc 5** · Mọi đơn vị, cả quái, chỉ trả điểm cho phần Tốc chênh so với 5; điểm dư tạm đẩy sang Máu hoặc Công. Giá mỗi Tốc chênh còn mở. [Sổ chốt](QUYET-DINH.md).
- **Sổ việc Codex** · Mở [VIEC-CODEX.md](../VIEC-CODEX.md), mục đầu: hiện rõ mục tiêu quái khi bị Khiêu khích kéo.
- **v1.1.0 (66) · Thang ×10 trong code** · Máu, Công, Khiên, sát thương và số cộng thẳng nhân 10; Tốc, %, lượt, trống giữ nguyên. Chiến Ý trần 150. Run cũ tự chuyển thang. Bot: đội đeo đồ thắng nhiều hơn (98 → 118 / 300) vì hồi máu không còn mất phần lẻ; để chỉnh khi chuẩn hóa chỉ số. [Chi tiết](nhap/NHAN-10.md#kết-quả-trong-code-v110).
- **Thang số ×10** · Chốt nhân ×10 Máu, Công, Khiên, sát thương để giữ các cơ chế theo %; Tốc giữ nguyên. Trước đó cùng ngày đã cân nhắc giữ số nhỏ nguyên rồi bỏ, vì cộng thẳng làm gãy việc chiêu tăng theo Công. [Phương án](nhap/NHAN-10.md).

### 2026-12-20
- **Dọn tài liệu** · Tách DESIGN.md thành tổng quan và sáu file chủ đề trong `thiet-ke/`, gắn nhãn [Chốt] / [Thử] / [Mở]. Phần lỗi thời chuyển vào `luu-tru/` (kèm bản chụp DESIGN.md cũ), bản nháp chờ duyệt vào `nhap/`, đo cân bằng vào `do-luong/`. Thêm [README](README.md) làm mục lục. Bãi đỗ gộp thành một bảng.
- **Trang bị 18/12** · Ghi đầy đủ ba loại vật phẩm, luật ô đồ, sáu trang bị chung, Hoán Cốt Đan và các chỉnh sửa 19/12 vào [Vật phẩm](thiet-ke/VAT-PHAM.md).
- **Gộp code** · main lên v1.0.2 kèm công cụ đo `tools/budget` (PR #9, #10). Đóng PR #1–#8, #11, #12.
- **Phân làn mới** · Claude xây code game, bàn cơ chế, đo cân bằng, build APK. Codex lo asset và kiểm chéo một chiều code của Claude; cùng bàn cơ chế khi gặp tình huống khó hoặc cần thêm ý kiến. Chủ dự án chốt trong chat. Xem [sổ chốt](QUYET-DINH.md).
- **v1.0.2 (65)** · Bỏ tăng Công theo tầng, chỉ tăng máu quái thường và tinh anh từ 0% tới 30% ở tầng 9. Giữ hai boss, trang bị, kỹ năng và nguồn hồi phục như v1.0.1.
- **v1.0.1 (64)** · Chọn một trong hai món sau trận. Thử giảm 75% trọng số món đã sở hữu, cho cả hai món vừa hiện nghỉ một lần thưởng. Giữ xác suất 8% cho đan trên cả cặp đủ điều kiện. Chưa đổi Lôi Kiếp.
- **Path of Infinity v1.0.0 (63)** · Tên và mốc phiên bản tạm cho bản duyệt, nối tiếp Luân Hồi Đạo 0.103.0. Giữ thư mục, mã gói và khóa lưu.
- **Thử chuẩn hóa** · [Công nguyên, công thức chung và bảng so sánh](thiet-ke/CHIEN-DAU.md#2-công-thức-sát-thương-và-làm-tròn-v100-thử). Thử Sĩ khí +1 Công, Huyết Khế +2 Công, Thị Huyết +2 Công mỗi lượt. Giữ Kim Lôi Giáp và Ấn Kim để đánh giá riêng.
- **Bảo Giám** · Đã áp dụng quyết định chỉ giảm 20% khi có ít nhất hai đích hợp lệ. Mỗi đợt chia giữ đủ tổng sát thương đã làm tròn trước Khiên.

### 2026-12-19
- **0.103.0 · Giữ ngân sách** — Chuyển 10% điểm Công đã giảm của bốn quái thường và hai tinh anh sang Máu trước thưởng tộc và tăng tầng. Giữ nguyên boss.
- **0.103.0 · 15 vật phẩm** — Thêm Sa Lậu, Đăng, Lệnh và Sinh Tử Chiến Thư vào vòng rơi. Các thông số thử và quyết đấu xem [DESIGN](thiet-ke/VAT-PHAM.md#7-trang-bị-kích-hoạt-thử-01030). Giữ Mãnh Sư 7 Khiên cho Huyết Luyện, 6 cho tướng khác.
- **Review Claude · PR #6** — Sửa thời điểm giải cứu và tính trang bị ở tia đầu lượt, trống khi hạ mồi, sát thương kết liễu, Giáp và Thương khi bị nuốt. Tiềm Long chỉ thêm một lượt. Tia lan của Ấn Lôi do đồng đội dùng vẫn cấp trống hoặc kích Lôi Thú.
- **0.102.1 · Huyết Luyện** — Hút máu cơ bản 25%, sau thưởng Quỷ là 30%. Toái Cốt chỉ đánh một địch ở mọi mức Chiến Ý. Giữ luật Bảo Giám, Ấn Lôi và Chiến Khôi.
- **0.102.1 · Quái thường và tinh anh** — Thử giảm 10% sát thương gốc, giữ máu, tốc, tăng trưởng theo tầng và thông số boss. Giữ nguyên Lôi Kiếp, Lôi Thú và cách rơi 11 món để đánh giá riêng.
- **[0.102.0 · Dưỡng thương](thiet-ke/CHIEN-DAU.md#8-dưỡng-thương-thử-01020)** — Đổi quân số lấy hồi phục. Một tướng nghỉ trọn trận, khi đội thắng trở lại với 70% máu tối đa sau trang bị, làm tròn gần nhất và giữ tài nguyên cá nhân. Không hồi sinh tướng đã gục.
- **0.101.1 · Huyết Quỷ Chiến Khôi** — Giới hạn Khiên từ hồi dư ở 100% máu tối đa hiện tại trong trận và qua trận. Hoán Cốt giảm còn 12 máu thì giữ tối đa 12 Khiên từ mũ. Vô Ảnh và Lục Thiểm giữ nguyên chỉ số.
- **0.101.0 · Lôi Thú** — Lôi Kiếp chủ động và Chưởng Tâm Lôi cùng dùng trống. Thử Kim Lôi Thần Khí hai dạng, Âm Dương Lôi Hoàn, Lôi Thú Di Cổ, Huyết Quỷ Chiến Khôi và Huyết Quỷ Cổ Thư. Có trận thử trong Cài đặt. Chân thân bỏ sáu trống trên lưng, bộ đếm vẫn hiện trên giao diện.
- **[Âm Dương Lôi Hoàn](thiet-ke/VAT-PHAM.md#lục-thiểm)** — Đổi độ bền Khiên lấy tốc độ tích trống. Tạm tính mỗi lần Thương kích hoạt hao 25% Khiên ban đầu, hai lần hao một nửa.
- **[Kim Lôi Thần Khí](thiet-ke/NHAN-VAT.md)** — Chốt giới hạn riêng cho Giáp và Thương, mỗi hiệu ứng kích hoạt tối đa một lần mỗi lượt, kể cả đòn nhiều nhát và phản ứng dây chuyền.
- **[Lôi Thú Di Cổ](thiet-ke/VAT-PHAM.md#lục-thiểm)** — Gác hướng đấu sĩ, thử hướng cường hóa đòn đánh thường thành nhiều tia sét khi đủ 6 trống. Số tia, hệ số và cách tiêu trống còn đang bàn.
- **[Lôi Thú Di Cổ](thiet-ke/VAT-PHAM.md#lục-thiểm)** — Đổi hướng chân thân Lục Thiểm sang đấu sĩ nhiều máu, đánh diện rộng. Đang bàn cách giữ trống để phòng thủ và xả trống để tấn công.
- **[Custom](BAI-DO.md)** — Ghi ý tưởng thử các tổ hợp hiếm trong chế độ tùy chỉnh sau này, tách kết quả khỏi tiến trình chính.
- **[Trang bị riêng Lục Thiểm](thiet-ke/VAT-PHAM.md#lục-thiểm)** — Giữ ý tưởng Âm Dương Lôi Hoàn để cân chỉnh. Đang tìm món thứ hai đổi hẳn cách chơi.
- **[Kim Lôi Thần Khí](thiet-ke/NHAN-VAT.md)** — Chốt tên chiêu 1 của Lục Thiểm. Chọn đồng minh dùng Kim Lôi Giáp, chọn địch dùng Kim Lôi Thương. Đánh thường giữ mức 1 trống.
- **[Lôi Kiếp chủ động](thiet-ke/NHAN-VAT.md)** — Nút riêng khi đủ 6 trống, dùng mất lượt. Sáu nhịp đánh toàn bộ địch, mỗi nhịp 30% sát thương cơ bản trên mỗi địch. Đang chọn hình ảnh sét.
- **Lục Thiểm** — Bàn hướng dùng mục tiêu chính gần nhất để điều khiển Lôi Kiếp ngay trong bộ kỹ năng gốc. Đề xuất chia lại sát thương và thêm hiệu ứng cho Chưởng Tâm Lôi khi đánh tiếp cùng đích. Chưa chốt.
- **Lục Thiểm** — Ghi nhận khó đọc sát thương Lôi Kiếp và khó điều hướng. Đang bàn hiển thị số cộng dồn từng mục tiêu và trang bị Dẫn Lôi Châm, chưa thay đổi gameplay.
- **[Huyết Quỷ Cổ Thư](thiet-ke/VAT-PHAM.md#huyết-luyện)** — Chốt tên bí kíp riêng của Huyết Luyện. Chọn [lời dẫn](nhap/MO-TA-TRANG-BI.md) về niềm tin của Quỷ tộc thời thượng cổ rằng muốn sống lâu hơn phải đoạt lấy sinh mệnh của kẻ khác.
- **[Trang bị riêng Huyết Luyện](thiet-ke/VAT-PHAM.md#huyết-luyện)** — Ghi nháp Chiến Khôi chuyển hồi dư thành giáp giữ qua trận và bí kíp bỏ thế Thủ để tăng hút máu, mở đòn 200% sau đánh thường. Chờ duyệt luật chi tiết và thử cân bằng.
- **[Đồng Quy Ấn](nhap/VAT-PHAM-KHIEU-CHIEN.md)** — Gác bản cũ. Đề xuất bảo vệ một đồng đội khi địch tung đòn kết liễu, chưa chốt.
- **[Huyết Sát Kỳ](BAI-DO.md#huyết-sát-kỳ)** — Trận pháp máu quá mạnh cho vật phẩm. Lưu bốn hướng cho boss về sau, chưa chốt hiệu ứng.
- **[Phá Quân Kỳ](nhap/VAT-PHAM-KHIEU-CHIEN.md)** — Bàn hướng trận pháp hình thành mỗi khi có người mất máu. Giữ các phương án cũ để so sánh.
- **[Vật phẩm khiêu chiến](nhap/VAT-PHAM-KHIEU-CHIEN.md)** — Gác Đoạt Hồn Linh vì liên kết rườm rà và thời gian chờ dài. Chuyển sang Phá Quân Kỳ.
- **[Chiến Thư](nhap/VAT-PHAM-KHIEU-CHIEN.md)** — Cho phép khiêu chiến cả miniboss và boss cuối Act, kể cả khi boss đứng một mình.
- **[Chiến Thư](nhap/VAT-PHAM-KHIEU-CHIEN.md)** — Chốt vật phẩm tiêu hao. Mỗi cuộc quyết đấu dùng hết một phong thư, dù thắng hay thua. Có thư khác thì được cử lại cùng đấu sĩ.
- **Thư khiêu chiến** — Mỗi bên chọn kín một đấu sĩ. AI xét cơ hội thắng mà không biết người chơi chọn ai. Tốc cao ra đòn trước, người thua chết. Phe thắng có thưởng, đang cân nhắc [Sĩ khí](nhap/VAT-PHAM-KHIEU-CHIEN.md).
- **Vật phẩm khiêu chiến** — Lưu [năm ý tưởng](nhap/VAT-PHAM-KHIEU-CHIEN.md). Bàn món đầu theo hướng thư khiêu chiến buộc vào mũi tên, điều kiện thắng dễ hiểu.
- **Tiên Phong Lệnh** — Tạm chốt hồi 2, 4, 6, 8… lượt theo số lần dùng trong trận. Sang trận mới đặt lại số lần dùng, giữ thời gian hồi còn lại. Hình tượng lệnh bài cổ xưa có hoa văn chạm khắc. Cân bằng sau.
- **Tiên Phong Lệnh** — Đổi tên Nhượng Tiên Phù, dùng hình lệnh bài. Người nhường được tính là Bỏ lượt. Đưa lượt đang chờ của người nhận lên đầu, xóa mốc cũ và giữ thứ tự mới. Lượt kế tính theo Tốc từ thời điểm hành động mới.
- **Nhượng Tiên Phù** — Phương án A ban đầu, đã được thay thế bằng quy tắc Tiên Phong Lệnh ở trên. Tốn hành động của người nhường, đồng đội hành động ngay và giữ lượt gốc. Cho phép nhiều người nhường cùng một chủ lực. Các chi tiết còn lại chờ duyệt.
- **Sinh Mệnh Đăng** — Đổi tên Hoãn Tử Đăng. Đèn đốt sinh mệnh của người đeo. Lưu [mô tả nháp](nhap/MO-TA-TRANG-BI.md) để duyệt cùng đợt.
- **Quy Nhất Châu** — Tạm cất vào [Bãi đỗ](BAI-DO.md) đến khi có thêm tướng. Giữ cả ba hướng thiết kế để duyệt sau.
- **Mô tả trang bị** — Đặt lời dẫn thần bí trước tác dụng, bỏ tên riêng của thao tác kích hoạt. Lưu [năm bản nháp](nhap/MO-TA-TRANG-BI.md) để duyệt lại cùng đợt.

### 2026-12-18
- **0.100.0 · Hành trang trong run** — Ghép sáu trang bị và Hoán Cốt Đan vào thưởng trận, bản đồ, Nghỉ chân, lưu run, chiến đấu và dự báo. Dùng thang số hiện tại. Xem thông số thử trong DESIGN.
- **Hành trang · bản mẫu riêng** — Các nhẫn lấy chung mốc từ đơn vị sống chậm nhất không đeo nhẫn. Mặt sư tử chạm nổi thấp sát thân hộ uyển. [Đánh giá và hướng dẫn](luu-tru/vat-pham-mau/README.md).
- **0.99.9 · Khóa ngang** — Giữ sensorLandscape cho APK. Bỏ bố cục dọc trên web, chỉ hiện lời nhắc xoay ngang khi màn hình dọc. Kiểm tra xoay giữa lúc xem trước đòn đánh.
- **0.99.8 · Giao diện** — Làm rõ lượt, chiêu chọn, hồi chiêu và dự báo máu. Dùng biểu tượng nét cho Vô Ảnh. Chỉnh bản đồ, cụm Đội hình, trang chủ và cài đặt. Giữ nguyên cơ chế và vật phẩm.
- **0.99.7 · Giao diện chiến đấu** — Thay tên hành vi trên đầu quái bằng biểu tượng chạm được. Bảng chi tiết tách hành vi, hiệu ứng và kỹ năng, đọc được cả dự báo. Điều chỉnh sân và nút theo tỷ lệ màn hình, thêm bố cục dọc trên web. Giữ nguyên luật chiến đấu.
- **0.99.6 · Toái Cốt** — Đủ 15 Chiến Ý, mục tiêu chính nhận toàn bộ sát thương, mỗi địch khác nhận 50%. Giữ luật áp Ấn, hút máu và phản ứng sau đòn.
- **0.99.6 · Địa Hỏa Long** — Chuyển 1 sát thương và 1 Tốc thành 12 máu, được 221 HP, 7 sát thương, 6 Tốc. Điều Tiết tính riêng đòn thường và Trảo khi chọn thêm mục tiêu cho Cuồng Triều. Ghi từng lượt rồng vào nhật ký trận.

### 2026-12-17
- **0.99.5 · Kế thừa trạng thái** — Giữ hồi chiêu, Chiến Ý, trống Lôi Kiếp, Tập Kích do hạ địch và Ấn sau khi thắng. Xem ở Đội hình trên bản đồ. Bỏ lượt vẫn tính hồi chiêu và hiệu ứng cuối lượt. Vẽ lại Ma Vũ Điểu với hai dáng dưới đất và trong sương.
- **0.99.4 · Khiên và Chiến Ý** — Khi ở thế Thủ, Huyết Luyện tích 1 Chiến Ý mỗi điểm sát thương nhận vào, kể cả phần Khiên đỡ. Tính cả Thiêu Đốt và sát thương lan. Nhận Khiên đơn thuần không cộng điểm. Giữ nguyên thế Công và trần 15.
- **0.99.3 · Huyết Luyện** — Tăng Chiến Ý trong thế Công từ 0,5 lên 1 điểm mỗi sát thương gây ra sau Khiên để khuyến khích tấn công. Ba đòn thường gây 6 sát thương mỗi đòn tích lần lượt 6, 12 rồi 15 điểm. Giữ nguyên thế Thủ và quy tắc Toái Cốt không tự tích điểm.
- **0.99.2 · Điều Tiết của Địa Hỏa Long** — Giảm sát thương cơ bản từ 10 xuống 8, chuyển 14 điểm sang máu từ 195 lên 209. Giữ Tốc 7 và ngân sách 300 điểm. Trảo gây 14, Cuồng Triều gây 7 mỗi tướng trước nổ lửa, đánh thường gây 9. Đã kiểm tra đổi mục tiêu sau khi uống thuốc, ẩn thân và khiêu khích.
- **0.99.1 · Đòn cận chiến và diện rộng** — Thêm tiếng chém, vệt kiếm đổi chiều cho Vô Ảnh, tiếng đấm trầm và sóng xung kích cho Huyết Luyện. Thạch Tâm giậm đất một lần, Mê Vụ Phong Linh quét gió một lần. Mỗi đợt tính sát thương cho mọi mục tiêu trước khi phản đòn. Giữ số nhịp riêng của Đoạt Mệnh, Long Quyển Phong và Lôi Kiếp. Sửa lỗi đứng trận khi Liệp Khuyển hồi Vụ Ảnh.
- **0.99 · Tiếng sấm** — Thay tiếng sét điện tử của Lục Thiểm bằng các đoạn thu sấm thật, phối riêng cho lúc tụ lực, Chưởng Tâm Lôi và sáu tia Lôi Kiếp. Tăng lực ở tia đầu và tia cuối, giữ nhịp chiêu và sát thương của bản 0.98.
- **0.98 · Lôi Kiếp và âm thanh** — Giữ tự kích 6 tia, tăng hệ số tia chính từ 60% lên 75% khi còn 2 địch và 90% khi chỉ còn 1. Tính lại trước từng tia. Hiện sét lan đồng thời, gộp số máu và Khiên thực mất. Thêm âm thanh chiến đấu và điều chỉnh âm lượng. Đo trên Chromium với ba địch, chuỗi mất khoảng 0,94 giây ở 1×, 0,48 giây ở 2× và 0,39 giây ở 3×. Chưa đo trên Android.
- **0.97 · Huyết Luyện** — Sửa hiển thị Chiến Ý khi nhiều hiệu ứng và khi xem trước Toái Cốt. Giữ luật tích điểm sau Khiên. Kiểm chứng ở thế Thủ, đòn 4 sát thương trừ 4 máu cho 4 điểm, Khiên đỡ 2 cho 2 điểm, đỡ hết cho 0. Bom Khói vẫn tắt mặc định, đang tìm vật phẩm chủ động phối hợp sâu hơn với đội hình.
- **0.96 · Vật phẩm chủ động** — Chốt lượt ai người đó tự uống thuốc, tốn lượt. Thử 2 bình hồi 40% dùng chung. Bom Khói là phương án thử tùy chọn, tắt mặc định. Chưa chỉnh boss.
- **0.96 · Kiểm tra Địa Hỏa Long** — Mô phỏng 300 bản đồ ưu tiên nghỉ, ép trận tầng 5 gặp boss. Bot đưa đủ 3 tướng đến trận 272 lần khi không uống và 296 lần khi cho hai tướng ít máu tự uống ở ngưỡng 57% trở xuống nếu không có Tập Kích. Bot không thắng với lối đánh đó. Kiểm thử riêng một chuỗi từ đầy máu, Lục Thiểm uống sau Trảo đầu và ném Bom Khói trước Cuồng Triều thứ hai. Đội thắng, còn 24/5/1 HP và 1 bình. Xem chuỗi thao tác trong tests/preview.test.cjs.
- **0.95 · Giao diện** — Chia Cài đặt, Thử nghiệm, Hành trình, Báo cáo. Dùng xác nhận trong game, tách chú thích bản đồ và thanh máu, thêm đấu thử Ma Vũ Điểu độc lập với run.
- **0.95 · Tầng 10** — Ma Vũ Điểu, 405 HP, 10 sát thương, 5 Tốc, Không Kích 20, Khiên đầu trận 20. Hai trụ hữu hạn từ lần bay thứ hai, giải đúng chặn đòn và làm Choáng 1 lượt. Thử bot với đội đầy máu, dùng lời giải kiểm chứng qua cả hai trụ, thắng sau 64 lượt hành động, còn Huyết Luyện 8 HP. Bot đánh thường thua sau 26 lượt. Chưa chốt cân bằng.
- **Tên boss cuối Act 1** — Dùng Ma Vũ Điểu trong bản thiết kế.
- **Boss chim Act 1** — Chốt tạo hình chim săn mồi lông đen bóng, đòn đơn nhắm tỷ lệ máu thấp nhất, Không Kích, Phong Nhận và Long Quyển Phong. Địa hình hữu hạn, cân nhắc thưởng Choáng 1 lượt khi chắn bằng đá. Nguồn gốc sương vẫn là bí ẩn sau Act 1.
- **Boss chim Act 1 (thiết kế)** — Mọi đề vật chắn phải có cách giải không dùng Ấn. Cho phép dùng Ấn. Ghi nhận đề xuất săn mục tiêu thấp % máu, bổ nhào mỗi 4 lượt từ lượt đầu, Phong Nhận và Phong Quyển. Sát thương bổ nhào chưa chốt.
- **Cột đá cuối Act 1 (thiết kế)** — Chốt cách A. Mô phỏng chuỗi hành động thực tế của đội, gồm cả kỹ năng, Ấn và hiệu ứng liên quan, để sinh khoảng sát thương có lời giải trước cú bổ nhào.
- **Viện trợ giữa các Act (thiết kế)** — Mỗi run một Act. Từ 50% Act sau có thể mượn một tướng đã lưu cho một trận. Tướng gục vẫn giữ nguyên trong bản lưu. Chưa chốt số lần mượn.
- **0.94 · Hành vi** — Lính và tinh anh bốc một trong bốn hành vi theo trọng số loài, lưu theo trận. Chiến Thuật có hai nhánh riêng cho hai boss. Xem mục thử nghiệm 0.94 trong DESIGN.md.
- **0.94 · Tầng 5** — Thêm nhánh Địa Hỏa Long, ảnh và ba icon, thử vòng Trảo → Cuồng Triều → đánh thường.
- **0.94 · Tầng 10** — Thử nuốt, giải cứu, phản sát thương và Hắc Vụ. Boss dùng đánh thường ngoài nội tại. Hai chiêu chủ động và tạo hình vẫn chờ duyệt.

### 2026-12-16
- **Sau 0.93 · Chỉ thiết kế.** Boss cuối 500 điểm stat, nuốt lượt 2 rồi mỗi 4 lượt. Phá Khiên 20% HP trong 3 lượt phản 150% Khiên ban đầu. Chỉ tiêu hóa thành công mới tạo Hắc Vụ. Tiếp tục bàn hai chiêu, chưa chốt.
- **Infernal Drake** · Thử 195/10/7, Điều Tiết, kích nổ rồi áp lại đúng số tầng đang có. Đã chốt tên và có bộ ảnh. Xem GAME-DESIGN-ACT-1.md.
- **0.93 · Bốn hành vi phổ thông đang thử.** Kết Liễu theo tỷ lệ HP, Quấy Rối theo lượt kế, Trả Đũa cho bản thân, Báo Thù cho đồng đội. Chủ dự án chưa chốt hai hành vi đặc biệt. Chưa thay đội hình, thêm quái hoặc ngẫu nhiên hóa. Xem mục Chọn mục tiêu trong DESIGN.md và BAN-GIAO-0.93.md để biết trường hợp biên và kết quả thử.
- **0.92 (thử nghiệm)** · Sáu hành vi chọn mục tiêu, mỗi quái một hành vi. Hiện tiêu chí cùng ý định trên thanh máu, xem trước đổi đích khi chọn chiêu. Nút Mục tiêu mở bảng tra trong trận. Chỉnh khoảng cách hiển thị cho nhóm 3–4 địch, giữ nguyên thứ tự ô để phân định khi hòa.
- **0.91** · Huyết Chiến hút 50% tổng máu thực mất, sau thưởng Quỷ tộc là 60%. Toái Cốt gây 100% sát thương cơ bản + 2 × Chiến Ý. Đủ 15 điểm, một đòn trúng toàn bộ địch cùng lúc. Giữ hệ số thế Công ×1,5 cho tổng sát thương. Không đổi nhịp và chỉ số các tướng khác.
- **0.90 (thử nghiệm)** · 7 điểm cho 1 sát thương cơ bản, lính 100 điểm, trận thường 3v3. Giữ cơ chế và kỹ năng. Bot mở Sát Cơ lên mục tiêu nhiều máu nhất, Huyết Luyện ưu tiên Thủ, Lục Thiểm ưu tiên Chưởng Tâm Lôi, không dùng Ấn. Thử đủ 4 tổ hợp mỗi tầng, đầy máu đầu trận. Lượt đội mình/quái trung bình ở tầng 1 là 12,5/6,75, tầng 5 là 16/8,5 và tầng 9 là 17,5/9,25. Chưa chốt cân bằng toàn run.
- **0.89 (nhánh thử)** · HUD gọn, Ấn tách nhẹ bên trái kỹ năng. Chọn đích để xem trước và chạm lại để tung chiêu. Bảng trạng thái 4 biểu tượng +N, chạm xem chi tiết và kỹ năng. Tên tạm Sơ Hở, đổi Khiên Lôi thành Lôi Giáp. Chỉ hiện ☠ khi kích hoạt kết liễu. Chưởng Tâm Lôi nảy theo tỷ lệ máu, máu tuyệt đối, rồi ngẫu nhiên cố định trong lượt. Giữ sát thương gốc qua phản ứng và không để Sát Cơ tiêu Ấn.
- **Bản 0.88:** Lôi Kiếp: 6 tia, tia chính vào con nhiều % máu nhất 60%, lan 2 con kế tiếp 50% (thay 6 đợt × 40% toàn bộ, quét sạch bãi ở lượt 2). Bot: nổ sớm lúc còn 4 quái giết trung bình 2,8 con, chưa lần nào quét sạch. Giữ nguyên cách tích trống (chủ dự án không đổi).
- **Bản 0.87:** báo cáo lỗi ghi thêm vị trí và độ lệch hoạt ảnh của từng đơn vị, để bắt lỗi "con bọ kẹt vị trí" (bot chạy 6 trận tốc độ thật chưa tái hiện được).
- **Chốt xong đội 3 tướng** (Huyết Luyện, Vô Ảnh, Lục Thiểm). Bước 1 trong thứ tự việc hoàn thành.
- **Bản 0.86:** Toái Cốt chỉ còn một mốc: đủ 15 Chiến Ý thì đấm diện rộng; Chiến Ý trần 15. Mốc vỡ giáp và Truyền Huyết cất sang BAI-DO làm ý tưởng item. Tên Huyết Luyện trong game.
- Chốt tên Việt: **Huyết Luyện** (bỏ chữ "Quỷ"). Đủ tên cả đội: Huyết Luyện / Rudhira, Vô Ảnh / Nihan, Lục Thiểm / Rokusen.
- Quy tắc tên Anh đa ngôn ngữ: mỗi nhân vật một gốc ngôn ngữ/văn hoá.
- Tên tiếng Anh Huyết Luyện: **Rudhira** (Phạn, "máu"); chiêu 1 tiếng Anh: **Rudhira Fistwork**.
- **Bản 0.85:** Huyết Luyện làm lại: nội tại **Huyết Chiến / Blood War**; chiêu 1 **Huyết Quỷ Quyền Thức / Fistwork** (thế Công ×1,5, thế Thủ khiêu khích, cả hai tích **Chiến Ý**, bỏ phản đòn); **Toái Cốt** hồi 3, xả Chiến Ý theo mốc 10/20/30. Bot: ~0,7 Toái Cốt/trận, thường ở mốc 10–22.

### 2026-12-15
- **Bản 0.84:** Lôi Kiếp diện rộng + tự gõ trống; chí mạng Vô Ảnh ×2 → ×1,5. Nguyên tắc nhắc lại: cơ chế > con số, game là tổ hợp.
- Lôi Kiếp: đầu mỗi lượt Lục Thiểm tự gõ 1 trống. Bot đo: ~1 lần nổ/trận, nhưng thường nổ khi chỉ còn 1–2 quái (tổng 24–37) vì Vô Ảnh dọn quá nhanh.
- Lôi Kiếp đổi thành diện rộng: 6 đợt sét lên toàn bộ địch, mỗi đợt 40% (thay 6 tia 35% ngẫu nhiên). Bot đo: trung bình chỉ nổ 0,12 lần/trận vì tích trống chậm.
- **Bản 0.83:** Sát Cơ đổi: không gây sát thương, hồi 3, đánh dấu con mồi đến hết lượt kế của Vô Ảnh và cho Vô Ảnh ẩn mình (tàng hình + chí mạng lượt kế). Lý do: bản cũ mâu thuẫn, không nối được combo. Bot đo: combo Đoạt Mệnh ~80 sát thương, hạ thẳng tinh anh.
- **Bản 0.82:** Vô Ảnh giữ tàng hình đến khi ra đòn hoặc hết lượt (trước: mất ngay đầu lượt); Lôi Kiếp không giáng khi đã hết quái (giữ trống).
- Dừng làm asset mới (biểu tượng Vô Ảnh, Huyết Luyện, kiếm đánh thường) tới đợt vẽ lại đồng bộ; tạm dùng emoji.
- **Bản 0.81:** Vô Ảnh thay Hắc Hổ Blight trong đội (18/10,8/8; Tập Kích, Sát Cơ, Đoạt Mệnh); ảnh sói trắng tạm; bot đánh Vô Ảnh.
- Mỹ thuật: ảnh nhân vật hiện tại là **ảnh tạm**, không mài từng ảnh; khi bộ chương 1 chốt gameplay thì vẽ lại đồng bộ cả bộ một đợt. Lý do: ảnh AI gen rải rác lệch tông dần.
- Vô Ảnh: cho phép chuỗi giết (giết trong lượt tàng hình thì tàng hình tiếp); nerf sau nếu cần.
- Chiêu Vô Ảnh: **Tập Kích / Ambush** (nội tại), **Sát Cơ / Murder Mark**, **Đoạt Mệnh / Kill Secured**. Tàng hình chỉ kéo dài đến lượt kế của nó, đến lượt là mất, dù ra đòn hay không.
- Tên tiếng Anh của Vô Ảnh: **Nihan** (Ba Tư, "ẩn giấu"). Đã loại Mukage (quá Nhật), Wuying (phiên âm xấu), và các tên ghép với veil.
- **Bỏ danh hiệu:** mỗi nhân vật một tên Việt + một tên Anh. Lục Thiểm / Rokusen; sói trắng tên Vô Ảnh.
- Sát thủ đặt tên **Bạch Lang Vô Ảnh** (gọi tắt Vô Ảnh); chỉ số máu giấy 18 / 10,8 / 8.
- Sát thủ: kết liễu dưới 10%; khi tàng hình cả 2 nhát Kill Secured đều chí mạng; điểm yếu máu giấy; hình tượng **sói trắng**.
- **Làm lại sát thủ** (thay Hắc Hổ Blight): lối chơi trực diện. Nội tại: hạ gục thì tàng hình, đánh từ tàng hình chí mạng ×2 nhát đầu. Chiêu 1 đánh dấu con mồi (100%, chỉ nó +50% lên con mồi tới lượt kế). Chiêu 2 Kill Secured (2×125%, kết liễu dưới 15%). Bỏ Thối rữa. Hổ để dành cho nhân vật khác; con vật mới chưa chốt.
- Tên tiếng Anh: **Path of Infinity**.
- **Bản 0.80 · Đổi tên game: Luân Hồi Đạo** (thay tên tạm Trận Thử). Giữ thư mục và mã gói cũ.
- **Bản 0.79:** màn hình chính (Tiếp tục / Run mới / Cài đặt / Thoát), nút Về menu chính; sửa lỗi tắt app giữa trận bị bỏ qua trận đó (giờ đánh lại từ đầu). Bot thử: lần này vượt đủ 10 tầng.
- **Bản 0.78:** run thử 10 trận có bản đồ rẽ nhánh (DESIGN mục 2), máu giữ giữa trận, nghỉ chân hồi 40%, quái +5%/tầng, tự lưu; menu Cài đặt (tốc độ, rung, mục thử nghiệm); nhật ký + Xuất báo cáo (APK có cầu nối chép/chia sẻ); biểu tượng chiêu bằng ảnh; nền vẽ tay; sửa lỗi phông chữ không tải từ 0.77 (đường dẫn sai trong fonts.css). Thử bot: đội smart không phần thưởng gục ở tầng 6.
- Chốt run thử tối giản (bắt đầu sớm một phần Giai đoạn 2 để có bối cảnh cân bằng).
- Lắp nền vẽ tay quan đạo cổ làm nền trận tạm (`bg1.jpg`, gốc `art/bg_quandao.png`); thiếu ảnh thì về nền vẽ bằng code.
- Chốt nền trận chương 1: quan đạo cổ bỏ hoang trong rừng sương.
- Chốt bộ biểu tượng Lục Thiểm (`art/icons_lucthiem.png`): Lôi Kiếp, Thủ Hộ (pháp tướng sét), Chưởng Tâm Lôi; đã lắp ag/pl vào nút, Lôi Kiếp lưu sẵn `icons/lucthiem_lk.png`.
- Bản gen 3: chốt Lôi Kiếp và Chưởng Tâm Lôi. Thủ Hộ đổi thành pháp tướng sét: người nhỏ, giáp sét to gấp 2–3 lần bao quanh.
- Biểu tượng Lục Thiểm bản gen 2 chưa đạt: Thủ Hộ chốt hướng khung giáp sét hở trên bóng người mờ; Chưởng Tâm Lôi chốt góc chéo ba phần tư.
- Biểu tượng Lục Thiểm bản gen 1: giữ Lôi Kiếp; sửa Thủ Hộ (bóng người mơ hồ, sét tạo hình giáp) và Chưởng Tâm Lôi (phóng chưởng).
- Thay tranh Lục Thiểm: bản mới (GPT) sửa tay thành đủ 6 trống, 3 mỗi bên (`art/rokusen.png`, sprite `rokusen.png`).
- Chốt bộ biểu tượng chiêu bản 2 (DESIGN §6b): màu theo tướng, hình dáng khác nhau trong cùng tướng, Đánh thường dùng chung cây kiếm nhỏ; prompt gen từng lượt trong PROMPTS.md.

### 2026-12-14
- Nút chiêu dùng ảnh biểu tượng (icons/<tướng>_<chiêu>.png), thiếu ảnh thì về emoji. Icon Đánh thường Huyết Luyện trùng Toái Cốt → chờ vẽ lại (bốn tay đấm liên hoàn). Thêm prompt nền trận + bộ khung UI.
- Chốt chỉ số Huyết Luyện 40/6/6 (trong thế đánh 3, Toái Cốt 12). Bắt đầu làm lại giao diện màn chiến đấu cho ra chất game.
- Chủ dự án thấy game dễ vì Tử Nhận quá mạnh (dồn sát thương giết trước khi địch kịp đánh). Số đo bot: Lục Thiểm chiếm ~50% tổng sát thương, Tử Nhận ~30% nhưng nhiều lượt nhất và combo Sát Cơ → Tất Sát ~36–40 vào 1 mục tiêu. Chưa chốt cách sửa (đề xuất: Sát Cơ chỉ ×2 đòn đầu). Có thể do quái còn yếu hoặc chưa có bối cảnh run; cân bằng lại khi có run. Huyết Luyện sát thương quá thấp.
- Chốt ảnh tướng 3 (khoanh tay / hạ tấn, cùng bộ), chỉ số nháp 45/5/6. Đủ đội 3 tướng: trận lính tăng lên 5 con, tinh anh kèm 3 lính (tự chỉnh theo bot). Tiếp theo: UI/UX.
- Chốt bản gọn tướng 3 (chủ dự án đặt): Bất Hoại thành thế bật/tắt (đổi thế 1 lần/lượt không mất lượt; trong thế khiêu khích, phản 50%, đánh thường 50%); Toái Cốt thành đòn 200% chỉ dùng ngoài thế, hồi 2. Đổi tên hai chiêu cho nhau. Bỏ luật khoá thế.
- Chốt tên chiêu 2 tướng 3: Bất Hoại (khiêu khích kèm khiên); đi cặp với Toái Cốt (mày gãy xương, tao không vỡ).
- Chốt tên chiêu tướng 3: nội tại Chiến Huyết (chủ dự án đặt), chiêu 1 Toái Cốt (thế thủ cứng đối cứng). Tên tướng tạm Huyết Luyện Quỷ.
- Chốt hình tượng tướng 3: quỷ võ sư Tu La bốn tay, 2 ảnh (thế thường / thế phản đòn), phản đòn có hoạt ảnh. Bỏ ý chuông đồng. Viết prompt 2 ảnh.
- Chốt bộ chiêu tướng 3 (chủ dự án đặt): Quỷ tộc, đấu sĩ kéo đòn. Nội tại hút máu 20%; Thế phản đòn (hồi 4, phản 50% đến hết lượt thứ 2 tiếp theo, vẫn hành động bình thường); Khiêu khích kèm khiên 2 lượt.
- Chốt sở trường Quỷ tộc (chủ dự án đặt): mọi máu hồi, hút máu và Khiên con Quỷ nhận vào +20% (nhân lượng). Bỏ đề xuất Oán khí. Chủ dự án không mê Quỷ phòng ngự thuần; bỏ ý cánh cổng (sáo mòn: Naruto, Braum).
- Chốt Quỷ Nha thành Yêu tộc. Chia lại 60 điểm: gốc 15/3/6 → sau Yêu 18/3.6/6 (chỉ Tốc giảm từ 6.8 xuống 6).
- Chốt ảnh Misthound bản 1 (rõ, đồng bộ phong cách); chỉ số gốc 40/5/5 theo thử bot. Làm lại hiệu ứng sét Lục Thiểm vì chủ dự án thấy "cùi" và đánh thường giống Chưởng Tâm Lôi.
- Chốt tên nội tại Misthound: Thị Huyết / Bloodthirst, Vụ Ảnh / Mistveil.
- Chốt tinh anh 2: chó săn yêu **Mê Vụ Liệp Khuyển / Misthound**. Viết prompt ảnh. Tên nội tại đề xuất: Thị Huyết / Bloodthirst, Vụ Ảnh / Mistveil (chờ chốt).
- Chốt tinh anh 2 (chủ dự án đặt): tộc Yêu, máu vừa phải; nội tại 1 sau mỗi lượt +50% sát thương cơ bản cộng dồn; nội tại 2 đòn đầu tiên trúng nó giữa 2 lượt của nó chỉ gây 1 sát thương. Chống đòn to, sợ đòn nhiều nhát. Ý Thanh tẩy theo nhịp vào bãi đỗ.
- Chốt Choáng: giữ luật mất 1 lượt nhưng là hàng hiếm, chỉ chiêu có điều kiện mới gây; không thêm luật kháng chung. Khống chế mới đề xuất (Phong ấn, Ngủ, Mê hoặc, Hoảng sợ, Trói) chưa chốt, mở khi thiết kế chiêu cần. Chuyển sang thiết kế tinh anh 2.
- Chốt: "Linh chỉ nhận nửa Thối rữa" chuyển thành điều khoản trong chiêu Hủ Thực của Tử Nhận, không còn là đặc tính tộc Linh. Bản chất (miễn nhiễm) của Yêu để sau. Tạm hoãn sở trường Quỷ tộc; làm thêm các loại khống chế (CC) trước.
- Chốt tộc: Thú đổi tên thành **Yêu** (chỉ đổi tên); bỏ **Vũ** (giống một nhánh của Yêu); thêm **Quỷ** tộc (sinh từ oán khí, máu là tài nguyên), đặc tính đang bàn. Bản chơi thử đổi chữ ở bản sau.
- Chủ dự án: Nhân tộc để dành cho một nhân vật đặc biệt, không dùng cho tướng hồi máu/đỡ đòn. Chủ dự án thấy Vũ tộc chưa đủ đặc biệt để thành một tộc; đang bàn.
- Giữ nguyên tốc tích trống Lôi Kiếp (hiện nổ ~1 lần/trận, lượt 3–4 của Lục Thiểm), chơi thêm rồi tính. Thứ tự: tướng 3 → thiết kế UX/UI → quái chương 1.
- Tự quyết (chờ chủ dự án duyệt): quái nhắm tướng ít máu nhất còn nhắm được (không tàng hình); trận tinh anh ghép thêm 1 lính khi đội 2 tướng. Hệ quả: quái dồn Lục Thiểm (máu 25), cần tướng 3 đỡ đòn/khiêu khích.
- Chốt tên tiếng Anh: Lôi Kiếp = Thunder Tribulation, Lôi Thần Thủ Hộ = Thunder God's Aegis. Bắt đầu đưa Lục Thiểm vào game kèm hiệu ứng sét.
- Chốt tên tiếng Anh Chưởng Tâm Lôi: Lightning Strike.
- Chốt tên tiếng Việt chiêu Tử Nhận: Hủ Thực (Blighted), Sát Cơ (Hidden Threat), Tất Sát (Clean Cuts). Đổi chữ trong bản chơi thử sang tên Việt.
- Chốt tên tiếng Việt cho Blight: Hắc Hổ Tử Nhận. Đổi quy ước song ngữ: mỗi tướng có tên Hán-Việt (bản Việt) và tên tiếng Anh (bản quốc tế).
- Chốt danh hiệu tướng 2: Lôi Chỉ Lục Thiểm / Rokusen, the Thunderborn. Chủ dự án muốn Blight cũng có tên tiếng Việt.
- Chốt danh hiệu tiếng Anh tướng 2: Rokusen, the Thunderborn (linh tính sinh từ sấm sét trời đất). Hán-Việt còn bàn.
- Đổi tên chiêu 2 của Lục Thiểm: Nhất Thiểm → Chưởng Tâm Lôi.
- Chốt chỉ số Lục Thiểm: Máu 25, Sát thương 9, Tốc 6. Bộ chiêu tướng 2 đã đủ.
- Chốt Lôi Kiếp là nội tại, không bị khoá; đủ 6 tự kích ngay, trong lượt địch thì sau đòn địch. Sửa định nghĩa nội tại: có thể tự kích, nhãn do từng chiêu ghi rõ.
- Chốt Nhất Thiểm: phần nảy = 25% sát thương của đòn chính.
- Chốt tên quốc tế tướng 2: Rokusen (六閃). Thêm mục việc trước phát hành: tra nhãn hiệu các tên.
- Chốt Lôi Thần Thủ Hộ: khiên 20% máu tối đa người nhận, phản 50% sát thương cơ bản Lục Thiểm khi khiên còn.
- Chốt Lôi Kiếp: chỉ 6 tia sét, giật xong đội nhận 1 Ấn Lôi; tia sét không tích tầng, không tính bộ đếm Ấn.
- Chủ dự án đặt khung bộ chiêu Lục Thiểm: nội tại Lôi Kiếp (6 tầng → 6 tia sét 35%), chiêu 1 Lôi Thần Thủ Hộ (khiên phản sét), chiêu 2 Nhất Thiểm (150% + nảy 25%). Tự thêm: 6 tia sét không tích tầng để chặn vòng lặp.
- Chốt Lục Thiểm: tay sát thương diện rộng; đòn đặc trưng 6 nhát sét liên hoàn sau khi tích đủ 6 trống. Tên lấy cảm hứng 'Nhất Thiểm' (Issen), chỉ lấy tinh thần.
- Chốt vai Lục Thiểm: gánh sát thương. Tướng 3 nên là hỗ trợ/đỡ đòn.
- Đặt tên tướng 2: Lục Thiểm (六閃, sáu tia chớp).
- Huỷ tên "Lôi" cho tướng 2 (chủ dự án đùa: "lôi thôi"); tên còn đang bàn.
- Chốt thứ tự: làm đủ 3 tướng thành một đội rồi mới quay lại thiết kế quái.
- Chốt hình tượng tướng 2: Lôi Đồng (tên tạm), tiểu quỷ sấm ngồi trên mây với vòng 6 trống taiko. Viết prompt.
- Bắt đầu tướng 2: Linh tộc, hệ Lôi, sinh vật sấm sét.
- Làm Ấn hệ vào bản 0.73 để dò lỗi sớm. Chi tiết tự quyết: Ấn Thổ tính khiên theo toàn bộ sát thương đòn (kể cả phần khiên địch đỡ), Ấn Mộc hút theo máu thật trừ được; Ấn chỉ cường hoá nhát đầu của chiêu nhiều nhát.
- Chốt: đến lượt có 2 Ấn thì được dùng 1 thay cho bỏ; hết lượt kho còn tối đa 1 Ấn. Luật Ấn hệ đã đủ để làm.
- Chốt: kho chứa 2 Ấn; đến lượt mà có 2 Ấn thì người chơi phải bỏ Ấn không dùng.
- Chốt: mỗi phe giữ tối đa 1 Ấn, người chơi chủ động chọn lúc dùng.
- Chốt Ấn Kim: có khiên thì bỏ qua khiên, không có khiên thì Lộ sơ hở 1 lượt. Bảng 7 Ấn hệ đã đủ.
- Chốt Ấn Lôi: sét lan 25% sang toàn bộ địch khác; mạnh khi địch đông, yếu khi ít.
- Đổi Ấn Thổ từ Choáng sang tạo Khiên cho người ra đòn (nháp 50% sát thương gây ra). Ấn Kim: không có khiên thì đổi hiệu ứng khác (đang bàn).
- Chốt bảng Ấn do chủ dự án đặt: Hoả +50% ST, Lôi tia sét 25% lan, Mộc hút máu, Thuỷ Chậm, Kim bỏ qua khiên, Thổ Choáng, Phong Nhanh. Bỏ ý 'Ấn chỉ là công cụ' và '+30% chung'. Còn bàn: Lôi lan sang ai.
- Chốt: chỉ đòn nguyên tố tạo Ấn, đòn nào cũng mang Ấn được; Ấn là công cụ, không phải nguồn sát thương. Bảng hiệu ứng cần sửa theo hướng này.
- Chốt Ấn hệ thay Ấn cũ: đủ 3 đòn cùng hệ thì phe gây đòn nhận Ấn, đòn kế tiếp của đội mang hiệu ứng hệ đó. Không làm tương khắc; tương sinh vào bãi đỗ. Bảng hiệu ứng 'vừa vừa' ghi nháp.
- Chốt khung nguyên tố: 7 hệ (ngũ hành + Phong, Lôi); chịu 3 đòn cùng hệ thì dính 1 hiệu ứng xấu của hệ đó. Đang bàn bảng hiệu ứng.
- Chốt 3 loại kỹ năng: chủ động, phản ứng, nội tại; cấm chiêu khoá chủ động và phản ứng, không khoá nội tại. Đồng ý 3 chi tiết luật của Thạch Tâm. Bảng thông tin trong game ghi nhãn loại chiêu.
- Đưa Thạch Tâm vào bản 0.72. Bot đo: đứng riêng thì Blight mất ~43% máu (đúng mức tinh anh); thêm 1 lính thắng 68%; thêm 2 lính thua hết. Ghép 2 lính để dành khi đủ đội 3 người.
- Đặt tên tinh anh 1: Thạch Tâm / Stoneheart, không mang "Mê Vụ" vì dùng được ở nhiều vùng. Viết prompt hình (golem đá, lõi cầu xanh lá).
- Đổi nguyên tắc 2: đội hình quái ghép ngẫu nhiên trong ngân sách trận, không soạn trận sẵn. Golem chỉ số nháp 60/8/2.5.
- Chốt tinh anh 1: golem đá tộc Linh hệ Thổ; nội tại Giáp sinh mệnh (hồi 7 khiên mỗi lượt) + Địa chấn (vỡ khiên gây AoE 45%). Bỏ chiêu lượt 7, đưa vào bãi đỗ cho miniboss.
- Chốt nguyên tắc 6: độ khó tính theo cả run (hao mòn, hồi phục, kinh tế), từng trận không cần chật vật.
- Cảm nhận trận 4 lính (0.71): thắng ngay lần đầu nhờ ưu tiên giết Quỷ Nha và Phong Linh trước, cảm giác khá tốt. Trận đã đặt ra câu hỏi chọn mục tiêu.
- Ghi rõ đội hình 3 nhân vật; Blighted solo còn 4 máu là hợp lý, độ khó trận lính sẽ cân lại khi đủ đội.
- Chơi thử 0.71: hết lỗi kẹt hình; chủ dự án dùng Blight thắng được trận 4 lính, còn 4/30 máu (bot có chiến thuật còn ~8).
- Nền trận chương 1: rừng sương, tông xám xanh rêu dịu mắt (thay nền tím lưới). Bản vẽ bằng code tạm thời; prompt tranh nền ở `art/PROMPTS.md`.
- Lính 4: Mê Vụ Phong Linh / Mistbound Razor, tộc Linh, hệ Phong, cơn lốc nhỏ hình người; chiêu tích đốm khi phe nó bị đánh, đủ 4 thì dao gió diện rộng. Nguyên tắc mới: đa dạng kiểu kích hoạt chiêu.
- Kỹ thuật: giữ HTML5 Canvas + JS thuần, đóng gói WebView. Xét đổi engine (Phaser hoặc Godot) khi game cho thấy tiềm năng, sớm nhất cuối giai đoạn 2.
- Bố cục sân: mỗi bên tối đa 5 ô, 2 hàng ngang (trước 3, sau 2); chỉ hiển thị, chưa thành luật. Thu nhỏ mọi nhân vật một nửa.
- Chốt ảnh Quỷ Nha bản mới (mỏ quạ thẳng, khói sương; bản trước giống đại bàng). Trận thử dùng 2 Quỷ Nha để giữ độ khó: 3 lính thì bot còn 19/30 máu, quá dễ.
- Hướng dài hơi (chưa chốt): game gần như không có điểm kết thúc nhưng không theo kiểu màn làm tay của Candy Crush; chủ dự án nghiêng về **PvP gián tiếp (một bên tạo map, một bên vượt map)** làm trụ cột vì vui và thoả sức sáng tạo. Các lớp khác (bậc thử thách, vô tận, thử thách ngày) để cân nhắc.
- Tên lính 3: Mê Vụ Quỷ Nha / Mistbound Duskwing. Quy ước tên Anh: từ ghép một chữ kiểu "đặc điểm + bộ phận" (Shellbug, Duskwing).
- Chốt ảnh Mê Vụ Giáp Trùng (bản chân côn trùng). Viết prompt quạ xám tro.
- Lính 3 là quạ. Hiệu ứng bầy đàn cho quạ vào bãi đỗ.
- Lính 3: chỉ số 18 / 3.6 / 6.8 (đã cộng Vũ).
- Quái không nhắm vào hiệu ứng riêng của nhân vật (bỏ ý Rỉa lông xoá Thối rữa). Lính 3: tộc Vũ, không chiêu, tốc cao; quái có cánh = nhanh, quấy rối hoặc gây sát thương tốt.
- Lính 2: Mê Vụ Giáp Trùng / Mistbound Shellbug. Quy ước: tiền tố "Mê Vụ" = "Mistbound" cho họ quái vùng sương; hình bọ mai rùa có sương trong vành mai.
- Lính 2 (bọ): mỗi 2 lượt tạo Khiên cho mình và 1 đồng đội thấp máu nhất, bằng 20% máu tối đa người nhận; đánh thường 100%.
- Không thêm chỉ số Giáp; con đỡ đòn dùng Máu + Khiên. Lính 2: tộc Thú, bọ lớn đỡ đòn, 80% chỉ số chuẩn dồn vào Máu.
- Sương mù chỉ tượng trưng cho sự bí ẩn; sinh vật trong sương để ngỏ nhiều hướng giải thích. Ảnh Lữ Khách: chọn bản gù kéo đao, đang sửa tay cầm.
- Lính 1 Mê Vụ Lữ Khách / Mistbound Wanderer: làm đơn giản, 60% chỉ số chuẩn, tộc Nhân, một chiêu: mỗi lượt thứ 3 (lặp lại) tung đòn 200%. Bỏ đặc điểm Sương che (cất bãi đỗ).
- Nguyên tắc quái điểm 4 (đọc hiểu 3 lớp: dáng, biểu tượng + ý định, mô tả khi chạm). Điểm 5 (nhịp) để khi ghép trận. Bắt đầu thiết kế lính chương 1.
- Linh với Thối rữa: chỉ giảm sát thương cộng thêm còn +5%/tầng; tích tầng và khoá chiêu như thường.
- Nguyên tắc quái điểm 3: mỗi quái chạm 1 hệ thống người chơi, gây khó không vô hiệu, phủ đều trong chương. Theo đó Linh không còn miễn Thối rữa, chỉ chịu 50% hiệu quả.
- Nguyên tắc quái điểm 2: thiết kế từng con, cân bằng theo trận (ngân sách trận, phí hành động, trận soạn sẵn). Trước mắt 4 lính, sau thêm.
- Quái dùng chung bảng giá với phe mình; ngân sách từng con chỉnh về sau.
- Thiết kế quái từ nguyên tắc, từng con một. Chốt 5 điểm nguyên tắc; điểm 1: mỗi quái là một câu hỏi kiểm tra kỹ năng người chơi. Quái có ngân sách tài nguyên riêng để cân bằng. Bộ 4 lính nháp (Kẻ Lạc Sương, Vụ Hồ, Cú Mờ, Đom Sương) chưa duyệt.
- Đổi thang bậc quái: Lính / Tinh anh (1 cơ chế, thay "Đặc biệt") / Miniboss (thay "Tinh anh" cũ) / Boss. Nhãn bậc chỉ dùng nội bộ.
- Chương 1 là vùng sương mù. Nội dung tối thiểu để chơi được: 4 lính, 2 tinh anh, 2 miniboss, 2 boss.
- Thông điệp câu chuyện: chưa chốt, không vội. Cameo con mèo của chủ dự án cuối game vào bãi đỗ.
- Câu chuyện phải có ý nghĩa, truyền tải thông điệp. Vùng sương mù: cân nhắc cho map đầu tiên.
- Câu chuyện không áp lực thời gian; động lực là tiến lên để thoát cảnh mù mịt.
- Tiền đề câu chuyện: những kẻ lang thang vô định trong thế giới nguy hiểm, buộc phải kết hợp với người lạ khác tộc.
- Giá trị cốt lõi: ít chi phí, dồn vào thứ tốn thời gian không tốn tiền. Gu cốt truyện: dễ hiểu nhưng bí ẩn khó đoán, kể bằng chữ.
- Câu chuyện: cốt truyện đủ hay; questline yêu cầu tổ hợp đội và map cụ thể. Chủ đề chưa chốt (loại 3 hướng: hoá thân, tai ương, vòng lặp).
- Tên game sẽ đổi; chốt chủ đề và tiền đề câu chuyện trước, đặt tên sau.
- Quái 4 bậc: Lính (đơn giản nhưng có đặc điểm ảnh hưởng trận) / Đặc biệt / Tinh anh / Boss.
- Giá trị cốt lõi mới: luật có chiều sâu nhưng độ phức tạp do người chơi chọn (chơi đơn giản vẫn được, đào sâu thì có combo).

### 2026-12-13
- Quái: đích 50–60 loại, chia theo bậc để quyết định độ phức tạp.
- Game song ngữ Việt–Anh. Tên riêng tiếng Anh cố định, danh xưng dịch (Hắc Hổ Blight / Blight, the Black Tiger).
- Thế giới tự tạo lấy cảm hứng phương Đông, không gắn truyền thuyết hay quốc gia nào; bỏ hướng thần thoại Việt.
- Quái chia tộc như phe mình; không dùng gia súc, gia cầm, thú tầm thường. Danh sách kiểu quái khắc chế vào bãi đỗ (chưa duyệt).
- Quái khắc chế một lối chơi, không nhắm vào một nhân vật cụ thể.
- Quái phải thú vị; một số con cố tình gây ức chế (buộc đổi cách đánh), nhưng công bằng: hiện rõ và có cách khắc chế.
- Nguyên tắc: chất lượng trải nghiệm trước số lượng; 30+ nhân vật là đích dài hạn, thêm dần từng con chỉn chu.
- Lập kế hoạch tổng (`KE-HOACH.md`): giai đoạn 0 xong, đang ở giai đoạn 1 "Một trận hay". Mục tiêu 30+ nhân vật ở giai đoạn 3. PvP thử thách vào bãi đỗ.
- Trình bày trận: xoay ngang, mình trái quái phải, bỏ khung thẻ; nhân vật là tranh 2D có hoạt ảnh kiểu Slay the Spire (không làm 3D).
- Chốt ảnh mẫu Blight, lưu `docs/tran-thu/art/blight.png`. Thiết kế Blight hoàn chỉnh (luật + hình ảnh).
- Blight: lông xù khắp người trông phát phì → lông ngắn ôm sát thân, chỉ xù ở bờm cổ, vai, cẳng tay; eo thon.
- Blight: bỏ múi cơ kiểu người, lông dày xù hơn; sức mạnh thể hiện qua khối dáng.
- Blight: thêm chất chết chóc bằng mục rữa lan ra quanh nó (đất héo dưới chân, giọt mục từ dao, bào tử từ áo choàng); bản thân không mục.
- Blight: chọn ảnh ChatGPT làm gốc; giữ nguyên quần áo; chỉ sửa dáng (hơi khom), ngón tay, vằn mặt.
- Phong cách vẽ chung: cách điệu, khối hình rõ, viền đậm vừa phải. Thiết kế hình ảnh Blight hoàn tất trên giấy; prompt viết lại theo bản chốt.
- Hình ảnh Blight: thối rữa thể hiện ở vằn tím phát sáng như mạch mục và dao rỉ sương tím; không hào quang.
- Hình ảnh Blight: dáng chữ V bùng nổ; trang phục tối giản (để trần thân trên, mũ trùm liền choàng vai, quần, đai, băng quấn).
- Hình ảnh Blight: thú đứng hai chân kiểu người sói, thể hình bùng nổ như hổ thật, hơi khom rình rập. Quy trình: chốt thiết kế hình ảnh bằng lời trước, rồi mới tạo ảnh.
- Hình ảnh Blight: hai dao găm cầm ngược, dáng đứng thẳng tự tin, gọn gàng (bản concept AI thứ 2 đạt hướng). Phong cách mẫu: tranh 2D tô màu kiểu game, viền rõ, nền tối.
- Sát thương chia 2 loại: vật lý / nguyên tố. Linh tộc "Thể năng lượng": mọi đòn là nguyên tố, +20% sát thương nguyên tố; miễn Độc và Thối rữa là bản chất.
- Tạm cất điểm yếu của tộc (vào bãi đỗ). Tộc hiện chỉ có thế mạnh; Nhân tộc không có thế mạnh.
- Tạm gác Ấn ra khỏi thiết kế (vào bãi đỗ) cho dễ cân bằng; bỏ "Linh hợp Ấn".
- Khuôn tộc: 1 thế mạnh + 1 điểm yếu (trừ Nhân). Điểm yếu là hạn chế lợi ích từ một nguồn, không trừ chỉ số.
- Bỏ hẳn các trục sao đánh giá tộc (Khởi đầu / Đa dạng / Tiềm năng). Tộc thể hiện qua đặc tính và con đường phát triển.
- Thú tộc: Thể chất vượt trội, +20% Máu và Sát thương cơ bản (làm tròn xuống), không tăng Tốc. Nguyên tắc: đặc tính tộc phải đúng và có lợi cho mọi con trong tộc; không động vào lượt đi, không dùng ngưỡng máu làm điều kiện.
- Không đóng khung vai trò. Không gán hành cho nhân vật; tính chất nằm ở chiêu. Nhiều nhân vật có thể chung một tính chất (lửa dung nham, lửa phượng hoàng).
- Cân bằng: chỉ số mua bằng 100 điểm (Máu 1 · Sát thương 5 · Tốc 10/2), mức chuẩn 40/6/6, có mức sàn. Mỗi chiêu có ngân sách riêng, combo không tính giá. Con số chi tiết tính sau.
- Blight tạm ổn: tên Blight, nội tại Blighted, chiêu Hidden Threat, Clean Cuts; dao găm chỉ là hình ảnh; chỉ số tạm 25/7/8.
- Khung bộ chiêu cho mọi nhân vật: **đánh thường + 2 chiêu có hồi chiêu + 1 nội tại**. Thêm chỉ số Sát thương cơ bản.
- Nguyên tắc: cơ chế đơn giản thì mới mix dễ; mỗi nhân vật tối đa 1 cơ chế độc quyền; chiêu phải dùng có tính toán.
- **Hắc Hổ Blight** chốt phần lõi: sát thủ khống chế, Thú tộc. Cơ chế độc quyền Thối rữa (+10% sát thương nhận vào mỗi tầng, không được hồi máu, đủ 3 tầng chỉ còn đánh thường; Linh thể miễn). Chiêu 1 tàng hình rồi ×200% (hồi 2). Chiêu 2 ba đòn 75% (hồi 4). Bỏ giảm tốc khỏi Thối rữa cho gọn.

### 2026-12-12
- Tạo bộ ghi nhớ chung trên repo: `CLAUDE.md`, `docs/tran-thu/DESIGN.md` (source of truth), `NHAT-KY.md`, `BAI-DO.md`.
- Nhân vật = Tộc + Giống. Bỏ lớp chức nghiệp (bộ chiêu cố định, đồ random nên chức nghiệp vô nghĩa). Bỏ lớp thân phận riêng, gộp vào con đường phát triển của tộc. Bỏ danh hiệu theo build.
- Đặt tên: danh xưng Hán-Việt + tên riêng tiếng Anh, nghĩ riêng từng cái. Mẫu: Hắc Hổ Blight.
- 4 tộc: Nhân, Thú, Vũ, Linh. 3 trục Khởi đầu / Đa dạng / Tiềm năng. Mỗi tộc một con đường phát triển. Nhân tộc không có sở trường, không có điều kỵ.
- Hồi máu có 4 dạng: hồi tràn thành Khiên, Tái sinh (triệt tiêu với Độc), Truyền khí, Hút máu.
- Lửa = tích 3 tầng → bùng cháy → lan. Độc = DOT. Xuất huyết cất vào bãi đỗ.
- Suy yếu −25%, Lộ sơ hở +25%, làm tròn xuống một lần.
- Choáng không có kháng sau khi tỉnh (đó là nội tại riêng cho trùm). Khiên tồn tại tới khi vỡ, không giới hạn.
- Khiêu khích: số lượt theo chiêu, hai phe đều dùng.
- Ý định địch: biểu tượng nhỏ, bấm vào xem chi tiết.
- Dòng thời gian (Tốc cao đi nhiều lần), không theo vòng. Phe mình Tốc chẵn, địch lẻ, thay đổi theo bước 2. Bảng lượt có khoảng cách thật.
- 1 lượt = 1 hành động.
- **Bỏ vị trí khỏi luật nền**: bỏ tầm đánh, ô đứng, đẩy/kéo. Chiều sâu đến từ combo cơ chế. Chiến ý cất vào bãi đỗ.
- Bộ chiêu mỗi quân: 1 nội tại + 1 chiêu thường + 1 chiêu đặc trưng.
- Cấu trúc run: chọn 3 trong 5 quân ngẫu nhiên, quân chết mất luôn, bản đồ rẽ nhánh + vàng + shop, đồ build lại mỗi run, run dài chia chương.
- Không có gì đi kèm: Ấn cũng random, không chọn trước.

### 2026-12-08
- Giá trị cốt lõi: tổ hợp là cái hay; random đầu vào, kết quả cố định; item chỉ sống trong run.

## Phiên bản bản chơi thử

Bảng này dừng ở 0.77. Từ 0.78 trở đi, mỗi bản ghi ở phần Quyết định thiết kế theo ngày (in đậm số bản).

| Bản | Ngày | Nội dung |
|---|---|---|
| 0.77 | 14/12 | Giao diện màn chiến đấu làm lại lượt 1: font Be Vietnam Pro + Cormorant SC (đóng gói sẵn, chạy offline); thanh thứ tự lượt có khung, chân dung viền xanh/đỏ; thanh máu có số, vệt trắng tụt chậm khi mất máu, vạch khiên xanh (khiên Lôi vàng); trạng thái thành nhãn nhỏ; ý định quái là nhãn đỏ có sát thương dự kiến và mục tiêu; bảng trên đầu tự né nhau; thẻ "Lượt của …" có chân dung kèm nhật ký; nút chiêu viền vàng; số sát thương to, viền đen, nảy ra; viền tối quanh màn hình; nút ⚙ (tiếp tục, đánh lại, thử nhận Ấn) thay nút 🧪. Huyết Luyện 40/6/6 |
| 0.76 | 14/12 | Đủ đội 3 tướng: thêm Huyết Luyện Quỷ (tên tạm, Quỷ tộc). Nút Vào/Ra thế Bất Hoại (miễn phí 1 lần mỗi lượt): đổi ảnh hạ tấn, quầng đỏ, quái chuyển mục tiêu sang nó, bị đánh thì "Phản!" lao lên đánh trả 50%; Toái Cốt 200% ngoài thế; hút máu 20%. Quỷ tộc: hồi máu và khiên nhận vào +20%. Trận lính 5 con, tinh anh + 3 lính. Bot khôn mất ~11% (lính), ~33% (Thạch Tâm), ~15% (Misthound) |
| 0.75 | 14/12 | Thêm tinh anh 2 Mê Vụ Liệp Khuyển (Misthound): Thị Huyết (mỗi lượt +50% sát thương, quầng đỏ lớn dần, 🩸×n), Vụ Ảnh (đòn đầu chỉ 1 sát thương, sương dưới chân, loé bóng mờ khi gạt). Trận tinh anh chọn ngẫu nhiên Thạch Tâm hoặc Misthound. Sét Lục Thiểm làm lại: đánh thường = gõ trống + cầu sét bay; Chưởng Tâm Lôi = tụ sét lòng bàn tay rồi tia sét to nhiều luồng, nổ sáng, rung mạnh; Lôi Kiếp = cột sét từ trời, tia lửa văng. Đổi chữ Thú → Yêu; Quỷ Nha tạm "Chưa xếp" tộc |
| 0.74 | 14/12 | Đội 2 tướng: thêm Lôi Chỉ Lục Thiểm (ảnh tạm bản 1). Đủ bộ chiêu: Lôi Kiếp (thanh 6 trống, đủ thì 6 tia sét + đội nhận Ấn Lôi), Lôi Thần Thủ Hộ (khiên phản sét, chạm đồng minh để chọn), Chưởng Tâm Lôi (150% + nảy 25%). Hiệu ứng sét: tia zigzag phát sáng có nhánh, chớp màn hình khi Lôi Kiếp, tia lửa khi trúng, bong bóng khiên. Quái nhắm tướng ít máu nhất (hiện →biểu tượng trong ý định). Trận tinh anh ghép thêm 1 lính |
| 0.73 | 14/12 | Thêm hệ nguyên tố và Ấn hệ: đếm đòn cùng hệ trên đầu mỗi con (vd 🌪️2/3), đủ 3 thì phe gây đòn nhận Ấn; người chơi bấm nút Ấn để gắn vào đòn sắp đánh; hết lượt còn 2 Ấn thì hiện bảng chọn giữ 1; quái dùng Ấn ngay đòn kế tiếp, hiện "Địch giữ" góc phải. Phong Linh hệ Phong, Thạch Tâm hệ Thổ. Nút thử 🧪 cho Blight nhận 1 Ấn ngẫu nhiên (Blight vật lý nên tự không tạo được) |
| 0.72 | 14/12 | Thêm tinh anh 1 Thạch Tâm (khiên hồi 7 mỗi lượt, Địa chấn khi vỡ khiên, bị khoá bởi 3 tầng Thối rữa). Đội hình ngẫu nhiên: 50% trận 4 lính, 50% trận tinh anh (tạm để Thạch Tâm đứng riêng vì Blight đánh một mình). Bot: trận tinh anh thắng 400/400, còn ~17/30 máu |
| 0.71 | 14/12 | Sửa tận gốc lỗi "kẹt hình": hiệu ứng vết chém có lúc tính ra bán kính âm làm vòng vẽ màn hình chết (hình đứng im, trận vẫn chạy). Chặn giá trị âm; vòng vẽ tự chạy tiếp dù một khung lỗi; hoạt ảnh lao tới/lùi về tính theo đồng hồ |
| 0.70 | 14/12 | Sửa lỗi quái bị kẹt ở vị trí lao tới (hai hoạt ảnh giành nhau): hoạt ảnh mới huỷ hoạt ảnh cũ cùng thuộc tính, cuối lượt kéo mọi con về chỗ, đầu lượt quái đặt lại tư thế |
| 0.69 | 14/12 | Nền trận đổi sang rừng sương (vẽ bằng code, tạm thời): tông xám xanh rêu dịu mắt, sương trôi chậm |
| 0.68 | 14/12 | Ảnh thật cho Mê Vụ Phong Linh / Mistbound Razor |
| 0.67 | 14/12 | Thêm Mê Vụ Phong Linh (ảnh tạm). Trận thử: mỗi lính 1 con (Giáp Trùng, Lữ Khách, Phong Linh hàng trước; Quỷ Nha hàng sau). Bot: đánh thường 0/300; có chiến thuật 300/300, còn trung bình 8/30 máu. 5 con thì bot có chiến thuật thua 300/300 |
| 0.66 | 14/12 | Bố cục sân 5 ô, 2 hàng ngang mỗi bên (chỉ hiển thị) |
| 0.65 | 14/12 | Thu nhỏ mọi nhân vật còn một nửa (Blight 27% chiều cao màn hình), sắp lại đội hình giữa sân |
| 0.64 | 14/12 | Thay ảnh Quỷ Nha bản mới (mỏ quạ thẳng hơn, khói sương) |
| 0.63 | 14/12 | Trận thử toàn lính chương 1: Giáp Trùng + 2 Quỷ Nha + Lữ Khách (bỏ Sói, Lốc xoáy). Cài Khiên (chặn sát thương trước máu, cộng dồn). Bot: đánh thường 0/300; bot có chiến thuật thắng 300/300, còn trung bình 6/30 máu |
| 0.62 | 14/12 | Thay Lợn Lòi bằng Mê Vụ Lữ Khách (ảnh thật, 24/3.6/3.6, mỗi lượt thứ 3 chém 200%). Linh không còn miễn Thối rữa, chỉ +5%/tầng |
| 0.61 | 13/12 | Cân lại kích thước: Blight nhỏ lại (54% chiều cao màn hình), quái to lên (25–27%) |
| 0.6 | 13/12 | Màn hình xoay ngang, mình trái quái phải, bỏ khung thẻ; thanh máu nổi trên đầu, nút chiêu tròn. Ảnh Blight "sống": thở, đung đưa, mũ áo lay; ra đòn nén người rồi bật tới; trúng đòn nháy sáng, giật lùi. Quái (emoji) cũng thở/bay lơ lửng. Bộ build APK thêm tuỳ chọn ORIENT |
| 0.51 | 13/12 | Sân đấu 2.5D: nền trời đêm, mặt đất phối cảnh, nhân vật đứng trên đất có bóng đổ, xa nhỏ gần to. Blight lao tới chém từng mục tiêu (vệt chém tím), Lốc xoáy có hiệu ứng gió, rung màn hình khi trúng đòn. Quái dính Thối rữa có quầng tím loang dưới chân. Quái vẫn là emoji |
| 0.5 | 13/12 | **Viết lại theo luật mới (DESIGN.md).** Sân thử Blight: Blight một mình đấu Sói Xám, Lợn Lòi, Tinh Linh Gió. Timeline lượt theo Tốc (8 lượt, khoảng cách thật), ý định quái, Thối rữa, tàng hình dính đòn diện rộng, Linh miễn Thối rữa và +20% nguyên tố. Ảnh Blight tách nền. Số liệu quái tạm; bot: chỉ đánh thường thì thua, đánh tối ưu thắng còn 8/30 máu. Bản 0.41 (luật cũ) còn trong lịch sử git |
| 0.41 | 12/12 | Ấn nhận ngẫu nhiên 0–2 mỗi trận. **Vẫn dùng luật vị trí cũ, chưa theo DESIGN.md** |
| 0.4 | 12/12 | 5 quân, 5 địch, 2 trùm, 5 Ấn, màn chọn trận, bot chạy mọi kiểu trận |
| 0.3 | 07/12 | Base 3 đấu 3, lượt theo Tốc, tầm đánh 1/2/3, hộp cát và bot |
| 0.2 | 07/12 | Góc nhìn nghiêng, hiệu ứng |
| 0.1 | 07/12 | Một trận trên lưới 7x5 |
