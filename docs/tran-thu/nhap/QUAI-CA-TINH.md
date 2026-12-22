# Quái có cá tính · đòn mạnh có báo trước

Bản nháp làm lại quái thường và Tinh anh. Bàn từng điểm một với chủ dự án. Bàn xong toàn bộ thì gộp vào thiết kế chính ([QUAI.md](../thiet-ke/QUAI.md)) và sổ chốt, rồi Claude mới code.

## Vì sao làm

Chủ dự án chơi trọn một run với Bạch Dạ, Huyết Luyện, Vô Ảnh (v1.3.1, 21/12):

- Trận kéo dài vô nghĩa: Bạch Dạ hồi máu mỗi lượt, Huyết Luyện tích Chiến Ý lâu, đội không thua được nhưng giết chậm. Bot đo: đội có Bạch Dạ đánh Tinh anh lâu hơn khoảng 40%.
- Thao Túng yếu vì "đa số mob chẳng có skill nào ra hồn": trong sáu quái thường và Tinh anh chỉ Lữ Khách (Đòn nặng 200%) là đích đáng bẻ hướng.
- Mỗi lượt thiếu sức nặng. Chủ dự án: sức nặng đến từ sinh tồn hoặc giải quyết địch.

Đã đo và chưa chọn (số liệu ở [phụ lục](#phụ-lục-số-đo-bot-2112)): giảm hồi chung, đổi 10% Máu quái sang Công, tăng sát thương cả hai phe, quái nổi giận dần theo lượt, đổi hồi lấy sát thương cho Bạch Dạ. Chủ dự án không muốn sửa quái để chiều một tướng, mà tăng áp lực từ phía quái theo cách người chơi phải giải.

## Đã chốt

| # | Điểm | Chốt | Nguyên văn |
|---|---|---|---|
| 1 | Hướng tăng áp lực | **Quái có đòn mạnh báo trước.** Người chơi giải đòn để giảm sát thương hoặc hủy đòn. Không sửa quái để hợp riêng một tướng. | "chúng ta buff quái mạnh lên, nhưng buff theo kiểu cho chúng nó những đòn mạnh có chỉ báo, người chơi phải giải nó theo những cách khác nhau, ví dụ đòn sẽ bị giảm dmg hoặc hủy nếu hoàn thành dc minigame (hoặc là điều kiện nào đó)" · "tôi ko nghĩ nên sửa quái để phù hợp 1 con tướng" |
| 2 | Cách giải | **Điều kiện trong luật trận**, dùng công cụ sẵn có (sát thương, khống chế, đổi hướng, Khiên…). Không dùng minigame thao tác tay. | "Đúng" (trả lời câu hỏi minigame thao tác tay hay điều kiện trong luật trận) |
| 3 | Đội hình | **Làm lại màn để mỗi quái có cá tính.** Được giảm số quái mỗi trận nếu tăng chất lượng; độ khó tăng lại sau bằng cách thêm quái. | "có thể sẽ thiết kế màn chơi lại để mỗi con quái có cá tính hơn, ít quái đi cũng đc nếu nó tăng chất lượng game lên, sau đó lại tăng độ khó bằng cách thêm lại quái" |

## Đề xuất chưa chốt (Claude)

- Báo trước qua ô ý định có sẵn, ít nhất một lượt, hiện điều kiện giải và tiến độ.
- Mỗi đòn mạnh giải được bằng 2–3 cách để tướng nào cũng có vai: dồn sát thương (Lục Thiểm, Vô Ảnh), khiêu khích (Huyết Luyện), Thao Túng hoặc tơ (Bạch Dạ), Khiên.
- Giải một phần thì giảm đòn, giải trọn thì hủy đòn và có thưởng nhỏ (ví dụ quái lộ sơ hở). Không giải thì đau nhưng không chết ngay.
- Tiền lệ trong game: Ma Vũ Điểu (đánh trụ đá đúng khoảng → chặn cú bổ, chim choáng), Thôn Thiên (phá Khiên trong 3 lượt → cứu người bị nuốt). Bãi đỗ có ý "Đồng hồ đếm lượt" (đòn 300% báo trước mục tiêu), mở lại theo hướng này.

## Hiện trạng quái thường và Tinh anh

| Quái | Chiêu hiện tại | Thao Túng bẻ được |
|---|---|---|
| Mê Vụ Quỷ Nha | không có | chỉ đổi một đòn thường |
| Mê Vụ Giáp Trùng | Vỏ sương: 2 lượt một lần tạo Khiên 20% máu cho mình và đồng đội ít máu nhất | không nhắm ai |
| Mê Vụ Phong Linh | Phong Nhận: đủ 4 đốm gió thì đánh cả đội 100% Công | đòn diện rộng |
| Mê Vụ Lữ Khách | Đòn nặng: lượt 3, 6, 9… chém một tướng 200% Công | **có** |
| Thạch Tâm (Tinh anh) | Địa chấn: Khiên vỡ thì đánh cả đội 45% Công | phản ứng, không bẻ được |
| Mê Vụ Liệp Khuyển (Tinh anh) | Thị Huyết: tăng Công sau mỗi lượt | chỉ đổi đánh thường |

## Câu hỏi mở (bàn lần lượt)

1. Khung chung cho mọi quái (một cơ chế giải chung, mỗi quái thêm cách riêng) hay mỗi quái một kiểu riêng hoàn toàn.
2. Số quái mỗi trận thường và Tinh anh sau khi làm lại.
3. Từng quái: đòn mạnh, thời điểm báo, các cách giải, thưởng khi giải.
4. Cân lại Bạch Dạ sau khi có quái mới (đề xuất đang chờ: Se Duyên hồi 60%, đánh 150% Công).

## Phụ lục · số đo bot 21/12

Bot `POL.smart`, 60 trận Tinh anh mỗi ô, trận đơn không trang bị. "Thời gian" là đồng hồ trận lúc kết thúc.

| Phương án | HL+VA+BD | HL+LT+BD | HL+VA+LT |
|---|---|---|---|
| Hiện tại | thắng 46 · thời gian 174 · máu còn 45% | 53 · 163 · 53% | 55 · 125 · 43% |
| Giảm hồi chung 30% | 43 · 174 · 32% | 50 · 163 · 39% | 55 · 125 · 40% |
| Đổi 10% Máu quái sang Công | 38 · – · 35% | 49 · – · 47% | 44 · – · 28% |
| Sát thương cả hai phe +20% | 57 · 121 · 54% | 54 · 137 · 51% | 50 · 119 · 38% |
| Quái nổi giận +20% mỗi nấc sau thời gian 100 | 36 · 176 · 31% | 49 · 163 · 44% | 53 · 124 · 39% |
| Se Duyên hồi 60%, đánh 160% | 49 · 164 · 38% | 53 · 161 · 47% | – |

Bot thấy đồng minh mất máu là hồi và không đổi lối đánh khi bị ép, nên các số trên chỉ cho xu hướng.
