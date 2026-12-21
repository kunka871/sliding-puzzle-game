# Bản chụp DESIGN.md trước khi tách · 20/12/2026

> Lưu nguyên văn để tra cứu. Luật hiện hành ở [DESIGN.md](../DESIGN.md) và thư mục [thiet-ke/](../thiet-ke/).

# Path of Infinity · Thiết kế hiện hành

Cập nhật ngày 20/12/2026. Bản 0.99.9 cập nhật giao diện trận đấu ở mục 6a. File này là nguồn chuẩn. GDD trình bày (Claude Doc): https://claude.ai/artifact/2xPKEhFwGxM6u7bKyBhFuw (có phần cũ về vị trí, tầm đánh, chiến ý: **đã lỗi thời**).

Trạng thái: **giai đoạn 1 (xem KE-HOACH.md)**. Bản chơi thử 0.6x đã theo luật mới (sân thử Blight).

---

**Path of Infinity** là tên tạm, trước đây là Luân Hồi Đạo. v1.0.0 (63) là bản duyệt nội bộ. Giữ thư mục `games/tran-thu`, mã gói chuẩn `vn.tranthu.game` và gói thử `vn.tranthu.game.mavu` để người chơi có thể cập nhật đúng bản đã cài.

## Quy tắc thử v1.0.0

Phần này mô tả bản chờ chủ dự án duyệt. Dùng các số trong bảng dưới khi đối chiếu với hồ sơ cũ. Tên và cách đánh số phiên bản có thể đổi khi phát hành demo.

**Công thức chung** — Sát thương của một chiêu lên một đích bằng **Công × hệ số + số điểm cộng thẳng**. Cả hai thành phần có thể tăng theo số tầng. Nhập tổng của chiêu trước khi chọn số nhát. Chẳng hạn với 7 Công, chiêu nhân đôi và cộng 3 sẽ gây 17. Chia ba nhát thì lần lượt gây 6, 5, 6.

1. Giữ bảng điểm trong bản lưu. 1 Máu giá 1 điểm, 1 Công giá 7 điểm, 1 Tốc giá 5 điểm. Tính thưởng tộc trên điểm gốc rồi lấy phần nguyên của Công đúng một lần. Từ v1.0.2, tầng chỉ ảnh hưởng tới Máu của quái thường và tinh anh. Cộng Công từ trang bị và hiệu ứng sau bước này. Không suy ngược ngân sách từ Công hiển thị. Hoán Cốt hiển thị chỉ số sau quy đổi.
2. Tính tổng trên từng đích sau thế đánh, chí mạng, dấu, Ấn và kháng. Làm tròn gần nhất, nửa điểm làm tròn lên. Đòn có sát thương tối thiểu 1 cho cả chuỗi, miễn nhiễm vẫn nhận 0. Hiệu ứng trên nhát đầu như Ấn Hỏa chỉ áp khi xử lý nhát đó.
3. Nhát thứ k nhận phần chênh lệch giữa tổng đến k và tổng đến k−1 sau làm tròn. Mỗi nhát xử lý Khiên, Vụ Ảnh, phản đòn và kết liễu riêng. Không bù sát thương đã bị chặn. Nếu trạng thái hay tập đích thay đổi, nhát kế dùng trạng thái mới.
4. Bảo Giám chỉ giảm 20% khi chia. Phân bổ phần dư cho phần lẻ lớn nhất, hòa thì ưu tiên đích được chọn rồi thứ tự ô. Phần bằng 0 không kích phản sét, không phá Vụ Ảnh.
5. Ấn Mộc dùng máu thực mất. Ấn Thổ dùng sát thương trước Khiên. Tính thưởng Quỷ trước khi lấy phần nguyên của hồi phục và Khiên. Giữ ngưỡng kết liễu, thời gian chờ, giá trị hồi thuốc và tỉ lệ Kim Lôi Giáp như cũ.

| Tình huống ở chỉ số gốc, địch đủ máu | 0.103.0 | v1.0.0 |
|---|---:|---:|
| Lôi Kiếp mỗi địch trung tính | 12 | 14 |
| Lôi Kiếp lên Địa Hỏa Long | 6 | 7 |
| Chưởng Tâm Lôi đủ 6 trống | 41 | 42 |
| Phản sét mỗi lần | 3 | 4 |
| Đoạt Mệnh thường | 18 | 18 |
| Sát Cơ rồi Đoạt Mệnh chí mạng | 42 | 39 |
| Toái Cốt 15 Chiến Ý, thế Công | 51 | 51 |
| Đấm thường thế Công qua Bảo Giám, 3 địch | 1 + 1 + 1 | 2 + 2 + 1 theo ưu tiên |
| Địa Chấn đầu run, mỗi tướng | 2 | 3 |
| Địa Hỏa Long thường / Trảo / Cuồng Triều | 8 / 12 / 6 | 8 / 12 / 6 |

**Thử trong bản này** — Sĩ khí thêm 1 Công, Huyết Khế thêm 2 Công khi còn tối đa nửa máu, Liệp Khuyển thêm 2 Công sau mỗi lượt của nó. Ưu tiên theo dõi Địa Chấn nhiều lần lên hai tướng mỏng máu và ngưỡng hạ gục của Vô Ảnh. Chưa áp đề xuất đổi Kim Lôi Giáp thành 5 Khiên hay đổi Ấn Kim thành cộng thẳng.

## 1. Giá trị cốt lõi

- **Tổ hợp là cái hay.** Không run nào giống run nào, mỗi trận một điều kiện thắng, người chơi tự do sáng tạo lối đánh.
- **Random đầu vào, kết quả cố định.** Random quân, Ấn, địch, mục tiêu màn. Sát thương không trượt, không xúc xắc.
- **Không có gì đi kèm** (tinh thần Slay the Spire). Ấn và đồ đều là phần thưởng ngẫu nhiên. Run không có Ấn vẫn phải thắng được.
- **Mảnh nào cũng phải tương tác với mảnh khác.** Mảnh chỉ cộng số mà không tác động gì thì loại.
- **Cơ chế quan trọng hơn con số; game là tổ hợp** (nhắc lại 15/12). Cân bằng thì ưu tiên sửa cơ chế và cách các mảnh ghép với nhau; chỉnh số chỉ để tinh chỉnh. Nhân vật gốc để chừa chỗ cho Ấn và item tạo tổ hợp.
- **Không đặt giới hạn cứng; để địch có cách phá.** Áp dụng cho khiên, choáng, tốc độ...
- **Cơ chế đơn giản thì mới mix dễ.** Mỗi chiêu ghép từ các mảnh đã chốt; mỗi nhân vật được tối đa 1 cơ chế độc quyền.
- **Độ phức tạp do người chơi chọn.** Luật có chiều sâu, nhưng bề mặt dễ: chơi đơn giản (đánh thường, dùng chiêu khi có) vẫn được; ai muốn thì đào sâu (tích tầng, canh nhịp, combo). Mỗi mảnh đơn giản, phức tạp nằm ở cách người chơi ghép chúng.
- **Ít chi phí: dồn tài nguyên vào thứ tốn thời gian nhưng không tốn tiền** (thiết kế, hệ thống, tổ hợp, câu chữ, quest). Hạn chế thứ tốn tiền (tranh vẽ nhiều, lồng tiếng, cảnh động).
- **Chiêu phải là thứ dùng có tính toán**, không phải cứ hồi xong là bấm.
- **Không đóng khung vai trò** (tank, sát thủ, hỗ trợ...). Thiết kế từ tính chất nhân vật; vai trò do người chơi và build quyết định. Đa dạng được kiểm tra bằng cơ chế mỗi con chạm tới, không bằng nhãn vai trò.

## 2. Cấu trúc run

- **Khởi đầu:** hiện 5 quân ngẫu nhiên, chọn 3.
- **Đội hình:** 3 nhân vật mỗi trận. Bản thử 0.90 dùng 3 lính khác loại mỗi trận thường.
- **Quân chết** mất luôn trong run. Hồi sinh chỉ qua spell hoặc phần thưởng. Phải tuyển được quân mới giữa run.
- **Bản đồ rẽ nhánh:** trận thường, trận khó, shop, hồi máu, sự kiện, trùm. Có vàng để mua ở shop.
- **Phần thưởng nhiều loại:** buff, giảm sức địch, hồi máu, hồi sinh, đồ, Ấn, quân mới.
- **Đồ:** mỗi run build lại từ đầu. Đồ có nội tại thiên về cơ chế hơn chỉ số, ghép được (chi tiết chưa chốt).
- **Cân bằng tổ hợp** — Khi đánh giá sức mạnh, xét cả khả năng ghép đủ bộ trong một run ngẫu nhiên. Có thể giữ những tổ hợp rất mạnh nếu chúng hiếm gặp.
- **[Custom](../BAI-DO.md)** — Ý tưởng cho giai đoạn sau. Nếu triển khai, kết quả chơi tùy chỉnh không tính vào tiến trình chính.
- **Mỗi run chơi một Act**, lưu sau mỗi nút. Mỗi Act có bộ địch và trùm riêng. Qua Act mới, build lại từ đầu. Độ phức tạp tăng dần, chỉ số gốc giữ nguyên.

### Viện trợ giữa các Act (thiết kế, chưa cài trong 0.94)
- Lưu đội hình và build khi hoàn thành Act. Từ mốc 50% của Act sau, người chơi có thể mượn một tướng từ đội hình đã lưu để thay một tướng trong đúng một trận. Hết trận, tướng được thay trở lại đội.
- **Tướng viện trợ có thể gục trong trận mà vẫn còn nguyên trong bản lưu**, kể cả khi đội thua. Build đã lưu được bảo toàn.
- Khi cân bằng, mỗi thử thách cần có cách hóa giải mà người chơi có thể nhận ra và thực hiện. Kiểm tra cả trường hợp đội hiện tại tự vượt trận và trường hợp tướng mượn quá mạnh khiến cách chơi nào cũng như nhau.
- Còn mở việc giới hạn số lần mượn, cách tính mốc 50% trên bản đồ rẽ nhánh và phạm vi chọn đội hình cũ khi đã qua nhiều Act.

### Run thử 10 trận (bản tối giản, chốt 15/12, cài 0.78)
- Đội cố định 3 tướng (chưa có màn chọn 5 lấy 3). Bản đồ 10 tầng sinh ngẫu nhiên, đi trái sang phải, mỗi tầng 2–3 nút nối rẽ nhánh không cắt chéo.
- Bản đồ có **Trận thường** (lính ngẫu nhiên), **Tinh anh** (1 tinh anh và 3 lính), **Nghỉ chân** (tướng còn sống hồi 40% máu tối đa, tộc Quỷ tăng 20% lượng hồi), **Địa Hỏa Long** ở nhánh tầng 5 và **Ma Vũ Điểu** ở tầng 10. Tầng 1 chỉ có trận thường. Tầng 2 có thể gặp tinh anh. Tầng 9 luôn có ít nhất một điểm Nghỉ chân.
- Từ 0.103.0, bốn quái thường và hai tinh anh đổi 10% điểm Công gốc sang Máu theo đúng ngân sách. Từ v1.0.2, Công và Tốc khi vào trận giữ nguyên qua các tầng. Hiệu ứng trong trận như Thị Huyết vẫn tác động bình thường. Địa Hỏa Long và Ma Vũ Điểu giữ nguyên toàn bộ chỉ số.
- **Máu quái thường và tinh anh** tăng tuyến tính theo số tầng trên bản đồ, mỗi bước thêm 3,75% máu gốc sau thưởng tộc. Tầng 1 dùng 100%, tầng 5 dùng 115%, tầng 9 chạm trần 130%. Làm tròn đến số nguyên gần nhất sau khi nhân. Đánh lại không cộng thêm lần nữa.
- **Mục tiêu cân bằng** là đội có một món hợp lối chơi cho mỗi tướng vẫn cần chọn đích và quản lý tài nguyên tốt mới qua run. Đội giữ lượng máu còn lại sau trận. Tướng gục rời đội đến hết run. Cả đội gục thì thua run. Tự lưu sau mỗi nút.
- **Cài đặt:** tốc độ hoạt ảnh 1x/2x/3x, rung màn hình. **Thử nghiệm:** bất tử, ép trận kế (lính / từng tinh anh / trận cuối), nhảy tầng, hồi đầy + hồi sinh, thắng ngay, đánh lại, +1 Ấn, bỏ run.
- **Báo cáo lỗi:** game ghi diễn biến, thao tác và mọi lỗi vào nhật ký trên máy (800 dòng gần nhất); nút Xuất báo cáo cho Chép hoặc Chia sẻ để dán vào chat. Không tự gửi đi đâu.
- **Màn hình chính (0.79):** Tiếp tục (hiện tầng đang đi), Run mới (hỏi lại nếu đang có run), Cài đặt, Thoát (trên APK). Từ Cài đặt có "Về menu chính". Rời giữa trận hoặc tắt app giữa trận: khi Tiếp tục, trận đó đánh lại từ đầu với máu trước trận (không mất trận, không lách được).
- Chưa có: phần thưởng sau trận, vàng/shop, sự kiện, tuyển quân, trùm thật.

## 2b. Câu chuyện (chốt hướng 14/12)

- Có **cốt truyện đủ hay**, không chỉ một câu mở đầu.
- Gu: **dễ hiểu, không xoắn não, nhưng bí ẩn khó đoán.** Kể chủ yếu bằng chữ (rẻ), hé lộ dần.
- Có **questline**: hoàn thành bằng **một số tổ hợp đội nhất định** và **phá một số map cụ thể** (ví dụ: vượt vùng X với đội có Y). Câu chuyện mở dần qua quest, đồng thời đẩy người chơi thử những tổ hợp mới.
- **Tiền đề (chốt 14/12):** các nhân vật là **những kẻ lang thang vô định trong một thế giới nguy hiểm**. Tộc khác nhau, người lạ gặp trên đường, nhưng **không có lựa chọn nào khác** ngoài kết hợp để vượt qua. Giải thích tự nhiên vì sao đội hình ngẫu nhiên, người chết mất hẳn, người mới gia nhập dọc đường.
- **Không áp lực thời gian.** Động lực là **tiến về phía trước để thoát khỏi tình cảnh mù mịt** trước mắt, không phải bị thứ gì đuổi.
- **Câu chuyện phải có ý nghĩa, truyền tải một thông điệp**; không phải thứ người chơi bấm bỏ qua. Thông điệp: chưa vội, để nảy ra tự nhiên (đã loại: duyên khởi, vô thường, thuận tự nhiên, phi lý; "dù mất mát vẫn bước tiếp").
- **Chương 1: vùng sương mù** (chốt 14/12). Sương chỉ tượng trưng cho sự bí ẩn; sinh vật trong sương để ngỏ nhiều hướng giải thích, không chốt một đáp án. Vượt qua thì sương tan, lộ đường và một mảnh sự thật. Quái chương 1 thiết kế theo bối cảnh này.
- Còn mở: vì sao họ lang thang, thế giới này là gì (phần bí ẩn).
- Đã loại: hành trình hoá thân, tai ương lan tràn, vòng lặp, có thứ đuổi phía sau (gây áp lực thời gian).

