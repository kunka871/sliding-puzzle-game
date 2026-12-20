# Codex · Kiểm định ngân sách sức mạnh

Bản phân tích độc lập cho Path of Infinity v1.0.2. Mốc đối chiếu là PR #10 tại `ad0717bab3c1bf13937b5ba5e8220cd184aa4966`. Chưa thay đổi game hoặc chốt giá. Mục đầu tiên cần duyệt là Máu.

## Kế hoạch ghi trước khi xem kết quả

- Sử dụng nhóm bản đồ mới từ seed 701 đến 900. Giữ cấu hình `pact` của PR #10. Chạy hai đường riêng, tránh hoặc đánh Địa Hỏa Long. Không gộp hai đường thành một mẫu lớn hơn.
- Trên cả ba tướng, đối chiếu tăng 10 điểm phần trăm hút máu với gốc và từng mức +1 đến +4 điểm Máu. So tỷ lệ thắng đội, tướng sống cuối run, số bản đồ đảo kết quả theo hai chiều. Không chọn mốc có lợi nhất sau khi xem dữ liệu.
- Kiểm tra riêng sự khác biệt giữa tăng trần, tăng máu hiện tại và tái phân bổ đủ 100 điểm. Đối chiếu quy tắc Hoán Cốt, nguồn hồi, sát thương theo trần, đặc tính tộc và thay đổi hành vi.
- Kiểm tra kết luận khi đổi cách dùng thuốc và khi tháo Huyết Khế. Báo cáo cả kết quả không thuận giả thuyết. Chưa áp bất cứ giới hạn mới nào.

## Phán đoán đề xuất để chủ dự án duyệt

**Giữ 1 điểm phân bổ Máu = 1 HP gốc.** Mua 10 HP gốc cho tướng 20 và 40 HP đều tốn 10 điểm. Giá trị chiến đấu của hai giao dịch có thể khác xa nhau. Mức 100 giúp so sánh hai cách phân bổ có cùng chi phí. Nó chưa chứng minh hai tướng cân bằng. Chưa có căn cứ chốt 150 điểm tổng, giá 4 hay 8–10 điểm cho hút máu, hoặc trần chung 75%.

**Tách ba trường hợp trong mọi mô tả và bảng tính.** Tăng Máu từ khi sinh ra, tăng trần giữa run và hồi máu tức thời là ba giao dịch khác nhau. Khi tăng trần giữa run, mặc định đề xuất giữ nguyên HP hiện tại theo Hoán Cốt. Nếu món đồ bù thêm phần chênh, ghi riêng lượng hồi. Khi hạ trần, cắt HP vượt trần và kiểm tra Khiên Chiến Khôi. Đừng lấy máu dư trong nhiều trận cộng lại thành giá stat.

**Giữ kiểm soát ở khâu duyệt thiết kế.** Sàn phân bổ của Hoán Cốt đang là 10 điểm Máu, 14 điểm Công và 10 điểm Tốc. Ngân sách 100 tạo trần lý thuyết 76 điểm Máu trước tộc, chưa xét bước đổi và giới hạn một viên. Không dùng 76 làm trần HP hiển thị hoặc làm mức người chơi chắc chắn đạt được. Chưa cần trần HP cứng mới. Kiểm tra tổ hợp vượt ngân sách trong nhiều tình huống trước khi quyết định giới hạn.

## 1. Giá trên giấy và sức mạnh thực

Bảng dưới đọc từ `baseStats`, `powerFrom`, `gearCap` và `outfitted` trong [mã v1.0.2](../../games/tran-thu/index.html). Thứ tự các cột số là Máu / Công / Tốc. Dùng quy tắc hiện hành ở đầu DESIGN.md. Mục 5 cũ còn ghi 5 điểm mỗi Công.

