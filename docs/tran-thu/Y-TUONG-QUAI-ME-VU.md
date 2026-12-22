# Bốn loài quái Mê Vụ · Ý tưởng gốc để bàn từng con

**[Mở]** Chủ dự án muốn lưu cả bốn ý tưởng trước khi chọn phiên bản cho từng loài. Giữ các con số và phần thưởng ban đầu để tiện đối chiếu. Chưa đo cân bằng, chưa giao triển khai.

Đọc cùng [Quái có cá tính](nhap/QUAI-CA-TINH.md) và [thiết kế quái hiện hành](thiet-ke/QUAI.md). Mỗi đòn mạnh cần báo trước và có nhiều cách xử lý bằng luật chiến đấu sẵn có. Khi bàn từng con, thử trước với Huyết Luyện, Vô Ảnh và Lục Thiểm, không cần trang bị riêng. Bạch Dạ mở thêm lựa chọn.

## Mốc đối chiếu trước khi thiết kế lại

Chỉ số tầng đầu theo [v1.3.1 · 8740b7e](https://github.com/kunka871/sliding-puzzle-game/blob/8740b7e59c79b6360ad936440f09743b6f4bd187/games/tran-thu/index.html#L430-L435). Hành vi chọn đích được bốc khi vào trận theo trọng số từng loài.

| Loài | Máu / Công / Tốc | Kỹ năng trong v1.3.1 | Câu hỏi của bản đề xuất |
|---|---|---|---|
| Giáp Trùng | 750 / 30 / 3 | Mỗi 2 lượt dựng Khiên cho mình và đồng đội có tỷ lệ máu thấp nhất, mỗi lớp bằng 20% máu tối đa người nhận | Phá Khiên của ai? |
| Quỷ Nha | 510 / 30 / 7 | Chỉ đánh thường, Tốc cao | Phải ngăn đòn nào để cứu người bị săn? |
| Lữ Khách | 435 / 40 / 5 | Mỗi lượt thứ 3 dùng Đòn nặng, 200% Công vào một tướng | Ai nên đấu và nên giữ chiêu nào? |
| Phong Linh | 525 / 30 / 5 | Phe nó bị đánh trúng thì tích gió. Đủ 4 đốm, lượt kế đánh cả đội 100% Công, kể cả người Ẩn Thân | Dùng đòn nhiều nhát lúc nào? |

## Bốn ý tưởng gốc

### 1. Giáp Trùng · Vỏ Sương

Cứ 2 lượt, Giáp Trùng dựng hai lớp Khiên như bản hiện tại và liên kết chúng lại. Người chơi có đến lượt kế tiếp của Giáp Trùng để xử lý.

- **Phá được một lớp** thì lớp kia cũng vỡ. Hai quái mỗi con mất 15% máu tối đa của chính nó.
- **Cả hai lớp vẫn còn** thì chúng phát nổ. Mỗi tướng chịu sát thương bằng 30% tổng Khiên còn lại. Bào bớt Khiên cũng giúp giảm sát thương.
- **Khi chỉ còn một mình**, Giáp Trùng vẫn dựng Khiên và phát nổ theo lượng Khiên còn lại.

Có thể tập trung vào lớp mỏng hơn, dùng Lôi Kiếp bào cả hai hoặc dùng Ấn Kim xuyên Khiên để Vô Ảnh kết liễu con yếu. Nếu chấp nhận vụ nổ, Huyết Luyện có thể tích Chiến Ý ở thế Thủ, Lục Thiểm có thể lan Giáp bảo vệ cả đội. Bạch Dạ có thể cướp lượt dựng Vỏ Sương.

**Để bàn** · Nếu một con chết do đòn xuyên Khiên thì lớp còn lại ra sao? Khi chỉ còn Giáp Trùng, phá Khiên có làm nó mất 15% máu? Cần cân nhắc lợi ích của việc cố tình chờ nó dựng Khiên.

### 2. Quỷ Nha · Săn Mồi

Sau mỗi đòn đánh thường, Quỷ Nha đánh dấu một tướng theo hành vi của nó. Từ lúc đó đến lượt kế của Quỷ Nha, nếu một quái khác đánh khiến người mang dấu mất máu thật, Quỷ Nha lập tức lao xuống đánh người đó bằng **250% Công**. Mỗi dấu chỉ kích hoạt một lần.

Nếu hết thời gian mà cuộc săn thất bại, Quỷ Nha bị **Lộ Sơ Hở trong một lượt**.

Có thể kéo đòn của quái sắp đánh sang Huyết Luyện, bọc Khiên đủ đỡ trọn, cho Vô Ảnh Ẩn Thân để tránh đòn đơn, giết kẻ sắp đánh hoặc dùng Ấn Thủy đẩy lượt của nó ra sau Quỷ Nha. Nếu người mang dấu đủ sức chịu cả hai đòn, có thể để cuộc săn diễn ra và dùng lượt vào việc khác.

**Để bàn** · Quỷ Nha Tốc 7 có thể tự hết thời gian săn trước khi đồng đội kịp ra tay. Cần xét cả lúc nó đứng một mình và lúc Phong Linh sắp quét qua người Ẩn Thân.

### 3. Lữ Khách · Quyết Đấu và Nhất Trảm

**Quyết Đấu.** Cuối lượt thứ 2, 5, 8… của mình, Lữ Khách thu đao và khóa một tướng. Lượt kế tiếp nó tung **Nhất Trảm**, gây 350% Công, tương đương 140 sát thương ở chỉ số gốc.

Trong lúc vận sức, mỗi điểm sát thương do chính người bị khóa gây lên Lữ Khách làm Nhất Trảm yếu đi một điểm. Nếu sức chém về 0, Lữ Khách mất lượt chém và bị **Lộ Sơ Hở**.

Người bị khóa có thể đấu trực diện bằng Đoạt Mệnh, Khu Lôi Quyết hoặc Toái Cốt. Vô Ảnh có thể Ẩn Thân để đòn hụt. Đồng đội có thể dựng Khiên, Huyết Luyện có thể Khiêu khích để đổi người đấu hoặc ở thế Thủ chịu đòn để tích Chiến Ý. Nếu Lữ Khách có hành vi Trả Đũa, còn có thể sắp xếp ai đánh nó cuối cùng trước lúc thu đao. Bạch Dạ có thể bẻ hướng nhát chém với sức mạnh còn lại.

**Để bàn** · Khi đổi đấu sĩ có giữ phần sức chém đã giảm? Sát thương vào Khiên do Giáp Trùng dựng có được tính? Cần hiển thị đích và sức chém còn lại trong dự báo.

### 4. Phong Linh · Tụ Phong và Phong Nhận

**Tụ Phong.** Mỗi lần phe Phong Linh bị đánh trúng, nó nhận một đốm gió, tối đa 4. Đủ 4 đốm, nó dành lượt kế tiếp để vận sức. Lúc này nó ngừng tích gió. Mỗi nhát đánh trúng chính Phong Linh trong lúc vận sức phá một đốm.

**Phong Nhận.** Đến lượt sau khi vận sức, mỗi đốm còn lại tạo một đợt sát thương bằng 75% Công lên toàn đội, kể cả tướng Ẩn Thân.

| Đốm còn | 4 | 3 | 2 | 1 | 0 |
|---|---:|---:|---:|---:|---:|
| Tổng sát thương mỗi tướng trước làm tròn | 300% Công | 225% | 150% | 75% | Hủy chiêu |

Trong ý tưởng gốc, phá hết cả 4 đốm còn khiến gió phản ngược, gây **150% Công lên toàn bộ phe Phong Linh**.

Đoạt Mệnh phá hai đốm, Lôi Kiếp có thể phá cả bốn. Đánh thường phối hợp hoặc dùng Ấn Thủy để kéo dài thời gian vận sức cũng hữu ích. Có thể cố ý để lại một, hai đốm rồi chuyển sang giết quái khác hoặc dùng Kim Lôi Giáp lan toàn đội. Đòn nhiều nhát vừa nuôi gió trước lúc vận sức, vừa phá gió sau đó.

**Để bàn** · Hủy chiêu đã tiết kiệm bao nhiêu máu cho đội? Có nên thưởng thêm sát thương phản ngược? Ý tưởng đưa ra sau đó là chỉ thưởng khi phá hết trong một hành động. Điều kiện này thiên vị Lục Thiểm, vẫn để mở.

## Hướng bàn tiếp · Hai mức ảnh hưởng của màn sương

Chủ dự án gợi ý một loài có thể có hai phiên bản. Cùng là Giáp Trùng, con bị màn sương ảnh hưởng sâu hơn có thể mang tên **Giáp Trùng +1** hoặc **Thiết Giáp Trùng**. Tên gọi, cách nhận biết, thời điểm xuất hiện và quan hệ với bậc Tinh anh đều đang mở.

Ví dụ để bàn trước với Giáp Trùng, bản thường dạy người chơi đọc xem ai sắp được bảo vệ. Bản nhiễm sâu giữ động tác dựng Khiên quen thuộc rồi thêm liên kết và nguy cơ phát nổ. Người chơi đã biết chiêu cũ có thể nhận ra điều vừa thay đổi.

### Hai điều cần giữ khi bàn từng loài

1. **Số việc phải theo dõi cùng lúc.** Thử ghép một cá thể nhiễm sâu với các cá thể thường. Chẳng hạn, Giáp Trùng thường dựng Khiên cho Lữ Khách đang thu đao. Cả trận chỉ cần một lời cảnh báo về Nhất Trảm. Tránh mặc định cả bốn cơ chế phức tạp cùng xuất hiện.
2. **Giá trị của phần thưởng.** Tách việc giảm thiệt hại, hủy được chiêu và lợi ích cộng thêm. Xem người chơi đã tốn lượt, tài nguyên hay chấp nhận rủi ro gì để đạt kết quả. Mỗi loài có thể có mức thưởng khác nhau.

Bắt đầu với Giáp Trùng. Sau khi bàn xong từng loài mới chọn cách ghép đội và đo lại nhịp trận. Bốn ý tưởng phía trên là mốc đối chiếu cho các lần sửa sau.
