# Path of Infinity · Danh sách chuẩn hóa để duyệt

Bản đề xuất của Codex cho v1.0.2. Chỉ dùng để chọn luật thiết kế. Mọi mục đều đang chờ chủ dự án duyệt.

- [Bản Claude dùng để đối chiếu](https://github.com/kunka871/sliding-puzzle-game/blob/42622d81b8508b67f4e3f3bc6c68ea10aafce8da/docs/tran-thu/DINH-GIA-SUC-MANH.md) tại `42622d8`.
- [Phép thử và dữ liệu Codex](NGAN-SACH-CODEX.md) tại `b9e2562`. [Phản biện hai chiều trên PR #10](https://github.com/kunka871/sliding-puzzle-game/pull/10#issuecomment-7888743731).
- [Luật chơi đang chạy](../../games/tran-thu/index.html) và [bảng thiết kế](DESIGN.md).

## Phạm vi

Duyệt lần lượt chỉ số nền, sinh tồn, tấn công, khống chế, tài nguyên, hành động, kỹ năng và ngân sách tổng hợp. Từng dòng ghi phương án cụ thể, cách kiểm tra, quan điểm của Claude nếu có và kiến nghị để duyệt. Phần Claude dẫn theo số mục của tài liệu gốc. Nếu Claude mới nêu phương pháp chung thì giới hạn cụ thể trong bảng là đề xuất của Codex.

[Claude đã phản biện trực tiếp 6 mục](https://github.com/kunka871/sliding-puzzle-game/pull/11#issuecomment-7889434697) trên bản d0dc48b, gồm 01, 06, 13, 19, 42 và 46. Với 47 mục còn lại, cột đối chiếu là nhận định của Codex khi đọc tài liệu Claude. Bản cập nhật này chờ kiểm tra lại. [Sổ quyết định trên PR #13](https://github.com/kunka871/sliding-puzzle-game/pull/13) ghi cả thang số và giá hiệu ứng đang mở.

## Đề xuất dùng ngay để duyệt

| Quyết định | Phương án ưu tiên | Phương án đối chiếu |
|---|---|---|
| Chỉ số gốc | 100 điểm. Mốc mua Máu/Công/Tốc là 1/7/5 trước thưởng tộc. Codex nghiêng về số nhỏ. | Số nhỏ hay ×10 vẫn đang bàn. Kiểm từng bước quanh ngưỡng và xử lý phần lẻ trong hành động. |
| Tốc | Giữ 10 điểm cho 2 Tốc ở bản chơi. Đã thử giá 12 với nguồn trả bằng Máu, cần kiểm thêm cách chơi. | Claude đề nghị trả bằng Máu để thấy rõ chi phí. Giá 12 do Codex đề xuất thử. |
| Hiệu ứng | Đo trên đúng tướng, ở đúng thời điểm. Giá quy đổi ra điểm Máu là một khoảng có điều kiện. | Lấy cách so cùng seed và kiểm định McNemar của Claude. Thêm đối chứng trả đủ giá trong giới hạn 100 điểm. |
| Kỹ năng | So với hành động hợp lệ mà người chơi sẽ chọn nếu thiếu chiêu đó. Dùng đòn thường để ước lượng nhanh khi đánh được. | Hai bên thống nhất so với hành động hợp lệ tốt nhất còn lại. Ghi chênh lệch thắng, HP và lượt theo từng đơn vị. |
| Trần | Giữ trần riêng của nguồn có khả năng tích hoặc lặp. Chưa ấn định trần tổng bộ chiêu. | Đồng ý dùng chi phí và cơ hội phản chế trước khi áp trần chung. |

**Cách đọc.** Giữ là kiến nghị tiếp tục luật hiện hành. Thử là so ít nhất hai phương án trước khi sửa. Đề xuất là quy ước mới hoặc làm rõ cho nội dung mới. Để sau là chưa mở chỉ số. Cột đối chiếu phân biệt đồng thuận, kết hợp hai cách làm, bổ sung phần Claude chưa nêu chi tiết và lựa chọn khác nhau. Các kiến nghị dưới đây chưa phải quyết định của chủ dự án.

## Đối chứng trên 900 bản đồ

Các con số dưới đây dùng thang số nhỏ hiện hành. Dùng [engine của Claude](https://github.com/kunka871/sliding-puzzle-game/blob/f767753/tools/budget/engine.cjs) tại `f767753`, seed 1–900, bot smart ưu tiên Nghỉ chân và tránh Địa Hỏa Long. Chỉ Vô Ảnh và Lục Thiểm uống thuốc ở mức ≤40% HP, dùng chung hai bình. Không dùng Dưỡng thương. Huyết Luyện mang Huyết Quỷ Chiến Khôi, Vô Ảnh mang Huyết Khế và Lục Thiểm mang Âm Dương Lôi Hoàn từ đầu, bỏ qua đồ rơi. Khi tháo Huyết Khế, giữ nguyên hai món còn lại. Các số thắng tính theo cả đội hoàn thành run.

**Vô Ảnh khi được tặng điểm Máu từ đầu run.** Đây là phép đo giá trị tăng thêm, cho phép vượt 100 điểm. Tất cả mốc ban đầu đều khớp. Claude đã bổ sung các mốc +5, +7 và +9 do Codex đo vào bản `42622d8`.

| Điểm Máu gốc thêm | +0 | +1 | +2 | +3 | +4 | +5 | +6 | +7 | +8 | +9 | +10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Đeo Huyết Khế | 274 | 233 | 235 | 257 | 268 | 283 | 244 | 279 | 273 | 279 | 287 |
| Tháo Huyết Khế | 194 | 205 | 205 | 216 | 221 | 229 | 229 | 238 | 236 | 240 | 252 |

- **+1 Máu** làm HP hiển thị tăng 18 → 19. Khi đeo, 74 bản đồ chỉ gốc thắng và 33 chỉ +1 thắng (p ≈ 0,000092). Khi tháo, hai số là 5 và 16. Tương tác giữa +1 Máu và Huyết Khế là (233 − 274) − (205 − 194) = −52/900, tức −5,78 điểm phần trăm. Đây là khác biệt của lợi ích tăng Máu giữa hai cấu hình. Riêng ở +1, đội đeo vẫn thắng nhiều hơn đội tháo, 233 so với 205.
- **+5 Máu** là mốc đầu vượt gốc trong mẫu khi đeo, nhưng 53 bản đồ chỉ gốc thắng và 62 chỉ +5 thắng (p ≈ 0,456). Mốc +6 lại giảm. Khi tháo, +7 → +8 giảm hai lần thắng (9/7). Không chọn +5 làm mốc tối ưu hay nội suy giá trị từng điểm. Mọi p ở đây dùng McNemar chính xác hai phía, mang tính thăm dò khi đo nhiều mốc.
- **Quy tắc đề xuất** là giữ giá mua Máu ở 1 điểm. Chỉ dùng Máu để quy đổi giá trị kỹ năng trên khoảng có cùng chiều biến động, kèm tướng, đồ, thời điểm, cách chơi và đối chứng. Nếu đường cong đổi chiều, ghi kết quả thực đo và để trống giá quy đổi. Kiểm tra thay đổi đích đánh, lượt vào ngưỡng kích hoạt và uống thuốc trước khi kết luận nguyên nhân.

## Ba ca kiểm tra trước khi gán giá

Ca 1 dùng 900 bản đồ với Huyết Khế như trên. Ca 2 và 3 dùng bộ 700 bản đồ trước đó.

### 1. Cùng mua 2 Tốc, ai thực sự trả giá cao hơn?

Sau khi thắng tầng 1, mô phỏng một lần đổi điểm Máu lấy Tốc trước tầng 2. Cả 900 bản đồ đều thực hiện được với mỗi cấu hình dưới đây. Giữ tổng 100 kể cả phí, hạ HP và Khiên tích trữ nếu vượt trần mới. Mức 12 gồm 10 điểm chuyển sang Tốc và 2 điểm phí. Cột cuối ghi số bản đồ chỉ nhánh đổi thắng / chỉ gốc thắng, lần lượt ở giá 10 và 12. Dòng +4 Tốc thử riêng giá 20.

| Giao dịch | Gốc | Giá 10 | Giá 12 | Chỉ đổi / chỉ gốc |
|---|---:|---:|---:|---|
| Huyết Luyện +2 Tốc | 274 | 312 | 262 | 100 / 62 và 69 / 81 |
| Lục Thiểm +2 Tốc | 274 | 420 | 364 | 191 / 45 và 151 / 61 |
| Huyết Luyện +4 Tốc (giá 20) | 274 | — | — | 27 / 175, thắng 126 |

**Kiến nghị.** Giữ giá 10 để kiểm tiếp. Ở giá 12, Lục Thiểm vẫn hơn gốc 90 lần thắng, Huyết Luyện kém 12 (69/81 cặp lệch, McNemar chính xác hai phía p ≈ 0,37). Chưa đủ bằng chứng rằng Huyết Luyện bị thiệt so với gốc ở giá 12. So trực tiếp giá 10 với 12, số bản đồ chỉ giá 10 thắng / chỉ giá 12 thắng là 71/21 cho Huyết Luyện và 80/24 cho Lục Thiểm. Mức +4 cho thấy rủi ro khi rút quá nhiều Máu. Cần kiểm ở thời điểm khác và với chính sách khác trước khi đổi luật.

Vô Ảnh chỉ có 15 điểm Máu gốc, rút 10 vi phạm sàn 10. Lục Thiểm rút 20 cũng dưới sàn. Nếu trả 10/12 bằng Công, Huyết Luyện đều còn 2 Công, Vô Ảnh và Lục Thiểm lần lượt còn 6/5 Công mỗi người. Vì vậy, phép thử trên dùng Máu để tách hai mức giá. Giao dịch giả định bỏ qua xác suất nhặt Hoán Cốt và chi phí cơ hội của món đồ.

### 2. Ví dụ ghi giá tăng hút máu 25% → 35% cho Huyết Luyện

Cùng 700 bản đồ, tránh rồng, đồ cố định từ đầu. Cột cuối là số bản đồ chỉ hút máu thắng / chỉ cộng Máu thắng. Đây là các mốc gần nhau trong từng cấu hình. Mức tăng là 10 điểm phần trăm.

| Điều kiện | Gốc | Tăng hút máu | Cộng Máu từ đầu | Chỉ một nhánh thắng |
|---|---:|---:|---:|---:|
| Có Chiến Khôi, chỉ hai đồng đội uống thuốc | 213 | 360 | +14 điểm đạt 358 | 56 / 54 |
| Có Chiến Khôi, cả ba được uống | 321 | 422 | +10 điểm đạt 419 | 63 / 60 |
| Bỏ Chiến Khôi, chỉ hai đồng đội uống | 186 | 269 | +8 điểm đạt 272 | 54 / 57 |

Phụ lục Claude ước khoảng 12–14, 10 và 8 điểm trong ba trường hợp. Ở trường hợp đầu, kiểm thêm +13 đạt 350, +14 đạt 358. Các mốc này chỉ dùng để so trong từng cấu hình. Chưa có đủ bằng chứng để gán giá chính xác.

### 3. Ví dụ kiểm giá cộng hưởng

Tăng 10 điểm phần trăm hút máu cho Vô Ảnh, đội có Huyết Khế thắng 213 → 188, đội bỏ Huyết Khế thắng 146 → 187. Phần tương tác là (188 − 213) − (187 − 146) = −66 run trên 700, tương ứng −9,43 điểm phần trăm với chính sách bot cũ. Claude đã xác nhận lại số liệu. Chênh lệch +11/300 của Chiến Khôi khi đổi Công trong phép đo riêng vẫn cần kiểm thêm. Chấm nguyên bộ thì không cộng lại phần tương tác.

## Quy tắc đưa ra quyết định

1. Chỉ số hoặc kỹ năng mới phải có điều kiện kích hoạt, đối tượng, lượng tác dụng, số lần, thời hạn, chi phí, trần và cách kế thừa.
2. Đo lợi ích ròng bằng số bản đồ chỉ nhánh A thắng trừ số bản đồ chỉ B thắng, chia cho tổng số bản đồ. Ghi thêm tướng sống, thuốc, lượt và tài nguyên còn lại. Không cộng chúng vào tỷ lệ thắng lần hai.
3. Muốn đổi ra điểm, so lần lượt với các mức cộng Máu trên cùng tướng, cùng đồ, cùng thời điểm. Chỉ báo khoảng nếu có mốc thấp hơn và cao hơn ổn định qua hai cách chơi. Nếu số cặp đảo chiều ít, kết quả đổi dấu hoặc chưa có hai mốc, ghi chưa định giá. Kiểm định không thấy khác biệt không chứng minh được ngang giá.
4. Kiểm tra lại bằng giao dịch có trả giá trong 100 điểm. Thử ở cùng trạng thái đầu trận và cả run. Nếu cơ chế đổi mạnh theo đội hình, giữ hồ sơ riêng cho từng tổ hợp. Mỗi lần chỉ duyệt một mục trước khi sửa bản chơi.

## 1. Chỉ số nền

| Mục | Kiến nghị của Codex | Claude và đối chiếu | Cách kiểm tra để duyệt |
|---|---|---|---|
| **01 · Thang số** | **Thử** · Tôi nghiêng về giữ số nhỏ và chia phần lẻ trong hành động. Đo thêm phương án nhân 10 Máu, sát thương, Khiên và lượng hồi cố định. Giữ tỷ lệ và nhịp hành động. | **Kết hợp** · §1, 2.2 và sổ quyết định ở PR #13 đều ghi hai phương án đang bàn. Chưa chốt. | So đòn đơn, chuỗi 6 nhát, hút máu, ngưỡng kích hoạt và độ dễ đọc. Quy về cùng đơn vị khi đối chiếu. Kiểm lại giá nếu đổi thang. |
| **02 · Vốn 100 điểm** | **Giữ** · Mỗi tướng mua Máu, Công, Tốc bằng 100 điểm gốc. Ghi ba khoản riêng trước tộc và đồ. Bộ chiêu xét ở nhóm 7. | **Đồng thuận** · §2.1, 3.11 cũng tách vốn chỉ số và bộ chiêu. | Tổng luôn bằng 100 khi phân bổ thật. Đánh dấu riêng mọi phép tặng điểm ngoài ngân sách. |
| **03 · Máu tối đa** | **Giữ** · 1 điểm mua 1 HP gốc. HP hiển thị = phần nguyên của điểm Máu × hệ số tộc × hệ số trang bị. Chỉ lấy phần nguyên một lần. | **Kết hợp** · §2.4 cho thấy +1 điểm có thể làm giảm số lần thắng khi Vô Ảnh đeo Huyết Khế. | Tách điểm mua khỏi giá trị chiến đấu. 15 → 16 điểm cho 18 → 19 HP của Vô Ảnh. Kiểm mọi bước quanh ngưỡng kích hoạt và thời điểm uống thuốc. |
| **04 · Máu hiện tại** | **Giữ** · Tăng trần giữa run giữ nguyên HP hiện tại. Hạ trần cắt phần vượt. Nếu đồng thời hồi, ghi rõ nguồn và tính riêng phần thực nhận. | **Bổ sung** · §3.8 muốn đo giá trị mang máu từ tầng này sang tầng khác. | Đang 8/18, nâng trần lên 26 thì còn 8/26. Nếu bù phần chênh phải ghi 16/26 và định giá 8 HP hồi. |
| **05 · Công** | **Giữ** · Mốc 7 điểm cho 1 Công trước tộc. Công cơ sở = phần nguyên của điểm Công × hệ số tộc / 7. Cộng buff phẳng sau bước này. Giữ điểm dư trong phân bổ. | **Kết hợp** · §2.1–2.2 cảnh báo làm tròn mất lợi ích ở một số mức. | Kiểm sát ngưỡng 45, 46, 47 điểm Công của Vô Ảnh, lần lượt được 7, 7, 8. Đây là phép thử, không phải bước đổi đan. |
| **06 · Tốc** | **Thử** · Giữ mốc so sánh 5 điểm/Tốc và thời gian chờ 100/Tốc. Thử giá mua thêm +2 Tốc lần lượt 10 và 12 điểm. Trả bằng cùng một nguồn, giữ vốn 100. Không tính lại giá Tốc sẵn có giữa run. | **Kết hợp** · Claude đề nghị dùng Máu trả trước. Trả 10 hay 12 bằng Công đều để Huyết Luyện còn 2 Công. | Trả bằng Máu sau tầng 1. Thử lại giá 10 và 12 với bot thứ hai và seed mới. Kiểm lượt trước đòn boss, tách riêng +4 Tốc. Chưa tăng giá chung. |
| **07 · Thưởng tộc** | **Giữ** · Yêu ×1,2 Máu và Công, Linh ×1,2 Công, Quỷ ×1,2 hồi và Khiên theo luật từng nguồn. Đo từng thưởng trên cùng tướng, rồi đo gói tộc. | **Đồng thuận** · §2.1 và §7 yêu cầu định giá riêng ba tộc. | Bật/tắt từng thưởng với cùng điểm gốc. Không cộng lại thưởng vào giá chiêu đã đo trên tướng có tộc. |
| **08 · Hoán Cốt** | **Giữ** · Đổi Máu ↔ Công theo 7 điểm, nếu có Tốc thì đổi theo 10. Sàn phân bổ hiện tại 10/14/10. Một lần dùng, không tự hồi. Không áp giá thử mục 06 vào bản hiện hành. | **Bổ sung** · §2.2 dùng cả biến thể ±10 miễn phí để dò độ nhạy. | Tách giao dịch hợp lệ khỏi phép thử ngoài sàn. Vô Ảnh trừ 10 điểm Máu còn 5 điểm gốc, không cho giao dịch này. |

## 2. Sinh tồn

| Mục | Kiến nghị của Codex | Claude và đối chiếu | Cách kiểm tra để duyệt |
|---|---|---|---|
| **09 · Hồi trực tiếp** | **Giữ** · Tách lượng yêu cầu, phần bị chặn, phần vào HP và phần dư. Hồi khi đủ máu không sinh tài nguyên trừ khi có hiệu ứng cho phép. Không hồi sinh ngầm. | **Đồng thuận** · §3.2, 4.1 phân biệt hồi kỳ vọng, hồi thực và Khiên. | Đo ở đầy máu, thiếu 1 HP, sắp gục và bị chặn hồi. Tính cả mất lượt nếu chủ động. |
| **10 · Thuốc và Nghỉ chân** | **Giữ** · Mỗi nguồn dùng 40% trần làm tròn lên rồi tính thưởng Quỷ. Thuốc tốn lượt của người uống và một bình chung. Nghỉ tốn lựa chọn nút bản đồ. | **Kết hợp** · §4.2 đề nghị đo lại khi cả ba tướng có quyền uống thuốc. | Dùng hai chính sách. Cho cả ba uống khi còn tối đa 40% HP hoặc ưu tiên hai tướng mỏng. Ghi người dùng, số bình và hành động bị bỏ. |
| **11 · Dưỡng thương** | **Giữ** · Tướng còn sống nghỉ trọn một trận. Khi đội thắng, đưa lên mốc 70% trần làm tròn gần nhất. Giữ tài nguyên của người nghỉ, không tự chạy hồi chiêu. | **Bổ sung** · §4.2 chỉ ra bot hiện không Dưỡng thương. | So việc nghỉ và đi đủ đội từ cùng trạng thái. Tính cả rủi ro hai người còn lại thua. |
| **12 · Hồi tự nhiên** | **Thử** · Thử 0%, 5%, 10% trần sau mỗi trận thắng cho người sống đã ra trận. Làm tròn gần nhất, không nhân thưởng tộc, không chuyển dư thành Khiên, không cộng vào Nghỉ chân hay Dưỡng thương. | **Bổ sung** · Chưa có luật riêng trong tài liệu Claude. | So số bình còn, tướng đến boss và chênh giữa có/không hút máu. Ưu tiên mức nhỏ nhất giải quyết hao mòn mà vẫn giữ giá trị điểm nghỉ. |
| **13 · Hút máu** | **Thử** · Đo tăng 10 điểm phần trăm trên từng tướng. Dùng HP địch thực mất, bỏ sát thương dư và phần Khiên đỡ. So cách hiện tại với gom phần lẻ trong một hành động, trả phần nguyên tăng thêm sau từng nhát. | **Kết hợp** · Claude đồng ý đo riêng 0 → 10 và 25 → 35, kết thúc hành động thì bỏ phần lẻ. §4.2 tách quyền dùng thuốc và Chiến Khôi. | Thử 0 → 10 và 25 → 35 riêng. Kiểm 1 đòn 12 so với 6 nhát 2, cả hai cùng hút 10% ở tộc không thưởng. Không mang phần lẻ qua hành động. |
| **14 · Khiên và hồi dư** | **Giữ** · Tách Khiên tạm với Khiên Chiến Khôi. Chỉ phần Chiến Khôi còn lại được chuyển trận, trần riêng 100% HP tối đa. Không áp trần này lên tổng mọi lớp. | **Kết hợp** · §3.9 ưu tiên phản chế tự nhiên, §4.2 tách tác dụng Chiến Khôi. | Ghi lượng tạo, đỡ, hết hạn và mang sang. Mỗi điểm chỉ tính lợi ích khi thực đỡ một lần. Thử tháo đồ, Hoán Cốt và trần tạm. |
| **15 · Giảm sát thương, kháng** | **Đề xuất** · Với nguồn giảm mới, nhân các tỷ lệ sát thương còn lại rồi làm tròn cuối. Miễn nhiễm phải ghi riêng. Giữ kháng đặc thù Địa Hỏa Long. | **Bổ sung** · §3.9 chỉ cân nhắc trần cứng khi cơ chế phá luật. | Hai nguồn giảm 20% để lọt 64%. Đo sát thương chặn thực và khi nào địch mất mọi cách gây sát thương. |
| **16 · Gánh đòn, nợ máu** | **Giữ** · Đồng Sinh Giáp chuyển phần đòn theo luật liên kết. Sinh Mệnh Đăng hoãn nửa phần sau Khiên, xóa nợ phải mất lượt và đốt trần. Ghi riêng tổn thất của đồng đội. | **Kết hợp** · §3.10 trừ tác dụng phụ và đo điều kiện thực tế. | Đòn chuyển hay hoãn chưa phải sát thương đã tránh. Kết sổ sau trả nợ, đứt liên kết và qua trận. |

## 3. Tấn công

| Mục | Kiến nghị của Codex | Claude và đối chiếu | Cách kiểm tra để duyệt |
|---|---|---|---|
| **17 · Đòn cơ sở và kỹ năng** | **Giữ** · Tổng trên một đích = Công × hệ số + cộng thẳng. Cả hai có thể đổi theo tài nguyên. Áp thế, dấu, chí mạng, kháng đúng thứ tự rồi làm tròn một lần cho tổng. | **Đồng thuận** · §3.11 yêu cầu tách phần co giãn theo Công khỏi phần cố định. | Đo lại khi cộng 1 Công. Toái Cốt đủ tầng và Chưởng đủ trống có độ nhạy khác nhau dù cùng mất 1 Công. |
| **18 · Chí mạng** | **Giữ** · Với Vô Ảnh, giữ điều kiện kích hoạt có thể dự báo và hệ số ×1,5. Tách số cơ hội nhận chí mạng khỏi số đòn dùng được. Chưa thêm tỷ lệ ngẫu nhiên chung. | **Bổ sung** · §3.10 đề nghị đo tần suất hiệu ứng có điều kiện. | So chí mạng được dùng, phí vào mục tiêu sắp chết hoặc mất vì uống thuốc. Ghi số lần đổi được một mạng. |
| **19 · Nhiều nhát** | **Giữ** · Tính tổng trước, chia theo chênh lệch phần làm tròn lũy kế. Tối thiểu 1 cho cả chuỗi không miễn nhiễm. Khiên, kết liễu, Vụ Ảnh xử lý từng nhát. | **Đồng thuận** · Claude đồng ý giữ tổng và chia phần lẻ giữa các nhát trong một hành động. | 14 chia 6 cho 2, 3, 2, 2, 3, 2. Tổng phải đúng 14 khi trạng thái không đổi. Kiểm cả đổi trạng thái giữa các nhát. |
| **20 · Diện rộng, lan, chia** | **Giữ** · Tách đánh đủ mỗi đích, lan từ đích chính và chia một tổng. Bảo Giám chia từ hai đích mới giảm 20%. Cùng một đợt diện rộng chỉ phát một nhịp hình và tiếng. | **Bổ sung** · §3.8 đếm địch hạ, số lượt và chi phí trận. | Đo 1, 2, 3, 4 địch. Ghi HP thực mất và số địch còn được hành động. Không lấy số địch tối đa làm hệ số cố định. |
| **21 · Kết liễu** | **Giữ** · Đoạt Mệnh kiểm sau mỗi nhát, dưới 10% trần mới kích hoạt. Chỉ định giá phần HP còn lại thực bị xóa và lượt địch mất. | **Bổ sung** · §3.5 xếp kết liễu vào nhóm nhạy cảm. | Địch 50 HP, sau nhát còn 5 thì chưa đủ điều kiện, còn 4 mới đủ. Tách hạ bằng sát thương khỏi kết liễu. |
| **22 · Đốt và sát thương theo HP** | **Giữ** · Mỗi lượt đốt dùng 5% HP tối đa cho một tầng. Khi bùng cháy tính tổng trên các tầng còn lại. Có tầng thì tối thiểu 1. Giữ riêng đòn gây sát thương cố định. | **Bổ sung** · §7 yêu cầu kiểm ngưỡng bị hạ theo từng tướng. | Kiểm trần 39/40/41 HP trước Trảo và Cuồng Triều. Không suy rằng thêm trần luôn giúp tăng số lượt sống. |
| **23 · Xuyên giáp, bỏ qua Khiên** | **Để sau** · Chưa mở thêm chỉ số xuyên giáp khi chưa có lớp giáp giảm sát thương riêng. Đòn xuyên Khiên nếu có phải ghi rõ phần đi thẳng vào HP và tương tác với hiệu ứng đỡ đòn. | **Bổ sung** · Chưa có luật riêng trong tài liệu Claude. | Kiểm mục tiêu trần, có Khiên vừa đủ và dư Khiên. Tránh bán một chỉ số không có mục tiêu hợp lệ. |

## 4. Khống chế và chọn mục tiêu

| Mục | Kiến nghị của Codex | Claude và đối chiếu | Cách kiểm tra để duyệt |
|---|---|---|---|
| **24 · Choáng** | **Đề xuất** · Một lần choáng bỏ một cơ hội hành động. Mặc định không cộng dồn nhiều nguồn trước khi đích được hành động lại. Boss dùng cửa sổ riêng có báo trước. | **Kết hợp** · §3.9 chặn trường hợp một bên không được đi. | Thử hai nguồn choáng liên tiếp và choáng ngay trước tuyệt kỹ. Đo hành động thật bị mất, đừng mặc định bằng một đòn đánh thường. |
| **25 · Câm lặng, khóa chiêu** | **Đề xuất** · Tách khóa chiêu khỏi chặn hồi máu. Mặc định khóa một lượt của đích, vẫn có hành động cơ bản hợp lệ. Thối Rữa ba tầng là ngoại lệ phải ghi riêng. | **Bổ sung** · Chưa có quy tắc riêng cho câm lặng. | Nếu địch đang hồi hết chiêu thì giá trị khóa có thể bằng 0. Kiểm tra trạng thái không có đòn đánh thường. |
| **26 · Khiêu khích** | **Giữ** · Đòn đơn chọn trong nhóm đang khiêu khích hợp lệ rồi xét hành vi quái. Không hút đòn toàn đội về một người. Tách thời hạn của thế Thủ và Hộ Uyển. | **Kết hợp** · §3.2 xem xét giảm sát thương hiệu dụng khi kéo đòn. | So người đáng ra trúng đòn và người thực nhận. Không tính toàn bộ đòn được chuyển là sát thương đã ngăn cho đội. |
| **27 · Tàng hình** | **Giữ** · Rời danh sách đích chỉ định, vẫn có thể trúng diện rộng. Định giá riêng phần tránh bị chọn, Tập Kích và sát thương cường hóa. | **Kết hợp** · §3.2 xếp tàng hình vào Máu hiệu dụng. | Thử quái đánh đơn, quái quét và chỉ còn một tướng. Ghi thiệt hại bị chuyển sang đồng minh. |
| **28 · Dấu và suy yếu** | **Đề xuất** · Mỗi dấu phải ghi người đặt, ai hưởng, loại đòn, thời điểm hết. Cùng tên và cùng nguồn làm mới thời hạn, trừ hiệu ứng ghi rõ tích tầng. | **Bổ sung** · §3.10 đòi đo xác suất kích hoạt. | Tách dấu riêng của Vô Ảnh với Lộ Sơ Hở từ Ấn Kim. Thử giết đích, đổi đích và chờ quá lượt. |
| **29 · Hành vi địch** | **Giữ** · Ghi đích dự kiến và điều kiện đổi đích. Phân biệt chọn theo % HP, thứ tự lượt, ghi nhớ người đánh và Điều Tiết của rồng. Đánh giá theo đội hình địch. | **Kết hợp** · §5 dùng đội tham chiếu để chấm quái và boss. | Đổi một hiệu ứng làm đổi đích thì phải tính cả hành động sau đó. Dự báo và kết quả phải khớp khi trạng thái không đổi. |

## 5. Tài nguyên và hồi chiêu

| Mục | Kiến nghị của Codex | Claude và đối chiếu | Cách kiểm tra để duyệt |
|---|---|---|---|
| **30 · Hồi chiêu** | **Giữ** · Đếm theo lượt chủ sở hữu. Bỏ lượt vẫn kết thúc lượt. Mang số lượt còn lại qua trận. Ghi rõ thời điểm chiêu sẵn sàng tiếp theo. | **Đồng thuận** · §3.7 dùng số lần dùng thực, không suy giá theo hồi chiêu. | Kiểm chiêu hồi 3 sau khi dùng ở lượt cuối trận. Đo số lần có thể dùng, đã dùng và chủ động giữ lại. |
| **31 · Giảm, hoàn và vay lượt hồi** | **Đề xuất** · Giảm cố định chặn ở 0. Chỉ tính lượt thực sự rút ngắn. Sa Lậu lấy N lượt thì hồi N, chiêu trả thêm làm tròn lên N/2 một lần. Không cho chuỗi tự hồi vô hạn. | **Kết hợp** · §3.7, 3.9 đề xuất đo tần suất và chặn vòng lặp. | Lấy 1/2/3 lượt trả thêm 1/1/2. Thử nợ qua trận, tháo đồ, chiêu đã sẵn sàng. Chưa áp trần giảm 50% chung. |
| **32 · Chiến Ý** | **Giữ** · Trần 15. Thủ tính cả Khiên đỡ, Công tính phần qua Khiên địch. Toái Cốt tiêu hết và không tự tích lại. Giữ tầng khi chuyển trận. | **Bổ sung** · Chưa có giá riêng cho Chiến Ý. §3.8 lưu trạng thái đầu trận. | Đo từ 0, 14, 15 tầng với cùng đích. Phần sát thương dư khi kết liễu cần thử riêng trước khi đổi luật tích. |
| **33 · Trống Lục Thiểm** | **Giữ** · Trần 6. Kim Lôi Thần Khí cho 2 trống. So giá trị giữ, xả đơn, xả diện rộng và chuyển sang Lôi Thú từ cùng trạng thái. | **Kết hợp** · §3.5, 3.8 yêu cầu tính tài nguyên và tổ hợp. | Tại 5/6 trống đo ở 1, 2, 3 địch. Tính chênh lệch qua trận sau nếu xả kết thúc trận này. |
| **34 · Ấn và tiêu hao** | **Giữ** · Tách lúc tạo, lúc dùng và chi phí bỏ Ấn khác. Cuối lượt còn tối đa 1 Ấn mỗi phe. Đồ tiêu hao tính theo số lần có trong cả run. | **Kết hợp** · §3.8 chụp cả Ấn và thuốc khi so hai trạng thái. | Đo nút thắt khi kho đầy và khi không có Ấn. Kiểm tra cả lựa chọn người chơi giữ khác lựa chọn tự bỏ của bot. |
| **35 · Kế thừa trạng thái** | **Giữ** · Lưu danh sách cụ thể gồm HP, hồi chiêu, nợ, Chiến Ý, trống, Ấn, Tập Kích và Khiên được phép giữ. Hiệu ứng mới mặc định hết sau trận trừ khi ghi rõ. | **Đồng thuận** · §3.8 đề xuất định giá trạng thái đầu trận theo tầng. | Vào trận kế tiếp và tải lại bản lưu phải cho cùng trạng thái. So dùng kỹ năng ngay với giữ cho trận mới. |

## 6. Hành động và thời gian

| Mục | Kiến nghị của Codex | Claude và đối chiếu | Cách kiểm tra để duyệt |
|---|---|---|---|
| **36 · Đơn vị lượt** | **Giữ** · Một hành động chính mỗi lượt. Đánh nhiều nhát vẫn là một hành động. Mỗi lượt thật, kể cả lượt thêm, có đầu và cuối lượt riêng. | **Kết hợp** · §3.1 chọn một đòn thường của chính tướng làm đơn vị quy chiếu. | Tách số hành động, lần trúng và nhịp hiệu ứng. Không mua ba lượt chỉ vì Long Quyển Phong đánh ba đợt. |
| **37 · Bỏ lượt và hành động miễn phí** | **Đề xuất** · Bỏ lượt trả đủ thời gian chờ. Nút miễn phí cần giới hạn số lần hoặc nguồn tiêu hao hữu hạn. Đổi thế một lần mỗi lượt, không tự giảm hồi chiêu. | **Kết hợp** · §3.6 đề xuất so hai hành động từ cùng trạng thái. | So đổi thế rồi hành động với giữ thế rồi hành động. Tính quyền chọn, không tính miễn lượt là miễn chi phí. |
| **38 · Nhanh và Chậm** | **Đề xuất** · Tách dịch một mốc hành động khỏi đổi chỉ số Tốc. Ghi đơn vị theo kỳ chờ của đích. Đề xuất cùng nguồn chỉ áp một lần cho cùng mốc chờ. | **Bổ sung** · §2.2 coi Tốc có tác động rộng. Chưa có mức trần riêng cho dịch lượt. | Dùng 50/Tốc cho nửa kỳ. Đếm có chen trước hành động nguy hiểm hay không. Kiểm ngoại lệ Tiềm Long Giới Chỉ. |
| **39 · Lượt thêm** | **Giữ** · Cho tối đa một lượt thưởng từ một lượt gốc. Lượt thưởng không sinh tiếp lượt thưởng. Nhẫn vẫn đổi Tốc theo đơn vị chậm nhất không đeo nhẫn. | **Đồng thuận** · §3.9 nêu rõ phải chặn chuỗi thêm lượt. | Thử hạ nhiều địch cùng đòn, hạ tiếp trong lượt thêm và hai người đeo nhẫn. Không xóa giá phải trả của nhẫn. |
| **40 · Nhường lượt** | **Giữ** · Người nhường kết thúc lượt. Đồng đội lên đầu, tiêu chính lượt vừa được kéo tới. Từ đó xếp lại thời gian, không giữ lượt cũ. Lệnh hồi 2, 4, 6… trong trận. | **Bổ sung** · §3.5 lưu ý thao túng dòng lượt, chưa có giá riêng. | Thử khi người nhận sắp đi và khi đang cuối hàng. Đo số hành động trước đòn nguy hiểm, không tự cộng một lượt miễn phí. |
| **41 · Phản đòn và kích hoạt dây chuyền** | **Đề xuất** · Ghi rõ nguồn kích và số lần. Giáp và Thương của một Lục Thiểm có hai giới hạn riêng, mỗi hiệu ứng tối đa một lần trong lượt đang diễn ra. Cấm tự kích vô hạn. | **Kết hợp** · §3.9 khuyến nghị chặn chuỗi tự nuôi. | Đoạt Mệnh 2 nhát và Lôi Kiếp 6 đợt không kích Thương nhiều lần cùng lượt. Thử thêm phản sét vào địch có Thương. |

## 7. Kỹ năng và nội tại

| Mục | Kiến nghị của Codex | Claude và đối chiếu | Cách kiểm tra để duyệt |
|---|---|---|---|
| **42 · Đòn tham chiếu** | **Đề xuất** · Dùng đánh thường để so sát thương nhanh khi hợp lệ. Khi định giá quyết định, so với hành động hợp lệ tốt nhất khác trong đúng trạng thái. Nếu chỉ có một lựa chọn thì ghi không có đối chứng. | **Đồng thuận** · §3.6 đã dùng hành động hợp lệ tốt nhất còn lại. So với đánh thường khi cần ước lượng nhanh. | Huyết Luyện ở thế Thủ không bấm được đánh thường. Phải xét Giữ thế, đổi thế rồi đánh, thuốc hay Toái Cốt khi hợp lệ. |
| **43 · Chiêu chủ động** | **Đề xuất** · Ghi số lượt tiêu hao, đích, hệ số, cộng thẳng, nhát, hồi chiêu, tài nguyên và điều kiện. Đo phần hơn của chiêu từ cùng trạng thái rồi chạy tới cuối trận. | **Kết hợp** · §3.6–3.7 đo lợi ích thay đòn thường và số lần thực dùng. | Không dùng giá 25 × hồi chiêu. Ví dụ xả 6 trống lên một đích so với giữ trống khi địch có thêm đồng đội. |
| **44 · Nội tại** | **Đề xuất** · Giữ tướng và đội như cũ. Tắt riêng nội tại, đếm cơ hội và lần thực sự có ích. Nếu nội tại cấp tài nguyên bắt buộc, đo cả cụm chiêu phụ thuộc. | **Kết hợp** · §3.11 so tướng đủ bộ với tướng chỉ đánh thường. | Không kết luận chiêu vô dụng vì đã tắt nguồn duy nhất tạo tài nguyên. Ghi rõ phần giá trị không thể tách. |
| **45 · Điều kiện và đánh đổi** | **Đề xuất** · Chấm hiệu quả ròng trên cả trạng thái bật và tắt. Đo khả năng người chơi chủ động giữ điều kiện. Tách thiệt hại phải chịu ngay và phải trả lần sau. | **Kết hợp** · §3.10 lấy hiệu quả khi bật × xác suất, trừ tác dụng phụ. | Dùng công thức Claude để ước tính ban đầu. Khi đã đo trọn giao dịch, không trừ chi phí thêm lần nữa. |
| **46 · Cộng hưởng** | **Đề xuất** · Đo bốn nhánh trên cùng seed gồm gốc, chỉ A, chỉ B và cả hai. Tương tác = kết quả cả hai − chỉ A − chỉ B + gốc. Ghi riêng phần này. | **Đồng thuận** · §3.5 đã sửa số thắng 188 và xác nhận tương tác −66/700. Cùng công thức bốn nhánh. | Tách hút máu × Huyết Khế (−66/700) khỏi +1 Máu × Huyết Khế (−52/900). Chênh 11/300 của Chiến Khôi × đổi Công cần đo thêm. |
| **47 · Chiêu thay thế và trang bị riêng** | **Đề xuất** · Đo gói thay thế đủ cả kỹ năng được và mất. Với đồ có ô, so với ô trống rồi so với một món cùng vai trò. Đếm lúc món thực sự có thể dùng. | **Bổ sung** · §3.5 và §5 yêu cầu đo các tổ hợp nhạy cảm. | Huyết Quỷ Cổ Thư mất Thủ. Lôi Thú mất Chưởng. Không cộng nguyên sức mạnh kỹ năng mới lên bộ cũ. |

## 8. Ngân sách tổng hợp và duyệt

| Mục | Kiến nghị của Codex | Claude và đối chiếu | Cách kiểm tra để duyệt |
|---|---|---|---|
| **48 · Giá kỹ năng theo điểm** | **Đề xuất** · Giữ riêng 100 điểm gốc. Chỉ ghi khoảng điểm tương đương khi hai mốc so sánh ổn định quanh hiệu ứng trên cùng tướng. Nếu kết quả đảo chiều, ghi phụ thuộc tình huống. | **Kết hợp** · §3.1 xem chênh tỷ lệ thắng là thước chung, điểm Máu để trao đổi trong cùng tướng. | Không áp 15/15/20 hoặc 150 tổng. Ghi giá trị mỗi trận và cả run, không cộng hai đại lượng này. |
| **49 · Trần sức mạnh** | **Đề xuất** · Trần cứng cho vòng lặp, tích vô hạn không có đáp án, hoặc luật đã ghi rõ. Trần mềm bằng chi phí tăng dần, điều kiện hoặc thời gian giữ. Mọi ngoại lệ có lý do. | **Đồng thuận** · §3.9 ưu tiên phản chế, hiệu quả giảm dần, sau đó trần cứng. | Giữ các giới hạn 15 Chiến Ý, 6 trống, Khiên Chiến Khôi 100% HP và lượt thưởng không nối. Chưa áp 75% hút máu đại trà. |
| **50 · Trang bị chung và độ hiếm** | **Đề xuất** · Đánh giá một món với từng tướng, tổ hợp mạnh nhất và xác suất thực ghép được. Giữ riêng sức mạnh khi đã có đồ và tần suất xuất hiện. | **Kết hợp** · §3.5 đề xuất xét lợi ích kỳ vọng theo khả năng ghép. | Không để độ hiếm che một vòng lặp vô hạn. Thử cả nhặt sớm, nhặt muộn, trùng đồ và quyền bỏ qua. |
| **51 · Quái thường và tinh anh** | **Giữ** · Dùng cùng cách kê chỉ số với tướng. Định giá mối đe dọa theo cả nhóm và số lượt quái kịp hành động. Giữ mốc hiện tại chỉ tăng HP tới 30% tầng 9. | **Đồng thuận** · §5 và §7 đề nghị đo đường khó, số đòn cần hạ từng loại. | Thử tầng 1, 5, 9. Đếm số đòn hạ, HP và thuốc tiêu. Tách đội có Giáp Trùng hoặc Phong Linh ra để soi tương tác. |
| **52 · Miniboss và boss** | **Đề xuất** · Chấm theo chu kỳ đòn, lượt được báo trước, hành động phòng thủ mất đi và số cách thoát. Tách gặp rồng, tránh rồng và trạng thái khi đến Ma Vũ Điểu. | **Bổ sung** · §5 dùng đội tham chiếu và đo xác suất thắng theo Act. | Với nhánh đánh rồng chỉ thắng gốc 6/200, lưu trạng thái trước trận rồi đo cơ hội qua rồng và sức lực còn lại. Đo thắng run riêng. |
| **53 · Kiểm định và phê duyệt** | **Đề xuất** · Dùng cùng bản đồ và ít nhất hai cách chơi. Ghi số cặp đảo chiều, kiểm định ghép cặp, tài nguyên cuối và khả năng còn đủ đội. Xác nhận trên seed mới trước khi chốt. | **Đồng thuận** · §4.2 và §5 đề nghị McNemar, hai bot và người thật. Claude đề nghị ít nhất 900 bản đồ cho các đường cong. | Đo từng điểm quanh ngưỡng. Báo số cặp đổi kết quả dù đã có 900 bản đồ. Đặt trước phép thử chính rồi xác nhận trên seed mới và kiểm tra bằng tay. |
