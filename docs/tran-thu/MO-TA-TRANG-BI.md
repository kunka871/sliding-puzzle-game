# Mô tả trang bị · Bản nháp chờ duyệt

Lưu ngày 19/12/2026 để duyệt lại cùng đợt biên tập vật phẩm. Các chi tiết trong lời dẫn vẫn là gợi ý cho cốt truyện. Khi duyệt phần tác dụng, đối chiếu với [thiết kế hiện hành](DESIGN.md).

Từ bản 0.103.0, Sa Lậu, Sinh Mệnh Đăng và Tiên Phong Lệnh có thể rơi cùng với [Sinh Tử Chiến Thư](VAT-PHAM-KHIEU-CHIEN.md). Các thông số dưới đây đang được thử.

## Nghịch Lưu Sa Lậu

*Trang bị kích hoạt*

> *“Người ta nói mỗi hạt cát trong bình đều thuộc về một khoảnh khắc chưa từng xảy ra.”*

Lập tức hoàn tất hồi chiêu của một kỹ năng bản thân. Trang bị hồi bằng số lượt đánh cắp. Kỹ năng được chọn chịu thêm 50% số lượt đã đánh cắp trong lần hồi kế tiếp.

## Huyết Cổ

*Trang bị bị động*

> *“Nó không bao giờ để vật chủ chết đói. Bởi nó cũng cần phải ăn.”*

+50% hút máu, giảm 30% máu tối đa.

## Tiềm Long Giới Chỉ

*Trang bị bị động*

> *“Con rồng trên chiếc nhẫn đã ngủ suốt ba trăm năm. Cho đến khi giọt máu đầu tiên rơi xuống.”*

Hạ gục địch trong lượt bản thân được hành động thêm một lượt. Tốc luôn thấp hơn 0,5 so với đơn vị còn sống chậm nhất không đeo nhẫn.

## Đồng Sinh Giáp

*Trang bị bị động*

> *“Người thợ rèn đã chết từ lâu. Bộ giáp vẫn còn nhịp tim.”*

Chọn một đồng đội gánh chịu 50% sát thương nhận vào. Khi một trong hai gục, người còn lại mất 50% máu tối đa của chính mình.

## Huyết Khế

*Trang bị bị động*

> *“Kẻ ký tên đã quên mình từng cầu xin điều gì. Thứ bên kia khế ước thì chưa.”*

Khi máu còn không quá 50%, tăng 2 Tốc và 30% sát thương cơ bản.

## Sinh Mệnh Đăng (生命燈)

*Trang bị bị động*

> *“Ngọn đèn không cần dầu. Đến lần thứ ba thắp lại, hắn mới hiểu nó đốt thứ gì.”*

Trì hoãn 50% sát thương sau Khiên đến cuối lượt tiếp theo của người đeo. Khi còn nợ sát thương, có thể bỏ lượt để ngọn đèn đốt 10% máu tối đa gốc và xóa toàn bộ nợ. Mỗi lần đốt tiếp tục hạ trần máu đến hết trận. Khi trần máu được khôi phục, máu hiện tại giữ nguyên.

## Tiên Phong Lệnh (先鋒令)

*Trang bị kích hoạt*

> *“Mũi tên đã rời dây. Vậy mà người đứng sau ta vẫn kịp bước lên đỡ.”*

Bỏ lượt để đưa lượt sắp tới của một đồng đội lên đầu thanh hành động. Đồng đội đó hành động ngay rồi chờ lượt kế theo Tốc của mình.

Lần đầu dùng mỗi trận, Lệnh hồi 2 lượt. Mỗi lần dùng tiếp trong trận tăng thêm 2 lượt hồi. Thời gian hồi còn lại được giữ sang trận sau.

## Trang bị riêng của Huyết Luyện · bản nháp

### Huyết Quỷ Chiến Khôi

*Trang bị bị động · Huyết Luyện*

> *“Mỗi lần lưỡi đao chạm vào chiến khôi, người đội lại nghe thêm một nhịp tim.”*

Mỗi điểm hồi dư tạo 1 Khiên. Khiên từ Chiến Khôi có thể tích tối đa bằng 100% máu tối đa hiện tại. Phần còn lại được giữ qua trận sau.

### Huyết Quỷ Cổ Thư (血鬼古書)

*Bí kíp · Huyết Luyện*

> *“Quỷ tộc thời thượng cổ tin rằng sinh mệnh vốn là thứ hữu hạn. Muốn sống lâu hơn, chỉ có thể đoạt lấy của kẻ khác.”*

