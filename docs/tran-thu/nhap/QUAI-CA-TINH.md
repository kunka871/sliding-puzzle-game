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

## Tạm ghi 26/12 (còn có thể đổi)

Chủ dự án: "Tạm ghi lại như thế, có thể còn có thay đổi". Chưa giao code.

### Quái Mê Vụ có hai bản

- **Bản thường** là quái hiện có, gặp đầu run để làm quen. **Bản tiến hóa** do màn sương ảnh hưởng sâu hơn, gặp về sau. Nguyên văn: "những con có chữ Mê Vụ có thể tiến hoá trong màn sương, mấy con cơ bản sẽ xuất hiện đầu game theo diện làm quen, sau này nó mạnh hơn thì cũng phù hợp bối cảnh".
- **Tính cách:** bản tiến hóa hung hăng hơn. Nguyên văn: "thiết giáp trùng là phiên bản hung hăng hơn của giáp trùng".
- **Mỗi quái một luật riêng**, dùng chung cách báo trước. Claude bỏ đề xuất thanh "đánh trúng 3 đòn" cho mọi quái; chủ dự án bàn tiếp theo hướng này, chưa nói chốt.
- Bốn ý tưởng gốc cho bản tiến hóa: [PR #51](https://github.com/kunka871/sliding-puzzle-game/pull/51).

Đề xuất của Claude, chủ dự án chưa trả lời riêng:

- Tiến hóa thay cho phần tăng máu theo tầng (hiện tối đa 30%), để game khó lên mà trận không dài ra.
- Tầng 1–3 toàn bản thường, tầng 4–6 mỗi trận một con tiến hóa, tầng 7–9 hai con.
- Bản tiến hóa đổi cách đánh, không chỉ tăng số. Nhìn dáng hoặc màu là phân biệt được.

### Thiết Giáp Trùng (Giáp Trùng tiến hóa)

| | Giáp Trùng | Thiết Giáp Trùng |
|---|---|---|
| Vai | Bảo vệ đồng đội | Quả bom hẹn giờ |
| Khiên | Cho mình và đồng đội ít máu nhất, 20% máu tối đa mỗi con | Chỉ cho mình, 150 (20% máu tối đa) |
| Đến lượt kế mà Khiên còn | Không có gì thêm | Nổ lên cả đội người chơi, sát thương mỗi tướng bằng nửa Khiên còn lại (tối đa 75) |

- **Phá hết Khiên** trước lượt kế của nó thì không nổ.
- **Nổ ngược:** một tướng phá trọn Khiên trong một lượt của mình thì vụ nổ dội về phe quái, 75 mỗi con, tính cả nó. Khiên phải còn nguyên lúc bắt đầu lượt đó.
- **Thao Túng:** đến lượt nó, phần Khiên còn lại chuyển sang người được chọn, không nổ. Cần thêm luật, vì hiện Thao Túng không bẻ được Vỏ Sương.
- **Cách khác:** dựng Khiên hoặc Giáp để đỡ, chịu đòn rồi hồi lại, bào bớt cho nổ nhẹ đi.
- **Vì sao chỉ một Khiên:** hai Khiên khó nhớ cái nào nổ và thêm khoảng 90–105 điểm phải đánh mỗi lần, làm trận dài ra. Chủ dự án: "nếu nó buff cho 2 con thì khá phiền phức nhỉ?".

Sát thương trong một lượt lên Khiên (v1.3.1 `8740b7e`, không trang bị, không Ấn). Mốc 150 để chiêu lớn vừa đủ phá trọn, đánh thường thì không:

| Tướng | Đánh thường | Chiêu lớn |
|---|---|---|
| Huyết Luyện | 60 | Toái Cốt 60 / 240 / 510 khi có 0 / 60 / 150 Chiến Ý; đủ 150 từ 30 Chiến Ý |
| Vô Ảnh | 70, chí mạng 105 | Đoạt Mệnh 175, chí mạng 263 |
| Lục Thiểm | 70 | Khu Lôi Quyết 210 với 3 trống; Lôi Kiếp (6 trống) 140 lên mỗi quái |
| Bạch Dạ | 50 | Không có, dùng Thao Túng |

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

1. Bản tiến hóa của Lữ Khách, rồi Phong Linh, Quỷ Nha.
2. Bản tiến hóa xuất hiện ở tầng nào, có thay phần tăng máu theo tầng không, quan hệ với bậc Tinh anh.
3. Số quái mỗi trận thường và Tinh anh sau khi làm lại.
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