## 3. Luật chiến đấu nền

- **Không có vị trí.** Không có ô đứng, tầm đánh, đổi chỗ, đẩy/kéo. Chiều sâu đến từ combo cơ chế.
- **1 lượt = 1 hành động.**
- **Dòng thời gian:** thời gian chờ = 100 ÷ Tốc. Tốc cao thì đi nhiều lần hơn. Cuộc đua Tốc được kiểm soát bằng nguồn cung Tốc, không bằng trần. Thay đổi Tốc có tác dụng ngay, tính theo tỉ lệ thời gian còn chờ. Không còn khái niệm "vòng".
- **Tốc:** phe mình số chẵn, địch số lẻ. Mọi thay đổi Tốc theo bước 2. Hai lượt trùng thời điểm thì Tốc cao đi trước; cùng phe, cùng Tốc thì theo thứ tự đội.
- **Hiển thị lượt:** thanh thời gian có khoảng cách thật, hiện 8 lượt tới. Chọn chiêu Nhanh/Chậm thì hiện bóng mờ vị trí mới. Bảng chi tiết hiện Tốc bằng vạch kèm câu so sánh.
- **Hiệu ứng "n lượt"** giảm vào cuối lượt của con mang nó.
- **Ý định địch:** biểu tượng nhỏ trên đầu, bấm vào thì hiện bảng chi tiết. Địch luôn làm đúng như đã báo; mục tiêu đổi thì ý định cập nhật.
**Chọn mục tiêu · thử nghiệm 0.93**

Chủ dự án chọn bốn quy tắc phổ thông để thử. Hai vị trí dành cho miniboss và boss còn mở. Bảng 0.92 nằm trong lịch sử. Mỗi loại quái có một quy tắc cố định trong bản này.

| Hành vi | Đích cho đòn đơn | Phân bổ thử |
|---|---|---|
| Kết Liễu | Máu hiện tại chia máu tối đa thấp nhất. Bỏ qua khiên. | Quỷ Nha, Liệp Khuyển |
| Quấy Rối | Tướng hợp lệ đầu tiên trên dòng thời gian ngay sau lượt của quái. | Phong Linh |
| Trả Đũa | Người gần nhất làm chính quái đó mất máu. | Lữ Khách, Thạch Tâm |
| Báo Thù | Người gần nhất làm một đồng đội khác của quái mất máu. | Giáp Trùng |

Tên Kết Liễu chỉ mô tả lựa chọn mục tiêu. Không thêm sát thương hay xử tử. Trong 0.92, tên Báo Thù cũ chỉ việc đánh trả cho bản thân. Từ 0.93 ý nghĩa cũ chuyển sang Trả Đũa.

**Quy ước đang thử**

- Loại tướng gục và đang ẩn mình. Ưu tiên Khiêu khích trong nhóm còn lại, sau đó xét hành vi. Nếu hòa hoặc không có người gây sát thương hợp lệ, chọn theo thứ tự ô của đội. Không có đích thì chờ. Tạo khiên và đòn toàn đội giữ luật riêng.
- Quấy Rối xét thời điểm hành động, kể cả thay đổi do Nhanh, Chậm. Nếu trùng giờ thì ai có Tốc cao hơn đi trước, rồi theo ô. Dự báo khi chưa đến lượt quái giả định lịch hiện tại tiếp tục, cập nhật lại sau mỗi thay đổi.
- Mỗi quái có bộ nhớ riêng kể từ lượt trước của nó. Chỉ mất HP mới tính. Đòn bị khiên đỡ hết không ghi đè. Đòn lan, phản, diện rộng và đòn hạ gục đồng đội đều tính nếu thực sự gây mất HP. Đánh chính quái Báo Thù không xóa ký ức về đồng đội.
- Mỗi lần đến lượt, quái chọn hành động rồi xóa ký ức, kể cả khi tạo khiên, chờ hoặc bị Khiêu khích. Phản sát thương phát sinh sau đó tính cho lượt tiếp theo. Không truy ngược người đánh cũ khi người mới nhất không hợp lệ.
- Ví dụ Vô Ảnh đánh Lữ Khách khiến cả Lữ Khách và Giáp Trùng nhớ Vô Ảnh. Huyết Luyện đánh Giáp Trùng không đổi hai ký ức này. Nếu Huyết Luyện đánh Quỷ Nha, Giáp Trùng chuyển sang Huyết Luyện còn Lữ Khách vẫn nhắm Vô Ảnh. Giả định tất cả còn sống, không ẩn mình, không Khiêu khích và quái chưa hành động xen giữa.
- Trên sân hiện tiêu chí, hành động và đích. Đỏ khi Khiêu khích, xanh khi xem trước. Bảng Mục tiêu giải thích đủ bốn hành vi. Dự báo dùng bản sao trạng thái, hủy chọn không đổi đích thật. Nhật ký trận ghi người gây sát thương, nạn nhân và quyết định chọn đích khi đến lượt.

| Cơ chế | Luật |
|---|---|
| **Khiêu khích** | Đòn đơn mục tiêu của phe kia buộc phải nhắm vào con này. Đòn diện rộng không bị ảnh hưởng. Số lượt theo chiêu. Hai phe đều dùng được |
| **Khiên** | Chặn sát thương trước máu, cộng dồn, tồn tại tới khi vỡ, không giới hạn. Địch có xuyên giáp, phá khiên, kháng khiêu khích |
| **Choáng** | Mất lượt kế, không cộng dồn. "Kháng choáng sau khi tỉnh" là nội tại riêng cho trùm. Công cụ chống (Cứng cỏi, Tỉnh táo, Phản xạ) tinh chỉnh theo từng con **Choáng là hàng hiếm (chốt 14/12):** mất 1 lượt trong CTB rất nặng, nên chỉ chiêu có điều kiện kích hoạt mới gây choáng; không có choáng từ đánh thường, Ấn hay chiêu dùng thoải mái. Không thêm luật kháng chung |
| **Suy yếu** | −25% sát thương gây ra. Không cộng dồn, số lượt theo chiêu |
| **Lộ sơ hở** | +25% sát thương nhận vào. Không cộng dồn, số lượt theo chiêu |
| **Nhanh / Chậm** | Nhanh: rút 50% thời gian chờ còn lại. Chậm: cộng 50% một thanh chờ đầy. Chiêu riêng có thể mạnh hơn |
| **Thiêu đốt (lửa)** | Không phải DOT. Đòn lửa gắn tầng Bén lửa; đủ 3 tầng thì Bùng cháy: một cú sát thương, xoá tầng, lan 1 tầng sang mọi đồng bọn, có thể nổ dây chuyền. Khiên chặn được |
| **Độc (DOT)** | Tầng cộng dồn; cuối mỗi lượt mất máu bằng số tầng rồi giảm 1. Khiên không chặn |
| **Hồi máu** | Không vượt máu tối đa, không hồi sinh |
| **Hồi tràn thành Khiên** | Phần hồi vượt máu tối đa chuyển thành Khiên (khởi điểm 50%) |
| **Tái sinh** | Tầng cộng dồn, cuối lượt hồi máu bằng số tầng rồi giảm 1. Độc và Tái sinh triệt tiêu nhau theo tầng |
| **Truyền khí** | Lấy máu con này cho con kia |
| **Hút máu** | Gây sát thương thì hồi lại một phần |

