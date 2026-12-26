# Act 1 · Bản đồ Mê Vụ

**[Mở · 26/12]** Đề xuất của Codex để thử [hướng hành trình](../thiet-ke/HANH-TRINH.md). Giữ nguyên bản game hiện hành. [Mẫu tương tác](../asset/ME-VU.html) dùng tranh và phông có sẵn trong repo. Mở tệp HTML từ bản sao repo, đặt ngang điện thoại. Mẫu giả lập thắng, chỉ cho chọn đường, xem quân và đếm phần thưởng.

[Lúc vào vùng](../asset/ME-VU-MO-DAU.png) · [Quân về giữ ải](../asset/ME-VU-GIU-AI.png) · [Nhật ký đường đi](../asset/ME-VU-HANH-TRINH.png)

![Vừa lấy Huyết Cổ tại Miếu hoang, đang cân nhắc Cầu gỗ và Tháp canh](../asset/ME-VU-CHON-DUONG.png)

Có thể đóng gói bản tương tác kèm toàn bộ ảnh và phông thành một tệp để mở trên điện thoại. Chạy từ thư mục gốc của repo với Node.js.

```sh
node docs/tran-thu/asset/dong-goi-me-vu.cjs > Me-Vu-Act-1.html
```

## Đánh ai trước, để ai về giữ ải?

Trong mỗi vùng có ba nơi và một cửa ải. **Chọn hai nơi để đánh theo thứ tự bất kỳ. Quái đứng đầu ở nơi bỏ qua sẽ về giữ ải.** Đồ tại nơi bỏ qua cũng mất. Không có đồng hồ đếm ngược. Xem thông tin bao nhiêu lần cũng được.

Trước khi chọn, thấy đội hình địch, món nổi bật, quân ban đầu ở cửa ải. Khi chọn điểm thứ hai, xem trước cả đội giữ ải sau quyết định này. Sau hai trận, chỉ còn đường qua ải. Thắng ải thì nghỉ chân, sắp lại đồ rồi đi tiếp. Mỗi lựa chọn chỉ để lại một hệ quả về quân địch, giải quyết ngay trong vùng.

**Thử ở vùng 1.** Vào Miếu hoang trước để lấy Huyết Cổ. So hai lựa chọn sau bằng nút Lùi 1 bước trong mẫu.

| Điểm thứ hai | Món lấy được | Món bỏ lại | Địch tại Cổng đá |
|---|---|---|---|
| Cầu gỗ | Nguyệt Hoa Bảo Giám | Mãnh Sư Hộ Uyển | Lữ Khách và Quỷ Nha |
| Tháp canh | Mãnh Sư Hộ Uyển | Nguyệt Hoa Bảo Giám | Lữ Khách và Phong Linh |

Đội muốn đánh nhiều nhát có lý do xử lý Phong Linh ở cầu trước khi nó về ải. Đội đang thiếu người hút đòn có thể lấy Hộ Uyển và chấp nhận đánh Phong Linh ở ải. Đảo thứ tự hai nơi đã chọn vẫn gặp cùng đội giữ ải, nhưng món đầu tiên đã có thể dùng ở trận thứ hai. Cần thử xem lựa chọn có đổi theo đội và máu hiện tại hay chỉ chạy theo một món mạnh.

## Nhịp thử trong một Act

| Vùng | Trận | Đề bài | Món mới | Tổng đã nhận |
|---|---|---|---|---|
| Quan đạo sương mù | 1–3 | Mỗi trận hai lính. Lữ Khách chờ ở Cổng đá. Học luật tiếp viện. | 2 + 2 + 1 | 5 |
| Đèo gió rét | 4–6 | Ghép đội, chọn ai đi cùng Thạch Tâm và Phong Linh ở Đèo đá. | 2 + 2 + 1 | 10 |
| Hồ tĩnh lặng | 7–9 | Hai trận lính để dùng bộ đồ, sau đó gặp Liệp Khuyển, Giáp Trùng và quân tiếp viện. | 1 + 1 + 1 | 13 |
| Trùm | 10 | Ma Vũ Điểu theo bản đang thử. | 0 | 13 |

- Hai vùng đầu, mỗi điểm ngoài ải cho món đã báo trước và chọn thêm một trong hai trang bị. Vùng cuối chỉ lấy món báo trước. Thắng mỗi ải chọn một trong hai trang bị. Đây là **giả thuyết để thử**. Mẫu chỉ ghi món báo trước và số lượng, chưa có bước bốc, chọn hay đeo đồ.
- Sau trận 5 có 9 món, sau trận 6 có 10 và được đổi đồ. Mục tiêu còn hai trận lính và một cửa ải trước trùm khi đội đã có cơ hội lấp 9 ô. Đồ trùng, điều kiện đeo, tướng gục và chất lượng phối hợp có thể làm kết quả khác đi. Đếm riêng số món nhặt, ô đang đeo và lúc người chơi thấy bộ đồ đã hợp ý.
- Nếu phát đồ quá nhanh làm mất giá trị nhặt đồ, thử chuyển một món báo trước thành phần thưởng tự chọn ở trại. Đo tác động trước khi tăng máu quái. Chưa mặc định đưa shop, tuyển quân, miniboss hay giờ giới hạn vào mẫu. Nhánh Địa Hỏa Long hiện tại vẫn giữ trong game.

## Giới hạn và cách kiểm tra

- **Mẫu cố định** để hai đội thử cùng một bài. Ba vùng dùng lại bố cục, tên địa điểm là tên tạm. Theo [hướng xếp trận thủ công](QUAI-CA-TINH.md#xếp-trận-thủ-công), soạn sẵn đội ở mỗi điểm và cả ba phương án giữ ải. Việc bốc giữa các bộ trận đã soạn còn mở. Nếu áp dụng, ghi bộ trận và đồ vào lần lưu khi mở vùng. Giữ ba thủ lĩnh khác nhau và khác lính đang giữ ải. So ngân sách cả ba khả năng tiếp viện trước khi nhận bản đồ. Tránh để một món luôn đi cùng một loại quái.
- **Bàn giao nếu duyệt.** Lưu vùng, ba điểm đã bốc, thứ tự các điểm thắng, quân tiếp viện và thưởng đang chờ. Chỉ xác nhận thắng, trao đồ và mở ải một lần. Lưu rồi mở lại cho đúng quân đã xem. Giữ luật tử trận, tài nguyên và hồi chiêu giữa các trận. Xử lý riêng lần lưu của map cũ. Nút lùi và giả lập thắng chỉ để so sánh phương án trên mẫu.
- **Độ đa dạng.** Mỗi vùng có 3 × 2 thứ tự. Ba vùng có 216 thứ tự và 27 tổ hợp quân giữ ải. Đây là đếm đường, chưa đo được bao nhiêu lựa chọn thật sự có giá trị.
- **Chơi thử.** Đổi giữa đội dồn sát thương, đội đánh nhiều nhát và đội có Bạch Dạ. Ghi vì sao người chơi đổi ý, còn nhớ ai sẽ về ải không, lúc nào thấy đội đủ mạnh và liệu có muốn chơi lại. Nếu mọi đội chọn cùng hai nơi, thử hoán đổi phần thưởng để tìm nguyên nhân. Nếu người chơi không đoán được đội giữ ải thì sửa dự báo trước khi thêm quy luật.

Phản hồi riêng về trụ đá và hai chiêu của Ma Vũ Điểu đã [cất để xử lý sau](../BAI-DO.md#ma-vũ-điểu).
