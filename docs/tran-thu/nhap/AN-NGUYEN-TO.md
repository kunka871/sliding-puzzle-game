# Ấn nguyên tố làm lại · bản nháp

**Làm sau** (chủ dự án dặn "Cái này để làm sau, đừng quên nhé", 21/12). Lúc đầu bàn bỏ Ấn, cuối cùng chốt giữ Ấn và đổi cách tích. Chưa chốt chi tiết. Bàn xong thì sửa `thiet-ke/CHIEN-DAU.md` mục 4, chuyển phần cũ sang `luu-tru/THIET-KE-CU.md`, rồi Claude mới code.

## Đã chốt

| # | Điểm | Chốt | Nguyên văn |
|---|---|---|---|
| 1 | Giữ Ấn, đổi cách tích | Bỏ "3 đòn cùng hệ trên một mục tiêu". Mỗi hệ một bình của đội; sát thương hệ đó đổ vào bình, đầy bình thì nhận bùa lợi (Ấn) của hệ, gắn vào đòn đánh. Khó tích hơn, thưởng giá trị hơn. | "thay vì 3 đòn 1 hệ thì đổi lại thành sát thương 1 hệ đủ fill 1 bình nguyên tố thì cho bùa lợi của nguyên tố đó" |
| 2 | Nguồn sát thương có hệ | **Không gán hệ cho chiêu của tướng.** Hệ đến từ **vật phẩm**. ~~Mỗi tướng chỉ dùng được vật phẩm của một số hệ hợp với nó~~ (bỏ ở điểm 3–4). | "Ko cần gán, chúng ta sẽ để item lo việc đó, và mỗi tướng sẽ tương thích với 1 số item mang nguyên tố nhất định thôi để tránh xảy ra việc như HL hệ thuỷ (ko phù hợp)" |
| 3 | Kết hợp và kháng | **Cho kết hợp hết** (bỏ giới hạn hệ theo tướng ở điểm 2, xem điểm 4). Có **một vật phẩm chuyển sát thương thường thành sát thương nguyên tố**. Quái có **kháng sát thương vật lý hoặc nguyên tố**, ảnh hưởng nhỏ, ví dụ 25%. Làm sau. | "Ko, cho kết hợp hết đi, sẽ có 1 item cho phép chuyển đổi sát thương thành sát thương nguyên tố, quái cũng nên có khắc chế sát thương vật lý hoặc sát thương nguyên tốt nhưng nên ảnh hưởng nhỏ thôi, ví dụ 25%. Cái này để làm sau, đừng quên nhé" |
| 4 | Ai mang được hệ | **Tướng nào cũng mang được vật phẩm có hệ** (trả lời chỗ chưa rõ ở điểm 3). Riêng **Linh tộc có hệ sẵn, không đổi được**: đó là đặc thù của tộc (Lục Thiểm hệ Lôi; quái Linh như Phong Linh, Thạch Tâm, Địa Hỏa Long cũng mang hệ). | "con nào cũng mang item có hệ được, nhưng ví dụ linh tộc có sẵn hệ rồi thì ko thể đổi được, nó sẽ là đặc thù của tộc" |
| 5 | Linh tộc và đồ có hệ | **Đồ trùng hệ: bình hệ đó đầy nhanh hơn** (Cộng hưởng; mức, ví dụ ×1,5, đo sau). **Đồ khác hệ:** không đổi được hệ của Linh, nhưng các tác dụng khác của món vẫn có. Không cộng thẳng sát thương. | "Bình đầy nhanh hơn, và mang đồ khác hệ thì chỉ ko đổi hệ của linh tộc nhưng đồ vẫn có tác dụng nếu có" |

## Hướng của chủ dự án (21/12)

Bỏ hệ thống Ấn khỏi game, giữ hiệu ứng cốt lõi của từng Ấn và đưa thẳng vào tướng phù hợp. Không làm tương sinh tương khắc.

Nguyên văn: "Hiện tại ngũ hành không có tương sinh khắc mà hệ chỉ có những tác dụng nhất định, và nó cũng tương đối là vô dụng, cả cái cách tích Ấn cũng khó hiểu và mù mờ" · "Tôi ko thích hướng này, tôi đang có suy nghĩ bỏ hệ thống Ấn ra khỏi game nhưng giữ lại hiệu ứng cốt lõi của nó và cho thẳng vào tướng phù hợp".

## Hiệu ứng Ấn và chỗ có thể nhận

