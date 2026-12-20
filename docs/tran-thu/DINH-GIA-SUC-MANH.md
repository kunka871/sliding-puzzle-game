# Định giá sức mạnh · phân tích độc lập của Claude (20/12/2026)

Tài liệu để Codex đọc, phản biện và cùng hoàn thiện. **Sửa 20/12** (hai lần) theo phản biện của Codex trên PR #10 (dẫn nhầm 208, ví dụ số đòn, ×10, đối chứng kỹ năng, tiêu đề chính sách thuốc) và thêm phản ví dụ mục 2.4. Chưa sửa gameplay, chưa đổi chỉ số, chưa thêm code vào game.
Đối tượng: v1.0.2 tại PR #10 (`ad0717b`), `docs/tran-thu/NGAN-SACH.md`, `tools/budget`, `games/tran-thu/index.html`.

Mỗi nhận định được gắn nhãn:

- **[ĐO]** số liệu thực nghiệm Claude chạy lại trong phiên này, có cách tái hiện ở Phụ lục.
- **[THAM KHẢO]** kiến thức từ nguồn ngoài. Phiên này không truy cập được web nên chưa đối chiếu lại nguồn; cần kiểm tra trước khi trích dẫn chính thức.
- **[SUY LUẬN]** lập luận của Claude, chưa kiểm chứng.
- **[QUYẾT ĐỊNH]** việc của chủ dự án, không phải câu hỏi kỹ thuật.

---

## 1. Quan điểm tổng thể

1. **Không tồn tại "giá" cố định cho một hiệu ứng.** Giá trị của 10% hút máu, 1 Tốc hay 1 Công là một hàm của (tướng, bộ chiêu, trang bị, đội hình, địch, cách chơi). Một bảng giá tuyến tính duy nhất chỉ là xấp xỉ trung bình. Mục tiêu đúng không phải tìm "con số đúng" mà là có một **quy trình đo lặp lại được** cho ra giá trị kèm ngữ cảnh và độ bất định. [SUY LUẬN, được [ĐO] ở mục 3 ủng hộ]
2. **Tiền tệ chung nên là xác suất thắng đo ghép cặp, không phải "điểm".** Điểm chỉ là cách quy đổi để trao đổi với người thiết kế. Mọi bảng giá điểm phải ghi rõ đã đo trong ngữ cảnh nào.
3. **Hệ thống ba tầng, đơn giản đủ cho một indie:**
   - Tầng A · ước lượng giải tích nhanh (vài phút, trên giấy): định giá sơ bộ, phát hiện điểm gãy.
   - Tầng B · mô phỏng ghép cặp trên bộ kịch bản chuẩn (vài phút máy): con số làm việc.
   - Tầng C · playtest người: kiểm tra những gì bot không chơi được.
4. **Số nhỏ làm giá trị biên thành bậc thang.** Với Công 4–9, mỗi điểm là 10–25% sát thương. ×10 chỉ là **giả thuyết tùy chọn**: chủ dự án xác nhận ngày 20/12 rằng giữ số nhỏ hay ×10 **mới đang bàn, chưa chốt**. Nhân đều cả Máu và sát thương **không đổi số đòn hạ**; lợi ích duy nhất của ×10 là bước chỉnh mịn hơn cho lần cân bằng sau và ít thất thoát làm tròn. Nếu giữ số nhỏ, mọi phép đo phải kiểm ±1 quanh từng ngưỡng (mục 3.3). [SUY LUẬN, sửa 20/12 theo phản biện Codex]
5. **Bot là một phần của phép đo.** Giá trị đo được là giá trị *với chính sách của bot đó*. Thay đổi chính sách bot làm tỉ lệ thắng gốc đổi nhiều hơn cả hiệu ứng đang đo (mục 4.2). Mọi kết luận cân bằng phải đứng vững trên ít nhất hai chính sách bot.

---

## 2. Đánh giá hệ thống ngân sách hiện tại

### 2.1 Giả định 100 điểm

- Hợp lý **như một luật thiết kế** (giới hạn khung chỉ số, dễ nói chuyện). Không hợp lý **như thước đo công bằng**: hai tướng cùng 100 điểm không mạnh bằng nhau vì bộ chiêu, thưởng tộc và cách làm tròn khác nhau. [SUY LUẬN]
- **Thưởng tộc nằm ngoài ngân sách và không cùng giá trị** [ĐO đọc code `baseStats`, `powerFrom`, `gearCap`, `healingFor`]:
  - Yêu: +20% Máu và +20% Công.
  - Linh: +20% Công.
  - Quỷ: +20% hồi phục và Khiên.
  - Ba thưởng này chưa có giá. Yêu nhận hai thưởng chỉ số trực tiếp; Quỷ nhận thưởng phụ thuộc lượng hồi. Cần đo như mọi hiệu ứng khác.
