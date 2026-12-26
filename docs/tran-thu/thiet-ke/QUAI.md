# Quái và boss

Một phần của [thiết kế hiện hành](../DESIGN.md). Nhãn: **[Chốt]** · **[Thử]** · **[Mở]**. Chỉ số hiện hành nằm ở [Cân bằng](CAN-BANG.md#3-chỉ-số-hiện-hành); cách quái chọn mục tiêu ở [Chiến đấu](CHIEN-DAU.md#5-quái-chọn-mục-tiêu-hành-vi-thử-từ-093). Boss thử cũ Thôn Thiên nằm ở [lưu trữ](../luu-tru/THIET-KE-CU.md#thôn-thiên--boss-thử-094).

## 1. Nguyên tắc [Chốt 13–14/12]

- **Quái cũng phải thú vị**, không chỉ là bao cát. Một số con cố tình gây ức chế để buộc người chơi đổi cách đánh, nhưng **công bằng**: cơ chế luôn hiện rõ và luôn có cách khắc chế.
- Quái khắc chế **một lối chơi** (dồn sát thương, tích tầng, khiên, hồi máu...), không nhắm một nhân vật cụ thể hay hiệu ứng riêng của một nhân vật.
- **Thế giới tự tạo, cảm hứng phương Đông.** Tên Hán-Việt + tên tiếng Anh. "Mê Vụ / Mistbound" chỉ dành cho quái riêng của vùng sương mù. Không dùng gia súc, gia cầm hay thú tầm thường.
- **Số lượng:** đích dài hạn 50–60 loại. Bốn bậc (nhãn nội bộ, không hiện cho người chơi):
  - **Lính:** đọc trong 2 giây, có 1 đặc điểm nhỏ thật sự ảnh hưởng trận. Mỗi chương 5–7 loại.
  - **Tinh anh:** 1 cơ chế riêng, chỗ cho quái gây ức chế. Mỗi chương 5–8 loại.
  - **Miniboss:** 2 cơ chế hoặc 1 cơ chế mạnh; trận khó tự chọn, thưởng lớn. Mỗi chương 3–4 loại.
  - **Boss:** nhiều giai đoạn, cơ chế độc quyền, kháng choáng sau tỉnh. Mỗi chương 2–3, mỗi run gặp 1.

**Năm điểm khi thiết kế một con** (thiết kế từng con, không tạo hàng loạt):
1. **Lý do tồn tại:** mỗi quái là một câu hỏi kiểm tra một kỹ năng (chọn mục tiêu, chọn thời điểm, đọc dòng lượt, giữ máu, thích ứng build). Không nói được nó kiểm tra gì thì không làm.
2. **Đơn vị thiết kế:** thiết kế từng con, cân bằng theo trận. **Đội hình quái ghép ngẫu nhiên trong ngân sách trận**; bot chỉ kiểm tra không có tổ hợp vô lý.
3. **Tương tác:** mỗi quái chạm đúng 1 hệ thống của người chơi (Miniboss/Boss nhiều hơn). **Gây khó, không vô hiệu.** Đa dạng kiểu kích hoạt (theo nhịp, theo sự kiện, theo tích luỹ); quái cùng trận nên khác kiểu. Mỗi chương phủ đều các hệ thống.
4. **Đọc hiểu 3 lớp:** dáng nói vai trò (dưới 1 giây); biểu tượng đặc điểm cạnh thanh máu + ý định trên đầu (~2 giây); chạm giữ ra 1 câu ≤ ~15 chữ kèm số. Một biểu tượng = một nghĩa trong toàn game.
5. **Nhịp:** độ dài trận theo bậc.
6. **Độ khó theo cả run, không theo từng trận.** Trận tốt là trận có câu hỏi rõ và để lại hậu quả cho các trận sau, không phải trận suýt thua.

Quái dùng **chung bảng giá** với phe mình. Ngân sách nháp: Lính ~60, Tinh anh ~100, Miniboss ~200–300, Boss ~350–500.

## 2. Chương 1 · Vùng sương mù

**Nền trận** [Chốt 15/12]: quan đạo cổ bỏ hoang xuyên rừng sương lúc chạng vạng. Bố cục lệch; đường lát đá nứt uốn vào sương, cổ thụ xám đen dồn một bên; dấu vết người lạc ở rìa (bia đá đổ, nón tre rơi, đèn lồng vỡ còn le lói). Tông xám xanh lạnh, điểm ấm duy nhất là đèn lồng. Không torii, không bỉ ngạn. Giữa và nửa dưới phẳng để nhân vật nổi. Prompt ở [art/PROMPTS.md](../art/PROMPTS.md).

### Lính

**Mê Vụ Lữ Khách / Mistbound Wanderer** · tộc Nhân [Chốt 14/12]
- Kẻ lang thang đã dừng bước và bị sương nuốt. "Mistbound" có thể thành họ quái; boss chương 1 có thể nối vào.
- Đánh thường; **cứ mỗi lượt thứ 3 của nó** tung đòn 200% Công. Câu hỏi: đọc dòng lượt, giết hoặc né trước lượt thứ 3. Ý định đòn mạnh hiện trước.
- Hình `art/wanderer.png`: đi thẳng lưng, đao cong, nón tre che mặt, chỉ thấy hai mắt trắng; chất "bị sương trói" bằng hiệu ứng sương.

**Mê Vụ Giáp Trùng / Mistbound Shellbug** · tộc Yêu · con đỡ đòn [Chốt 14/12]
- **Vỏ sương:** mỗi lượt thứ 2 của nó, tạo Khiên cho chính nó và 1 đồng đội thấp máu nhất, bằng 20% máu tối đa người nhận. Không có chỉ số Giáp: đỡ đòn bằng Máu + Khiên.
- Hình `art/shellbug.png`: bọ mai vòm lớn, vành mai trong mờ có sương cuộn, thân sần như đá, xám xanh rêu.

**Mê Vụ Quỷ Nha / Mistbound Duskwing** · tộc Yêu [Chốt 14/12]
- Không có chiêu, đổi lại Tốc cao. Quái có cánh: nhanh, quấy rối liên tục.
- Hình `art/duskwing.png`: quạ xám tro, lông xám bạc ngấm sương (không đen, để tách khỏi Blight), mắt trắng nhạt.

**Mê Vụ Phong Linh / Mistbound Razor** · tộc Linh, hệ Phong [Chốt 14/12]
- **Phong Nhận** (tên tạm): mỗi khi phe nó bị đánh trúng (kể cả chính nó) tích 1 đốm gió; đủ 4 đốm thì lượt kế tung lưỡi gió diện rộng 100%, trúng cả mục tiêu tàng hình, rồi xoá đốm.
- Câu hỏi: kiểm soát nhịp đánh của chính mình (đòn nhiều nhát cho nó tích nhanh), giết trước hay lờ đi. Đọc hiểu: 4 chấm cạnh thanh máu.
- Hình `art/razor.png`: cơn lốc nhỏ hình người.

### Tinh anh

**Thạch Tâm / Stoneheart** · tộc Linh, hệ Thổ [Chốt 14/12]
- Golem đá, lõi cầu phát sáng xanh lá giữa ngực (`art/stoneheart.png`). Không mang "Mê Vụ" vì xuất hiện nhiều vùng.
- Vào trận có sẵn 7 Khiên. **Giáp sinh mệnh** (nội tại): mỗi lượt nhận Khiên, khiên từ nguồn này tối đa 7.
- **Địa chấn** (phản ứng): khi khiên vỡ, gây 45% Công lên mọi kẻ địch.
- Câu hỏi: đánh nó là phải trả giá; dồn phá khiên rồi đánh vào máu giữa 2 lượt của nó, hay dọn con khác trước.

**Mê Vụ Liệp Khuyển / Misthound** · tộc Yêu [Chốt 14/12, cơ chế do chủ dự án đặt]
- Chó săn yêu gầy, chân dài, lông xám tro tan vào sương, mắt trắng viền đỏ, vòng cổ da đứt (`art/misthound.png`). Không quá trâu.
- **Thị Huyết / Bloodthirst:** sau mỗi lượt của nó +2 Công, cộng dồn không giới hạn [Thử v1].
- **Vụ Ảnh / Mistveil:** đầu mỗi lượt dựng lại lá chắn; đòn đầu tiên trúng nó sau đó chỉ gây 1 sát thương.
- Hai nội tại cùng một chủ đề nên vẫn tính là 1 cơ chế bậc tinh anh. Đọc hiểu: số tầng nộ cạnh thanh máu; biểu tượng lá chắn sáng khi còn, vỡ khi đã gạt.
- Câu hỏi: chống dồn một đòn to, sợ đòn nhiều nhát (Lôi Kiếp, đòn nảy, tia lan Ấn Lôi). Áp lực thời gian.

[Mở] Tinh anh thứ ba.

### Miniboss · Địa Hỏa Long / Infernal Drake [Thử 0.99.6]

Linh tộc hệ Hỏa, dùng **Điều Tiết**. Mạch địa hỏa ngầm sinh linh tính, hình thuồng luồng đứng hai chân. Gặp ở nhánh tầng 5. Ngân sách 300 điểm (226 + 7 × 7 + 5 × 5). Tốc 5 theo luật chẵn lẻ (trước 21/12 là Tốc 6, 2210 máu).

| Tên | Quy tắc |
|---|---|
| Hỏa Long Cương Giáp · Obsidian Scales | Miễn sát thương Hỏa. Giảm 50% sát thương nguyên tố khác trừ Thủy. Vật lý và Thủy bình thường |
| Địa Nham Trảo · Magma Claw | Đơn mục tiêu 150% Công, Thiêu Đốt 2 lượt, mỗi lượt 5% HP tối đa mục tiêu |
| Địa Hỏa Cuồng Triều · Molten Deluge | Toàn đội 75% Công. Nổ 5% HP tối đa mỗi tầng còn lại rồi áp lại đúng số tầng ấy |

- Vòng chiêu: Trảo → Cuồng Triều → đánh thường. Thiêu Đốt mất một tầng sau lượt nạn nhân.
- Đòn thường gây 8, Trảo 12, Cuồng Triều 6 mỗi tướng trước hiệu ứng khác. Trảo để lại 6 máu nếu Vô Ảnh đầy máu, không Khiên. Nếu Vô Ảnh dùng Sát Cơ trước, Trảo chuyển sang Lục Thiểm khi cả đội đầy máu.
- **Điều Tiết:** xét sát thương đòn hiện tại, Khiên và Thiêu Đốt đến đợt quét kế. Ưu tiên đưa thêm một tướng vào ngưỡng gục bởi Cuồng Triều; sau đó hạ trực tiếp hoặc bằng Thiêu Đốt; rồi người còn thiếu ít nhất để vào ngưỡng. Nếu mọi mục tiêu đều sẽ gục, đánh người ít máu cộng Khiên nhất. Tuân theo Khiêu khích và ẩn thân. Không đoán hành động sắp tới của người chơi.
- Ảnh gốc ở [art/infernal-drake](../art/infernal-drake/) (boss và ba biểu tượng). Tạm dùng; không gen lại để tiết kiệm quota.
- Với hai bình thuốc, hoặc một bình và Bom Khói, đội đầy máu có thể thắng đủ ba tướng (chuỗi thao tác trong `tests/preview.test.cjs`).

### Boss cuối Act 1 · Ma Vũ Điểu [Thử 0.95]

- Chim săn mồi lớn, lông đen tuyền bóng, vuốt sắc, dáng oai phong. Dưới đất hạ mình chực vồ (`mavu.webp`); khi chuẩn bị Không Kích xòe cánh, chìa vuốt, ẩn một phần trong sương (`mavu-air.webp`). Nguồn gốc màn sương để ngỏ.
- Tộc Yêu, hệ Phong, hành vi Kết Liễu. Gặp ở tầng 10. Có trận Đấu thử Ma Vũ Điểu trong Cài đặt.
- **Không Kích** (nội tại): lượt 1, 5, 9… bay vào sương đen, không thể bị chọn; lượt kế bổ xuống 20 sát thương mỗi tướng. Toàn đội bắt đầu với 20 Khiên.
- **Phong Nhận:** 150% Công vào một mục tiêu và Chậm, hồi 3. **Long Quyển Phong:** lốc đánh toàn đội 3 lần, tổng 60% Công, hồi 6. Ưu tiên Phong Nhận, rồi Long Quyển Phong, rồi đánh thường.

**Trụ đá và cú bổ nhào** [Chốt cách A: sinh đề từ lời giải]
- Từ lần bay thứ hai, mỗi lần đưa ra một trụ đá nếu còn (tổng 2). Người chơi đánh trụ trong khoảng sát thương yêu cầu để trụ đổ, chắn hoàn toàn cú bổ nhào và làm boss Choáng 1 lượt. Vượt ngưỡng thì trụ vỡ. Có thể chờ hoặc dùng chiêu hỗ trợ.
- Khi mở tương tác, game mô phỏng trên bản sao trận với luật thật (tối đa 100 nhánh, sâu 5 hành động: đánh thường, kỹ năng sát thương, chờ) rồi chọn khoảng ±8% từ kết quả đạt được. Chỉ đưa đề đã kiểm chứng; giữ nguyên đề sau khi công bố.
- **Ấn luôn tùy chọn:** mỗi đề phải có ít nhất một lời giải không dùng Ấn.
- Còn trụ mà chưa xác nhận được lời giải thì boss đáp an toàn, không tiêu trụ. Hết trụ thì Không Kích vẫn gây sát thương.
- Đánh đá không hút máu, không kết liễu, không lan sang boss. Lôi Kiếp đủ trống sẽ đợi boss xuống.

## 3. Ý tưởng chờ dùng

Xem [Bãi đỗ](../BAI-DO.md): kiểu quái khắc chế lối chơi, quái Thanh tẩy theo nhịp, đồng hồ đếm lượt cho miniboss, hình tượng vượn khổng lồ và bọ ngựa yêu, Huyết Sát Kỳ.
