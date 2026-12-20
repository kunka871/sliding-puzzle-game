# Ngân sách sức mạnh · thử nghiệm

Tách 100 điểm chỉ số gốc khỏi phần định giá kỹ năng và hiệu ứng. Đo trên từng tướng, trang bị và đường đi. Giữ nguyên bản chơi thử trong lúc hiệu chỉnh. Chưa chốt trần điểm cho bộ kỹ năng hay giá cố định của hút máu.

Phép thử đầu tiên so sánh cùng một đội trên cùng các bản đồ. Một nhánh tăng hút máu trên tướng đang xét. Các nhánh đối chứng mua thêm điểm Máu cho đúng tướng đó. Đo cả khả năng giữ tướng qua các trận và khả năng thắng run của cả đội.

## Cách đọc giá

1. Chọn một tướng, bộ đồ, tuyến đường và lượng hiệu ứng muốn mua thêm. Giữ nguyên mọi thứ khác. Ví dụ, Huyết Luyện từ 25% lên 35% hút máu. Vô Ảnh từ 0% lên 10% nếu đeo Huyết Khế.
2. Chạy lại cùng bản đồ với hiệu ứng gốc, thêm lần lượt 0, 1, …, K điểm Máu vào phân bổ trước thưởng tộc và trang bị. Đây là phép đo riêng nên tạm vượt 100 điểm. Mua 5 điểm cho Vô Ảnh không đeo Huyết Cổ thêm 6 HP nhờ tộc Yêu.
3. Với ngân sách dự kiến B, đếm số bản đồ chỉ nhánh hiệu ứng thắng rồi trừ số bản đồ chỉ nhánh +B Máu thắng. Chia chênh lệch này cho số bản đồ để ra chênh lệch tỷ lệ thắng. Dương nghĩa là hiệu ứng thắng nhiều hơn mốc B theo chiến thuật đang thử.
4. Mốc tham khảo đầu tiên là số điểm Máu nhỏ nhất có số run thắng bằng hoặc vượt nhánh hiệu ứng. Nếu đường kết quả đi lên rồi xuống, các nhánh ít khi đổi kết quả hoặc không chạm mốc trong khoảng thử, giữ cả bảng và đo thêm. K chỉ giới hạn phạm vi tìm kiếm.
5. Kiểm tra riêng số tầng tướng sống qua, số lần còn sống vào trận Ma Vũ Điểu và khi thắng run. Một hiệu ứng có thể giúp tướng sống lâu nhưng làm đội khó thắng hơn. Không tính số máu đã hồi như số điểm stat.

Khi đánh giá giới hạn cho một kỹ năng, thử từng thay đổi nhỏ quanh ngưỡng làm tròn và trên các tổ hợp mạnh. Nếu hiệu ứng liên tục vượt mốc B trên nhiều nhóm bản đồ, đánh dấu để duyệt. Đo lại cả bộ trước khi quyết định, vì cộng giá từng hiệu ứng riêng sẽ bỏ sót tương tác. Chưa áp trần tự động.

## Quy ước của lần thử đầu

- Công cụ dùng mã trận đấu, bản đồ, nghỉ chân, lưu trạng thái và bot trong `games/tran-thu/index.html`. Dùng Node 22 trở lên. Chạy với số ngẫu nhiên riêng theo bản đồ và tầng. Trộn lính đi kèm tinh anh theo thứ tự so sánh mảng ngắn của Node 24 để kết quả không phụ thuộc cách trình duyệt cài đặt `sort`.
- Trang bị cố định từ đầu. Mặc định Huyết Luyện đeo Huyết Quỷ Chiến Khôi, Vô Ảnh đeo Huyết Khế, Lục Thiểm đeo Âm Dương Lôi Hoàn. Ưu tiên Nghỉ chân, trận thường, tinh anh. Có thể buộc đánh Địa Hỏa Long. Giữ 2 bình thuốc đầu run. Bot ưu tiên Sát Cơ lên Phong Linh, cho Vô Ảnh và Lục Thiểm uống thuốc khi còn tối đa 40% máu, giải trụ theo bot trong game. Không Dưỡng thương hay nhận thêm đồ.
- Tăng hút máu sau trang bị bằng điểm phần trăm. Dùng đúng số HP địch mất, thưởng tộc, làm tròn, chặn hồi và giới hạn Chiến Khôi của game. Ghi lượng máu thật nhận và Khiên tạo từ hồi dư riêng. Không tính lần giải thử trụ, thuốc hoặc Ấn Mộc. Lượng Khiên tạo không nói lên lượng đã đỡ.
- Các cột `win`, `reach`, `alive` lần lượt là số run đội thắng, tướng có mặt ở trận cuối và tướng sống khi thắng run. `floors`, `heal`, `shield` trong CSV của trình duyệt là tổng. Chia cho `cfg_n` để có trung bình. `better` và `worse` luôn nhìn từ phía nhánh tăng hút máu. Đây là thử nghiệm của bot trên một chiến thuật.

