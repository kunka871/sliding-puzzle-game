# Game Design · Ghi nhớ Act 1 · 16/12/2026

**Bản duyệt v1.0.0 · Path of Infinity** — [Quy tắc Công và sát thương](../thiet-ke/CHIEN-DAU.md#2-công-thức-sát-thương-và-làm-tròn-v100-thử).

**Bản trước (19/12)** — Bản 0.103.0 chuyển điểm Công quái đã giảm sang Máu. Đã có 15 món, dùng Đồ trong lượt để kích hoạt trang bị, gửi Chiến Thư trước trận. Bản 0.102.1 giảm hút máu gốc của Huyết Luyện còn 25%, Toái Cốt luôn đánh một mục tiêu và thử giảm 10% Công quái thường cùng tinh anh. Bản 0.102.0 thêm [Dưỡng thương](../thiet-ke/CHIEN-DAU.md#8-dưỡng-thương-thử-01020). Chọn một tướng nghỉ trọn một trận để trở lại với 70% máu tối đa khi đội thắng. Bản 0.101.1 giới hạn riêng Khiên của Chiến Khôi ở 100% máu tối đa. 0.101.0 có [trang bị riêng và Lôi Thú](../thiet-ke/VAT-PHAM.md#lục-thiểm). Mở Cài đặt → Thử trang bị riêng để thử cả bốn món. 0.100.0 đã ghép Hành trang vào run. Xem mục Hành trang trong DESIGN.md để phân biệt luật đã chốt và thông số thử. Từ 0.99.9, cả APK và web chỉ chơi ngang. Bản 0.99.8 hiển thị máu trước và sau chiêu trên sân. Khi ghép giao diện nhớ kèm `polish.css`. Bản 0.99.7 dùng biểu tượng hành vi trên đầu quái. Chạm để xem đòn tiếp theo và quy tắc chọn đích, kể cả khi đang xem trước. Bản 0.99.6 giảm sát thương Toái Cốt lên địch phụ còn 50%, giữ nguyên hút máu theo máu thực mất. Địa Hỏa Long đổi 1 sát thương và 1 Tốc lấy 12 máu, tính Điều Tiết theo từng đòn. Bản 0.99.5 giữ hồi chiêu, Chiến Ý, trống Lôi Kiếp, Tập Kích do hạ địch và Ấn qua các trận trong run. Có thể bỏ lượt và xem Đội hình trên bản đồ. Ma Vũ Điểu đã có hai dáng mới. Từ bản 0.99.4, Huyết Luyện trong thế Thủ tích 1 Chiến Ý mỗi điểm sát thương nhận vào, kể cả phần Khiên đỡ. Thế Công vẫn chỉ tính sát thương qua Khiên địch. Đang thử vật phẩm hỗ trợ chủ động, xem mục “Vật phẩm chiến đấu” trong [DESIGN.md](../DESIGN.md). Cần chơi thử cân bằng khi tới tầng 10 với đội thiếu máu hoặc đã mất tướng. Xem mục “Cột đá và cú bổ nhào” trong [DESIGN.md](../DESIGN.md). Thôn Thiên dưới đây là bản thử 0.94. Ưu tiên trao đổi nhanh từng điểm, chốt rồi mới sửa code. Không tự tạo thêm ảnh.

## Bản chơi được và hướng thiết kế

- Path of Infinity là tên tạm. Bản thử v1.0.0 (63) có Địa Hỏa Long ở nhánh tầng 5 và Ma Vũ Điểu ở tầng 10. Ở menu chính, mở Cài đặt rồi chọn Đấu thử Ma Vũ Điểu để thử riêng với đội đầy máu. Trận Thôn Thiên đã lưu từ 0.94 vẫn dùng đội hình cũ. Chưa thêm tinh anh thứ ba.

### Quy ước thử nghiệm 0.94 · 17/12/2026

Các thông số sau dùng để chơi thử những điểm còn mở bên dưới, chưa chốt cân bằng.

- Lính và tinh anh bốc hành vi theo bảng WEIGHTS khi tạo đội hình, lưu cùng trận. Mở Hành vi để tra quy tắc.
- Bản đồ mới có nhánh Địa Hỏa Long tầng 5. Vòng chiêu là Trảo → Cuồng Triều → đánh thường. Thiêu Đốt mất một tầng sau lượt nạn nhân. Cuồng Triều kích nổ và giữ nguyên số tầng còn lại.
- Tầng 10 chỉ có Thôn Thiên. Tạm dùng hình SVG và đánh thường. Thử 415 HP, 10 sát thương, 3 Tốc. Truy Sát chọn tướng hiện hình có sát thương cơ bản cao nhất, hòa chọn ô trước. Nuốt tốn lượt, bỏ qua Khiêu khích, bỏ qua lần nuốt nếu chỉ còn một tướng. Đánh thường vẫn chịu Khiêu khích.
- Nuốt lượt 2 thì đến lượt 5 của boss mới tiêu hóa. Khiên 83, phá vỡ phản 124 sát thương, trả tướng về với máu đang có và tính lại thời gian chờ một lượt. Nếu không còn ai ở ngoài cứu thì đội thua.
- Chỉ khi tiêu hóa thành công mới tăng Hắc Vụ. Từ đầu lượt boss kế tiếp mỗi tướng bên ngoài chịu 10% HP tối đa mỗi tầng, Khiên có thể đỡ. Hắc Vụ tồn tại tới hết trận.

### Bối cảnh thiết kế và các điểm chờ duyệt
- Cơ chế đơn giản, chiều sâu từ tổ hợp. Ngẫu nhiên ở đầu vào, kết quả hành động có thể dự báo. Tôn trọng người chơi muốn theo cách riêng dù thắng hay thua. Tránh một lối chơi luôn tối ưu.
- 0.93 có bốn hành vi cố định theo loài. Kết Liễu nhắm tỷ lệ máu thấp nhất, Quấy Rối nhắm tướng sắp đến lượt sau quái, Trả Đũa nhắm người vừa gây mất máu cho chính nó, Báo Thù nhắm người vừa gây mất máu cho đồng đội nó. Luôn hiển thị quy tắc và đích dự kiến. Hướng tiếp theo là random hành vi lính và tinh anh khi sinh, có thể lệch xác suất theo loài. Chưa chốt bảng trọng số.
- Chiến Thuật là nhóm hành vi mở dành cho miniboss và boss, thiết kế theo từng bộ chiêu. Truy Sát có thể nhắm sát thương cơ bản hoặc Tốc cao nhất và bỏ qua Khiêu khích. Điều Tiết chọn đích để đưa thêm tướng vào ngưỡng gục khi tung AOE. Không mặc định mọi chiến thuật đều xuyên Khiêu khích.
- Gọi ngân sách chỉ số là điểm stat. Giá thử hiện tại là 1 điểm mỗi HP, 7 điểm mỗi sát thương cơ bản, 5 điểm mỗi Tốc.

## Địa Hỏa Long · Infernal Drake

Miniboss Linh tộc hệ Hỏa, dùng Điều Tiết. Mạch địa hỏa ngầm sinh linh tính, hình thuồng luồng đứng hai chân. Bản thử 0.99.6 có 221 HP, 7 sát thương cơ bản và Tốc 6. Tổng ngân sách vẫn là 221 + 7 × 7 + 6 × 5 = 300 điểm. Khi thời điểm hành động và Tốc bằng nhau, tướng đi trước rồng.

| Tên đã chốt | Quy tắc |
|---|---|
| Hỏa Long Cương Giáp · Obsidian Scales | Miễn sát thương Hỏa. Giảm 50% sát thương nguyên tố khác trừ Thủy. Vật lý và Thủy bình thường. |
| Địa Nham Trảo · Magma Claw | Đơn mục tiêu 150% sát thương cơ bản, Thiêu Đốt 2 lượt, mỗi lượt 5% HP tối đa mục tiêu. |
| Địa Hỏa Cuồng Triều · Molten Deluge | Toàn đội 75% sát thương cơ bản. Nổ 5% HP tối đa mỗi tầng còn lại rồi áp lại đúng số tầng ấy. Còn 1 nổ 5% và giữ 1, còn 2 nổ 10% và giữ 2, không có tầng thì không tự cháy. |

Sau thưởng Linh tộc 20% và làm tròn xuống, đòn thường gây 8, Trảo gây 12 và Cuồng Triều gây 6 mỗi tướng trước hiệu ứng khác. Trảo để lại 6 máu nếu Vô Ảnh đang đầy máu và không có Khiên. Nếu Vô Ảnh dùng Sát Cơ trước, Trảo chuyển sang Lục Thiểm khi cả đội đầy máu.

Điều Tiết xét riêng sát thương của đòn hiện tại, Khiên và Thiêu Đốt đến đợt quét kế tiếp. Rồng ưu tiên đưa thêm một tướng vào ngưỡng gục bởi Cuồng Triều. Sau đó mới xét hạ trực tiếp hoặc bằng Thiêu Đốt, rồi đến người còn thiếu ít sát thương nhất để vào ngưỡng. Nếu mọi mục tiêu hợp lệ đều sẽ gục, rồng đánh người còn ít máu cộng Khiên nhất. Vẫn tuân theo Khiêu khích và ẩn thân. Không đoán hành động sắp tới của người chơi.

Bộ PNG Infernal-Drake.zip đã có đủ boss và ba icon. Tạm dùng hình hiện tại, sau này có thể hạ trọng tâm và cho dáng gù hơn. Không gen lại để tiết kiệm quota.

## Boss cuối Act 1 · Thôn Thiên (tên tạm)

500 điểm stat. Chỉ xuất hiện cuối run. Thủ phạm tạo màn sương đen, nuốt vạn vật rồi nhả sương. Hình tượng thụy thú hoặc tỳ hưu còn mở.

1. Nội tại kích hoạt vào lượt 2, 6, 10, 14… của boss. Hành vi Chiến Thuật chọn một tướng, báo trước rồi nuốt. Chưa chốt tiêu chí cụ thể.
2. Boss tạo Khiên bằng 20% HP tối đa của chính nó. Đồng đội có 3 lượt để phá Khiên cứu người.
3. Thành công thì boss nhả người, không tạo Hắc Vụ. Thử sát thương phản lại boss bằng 150% Khiên ban đầu, tương đương 30% HP tối đa trước làm tròn. Ví dụ 350 HP chỉ để minh họa, Khiên 70 và phản 105.
4. Thất bại thì boss kết liễu nạn nhân và nhả Hắc Vụ vĩnh viễn. Sát thương toàn đội bằng 10% HP tối đa của từng người mỗi tầng, nuốt thành công hai người là 20%. Chưa chốt thời điểm gây sát thương.

**Còn mở** — Hai kỹ năng chủ động, tên chính thức, ngoại hình, tộc, hệ, chia 500 điểm stat, cách đếm 3 lượt cứu, có mất hành động khi nuốt không, máu và trạng thái sau giải cứu, sát thương dư khi phá Khiên, khi chỉ còn một tướng và tương tác Khiêu khích hoặc Tàng hình. Chưa duyệt Trấn Áp, Nghịch Lưu, Tham Thực, Vọng Âm, Hư Không, Hòa Khí, Hung Tính hay Hắc Khí. Không lấy các ý tưởng này làm mặc định.