| Tướng | Điểm phân bổ | Chỉ số đầu run chưa có đồ | Thêm 7 điểm Máu gốc | Chuyển 7 điểm Công sang Máu | Chuyển 10 điểm Tốc sang Máu |
|---|---|---|---|---|---|
| Huyết Luyện | 40 / 30 / 30 | 40 / 4 / 6 | +7 HP | 47 / 3 / 6 | 50 / 4 / 4 |
| Vô Ảnh | 15 / 45 / 40 | 18 / 7 / 8 | +8 HP | 26 / 6 / 8 | 30 / 7 / 6 |
| Lục Thiểm | 25 / 45 / 30 | 25 / 7 / 6 | +7 HP | 32 / 6 / 6 | 35 / 7 / 4 |

- HP tối đa sau trang bị bằng phần nguyên của điểm Máu × hệ số tộc × hệ số trang bị. Yêu nhân 1,2. Huyết Cổ nhân 0,7. Chỉ lấy phần nguyên sau hai phép nhân. Với Huyết Cổ, Vô Ảnh tăng từ 18 lên 19 điểm phân bổ vẫn có 15 HP. Điểm kế tiếp lên 16 HP.
- Công cơ sở bằng phần nguyên của điểm Công × hệ số tộc / 7. Yêu và Linh nhân 1,2. Bảy điểm là đơn giá trước tộc. Ví dụ Vô Ảnh đi từ 45 lên 47 điểm Công đã tăng từ 7 lên 8. Hoán Cốt không cho tự ý chuyển 2 điểm như vậy. Tốc bằng điểm Tốc / 5. Khi đổi có Tốc, bước trả là 10 điểm, tức 2 Tốc. Xem [trade, limit và commit](../../games/tran-thu/gear/items.js).
- Số dư do làm tròn thuộc về bảng phân bổ. Khi chấm nội tại, giữ cùng bảng điểm đã tính tộc ở hai nhánh. Đừng cộng thưởng tộc lần nữa. Nếu cần chấm riêng tộc, so hai bản giữ nguyên điểm gốc và chỉ tắt đúng thưởng tộc đang xét.

### Một HP có thể đổi thêm gì?

| Mốc | Giá trị trước → sau | Hệ quả |
|---|---|---|
| Huyết Luyện 39 → 40 HP | Kim Lôi Giáp 8 → 9, Thiêu Đốt một tầng 1 → 2 | Cùng lúc tăng phòng thủ và tăng phần máu bị đốt. Hai tầng cùng nổ tính một lần trên tổng, 3 → 4. |
| Huyết Luyện 40 → 41 HP | Thuốc hoặc Nghỉ chân 19 → 20, chi phí đốt Đăng 4 → 5 | Trường hợp hồi khi còn đủ chỗ, chưa bị chặn. Chi phí Đăng tính theo trần gốc của trận. |
| Vô Ảnh 18 → 19 HP | Thuốc 8 → 8, ngưỡng Huyết Khế 9 → 9 | Tăng một HP, hai cơ chế này đứng yên. |
| Vô Ảnh 19 → 20 HP | Kim Lôi Giáp 3 → 4, ngưỡng Huyết Khế 9 → 10 | Nếu vẫn còn 10 HP, chỉ nâng trần cũng đủ bật thêm 2 Công và 2 Tốc. |
| Tướng thường 20 → 21 HP | Thuốc 8 → 9, Dưỡng thương 14 → 15 | Dưỡng thương đưa về mốc tròn gần nhất, đòi hỏi nghỉ một trận và đội thắng. |

Các ngưỡng trên kiểm theo `potionBase`, `healingFor`, `shield`, `fireAmount`, `lampCost`, `refreshGear` và `recoveryHP`. Huyết Luyện hưởng thưởng Quỷ 20% sau bước làm tròn gốc của thuốc hoặc Giáp, rồi lấy phần nguyên. Khiên từ hồi dư bị giới hạn riêng theo trần HP. Kết Liễu xét tỷ lệ HP và bỏ qua Khiên. Điều Tiết tính cả Khiên lẫn cháy. Đổi trần còn có thể chuyển đích đánh của địch hoặc đích được Lục Thiểm bảo vệ.