Dùng [quy tắc làm tròn của v1](DESIGN-BAN-CU-20-12.md#quy-tắc-thử-v100).

## 4. Nhân vật

- **Nhân vật = Tộc + Giống.** Không có lớp chức nghiệp. Thân phận không phải lớp riêng mà là thứ đạt được giữa run.
- **Giống** mang hình dáng, chỉ số và bộ chiêu cố định: **đánh thường + 2 chiêu có hồi chiêu + 1 nội tại** (chốt 13/12, thay khung cũ 1 nội tại + 1 chiêu thường + 1 chiêu đặc trưng). Với Nhân tộc, nghề chính là giống (Kiếm Khách, Đạo Sĩ...).
- **Chỉ số nhân vật:** Máu, Tốc, Sát thương cơ bản (các chiêu tính theo % của nó).
- **Ba loại kỹ năng** (chốt 14/12, dùng cho cả nhân vật và quái; ghi nhãn rõ trong bảng thông tin):
  - *Chủ động:* dùng trong lượt của mình (đánh thường không tính).
  - *Phản ứng:* tự kích khi điều kiện xảy ra, kể cả ngoài lượt (vd Địa chấn khi vỡ khiên).
  - *Nội tại:* luôn có hiệu lực, có thể tự kích khi đủ điều kiện (vd Blighted, Giáp sinh mệnh). Một hiệu ứng tự kích là nội tại hay phản ứng do thiết kế từng chiêu ghi rõ.
  - Cấm chiêu (vd 3 tầng Thối rữa) khoá chủ động và phản ứng; nội tại không bị khoá.
- **Hai loại sát thương:** *vật lý* (đánh thường, nanh vuốt, binh khí) và *nguyên tố* (chiêu mang tính chất lửa, băng, lôi, độc...). Mỗi chiêu mang nhãn một loại.
- **Hệ nguyên tố (chốt khung 14/12):** 7 hệ = ngũ hành (Kim, Mộc, Thuỷ, Hoả, Thổ) + Phong, Lôi. Luật chung, giữ đơn giản: đủ 3 đòn cùng hệ lên một mục tiêu thì **phe gây đòn nhận 1 Ấn hệ đó**; **mỗi phe giữ tối đa 1 Ấn, dùng chủ động** (chốt 14/12): đến lượt, người chơi bấm Ấn để gắn vào đòn sắp đánh; đòn đó được cường hoá theo hệ (bảng dưới), rồi Ấn mất. Không bấm thì Ấn nằm chờ. Quái dùng Ấn tự động theo luật đơn giản, đọc được. **Kho chứa được 2 Ấn** (chốt 14/12): Ấn mới không mất; đến lượt một quân của phe mình mà kho đang có 2 Ấn thì người chơi phải chọn bỏ Ấn không dùng, để kho về 1. Dùng 1 Ấn trong lượt đó cũng tính (giữ cái còn lại). Gọn lại: **hết lượt của bạn, kho còn tối đa 1 Ấn; dùng hay bỏ tuỳ bạn.** Hướng chung: luật Ấn đơn giản, chiều người chơi. Hai phe đều dùng luật này. Người chơi được chọn chỗ đặt hiệu ứng: chiều sâu combo đồng đội, không cần bảng tương sinh tương khắc. **Chỉ đòn nguyên tố tạo Ấn, nhưng đòn nào cũng mang được Ấn** (vật lý hay nguyên tố, chốt 14/12): nhân vật vật lý vẫn có vai "kết liễu combo". Điều kiện tạo Ấn dễ nên hiệu ứng không được quá mạnh; con số chỉnh bằng bot và chơi thử. (Thay ý cũ "Ấn chỉ là công cụ" và ý "+30% chung".)
  - **Bảng Ấn (chốt 14/12, do chủ dự án đặt):**
    | Hệ | Đòn mang Ấn |
    |---|---|
    | Hoả | +50% sát thương |
    | Lôi | Sét lan: 25% sát thương của đòn đó sang **toàn bộ** kẻ địch khác. Mạnh khi địch đông, yếu khi ít (chốt 14/12). Còn ngỏ: trận chỉ 1 địch (boss) thì Lôi không có tác dụng |
    | Mộc | Người ra đòn hồi máu (Hút máu), nháp 25% sát thương gây ra; Thối rữa chặn như mọi hồi máu |
    | Thuỷ | Mục tiêu bị Chậm (cộng 50% một thanh chờ, theo luật Chậm đã chốt) |
    | Kim | Có khiên: đòn bỏ qua Khiên. Không có khiên: mục tiêu bị Lộ sơ hở (+25% sát thương nhận từ mọi nguồn) 1 lượt (chốt 14/12) |
    | Thổ | Người ra đòn nhận Khiên, nháp bằng 50% sát thương gây ra (đổi từ Choáng, 14/12) |
    | Phong | Người ra đòn được Nhanh (rút 50% thời gian chờ còn lại) |
  - Sát thương thêm từ Ấn (tia sét Lôi) không tính vào bộ đếm 3 đòn, để Ấn không tự đẻ Ấn.
  - Chi tiết (14/12): Ấn chỉ cường hoá nhát đầu của chiêu nhiều nhát (vd Clean Cuts). Ấn Thổ tính theo toàn bộ sát thương đòn, kể cả phần khiên địch đỡ; Ấn Mộc tính theo máu thật trừ được. Quái dùng Ấn ngay ở đòn kế tiếp.
  - Tương khắc: không làm (phòng thủ không mang hệ; đội hình ngẫu nhiên thì khắc cứng thành may rủi).
- **Không gán hành (ngũ hành) cho nhân vật.** Tính chất lửa, nước... nằm ở chiêu thức. Cùng một tính chất có thể có nhiều nhân vật khác nhau về tính cách (ví dụ lửa dung nham = phá huỷ, lửa phượng hoàng = biến ảo, tái sinh). Con đường "Hấp thụ hành" của Linh tộc cần thiết kế lại cho hợp điều này.
- **Trình bày trận đấu (chốt 13/12):** màn hình **xoay ngang**, phe mình bên trái, quái bên phải trên cùng một sân. Không dùng khung thẻ; thanh máu nổi trên đầu, nút chiêu hình tròn. Nhân vật là **tranh 2D có hoạt ảnh** (kiểu Slay the Spire), không phải 3D: bước 1 cho ảnh co giãn nhẹ (thở, đung đưa, nén rồi bật khi ra đòn); bước 2 (sau) cắt ảnh thành từng mảnh gắn xương.
- **Bố cục sân (chốt 14/12):** mỗi bên tối đa **5 ô, 2 hàng ngang**: hàng trước 3 ô, hàng sau 2 ô so le, hàng sau nhỏ hơn chút cho có chiều sâu. Quái bay lơ lửng trên ô của mình. **Chỉ để hiển thị**, chưa có luật vị trí (luật vị trí vẫn trong bãi đỗ). Nhân vật cỡ khoảng một nửa bản 0.64 (Blight ~27% chiều cao màn hình).
- **Phong cách vẽ chung (chốt 13/12):** cách điệu, khối hình rõ, viền đậm vừa phải, tô màu đẹp; cơ bắp và dáng người được cường điệu. Ưu tiên dễ đọc khi hiển thị nhỏ trên điện thoại. Quy trình: chốt thiết kế hình ảnh bằng lời từng điểm, rồi mới tạo ảnh; prompt lưu ở `docs/tran-thu/art/PROMPTS.md`.
- **Ảnh hiện tại là ảnh tạm (chốt 15/12):** ảnh AI gen rải rác sẽ lệch tông dần (Lục Thiểm chibi, Blight tranh tối, Vô Ảnh hoạt hình). Giai đoạn này ảnh chỉ cần đủ nhận ra nhân vật, không mài từng ảnh. Khi bộ nhân vật chương 1 chốt xong gameplay thì **vẽ lại cả bộ một đợt** cùng một quy trình (hoặc thuê họa sĩ) cho đồng bộ. **Dừng làm asset mới** (biểu tượng chiêu, ảnh phụ) cho tới đợt vẽ lại: chỗ thiếu dùng emoji.
- **Đặt tên (sửa 15/12, bỏ danh hiệu):** mỗi nhân vật chỉ có **một tên tiếng Việt và một tên tiếng Anh**, không danh xưng, không danh hiệu kiểu ", the ...". Tên Anh không bắt buộc cùng nghĩa với tên Việt. Tên Anh phải đẹp và thuận tai khi viết bằng chữ Latin; không dùng phiên âm Trung kiểu Wuying (xấu mặt chữ); được lấy từ bất kỳ tiếng nào. Muốn mô tả nhân vật thì viết một dòng giới thiệu trong bảng thông tin. Hiện có: **Lục Thiểm / Rokusen**, **Vô Ảnh / Nihan**, **Huyết Luyện / Rudhira**. **Tên Anh đa ngôn ngữ (chốt 16/12):** mỗi nhân vật lấy tên từ một ngôn ngữ/nền văn hoá hợp hình tượng (Nhật, Ba Tư, Phạn...), hạn chế trùng gốc giữa các nhân vật; vẫn phải đẹp mặt chữ Latin, tra nghĩa và tra trùng game lớn; tránh tên thần linh đang được thờ cúng để khỏi phạm tín ngưỡng.
- **Song ngữ Việt–Anh:** tên chiêu cũng có hai bản; mọi chữ trong game tách ra bảng hai ngôn ngữ. (Quy ước danh xưng + danh hiệu 13–14/12 đã bỏ ngày 15/12.)
- **4 tộc: Nhân, Yêu, Quỷ, Linh** (sửa 14/12: Thú đổi tên thành Yêu; bỏ Vũ vì giống một nhánh của Yêu, thay bằng Quỷ), không dùng trục sao đánh giá (bỏ hẳn; tộc thể hiện qua đặc tính và con đường phát triển):

| Tộc | Sở trường / điều kỵ | Con đường phát triển |
|---|---|---|
| Nhân | Không có cả hai; dùng mọi đồ | **Trở thành:** thân phận để trống, nhận qua sự kiện |
| Yêu | **Thể chất vượt trội:** +20% Máu và Sát thương cơ bản (làm tròn xuống), Tốc giữ nguyên (tăng Tốc sẽ quá mạnh). Đặc tính tộc phải đúng với mọi con trong tộc | **Thức tỉnh huyết mạch:** một đường cố định nhưng sâu |
| Quỷ | **Hấp thụ sinh khí** (chốt 14/12, chủ dự án đặt): mọi lượng máu hồi (kể cả hút máu) và Khiên mà con Quỷ nhận vào được +20% (nhân lượng, không phải cộng chỉ số hút máu; khiên nó tạo cho đồng đội không được cộng). Quy ước: mỗi con Quỷ có ít nhất 1 nguồn hồi máu hoặc khiên trong bộ chiêu. Bản chất (miễn nhiễm) để sau | *(đang bàn)* |
| Linh | **Thể năng lượng:** mọi đòn (kể cả đánh thường) là sát thương nguyên tố, thưởng 20% đã tính vào Công trước khi ra đòn. Bản chất: miễn Độc (Thối rữa với Linh ghi trong chiêu của Tử Nhận) | **Hấp thụ hành:** đổi và trộn hành |

- **Đặc tính tộc:** hiện chỉ có thế mạnh; Nhân tộc không có thế mạnh (bù bằng con đường "Trở thành"). **Điểm yếu của tộc tạm cất** (13/12, xem BAI-DO.md); nếu làm lại thì điểm yếu là hạn chế lợi ích từ một nguồn, không trừ chỉ số, và không được chặn hướng build.
- **Đồ có điều kiện theo tộc:** đồ cơ thể (Sừng, Cánh) theo loài; binh khí chế tác thì Nhân tộc dùng được hết.

## 5. Cân bằng (nguyên lý chốt 13/12, con số tính sau)

### Thử nghiệm 0.90 ngày 16/12

Trong bản thử, dùng bảng này thay cho các con số cũ ở từng hồ sơ bên dưới. Giá 1 sát thương cơ bản tăng từ 5 lên 7 điểm cho cả hai phe. Mỗi tướng và lính có 100 điểm trước thưởng tộc, 1 máu giá 1 điểm, 1 tốc giá 5 điểm. Giữ phần điểm sát thương của các tướng và tinh anh, giữ nguyên kỹ năng. Mỗi trận thường chọn ngẫu nhiên 3 trong 4 loại lính, không lặp. Số địch ở trận tinh anh và trận cuối giữ nguyên.

| Đơn vị | Máu gốc | Điểm sát thương | Tốc |
|---|---:|---:|---:|
| Huyết Luyện | 40 | 30 | 6 |
| Vô Ảnh | 15 | 45 | 8 |
| Lục Thiểm | 25 | 45 | 6 |
| Giáp Trùng | 60 | 25 | 3 |
| Quỷ Nha | 35 | 25 | 8 |
| Lữ Khách | 45 | 35 | 4 |
| Phong Linh | 50 | 25 | 5 |

**Quy đổi bản 0.103.0** — Chuyển mỗi điểm Công cắt đi thành một điểm Máu trước thưởng tộc, giữ phần lẻ đến khi sinh quái. 7 điểm Công bằng 1 sát thương cơ bản. Máu chỉ làm tròn sau thưởng tộc và tăng trưởng tầng. Từ v1, Công được làm tròn xuống trước khi dùng chiêu.

| Đơn vị | Điểm Máu sau đổi | Điểm Công sau đổi | Máu sau thưởng tộc, chưa tăng tầng |
|---|---:|---:|---:|
| Giáp Trùng | 62,5 | 22,5 | 75 |
| Quỷ Nha | 37,5 | 22,5 | 45 |
| Lữ Khách | 48,5 | 31,5 | 48,5 |
| Phong Linh | 52,5 | 22,5 | 52,5 |
| Thạch Tâm | 64 | 36 | 64 |
| Liệp Khuyển | 42,5 | 22,5 | 51 |

Đo riêng số hành động của mỗi phe. Mục tiêu khoảng chục lượt ra quyết định của người chơi, theo dõi thêm số lượt quái và số lần chúng kịp ra chiêu.

### Mốc so sánh trước thử nghiệm

- **Chỉ số theo ngân sách:** mỗi nhân vật có **100 điểm** để đổi lấy chỉ số cơ bản. Tỉ giá: Máu 1 điểm/1 · Sát thương cơ bản 5 điểm/1 · Tốc 10 điểm/2. Mức chuẩn: Máu 40 · Sát thương 6 · Tốc 6. Mức sàn: Máu ≥ 10, Sát thương ≥ 2, Tốc ≥ 2.
- **Mỗi chiêu có ngân sách riêng**, tiêu vào hiệu ứng theo bảng giá. Combo không tính giá: bùng nổ khi ghép là phần thưởng cho người chơi. Đề xuất ban đầu (chưa chốt): ngân sách = 25 × số lượt hồi chiêu; mốc 100% sát thương = 30 điểm.
- **1 lượt = 1 hành động duy nhất** của 1 nhân vật. Đây là nền để mọi phép tính cân bằng đứng được.
- Bot đo và chỉnh bảng giá; bảng giá đã chỉnh thì áp cho mọi nhân vật sau.

## 5b. Quái và boss (nguyên tắc, chốt 13/12)

- **Quái cũng phải thú vị**, không chỉ là bao cát. Một số con **cố tình gây ức chế** để buộc người chơi đổi cách đánh.
- Ức chế nhưng **công bằng**: cơ chế luôn hiện rõ (ý định, mô tả khi chạm) và luôn có cách khắc chế.
- Quái khắc chế **một lối chơi** (dồn sát thương, tích tầng hiệu ứng, khiên, hồi máu...), không nhắm vào một nhân vật cụ thể.
- **Quái chia tộc như phe mình** (Nhân, Yêu, Quỷ, Linh), dùng chung luật tộc.
- **Số lượng:** đích dài hạn 50–60 loại quái; đa dạng thêm nhờ ghép đội hình, bản tinh anh và quái theo chương. **Chia theo 4 bậc** (chốt 14/12, đổi tên bậc cùng ngày). Bậc là nhãn nội bộ để định độ phức tạp, không hiện cho người chơi:
  - **Lính:** đơn giản, đọc trong 2 giây, nhưng có 1 đặc điểm nhỏ thật sự ảnh hưởng trận (che chắn, bầy đàn, tế phẩm...), tạo câu hỏi về thứ tự đánh. Mỗi chương 5–7 loại.
  - **Tinh anh:** 1 cơ chế riêng; chỗ cho quái gây ức chế, khắc chế lối chơi. Xen vào trận thường, mỗi trận 1 con. Mỗi chương 5–8 loại.
  - **Miniboss:** 2 cơ chế hoặc 1 cơ chế mạnh; canh giữa chương, trận khó tự chọn, thưởng lớn. Mỗi chương 3–4 loại.
  - **Boss:** nhiều giai đoạn, cơ chế độc quyền, kháng choáng sau tỉnh. Cuối chương; mỗi chương 2–3, mỗi run gặp 1.
- **Thế giới tự tạo, lấy cảm hứng phương Đông** (chốt 13/12): quái và nhân vật do mình nghĩ ra, không gắn truyền thuyết hay quốc gia nào (đỡ lo bản quyền, dễ có bản sắc). Đặt tên như Blight: danh xưng Hán-Việt + tên tiếng Anh.
- **Không dùng gia súc, gia cầm hay thú tầm thường** (lợn, gà, vịt...). Quái phải tử tế, có chất riêng. Sói Xám, Lợn Lòi, Tinh Linh Gió trong bản 0.6x chỉ là quái tạm.

### Nguyên tắc thiết kế quái (chốt 14/12)

Thiết kế từng con một, có suy tính; không tạo hàng loạt. Năm điểm, chốt lần lượt:
1. **Lý do tồn tại:** mỗi quái là một câu hỏi kiểm tra một kỹ năng của người chơi (chọn mục tiêu, chọn thời điểm, đọc dòng lượt, giữ máu, thích ứng build). Không nói được nó kiểm tra gì thì không làm.
2. **Đơn vị thiết kế:** thiết kế từng con (mảnh, một câu hỏi), cân bằng theo trận. Mỗi loại trận có ngân sách trận; mỗi con thêm vào trả "phí hành động". **Đội hình quái ghép ngẫu nhiên trong ngân sách trận** (chốt 14/12, thay ý cũ "trận soạn sẵn"): mỗi trận một tổ hợp khác nhau là gia vị của game. Khi thiết kế, không cần ghép thử từng con; bot chỉ kiểm tra tổng thể là không có tổ hợp nào vô lý. Trước mắt 4 lính cho chương 1; về sau thêm quái để có nhiều tổ hợp hơn.
3. **Tương tác với phe mình:** mỗi quái chạm đúng 1 hệ thống của người chơi (Miniboss/Boss được chạm nhiều hơn). Lính chạm nhẹ (làm tốn hơn), Tinh anh khắc chế rõ (buộc đổi cách đánh). **Gây khó, không vô hiệu:** không gì chặn đứng hoàn toàn một lối chơi. **Không nhắm vào hiệu ứng riêng của một nhân vật** (vd Blighted), chỉ nhắm hệ thống chung. **Đa dạng kiểu kích hoạt** (theo nhịp, theo sự kiện, theo tích luỹ); quái trong cùng một trận nên khác kiểu, để trận không thành bài đếm lượt. Mỗi chương phủ đều các hệ thống: dồn sát thương, tích tầng, tàng hình/né, dòng lượt, vật lý/nguyên tố (sau thêm hồi máu, khiên, khống chế).
4. **Đọc hiểu:** 3 lớp. Dáng nói vai trò (dưới 1 giây); biểu tượng đặc điểm cạnh thanh máu + ý định trên đầu (~2 giây); chạm giữ ra 1 câu ngắn ≤ ~15 chữ kèm số. Đặc điểm kích hoạt thì hiện ngay (chữ nổi/hiệu ứng). Một biểu tượng = một nghĩa trong toàn game.
5. **Nhịp:** độ dài trận theo bậc. Bàn khi ghép trận.
6. **Độ khó theo cả run, không theo từng trận:** một trận không cần khó đến mức chật vật. Cái khó đến từ hao mòn tích lũy (máu, quân chết, kinh tế). Người chơi phải tính chuyện hồi phục, tiêu tiền, sinh tồn qua nhiều trận. Trận tốt là trận có câu hỏi rõ và để lại hậu quả cho các trận sau, không phải trận suýt thua.
- **Cân bằng:** quái dùng **chung bảng giá** với phe mình (chỉ số, đặc điểm, cơ chế đều trả từ ngân sách); chỉ khác tổng ngân sách từng con, chỉnh về sau. Nháp: Lính ~60, Tinh anh ~100, Miniboss ~200, Boss ~350 (chia theo giai đoạn).

### Quái đã thiết kế: chương 1 (vùng sương mù)

**Nền trận chương 1 (chốt 15/12):** quan đạo cổ bỏ hoang xuyên rừng sương lúc chạng vạng. Bố cục lệch, không đối xứng. Đường lát đá nứt uốn vào sương, cụm cổ thụ xám đen dồn một bên, sương dày về phía xa; dấu vết người lạc ở rìa (bia đá chỉ đường đổ, nón tre rơi, đèn lồng vỡ còn le lói). Tông xám xanh lạnh, điểm ấm duy nhất là đèn lồng. Không torii, không bỉ ngạn. Giữa và nửa dưới phẳng để nhân vật nổi; mép trên và góc dưới tối cho giao diện. Prompt ở `art/PROMPTS.md`.

**Mê Vụ Lữ Khách** (迷霧旅客) / **Mistbound Wanderer** · Lính · tộc Nhân (không điểm cộng tộc) · chốt 14/12
- Nguồn gốc (một trong nhiều cách hiểu, để ngỏ): kẻ lang thang đã dừng bước và bị sương nuốt. "Mistbound" là số phận chung, có thể thành họ quái; boss chương 1 có thể nối vào (kẻ Mistbound đầu tiên).
- Chỉ số: 60% mức chuẩn → Máu 24 · Sát thương 3.6 · Tốc 3.6 (làm tròn khi cài).
- Đánh thường, và **một chiêu duy nhất:** cứ mỗi lượt thứ 3 của nó (3, 6, 9...) tung đòn 200% sát thương cơ bản. Nhịp: thường, thường, mạnh.
- Câu hỏi: đọc dòng lượt / chọn thời điểm (giết hoặc né trước lượt thứ 3 của nó).
- Đọc hiểu: ý định đòn mạnh hiện trên đầu trước lượt ra đòn.
- Hình chốt 14/12: `art/wanderer.png` (đã lật ngang; sprite `games/tran-thu/wanderer.png`). Bản chốt đi thẳng lưng, đao cong; chất "bị sương trói" bù bằng hiệu ứng sương trong game. Phác ban đầu: lữ khách gù, lê bước, kéo lê đại đao gỉ; nón tre rộng vành che mặt, chỉ thấy hai mắt trắng; áo choàng rách, tay nải; sương xám trắng tuôn từ gấu áo, cẳng chân tan vào sương; tông xám trắng, xanh lạnh; cỡ người thường, nhỏ hơn Blight. Prompt ở `art/PROMPTS.md`.

**Mê Vụ Giáp Trùng** (迷霧甲蟲) / **Mistbound Shellbug** · Lính · tộc Yêu · con đỡ đòn
- Hình chốt 14/12: `art/shellbug.png` (sprite `games/tran-thu/shellbug.png`). Phác: bọ mai rùa phóng to; mai vòm lớn, vành mai trong mờ có sương cuộn bên trong; thân giữa sần như đá, xám xanh rêu (chất bọ giáp sắt); dáng thấp, rộng, bò chậm. Tạo khiên: vành mai sáng, sương đông thành khiên bay sang đồng đội.
- 80% chỉ số chuẩn, dồn vào Máu (nháp: gốc 45/4/3 → sau Yêu 54/4.8/3). Đánh thường 100% sát thương cơ bản.
- **Chiêu (chốt 14/12):** mỗi 2 lượt, tạo Khiên cho chính nó và 1 đồng đội thấp máu nhất, mỗi khiên bằng 20% máu tối đa của người nhận. Không thêm chỉ số Giáp: con đỡ đòn dựng bằng Máu + Khiên (chốt 14/12).

**Mê Vụ Quỷ Nha** (迷霧鬼鴉) / **Mistbound Duskwing** · Lính 3 · tộc Yêu (chuyển từ Vũ, chốt 14/12) · quấy rối / gây sát thương · hình: **quạ xám tro**, ảnh `art/duskwing.png` (chốt 14/12; lông xám bạc ngấm sương, không đen để tách khỏi Blight; mắt trắng nhạt).
- Chỉ số (sửa 14/12 khi sang Yêu tộc): 60 điểm dồn vào Tốc, gốc Máu 15 · Sát thương 3 · Tốc 6 → sau Yêu +20%: 18 / 3.6 / 6 (Tốc từ 6.8 xuống 6, máu và sát thương giữ nguyên). Đánh thường 100%.
- Không có chiêu, đổi lại tốc cao, ra lượt thường xuyên hơn. Hướng chung cho quái có cánh: nhanh, quấy rối liên tục hoặc gây sát thương tốt.

**Mê Vụ Phong Linh** (迷霧風靈) / **Mistbound Razor** · Lính 4 · tộc Linh · hệ Phong (đòn mang tính chất gió) · chốt 14/12
- Hình: một cơn lốc nhỏ hình người. Chiêu tạo những lưỡi dao gió. Ảnh chốt 14/12: `art/razor.png`.
- Chỉ số nháp: 60% chuẩn → Máu 20 · Sát thương 3.6 · Tốc 4. Mọi đòn là nguyên tố (+20% của tộc Linh).
- **Chiêu Phong Nhận (tên tạm), kích hoạt theo tích luỹ:** mỗi khi phe nó bị đánh trúng (kể cả chính nó) tích 1 đốm gió; đủ 4 đốm thì lượt kế tung lưỡi dao gió diện rộng 100%, trúng cả mục tiêu tàng hình, rồi xoá đốm. Đứng một mình vẫn nguy hiểm.
- Câu hỏi: kiểm soát nhịp đánh của chính mình (đòn nhiều nhát cho nó tích nhanh), giết nó trước hay lờ đi, tàng hình lúc nào. Chạm hệ thống chung: tàng hình và đòn nhiều nhát.
- Đọc hiểu: 4 chấm đốm gió cạnh thanh máu.

**Thạch Tâm** (石心) / **Stoneheart** · Tinh anh 1 · tộc Linh · hệ Thổ · chốt 14/12
- Không mang tiền tố "Mê Vụ" vì có thể xuất hiện ở nhiều vùng. Quy ước: "Mê Vụ" chỉ dành cho quái riêng của vùng sương mù.
- Hình: golem đá, lõi nhỏ hình cầu phát sáng xanh lá giữa ngực, ảnh `art/stoneheart.png` (chốt 14/12).
- Chi tiết luật: vào trận đã có sẵn 7 Khiên. Địa chấn là chiêu *phản ứng* nên bị khoá khi dính 3 tầng Thối rữa; Giáp sinh mệnh là *nội tại*, không bị khoá. Mọi đòn (cả Địa chấn) là nguyên tố, +20% của tộc Linh.
- Hướng: chậm, máu to, nhiều khiên, sát thương to. Chỉ số nháp: Máu 60 · Sát thương 8 (×1.2 nguyên tố tộc Linh) · Tốc 2.5.
- **Nội tại Giáp sinh mệnh:** mỗi lượt của nó nhận 7 Khiên, khiên từ nguồn này tối đa 7 (tức hồi đầy về 7).
- **Địa chấn:** khi khiên của nó bị vỡ, gây sát thương diện rộng 45% sát thương cơ bản lên mọi kẻ địch.
- Câu hỏi: đánh nó là phải trả giá. Dồn sát thương phá khiên rồi đánh vào máu trong khoảng giữa 2 lượt của nó, hay dọn con khác trước. Chạm hệ thống chung: cách phân bổ sát thương.
- Đã bỏ: chiêu tích tụ đến lượt 7 tung 300% (quá tải bậc tinh anh, để dành cho miniboss, xem BAI-DO).

**Mê Vụ Liệp Khuyển** (迷霧獵犬) / **Misthound** · Tinh anh 2 · tộc Yêu · do chủ dự án đặt cơ chế, chốt 14/12
- Hình: chó săn yêu gầy, chân dài, lông xám tro tan vào sương, mắt trắng viền đỏ, vòng cổ da đứt (chó của kẻ đi săn lạc trong sương). Tên tiếng Anh Misthound là ngoại lệ của mẫu "Mistbound X". Prompt ở `art/PROMPTS.md`.
- Hướng: sát thương to, tăng theo thời gian; **không quá trâu** (máu vừa phải).
- **Chỉ số (chốt 14/12, theo thử bot):** gốc Máu 40 · Sát thương 5 · Tốc 5 → sau Yêu +20%: 48 / 6 / 5. Bản v1 dùng 51 máu, 3 Công, 5 Tốc trước tăng trưởng tầng. Sát thương theo lượt là 3 → 5 → 7 → 9… Bot thông minh mất ~45% máu; bot đánh thường thua ~43% số trận (đúng ý: phải đổi cách đánh). Tốc 7 thì thua sạch. Ảnh `art/misthound.png` (bản 1 của Gemini, chốt 14/12).
- **Nội tại 1: Thị Huyết** (嗜血) / **Bloodthirst**: sau mỗi lượt của nó, +2 Công, cộng dồn không giới hạn.
- **Nội tại 2: Vụ Ảnh** (霧影) / **Mistveil**: đầu mỗi lượt của nó dựng lại lá chắn: đòn sát thương đầu tiên trúng nó sau đó chỉ gây 1 sát thương.
- Câu hỏi: chống dồn một đòn to (vd Sát Cơ ×200%), sợ đòn nhiều nhát (Tất Sát, Lôi Kiếp, đòn nảy, tia lan Ấn Lôi). Áp lực thời gian khiến lối tích tầng phải tính nhanh. Hai nội tại cùng một chủ đề nên vẫn tính là 1 cơ chế bậc tinh anh.
- Đọc hiểu: số tầng nộ cạnh thanh máu; biểu tượng lá chắn sáng khi còn, vỡ khi đã gạt.

## 6. Nhân vật đã thiết kế

### 🐺 Vô Ảnh (無影) · sói trắng · sát thủ (làm lại, chốt 15/12) · Yêu tộc · thay Hắc Hổ Blight
- **Tên (chốt 15/12):** **Vô Ảnh**. Tên tiếng Anh **Nihan** (tiếng Ba Tư نهان, "ẩn giấu"; đọc "ni-han"). Lưu ý: ở Thổ Nhĩ Kỳ cũng là tên nữ.
- **Chỉ số (chốt 15/12, máu giấy):** gốc 15/9/8 (Máu/Sát thương/Tốc) → sau Yêu +20%: **18 / 10,8 / 8**. Máu thấp nhất đội, sát thương cao nhất, nhanh nhất.
Lý do làm lại: bộ cũ là kiểu tích lũy (chồng Thối rữa, tàng hình bỏ lượt rồi nổ) và quá mạnh (combo 450% + khoá chiêu ngay). Sát thủ đầu tiên phải trực diện: lượt nào cũng ra đòn. Hình hổ để dành cho nhân vật khác. Hình tượng mới: sói trắng.

| | Tên (chốt 15/12) | Hiệu ứng |
|---|---|---|
| **Nội tại** | **Tập Kích / Ambush** | Hạ gục một kẻ địch thì **tàng hình đến lượt kế tiếp của nó** (không bị chỉ định, vẫn dính đòn diện rộng). **Ra đòn hoặc hết lượt kế tiếp thì mất tàng hình** (sửa 15/12: không núp lâu được, khác áo Deathstalker Mantle của BG3; bản 0.82: hiện hình lúc ra đòn chứ không phải đầu lượt). Đòn đánh trong lượt đó **chắc chắn chí mạng: ×1,5 sát thương** cho mọi nhát (giảm từ ×2, 15/12), kể cả 2 nhát Đoạt Mệnh (không ngẫu nhiên, để người chơi tính trước được) |
| **Chiêu 1** | **Sát Cơ / Murder Mark** · hồi 3 | (sửa 15/12) **Không gây sát thương.** Gây **Sơ Hở** (tên tạm) đến hết lượt kế của Vô Ảnh: đòn của Vô Ảnh lên mục tiêu +50%. Đồng thời Vô Ảnh **ẩn mình**: tàng hình, lượt kế mọi nhát chí mạng ×1,5 (như Tập Kích). Combo: Sát Cơ → Đoạt Mệnh chí mạng lên mục tiêu → giết thì tàng hình tiếp |
| **Chiêu 2** | **Đoạt Mệnh / Kill Secured** · hồi 3 | Chém 2 nhát, tổng 250% Công. Mục tiêu còn **dưới 10% máu** sau nhát chém thì bị **kết liễu**. Có chỉ báo trước khi đòn sẽ đưa mục tiêu xuống ngưỡng kết liễu |

- **Chuỗi giết (chốt 15/12): cho phép.** Đòn chí mạng trong lượt tàng hình mà giết thêm thì tàng hình tiếp. Nếu quá mạnh thì địch có cách khắc chế hoặc nerf sau.
- Số hồi chiêu, ngưỡng 10% và ×2 là số khởi điểm, chỉnh sau khi đo bằng bot trong run.
- **Điểm yếu: máu giấy** dù là Yêu tộc.
- **Hình tượng: sói trắng** (chốt 15/12). Phải tách khỏi Mê Vụ Liệp Khuyển (chó săn xám tro, bốn chân): sói trắng là dạng người đứng hai chân, lông trắng.
- Bỏ Thối rữa (Hủ Thực) khỏi nhân vật này; cơ chế để dành (BAI-DO).
- **Ảnh tạm (duyệt 15/12):** `docs/tran-thu/art/voanh.png`, sprite tách nền bằng BiRefNet (`games/tran-thu/voanh.png`). Đã vào code từ bản 0.81. Chỉ báo ☠ chỉ hiện nếu cơ chế kết liễu của Đoạt Mệnh thực sự kích hoạt. Đòn làm máu về 0 trực tiếp không hiện ☠.

### 🐯 Hắc Hổ Blight: sát thủ khống chế (bản cũ 13/12, đã thay bằng mục trên; giữ để tham khảo)

**Bản sắc:** thần chết đi săn. Tàn bạo, hung hăng, gieo sợ hãi bằng sự thối rữa. Vết thương nó để lại mục từ bên trong.

**Hình ảnh** (đang chốt từng điểm, 13/12):
- **Hình dáng:** thú đứng hai chân kiểu người sói: đầu hổ thật, lông khắp người, chân thú, có đuôi.
- **Thể hình:** không gầy; vạm vỡ, thiên về sức bùng nổ như hổ thật. Dáng chữ V: vai và ngực rất to, eo thon, tay dày, chân thú khoẻ như lò xo nén (tham khảo tinh thần dáng kiểu Tai Lung, không chép nhân vật). **Không lộ múi cơ kiểu người**: lông dày ngắn ôm sát thân (thấy được khối cơ lớn mà không ra múi), chỉ xù ở bờm cổ, vai và cẳng tay; eo thon giữ dáng chữ V. Tránh xù khắp người (trông phát phì).
- **Ảnh mẫu chính thức (chốt 13/12):** `docs/tran-thu/art/blight.png` (ChatGPT, qua nhiều lần sửa). Đây cũng là mẫu phong cách cho các nhân vật sau. Ảnh do AI tạo: dùng được cho bản chơi thử; trước khi phát hành thương mại xem lại điều khoản và cân nhắc vẽ lại.
- **Trang phục tối giản:** thân trên gần như để trần; mũ trùm liền tấm choàng vai ngắn (điểm nhận diện thần chết); quần vải tối, đai lưng quấn đeo hai dao; băng quấn cẳng tay và cổ chân.
- **Tư thế:** đứng thẳng nhưng hơi khom kiểu rình rập của thú săn mồi (tự tin, chực vồ; không phải dáng hèn, lấm lét).
- **Vũ khí:** hai dao găm cầm ngược ở hai tay.
- **Màu:** đen và tím, vằn sọc tím như vết mục, mắt tím phát sáng.
- **Hiệu ứng thối rữa:** nó *mang đến* mục rữa, bản thân không mục (cơ thể khoẻ, sạch). Vằn tím phát sáng; lưỡi dao rỉ sương tím nhỏ giọt, giọt rơi tới đâu đất đen héo tới đó; dưới chân đất nứt, cỏ lá héo đen, mạch tím loang như rễ mục; vài bào tử tím rơi nhẹ từ mép áo choàng. Không hào quang quanh người (giữ dáng rõ trên điện thoại).

**Tộc:** Yêu. **Vũ khí (chỉ là hình ảnh, không phải luật chơi):** hai dao găm cầm ngược.

**Cơ chế độc quyền: Thối rữa**
- Mỗi tầng: nhận thêm 10% sát thương từ mọi nguồn.
- Từ 1 tầng: không được hồi máu.
- Đủ 3 tầng: chỉ được dùng đánh thường.
- Không tự mất. **Linh tộc chỉ nhận +5%/tầng** (điều khoản của riêng Hủ Thực, không phải đặc tính tộc Linh) thay vì +10%; tích tầng và khoá chiêu khi đủ 3 tầng giữ nguyên. Địch phá bằng Thanh tẩy.

| | Tên | Hiệu ứng |
|---|---|---|
| **Nội tại** | **Blighted** | Đánh thường hoặc chiêu trúng mục tiêu thì gắn 1 tầng Thối rữa cho mỗi đòn trúng |
| **Đánh thường** | | Sát thương 100% |
| **Chiêu 1** | **Hidden Threat** · hồi 2 | Tàng hình và bỏ lượt hiện tại. Không thể bị chỉ định, nhưng vẫn dính đòn diện rộng. Lượt kế tiếp mọi sát thương Blight gây ra ×200% |
| **Chiêu 2** | **Clean Cuts** · hồi 4 | 3 đòn, mỗi đòn 75% sát thương cơ bản. Chọn mục tiêu bằng 3 lần chạm: có thể 3 con khác nhau, hoặc dồn 1 con |

**Chỉ số tạm (100 điểm):** Máu 25 · Sát thương 7 · Tốc 8.

**Trạng thái:** tạm ổn (13/12). **Còn mở:** con số trong chiêu theo bảng giá; "gia vị" cho Tàng hình (xem BAI-DO.md).

### ⚡ Lục Thiểm / Rokusen (chốt 14/12; bỏ danh xưng "Lôi Chỉ" và danh hiệu 15/12)

- Linh tộc, hệ Lôi. Mọi đòn mang hệ Lôi nên tạo Ấn Lôi cho đội.
- **Tên (chốt 14/12): Lục Thiểm** (六閃, sáu tia chớp), khớp vòng 6 trống. Danh hiệu (chốt 14/12): linh tính tự sinh từ sấm sét của trời đất, không phải thần hay con của thần. Tiếng Anh: **Rokusen, the Thunderborn**; danh hiệu Hán-Việt: **Lôi Chỉ** (雷旨, ý chỉ của trời giáng bằng sấm sét). Tên đầy đủ: **Lôi Chỉ Lục Thiểm** / **Rokusen, the Thunderborn**. Tên quốc tế: **Rokusen** (cách đọc tiếng Nhật của 六閃; đối với Issen 一閃). Không nhắc Onimusha trong mô tả, quảng cáo.
- **Hình tượng (chốt 14/12): Lôi Đồng** (雷童, mô tả hình), lấy cảm hứng từ Lôi thần dân gian Nhật nhưng là thiết kế riêng: tiểu quỷ cỡ đứa trẻ, sừng nhỏ, tóc dựng như tia điện, ngồi xếp bằng trên đám mây giông; sau lưng một vòng 6 trống taiko bay như hào quang; da xanh trắng phát sáng, mắt vàng điện. Tránh: da hổ (trùng Blight), dáng người đứng lực lưỡng. Prompt trong `art/PROMPTS.md`.
- **Vai (chốt 14/12): gánh sát thương (damage carry).** Hệ quả: tướng 3 nên là hỗ trợ hoặc đỡ đòn để đội cân.
- **Kiểu sát thương (chốt 14/12): diện rộng, lan sét**, bù cho Blight đơn mục tiêu.
- **Đòn đặc trưng "Lục Thiểm" (chốt 14/12):** tích đủ 6 trống thì tung 6 nhát sét liên hoàn, mỗi nhát vào một kẻ địch ngẫu nhiên (trùng được). Cảm hứng tên: "Nhất Thiểm" (Issen, một nhát chớp) nâng thành sáu nhát; chỉ lấy tinh thần nhanh gọn, không lấy cơ chế phản đòn theo thời điểm.
- **Bộ chiêu cũ (14/12)** — Xem [thiết kế Lôi Kiếp chủ động ngày 19/12](DESIGN-BAN-CU-20-12.md#lôi-kiếp-chủ-động).
  - **Nội tại Lôi Kiếp:** tích 1 tầng (1 trống) mỗi khi có 1 mục tiêu nhận sát thương hệ Lôi trong trận. Đủ 6 tầng thì tự giáng **6 tia sét**. Trước mỗi tia, xếp địch còn sống trên sân theo tỷ lệ máu giảm dần, hòa thì ưu tiên ô nhỏ. Tia chính đánh mục tiêu đầu tiên với hệ số **60%** nếu còn từ 3 địch, **75%** nếu còn 2, **90%** nếu chỉ còn 1. Lan sang tối đa hai địch kế tiếp, mỗi địch chịu 50% sát thương cơ bản. Khi địch gục, tính lại hệ số từ tia tiếp theo. **Đầu mỗi lượt của Lục Thiểm tự gõ thêm 1 trống** (chốt 15/12). Giật xong, **đội nhận thẳng 1 Ấn Lôi** (chốt 14/12, bỏ ý ấn ký trên mục tiêu vì quá mạnh). 6 tia sét **không** tích tầng Lôi Kiếp và **không** tính vào bộ đếm 3 đòn tạo Ấn: mỗi lần Lôi Kiếp chỉ cho đúng 1 Ấn.
  - **Chiêu 1, Lôi Thần Thủ Hộ** (hồi 3): tạo Lôi Giáp cho 1 đồng minh chỉ định (kể cả chính mình); địch đánh vào bị phản sát thương hệ Lôi. Số liệu (chốt 14/12): Khiên = 20% máu tối đa người nhận, tồn tại tới khi vỡ; khi khiên còn, mỗi lần bị đánh trúng thì kẻ đánh nhận 50% sát thương cơ bản của Lục Thiểm (hệ Lôi); khiên vỡ thì hết phản. Mỗi lần phản tích 1 tầng Lôi Kiếp và tính vào bộ đếm 3 đòn.
  - **Chiêu 2, Chưởng Tâm Lôi** (掌心雷, hồi 1; đổi từ "Nhất Thiểm" 14/12, thuật pháp sấm sét dân gian Đạo giáo): 1 tia sét vào kẻ địch chỉ định, 150% sát thương cơ bản, nảy sang tối đa 1 kẻ địch khác: 25% sát thương của đòn chính (chốt 14/12, ăn theo mọi cộng thêm của đòn chính như Ấn Hoả, ×2). Sau đòn chính, loại mục tiêu chính và địch đã gục. Ưu tiên tỷ lệ máu cao nhất, rồi máu hiện tại cao nhất. Nếu vẫn hòa, chọn ngẫu nhiên, giữ kết quả trong lượt để xem trước và thi triển trùng nhau.
  - **Lôi Kiếp là nội tại** (chốt 14/12): không bị cấm chiêu khoá. Đủ 6 tầng thì tự kích ngay; nếu đang trong lượt địch thì kích sau khi đòn của địch xong.
  - **Chỉ số (chốt 14/12, 100 điểm):** Máu 25 · Sát thương 9 (mọi đòn nguyên tố ×1.2 của Linh tộc) · Tốc 6. Sát thương cao nhất đội, chậm hơn Blight, giòn.

### Tướng 3: Huyết Luyện / Rudhira · Quỷ tộc · đấu sĩ hai thế, tích Chiến Ý, hút máu (chủ dự án đặt bộ chiêu; **chốt bộ mới 16/12**)

| | Tên | Hiệu ứng |
|---|---|---|
| **Nội tại** | **Huyết Chiến** (血戰) / **Blood War** (đổi tên 16/12) | Hút máu 25% tổng máu địch thực mất do đòn trực tiếp. Quỷ tộc tăng lượng hồi lên 30%, làm tròn xuống một lần sau khi cộng thưởng. Khiên và sát thương dư không cho hút máu. **Vào trận ở thế Công.** |
| **Chiêu 1** | **Huyết Quỷ Quyền Thức** / **Rudhira Fistwork** (làm lại 16/12, thay Bất Hoại) · đổi thế, không hồi chiêu | Mỗi lượt đổi thế 1 lần, **không mất lượt**. **Thế Công** nhân sát thương mọi đòn lên 1,5 lần. Mỗi điểm sát thương gây ra sau Khiên tích **1 Chiến Ý**. **Thế Thủ** khiêu khích địch và **không được đánh thường**. Dùng Giữ thế để qua lượt. Mỗi điểm sát thương nhận vào, **kể cả phần Khiên đỡ**, tích **1 Chiến Ý**. **Bỏ phản đòn** (nhiều cơ chế quá thì mạnh). Đổi thế thì đổi ảnh |
| **Chiêu 2** | **Toái Cốt** (碎骨) / **Bonebreaker** · hồi 3 (làm lại 16/12) | Tiêu hết Chiến Ý. Sát thương bằng 100% sát thương cơ bản + 2 × Chiến Ý. Thế Công nhân toàn bộ kết quả với 1,5. Luôn đánh một địch, kể cả khi đủ 15 điểm. Ở mốc này, thế Công gây 51 và thế Thủ gây 34 khi không có hiệu ứng khác. |

- **Chiến Ý** (戰意) có trần 15, đầu run bằng 0 và không tự giảm. Toái Cốt không tự tích Chiến Ý.
- **Hiển thị từ 0.97** · Thanh Chiến Ý riêng trên máu Huyết Luyện luôn hiện số điểm hiện tại. Khi chọn mục tiêu, mũi tên chỉ số điểm dự kiến sau lượt. Hủy chọn giữ nguyên điểm. Khi đủ 15, thanh sáng vàng. Giữ thế chỉ kết thúc lượt, không tự cộng điểm.
- **Toái Cốt** là đòn đơn chủ động. Bảo Giám có thể chia đòn và Ấn Lôi vẫn tạo sét lan. Sét lan không hồi máu hay tích lại Chiến Ý. Phong Linh tích một đốm.
- Thế Thủ giữ Khiêu khích, vẫn được hút máu bằng Toái Cốt. Đổi sang Công trước khi đấm tăng sát thương nhưng bỏ hở đồng đội.
- Lôi Giáp của Lục Thiểm vừa bảo vệ Huyết Luyện vừa giúp giữ nguyên tốc độ tích Chiến Ý khi Thủ. Đòn 12 sát thương bị Khiên đỡ 8 vẫn tích 12 điểm. Phản sét không cộng thêm điểm cho Huyết Luyện. Thiêu Đốt cuối lượt vẫn tích điểm nếu Khiên đỡ hết.
- Bộ cũ 14/12 (Chiến Huyết, Bất Hoại có phản 50%, Toái Cốt 200% chỉ ngoài thế): đứng thủ cả trận, taunt vô hạn quá mạnh.
- Đã bỏ: bản đầu (Thế phản đòn hồi 4 + Khiêu khích kèm khiên); luật "dùng Toái Cốt xong lượt sau không được về thế thủ" (thừa).
- **Chỉ số bản 0.91** · Máu 40 · Sát thương 30/7 · Tốc 6. Ảnh: thế thường `art/huyetluyen.png` (khoanh tay), thế Bất Hoại `art/huyetluyen_the.png` (hạ tấn).
- Thử bot (đội 3 tướng, 0.76): Bất Hoại rất mạnh trước Misthound (khiêu khích kéo nó cắn vào, phản 50% nhát cắn đang tăng dần, hút máu): bot khôn chỉ mất ~15% máu. Theo dõi khi chơi thật.
- **Tên tiếng Anh (chốt 16/12): Rudhira** (tiếng Phạn रुधिर, "máu"; đọc "ru-đi-ra"). Mỗi nhân vật một gốc ngôn ngữ: Rokusen (Nhật), Nihan (Ba Tư), Rudhira (Phạn). Tên Việt chốt 16/12: **Huyết Luyện**.
- Đã bỏ: ý cánh cổng làm khiên (sáo mòn, giống La Sinh Môn trong Naruto và Braum).
- **Hình tượng (chốt 14/12):** quỷ võ sư Tu La bốn tay; da đồng đỏ, sừng, tóc trắng búi cao, cởi trần, quần võ đen, đai đỏ sẫm, tay quấn băng thấm máu. **Hai ảnh:** thế thường (khinh địch, tay vẫy gọi) và thế phản đòn (đứng tấn, tay thủ, khí đỏ sẫm bao quanh); trong game đổi ảnh khi vào thế. Phản đòn có hoạt ảnh gạt rồi đánh trả. Tránh giống Akuma (Street Fighter): không tóc đỏ dựng, không võ phục đen, không chuỗi hạt, không chữ phát sáng. Đã bỏ: quỷ chuông đồng.

## 6a. HUD chiến đấu (0.99.9)

- Viền vàng và dấu thoi đánh dấu lượt hiện tại và chiêu đang chọn. Khi xem trước, thanh lượt và viền máu của mục tiêu chuyển xanh ngọc. Nếu máu thay đổi, thanh máu hiển thị số hiện tại → số dự kiến. Hủy chiêu khôi phục số máu hiện tại / tối đa.
- Trên bản đồ, dấu thoi vàng đánh dấu các điểm có thể đi. Thanh đội và nút Đội hình nằm cùng cụm trên màn ngang từ 640 px. Màn hẹp tách nút để chừa chỗ cho túi thuốc.

- Tướng đến lượt có vòng sáng, chân dung nổi trên thanh lượt và thông tin ở góc trái dưới. Ấn (tên tạm) đặt tách nhẹ bên trái cụm kỹ năng. Có thể chọn Ấn trước hoặc sau chiêu. Chỉ đòn gây sát thương dùng Ấn. Giữ thế, đổi thế, Sát Cơ và Lôi Thần Thủ Hộ không dùng Ấn.
- Chọn chiêu, chạm mục tiêu để xem trước, chạm lại để xác nhận. Đổi mục tiêu hoặc đổi Ấn để tính lại. Chạm nền trống để hủy. Dự báo máu, khiên, hiệu ứng, mục tiêu nảy và thanh lượt sau chiêu.
- Tối đa 4 biểu tượng trạng thái dưới thanh máu, còn lại ghi +N. Khi chưa chọn chiêu, chạm một đơn vị để xem chi tiết. Trên màn hình ngang bảng hiện ở phía đối diện. Mỗi mục Hành vi, Hiệu ứng và Kỹ năng có phần nội dung cuộn riêng. Sơ Hở chỉ tăng sát thương từ Vô Ảnh, khác Lộ Sơ Hở tăng sát thương từ mọi nguồn.

- Chạm nút trên thanh máu để xem đòn sắp tới, mục tiêu và lý do chọn đích. Quái thường và tinh anh hiển thị sát thương cùng chân dung tướng bị nhắm hoặc biểu tượng cả đội. Boss giữ cảnh báo chiêu. Tên hành vi nằm trong bảng chi tiết và hướng dẫn Hành vi. Các biểu tượng dùng chung giữa hai nơi và sân đấu.
- Kết Liễu dùng trái tim nứt, Quấy Rối dùng đồng hồ cát, Trả Đũa dùng mũi tên quay lại, Báo Thù dùng khiên khắc chéo, Điều Tiết dùng cân, Truy Sát dùng tâm ngắm. Viền đỏ báo Khiêu khích. Viền xanh báo dự đoán sau chiêu. Đọc chi tiết không tiêu lượt, Ấn hay đổi mục tiêu. Chạm thanh máu hoặc nhân vật để chọn và xác nhận đòn.
- APK giữ hướng ngang. Trên màn siêu rộng, giới hạn sân và nút điều khiển trong vùng giữa rộng tối đa 2,25 lần chiều cao. Web chỉ chơi ngang. Khi cửa sổ dọc hoặc vuông, ẩn sân và nút điều khiển, hiện lời nhắc xoay ngang. Đổi hướng khi đang chọn chiêu phải giữ nguyên mục tiêu và Ấn. Dùng chung tọa độ vẽ và vùng chạm. Chạy thêm `node tools/check-combat-layout.cjs` với Playwright và Chromium khi sửa giao diện chiến đấu.

## 6b. Biểu tượng chiêu (chốt 15/12)

- **Phong cách chung:** biểu tượng tròn, vẽ tay cùng chất tranh nhân vật; mỗi tướng một màu chủ đạo (Tử Nhận tím, Lục Thiểm vàng sét, Huyết Luyện đỏ máu). **Trong cùng một tướng, các biểu tượng phải khác nhau về hình dáng chính** (nhìn bóng đen vẫn phân biệt). Gen kèm ảnh nhân vật để không lạc tông.
- **Đánh thường dùng chung một biểu tượng:** cây kiếm nhỏ đơn giản, màu trung tính (thép, chuôi vàng), không mang màu tướng nào.
- **Lục Thiểm:** Lôi Kiếp = 6 tia sét to xé mây giông đổ dồn xuống một điểm, nhìn từ dưới lên (tia dọc). Lôi Thần Thủ Hộ = pháp tướng sét: bóng người nhỏ (bóng đen hoặc bóng mờ) đứng giữa, quanh nó là một bộ giáp thiên tướng khổng lồ gấp 2–3 lần, làm hoàn toàn bằng tia sét vàng, bao trọn lấy người. Kiểu giáp thiên tướng Trung Hoa; tránh nét Susanoo (khung xương sườn, mặt nạ mũi dài, giáp Nhật, màu tím xanh). Chưởng Tâm Lôi = phóng chưởng nhìn chéo ba phần tư: bàn tay nhỏ da xanh trắng đẩy chưởng tới, luồng sét vàng xoáy bung ra phía trước (không sét xanh trắng, không tay đâm kiểu Raikiri). (Sửa 15/12 sau bản gen 2.)
- **Tử Nhận:** Hủ Thực = hai dao găm cong chĩa mũi xuống, dịch tím nhỏ lên khúc xương mục bốc khói (không vẽ thịt máu thực). Sát Cơ = đầu hổ trùm mũ, nửa mặt tan vào bóng tối, hai mắt tím le lói nhẹ. Tất Sát = ba vệt chém tím (một dọc, hai chéo) giao nhau thành dấu ấn như triện, giao điểm sáng rực (không dùng đầu lâu xương chéo).
- **Huyết Luyện:** Chiến Huyết = quỷ ngồi xếp bằng nhắm mắt, hai tay chắp, hai tay ngửa trên gối, sương máu xoay chậm, giọt máu bay vào người. Bất Hoại = thân trên thế tấn thấp, hai tay trên giơ cẳng tay chắn, hai tay dưới nắm chặt sát hông chờ phản, gợn sóng đỏ dội ngược. Toái Cốt = nắm đấm lao thẳng vào người xem, đốt tay đỏ rực như sắt nung, vòng sóng chấn động, xương vỡ bắn.

## 7. Chưa chốt

- Thiết kế các nhân vật tiếp theo (Blight đã xong phần lõi).
- Lên cấp (đề xuất: 3 cấp, mỗi cấp chọn 1 trong 2 nâng cấp).
- Hệ thống ghép đồ (đề xuất: 6 mảnh cơ chế → 21 món); số món mỗi con mang (đề xuất 2).
- Ấn: từ 14/12 nghĩa là **Ấn hệ** (mục 4, hệ nguyên tố). "Ấn (phép ngũ hành)" cũ đã bị thay thế, bỏ hẳn. Chỗ nhắc Ấn là phần thưởng ở mục 1–2 cần xem lại.
- Địch và trùm theo luật mới.
- Nguyên tắc hình ảnh cho AI.
- Con số cụ thể (máu, sát thương, ngưỡng) sẽ chỉnh bằng bot.

## Thiết kế sau bản 0.93 · Act 1 · 16/12/2026

### Lôi Kiếp và âm thanh (17/12, bản thử 0.99)

- Giữ thứ tự tính sát thương và phản ứng từng nhát. Hoạt ảnh gom tia chính và tia lan vào cùng một nhịp, có vòng sáng sáu dấu và sét phân nhánh. Sáu nhịp mất khoảng 0,93 giây ở 1× khi không có phản ứng chen vào. Cuối chuỗi hiện tổng máu và Khiên thực mất trên từng địch.
- Hiệu ứng âm thanh chạy tại máy sau lần chạm đầu tiên. Cài đặt lưu bốn mức Tắt, Nhỏ, Vừa, To. Mặc định Vừa. Dự báo và bot không phát âm thanh.
- Từ 0.99, Lục Thiểm dùng bản thu [Storm, Thunderbolts](https://commons.wikimedia.org/wiki/File:Storm_thunderbolts.ogg) của Jc Guan, PDSounds 301, thuộc phạm vi công cộng. Các đoạn thu đã cắt, điều chỉnh cao độ, lọc và phối stereo trong `thunder.js`. Mỗi tia Lôi Kiếp có một tiếng sét riêng. Tia cuối có đuôi sấm dài 2,35 giây, tiếp tục ngân khi đã chuyển lượt. Chơi nhanh giảm âm lượng các lớp chồng nhau và giữ cao độ gốc của bản phối.

### Dưỡng thương

- Từ bản 0.102.0, chạm chân dung trên bản đồ hoặc mở **Đội hình → Dưỡng thương**. Chọn tối đa một tướng còn sống dưới ngưỡng hồi. Có thể đổi người hoặc hủy trước trận. Cần ít nhất một tướng khác còn sống để ra trận.
- Tướng nghỉ vắng mặt suốt trận kế tiếp, kể cả khi đánh lại hoặc tải lại. Đồng Sinh Giáp tạm ngừng liên kết với người nghỉ. Nếu mọi tướng trên sân gục, run kết thúc.
- Khi đội thắng, tướng nghỉ tự trở lại với **70% máu tối đa sau trang bị**, làm tròn đến số nguyên gần nhất. Ví dụ Vô Ảnh còn 3/18 hay 10/18 đều trở lại với 13/18. Giữ nguyên hồi chiêu, Chiến Ý, trống, Tập Kích và Khiên Chiến Khôi của tướng nghỉ. Ấn của đội theo kết quả trận vừa đánh.
- Ô Nghỉ chân vẫn hồi máu theo luật riêng. Tướng đã chọn sẽ nghỉ trận chiến kế tiếp nếu còn đủ điều kiện. Nếu đổi đồ hoặc hồi máu khiến tướng đạt ngưỡng, game tự hủy lựa chọn.

### Trạng thái giữa các trận và bỏ lượt (17/12, bản thử 0.99.5)

- Sau khi thắng, lưu hồi chiêu của từng tướng còn sống, Chiến Ý của Huyết Luyện, trống Lôi Kiếp của Lục Thiểm, Tập Kích chưa dùng của Vô Ảnh và tối đa một Ấn của đội. Nếu hai Ấn giống nhau, tự giữ một. Nút **Đội hình** trên bản đồ cho xem những gì còn lại.
- Chỉ lượt của chính tướng đó mới giảm hồi chiêu. Ô nghỉ giữ nguyên các tài nguyên và hồi chiêu. Đánh lại dùng đúng trạng thái lúc vào trận. Đấu thử và run mới bắt đầu riêng.
- Tập Kích do hạ địch cho Vô Ảnh ẩn thân và chí mạng ở lượt kế tiếp, kể cả khi lượt ấy thuộc trận sau. Bỏ lượt sẽ mất cơ hội này. Ẩn thân từ Sát Cơ, dấu Sơ Hở, Khiên thông thường, Thiêu Đốt và các hiệu ứng tạm thời khác kết thúc cùng trận. Riêng Khiên từ Chiến Khôi được giữ khi còn đeo. Huyết Luyện vào trận ở thế Công.
- **Bỏ lượt** cho xem thứ tự hành động tiếp theo trước khi xác nhận. Tướng không đánh, không tiêu Ấn. Hồi chiêu, Thiêu Đốt và nội tại vẫn tính bình thường. Ví dụ, nếu Lục Thiểm mang 5 trống sang trận sau, trống thứ 6 ở đầu lượt sẽ được giữ khi chọn bỏ lượt. Huyết Luyện ở thế Thủ dùng **Giữ thế**. Khi Ma Vũ Điểu ẩn trong sương, giữ nút **Chờ lượt** của cơ chế trụ đá.
- Ma Vũ Điểu dùng hai hình riêng. Dưới đất, nó hạ mình chực vồ (`mavu.webp`). Khi chuẩn bị Không Kích, nó xòe cánh, chìa vuốt và ẩn một phần trong sương (`mavu-air.webp`).

### Đòn cận chiến và diện rộng (17/12, bản thử 0.99.1)

- Vô Ảnh chém kèm tiếng kim loại sắc. Đoạt Mệnh đổi hướng và tiếng chém ở nhát thứ hai nếu địch còn sống. Sát Cơ có tiếng lướt riêng. Huyết Luyện đánh thường có tiếng đấm trầm và sóng xung kích. Toái Cốt có tiếng va đập nặng hơn và chỉ ra một đòn kể cả khi đủ 15 Chiến Ý.
- Một đợt diện rộng chỉ có một động tác và một tiếng va chạm. Mỗi mục tiêu vẫn có số sát thương và Khiên riêng. Địa Chấn của Thạch Tâm và Phong Nhận của Mê Vụ Phong Linh trúng cả đội trước khi xử lý phản đòn. Nếu Lôi Giáp hạ kẻ ra chiêu, các mục tiêu còn lại vẫn nhận đợt đó. Tia lan từ Ấn Lôi hiện đồng thời.
- Long Quyển Phong của Ma Vũ Điểu giữ ba đợt riêng, mỗi đợt quét toàn đội. Lôi Kiếp giữ sáu tia. Chưởng Tâm Lôi vẫn có nhịp nảy.
- Bản phối cục bộ trong `melee.js` dùng các nguồn CC0 [37 Hits/Punches](https://opengameart.org/content/37-hitspunches) của Independent.nu, [RPG Sound Pack](https://opengameart.org/content/rpg-sound-pack) và [Swishes Sound Pack](https://opengameart.org/content/swishes-sound-pack) của artisticdude.

### Cách trình bày trang bị · 19/12

Tạm gác Quy Nhất Châu đến khi có thêm tướng. Ba phương án được lưu trong [Bãi đỗ](../BAI-DO.md).

Hiển thị tên và loại trang bị, tiếp đến một dòng dẫn mang màu sắc thần bí, rồi mô tả rõ tác dụng và cái giá. Với trang bị kích hoạt, mô tả trực tiếp cách dùng, không đặt tên riêng cho thao tác kích hoạt.

[Các mô tả nháp chờ duyệt](../nhap/MO-TA-TRANG-BI.md) gồm cả Nghịch Lưu Sa Lậu và Sinh Mệnh Đăng.

**Sinh Mệnh Đăng (生命燈)** thay tên Hoãn Tử Đăng. Ngọn đèn cháy bằng chính sinh mệnh của người đeo. Các thông số trong bản nháp còn chờ duyệt.

### Trang bị riêng của Huyết Luyện

[Bản mô tả hai món](../nhap/MO-TA-TRANG-BI.md#trang-bị-riêng-của-huyết-luyện--bản-nháp) được thử trong 0.101.0.

- **Huyết Quỷ Chiến Khôi** — Hồi phục dư biến thành giáp. Từ 0.101.1, Khiên từ Chiến Khôi tối đa bằng 100% máu tối đa hiện tại. Giữ phần còn lại qua trận sau. Trần này chỉ áp dụng cho Chiến Khôi.
- **Huyết Quỷ Cổ Thư** — Bỏ thế Thủ, gấp đôi hút máu cơ bản. Thay đổi thế bằng đòn tấn công 200% sát thương cơ bản cần đánh thường trước.

**Cách tính trong bản thử**

- Mỗi điểm hồi hợp lệ vượt trần máu đổi thành một điểm Khiên riêng đến khi đạt trần. Cắt phần vượt trần khi nạp bản lưu cũ hoặc giảm máu tối đa ngoài trận. Tính thưởng Quỷ tộc một lần khi hồi máu. Hồi bị chặn không sinh Khiên. Theo dõi riêng phần Khiên của Chiến Khôi để tránh mang cả Lôi Giáp hay Khiên từ nguồn khác sang trận sau.
- Huyết Quỷ Cổ Thư giữ thế Công và quy tắc tích Chiến Ý khi tấn công. Hút máu cơ bản từ 25% lên 50% trước thưởng tộc. Huyết Cổ cộng riêng 50 điểm phần trăm. Đòn mới tốn một lượt, chỉ sáng nếu hành động ngay trước đó của Huyết Luyện là đánh thường. Không tự lặp. Tạm gọi là Huyết Quyền. Bản thử xóa quyền dùng đòn này qua trận.
- Khi không có hiệu ứng khác và địch đủ máu, không Khiên, đánh thường gây 6 rồi đòn mới gây 12, đủ 15 Chiến Ý sau hai lượt. Kiểm tra xem người chơi có thường xuyên lặp chuỗi này hay chịu đổi nhịp để dùng Toái Cốt sớm. Mãnh Sư Hộ Uyển cần trên 12 sát thương nên đòn 12 chưa kích hoạt Khiêu khích.
- Khi đầy 40 máu, Toái Cốt khiến một địch mất 51 máu sẽ tạo 15 Khiên nếu chỉ đeo Chiến Khôi. Đeo thêm Cổ Thư tạo 30 Khiên. Đeo thêm Huyết Cổ thì trần còn 28. Khiên từ Kim Lôi Giáp vẫn cộng riêng.

### Trang bị riêng của Lục Thiểm

- **[Âm Dương Lôi Hoàn](../nhap/MO-TA-TRANG-BI.md)** — Dùng đồng thời Kim Lôi Giáp và Kim Lôi Thương để tích trống nhanh hơn, đổi lại Khiên hao nhanh hơn. Mức thử là 25% lượng Khiên ban đầu mỗi lần Thương kích hoạt. Khiên của Giáp vỡ thì cả hai hiệu ứng kết thúc. Nếu địch mang Thương gục, đồng minh giữ phần Khiên còn lại.
  - Với 80 Khiên ban đầu, hai lần Thương kích hoạt ở hai lượt khác nhau tiêu tổng cộng 40 Khiên. Lượng hao phụ thuộc số lần kích hoạt. Giữ 2 trống ban đầu và hồi chiêu gốc của Kim Lôi Thần Khí trong bản thử này.
- **[Lôi Thú Di Cổ](../nhap/MO-TA-TRANG-BI.md)** — Bản 0.101.0 thay Chưởng Tâm Lôi bằng Thú Hồn Thức Tỉnh. Khi đủ 6 trống, chọn một Con Mồi và hóa thú ngay trong lượt. Không giáng sét ngay lúc biến hình. Mỗi trống đáng lẽ nhận được đổi thành tiêu 1 trống, gây 150% sát thương cơ bản cho Con Mồi. Giữ quyền chọn mục tiêu của đòn thường. Chỉ sét của thú khóa đích. Không tự kích hoạt Thương, tích trống hay Ấn từ tia này. Mỗi tia lan của Ấn Lôi do đồng đội dùng cũng tiêu một trống để giật Con Mồi ngay. Tia đầu lượt tính vào Mãnh Sư và Tiềm Long. Khi đánh thường hoặc sét Giáp, Thương hạ Con Mồi, trống từ đòn đó được tích ở dạng người.
  - Khóa Lôi Kiếp trong dạng thú. Hết trống hoặc Con Mồi gục thì hoàn hình. Giữ trống dư, không chuyển mục tiêu. Tránh tiêu trống khi chim đang bay. Qua trận giữ số trống, xóa mục tiêu. Chân thân dùng `loithu.webp`, không có trống trên lưng.
  - Chủ ý cho phép tổng sát thương cao hơn dạng thường. Trên thang hiện tại mỗi tia gây 11 vào địch trung tính, tối đa 66 qua sáu lần, chưa tính đòn đánh kèm. Chưởng 6 trống gây 42 ngay. Lôi Kiếp gây 14 mỗi địch.
  - Ô thử riêng ở Cài đặt cho Lục Thiểm đi trước với 6 trống, cả hai tướng đeo sẵn đồ riêng. Trận này không ghi vào run. Chi phí Thương khi có Lôi Hoàn làm tròn lên từng lần theo 25% Giáp ban đầu. Giáp vàng chịu đòn trước các Khiên khác. Nếu không có địch chọn được, có thể dùng Giáp riêng.
- **Lôi Hổ Phù** — Tạm gác phương án triệu hồi thay Lôi Kiếp. Đủ 6 trống thì dùng một lượt gọi hổ, giữ 6 trống làm nguồn duy trì. Mỗi hành động tấn công chủ động của đồng đội khác có thể gọi hổ đánh theo một lần, tiêu 1 trống. Dùng chung trống với Chưởng Tâm Lôi. Hổ tan khi cạn trống. Đòn hổ không tự tích trống và không gọi thêm đòn đánh theo. Cần thử tương tác với Kim Lôi Thương để tránh vòng lặp.

### Kim Lôi Thần Khí

Chiêu 1 của Lục Thiểm có hai dạng tùy phe của mục tiêu. Bản thử 0.101.0. Đánh thường vẫn tích 1 trống.

- **Kim Lôi Giáp** — Chọn đồng minh để tạo Khiên. Khi đồng minh bị đánh, sét phản vào kẻ tấn công và Lục Thiểm tích 1 trống.
- **Kim Lôi Thương** — Chọn địch để đặt hiệu ứng. Khi mục tiêu bị đánh, sét giáng thêm vào chính nó và Lục Thiểm tích 1 trống.

**Luật đã chốt** — Trong lượt của bất kỳ đơn vị nào, Kim Lôi Giáp và Kim Lôi Thương mỗi hiệu ứng chỉ kích hoạt tối đa một lần. Giới hạn tính riêng cho từng hiệu ứng và đặt lại khi bắt đầu lượt mới. Các hành động, nhát đánh và phản ứng trong cùng lượt dùng chung giới hạn này. Áp dụng cả khi chưa đeo Âm Dương Lôi Hoàn.

- Đoạt Mệnh chém hai nhát hoặc Lôi Kiếp giật sáu lần trong một lượt đều chỉ kích hoạt Thương tối đa một lần.
- Khi kẻ mang Thương đánh người có Giáp, sét phản của Giáp có thể kích hoạt Thương nếu Thương còn hiệu lực. Hai hiệu ứng cộng tối đa 2 trống trong lượt đó.

Thông số thử gồm 2 trống ngay khi thi triển, hồi chiêu 2 lượt, hiệu lực đến hết lượt thứ hai tiếp theo của Lục Thiểm. Khiên bằng 20% máu tối đa trước thưởng tộc. Giáp và Thương mỗi lần kích hoạt gây 50% sát thương cơ bản.

Gợi ý hình ảnh cho Thần Khí (神器) là sét vàng kết thành giáp hoặc thương (槍). Mũi thương ghim trên mục tiêu suốt thời gian hiệu lực, sáng lên mỗi lần dẫn sét.

### Lôi Kiếp chủ động

**Ngày 19/12 · bản thử 0.101.0**

- Đủ 6 trống, nút Lôi Kiếp sáng trong lượt của Lục Thiểm. Người chơi tự chọn thời điểm dùng. Đủ trống vẫn có thể đánh thường hoặc chọn hành động khác. Dùng Lôi Kiếp tiêu 6 trống và hết lượt.
- Sáu nhịp sát thương riêng. Mỗi nhịp đánh đồng thời toàn bộ địch còn sống có thể trúng đòn, mỗi địch chịu tổng cộng 2 × Công qua sáu nhịp. Hệ số cố định kể cả khi chỉ còn một địch. Tính Khiên, máu và phản ứng theo từng nhịp.
- Lôi Kiếp dùng cho diện rộng, Chưởng Tâm Lôi dùng trống để dồn sát thương vào một đích. Chưởng tiêu toàn bộ trống hiện có, tối thiểu 1, gây sát thương bằng Công nhân số trống trong một đòn. Không hồi chiêu. Lôi Kiếp cấp một Ấn Lôi. Đầu mỗi lượt, khi đánh thường, Giáp phản sét, Thương dẫn sét và mỗi tia lan của Ấn Lôi kể cả do đồng đội dùng, Lục Thiểm nhận một trống. Bị Thôn Thiên nuốt thì Giáp và Thương kết thúc.

**Đề xuất hình ảnh và âm thanh, chờ duyệt**

Một tia sét lớn phân nhánh đến từng địch. Sáu dấu trống trên nút lần lượt tắt theo sáu nhịp sét. Giữ đường dẫn trong suốt chiêu, nhấn tiếng sấm và độ sáng ở nhịp cuối. Mỗi địch có một số sát thương cộng dồn, tách phần Khiên hấp thụ. Giữ tổng khoảng hai giây trong khi lượt sau tiếp tục.

Ở 7 Công, Lôi Kiếp gây 2 + 3 + 2 + 2 + 3 + 2 cho mỗi địch trung tính. Trúng ba địch gây tổng 42, bằng Chưởng đầy trống.

**Các hướng trước đây đã gác lại**

- **Dẫn Lôi** — Đích chính gần nhất trúng đánh thường hoặc Chưởng Tâm Lôi của Lục Thiểm mang dấu sét. Tính cả đòn trúng Khiên. Tia nảy, phản sét và Lôi Kiếp không đổi dấu. Chỉ một địch mang dấu. Cập nhật trước khi xét tự kích hoạt, xóa khi đích gục hoặc hết trận.
- **Lôi Kiếp** — Vẫn tự giáng sáu tia khi đủ trống. Mỗi tia ưu tiên địch mang dấu. Nếu thiếu đích hợp lệ thì dùng luật chọn theo tỷ lệ máu hiện tại. Thử chuyển bớt sát thương lan sang đích chính. Với chỉ số gốc và địch trung tính, mỗi tia gây 6 vào đích chính và 2 vào mỗi đích lan, tối đa hai đích lan. Giữ tổng cho từng số lượng địch. Khi cân bằng với trang bị, cần kiểm tra làm tròn và kháng riêng.
- **Chưởng Tâm Lôi** — Nếu đích chính đã có dấu trước khi tung chiêu, đẩy lùi lượt kế của nó một chút, hiển thị trước trên thanh lượt. Đánh sang địch mới thì chuyển dấu, không làm chậm. Giữ hồi chiêu và sát thương để thử. Theo dõi khả năng liên tục trì hoãn boss đơn.
- **Dẫn Lôi Châm · ý tưởng cũ, tạm gác khi bàn luật gốc** — Thử cho đòn đánh thường của Lục Thiểm ghim một châm trước khi xét đủ trống. Đánh thường lần nữa chuyển châm. Chưởng Tâm Lôi và sét phản không thay đổi đích. Có châm thì sáu tia tập trung, mỗi tia 90% sát thương cơ bản, không lan. Nếu không có đích mang châm hợp lệ, các tia còn lại theo luật gốc. Xóa châm sau đợt sét hoặc khi kết thúc trận. Không thêm thao tác lúc nội tại kích hoạt.

### Trang bị kích hoạt và Sinh Mệnh Đăng · 0.103.0

Trong lượt của tướng đeo, chạm nút Đồ dưới bình thuốc. Nút hiện số nợ khi có nợ. Chỉ số hồi của trang bị theo lượt người dùng và được lưu qua trận giống kỹ năng. Khi tháo, chuyển đồ, hồi chiêu và nợ của tướng cũ vẫn theo người đó.

- **Nghịch Lưu Sa Lậu** — Miễn lượt, chọn kỹ năng bản thân đang hồi N lượt. Kỹ năng sẵn sàng ngay, Sa Lậu hồi N lượt. Lần tiếp theo dùng đúng kỹ năng đó, cộng một lần nửa N làm tròn lên vào hồi chiêu. Ví dụ lấy 3 lượt của Đoạt Mệnh, lần tới hồi 5 lượt. Nếu chưa dùng, khoản phải trả giữ sang trận sau.
- **Sinh Mệnh Đăng** — Sau Khiên, hoãn nửa sát thương mỗi lần nhận, phần lẻ chịu ngay. Trả nợ bằng máu cuối lượt kế của người đeo, bỏ qua Khiên. Nợ phát sinh trong lượt của mình dời tới lượt sau. Nợ chưa trả theo tướng qua trận. Khi có nợ, có thể Bỏ lượt, Giữ thế hoặc nhường bằng Lệnh và chọn đốt đèn. Trần máu giảm 10% trần đầu trận sau trang bị, làm tròn lên, xóa nợ hiện tại. Không thể đốt nếu trần sẽ xuống dưới 1. Được đốt nhiều lần. Hết trận trả lại trần nhưng không hồi máu. Đứt Đồng Sinh là mất máu trực tiếp.
- **Tiên Phong Lệnh** — Áp dụng luật nhường và hồi tăng dần bên dưới. Khi chỉ còn một tướng, không có đồng đội để nhường.

### Vật phẩm khiêu chiến · 0.103.0

Tạm gác Đồng Quy Ấn vì tác động quá rộng và lợi ích chủ yếu nằm ở việc dồn sát thương. Tạm gác Đoạt Hồn Linh vì phải theo dõi liên kết và chờ năm lượt. Dành ý tưởng trận pháp dùng máu của cả hai phe cho [boss tương lai](../BAI-DO.md#huyết-sát-kỳ).

[Sinh Tử Chiến Thư](../nhap/VAT-PHAM-KHIEU-CHIEN.md) là vật phẩm tiêu hao. Có thư thì ngay trước trận được chọn cử một tướng ra đấu hoặc giữ thư. Địch chọn kín trước theo ước lượng số đòn và thời gian hạ từng thành viên đối phương. Xác nhận mới trừ một thư, đánh lại hoặc tải lại giữ cặp cũ. Tốc cao đi trước, hòa Tốc ưu tiên người chơi. Tướng ngoài cuộc tạm dừng. Khi một đấu sĩ gục, khôi phục đội, giữ máu, hồi chiêu và hiệu ứng còn lại. Người thắng và đồng đội còn sống nhận Sĩ khí +1 Công đến hết trận. Nếu cùng gục thì không có Sĩ khí. Đội hết người vẫn thua. Có thể đấu cả hai boss. Mức thưởng và xử lý hòa Tốc đang thử.

### Tiên Phong Lệnh (先鋒令) · thiết kế ngày 19/12

Hình tượng một lệnh bài cổ xưa có hoa văn chạm khắc. A dùng Lệnh cho B. A được tính là Bỏ lượt, xử lý hiệu ứng cuối lượt, hồi chiêu và xếp lượt kế theo Tốc như thường lệ. B hành động ngay sau A theo luật lượt bình thường. Thời điểm đang chờ của các đơn vị khác giữ nguyên. Hai người đeo có thể cùng hỗ trợ một chủ lực.

**Đã chốt thứ tự hành động.** Lệnh đưa lượt đang chờ của B lên đầu thanh lượt. B dùng lượt đó ngay, rồi xếp lượt kế tiếp theo Tốc tính từ thời điểm vừa hành động. Giữ nguyên thứ tự mới do Lệnh tạo ra. Mốc chờ cũ của B bị xóa.

Ví dụ, A dùng Lệnh ở mốc 0 khi địch đang chờ ở mốc 3, B ở mốc 5 và C ở mốc 8. Nếu chu kỳ của B là 10 và không có hiệu ứng khác, B hành động ngay tại mốc 0 rồi chờ đến mốc 10. Địch và C vẫn giữ mốc 3 và 8.

**Hồi chiêu tạm chốt, cân bằng sau.** Lần đầu dùng trong trận, Lệnh hồi 2 lượt của người đeo. Mỗi lần dùng tiếp trong cùng trận tăng thêm 2 lượt (2, 4, 6, 8…). Bắt đầu đếm sau lượt kích hoạt. Sang trận mới, số lần dùng trở về 0, thời gian hồi còn lại vẫn giữ nguyên. Ví dụ, nếu cuối trận còn hồi 3 lượt thì sang trận vẫn phải chờ 3 lượt. Lần đầu dùng được trong trận mới sẽ hồi 2 lượt.

**Cần thử khi cân bằng**

- Theo dõi tần suất dùng ngay đầu trận và việc hai tướng thay phiên dùng Lệnh cho cùng một chủ lực.
- Kiểm tra tương tác với xóa nợ của Sinh Mệnh Đăng theo luật Bỏ lượt, lượt thêm của Tiềm Long Giới Chỉ và giới hạn nhường tiếp trong lượt vừa nhận.

### Hành trang (0.100.0 · bản thử trong run)

Theo [bản thảo của Claude ngày 18/12](https://github.com/kunka871/sliding-puzzle-game/blob/2b9d229262394d94e8d55636e88a5f133724851f/docs/tran-thu/THIET-KE-VAT-PHAM.md), bổ sung quy tắc nhiều nhẫn và hình hộ uyển đã chốt với chủ dự án. [Bản mẫu độc lập](vat-pham-mau/README.md) là tư liệu thiết kế. Mã dùng trong game nằm ở `games/tran-thu/gear` và `index.html`.

- Mỗi tướng có ba ô dùng chung. Đội được đeo trùng, mỗi người chỉ một bản mỗi món. Khi nhặt có thể đeo ngay, thay một món nếu đầy ô hoặc cất túi. Món thay về túi. Chỉ tháo, chuyển, đổi người gánh ở Nghỉ chân. Gục mất đồ đang đeo. Khóa trong trận, chạm tướng rồi mở Đồ để xem.
- **Huyết Cổ** cộng 50% hút máu trước thưởng tộc, làm tròn xuống một lần theo lượng máu mất của cả đợt. Giảm 30% trần máu, cắt phần vượt trần, tháo không hồi.
- **Mãnh Sư Hộ Uyển** chạm nổi thấp sát thân đồng. Cuối lượt gây trên 12 sát thương thực vào máu và Khiên địch, nhận 6 Khiên gốc cộng dồn, áp thưởng tộc như các Khiên khác (Huyết Luyện nhận 7) và Khiêu khích tới đầu lượt tiếp. Loại trụ và sát thương dư. Tàng hình được ưu tiên.
- **Nguyệt Hoa Bảo Giám** chia đòn đơn chủ động cho mọi địch hợp lệ. Ấn và Sơ Hở chỉ áp lên đích chính. Xét kết liễu riêng từng địch. Toái Cốt được chia ở mọi mức Chiến Ý. Tia nảy, phản đòn, Lôi Kiếp và trụ giữ cơ chế riêng.
- **Tiềm Long Giới Chỉ** hạ địch trong lượt mình thì lập tức có một lượt thêm, tối đa một lần mỗi lượt. Không kích hoạt từ phản ứng ngoài lượt. Tất cả nhẫn lấy Tốc thấp nhất của đơn vị sống không đeo nhẫn trên cả hai phe trừ 0,5. Bỏ qua hiệu ứng đổi Tốc khác.
- **Huyết Khế** còn tối đa nửa máu thì +2 Công, +2 Tốc trừ khi đeo nhẫn. Giữ nguyên thời điểm lượt đang chờ.
- **Đồng Sinh Giáp** chỉ chia từ người đeo sang người được chọn. Mỗi bên nhận nửa đòn. Một người gục khiến người kia mất nửa trần máu của chính mình.
- **Hoán Cốt Đan** không chiếm ô, nhặt tối đa một viên mỗi run. Có thể cất và dùng sau trên bản đồ. Đổi điểm vĩnh viễn trong run sau xác nhận. Trước thưởng tộc mỗi máu giá 1, sát thương giá 7, Tốc giá 5. Giữ sàn gốc 10 máu, 2 sát thương và 2 Tốc. Đổi theo bội 10 điểm nếu có Tốc hoặc 7 điểm giữa sát thương và máu.

**Thông số và cách xử lý đang thử, chờ đánh giá**

- **v1.0.1 · Chọn 1 trong 2.** Mỗi trận thắng trước tầng cuối cho hai món khác nhau. Chạm để so sánh, xác nhận một món để mở Hành trang hoặc cất vào túi. Lưu cặp đề nghị trước khi chọn. Tải lại giữ nguyên cặp và chỉ nhận một món. Bản cũ đã nhận một món vẫn giữ món đó.
- **Tỉ lệ thử.** Cả hai món vừa xuất hiện đều nghỉ một lần thưởng kế tiếp. Đồ đã có trong túi hoặc đang đeo có trọng số 1, đồ chưa có là 4. Đồ riêng loại khỏi danh sách nếu đã có hoặc chủ nhân gục. Mỗi tướng đeo tối đa một bản mỗi món. Chiến Thư cất trong túi, không chiếm ô đeo.
- **Hoán Cốt Đan** có 8% cơ hội xuất hiện trong cả cặp khi đủ điều kiện. Nếu bỏ qua vẫn có thể gặp lại sau một lần thưởng khác. Một khi nhận, đan không xuất hiện lại trong run.
- Bảo Giám chỉ giảm 20% khi chia cho ít nhất hai địch hợp lệ. Một đích nhận trọn đòn. Đoạt Mệnh dừng nếu đích chính gục, nếu còn sống thì tính lại số địch cho nhát sau. Lượt thêm của Tiềm Long không thể sinh lượt thêm khác.
- Giáp cho người đeo chịu phần lẻ của đòn, người gánh trừ Khiên trước và tích Chiến Ý Thủ. Phần chuyển không kích hoạt chia tiếp hay phản đòn. Chốt các đích của đòn diện rộng trước khi chuyển. Đứt liên kết trừ thẳng máu, làm tròn lên, một lần cho mỗi cặp kể cả nối ngược. Không chuyển sát thương Thiêu Đốt. Nếu cả đội cùng gục với địch thì tính thua.

### Vật phẩm chiến đấu (17/12, bản thử 0.96)

- **Thuốc hồi máu** chỉ cho phép tướng đang đến lượt tự uống. Xác nhận uống kết thúc lượt, vẫn tính Thiêu Đốt, hiệu ứng và hồi chiêu như thường lệ. Không tiêu Ấn để uống thuốc. Không thể uống khi đầy máu, bị Thối Rữa hoặc đã gục.
- Thử 2 bình chung cho cả run. Mỗi bình hồi 40% máu tối đa làm tròn lên rồi tính thưởng tộc, tối đa bằng phần còn thiếu. Vô Ảnh hồi tối đa 8, Lục Thiểm 10, Huyết Luyện 19 nhờ thưởng Quỷ. Không bổ sung bình khi Nghỉ chân.
- Bản đồ cho xem số lượng và công dụng. Trong trận, nút bình thuốc nằm dưới Mục tiêu. Hủy giữ nguyên lượt và lựa chọn đang nhắm. Khi thắng, số lượng còn lại chuyển sang trận sau. Đánh lại hoặc tiếp tục trận dang dở khôi phục cả máu lẫn vật phẩm đầu trận. Run cũ nhận 2 bình. Đấu thử dùng kho riêng.
- **Hướng hỗ trợ chủ động, chưa chốt món cụ thể.** Bản thử có tùy chọn Bom Khói, mặc định tắt trong Cài đặt → Thử nghiệm. Một quả riêng mỗi run, tốn một lượt để ném, giảm 50% sát thương trực tiếp cả đội phải chịu trong lượt kế tiếp của phe địch. Làm tròn xuống từng nhát, tối thiểu 1 nếu có sát thương, tính trước Khiên. Không giảm Thiêu Đốt và Bùng Cháy. Khói tan kể cả khi địch không tấn công. Tắt rồi bật lại không cấp thêm.
- Khi vào trận Địa Hỏa Long đầy máu ở bản 0.99.6, đội có thể thắng với đủ ba tướng bằng hai bình thuốc hoặc một bình và Bom Khói. Xem chuỗi thao tác trong `tests/preview.test.cjs`. Chưa kết luận cân bằng toàn run.

### Cột đá và cú bổ nhào (17/12, bản thử 0.95)

- Ma Vũ Điểu ẩn trong sương. Sau cú bổ nhào thị uy, đồng đội gợi ý đánh đổ cột đá để chắn đòn tiếp theo. Thôn Thiên bên dưới là bản thử cũ.
- **Chốt cách A, sinh đề từ lời giải.** Khi mở tương tác, dùng bản sao trạng thái trận và luật chiến đấu thật để thử các chuỗi hành động hợp lệ trước cú bổ nhào. Xét sát thương cơ bản, kỹ năng, Ấn, nội tại, trang bị, hiệu ứng phụ, số lần đánh và thứ tự lượt. Sau mỗi hành động cập nhật cả tài nguyên, hồi chiêu và trạng thái của các đơn vị.
- Chọn khoảng sát thương từ kết quả đạt được. Chạy lại ít nhất một chuỗi với đúng ngưỡng và luật đổ/vỡ của cột để xác nhận chắn được đòn trước hạn. Chỉ đưa đề đã kiểm chứng cho người chơi. Giữ nguyên đề sau khi công bố, kể cả khi người chơi chọn sai.
- **Ấn luôn tùy chọn.** Mỗi đề phải có ít nhất một chuỗi đã kiểm chứng không dùng Ấn. Có thể dùng Ấn để tạo thêm cách giải. Nếu chưa xác nhận được chuỗi không dùng Ấn, chưa được đưa đề đó vào trận.
- Bản thử dùng hai trụ, mỗi lần từ lần bay thứ hai đưa ra một trụ nếu còn. Tính tổng sau cả chuỗi đánh của một chiêu. Đủ khoảng thì khóa trụ, chắn hoàn toàn và gây Choáng 1 lượt. Vượt ngưỡng thì trụ vỡ. Có thể chờ hoặc dùng chiêu hỗ trợ trong lúc boss bay.
- Mô phỏng tối đa 100 nhánh, sâu tối đa 5 hành động, thử đánh thường, kỹ năng sát thương khả dụng và chờ. Dùng khoảng ±8% làm tròn xuống. Nếu còn trụ nhưng chưa xác nhận được lời giải, boss đáp xuống an toàn, không tiêu trụ. Khi hết trụ, Không Kích vẫn gây sát thương.
- Đánh đá không hút máu, không kết liễu và không đánh lan sang boss. Lôi Kiếp đã đủ trống sẽ đợi boss xuống. Tốc độ thay đổi và các đòn nhiều nhát dùng chung luật dự báo và thi triển.

#### Ma Vũ Điểu · Boss cuối Act 1 · Bản thử 0.95

- Chim săn mồi lớn, lông đen tuyền bóng loáng, vuốt sắc, dáng oai phong và linh hoạt. Dưới đất thủ thế chiến đấu. Trên không chỉ để lộ một phần cơ thể sau màn sương. Act 1 để ngỏ nguồn gốc màn sương.
- Giữ hành vi đơn giản. Đòn đơn tập trung vào địch có tỷ lệ HP còn lại thấp nhất.
- Nội tại **Không Kích** kích hoạt ở lượt 1, 5, 9… của boss. Bay vào sương đen, không thể bị chọn làm mục tiêu, chuẩn bị bổ xuống quét toàn đội. Thử 20 sát thương mỗi tướng. Toàn đội bắt đầu với 20 Khiên.
- Vật chắn có số lượng hữu hạn. Giải đúng cần được thưởng ngoài việc chắn đòn. Va vào trụ đá làm boss Choáng 1 lượt.
- **Phong Nhận** bắn lưỡi dao gió vào một mục tiêu, gây 150% sát thương cơ bản và Chậm, hồi 3 lượt.
- **Long Quyển Phong** tạo lốc xoáy đánh toàn đội 3 lần, tổng cộng 60% Công, hồi 6 lượt.
- Thử 405 HP, 10 sát thương, 5 Tốc. Bay trước khi đội hành động, đáp xuống ở lượt kế tiếp của boss. Ưu tiên Phong Nhận khi có đích, rồi Long Quyển Phong, rồi đánh thường. Nếu không có đòn hợp lệ thì chờ.

### Bản chơi được và hướng thiết kế

- Path of Infinity là tên tạm. Bản thử v1.0.2 (65) có Địa Hỏa Long ở nhánh tầng 5 và Ma Vũ Điểu ở tầng 10. Ở menu chính, mở Cài đặt rồi chọn Đấu thử Ma Vũ Điểu để thử riêng với đội đầy máu. Trận Thôn Thiên đã lưu từ 0.94 vẫn dùng đội hình cũ. Chưa thêm tinh anh thứ ba.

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

### Địa Hỏa Long · Infernal Drake

Miniboss Linh tộc hệ Hỏa, dùng Điều Tiết. Mạch địa hỏa ngầm sinh linh tính, hình thuồng luồng đứng hai chân. Bản thử 0.99.6 có 221 HP, 7 sát thương cơ bản và Tốc 6. Tổng ngân sách vẫn là 221 + 7 × 7 + 6 × 5 = 300 điểm. Khi thời điểm hành động và Tốc bằng nhau, tướng đi trước rồng.

| Tên đã chốt | Quy tắc |
|---|---|
| Hỏa Long Cương Giáp · Obsidian Scales | Miễn sát thương Hỏa. Giảm 50% sát thương nguyên tố khác trừ Thủy. Vật lý và Thủy bình thường. |
| Địa Nham Trảo · Magma Claw | Đơn mục tiêu 150% sát thương cơ bản, Thiêu Đốt 2 lượt, mỗi lượt 5% HP tối đa mục tiêu. |
| Địa Hỏa Cuồng Triều · Molten Deluge | Toàn đội 75% sát thương cơ bản. Nổ 5% HP tối đa mỗi tầng còn lại rồi áp lại đúng số tầng ấy. Còn 1 nổ 5% và giữ 1, còn 2 nổ 10% và giữ 2, không có tầng thì không tự cháy. |

Sau thưởng Linh tộc 20% và làm tròn xuống, đòn thường gây 8, Trảo gây 12 và Cuồng Triều gây 6 mỗi tướng trước hiệu ứng khác. Trảo để lại 6 máu nếu Vô Ảnh đang đầy máu và không có Khiên. Nếu Vô Ảnh dùng Sát Cơ trước, Trảo chuyển sang Lục Thiểm khi cả đội đầy máu.

Điều Tiết xét riêng sát thương của đòn hiện tại, Khiên và Thiêu Đốt đến đợt quét kế tiếp. Rồng ưu tiên đưa thêm một tướng vào ngưỡng gục bởi Cuồng Triều. Sau đó mới xét hạ trực tiếp hoặc bằng Thiêu Đốt, rồi đến người còn thiếu ít sát thương nhất để vào ngưỡng. Nếu mọi mục tiêu hợp lệ đều sẽ gục, rồng đánh người còn ít máu cộng Khiên nhất. Vẫn tuân theo Khiêu khích và ẩn thân. Không đoán hành động sắp tới của người chơi.

Bộ PNG gốc trong [art/infernal-drake](../art/infernal-drake/) gồm hình boss và ba biểu tượng kỹ năng. Tạm dùng hình hiện tại, sau này có thể hạ trọng tâm và cho dáng gù hơn. Không gen lại để tiết kiệm quota.

### Boss cuối Act 1 · Thôn Thiên (tên tạm)

500 điểm stat. Chỉ xuất hiện cuối run. Thủ phạm tạo màn sương đen, nuốt vạn vật rồi nhả sương. Hình tượng thụy thú hoặc tỳ hưu còn mở.

1. Nội tại kích hoạt vào lượt 2, 6, 10, 14… của boss. Hành vi Chiến Thuật chọn một tướng, báo trước rồi nuốt. Chưa chốt tiêu chí cụ thể.
2. Boss tạo Khiên bằng 20% HP tối đa của chính nó. Đồng đội có 3 lượt để phá Khiên cứu người.
3. Thành công thì boss nhả người, không tạo Hắc Vụ. Thử sát thương phản lại boss bằng 150% Khiên ban đầu, tương đương 30% HP tối đa trước làm tròn. Ví dụ 350 HP chỉ để minh họa, Khiên 70 và phản 105.
4. Thất bại thì boss kết liễu nạn nhân và nhả Hắc Vụ vĩnh viễn. Sát thương toàn đội bằng 10% HP tối đa của từng người mỗi tầng, nuốt thành công hai người là 20%. Chưa chốt thời điểm gây sát thương.

**Còn mở** — Hai kỹ năng chủ động, tên chính thức, ngoại hình, tộc, hệ, chia 500 điểm stat, cách đếm 3 lượt cứu, có mất hành động khi nuốt không, máu và trạng thái sau giải cứu, sát thương dư khi phá Khiên, khi chỉ còn một tướng và tương tác Khiêu khích hoặc Tàng hình. Chưa duyệt Trấn Áp, Nghịch Lưu, Tham Thực, Vọng Âm, Hư Không, Hòa Khí, Hung Tính hay Hắc Khí. Không lấy các ý tưởng này làm mặc định.