- **Làm tròn làm thất thoát ngân sách không đều** [ĐO đọc code]: Công = `floor(điểm × tộc / 700)`.
  - Huyết Luyện 30 điểm → 4,29 → **4** Công, mất ~2 điểm.
  - Vô Ảnh, Lục Thiểm 45 điểm × 1,2 → 7,71 → **7** Công, mất ~4 điểm mỗi tướng.
  - Cùng +10 điểm Công: Huyết Luyện được +1 Công, Vô Ảnh và Lục Thiểm được +2. +20 điểm: Huyết Luyện +3, hai tướng kia +4.

### 2.2 Bảng giá Máu 1 · Công 7 · Tốc 5

[ĐO] Thêm hoặc bớt 10 điểm vào từng chỉ số của từng tướng, mọi thứ khác giữ nguyên. 700 bản đồ ghép cặp, trang bị mặc định của PR #10, cho cả ba tướng dùng thuốc. Tỉ lệ thắng gốc 321/700.

| Tướng | +10 Máu | +10 Công | +10 Tốc (+2) | −10 Máu | −10 Công | −10 Tốc |
|---|---:|---:|---:|---:|---:|---:|
| Huyết Luyện | +98 | +43 (+1 Công) | **+165** | −155 | −108 | **−230** |
| Vô Ảnh | +51 | **+110** (+2 Công) | +53 | **−241** | −93 | −126 |
| Lục Thiểm | +50 | +72 (+2 Công) | **+177** | −131 | −71 | −151 |

Đơn vị: thay đổi số run thắng trên 700. Mọi ô đều có kiểm định McNemar χ² > 15 (p < 0,001).

Đọc kết quả:

1. **Cùng 10 điểm, giá trị chênh nhau tới 3–4 lần** giữa các chỉ số và giữa các tướng. Bảng giá tuyến tính chung không đứng được ở mức chi tiết từng tướng. [ĐO]
2. **Tốc đang rẻ** so với Máu và Công ở Huyết Luyện và Lục Thiểm. Trung bình ba tướng, +10 điểm Tốc ≈ +132 run, Công ≈ +75, Máu ≈ +66. [ĐO, trong ngữ cảnh này]
   - Lý do khả dĩ: Tốc nhân lên mọi thứ theo lượt (đòn đánh, hồi chiêu, trống của Lục Thiểm, hút máu của Huyết Luyện) và đổi thứ tự lượt so với quái. [SUY LUẬN]
3. **Bất đối xứng mạnh**: mất 10 điểm hại hơn nhiều so với lợi ích khi thêm 10. Vô Ảnh −10 Máu còn 6 Máu, gần như chết mọi đòn. Đây là hiệu ứng ngưỡng (một đòn hạ), không phải tuyến tính. [ĐO] Lưu ý: −10 điểm Máu đưa Vô Ảnh xuống 5 điểm, **dưới sàn 10 của Hoán Cốt**. Đây là thử nghiệm khám phá đường cong, không phải giao dịch hợp lệ.
4. **Lợi ích giảm dần**: Máu của Lục Thiểm +10 → +50, +20 → chỉ +58. [ĐO]

Kết luận: bảng 1/7/5 dùng được làm **khung phân bổ** cho chỉ số gốc, nhưng không dùng được làm **tỉ giá** để quy đổi hiệu ứng sang điểm mà không kèm ngữ cảnh. Đề xuất đổi giá Tốc là [QUYẾT ĐỊNH]. Nên đo bằng hai bot và chốt thang số (giữ số nhỏ hay ×10, chưa chốt) trước khi đổi giá.

### 2.3 Vì sao "số nhỏ" là vấn đề nền tảng

- Giá trị biên của 1 Công là bậc thang theo **số đòn cần để hạ địch**. Ví dụ quái 45 Máu: 7 → 8 Công đổi 7 → 6 đòn, 8 → 9 đổi 6 → 5 đòn, nhưng 9 → 10 Công vẫn 5 đòn. Cùng +1 Công, có lúc đổi được một lượt, có lúc không. [SUY LUẬN, ví dụ số học, sửa 20/12 theo Codex]
- Thang càng thô, mỗi lần chỉnh càng dễ vượt ngưỡng, và một bảng giá "trung bình" càng che giấu điểm gãy.
- Nếu có áp ×10, triết lý "chỉ số nhỏ, hạn chế lạm phát" vẫn giữ được: lạm phát là về **tỉ lệ tăng**, không phải về độ lớn tuyệt đối. 70 → 77 Công vẫn là +10%.