| Ấn | Hiệu ứng cốt lõi | Chỗ hợp |
|---|---|---|
| Hỏa | +50% sát thương đòn | Đã có ở thế Công của HL; để dành cho đồ hoặc tướng bùng nổ |
| Lôi | 25% sát thương lan sang mọi địch khác | Lục Thiểm (đã có Dấu Lôi lan) |
| Mộc | Hồi máu theo sát thương gây ra | HL đã có hút máu; tướng hồi máu sau này |
| Thủy | Gây Chậm | Tướng khống chế sau này |
| Kim | Bỏ qua Khiên, hoặc gây Lộ Sơ Hở | Vô Ảnh (đã có Sơ Hở) |
| Thổ | Nhận Khiên theo sát thương gây ra | Tank Yêu tộc (tướng 5) |
| Phong | Được Nhanh | Tướng nhịp lượt sau này |

## Chỗ phải sửa khi bỏ

- Lục Thiểm: mọi đòn Lôi đang tạo Ấn Lôi cho đội; Lôi Kiếp cho 1 Ấn Lôi; tia lan của Ấn Lôi cho trống.
- Quái mang hệ (Phong Linh, Thạch Tâm, Địa Hỏa Long) đang tạo và tự dùng Ấn.
- Trụ đá: đề có tính đến Ấn.
- Lưu Ấn qua trận, thanh Ấn trên giao diện, các test liên quan.

## Còn bàn

1. Giữ hệ làm nhãn (cho kháng, miễn nhiễm như Địa Hỏa Long không nhận Hỏa) hay bỏ luôn hệ.
2. Lục Thiểm thay phần Ấn Lôi bằng gì.
3. Hiệu ứng nào đưa vào tướng nào (bảng trên).

## Giữ hệ thì làm gì (đang bàn)

Chủ dự án đưa hai hướng: "tương sinh khắc cho thêm dmg -> đơn giản nhưng ko ấn tượng, tương sinh khắc cho thêm hiệu ứng -> phức tạp nhưng mở ra cơ chế".

Nhận xét của Claude:
- Cả hai hướng cần **hai đầu đều có hệ**: hệ của đòn và hệ của mục tiêu. Hiện chỉ vài quái có hệ, tướng không mang hệ (quyết định 14/12), chỉ Lục Thiểm có chiêu hệ Lôi. Muốn sinh khắc có nghĩa thì phải gán hệ rộng cho quái, và tướng hoặc đội phải có nhiều hệ để chọn.
- Thêm sát thương thuần: người chơi không đổi được hệ của chiêu, nên đây chỉ là trận này dễ, trận kia khó, không tạo lựa chọn trong trận. Lựa chọn chỉ nằm ở chọn đội hoặc đường đi.
- Thêm hiệu ứng: mở cơ chế, nhưng 5 hệ × 5 hệ là 25 cặp phải nhớ.

Đề xuất đường giữa:
- Mỗi tướng mang một hệ, quái mang hệ.
- Chỉ **tương khắc** kích hiệu ứng. Hiệu ứng **cố định theo hệ của người đánh**, lấy từ Ấn cũ (Thủy gây Chậm, Kim bỏ qua Khiên, Thổ nhận Khiên…). Người chơi chỉ nhớ 5 hiệu ứng và một vòng khắc.
- Vòng khắc: Kim khắc Mộc, Mộc khắc Thổ, Thổ khắc Thủy, Thủy khắc Hỏa, Hỏa khắc Kim. Lôi và Phong xếp vào Mộc theo Bát Quái (Chấn, Tốn).
- Tương sinh để sau. Có thể làm theo nghĩa "nuôi": đánh địch bằng hệ sinh ra nó thì nó được lợi.
- Đổi quyết định 14/12 "không gán hệ cho nhân vật". Hệ quái nên hiện trước trên bản đồ, để chọn đội và đường đi có nghĩa (gắn với thiết kế run 30 trận).

Chủ dự án bác đường giữa: "Nhưng ko có map nào chỉ có quái của 1 hệ, hơn nữa cũng chỉ khác tăng dmg ở chỗ là hiệu ứng, ko có giá trị lựa chọn".

Claude đồng ý. Kết luận: hệ cố định trên tướng và quái chỉ tạo lựa chọn lúc chọn đội, không tạo lựa chọn trong trận. Hệ muốn có lựa chọn trong trận thì phải là trạng thái thay đổi được (ví dụ nhiễm hệ), mà hướng đó chủ dự án đã không ưng. Đề xuất: bỏ hệ như một cơ chế chung, chỉ giữ làm màu sắc, hình ảnh. Nội tại riêng của quái (như Địa Hỏa Long không nhận sát thương từ chiêu lửa) viết thẳng vào quái đó.

