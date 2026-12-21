# Giá trị bộ chiêu · đo 21/12 (v1.1.0)

**Nguyên tắc (chốt 21/12):** giá trị một tướng là **mức cống hiến cho cả run về dài hạn**, đo bằng tỉ lệ thắng trọn run, không đo theo từng trận lẻ.

## Cách đo

- Chạy trọn run 10 tầng. Tắt toàn bộ bộ chiêu của một tướng, gồm cả nội tại (hút máu của HL, Tập Kích của VA, trống của LT), rồi bù điểm chỉ số cho tướng đó đến khi đội thắng lại ngang bản gốc. Số điểm phải bù là giá trị bộ chiêu.
- Hai bot:
  - **Bot viết tay** (`POL.smart`): mỗi tướng có luật riêng do người viết.
  - **Bot tự tìm nước đi** ([tools/budget/search](../../../tools/budget/search/)): chung cho mọi tướng. Thử từng nước trên bản sao trận, cho trận chạy tiếp đến lượt kế của chính tướng đó, rồi chấm theo máu hai phe, số tướng gục và số thuốc còn lại.
- Đội không đồ. Bot tự tìm nước đi chạy với quái mạnh hơn 1,15 lần để tỉ lệ thắng gốc gần 50%. 150 run mỗi mức, cùng chuỗi ngẫu nhiên giữa các mức.

## Kết quả

| Tướng | Bot viết tay | Bot tự tìm nước đi |
|---|---|---|
| Vô Ảnh | ~35–45 | ~30–35 |
| Lục Thiểm | ~85 | ~77 |
| Huyết Luyện | ~80 | trên 100 (bù 100 Công vẫn chỉ thắng 17/150 so với 71/150) |

- Bot viết tay xếp LT ≈ HL (85 và 80, trong sai số), bot tự tìm nước đi xếp HL rõ trên LT. Cả hai đều xếp VA thấp nhất; VA thấp là thật, không do bot. (Sửa 21/12 theo review của Codex.)
- **Lưu ý (review Codex, PR #19):** bot tự tìm nước đi bản này cho HL đánh thường ở thế Thủ (bản v1.1.0 không cho) và không cho LT đặt Thương lên địch khi không đeo đồ. Cột bot tự tìm nước đi vì vậy thiên lệch cho HL. Đã sửa bot ở v1.2.0; số của bộ chiêu mới xem [báo cáo v1.2.0](../bao-cao/V1.2.0.md#đo-bằng-bot).
- Giá trị lớn nhất của HL là **giữ đồng đội sống** (Khiêu khích, đổi thế). Bù chỉ số cho chính HL không thay được phần này.
- **Khoảng cách trình độ:** cùng đội không đồ, quái gốc, bot viết tay thắng 4/20, bot tự tìm nước đi thắng 16/20. Quyết định của người chơi tạo khác biệt rất lớn. Các mốc cân bằng cũ (khoảng 25% thắng khi không đồ) đo bằng bot viết tay.
- Bot tự tìm nước đi kết thúc trận nhanh hơn: trận lính tầng 1 khoảng 4 lượt mỗi tướng chậm; LT đủ 6 trống ở 50% số trận lính vì bot hay xả trống sớm.

## Giới hạn

- Bot chỉ nhìn trước khoảng một vòng: chuộng hiệu quả ngay, đánh giá thấp chiêu tích lũy dài. Con số của LT có thể hơi thấp.
- Bù điểm cho chính tướng chỉ đo đúng tướng gây sát thương. Tướng bảo vệ hoặc hỗ trợ phải bù cho cả đội.
- Một đội hình, không đồ. Chưa đo theo bộ đồ.
