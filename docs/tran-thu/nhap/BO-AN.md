# Bỏ hệ thống Ấn · bản nháp

Chưa chốt chi tiết. Bàn xong thì sửa `thiet-ke/CHIEN-DAU.md` mục 4, chuyển phần cũ sang `luu-tru/THIET-KE-CU.md`, rồi Claude mới code.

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