## 2. Kiểm tra chéo phép đo PR #10

Dùng mã tại mốc trên, Node 24.22.3. Mỗi hàng bên dưới chạy lại cùng 200 bản đồ mới. Nhóm `pact` đeo Chiến Khôi, Huyết Khế và Âm Dương Lôi Hoàn từ đầu. Bot có hai bình thuốc, ưu tiên Nghỉ chân, giữ tài nguyên qua trận, không nhặt thêm đồ hoặc Dưỡng thương, có lời giải trụ của game. Mỗi nhánh chỉ thay đổi một tướng. Đơn vị là **số run đội thắng trên 200**. Hai số cuối đếm các bản đồ chỉ một trong hai nhánh thắng.

| Đường | Tướng | Gốc | +1 Máu | +2 | +3 | +4 | +10 điểm % hút máu | Chỉ hút máu / chỉ +4 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Tránh rồng | Huyết Luyện | 61 | 62 | 67 | 66 | 74 | 97 | 28 / 5 |
| Tránh rồng | Vô Ảnh | 61 | 54 | 54 | 58 | 60 | 52 | 6 / 14 |
| Tránh rồng | Lục Thiểm | 61 | 63 | 58 | 58 | 59 | 68 | 10 / 1 |
| Đánh rồng | Huyết Luyện | 6 | 7 | 7 | 9 | 9 | 12 | 7 / 4 |
| Đánh rồng | Vô Ảnh | 6 | 4 | 7 | 13 | 14 | 10 | 6 / 10 |
| Đánh rồng | Lục Thiểm | 6 | 5 | 9 | 7 | 8 | 8 | 4 / 4 |
| Tránh rồng, riêng Vô Ảnh tháo Huyết Khế | Vô Ảnh | 48 | 50 | 51 | 47 | 44 | 50 | 10 / 4 |

**Điểm mạnh.** Cùng seed, cùng đường, cùng đối thủ từng tầng. Đo cả đội thắng và tướng sống. Dùng đúng xử lý Khiên, hồi dư, thừa sát thương, lượt và trạng thái qua trận. Chênh lệch có thể kiểm bằng hai cột chỉ thắng một phía. Ví dụ 28 trừ 5 bằng 23, tương ứng 11,5 điểm phần trăm trên 200 bản đồ.

**Giới hạn quan trọng.**

1. Nhánh +4 cấp điểm miễn phí từ đầu, HP cũng đầy. Đó là thử nghiệm tăng sức mạnh vượt 100. Không dùng thẳng con số này để định giá một giao dịch trả bằng Công hoặc Tốc giữa run.
2. Mốc đầu tiên bắt kịp tỷ lệ thắng có thể sai lệch nghiêm trọng. Ở đường rồng, Lục Thiểm +2 thắng 9, +3 thắng 7, +4 thắng 8. Dừng tại +2 sẽ che mất đảo chiều. Nếu đường không ổn định, ghi số lần đảo kết quả và chưa định giá. Nếu chưa chạm trong khoảng thử, không ngoại suy.
3. Giữ tướng sống và giúp đội thắng có thể trái chiều. Tránh rồng, Vô Ảnh gốc sống đến cuối 15 lần, tăng hút máu sống 49 lần. Đội thắng lần lượt 61 và 52. Khi tháo Huyết Khế, tỷ lệ thắng gốc cũng đổi. Phải so hiệu ứng trong từng cấu hình trước khi so hai cấu hình với nhau.
4. Đường rồng chỉ có 6 lần thắng gốc. Không dùng chênh vài run để chốt giá. Hai đường dùng chung seed và khác cả lựa chọn sau tầng 5. Chênh lệch giữa chúng không đo riêng sức mạnh con rồng.
5. Bot phản ứng theo tỷ lệ máu, có thể đổi cả mục tiêu, thời điểm uống thuốc và nhịp đánh. Khi tắt quyết định uống thuốc, đường tránh rồng có 47 lần thắng gốc. So hút máu với +4 Máu, Huyết Luyện đạt 85/62, Vô Ảnh 45/58, Lục Thiểm 61/59. Lục Thiểm từ chênh 9 run xuống 2. Chưa thể coi lợi thế này là một hệ số ổn định.
6. Hồi thực và Khiên tạo cộng dồn trong cả run phụ thuộc số tầng đi được. Người sống lâu có thêm cơ hội hút máu. Chưa thể lấy các tổng này làm nguyên nhân thắng. Hiện công cụ chưa tách Khiên thật sự đỡ đòn, hồi dư bị phí và số lượt mất vì thuốc.