Chủ dự án: "Từ từ, bỏ cuộc sớm thế, nghĩ kỹ xem". Claude nghĩ lại từ chỗ: lựa chọn trong trận cần thứ **thay đổi theo thời gian** và **nhìn thấy trước**. Game đã có sẵn hai thứ như vậy: ý định của quái (hiện trước đòn sắp đánh) và thanh lượt.

### Hướng A · Phá chiêu theo hệ (Claude nghiêng về hướng này)

- Hệ gắn vào **từng đòn**, không gắn vào con quái. Ý định của quái hiện cả hệ của đòn sắp đánh (ví dụ "Trảo 180 · Hỏa").
- Trước khi quái ra đòn, đánh nó bằng hệ **khắc** hệ của đòn đó thì **phá chiêu**: đòn yếu đi hoặc mất hiệu ứng (Thủy dập đòn Hỏa).
- Đánh nó bằng hệ **sinh** hệ của đòn đó thì **nuôi chiêu**: đòn mạnh lên. Phải né.
- Trận lẫn nhiều hệ chính là chỗ có lựa chọn: lượt ít, nhiều đòn nguy hiểm sắp tới, phải chọn dập đòn nào, bằng ai, trước lượt quái nào; con nào đang nguy hiểm nhưng không ai khắc được thì phải dùng cách khác.
- Tướng tank có thể đổi hệ của chính mình để khắc đòn đang nhắm vào mình.

### Hướng B · Vòng tương sinh theo thứ tự hành động

- Sân có một trạng thái chung: hành của hành động vừa xong (một biểu tượng duy nhất).
- Hành động kế tiếp thuộc hành được sinh ra thì được thưởng (Mộc → Hỏa → Thổ → Kim → Thủy → Mộc). Hành khắc thì cắt vòng.
- Đòn của quái cũng đổi hành của sân, nên phải tính theo thanh lượt.
- Lựa chọn: đi theo vòng để lấy thưởng, hay cắt vòng để làm việc cần làm.

Chủ dự án hỏi: "Phá chiêu thì lấy đâu ra hệ tương khắc mà phá". Đội 3–4 tướng, mỗi tướng hệ cố định, thì nhiều đòn không ai khắc được.

Ba nguồn hệ Claude đưa ra:
1. **Bộ chiêu nhiều hệ:** mỗi tướng có 2–3 hệ trên các chiêu. Đội vẫn hổng, và bó tay thiết kế tướng.
2. **Đồ cho hệ:** đồ đổi hệ đòn thường. Chọn đồ để phủ hệ thành lựa chọn của run. Trong trận vẫn có thể không có hệ cần.
3. **Ngũ hành luân chuyển (Claude nghiêng về):** mỗi tướng mang một hành hiện tại, mỗi lần hành động chuyển sang hành kế tiếp theo vòng tương sinh (Mộc → Hỏa → Thổ → Kim → Thủy → Mộc). Hành lượt này và lượt sau hiện trên đầu tướng. Ai cũng có đủ 5 hành, chỉ khác lúc nào, nên bài toán thành **canh thời điểm trên thanh lượt**: tướng nào tới lượt mang đúng hành khắc đòn quái sắp đánh. Tướng riêng (như tank) có thể nhảy hành hoặc giữ hành.

Chủ dự án: "Ý tưởng này ko wow lắm". Claude dừng đề cơ chế mới, hỏi lại cảm giác đích trước: "wow" là kiểu nào (lật ngược sức mạnh của địch, phản ứng dây chuyền, hay tự khám phá ra combo).

Chủ dự án: "Thử hết xem". Nguyên tắc chung cho cả ba: **hệ đến từ quái** (đòn quái, bản thân quái), nên không còn chuyện đội thiếu hệ, và trận lẫn nhiều hệ là có lợi.

### Kiểu 1 · Lật ngược: Hút hành, trả đòn
- Đòn quái mang hệ. Tướng đỡ được đòn hệ (bằng Khiên, né, hoặc tank hứng) thì **hút hành** của đòn đó.
- Đòn kế của tướng mang hành vừa hút, kèm hiệu ứng của hành (Hỏa đốt, Thủy làm Chậm…). Ném vào quái bị hành đó khắc thì mạnh gấp bội.
- Ví dụ: tank hứng Trảo Hỏa của rồng, hút Hỏa, ném vào quái Kim (Hỏa khắc Kim).
- Lựa chọn: ai đỡ đòn nào để lấy hành gì, ném vào ai, ném ngay hay giữ.
- Ăn khớp tướng 5: "ăn đòn có lời", lời chính là hành hút được.

