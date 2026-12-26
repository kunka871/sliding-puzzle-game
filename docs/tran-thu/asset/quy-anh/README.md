# Quỷ Ảnh · Dạ Hành, Như Ảnh, Tuỳ Hình

Bàn giao cho Claude ngày 26/12 · [PR #57](https://github.com/kunka871/sliding-puzzle-game/pull/57) · Chưa cài vào game.

**Một tướng chiếm một suất trong đội, có lượt riêng nhưng không có thân thể để đỡ đòn.** Người chơi dùng lượt đó để đổi người được bảo vệ, cho đồng đội ra tay ngay, mở rộng một hành động sắp tới hoặc mượn chiêu bên kia. Đội đủ ba tướng chỉ còn hai thân thể chịu đòn.

Đây là hướng phát triển của [ý tưởng ký sinh ban đầu](../../BAI-DO.md#tướng-ký-sinh-trùng). Quỷ Ảnh chỉ nhập đồng minh. Bỏ hướng hút máu chủ và rơi ra thành đơn vị máu giấy. Ý tưởng nhập địch dành cho tướng khác. Tướng quân chiến trường là thiết kế riêng.

| Chân dung | Nội tại · Dạ Hành | Chiêu 1 · Như Ảnh | Chiêu 2 · Tuỳ Hình |
|:---:|:---:|:---:|:---:|
| <img src="../../../../games/tran-thu/quyanh_portrait.png" width="160" alt="Quỷ Ảnh hé mặt nạ"> | ![Bóng theo người](../../../../games/tran-thu/icons/quyanh_dh.png) | ![Một kiếm tách hai](../../../../games/tran-thu/icons/quyanh_na.png) | ![Hai tay kết ấn](../../../../games/tran-thu/icons/quyanh_th.png) |

## Lượt của Quỷ Ảnh

**Dạ Hành.** Bóng mang dáng vật chủ. Khi đổi chủ, người vừa được nhập hưởng **giảm 50% sát thương**. Khi chỉ còn một đồng minh sống, hiệu lực 50% duy trì tự động, kể cả khi không còn ai để đổi sang. Nếu chủ gục và còn một đồng minh, chuyển sang người đó. Khi hết đồng minh sống thì đội thua. Hiệu lực khi đủ hai người còn một điểm cần xác nhận ở cuối tài liệu.

**Đánh thường.** Giả sử Quỷ Ảnh bám A, đồng minh còn lại là B. Hiện lời nhắc theo đích đang chọn, vì một nút có ba tác dụng.

| Người chơi chọn | Kết quả ngay trong lượt của bóng |
|---|---|
| A | Chọn đích hợp lệ cho đòn thường của A. A đánh thường ngay, giữ lượt vốn có. |
| B | Rời A, nhập B. Đổi chủ dùng trọn hành động. Ô đồ đi theo bóng cũng chuyển sang B. |
| Địch X | Bóng của X hiện sau lưng X rồi đánh chính X với **100% Công cơ bản của X**. Tính phòng thủ và Khiên theo luật trận. Quỷ Ảnh vẫn bám A. |

Đòn mượn A dùng luật đánh thường thật của A. Ví dụ Bạch Dạ được chọn đồng minh để hồi hoặc địch để đánh và nối tơ. Đừng gọi lại cả quy trình bắt đầu và kết thúc lượt của A. Việc đó sẽ làm chạy nhầm hồi chiêu, trạng thái theo lượt và thanh thời gian.

**Như Ảnh.** Cho vật chủ chọn thêm **một đích khác** cho hành động kế tiếp. Chọn đích khi vật chủ ra tay. Ví dụ Vô Ảnh dùng một đòn đơn lên X và chọn thêm Y. Tính kết quả cho từng đích theo trạng thái của nó. Chỉ trả chi phí và tính hồi chiêu một lần. Nếu chỉ có một boss thì không được nhân đôi lên chính nó. Người chơi chấp nhận chiêu này yếu ở trận đơn mục tiêu. Hai lưỡi kiếm trên icon tượng trưng cho hai đích.

**Tuỳ Hình.** Chọn **quái nguồn → chiêu của quái → đích hợp lệ nếu chiêu cần chọn đích**. Quỷ Ảnh tự thi triển bản sao ngay trong lượt mình, theo công thức, số nhát, phạm vi và hiệu ứng gốc. Mượn chỉ số nguồn mà chiêu thực sự dùng. Chỉ số tính theo người nhận lấy từ đích mới. Đổi góc nhìn phe theo bên thi triển bản sao. Ví dụ sao chép chiêu tạo Khiên của Giáp Trùng để che cho phe mình. Cho xem mô tả và đích trước khi xác nhận. Quay lại bước trước giữ nguyên lượt.

Khác biệt với Thao Túng của Bạch Dạ rất quan trọng. Người chơi được chọn chiêu, kể cả khi quái đang định làm việc khác. Không chiếm lượt, đổi ý định, đặt hồi chiêu hay tiêu tài nguyên của quái nguồn. Không cần Huyết Ti. Không dùng trực tiếp danh sách đích của `puppetTargets` vì hàm đó loại chính quái nguồn, trong khi đòn sao chép có thể đánh nó.

## Trang bị và chỉ số

- Quỷ Ảnh có Tốc và hồi chiêu riêng. Không có Máu hay Công riêng để cộng đồ. Tách người có lượt khỏi tập đích, kể cả khi quái đánh diện rộng, hồi cả đội, chọn ngẫu nhiên, nối tơ, đếm số người sống hoặc xét thắng thua.
- Theo [luật ba ô](../../thiet-ke/VAT-PHAM.md), mỗi đồng minh nhận thêm **một ô cố định**. Bóng mang **một ô di động**, chỉ vật chủ hưởng. Khi đủ đội, A có 3 + 1 + 1 ô, B có 3 + 1, tổng 9. Đổi chủ đảo thành 4 và 5. Không tạo thêm vật phẩm hay chuyển ô cố định của người gục.
- Giữ nguyên luật mỗi người chỉ hưởng một bản của cùng món. **Đề xuất xử lý trùng** · Giữ nguyên đồ trên chủ, tạm vô hiệu món trùng ở ô bóng, hiện lý do và tự bật lại khi hết trùng. Không tháo, xóa, nhân bản món hoặc chặn đổi chủ. Kiểm tra cả lúc thay đồ và tải lại run.
- Mục tiêu thử sức mạnh là để cặp bóng và vật chủ đủ đáng chọn so với hai tướng gây sát thương, có thể đạt đóng góp cỡ 2,5 tướng gây sát thương khi phối hợp tốt. Đây là kỳ vọng trải nghiệm, không phải hệ số nhân sát thương.

## Phần Claude cần phân biệt khi cài

Các tỷ lệ **50%** và **100%**, số đích và số ô ở trên lấy từ trao đổi với chủ dự án. Chưa có bảng số đối chiếu được cho Tốc, hồi hai chiêu hay xác nhận tộc. Tên Quỷ Ảnh tự nó không quyết định tộc. Tách các mục sau ra khi thử, đừng coi là luật đã chốt.

| Cần xác nhận | Hướng thử của Codex |
|---|---|
| Chọn chủ đầu trận và hạn giảm sát thương khi cả hai còn sống | Cho chọn chủ trước lượt đầu. Sau khi đổi, thử giảm 50% tới đầu lượt kế của bóng. Không cộng dồn. Khi chỉ còn một người thì bỏ bộ đếm. |
| Như Ảnh đang chờ mà bóng chuyển chủ | Thử gắn vào người đã nhận, tiêu khi họ hành động. Chặn chọn trùng. Cần chốt cách xử lý chiêu tự dùng, toàn sân, nhiều bước như Thao Túng và đòn thường được bóng gọi. |
| Tuỳ Hình gặp chiêu phụ thuộc bộ phận boss, trạng thái trên không, nuốt hoặc triệu hồi | Phân loại theo từng chiêu. Nếu chưa mô phỏng được, ghi lý do trên giao diện trước khi tiêu lượt. Tránh để hai bản cùng dùng chung trạng thái của boss. |
| Chiêu gây hiệu ứng về chính nguồn, phản đòn hoặc hồi cho người ra chiêu | Cần chỉ rõ người nhận vì Quỷ Ảnh không có thanh máu. Kiểm tra thứ tự giảm sát thương, Khiên, Nợ và Huyết Ti theo [luật chiến đấu](../../thiet-ke/CHIEN-DAU.md). |

## Hình và mẫu chuyển chủ

![Dạ Hành ở góc toàn sân 568 × 320](toan-san.jpg)

**Dùng bản A lơ lửng sau lưng.** Bản B trong mẫu chỉ để so sánh. Khi đứng yên, lấy hình vật chủ hiện tại, nhuộm đen tím, giữ viền tóc, áo và mắt sáng. Phóng khoảng 1,22 lần với Huyết Luyện và 1,31 lần với Vô Ảnh. Đặt lệch ra sau vai, mờ dần nửa dưới, không để chân hay vũng đen dưới đất. Tùy dáng mà chỉnh điểm neo mắt. Thanh máu, ý định quái và số nổi nằm trên lớp bóng.

Mẫu đổi chủ dài **0,86 giây**. Trong 0,36 giây đầu, dáng cũ tan dần. Hắc khí uốn qua khoảng giữa hai vai. Từ giây 0,48 đến 0,84, luồng khí tụ theo đường nét chủ mới, mắt tím sáng lên. Dùng đen `#080717`, viền `#8975DF`, ánh mực `#C1AEFF`. Đây là nhịp minh họa, không buộc engine đợi khi chạy nhanh.

- Mở từ gốc repo bằng `python3 -m http.server 8000 --bind 127.0.0.1`, vào [mẫu Dạ Hành](http://127.0.0.1:8000/docs/tran-thu/asset/quy-anh/). Canvas cần đọc dữ liệu ảnh cùng nguồn. Chọn **Toàn sân**, **Đổi chủ**, **×0,35** để xem đường bay.
- [Mã minh họa](da-hanh.js) dùng `inks` tạo bóng, `loc` đặt điểm neo, `spirit` điều phối và `drift` vẽ luồng khí. Đây là mẫu độc lập với hai nhân vật, không nạp thẳng script này vào game.
- [Danh sách file và mô tả tạo hình](HINH.md). Chân dung dùng cho chọn đội, bảng thông tin và dòng thời gian. Không lấy chân dung vuông làm hình toàn thân trên sân.

## Kiểm tra khi tích hợp

Bản có Bạch Dạ là [PR #45](https://github.com/kunka871/sliding-puzzle-game/pull/45) v1.3.1, trong khi nhánh giao hình xuất phát từ main v1.1.0. Chỉ lấy bốn PNG và thư mục tài liệu này. Khi nối vào bản có Bạch Dạ, rà `nextActor` và `preview` cùng lúc, vì chúng đang lọc theo `alive`. Rà thêm `skillArt`, danh sách tải trước ảnh, `outfitted`, `refreshGear` và dữ liệu lưu giữa trận.

1. Chọn đội có bóng. Dòng lượt có ba tướng, đòn diện rộng của địch chỉ trúng hai thân thể. Khi một tướng ẩn mình, bóng không biến thành đích hợp lệ.
2. Bám A, gọi A đánh, rồi chờ tới lượt A. Đối chiếu lượt, hồi chiêu và trạng thái theo lượt. Thử cả Bạch Dạ hồi đồng minh.
3. Bám A, đánh X có Khiên. Kiểm tra Công lấy từ X, chủ vẫn là A. Đổi sang B ở lượt sau và kiểm tra trạng thái giảm sát thương.
4. Thử Như Ảnh với hai đích, một boss đơn lẻ và đích phụ chết giữa chuỗi. Kiểm tra số lần trả chi phí.
5. Thử Tuỳ Hình với đòn đơn, diện rộng và tạo Khiên. So sánh ý định, lượt, trạng thái và hồi chiêu của nguồn trước và sau khi sao chép.
6. Thử chủ gục, người ngoài gục, cả hai gục cùng đòn và chỉ có một đồng minh ngay từ đầu trận. Kiểm tra giảm 50% tự động và điều kiện thua.
7. Đổi A → B → A khi có đồ trùng. Lưu và tải lại. So sánh tổng số đồ, nguồn chỉ số và số lần kích hiệu ứng trang bị.