### Ví dụ có thể chơi lại bằng seed 708

Hai nhánh chỉ khác Vô Ảnh được cộng 10 điểm phần trăm hút máu. Ở tầng 1, sau lần đánh thường chí mạng gây 11, Vô Ảnh có 15 hoặc 16 HP. Đến lượt 18, bot chuyển Kim Lôi Giáp từ Vô Ảnh sang Lục Thiểm ở nhánh có hút máu. Đã có khác biệt chiến thuật trước khi Huyết Khế bật.

Đến lượt 14 tầng 3, sau Phong Nhận, Quỷ Nha còn 8 HP ở cả hai nhánh. Vô Ảnh gốc còn 9/18, Huyết Khế bật, đánh 9 và kết liễu. Có hút máu thì còn 15/18, đánh 7, Quỷ Nha còn 1 và đánh Huyết Luyện mất 3 HP. Đội gốc thắng run, đội có hút máu thua. Đoạn này chứng minh được cơ chế tại lượt đó. Nó chưa tách được nguyên nhân cuối cùng của thất bại.

## 3. Đổi ngang 100 điểm khác với tặng thêm Máu

Thử nghiệm ngoài game trên cùng 200 bản đồ tránh rồng. Sau khi tầng 1 kết thúc, trước khi chọn nút tầng 2, giả định được quyền phân bổ lại một lần. Tất cả tướng còn sống ở thời điểm đó. Không giả định người chơi chắc chắn nhặt được đan. Các cột có trả giá giữ đúng 100 điểm. Các cột tặng miễn phí chỉ dùng để tách tác động. Mỗi lần chỉ đổi một tướng.

| Tướng | Gốc | +7 từ đầu, đầy máu | +7 chỉ trần sau tầng 1 | +7 trần và bù phần tăng sau tầng 1 | +7 trả bằng Công | +10 chỉ trần sau tầng 1 | +10 trả bằng Tốc |
|---|---:|---:|---:|---:|---:|---:|---:|
| Huyết Luyện | 61 | 81 | 84 | 79 | 78 | 92 | 34 |
| Vô Ảnh | 61 | 61 | 52 | 59 | 42 | 62 | 42 |
| Lục Thiểm | 61 | 65 | 57 | 65 | 47 | 69 | 23 |

Ví dụ, đổi 10 điểm Tốc sang Máu cho Huyết Luyện tăng trần lên 50 HP nhưng làm Tốc giảm từ 6 xuống 4. Dùng 92 lần thắng của nhánh tặng +10 để dự báo giao dịch này sẽ bỏ sót cái giá phải trả. Với Vô Ảnh, +7 từ đầu có cùng 61 lần thắng như gốc nhưng có 17 bản đồ chuyển thua thành thắng và 17 chuyển thắng thành thua.

**Kiểm tra lại trên 300 bản đồ khác sau khi thấy kết quả trên**, seed 901–1200. Thử lại hai giao dịch có trả giá. Trong ngoặc là số bản đồ chỉ nhánh đổi thắng / chỉ nhánh gốc thắng. Hàng cuối tháo riêng Chiến Khôi ở cả ba nhánh.

