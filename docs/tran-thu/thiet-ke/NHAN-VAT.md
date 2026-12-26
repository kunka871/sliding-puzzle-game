# Nhân vật

Một phần của [thiết kế hiện hành](../DESIGN.md). Nhãn: **[Chốt]** · **[Thử]** · **[Mở]**. Chỉ số hiện hành của từng tướng nằm ở [Cân bằng](CAN-BANG.md#3-chỉ-số-hiện-hành). Bộ chiêu cũ đã thay (Hắc Hổ Blight, Lục Thiểm 14/12, Huyết Luyện 14/12) nằm ở [lưu trữ](../luu-tru/THIET-KE-CU.md).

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

## 4. 🐺 Vô Ảnh / Nihan · Yêu tộc · sát thủ [Chốt 15/12, ẩn thân có lựa chọn chốt 21/12, cài v1.2.0]

- **Tên Anh** Nihan (tiếng Ba Tư نهان, "ẩn giấu"; đọc "ni-han").
- **Hình tượng:** sói trắng dạng người đứng hai chân, lông trắng (tách khỏi Liệp Khuyển xám tro bốn chân). Ảnh tạm `art/voanh.png` (duyệt 15/12, sprite tách nền `games/tran-thu/voanh.png`).
- **Điểm yếu:** máu giấy dù là Yêu tộc. Máu thấp nhất đội, Công cao, nhanh nhất.
- Sát thủ trực diện; trong lúc hồi chiêu vẫn có lựa chọn nhờ ẩn thân.

| | Tên | Hiệu ứng |
|---|---|---|
| **Nội tại** | **Tập Kích / Ambush** | Hạ gục một địch thì **ẩn thân đến hết lượt kế** (không bị chọn cho đòn đơn, vẫn dính đòn đánh cả đội), lượt kế mọi nhát **chí mạng ×1,5**. Ra đòn tấn công thì hiện thân. Khi đang ẩn: **bỏ lượt để giữ ẩn và chí mạng thêm một lượt** (không giữ hai lần liền, cần còn đồng đội sống); **đánh thường gây sát thương thì giảm 1 lượt hồi** cho cả Sát Cơ và Đoạt Mệnh. Hết trận khi đang ẩn thì mang sang đầu trận sau |
| **Chiêu 1** | **Sát Cơ / Murder Mark** · hồi 3 | Không gây sát thương. Gây **Sơ Hở** đến hết lượt kế của Vô Ảnh: đòn của Vô Ảnh lên mục tiêu +50%. Vô Ảnh ẩn thân và chí mạng lượt kế như Tập Kích |
| **Chiêu 2** | **Đoạt Mệnh / Kill Secured** · hồi 3 | Chém 2 nhát, tổng 250% Công. Mục tiêu còn **dưới 10% máu** sau nhát chém thì bị **kết liễu**. Có chỉ báo ☠ trước khi đòn sẽ đưa mục tiêu xuống ngưỡng |

- **Chuỗi giết: cho phép.** Đòn chí mạng trong lượt ẩn mà giết thêm thì ẩn tiếp.
- **Sơ Hở đếm theo lượt Vô Ảnh**, lệch quy ước 21/12 ("đếm theo lượt quái") có chủ ý: đếm theo lượt quái thì Sơ Hở thường hết trước khi Vô Ảnh kịp ra tay. Bỏ lượt giữ ẩn thì Sơ Hở vẫn hết đúng hạn cũ. Chờ chủ dự án xác nhận.

## 5. ⚡ Lục Thiểm / Rokusen · Linh tộc, hệ Lôi · khắc chế đám đông [Bộ chiêu chốt 21/12, cài v1.2.0]

- **Tên** [Chốt 14–15/12]: 六閃, sáu tia chớp; Rokusen là cách đọc tiếng Nhật. Không nhắc Onimusha trong mô tả, quảng cáo.
- **Hình tượng** [Chốt 14/12]: Lôi Đồng, tiểu quỷ cỡ đứa trẻ, sừng nhỏ, tóc dựng như tia điện, ngồi xếp bằng trên mây giông; sau lưng vòng 6 trống taiko bay như hào quang; da xanh trắng phát sáng, mắt vàng điện.
- **Vai:** khắc chế đám đông; hai nửa công và thủ cân xứng. Mọi đòn mang hệ Lôi nên tạo Ấn Lôi cho đội.

**Trống (Lôi Trống).** Tối đa 6. Nhận 1 trống **sau mỗi hành động**, kể cả lượt tiêu trống; bỏ lượt không được. Thêm: đánh thường 1, Thần Khí 2, mỗi tia sét của Giáp, Thương hoặc Dấu Lôi 1, mỗi tia lan của Ấn Lôi 1 (kể cả đồng đội dùng). Bỏ "+1 trống đầu lượt".

| | Tên | Hiệu ứng |
|---|---|---|
| **Chủ động khi đủ trống** | **Lôi Kiếp** | Đủ 6 trống, tiêu hết. Sáu đợt sét lên mọi địch không bay, tổng 200% Công mỗi địch. Cấp một Ấn Lôi. Kích Kim Lôi Thương (một lần) nhưng **không kích Dấu Lôi** |
| **Chiêu 1** | **Kim Lôi Thần Khí** · hồi 2 | +2 trống. Lên đồng minh: **Kim Lôi Giáp**, Khiên 20% máu tối đa người đeo; bị đánh thì phản sét 50% Công của Lục Thiểm vào kẻ đánh; **quái coi sét phản là đòn của người đeo** (Trả Đũa, Báo Thù nhắm người đeo). Lên địch: **đánh 100% Công** rồi đặt **Kim Lôi Thương**; phe ta đánh trúng thì giật thêm sét 50%. Giáp hết khi vỡ hoặc sau 2 lượt người đeo; Thương hết sau 2 lượt của địch mang nó |
| **Chiêu 2** | **Khu Lôi Quyết** · tiêu 3 trống | Lên địch: 300% Công; nếu địch mang Thương của Lục Thiểm thì mọi địch khác (không bay) nhận **Dấu Lôi**: lần đầu phe ta đánh trúng, sét 50%, +1 trống, rồi mất. Lên đồng đội đang mang Giáp của Lục Thiểm: **cả đội nhận Kim Lôi Giáp** (20% máu tối đa từng người, 2 lượt người đeo), Giáp cũ được làm mới |

**Luật khóa:** Giáp phản sét tối đa một lần mỗi lượt hành động cho từng người đeo; Thương một lần mỗi lượt; Dấu Lôi một lần rồi mất. Đoạt Mệnh hai nhát hay Lôi Kiếp sáu đợt chỉ kích Thương một lần. Bị Thôn Thiên nuốt thì Giáp và Thương kết thúc. Dùng lại Thần Khí xóa Giáp và Thương cũ.

**Tiêu chí cân bằng:** [sổ việc Claude mục 2](../../VIEC-CLAUDE.md). Mỗi nước là lựa chọn chính ở ít nhất một tình huống.

[Mở] Hình ảnh và âm thanh Lôi Kiếp, Dấu Lôi, hiệu ứng lan dấu và lan Giáp (sổ Codex). Các hướng cũ đã gác (Chưởng Tâm Lôi, Dẫn Lôi, Dẫn Lôi Châm) ở [lưu trữ](../luu-tru/THIET-KE-CU.md).

## 6. 👹 Huyết Luyện / Rudhira · Quỷ tộc · đấu sĩ hai thế [Chốt bộ mới 16/12, hai thế đảo nhau chốt 21/12, cài v1.2.0]

- **Tên Anh** Rudhira (tiếng Phạn रुधिर, "máu"; đọc "ru-đi-ra"). Gọi "dòng Huyết Quỷ", không gọi "tộc".
- **Hình tượng** [Chốt 14/12]: quỷ võ sư Tu La bốn tay; da đồng đỏ, sừng, tóc trắng búi cao, cởi trần, quần võ đen, đai đỏ sẫm, tay quấn băng thấm máu. Hai ảnh: thế thường (`art/huyetluyen.png`, khoanh tay khinh địch) và thế thủ (`art/huyetluyen_the.png`, hạ tấn); đổi ảnh khi đổi thế. Tránh giống Akuma: không tóc đỏ dựng, không võ phục đen, không chuỗi hạt, không chữ phát sáng.

| | Tên | Hiệu ứng |
|---|---|---|
| **Nội tại** | **Huyết Chiến / Blood War** | Hút máu 25% máu địch thực mất (sau thưởng Quỷ 30%). **Thế Công hút bằng đánh thường, thế Thủ hút bằng Toái Cốt.** Vào trận ở thế Công |
| **Chiêu 1** | **Huyết Quỷ Quyền Thức / Rudhira Fistwork** · đổi thế | Mỗi lượt đổi thế 1 lần, **không mất lượt**. Bỏ nút Giữ thế |
| **Chiêu 2** | **Toái Cốt / Bonebreaker** · hồi 3 | Tiêu hết Chiến Ý. Sát thương = 100% Công + 2 × Chiến Ý. Thế Công +50%, không hút máu; thế Thủ hút máu |

| | Đánh thường | Toái Cốt | Tích Chiến Ý |
|---|---|---|---|
| **Thế Thủ** | 100%, **khiêu khích con bị đánh** đến hết lượt kế của con đó; không hút máu | Hút máu | Mỗi điểm sát thương nhận vào, kể cả Khiên đỡ |
| **Thế Công** | 150%, hút máu | +50%, không hút máu | Mỗi điểm sát thương đánh thường xuyên Khiên địch |

- Hút máu và bùng nổ **đảo nhau** giữa hai thế (chủ ý của chủ dự án).
- Thế Thủ **không còn khiêu khích toàn bộ**; nguồn khiêu khích toàn bộ duy nhất là Mãnh Sư Hộ Uyển.
- **Chiến Ý** trần 150, đầu run bằng 0, không tự giảm. Toái Cốt không tự tích Chiến Ý.
- Toái Cốt là đòn đơn chủ động: Bảo Giám chia được, Ấn Lôi vẫn tạo sét lan.
- [Mở] Câu giờ cuối trận ở thế Thủ: theo dõi khi chơi thử.

## 7. 👤 Quỷ Ảnh · bóng ký sinh [Cơ chế từ bàn giao của Codex, cài v1.4.0; số liệu Thử]

Chiếm một suất đội, có lượt riêng, **không có thân thể**: không bao giờ là mục tiêu, không có Máu và Công. Đội đủ người chỉ có hai thân thể. Bàn giao gốc: [asset/quy-anh](../asset/quy-anh/README.md). Riêng Như Ảnh đã đổi so với bàn giao, bản dưới đây là bản đúng.

- **Dạ Hành (nội tại):** bám một đồng minh (vật chủ) và mang hình người đó. Vật chủ gục thì tự chuyển sang người còn lại. Hết đồng minh thì thua.
  - Đổi vật chủ: người mới giảm 50% sát thương từ đòn đánh đến đầu lượt kế của bóng [Thử], không cộng dồn.
  - Còn một đồng minh: người đó luôn được giảm 50%. Người gục trong một đợt đánh lan không làm đồng đội được giảm ngay trong đợt đó.
  - Không giảm Thiêu Đốt, Nợ, Hắc Vụ và phần gánh của Đồng Sinh Giáp [Thử].
- **Đánh thường**, tùy người được chọn:
  - Vật chủ: đánh thường ngay lên đích được chọn (Bạch Dạ hồi máu được), vẫn giữ lượt của mình, không chạy đầu lượt hay cuối lượt.
  - Đồng minh khác: đổi vật chủ, hết lượt.
  - Địch: bóng của nó đánh chính nó bằng 100% Công hiện tại của nó, không mang hệ [Thử].
- **Như Ảnh** (hồi 3 lượt [Thử]): chiêu đơn mục tiêu kế tiếp của vật chủ đánh hai lần, trả chi phí và hồi chiêu một lần.
  - Được chọn hai đích khác nhau hoặc **cùng một đích** [chủ dự án đổi 26/12].
  - Cùng một đích: lần hai còn 50% [Thử, chờ chốt]. Đeo Nguyệt Hoa Bảo Giám thì lần hai luôn 50%, vì đòn nào cũng lan cả sân.
  - Dùng cho: Đánh thường, Huyết Quyền, Toái Cốt, Đoạt Mệnh, Sát Cơ (phải hai đích khác nhau), Khu Lôi Quyết lên địch. Chiêu khác thì Như Ảnh chờ tiếp.
- **Tuỳ Hình** (hồi 3 lượt [Thử]): chọn một địch, một chiêu của nó, thi triển ngay cho phe mình bằng Công của nó. Không đụng lượt, ý định hay hồi chiêu của nó. Hiệu ứng cho người ra chiêu thì vật chủ nhận.
  - Mượn được: Vỏ Sương, Đòn nặng, Phong Nhận, Địa chấn, hai chiêu của Địa Hỏa Long, Phong Nhận và Long Quyển Phong của Ma Vũ Điểu.
  - Không mượn được: Không Kích, Thôn Thiên Phệ Địa (cần thân thể). Quỷ Nha và Liệp Khuyển không có chiêu.
- **Tốc 8** [Thử]. Tộc Quỷ, chưa có tác dụng số.
- **Vào trận:** người chơi chọn vật chủ trước lượt đầu, mặc định là vật chủ trận trước. Lần chọn này không được giảm 50% [Thử].
- **Ô đồ:** xem [Vật phẩm](VAT-PHAM.md).

**Theo dõi khi chơi thử:** Như Ảnh cùng Toái Cốt đầy Chiến Ý; một đồng minh được giảm 50% mãi (dễ câu giờ); Tuỳ Hình ít việc ở trận quái thường.