### Kiểu 2 · Dây chuyền: Ngũ hành băng hoại
- Mỗi quái mang một hành. Quái chết thì **nổ hành của nó**, gây sát thương lớn lên các quái bị hành đó khắc. Quái bị nổ mà chết thì nổ tiếp.
- Lựa chọn: thứ tự hạ quái, đánh yếu con nào trước để chuỗi chạy hết. Giao diện hiện mũi tên "giết con này thì nổ lên con kia".
- Rủi ro: quái cũng có thể nổ lên nhau theo cách người chơi không muốn (ví dụ làm mất con đang bị Thao Túng).

### Kiểu 3 · Khám phá: Hành của đội
- Mỗi tướng và một số đồ mang hành. Đội có cặp tương sinh thì mở thêm hiệu ứng cho cặp đó (Mộc sinh Hỏa: chiêu của tướng Hỏa được thêm gì đó). Danh sách cặp đã mở ghi vào sổ.
- Lựa chọn nằm ở chọn đội và chọn đồ, ít lựa chọn trong trận. Cần nhiều tướng mới thấy hay.

## Hướng chủ dự án chọn bàn: giữ Ấn, đổi cách tích (đang bàn)

Nguyên văn: "hay là giữ lại cơ chế cũ, nhưng thay đổi 1 chút, thay vì 3 đòn 1 hệ thì đổi lại thành sát thương 1 hệ đủ fill 1 bình nguyên tố thì cho bùa lợi của nguyên tố đó, áp dụng vào đòn đánh, như vậy ko thay đổi nhiều nhưng nó sẽ khó tích ấn hơn và phần thưởng sẽ giá trị hơn?" (không theo ba kiểu wow ở trên).

- Mỗi hệ một bình của đội. Sát thương hệ đó gây ra đổ vào bình, đầy bình thì nhận một bùa lợi (Ấn) của hệ, gắn vào đòn đánh như cũ.

Nhận xét của Claude:
- Sửa được: bình hiện rõ mức đầy, hết cảnh đếm 3 đòn ngầm trên từng mục tiêu. Đòn mạnh đổ nhiều hơn đòn yếu.
- Chưa sửa: chỉ Lục Thiểm gây sát thương có hệ (Lôi), nên thực tế chỉ bình Lôi đầy. Sáu bình kia không đầy, hệ vẫn vô dụng như trước.
- Cần chốt thêm: dung tích bình; bùa lợi mạnh lên bao nhiêu khi khó tích hơn; quái có bình không; sát thương từ Ấn có đổ vào bình không (cũ: không, để Ấn không tự đẻ Ấn); lưu bình qua trận; hiện 7 bình trên màn hình nhỏ thế nào.

### Bảng hệ hợp với từng tướng (đề xuất, chủ dự án không chốt; xem điểm 3)

| Tướng | Hệ hợp | Lý do |
|---|---|---|
| Vô Ảnh | Kim, Phong | Dao, nhanh như gió |
| Lục Thiểm | Lôi, Phong | Phong lôi đi đôi |
| Huyết Luyện | Hỏa, Thổ | Huyết khí nóng, thân thể như đá |
| Bạch Dạ | Thủy, Mộc | Tơ mềm, ma mị, sinh khí |

Đủ 7 hệ, Phong dùng chung cho hai tướng.

### Hiệu ứng riêng theo tướng (đề xuất hai lớp, chủ dự án không chốt; xem điểm 3)

Chủ dự án: "Nếu chi tiết hơn thì có thể có hiệu ứng riêng nữa, nhưng khối lượng là khổng lồ vì quá nhiều tổ hợp".

Đề xuất của Claude để giữ khối lượng tăng tuyến tính, không bùng tổ hợp:
- Lớp 1, làm trước: mỗi hệ một hiệu ứng chung (bảng Ấn cũ), dùng cho mọi tướng.
- Lớp 2, làm sau khi lớp 1 chơi ổn: mỗi tướng chỉ có hiệu ứng riêng với **2 hệ hợp** của nó. 4 tướng thành 8 hiệu ứng riêng; mỗi tướng mới thêm 2.
- Không làm hiệu ứng riêng cho từng món đồ ghép với từng tướng.
