# Nhân vật

Một phần của [thiết kế hiện hành](../DESIGN.md). Nhãn: **[Chốt]** · **[Thử]** · **[Mở]**. Chỉ số hiện hành của từng tướng nằm ở [Cân bằng](CAN-BANG.md#3-chỉ-số-hiện-hành). Bộ chiêu cũ đã thay (Hắc Hổ Blight, Lục Thiểm 14/12, Huyết Luyện 14/12) nằm ở [lưu trữ](../luu-tru/THIET-KE-CU.md).

**Tướng thứ tư đang chờ triển khai** · [Bạch Dạ](BACH-DA.md) thuộc Nhân tộc, dùng Huyết Ti để Se Duyên, Thao Túng và thi triển Thiên Hạ Đồng Mệnh.

## 1. Khung nhân vật [Chốt]

- **Nhân vật = Tộc + Giống.** Không có lớp chức nghiệp. Thân phận là thứ đạt được giữa run.
- **Giống** mang hình dáng, chỉ số và bộ chiêu cố định: **đánh thường + 2 chiêu có hồi chiêu + 1 nội tại** (13/12). Với Nhân tộc, nghề chính là giống (Kiếm Khách, Đạo Sĩ...).
- **Chỉ số:** Máu, Công (sát thương cơ bản, các chiêu tính theo % của nó), Tốc.
- **Ba loại kỹ năng** (14/12, dùng cho cả nhân vật và quái, ghi nhãn rõ trong bảng thông tin):
  - *Chủ động:* dùng trong lượt của mình (đánh thường không tính).
  - *Phản ứng:* tự kích khi điều kiện xảy ra, kể cả ngoài lượt.
  - *Nội tại:* luôn có hiệu lực, có thể tự kích khi đủ điều kiện.
  - Cấm chiêu khoá chủ động và phản ứng; nội tại không bị khoá.
- **Mỗi nhân vật tối đa 1 cơ chế độc quyền.** Không đóng khung vai trò; thiết kế từ tính chất nhân vật.
- **Không gán hành cho nhân vật.** Tính chất lửa, nước... nằm ở chiêu thức. Cùng một tính chất có thể có nhiều nhân vật khác tính cách.

## 2. Bốn tộc [Chốt 14/12]

Nhân, Yêu, Quỷ, Linh. Không dùng trục sao đánh giá. Quái chia tộc như phe mình, dùng chung luật tộc.

| Tộc | Sở trường | Con đường phát triển |
|---|---|---|
| Nhân | Không có; dùng mọi đồ | **Trở thành:** thân phận để trống, nhận qua sự kiện |
| Yêu | **Thể chất vượt trội:** +20% Máu và Công (làm tròn xuống), Tốc giữ nguyên | **Thức tỉnh huyết mạch:** một đường cố định nhưng sâu |
| Quỷ | **Hấp thụ sinh khí:** mọi lượng máu hồi (kể cả hút máu) và Khiên con Quỷ nhận vào được +20% (khiên nó tạo cho đồng đội không được cộng). Mỗi con Quỷ có ít nhất 1 nguồn hồi máu hoặc khiên | [Mở] |
| Linh | **Thể năng lượng:** mọi đòn là sát thương nguyên tố, thưởng 20% đã tính vào Công | **Hấp thụ hành:** đổi và trộn hành (cần thiết kế lại cho hợp luật "không gán hành") |

- Điểm yếu của tộc tạm cất ([Bãi đỗ](../BAI-DO.md)). Nếu làm lại thì là hạn chế lợi ích từ một nguồn, không trừ chỉ số, không chặn hướng build.
- Đồ cơ thể (Sừng, Cánh) theo loài; binh khí chế tác thì Nhân tộc dùng được hết.

## 3. Đặt tên [Chốt 15–16/12]

- Mỗi nhân vật chỉ có **một tên tiếng Việt và một tên tiếng Anh**, không danh xưng, không danh hiệu. Tên Anh không bắt buộc cùng nghĩa, phải đẹp mặt chữ Latin; không dùng phiên âm Trung kiểu Wuying.
- **Tên Anh đa ngôn ngữ:** mỗi nhân vật lấy từ một ngôn ngữ hợp hình tượng (Nhật, Ba Tư, Phạn...), hạn chế trùng gốc; tra nghĩa, tra trùng game lớn; tránh tên thần linh đang được thờ cúng.
- **Song ngữ Việt–Anh:** tên chiêu cũng có hai bản; mọi chữ trong game tách ra bảng hai ngôn ngữ.
- Thế giới tự tạo, lấy cảm hứng phương Đông; không gắn truyền thuyết hay quốc gia nào.

## 4. 🐺 Vô Ảnh / Nihan · Yêu tộc · sát thủ [Chốt 15/12]

- **Tên Anh** Nihan (tiếng Ba Tư نهان, "ẩn giấu"; đọc "ni-han").
- **Hình tượng:** sói trắng dạng người đứng hai chân, lông trắng (tách khỏi Liệp Khuyển xám tro bốn chân). Ảnh tạm `art/voanh.png` (duyệt 15/12, sprite tách nền `games/tran-thu/voanh.png`).
- **Điểm yếu:** máu giấy dù là Yêu tộc. Máu thấp nhất đội, Công cao, nhanh nhất.
- Sát thủ trực diện: lượt nào cũng ra đòn.

| | Tên | Hiệu ứng |
|---|---|---|
| **Nội tại** | **Tập Kích / Ambush** | Hạ gục một kẻ địch thì **tàng hình đến lượt kế tiếp** (không bị chỉ định, vẫn dính đòn diện rộng). Ra đòn hoặc hết lượt kế thì mất tàng hình. Đòn trong lượt đó **chắc chắn chí mạng ×1,5** cho mọi nhát |
| **Chiêu 1** | **Sát Cơ / Murder Mark** · hồi 3 | Không gây sát thương. Gây **Sơ Hở** đến hết lượt kế của Vô Ảnh: đòn của Vô Ảnh lên mục tiêu +50%. Đồng thời Vô Ảnh ẩn mình như Tập Kích |
| **Chiêu 2** | **Đoạt Mệnh / Kill Secured** · hồi 3 | Chém 2 nhát, tổng 250% Công. Mục tiêu còn **dưới 10% máu** sau nhát chém thì bị **kết liễu**. Có chỉ báo ☠ trước khi đòn sẽ đưa mục tiêu xuống ngưỡng |

- **Chuỗi giết: cho phép.** Đòn chí mạng trong lượt tàng hình mà giết thêm thì tàng hình tiếp.
- Hồi chiêu, ngưỡng 10% và ×1,5 là số khởi điểm, chỉnh sau khi đo.

## 5. ⚡ Lục Thiểm / Rokusen · Linh tộc, hệ Lôi · gánh sát thương

- **Tên** [Chốt 14–15/12]: 六閃, sáu tia chớp; Rokusen là cách đọc tiếng Nhật. Không nhắc Onimusha trong mô tả, quảng cáo.
- **Hình tượng** [Chốt 14/12]: Lôi Đồng, tiểu quỷ cỡ đứa trẻ, sừng nhỏ, tóc dựng như tia điện, ngồi xếp bằng trên mây giông; sau lưng vòng 6 trống taiko bay như hào quang; da xanh trắng phát sáng, mắt vàng điện.
- **Vai:** gánh sát thương, diện rộng và lan sét. Mọi đòn mang hệ Lôi nên tạo Ấn Lôi cho đội.

**Trống.** Lục Thiểm tích tối đa 6 trống. Nhận 1 trống: đầu mỗi lượt của mình, khi đánh thường, khi Kim Lôi Giáp phản sét, khi Kim Lôi Thương dẫn sét, và mỗi tia lan của Ấn Lôi, kể cả do đồng đội dùng (chốt 19/12).

| | Tên | Hiệu ứng |
|---|---|---|
| **Chủ động khi đủ trống** | **Lôi Kiếp** [Thử 0.101.0] | Đủ 6 trống thì nút sáng; người chơi tự chọn lúc dùng, tiêu 6 trống và hết lượt. Sáu nhịp, mỗi nhịp đánh đồng thời toàn bộ địch trúng được; mỗi địch chịu tổng 2 × Công qua sáu nhịp, kể cả khi chỉ còn một địch. Tính Khiên, máu và phản ứng theo từng nhịp. Cấp một Ấn Lôi |
| **Chiêu 1** | **Kim Lôi Thần Khí** [Chốt tên 19/12, số Thử] | Chọn đồng minh → **Kim Lôi Giáp**: tạo Khiên; khi đồng minh bị đánh, sét phản vào kẻ tấn công. Chọn địch → **Kim Lôi Thương**: khi mục tiêu bị đánh, sét giáng thêm vào chính nó. Cả hai cho Lục Thiểm 1 trống mỗi lần kích |
| **Chiêu 2** | **Chưởng Tâm Lôi** [Thử 0.101.0] | Tiêu toàn bộ trống hiện có, tối thiểu 1, gây Công × số trống vào một đích. Không hồi chiêu. Dùng để dồn sát thương đơn mục tiêu |

**Kim Lôi Thần Khí · luật đã chốt:** trong lượt của bất kỳ đơn vị nào, Giáp và Thương mỗi hiệu ứng chỉ kích hoạt tối đa một lần (tính riêng, đặt lại khi sang lượt mới). Đoạt Mệnh hai nhát hay Lôi Kiếp sáu nhịp đều chỉ kích Thương một lần. Kẻ mang Thương đánh người có Giáp thì hai hiệu ứng cộng tối đa 2 trống. Bị Thôn Thiên nuốt thì Giáp và Thương kết thúc.

**Kim Lôi Thần Khí · thông số thử:** 2 trống ngay khi thi triển, hồi 2 lượt, hiệu lực đến hết lượt thứ hai tiếp theo của Lục Thiểm. Khiên bằng 20% máu tối đa trước thưởng tộc. Mỗi lần kích gây 50% Công. Hình ảnh: sét vàng kết thành giáp hoặc thương; mũi thương ghim trên mục tiêu, sáng lên mỗi lần dẫn sét.

Ở 7 Công, Lôi Kiếp gây 2 + 3 + 2 + 2 + 3 + 2 cho mỗi địch trung tính; trúng ba địch tổng 42, bằng Chưởng đầy trống.

[Mở] Hình ảnh và âm thanh Lôi Kiếp chủ động: đề xuất một tia sét lớn phân nhánh đến từng địch, sáu dấu trống trên nút tắt dần theo nhịp, nhấn tiếng sấm ở nhịp cuối, mỗi địch một số cộng dồn tách phần Khiên. Các hướng điều hướng Lôi Kiếp đã gác (Dẫn Lôi, Dẫn Lôi Châm) ở [lưu trữ](../luu-tru/THIET-KE-CU.md#lục-thiểm--các-hướng-lôi-kiếp-đã-gác).

## 6. 👹 Huyết Luyện / Rudhira · Quỷ tộc · đấu sĩ hai thế [Chốt bộ mới 16/12]

- **Tên Anh** Rudhira (tiếng Phạn रुधिर, "máu"; đọc "ru-đi-ra"). Gọi "dòng Huyết Quỷ", không gọi "tộc".
- **Hình tượng** [Chốt 14/12]: quỷ võ sư Tu La bốn tay; da đồng đỏ, sừng, tóc trắng búi cao, cởi trần, quần võ đen, đai đỏ sẫm, tay quấn băng thấm máu. Hai ảnh: thế thường (`art/huyetluyen.png`, khoanh tay khinh địch) và thế thủ (`art/huyetluyen_the.png`, hạ tấn); đổi ảnh khi đổi thế. Tránh giống Akuma: không tóc đỏ dựng, không võ phục đen, không chuỗi hạt, không chữ phát sáng.

| | Tên | Hiệu ứng |
|---|---|---|
| **Nội tại** | **Huyết Chiến / Blood War** | Hút máu 25% tổng máu địch thực mất do đòn trực tiếp (sau thưởng Quỷ là 30%, làm tròn xuống một lần). Khiên và sát thương dư không cho hút máu. **Vào trận ở thế Công** |
| **Chiêu 1** | **Huyết Quỷ Quyền Thức / Rudhira Fistwork** · đổi thế, không hồi chiêu | Mỗi lượt đổi thế 1 lần, **không mất lượt**. **Thế Công:** mọi đòn ×1,5; mỗi điểm sát thương gây ra sau Khiên tích 1 Chiến Ý. **Thế Thủ:** khiêu khích địch, **không được đánh thường**, dùng Giữ thế để qua lượt; mỗi điểm sát thương nhận vào, kể cả phần Khiên đỡ, tích 1 Chiến Ý. Không có phản đòn |
| **Chiêu 2** | **Toái Cốt / Bonebreaker** · hồi 3 | Tiêu hết Chiến Ý. Sát thương = 100% Công + 2 × Chiến Ý; thế Công nhân thêm 1,5. Luôn đánh một địch. Ở 15 điểm: thế Công 51, thế Thủ 34 khi không có hiệu ứng khác |

- **Chiến Ý** có trần 15, đầu run bằng 0, không tự giảm. Toái Cốt không tự tích Chiến Ý.
- **Hiển thị:** thanh Chiến Ý riêng trên máu, luôn hiện số; khi chọn mục tiêu, mũi tên chỉ số điểm dự kiến; đủ 15 thì sáng vàng.
- Toái Cốt là đòn đơn chủ động: Bảo Giám chia được, Ấn Lôi vẫn tạo sét lan. Sét lan không hồi máu hay tích Chiến Ý.
- Thế Thủ giữ Khiêu khích, vẫn hút máu bằng Toái Cốt. Đổi sang Công trước khi đấm tăng sát thương nhưng bỏ hở đồng đội.
- Lôi Giáp của Lục Thiểm vừa bảo vệ vừa giữ tốc độ tích Chiến Ý khi Thủ: đòn 12 bị Khiên đỡ 8 vẫn tích 12. Phản sét không cộng điểm. Thiêu Đốt cuối lượt vẫn tích nếu Khiên đỡ hết.
- [Mở] Câu giờ cuối trận ở thế Thủ: để nguyên, theo dõi khi chơi thử. Dự phòng: Chiến Ý thế Thủ chỉ tính máu thật mất (18/12).