| Tướng | Gốc | Trả 7 điểm Công | Trả 10 điểm Tốc |
|---|---:|---:|---:|
| Huyết Luyện | 88 | 101 (29 / 16) | 63 (11 / 36) |
| Vô Ảnh | 88 | 60 (13 / 41) | 62 (12 / 38) |
| Lục Thiểm | 88 | 78 (18 / 28) | 25 (2 / 65) |
| Huyết Luyện bỏ Chiến Khôi | 90 | 92 (24 / 22) | 57 (6 / 39) |

**Giải thích cần kiểm tiếp.** Ở thế Công, không hiệu ứng khác, Huyết Luyện đổi 7 điểm làm Công giảm 4 → 3. Đánh thường giảm 6 → 5, Toái Cốt đủ 15 Chiến Ý giảm 51 → 50. Cùng mức giảm 1 Công, Chưởng Tâm Lôi 6 trống của Lục Thiểm giảm 42 → 36 trên mục tiêu trung tính. Lợi ích thêm HP và chi phí mất Công thay đổi theo bộ chiêu. Không suy ra cần sửa tỉ giá Công từ hai trường hợp này.

**Cách tránh tính trùng.** Đo chênh lệch khi có Chiến Khôi là 101 − 88 = 13, khi tháo là 92 − 90 = 2. Phần chênh giữa hai hiệu ứng là 11 run trên 300. Ghi 11 vào ô tương tác của đúng tổ hợp trong mẫu này. Nếu đã dùng 13 làm giá trị thay đổi của cả build, không cộng 11 lần nữa. Cả phép đổi bao gồm mất Công và tăng Máu, nên không gán 11 cho riêng một chỉ số. Chênh lệch nhỏ cần thử lại trên nhiều đội và cách chơi.

## 4. Quy trình đề xuất cho các hiệu ứng kế tiếp

1. **Chốt đơn vị và thời điểm.** Ghi giá gốc, lúc áp dụng, có bù HP hay không, hiệu ứng tộc, bước làm tròn, điều kiện mất hiệu lực và cách kế thừa. Dùng nguyên bảng điểm trước thưởng tộc.
2. **Chọn đối chứng có thể chơi được.** Với chiêu chủ động, so với hành động tốt khác trong lượt đó. Với nội tại, giữ nguyên tướng và chỉ tắt phần cần đo. Với đồ, so một lần với ô trống và một lần với món thay thế. Ghi cả chi phí kích hoạt, lượt và thời gian chờ. Không trừ thêm chi phí đã xuất hiện trong mô phỏng.
3. **Đo ba khoảng thời gian.** Trong lượt, ghi số đích, đòn bị chặn, ngưỡng kết liễu hoặc lượt bị ngăn. Trong trận, ghi số hành động, thuốc tiêu, HP cùng tài nguyên còn lại. Qua run, ghi đội thắng, tướng sống cuối và số bản đồ đảo kết quả hai chiều. Giữ các cột độc lập để không quy đổi hai lần cùng một lợi ích.
4. **Đo giá trị biên theo từng nấc.** Cùng mức +10 điểm phần trăm, 0 → 10 và 25 → 35 là hai thí nghiệm khác nhau. So từng nấc với điểm Máu trước tộc. Khi việc đổi ngưỡng làm kết quả lên xuống, lưu đường kết quả thay vì ép một hệ số chung. Kiểm lại bằng giao dịch đủ 100 điểm và các seed chưa dùng để chọn mốc.
5. **Định giới hạn theo rủi ro.** Theo dõi riêng tình huống lặp vô hạn, miễn nhiễm kéo dài, vượt trần đã công bố hoặc địch không có lượt đáp trả. Ưu tiên giới hạn đúng nguồn gây vấn đề. Với tổ hợp hiếm có cách đối phó, ghi cả xác suất có đồ và chi phí kết hợp trước khi cân nhắc giảm sức mạnh. Chưa có dữ liệu rơi đồ trong phép thử này.
6. **Duyệt từng nhóm.** Sau khi chủ dự án chốt Máu, kiểm tra Công theo ngưỡng làm tròn và tỷ lệ chiêu, rồi Tốc theo số hành động đạt được trước các mốc nguy hiểm. Tiếp đến hồi phục, Khiên, sát thương, khống chế, tài nguyên và lượt. Chỉ ấn định ngân sách bộ kỹ năng sau khi đo các tướng hiện có.