## Chạy lại

Từ thư mục gốc, tạo file HTML độc lập rồi mở bằng trình duyệt hỗ trợ Web Worker. Chọn tướng, thông số và bấm Chạy mô phỏng. Thay mốc điểm đối chiếu dưới kết quả để so sánh ngay. Tải CSV để lưu kết quả trước khi đóng trang.

```sh
node tools/budget/report.cjs > budget.html
node --test tests/*.test.cjs
```

Để nhúng kết quả có sẵn, chạy lần lượt với các tham số tướng, bộ đồ, số điểm phần trăm, số bản đồ, mốc Máu cao nhất, seed đầu tiên và đường đi. Mỗi lô chạy (K + 2) × số bản đồ run. Chỉ dùng JSON đã tạo bằng cùng bản công cụ.

```sh
node tools/budget/report.cjs run huyetluyen pact 10 200 12 1 normal > hl.json
node tools/budget/report.cjs run voanh noPact 10 500 4 201 normal > va.json
node tools/budget/report.cjs html hl.json va.json > budget.html
```

- Tướng gồm `huyetluyen`, `voanh`, `lucthiem`. Đường đi gồm `normal` và `drake`.
- Bộ đồ gồm `pact` mặc định, `noHelm` bỏ Chiến Khôi, `noPact` bỏ Huyết Khế, `gu` thay Huyết Khế bằng Huyết Cổ và `bare` bỏ toàn bộ.

## Mốc tham chiếu v1.0.2

Hai lô seed 1–200 và 201–700 cùng tránh Địa Hỏa Long. Bảng ghi **số run đội thắng trên 700**. Mỗi hàng chỉ đổi tướng đang đo, trừ hàng cuối tháo riêng Huyết Khế cho cả ba nhánh so sánh.

| Tướng đang đo | Gốc | +4 điểm Máu | +10 điểm % hút máu |
|---|---:|---:|---:|
| Huyết Luyện | 213 | 249 | 360 |
| Vô Ảnh | 213 | 208 | 188 |
| Lục Thiểm | 213 | 226 | 233 |
| Vô Ảnh bỏ Huyết Khế | 146 | 177 | 187 |

Với Huyết Luyện, 121 bản đồ chỉ nhánh tăng hút máu thắng và 10 bản đồ chỉ nhánh +4 Máu thắng. Với Lục Thiểm, hai con số là 19 và 12, còn ít để chốt giá. Vô Ảnh đeo Huyết Khế sống đến cuối trong 44 run gốc và 182 run tăng hút máu dù cả đội thắng ít hơn. Hồi vượt nửa máu có thể làm mất +2 Công và +2 Tốc, nhưng cần nhật ký kích hoạt để xác định nguyên nhân từng trận.

## Kết luận hai AI đã thống nhất (20/12, chưa phải quyết định của chủ dự án)

Rút từ PR #11 và #12 trước khi đóng. Lập luận chi tiết của Claude ở [DINH-GIA-SUC-MANH.md](DINH-GIA-SUC-MANH.md); số liệu Codex xem trong [PR #11](https://github.com/kunka871/sliding-puzzle-game/pull/11) và bảng đề xuất [PR #12](https://github.com/kunka871/sliding-puzzle-game/pull/12).

1. **Cách đo.** So cặp cùng seed, kiểm định McNemar trên các cặp lệch. Giá một kỹ năng hay hiệu ứng = chênh lệch so với hành động hợp lệ tốt nhất còn lại (không phải đòn thường). Ghi chênh lệch thắng, HP và số lượt theo từng đơn vị, ở ba tầm: lượt, trận, run.
2. **Giá hiệu ứng là một khoảng có điều kiện**, không phải một con số cố định. Ví dụ: +10% hút máu cho Huyết Luyện ≈ +8 đến +14 điểm Máu tùy có Chiến Khôi và có cho uống thuốc hay không.
3. **Tốc đang rẻ** so với Máu và Công ở giá hiện hành (cả hai bên đo đều thấy). Giá mới (10 hay 12 điểm cho 2 Tốc) chưa chốt.
4. **Máu không tăng đều.** Có phản ví dụ: Vô Ảnh đeo Huyết Khế thêm 1 điểm Máu lại thắng ít hơn rõ rệt (274 → 233 trên 900 seed), vì vượt ngưỡng nửa máu làm mất thưởng.
5. **Trần.** Giữ trần riêng cho nguồn có thể tích hoặc lặp. Chưa đặt trần chung cho cả bộ chiêu.

Còn mở: thang số nhỏ hay ×10; giá Tốc; xem lại cơ chế hồi máu theo % hay cố định.