Từ bỏ thế Thủ, gấp đôi hút máu cơ bản của Huyết Chiến. Chiêu đổi thế trở thành một đòn tấn công gây 200% sát thương cơ bản, chỉ mở sau khi đánh thường.

[Quy tắc đề xuất để thử và các tương tác cần kiểm tra](DESIGN.md#trang-bị-riêng-của-huyết-luyện).

## Trang bị riêng của Lục Thiểm · bản thử 0.101.0

### Âm Dương Lôi Hoàn · giữ lại để cân chỉnh

*Trang bị riêng · Lục Thiểm*

> *“Hai chiếc vòng bị chia lìa suốt trăm năm, vậy mà sấm sét vẫn tìm được đường nối chúng.”*

Kim Lôi Thần Khí cho phép chọn một đồng minh và một kẻ địch để thi triển đồng thời Kim Lôi Giáp và Kim Lôi Thương. Trong mỗi lượt, Giáp và Thương có thể kích hoạt tối đa một lần mỗi hiệu ứng.

**Mức thử** — Mỗi lần Kim Lôi Thương kích hoạt tiêu hao 25% lượng Khiên ban đầu của Kim Lôi Giáp. Khiên vỡ thì cả hai hiệu ứng kết thúc. Nếu địch mang Thương gục, đồng minh vẫn giữ phần Khiên còn lại.

### Lôi Thú Di Cổ · bản thử 0.101.0

*Trang bị riêng · Lục Thiểm*

> *“Người ta dùng da của nó làm mặt trống, dùng xương của nó làm dùi. Chẳng ai biết vì sao mỗi đêm giông bão, chiếc trống lại tự mình cất tiếng.”*

Thay Chưởng Tâm Lôi bằng Thú Hồn Thức Tỉnh. Đủ 6 trống, chọn một Con Mồi và hóa thú ngay, vẫn còn lượt hành động. Mỗi lần đáng lẽ nhận một trống, Lôi Thú tiêu một trống để giáng sét gây 150% sát thương cơ bản vào Con Mồi. Không dùng được Lôi Kiếp trong dạng thú. Khi hết trống hoặc Con Mồi gục, Lục Thiểm trở lại nguyên hình và giữ số trống còn dư.

### Lôi Hổ Phù · tạm gác hướng triệu hồi

*Trang bị riêng · Lục Thiểm*

> *“Đêm ấy, sau tiếng trống thứ sáu, người ta nghe thấy tiếng gầm.”*

Thay Lôi Kiếp bằng triệu hồi Lôi Hổ. Dùng một lượt khi đủ sáu trống. Sáu trống trở thành nguồn duy trì hổ. Mỗi khi một đồng đội khác chủ động tấn công, hổ tiêu một trống để vồ theo đích chính và phóng sét lan. Lục Thiểm tiếp tục tích trống như thường. Cạn trống thì hổ tan. Có thể dùng Chưởng Tâm Lôi để tiêu hết trống và kết thúc triệu hồi sớm.

### Dẫn Lôi Châm · tạm gác khi bàn cách điều hướng Lôi Kiếp bằng kỹ năng gốc

*Trang bị bị động · Lục Thiểm*

> *“Giữa đồng trống, người ta dựng cột đồng để dẫn sét. Lục Thiểm chỉ cần một cây kim.”*

Đánh thường ghim châm vào mục tiêu. Lôi Kiếp kế tiếp tự giáng vào kẻ mang châm, mỗi tia gây 90% sát thương cơ bản và mất phần lan. Nếu mục tiêu gục, các tia còn lại trở về quy tắc thông thường.

---

**Ghi chú cho đợt duyệt sau**

- Tiên Phong Lệnh là một lệnh bài cổ xưa có hoa văn chạm khắc. Mức hồi 2, 4, 6, 8… sẽ được cân bằng sau.

- Sinh Mệnh Đăng đã chốt tên và hình tượng đèn đốt sinh mệnh người đeo. Tỉ lệ trì hoãn, mức giảm trần máu và giới hạn xóa nợ còn chờ duyệt.

- Nghịch Lưu Sa Lậu (逆流沙漏) có khung đồng cổ chạm khắc, cát vàng phát sáng chảy ngược. Bản thử kích hoạt không tốn lượt, giữ cả hai hồi chiêu qua trận và làm tròn lên khi tính số lượt phải trả.
- Có thể nối các lời dẫn qua nhiều Act nếu phù hợp với cốt truyện, chẳng hạn hé lộ dần số phận người thợ rèn.