## 5. Hướng dẫn kiểm tra chéo

- [Đối chiếu theo cặp](kiem-dinh-mau/doi-chieu.csv) ghi từng nhánh A, B, số lần chỉ A hoặc B thắng, cả hai thắng/thua, và số lần tướng còn sống khi thắng. Với mỗi hàng, bốn nhóm kết quả cộng lại bằng số bản đồ.
- [Kết quả từng seed](kiem-dinh-mau/theo-seed.csv) lưu thí nghiệm bổ sung đường tránh rồng. 0 là đội thua, 1 là đội thắng nhưng tướng gục, 2 là thắng và tướng còn sống. Ô trống là chưa chạy. Cùng seed ở nhiều hàng vẫn là một bản đồ. Không cộng các lượt đo đối chứng lặp thành nhiều mẫu độc lập.
- Có thể chạy lại bảng mục 2 trên chính [công cụ PR #10](../../tools/budget/engine.cjs) bằng lệnh sau. Đổi `huyetluyen` thành `voanh` hoặc `lucthiem`, đổi `normal` thành `drake`. Với Vô Ảnh chạy thêm `noPact` thay `pact` ở đường thường. Dòng `ls` là tăng 10 điểm phần trăm sau trang bị. `base` là gốc, `hp1` đến `hp4` là điểm cộng từ đầu.

```sh
node tools/budget/report.cjs run huyetluyen pact 10 200 4 701 normal
node --test tests/*.test.cjs
```

Các phép đo ngoài bảng mục 2 dùng biến thể tạm trong bộ nhớ, giữ nguyên mã nguồn và APK. Để kiểm tra độc lập, dùng cùng hàm `play` trên từng seed, cùng cách chọn nút và cùng thứ tự bốc địch. Các thay đổi cần tái hiện như sau.

| Nhánh | Thay đổi duy nhất so với gốc |
|---|---|
| noPotion, noPotionLs, noPotionHp4 | Tắt nhánh bot chọn bình thuốc lần lượt trong base, ls, hp4. Vẫn giữ thuốc trong túi. |
| start7 | Điểm Máu +7 trước khi đặt HP đầu run theo trần. |
| cap7, cap10 | Tại đầu vòng lặp f = 1 trước khi vào nút tầng 2, cộng 7 hoặc 10 vào điểm Máu của tướng còn sống. Không sửa HP hiện tại. |
| fill7 | Như cap7, đồng thời tăng HP hiện tại đúng bằng trần mới trừ trần cũ sau thưởng tộc. |
| fromAtk, fromSpd | Như cap7 trừ 7 điểm Công, hoặc như cap10 trừ 10 điểm Tốc. Kiểm tra tổng 100. Không đổi hồi chiêu, tài nguyên và HP hiện tại. |
| noHelm | Bỏ Chiến Khôi từ đầu, giữ hai món còn lại. Áp riêng trong lô 901–1200. |

**Đề nghị Claude kiểm tra độc lập** trên đúng HEAD, đối chiếu giao dịch với `trade` và `limit`, kiểm tra hai lần chọn mục tiêu ở seed 708 và tìm phản ví dụ đối với đề xuất tính 1 điểm cho 1 HP gốc. Nếu có bất đồng, ghi rõ giả định nào khác nhau và phép đo nào có thể phân xử. Chưa gộp hoặc đổi gameplay trước khi cả hai bên kiểm tra và chủ dự án duyệt.