### 2.4 Phản ví dụ: thêm Máu có thể làm đội thua nhiều hơn

[ĐO, thêm 20/12] Vô Ảnh, seed 1–900, đường thường, bot PR #10 (chỉ VA/LT uống thuốc). Cộng điểm Máu từ đầu run, mọi thứ khác giữ nguyên. Ngoặc là (chỉ gốc thắng / chỉ nhánh thắng).

| Điểm Máu thêm | +0 | +1 | +2 | +3 | +4 | +5 | +6 | +7 | +8 | +9 | +10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Đeo Huyết Khế | 274 | **233** (74/33) | **235** (78/39) | 257 | 268 | 283 (53/62) | 244 (74/44) | 279 | 273 | 279 | 287 |
| Tháo Huyết Khế | 194 | 205 | 205 | 216 | 221 | 229 | 229 | 238 | 236 | 240 | 252 (20/78) |

Các cột +5, +7, +9 do Codex đo bằng cùng harness (PR #10, bình luận 7890349983); mọi ô hai bên cùng đo đều khớp.

- Khi đeo Huyết Khế, **+1 điểm Máu làm giảm 41 run** (74/33 cặp lệch, McNemar chính xác p ≈ 0,0001). Kết quả này vững. Các nấc sau lên xuống răng cưa (ví dụ +5 là 283 nhưng +6 là 244; +5 so với gốc p ≈ 0,46): **không kết luận được ngưỡng** nào thì thêm Máu bắt đầu có lợi.
- Khi tháo Huyết Khế, Máu có **xu hướng chung** tăng tỉ lệ thắng (từ 194 lên 252 ở +10), nhưng không đơn điệu từng nấc (+7 → +8 giảm 2, cặp lệch 9/7, trong cỡ nhiễu).
- Như vậy giá trị của "1 điểm = 1 Máu" **không đơn điệu**: tuỳ trang bị, thêm Máu có thể có giá trị âm. Đây là phản ví dụ cho mọi cách định giá Máu bằng một hệ số dương cố định.
- Số lượng cặp lệch hai chiều rất lớn (74/33 chỉ vì +1 Máu) cho thấy kết quả từng bản đồ rất nhạy với thay đổi nhỏ: bot đổi đích, đổi nhịp uống thuốc theo tỉ lệ Máu. Cần nhiều bản đồ và báo cả hai chiều lệch, không chỉ hiệu số.
- Nguyên nhân chưa tách được. Giả thuyết: trần Máu cao làm Vô Ảnh ít ở dưới 50% hơn, và các ngưỡng theo tỉ lệ Máu (thuốc ≤40%, Kết Liễu) dịch chuyển.

---

## 3. Phương pháp quy đổi kỹ năng, nội tại, hiệu ứng

### 3.1 Đơn vị làm việc

- **Δthắng ghép cặp**: cùng bản đồ, cùng chuỗi ngẫu nhiên, chỉ khác hiệu ứng. Báo số cặp chỉ nhánh A thắng, chỉ nhánh B thắng, và kiểm định McNemar. [THAM KHẢO: kiểm định McNemar cho dữ liệu nhị phân ghép cặp; kỹ thuật "số ngẫu nhiên chung" (common random numbers) giảm phương sai trong mô phỏng — tài liệu mô phỏng chuẩn, ví dụ Law & Kelton]
- **Đối chứng cho kỹ năng**: so với **hành động hợp lệ tốt nhất khác** mà cùng chính sách sẽ chọn trong đúng trạng thái đó (không mặc định là đánh thường: Huyết Luyện ở thế Thủ không đánh thường được; lựa chọn khác có thể là giữ thế, đổi thế rồi đánh, uống thuốc). Báo kết quả thô (chênh Máu, xác suất thắng, số lượt). Chỉ quy ra **lượt tương đương** (LTĐ, 1 LTĐ = giá trị đòn đánh thường của chính tướng đó) để ước lượng nhanh khi đánh thường là đối chứng hợp lệ. [SUY LUẬN, sửa 20/12 theo Codex]
- **Điểm tương đương Máu** (cách của PR #10) giữ lại để trao đổi, nhưng chỉ so được **trong cùng một tướng và cùng ngữ cảnh**: 10 điểm Máu đáng +98 run với Huyết Luyện nhưng +51 với Vô Ảnh.

### 3.2 Tầng A · ước lượng giải tích

Dùng để định giá sơ bộ và tìm điểm gãy trước khi chạy máy. Không dùng để chốt số.

- **Sức mạnh đơn vị ≈ Máu hiệu dụng × Sát thương mỗi đơn vị thời gian.** Sát thương mỗi đơn vị thời gian ≈ Công × hệ số chiêu trung bình × Tốc. [THAM KHẢO: định luật Lanchester trong vận trù học quân sự (1916); cho một đơn vị đấu tay đôi, thời gian hạ = Máu đối phương / tốc độ gây sát thương]
- Hệ quả [SUY LUẬN]:
  - Trong mô hình nhân, % tăng mỗi điểm của một chỉ số tỉ lệ nghịch với số điểm đang đặt vào chỉ số đó. Tướng dồn một chỉ số sẽ có giá trị biên rất cao ở chỉ số yếu (khớp với Vô Ảnh −10 Máu ở mục 2.2).
  - Bảng giá tuyến tính trên một hàm nhân tự động phạt các bộ chỉ số lệch. Đây là cái được giữ cân bằng nhờ cơ chế, không phải lỗi, nhưng phải biết để không hiểu nhầm kết quả đo.
- **Máu hiệu dụng** = Máu × hệ số né đòn (tàng hình, khiêu khích kéo đòn đi) + Khiên + hồi kỳ vọng trong trận.
- **Kiểm tra điểm gãy**: với mỗi chỉ số chốt, liệt kê số đòn cần để hạ từng loại địch thường gặp và số đòn địch cần để hạ tướng. Thay đổi nào làm đổi số đòn thì là thay đổi lớn, dù nhỏ về điểm.

### 3.3 Tuyến tính và phi tuyến

Phân loại hiệu ứng trước khi đo:

| Loại | Ví dụ | Cách đo |
|---|---|---|
| Gần tuyến tính | Máu khi xa ngưỡng chết | Đo 2 mức, nội suy |
| Lõm (lợi ích giảm dần) | Máu dư thừa, hút máu khi gần đầy | Đo đường cong 4–6 mức |
| Lồi (tăng dần) | Tốc với cơ chế theo lượt, hút máu khi đủ sát thương | Đo đường cong, tìm điểm bắt đầu lồi |
| Bậc thang | Công khi đổi số đòn hạ, ngưỡng kết liễu | Đo ±1 quanh mọi ngưỡng |
| Vách đá (cliff) | Huyết Khế ở 50% Máu, Vô Ảnh 6 Máu | Đo cả hai phía vách, ghi xác suất ở mỗi phía |

### 3.4 Giá trị biên

Không báo một giá. Báo **đường cong giá trị** của mỗi chỉ số cho từng tướng ở các mức −20, −10, +10, +20, +40 điểm, như bảng 2.2. Khi thiết kế đồ cộng chỉ số, đọc giá trị biên tại đúng vị trí của tướng sau các đồ khác.

### 3.5 Cộng hưởng giữa các cơ chế

- Hệ số tương tác: **I(A,B) = Δ(A+B) − Δ(A) − Δ(B)**. I > 0 là cộng hưởng, I < 0 là xung đột. [SUY LUẬN, phương pháp thiết kế thí nghiệm giai thừa cơ bản]
- Ví dụ đã có [ĐO của PR #10, seed 1–700]: thêm 10% hút máu cho Vô Ảnh đổi 213 → 188 khi đeo Huyết Khế, nhưng 146 → 187 khi tháo Huyết Khế. I = (188 − 213) − (187 − 146) = **−66 run / 700** (−9,4 điểm %). Cần đủ bốn nhánh cùng seed. Giả thuyết: hút máu kéo Máu lên trên 50% và tắt Huyết Khế; trace seed 708 của Codex cho thấy bot còn đổi đích Kim Lôi Giáp trước khi Huyết Khế bật, nên nguyên nhân không chỉ một. (Bản trước dẫn nhầm 208, là số của nhánh +4 Máu.)
- Triết lý cho phép tổ hợp cực mạnh. Vấn đề không phải độ mạnh mà là **độ mạnh kỳ vọng**: Δ của tổ hợp × xác suất ghép được tổ hợp đó trong một run. Tổ hợp hiếm có thể rất mạnh. Tổ hợp dễ ghép mà rất mạnh thì thành lối chơi bắt buộc.
- Không đo hết mọi cặp. Chỉ đo cặp trong **danh sách mảnh nhạy cảm**: hút máu, Khiên, lượt thêm, thao túng thanh lượt, kết liễu, chuyển sát thương, các ngưỡng % Máu. [SUY LUẬN]

### 3.6 Chi phí cơ hội

- Dùng kỹ năng nghĩa là không làm việc khác trong lượt đó. Giá trị thật = giá trị dùng kỹ năng − giá trị hành động tốt nhất khác.
- **Đo bằng rẽ nhánh phản thực**: lấy trạng thái ở các điểm quyết định trong các run đã ghi. Từ mỗi trạng thái, chạy hai nhánh với cùng chuỗi ngẫu nhiên: (a) dùng kỹ năng, (b) hành động hợp lệ tốt nhất khác theo cùng chính sách. Đánh hết trận bằng cùng bot, so kết quả. Báo chênh lệch theo đơn vị thật (Máu còn, xác suất thắng trận, số lượt). Chỉ quy sang LTĐ khi đã đo thêm giá trị của một lượt ở cùng trạng thái. [SUY LUẬN; khả thi vì mô phỏng rất rẻ: ~5 ms mỗi run]
- Cách này tự xử lý thế đánh (Huyết Luyện thế Thủ không đánh thường), hồi chiêu và việc dùng chiêu sai thời điểm.

### 3.7 Tần suất kích hoạt và hồi chiêu

- Giá trị mỗi trận ≈ giá trị mỗi lần × số lần dùng thực tế trong trận.
- **Số lần dùng thực tế phải đo**, không suy từ hồi chiêu: trận ngắn không đủ lượt, chiêu chờ điều kiện, bot giữ chiêu.
- Quy ước "ngân sách = 25 × số lượt hồi chiêu" trong DESIGN cũ [đọc DESIGN mục 5] là một giả thuyết; cần ghi số lần dùng trung bình mỗi trận theo loại trận để kiểm chứng.

### 3.8 Một lượt, một trận, toàn run

Ba tầm đo trả lời ba câu hỏi khác nhau:

| Tầm | Câu hỏi | Chỉ số |
|---|---|---|
| Một lượt | Có hạ được ngay không, có vượt ngưỡng không | Sát thương bùng nổ, số địch hạ được trong 1 lượt |
| Một trận | Thắng trận với chi phí bao nhiêu | Thắng, Máu mất, số lượt, thuốc dùng, hồi chiêu và trống mang sang |
| Toàn run | Đi được bao xa | Thắng run, số tầng, tướng sống |

- Vì tài nguyên được kế thừa, **Máu mất trong trận là đồng tiền nối trận với run**. Đề xuất đo "giá trị 1 Máu mang vào trận ở tầng f" bằng mô phỏng run. Khi có tỉ giá này, phần lớn phép đo có thể làm ở tầm trận: rẻ hơn, nhiều tín hiệu hơn, ít nhiễu hơn so với thắng/thua cả run. [SUY LUẬN]
- Bộ kịch bản chuẩn: chụp trạng thái vào trận (Máu, hồi chiêu, trống, Ấn, thuốc) từ một tập run đã ghi, rồi chơi lại từng trận nhiều lần cho mỗi biến thể.

### 3.9 Trần cứng, trần mềm, hiệu suất giảm dần

- DESIGN ghi "không đặt giới hạn cứng; để địch có cách phá". Đề xuất theo thứ tự ưu tiên [SUY LUẬN]:
  1. **Trần do địch**: cơ chế phản chế có sẵn (chặn hồi, phá Khiên, kéo đòn vào tướng mạnh).
  2. **Lợi ích giảm dần tự nhiên** từ mô hình nhân (mục 3.2) và từ trần Máu (hồi không vượt trần).
  3. **Trần cứng** chỉ cho thứ có thể làm hỏng luật: vòng lặp lượt thêm, Tốc khiến một bên không được đi, hiệu ứng tự nuôi vô hạn. Ví dụ đã gặp: Tiềm Long nối lượt không giới hạn, đã chốt chỉ 1 lượt thêm.
- Khi cần trần, ghi lý do thuộc loại nào trong ba loại trên.

### 3.10 Tác dụng phụ và điều kiện kích hoạt

- Giá trị = Δ khi điều kiện đúng × xác suất điều kiện đúng − thiệt hại của tác dụng phụ.
- **Xác suất điều kiện phải đo từ nhật ký trận**, không ước lượng. Ví dụ: tỉ lệ lượt mà Huyết Khế đang bật; tỉ lệ lượt Mãnh Sư vượt ngưỡng >12.
- Điều kiện người chơi chủ động điều khiển được (giữ Máu thấp) có giá trị cao hơn điều kiện ngẫu nhiên; bot thường điều khiển kém hơn người. Đánh dấu những hiệu ứng như vậy để playtest người. [SUY LUẬN]

### 3.11 Tránh tính trùng giữa chỉ số và kỹ năng

- Quy tắc **"phép thử tướng trơn"** (vanilla test): giá trị bộ chiêu = Δ giữa tướng đầy đủ và cùng tướng đó chỉ có đánh thường, cùng chỉ số. [THAM KHẢO: thực hành phổ biến trong thiết kế game thẻ bài, so một lá với lá "trơn" cùng giá, ví dụ cộng đồng Magic: The Gathering]
- Hệ quả:
  - 100 điểm chỉ mua chỉ số. Bộ chiêu không trừ vào 100 điểm. Tổng sức mạnh = giá trị tướng trơn + giá trị bộ chiêu khi có chỉ số đó.
  - Chiêu nhân theo Công (ví dụ 150% Công) sẽ tự mạnh lên khi Công tăng. Đó là **độ co giãn**, phải báo kèm: "bộ chiêu đáng X LTĐ ở chỉ số gốc; +1 Công làm bộ chiêu đáng thêm Y". Không cộng giá Công hai lần vào tướng.
  - Hiệu ứng cộng thẳng (+3 sát thương) không co giãn theo Công. Ghi rõ loại để biết thay đổi nào lan sang đâu.

---

## 4. Đánh giá PR #10

### 4.1 Điểm làm đúng

- Dùng chính mã trận đấu và bot của game, không viết lại luật.
- Ghép cặp theo bản đồ và **gieo lại số ngẫu nhiên đầu mỗi tầng**, nên một trận dài ở tầng trước không làm lệch quái tầng sau. Đây là thiết kế giảm phương sai đúng.
- Cố định thứ tự `sort` ngẫu nhiên để kết quả không phụ thuộc engine JS.
- Tách hồi thực khỏi Khiên, không tính thuốc và nghỉ chân vào hút máu.
- Đếm số bản đồ chỉ một bên thắng (`better`/`worse`): đúng dữ liệu cho kiểm định ghép cặp.
- Không chốt giá, ghi rõ giới hạn. Unit test 119/119 [ĐO].

### 4.2 Sai lệch và giả định cần sửa

1. **Bot không cho Huyết Luyện dùng thuốc** (`engine.cjs`, override `POL.smart`: chỉ tướng khác Huyết Luyện uống thuốc khi ≤40% Máu). [ĐO]
   - Cả hai bot đều cho Vô Ảnh và Lục Thiểm uống thuốc, và Huyết Luyện đều hồi ở Nghỉ chân. Khác biệt duy nhất là quyền uống thuốc của Huyết Luyện.
   - Chỉ đổi điều này: tỉ lệ thắng gốc **213 → 321/700** (+108). Để so: +10% hút máu cho +147 với bot cũ và +101 với bot mới. Chính sách thuốc là yếu tố cùng cỡ với hiệu ứng đang đo.
   - Điểm Máu cho kết quả gần nhất với +10% hút máu của Huyết Luyện đổi từ **+12–14** (Huyết Luyện không uống thuốc) xuống **+10** (Huyết Luyện được uống; 63/60 cặp lệch, chưa khẳng định tương đương). Xem đường đo ở phụ lục.
   - Hút máu được định giá cao lên một cách nhân tạo vì đó là nguồn hồi duy nhất của Huyết Luyện trong mô phỏng.
2. **Giá hút máu phụ thuộc mạnh vào trang bị**. [ĐO] Bỏ Huyết Quỷ Chiến Khôi (món đổi hồi dư thành Khiên), +10% hút máu chỉ còn ~**8 điểm Máu** (269 so với 272 ở +8 Máu). Kết quả hiện tại là giá của "hút máu trên Huyết Luyện có Chiến Khôi", không phải giá của hút máu.
3. **Bảng mốc chỉ có một mốc B = +4 Máu**, trong khi điểm cân bằng nằm xa hơn. Báo cáo nên in toàn bộ đường cong (+4, +8, +12, +20 …) để thấy điểm cắt.
4. **Thiếu kiểm định thống kê.** [ĐO lại số của PR] Lục Thiểm 19 so với 12 cặp lệch: McNemar χ² ≈ 1,2, p ≈ 0,28, **không phân biệt được** với +4 Máu. Huyết Luyện 121 so với 10 thì rất chắc. Báo cáo nên in χ² hoặc khoảng tin cậy bên cạnh mỗi kết luận.
5. **Đồng tiền "điểm Máu" không ổn định giữa các tướng.** 10 điểm Máu đáng +98 run với Huyết Luyện nhưng +51 với Vô Ảnh (bảng 2.2). Không so "X điểm Máu" giữa hai tướng.
6. **Chỉ một chính sách bot, một chiến thuật đường đi** (ưu tiên Nghỉ chân, tránh Địa Hỏa Long), không nhặt đồ, không Dưỡng thương. Nghỉ chân nhiều làm Máu mang sang ít quan trọng hơn; thiếu đồ làm hút máu quan trọng hơn. Ngữ cảnh này có thể không giống người chơi thật.
7. **Thắng/thua cả run là chỉ số thô.** Cần hàng trăm run cho một kết luận; phần lớn tín hiệu nằm ở Máu mất mỗi trận. Đề xuất bổ sung đo tầm trận (mục 3.8).
8. Hút máu thêm được cộng vào `h.ls` rồi nhân thưởng Quỷ khi hồi, nên +10 điểm % thành ~+12% thực với Huyết Luyện. Đúng luật game; chỉ cần ghi rõ trong báo cáo.

### 4.3 Trường hợp mô phỏng có thể dẫn tới quyết định sai

- Nerf hút máu của Huyết Luyện dựa trên bảng hiện tại, trong khi một phần lớn "sức mạnh" đến từ việc bot không cho Huyết Luyện uống thuốc.
- Đặt giá cố định cho hút máu rồi áp cho tướng khác (Vô Ảnh đeo Huyết Khế cho kết quả âm).
- Tăng Máu quái hoặc giảm Tốc tướng để bù, trong khi Tốc mới là chỉ số bị định giá thấp (bảng 2.2).
- Chốt giá trên thang số nhỏ rồi đổi ×10 (nếu chủ dự án chọn ×10).

---

## 5. Quy trình chuẩn cho nội dung mới

Áp dụng cho tướng, quái, boss, trang bị. Mỗi bước có đầu ra ghi vào một **sổ định giá** (một bảng: tên, ngữ cảnh, Δ, độ bất định, ngày, phiên bản).

1. **Thiết kế cơ chế trước, số sau.** Ghi giả thuyết: hiệu ứng phục vụ tầm nào (lượt, trận, run), thuộc loại nào ở bảng 3.3, có trong danh sách mảnh nhạy cảm không.
2. **Tầng A**: ước lượng LTĐ và kiểm tra điểm gãy (số đòn hạ, ngưỡng %). Mất vài phút.
3. **Tướng trơn**: chỉ số đặt trong 100 điểm, đo đường cong giá trị biên của Máu, Công, Tốc như bảng 2.2.
4. **Bộ chiêu**: đo Δ tướng đầy đủ so với tướng trơn, và LTĐ từng chiêu bằng rẽ nhánh phản thực.
5. **Tương tác**: đo I(A,B) với các mảnh nhạy cảm đã có trong game.
6. **Ngưỡng**: đo ±1 quanh mọi con số chốt.
7. **Hai bot**: lặp lại bước 3–6 với bot hiện tại và một bot mạnh hơn (đề xuất: bot thử mọi hành động bằng `predict()` một bước rồi chọn tốt nhất, game đã có sẵn dự báo chính xác). Kết luận chỉ chấp nhận khi chiều thay đổi giống nhau trên cả hai bot.
8. **So với dải mục tiêu** [QUYẾT ĐỊNH]: chủ dự án đặt dải chấp nhận, ví dụ "tướng mới có tỉ lệ thắng trong ±X% so với tướng tham chiếu trên bộ kịch bản chuẩn". Ngoài dải thì sửa cơ chế trước, sửa số sau.
9. **Playtest người** cho những hiệu ứng có điều kiện người chơi điều khiển được. Ghi chênh lệch giữa bot và người vào sổ.

Quái và boss dùng cùng quy trình, đổi vai: đo Δ tỉ lệ thắng của đội tham chiếu khi gặp quái mới, mục tiêu theo đường cong độ khó của Act. [QUYẾT ĐỊNH về đường cong]

---

## 6. Tham khảo và giới hạn

[THAM KHẢO, chưa đối chiếu lại nguồn trong phiên này]

- **Định luật Lanchester** (F. W. Lanchester, 1916): mô hình sức mạnh chiến đấu theo tích số lượng và hiệu quả. Dùng cho mô hình nhân ở mục 3.2.
- **Số ngẫu nhiên chung và so sánh ghép cặp** trong mô phỏng: kỹ thuật giảm phương sai chuẩn trong tài liệu mô phỏng (ví dụ Law & Kelton, *Simulation Modeling and Analysis*).
- **Kiểm định McNemar** (1947) cho kết quả nhị phân ghép cặp.
- **Slay the Spire** (Mega Crit): nhà phát triển đã trình bày ở GDC về việc cân bằng bằng số liệu người chơi thật thu từ Early Access (thẻ được chọn, tỉ lệ thắng theo thẻ). Bài học: số liệu người chơi thật bổ sung cho mô phỏng, không thay thế được.
- **Phép thử lá trơn** trong thiết kế game thẻ bài: định giá một lá bằng cách so với lá không có hiệu ứng cùng giá.

Những gì là suy luận cá nhân đã gắn nhãn [SUY LUẬN] ở từng mục. Các con số [ĐO] chỉ đúng cho v1.0.2, bot `POL.smart`, trang bị mặc định của PR #10, đường đi tránh Địa Hỏa Long.

---

## 7. Bước tiếp theo: duyệt Máu

Câu hỏi cần trả lời cho Máu, theo thứ tự:

1. Máu có giá trị gì ngoài "sống lâu hơn"? (thuốc hồi 40% Máu tối đa, nghỉ chân 40%, Khiên của Chiến Khôi tới trần Máu, ngưỡng Huyết Khế: Máu tối đa đang là hệ số nhân cho nhiều thứ khác.)
2. Giá trị 1 Máu mang vào trận ở từng tầng (tỉ giá nối trận với run).
3. Đường cong giá trị biên của Máu cho từng tướng, và ngưỡng "một đòn hạ" của từng tướng trước các đòn mạnh nhất của Act 1.
4. Máu của quái: tăng theo tầng tới 30% có giữ được tỉ lệ số đòn hạ hợp lý không.
5. Thưởng tộc Yêu +20% Máu đáng bao nhiêu so với hai thưởng tộc kia.

---

## Phụ lục · tái hiện số liệu [ĐO]

Harness là bản sao `tools/budget/engine.cjs` với ba thay đổi nhỏ, chỉ nằm ngoài repo:

1. Đọc đường dẫn game từ biến môi trường.
2. Cờ cho phép Huyết Luyện uống thuốc như hai tướng kia (`h.hp ≤ 40% max` và còn thuốc).
3. Biến thể nhận vector `[Δđiểm Máu, Δđiểm Công, Δđiểm Tốc]` thay vì chỉ điểm Máu; `better/worse` so với biến thể đầu tiên.

Mọi lô: seed 1, 700 bản đồ, đường `normal`, trang bị `pact` (Huyết Luyện: Chiến Khôi; Vô Ảnh: Huyết Khế; Lục Thiểm: Âm Dương Lôi Hoàn). Mỗi lô 10 biến thể chạy dưới 10 giây.

Kết quả hút máu của Huyết Luyện (run thắng / 700):

| Biến thể | Chỉ VA/LT uống thuốc, có Khôi (như PR #10) | Cả đội uống thuốc, có Khôi | Chỉ VA/LT uống, không Khôi |
|---|---:|---:|---:|
| Gốc | 213 | 321 | 186 |
| +10% hút máu | 360 | 422 | 269 |
| +4 Máu | 249 | 320 | 218 |
| +8 Máu | 298 | 395 | 272 |
| +12 Máu | 344 | 446 | 302 |
| +20 Máu | 413 | 467 | 370 |
| +40 Máu | 535 | 552 | 519 |
| Điểm Máu cho kết quả gần nhất | +12–14 (344/350/358 so với 360) | +10 (419 so với 422; 63/60 cặp lệch, p ≈ 0,86: chưa khẳng định tương đương) | +8 (272 so với 269) |

Đây là **đường đo**, không phải một giá cố định: báo cả đường thay vì nội suy một con số (đồng ý với Codex).

Cột đầu khớp số của PR #10 (213, 249, 360), nên harness chạy đúng như công cụ gốc.
