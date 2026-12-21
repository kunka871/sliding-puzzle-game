# Bạch Dạ · các điểm chốt chi tiết

Bản nháp ghi từng điểm chủ dự án chốt khi bàn chi tiết thiết kế của Codex ([PR #34](https://github.com/kunka871/sliding-puzzle-game/pull/34), `thiet-ke/BACH-DA.md`). Bàn xong toàn bộ thì gộp vào thiết kế chính và sổ chốt, rồi Claude mới code.

## Đã chốt

| # | Điểm | Chốt | Nguyên văn |
|---|---|---|---|
| 1 | Lượng truyền qua Huyết Ti | Mỗi lần một đầu tơ **mất máu thật** (sau Khiên), đầu kia nhận **30%** lượng đó: là sát thương nếu đầu kia là địch, là hồi máu nếu là đồng minh. Đánh vào Khiên thì không truyền. | "Chỉ 30% thôi" |
| 2 | Vòng lặp | Sát thương và hồi máu qua tơ **không truyền tiếp**. Đề xuất kèm (chưa nghe phản đối): không kích hiệu ứng khi trúng đòn (Kim Lôi Thương, Giáp phản sét, Dấu Lôi, đốm gió, Địa chấn). | "ko truyền đi truyền lại" |
| 3 | Chỉ số gốc | **Máu 25 điểm → 250 · Công 35 điểm → 50 · Tốc 40 điểm → 8** (đủ 100 điểm, Nhân tộc không thưởng). [Thử]: đo bot khi code xong, xem lại khi chốt giá Tốc. Lần đầu chốt Tốc 9 (270 / 40 / 9), rồi đổi về Tốc 8 để giữ luật chẵn lẻ; điểm Tốc dôi ra đổi sang Công. Muốn 50 Công cần 35 điểm, nên lấy thêm 2 điểm Máu (270 → 250); để nguyên Máu thì 5 điểm dôi không đủ lên bậc Công nào. | "Tôi muốn tốc 9, còn lại công 40 cũng dc" → "giữ luật chẵn lẻ, vậy thì cho nó tốc 8, đổi điểm về công" |
| 4 | Luật chẵn lẻ Tốc | **Giữ**: phe mình Tốc chẵn, địch lẻ, đổi Tốc theo bước 2. | "Tôi phản đối, giữ luật chẵn lẻ" |
| 5 | Hồi chiêu | **Thao Túng 4 lượt, Thiên Hạ Đồng Mệnh 4 lượt.** | "skill 1 hồi 4 turn, skill 2 hồi cũng 4 turn" |
| 6 | Thời hạn tơ | ~~Tơ từ nội tại Se Duyên: 2 lượt.~~ **Sửa 21/12: tơ từ Se Duyên không tự hết hạn**; chỉ mất khi nối người thứ ba (sợi cũ nhất mất), bị Thao Túng dùng, người mang gục hoặc Bạch Dạ gục ("Chốt tơ vĩnh viễn đi, nhân tiện ra lệnh codex làm asset rõ ràng các tình huống lên, tơ cũng rõ lên chút"). **Liên kết mở rộng từ Thiên Hạ Đồng Mệnh: 1 lượt.** **Đếm theo lượt của Bạch Dạ** (tơ có hai đầu nên không áp quy ước "lượt của người nhận"); liên kết 1 lượt nghĩa là sống tới lượt kế tiếp của Bạch Dạ. | "thời gian tác dụng của sợi tơ nội tại là 2 turn, của chiêu 2 là 1 turn" · "Đếm theo lượt BD" |
| 7 | Thao Túng không bắt quái tự đánh chính nó | Đích mới phải khác kẻ bị Thao Túng. | "ko thể bắt quái tự đánh chính nó, như vậy là mất dạy :))" |
| 8 | Boss chống Thao Túng | Boss **được** có cách chống, nhưng phải hợp lý để người chơi không thấy bất công. Cách chống cụ thể còn bàn. | "boss có thể có cách chống thao túng, nhưng cần làm sao cho hợp lý để người chơi ko cảm thấy bất công" |

## Còn bàn (theo thứ tự)

Gộp danh sách của Claude với mục "Cần bàn" trong thiết kế của Codex.

1. Cách boss (và có thể miniboss, tinh anh) chống Thao Túng sao cho công bằng: người chơi phải thấy trước, không mất lượt oan.
2. Đích mới chết hoặc không còn hợp lệ trước lượt quái thì đòn bị Thao Túng xử lý thế nào.
3. Thao Túng so với Khiêu khích; ai bị quái Trả Đũa, Báo Thù nhớ.
4. Bạch Dạ chết thì tơ và lệnh Thao Túng đang chờ còn hiệu lực không.
5. Thiên Hạ Đồng Mệnh khi hai đầu đều là đồng minh; khi có hơn ba địch thì ai chọn hai địch thêm.
6. Gắn tơ lại lên người đang mang tơ có đổi thứ tự hai sợi không; đòn tạo sợi thứ hai có kích liên kết ngay không.
7. Sát thương truyền với Khiên bên nhận, Chiến Ý (Chốt 2 đã loại các hiệu ứng khi trúng đòn).
8. Đồng Sinh Giáp khi người đeo cũng có tơ.
9. Tên "Huyết Ti" (trùng chữ Huyết với Huyết Luyện).

## Ghi chú kèm

- Quái lệch luật chẵn lẻ đã đổi Tốc ở v1.2.1 (nhánh `claude/bo-chieu-v1.2`): Quỷ Nha 7, Lữ Khách 5, Thạch Tâm 3, điểm chênh bù vào Máu. Địa Hỏa Long Tốc 6 → 5 ở v1.2.2.

## Boss chống khống chế (đang bàn)

Chủ dự án bác đề xuất "boss chỉ kháng Thao Túng ở chiêu lớn": "Ko nên là kháng mỗi thao túng, nó hơi nghèo nàn về tư duy".

Hướng Claude đề xuất lại: một luật chung cho **mọi khống chế** (Thao Túng, Khiêu khích, Choáng, Chậm…), không riêng Thao Túng.
1. **Khống chế boss có giá (phản chế):** boss không miễn, nhưng mỗi boss có một phản ứng riêng khi bị khống chế, hiện trước trong bảng thông tin boss. Ví dụ Địa Hỏa Long bị Thao Túng thì đốt tơ, Bạch Dạ dính Thiêu Đốt; Ma Vũ Điểu bị Choáng thì lượt sau bay lên. Người chơi tự cân: khống chế có đáng cái giá không.
2. **Ý Chí (chống khóa liên tục):** boss có thanh Ý Chí. Mỗi lần bị khống chế, lần sau yếu đi hoặc ngắn đi; hồi dần theo lượt boss. Tránh cảnh cả đội khóa boss suốt trận.
3. **Cửa sổ khống chế:** boss chỉ bị khống chế trọn vẹn trong lúc bị hạ thế (ví dụ sau khi trụ đá đổ). Gắn khống chế với các câu đố có sẵn.

Chủ dự án chọn hướng riêng: "Khi sắp tung 1 số chiêu cố định boss sẽ gồng, trong khoảng gồng đó nó sẽ miễn 1 số loại khống chế".

Claude làm rõ để chốt:
- Gồng hiện trên ý định của boss, từ lúc boss chọn chiêu tới lúc tung, kèm danh sách khống chế bị miễn (ví dụ "Gồng · miễn Thao Túng, Choáng").
- Miễn gì là tùy từng chiêu, ghi sẵn trong bảng thông tin boss. Nút khống chế bị miễn mờ đi kèm lý do.
- Lựa chọn của người chơi: khống chế trước khi boss vào gồng, dùng loại khống chế không bị miễn, hoặc chuẩn bị đỡ chiêu.
- Đề xuất thêm: **phá gồng**. Gây đủ sát thương trong lúc gồng thì chiêu yếu đi (giống ngưỡng trụ đá).

Chốt (21/12): boss có trạng thái "sắp tung chiêu mạnh" (tên chưa chốt, không gọi là "gồng"), trong lúc đó miễn một số loại khống chế. **Tạm thời áp cho Địa Hỏa Long khi tung chiêu 2 (Địa Hỏa Cuồng Triều) và Ma Vũ Điểu khi tung chiêu 2 (Long Quyển Phong).** Phá gồng để sau. Nguyên văn: "Ko nên gọi là gồng mà gọi là gì đó, kiểu như sắp tung chiêu mạnh ấy, phá gồng thì để sau, tạm thời địa hoả long sẽ gồng khi tung chiêu 2, con chim kia cũng thế". Còn chốt: tên gọi, danh sách khống chế bị miễn.

Tên tạm: **Miễn khống chế** ("Tạm gọi là miễn khống chế, sửa sau").

Chốt (21/12): **miễn mọi khống chế** (Thao Túng, Khiêu khích, Choáng, Chậm), cân đối lại sau. Nguyên văn: "Ko, miễn hết đi, chúng ta sẽ cân đối lại sau".

## Mặc định tạm khi code (v1.3.0, [Thử])

Chủ dự án cần chơi thử ngay ("code sẵn con bạch dạ chờ codex có asset thì lăp vào luôn, tôi cần chơi tuhwr"). Các điểm còn bàn ở trên được Claude chọn mặc định để code; chơi thử xong thì bàn lại từng điểm.

| Điểm còn bàn | Mặc định trong v1.3.0 |
|---|---|
| Đích mới gục hoặc không hợp lệ (bay, Ẩn thân) trước lượt quái | Lệnh Thao Túng bỏ, quái chọn đích như thường. Lệnh chỉ sống tới hết lượt kế của quái. |
| Thao Túng so với Khiêu khích, quái ghi nhớ | Thao Túng thắng Khiêu khích. Quái đánh đồng đội của nó thì không ai bị ghi nhớ (Trả Đũa, Báo Thù chỉ nhớ đòn từ phe kia). |
| Hành động nào đổi được đích | Đánh thường, chiêu đơn (Đòn nặng, Trảo, Phong Nhận của Ma Vũ Điểu), Nuốt (chỉ sang tướng khác). Đòn diện rộng của Phong Linh đổi sang cả phe của đích mới. Vỏ sương của Giáp Trùng thành Khiên 20% máu tối đa cho riêng đích mới. Bay, bổ, choáng, tiêu hóa, Cuồng Triều, Long Quyển Phong: không đổi được. |
| Bạch Dạ gục | Mất hết tơ và liên kết. Lệnh Thao Túng đã đặt vẫn chạy. |
| Thiên Hạ Đồng Mệnh hai đầu đồng minh | Không dùng được (nút mờ). |
| Hơn ba địch thì ai được nối thêm | Địch ban đầu, rồi thêm theo thứ tự ô. Người chơi chưa chọn. |
| Nối lại người đang có tơ | Sợi đó thành sợi mới nhất (tơ không tự hết hạn từ v1.3.1). Đòn tạo sợi thứ hai không truyền ngay (tơ gắn sau đòn). |
| Sát thương truyền gặp Khiên bên nhận | Khiên đỡ trước. Không tích Chiến Ý, không kích Kim Lôi Thương, Giáp phản sét, Dấu Lôi, đốm gió, Địa chấn. Phá Khiên của Thôn Thiên bằng tơ vẫn cứu được tướng bị nuốt. |
| Nguồn mất máu nào kích tơ | Đòn đánh, sét lan Ấn Lôi, Thiêu Đốt, Hắc Vụ, phần gánh của Đồng Sinh Giáp. Không tính Nợ, kết liễu, mất máu khi đứt Đồng Sinh. |
| Đồng Sinh Giáp và tơ | Cả hai cùng chạy: phần gánh của Đồng Sinh là máu mất thật nên kích tơ của người gánh. |
| Vị trí | Hàng sau ô 3. |
| Tên "Huyết Ti" | Giữ tạm. |

