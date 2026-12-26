# Hành trình người chơi · Từ run đầu đến run thứ 100

**[Chốt hướng · 26/12]** Mỗi Act là một run. Giữ lại kỷ niệm về đội đã thắng, cho người chơi lý do để thử đội khác. Mỗi lựa chọn trên bản đồ cần giúp người chơi chuẩn bị cho một trận, chọn một thử thách hoặc định hình cách đánh.

Đây là đích thiết kế. Xem [luật run và những gì bản thử đã có](../DESIGN.md#2-cấu-trúc-run). Các mốc dưới đây mô tả trải nghiệm mong muốn, không khóa nội dung theo số lần chơi.

## Một run

1. **Chọn đội.** Rút ngẫu nhiên 5 tướng, chọn 3. Người chơi nhìn ra ít nhất một cách phối hợp đáng thử. Có thể mang tướng quen vào một tổ hợp lạ.
2. **Đọc tình thế.** Cho biết mối đe dọa và cái được, cái mất trước khi chọn điểm đến. Đầu Act dễ qua, hiểu cơ chế sẽ giúp người chơi thắng đẹp và giữ máu.
3. **Định hình lối đánh.** Địch, trang bị và đồng đội khiến cùng một kỹ năng có giá trị khác nhau giữa các run. Có thể đổi ý giữa đường. Đội thiếu một món hay một Ấn cụ thể vẫn có cách thắng.
4. **Tận hưởng thành quả.** Chừa vài trận lính trước trùm để người chơi dùng bộ đồ vừa ghép. Để xen kẽ trận căng với trận mà một đội xây tốt có thể thắng áp đảo. Phân biệt đủ ô, có bộ đồ hợp nhau và có bộ đồ lý tưởng.
5. **Khép lại.** Lưu sau mỗi điểm dừng. Kết thúc Act, lưu dấu đội chiến thắng và trang bị để xem lại. Sang run mới, xây đội và kiếm đồ lại từ đầu. Người chơi có thể tiếc một đội hình giỏi mà vẫn muốn thử cách đánh khác.

## Giữa các run

| Lúc chơi | Điều khiến người chơi quay lại | Cách kiểm tra |
|---|---|---|
| Run đầu | Hiểu vì sao vừa thắng hoặc thua. Nhìn ra một cách đánh khác. | Người mới tự chọn được đường, kể được một quyết định muốn làm lại. |
| Run 2–10 | Thử một đồng đội mới, tận dụng món từng bị bỏ qua, khám phá một cặp tướng. | Cùng một bản đồ, đổi đội hoặc đổi món có làm thay đổi đường đi? |
| Run 11–30 | Theo một tuyến nhiệm vụ gắn với tổ hợp tướng và hoàn cảnh cụ thể. | Người chơi chủ động thử đội ít dùng vì tò mò về phần thưởng. |
| Run 31–100+ | Theo đuổi bí mật, kể lại chiến tích và thử cách giải của mình trên thử thách quen thuộc. | Người chơi còn muốn chia sẻ cách thắng khi đã hết phần thưởng mới? |

**Mở khóa bằng trải nghiệm.** Hoàn thành nhiệm vụ bằng một số tổ hợp đội hình sẽ mở phần thưởng đặc biệt. Ưu tiên mở thêm lựa chọn cho run sau, tránh để thắng thua phụ thuộc vào việc đã cày đủ chỉ số vĩnh viễn. Đội hình quen thuộc vẫn có thể hoàn thành Act bình thường.

**[Mở]** Ví dụ để kiểm tra hướng này là hai tướng cùng vượt một địa điểm đặc biệt, mở đoạn truyện và đưa một món mới vào danh sách có thể rơi. Tên tướng, điều kiện có mặt khi vào trận hay lúc thắng, cách xử lý tử trận hoặc tuyển thay, phần thưởng và cách gặp lại tổ hợp còn phải thử. Tránh yêu cầu đội hình hiếm đi kèm một chuỗi ngẫu nhiên quá khó gặp.

## Phạm vi

- **Làm rõ ở Act 1** · Một run có đủ chỗ cho người chơi thử bộ đồ, chọn thử thách và muốn chơi lại. Chơi được khi thiếu Bạch Dạ. Mỗi quy luật mới phải tạo ra ít nhất hai cách xử lý đáng cân nhắc trong những hoàn cảnh khác nhau.
- **[Mở]** Thời lượng, số trận, cách thể hiện bản đồ, danh sách phần thưởng và cách xem lại chiến tích. Việc mượn tướng cũ để đánh một trận vẫn theo [đề xuất viện trợ](../DESIGN.md#2-cấu-trúc-run).
- **Cất lại** · [Chế độ kéo dài, đội dự bị lớn và bản đồ cộng đồng](../BAI-DO.md). Khi thử Act 1, đánh giá vòng chơi ngay cả khi các tính năng này chưa tồn tại.

Trước khi mở rộng, ghi lại trận đầu tiên người chơi thấy đội mình đã mạnh, số trận lính còn lại, lần họ đổi đường vì đội hình và lý do họ muốn bấm chơi lại. Dùng [kế hoạch từng giai đoạn](../KE-HOACH.md) để quyết định có nên mở rộng.
