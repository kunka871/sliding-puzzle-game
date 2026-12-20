# Vật phẩm

Một phần của [thiết kế hiện hành](../DESIGN.md). Nhãn: **[Chốt]** · **[Thử]** · **[Mở]**. Lời dẫn từng món (bản nháp chờ duyệt) ở [nhap/MO-TA-TRANG-BI.md](../nhap/MO-TA-TRANG-BI.md). Bản ghi gốc buổi thiết kế 18/12 và bản mẫu giao diện Hành trang ở [lưu trữ](../luu-tru/). Mã trong game: `games/tran-thu/gear/` và `index.html`.

Game hiện có 15 món (0.103.0): 6 trang bị chung, Hoán Cốt Đan, 4 trang bị riêng, 3 trang bị kích hoạt và Sinh Tử Chiến Thư. Con số trong file này theo thang số nhỏ hiện hành; thang ×10 [Mở].

## 1. Ba loại vật phẩm [Chốt 18/12]

1. **Đặc biệt:** riêng cho từng tướng, 2–3 món mỗi tướng.
2. **Phụ trợ:** tiêu hao (thuốc, đan, thư, bùa…).
3. **Trang bị:** gắn lên người. Ưu tiên đa dạng cơ chế chiến đấu; tăng chỉ số thuần rất ít hoặc không có.

Đồ có nội tại thiên về cơ chế hơn chỉ số, mỗi run build lại từ đầu. Khi đánh giá sức mạnh, xét cả khả năng ghép đủ bộ trong một run ngẫu nhiên; có thể giữ tổ hợp rất mạnh nếu hiếm gặp.

## 2. Luật ô đồ (Hành trang) [Chốt 18/12, cài 0.100.0]

- Mỗi tướng **3 ô dùng chung**, đeo món gì cũng được. Tinh thần: tổ hợp càng dị càng hay.
- Nhặt được thì chọn người đeo ngay; tướng đủ 3 ô được thay 1 món, món bị thay vào túi chung. Không đeo thì món mới vào túi.
- Mọi tháo, đổi, chuyển khác phải đợi **Nghỉ chân**. Trong trận khoá đồ (chạm tướng rồi mở Đồ để xem).
- Tướng gục thì mất đồ đang đeo.
- Rơi trùng thoải mái, cả đội đeo cùng loại được, nhưng **một tướng không đeo 2 món giống nhau**.

## 3. Cách trình bày [Chốt 19/12]

Tên và loại trang bị → một dòng dẫn mang màu sắc thần bí → mô tả rõ tác dụng và cái giá. Với trang bị kích hoạt, mô tả trực tiếp cách dùng, không đặt tên riêng cho thao tác kích hoạt.

## 4. Rơi đồ [Thử v1.0.1]

- Mỗi trận thắng trước tầng cuối cho **hai món khác nhau, chọn 1**. Chạm để so sánh, xác nhận để mở Hành trang hoặc cất vào túi. Lưu cặp đề nghị trước khi chọn; tải lại giữ nguyên cặp và chỉ nhận một món.
- Cả hai món vừa xuất hiện nghỉ một lần thưởng kế tiếp. Đồ đã có (túi hoặc đang đeo) trọng số 1, đồ chưa có trọng số 4. Đồ riêng loại khỏi danh sách nếu đã có hoặc chủ nhân gục.
- Hoán Cốt Đan có 8% cơ hội xuất hiện trong cặp khi đủ điều kiện; bỏ qua vẫn có thể gặp lại; đã nhận thì không xuất hiện lại trong run.
- [Mở] Vòng phần thưởng đầy đủ, vàng và cửa hàng.

## 5. Trang bị chung [Chốt 18/12, chỉnh 19/12, cài 0.100.0]

### Huyết Cổ (血蠱) · Crimson Gu
- Hình ảnh: cổ trùng đỏ thẫm quấn cổ tay, cắn vào mạch, hút máu chủ mà ban sức chiến đấu.
- **+50% hút máu, −30% máu tối đa.** Cộng với hút máu sẵn có (Huyết Chiến) trước thưởng tộc, làm tròn xuống một lần theo lượng máu mất của cả đợt.
- Đeo vào: giữ máu hiện tại, chỉ cắt phần vượt trần mới. Tháo ra: trần trở lại, không hồi máu.

### Mãnh Sư Hộ Uyển (猛獅護腕) · Fierce Lion Bracer (tên Anh tạm)
- Hình ảnh: hộ uyển đồng, mặt sư tử chạm nổi thấp sát thân, miệng khắc lõm, há miệng gầm khi kích hoạt.
- Tổng sát thương người đeo gây ra trong lượt của mình **trên 12** (mọi đích, tính cả phần Khiên địch đỡ; không tính trụ đá và sát thương dư) → cuối lượt nhận **6 Khiên** (cộng dồn, tồn tại tới khi vỡ) và **bị Khiêu khích** tới đầu lượt kế. Đúng 12 chưa kích hoạt.
- Khiên đi qua thưởng tộc như mọi Khiên: Huyết Luyện nhận 7 (chốt 19/12). Tàng hình ưu tiên hơn Khiêu khích.
- [Mở] Khiêu khích có vô tình thành buff cho Huyết Luyện không (vừa giữ thế Thủ, vừa tích Chiến Ý từ Khiên).

### Nguyệt Hoa Bảo Giám (月華寶鑑) · Moonlit Mirror
- Đòn đơn mục tiêu do người đeo chủ động chọn (đánh thường, Đoạt Mệnh, Chưởng Tâm Lôi, Toái Cốt ở mọi mức Chiến Ý) **được chia đều cho mọi địch chọn được**, tổng giảm 20%.
- **Chỉ có 1 địch chọn được thì không chia, không giảm** (chốt 19/12).
- Ấn và Sơ Hở chỉ áp lên đích chính. Mỗi đích xét kết liễu riêng. Không lan sang trụ đá. Tia nảy, phản đòn, Lôi Kiếp giữ luật riêng.
- Đoạt Mệnh dừng nếu đích chính gục; còn sống thì tính lại số địch cho nhát sau. Cách chia phần lẻ: xem [Chiến đấu](CHIEN-DAU.md#2-công-thức-sát-thương-và-làm-tròn-v100-thử).

### Tiềm Long Giới Chỉ (潛龍戒指) · Sleeping Dragon Ring
- Hình ảnh: nhẫn có con rồng cuộn quanh vòng, mắt nhắm; mở mắt khi được lượt thêm. Nguồn: "Tiềm long vật dụng" (Kinh Dịch).
- **Hạ gục địch trong lượt của mình → được thêm 1 lượt ngay.** Chỉ 1 lượt thêm, không nối: lượt thêm có hạ địch cũng không sinh lượt nữa (chốt 19/12). Hạ gục bằng phản ứng ngoài lượt không tính.
- **Cái giá:** Tốc người đeo luôn bằng Tốc thấp nhất trong các đơn vị còn sống **không đeo nhẫn** của cả hai phe, trừ 0,5. Mọi người đeo nhẫn cùng lấy mốc này. Tính lại mỗi khi danh sách đơn vị đổi. Mọi hiệu ứng cộng/trừ Tốc lên người đeo vô tác dụng.
- Ví dụ: đơn vị chậm nhất ngoài nhóm nhẫn có Tốc 3 thì hai tướng đeo nhẫn đều 2,5; đơn vị đó gục và mốc mới là 5 thì cả hai thành 4,5.
- Tổ hợp đã biết: đeo nhẫn rồi dùng Hoán Cốt Đan đổi hết Tốc sang chỉ số khác. Giữ, theo dõi.

### Huyết Khế (血契)
- Hình ảnh: cuộn huyết thư, khế ước ký với quỷ cổ đại.
- **Máu ≤ 50% máu tối đa → +2 Tốc và +2 Công** (thiết kế 18/12 là +30% Công; v1.0.0 đổi sang +2 Công cộng thẳng [Thử]).
- Không có cái giá thêm: giá là một ô đồ và phải giữ máu thấp cả run (hút máu, thuốc hồi chống lại món này).
- Tốc mới áp từ lần xếp lượt kế, không giật lượt đang chờ. Đeo chung Tiềm Long Giới Chỉ thì phần +Tốc vô tác dụng.

### Đồng Sinh Giáp (同生甲)
- Hình ảnh: giáp sống, phập phồng như đang thở, nhiều sợi tơ máu bủa vây; trong trận các sợi tơ nối sang đồng đội gánh đòn.
- Khi đeo chọn 1 đồng đội (đổi người ở Nghỉ chân).
- **Một chiều, người đeo hưởng lợi:** người đeo bị đánh → người đeo nhận 50%, đồng đội được chọn nhận 50%.
- **1 trong 2 gục → người còn lại mất máu bằng 50% máu tối đa của chính mình.**
- Chi tiết đang thử: người đeo chịu phần lẻ; người gánh trừ Khiên trước và tích Chiến Ý thế Thủ như bị đánh thật. Phần chuyển không kích chia tiếp hay phản đòn. Chốt các đích của đòn diện rộng trước khi chuyển. Đứt liên kết trừ thẳng máu, làm tròn lên, một lần cho mỗi cặp kể cả nối ngược. Không chuyển sát thương Thiêu Đốt. Cả đội cùng gục với địch thì tính thua. Tướng đi Dưỡng thương thì liên kết tạm ngừng.

## 6. Phụ trợ

### Hoán Cốt Đan (換骨丹) · Marrowshift Pill [Chốt 18/12]
- Nguồn: "thoát thai hoán cốt".
- Phụ trợ hiếm, **không chiếm ô đồ**. Mỗi run chỉ 1 viên.
- Nhặt được: chọn nuốt ngay hoặc cất túi. Chỉ dùng ngoài trận.
- Dùng: menu chọn tướng, chỉ số giảm, chỉ số tăng (Máu / Công / Tốc), ngang giá theo bảng điểm (Máu 1, Công 7, Tốc 5 điểm, trước thưởng tộc). Đổi theo bội 10 điểm nếu có Tốc, 7 điểm giữa Công và Máu.
- Viên mất sau khi dùng; **đổi vĩnh viễn, không đảo ngược**. Giữ sàn gốc 10 Máu, 2 Công, 2 Tốc; Tốc giữ bước 2 và chẵn lẻ. Hiển thị chỉ số sau quy đổi.

### Thuốc hồi máu [Thử 0.96]
- Chỉ tướng đang đến lượt tự uống; uống kết thúc lượt, không tiêu Ấn. Không uống được khi đầy máu, bị Thối Rữa hoặc đã gục.
- **2 bình chung cho cả run.** Mỗi bình hồi 40% máu tối đa làm tròn lên rồi tính thưởng tộc, tối đa bằng phần còn thiếu (Vô Ảnh 8, Lục Thiểm 10, Huyết Luyện 19). Không bổ sung khi Nghỉ chân.
- Nút bình nằm dưới Mục tiêu. Thắng trận thì số còn lại chuyển sang trận sau; đánh lại khôi phục số đầu trận.

### Bom Khói [Thử 0.96, mặc định tắt]
- Bật trong Cài đặt → Thử nghiệm. Một quả mỗi run, tốn một lượt để ném. Giảm 50% sát thương trực tiếp cả đội phải chịu trong lượt kế của phe địch (làm tròn xuống từng nhát, tối thiểu 1, tính trước Khiên). Không giảm Thiêu Đốt và Bùng Cháy.
- [Mở] Hướng vật phẩm hỗ trợ chủ động, chưa chốt món cụ thể.

### Sinh Tử Chiến Thư [Chốt luật 19/12, thưởng Thử 0.103.0]
- Vật phẩm tiêu hao, cất trong túi, không chiếm ô. Ngay trước trận được chọn cử một tướng ra **quyết đấu** hoặc giữ thư. Có thể khiêu chiến cả miniboss và boss.
- Địch chọn kín trước theo ước lượng số đòn và thời gian hạ từng thành viên đối phương. Xác nhận mới trừ một thư; đánh lại hoặc tải lại giữ cặp cũ. Mỗi cuộc quyết đấu dùng hết một thư, dù thắng hay thua.
- Tốc cao đi trước, hòa Tốc ưu tiên người chơi. Tướng ngoài cuộc tạm dừng. Khi một đấu sĩ gục, khôi phục đội, giữ máu, hồi chiêu và hiệu ứng còn lại.
- Người thắng và đồng đội còn sống nhận **Sĩ khí +1 Công** đến hết trận. Cùng gục thì không có Sĩ khí. Đội hết người vẫn thua.
- Các ý tưởng vật phẩm khiêu chiến khác ở [nhap/VAT-PHAM-KHIEU-CHIEN.md](../nhap/VAT-PHAM-KHIEU-CHIEN.md).

## 7. Trang bị kích hoạt [Thử 0.103.0]

Trong lượt của tướng đeo, chạm nút **Đồ** dưới bình thuốc (hiện số nợ khi có nợ). Hồi của trang bị tính theo lượt người dùng và lưu qua trận như kỹ năng. Khi tháo hoặc chuyển đồ, hồi chiêu và nợ của tướng cũ vẫn theo người đó.

### Nghịch Lưu Sa Lậu
- Miễn lượt, chọn kỹ năng bản thân đang hồi N lượt: kỹ năng sẵn sàng ngay, Sa Lậu hồi N lượt. Lần tiếp theo dùng đúng kỹ năng đó, cộng thêm một lần nửa N (làm tròn lên) vào hồi chiêu. Ví dụ lấy 3 lượt của Đoạt Mệnh, lần tới hồi 5. Chưa dùng thì khoản phải trả giữ sang trận sau.

### Sinh Mệnh Đăng (生命燈)
- Ngọn đèn cháy bằng chính sinh mệnh người đeo (thay tên Hoãn Tử Đăng).
- Sau Khiên, **hoãn nửa sát thương** mỗi lần nhận, phần lẻ chịu ngay. Trả nợ bằng máu cuối lượt kế của người đeo, bỏ qua Khiên. Nợ phát sinh trong lượt của mình dời tới lượt sau. Nợ chưa trả theo tướng qua trận.
- Khi có nợ, có thể Bỏ lượt, Giữ thế hoặc nhường bằng Lệnh và chọn **đốt đèn**: trần máu giảm 10% trần đầu trận (làm tròn lên), xóa nợ hiện tại. Không đốt được nếu trần sẽ xuống dưới 1. Được đốt nhiều lần. Hết trận trả lại trần nhưng không hồi máu. Đứt Đồng Sinh là mất máu trực tiếp.

### Tiên Phong Lệnh (先鋒令) [Chốt thứ tự 19/12, hồi chiêu tạm chốt]
- Hình tượng lệnh bài cổ có hoa văn chạm khắc (thay tên Nhượng Tiên Phù).
- A dùng Lệnh cho B. A tính là Bỏ lượt (hiệu ứng cuối lượt, hồi chiêu, xếp lượt kế như thường). **Lượt đang chờ của B lên đầu thanh lượt**; B hành động ngay rồi xếp lượt kế theo Tốc tính từ thời điểm vừa hành động; mốc chờ cũ của B bị xóa. Thời điểm của các đơn vị khác giữ nguyên.
- Ví dụ: A dùng Lệnh ở mốc 0, địch chờ mốc 3, B mốc 5, C mốc 8. Chu kỳ B là 10 thì B đánh ở mốc 0 rồi chờ đến mốc 10; địch và C vẫn 3 và 8.
- **Hồi chiêu:** lần đầu trong trận hồi 2 lượt của người đeo, mỗi lần tiếp tăng 2 (2, 4, 6…). Sang trận mới, số lần dùng về 0, thời gian hồi còn lại giữ nguyên. Hai người đeo có thể cùng hỗ trợ một chủ lực. Khi chỉ còn một tướng thì không dùng được.
- Cần thử: tần suất dùng ngay đầu trận, hai tướng thay phiên dùng cho cùng chủ lực, tương tác với nợ Sinh Mệnh Đăng, lượt thêm Tiềm Long và nhường tiếp trong lượt vừa nhận.

## 8. Trang bị riêng [Thử 0.101.0]

### Huyết Luyện

**Huyết Quỷ Chiến Khôi** — Hồi phục dư biến thành Khiên, giữ qua trận sau.
- Mỗi điểm hồi hợp lệ vượt trần máu đổi thành một điểm Khiên riêng; tối đa bằng 100% máu tối đa hiện tại (từ 0.101.1, trần này chỉ cho Chiến Khôi). Tính thưởng Quỷ một lần khi hồi. Hồi bị chặn không sinh Khiên. Cắt phần vượt trần khi nạp bản lưu cũ hoặc giảm máu tối đa ngoài trận.
- Ví dụ: đầy 40 máu, Toái Cốt khiến địch mất 51 tạo 15 Khiên; đeo thêm Cổ Thư tạo 30; đeo thêm Huyết Cổ thì trần còn 28.

**Huyết Quỷ Cổ Thư (血鬼古書)** — Bỏ thế Thủ, gấp đôi hút máu cơ bản.
- Giữ thế Công và quy tắc tích Chiến Ý khi tấn công. Hút máu cơ bản 25% → 50% trước thưởng tộc (Huyết Cổ cộng riêng 50 điểm phần trăm).
- Thay nút đổi thế bằng **Huyết Quyền** (tên tạm): đòn 200% Công, chỉ sáng nếu hành động ngay trước đó là đánh thường, tốn một lượt, không tự lặp, không giữ qua trận.
- Ví dụ: đánh thường gây 6 rồi Huyết Quyền gây 12, đủ 15 Chiến Ý sau hai lượt. Mãnh Sư cần trên 12 nên đòn 12 chưa kích Khiêu khích. Theo dõi người chơi có lặp chuỗi này hay chịu đổi nhịp dùng Toái Cốt sớm.
- Lời dẫn: niềm tin của Quỷ tộc thượng cổ rằng muốn sống lâu hơn phải đoạt lấy sinh mệnh kẻ khác.

[Mở] Ứng viên khác bàn 18/12: Truyền Huyết (hút máu dư truyền sang đồng đội thấp máu nhất), Song Thế (đổi thế để lại dư chấn), Toái Giáp (Toái Cốt phá sạch Khiên trước khi đánh), nâng trần Chiến Ý lên 25.

### Lục Thiểm

**Âm Dương Lôi Hoàn** — Dùng đồng thời Kim Lôi Giáp và Kim Lôi Thương để tích trống nhanh hơn, đổi lại Khiên hao nhanh hơn.
- Mỗi lần Thương kích hoạt hao 25% lượng Khiên ban đầu của Giáp (làm tròn lên từng lần). Giáp vỡ thì cả hai hiệu ứng kết thúc. Địch mang Thương gục thì đồng minh giữ phần Khiên còn lại. Giáp vàng chịu đòn trước các Khiên khác.
- Ví dụ: 80 Khiên ban đầu, hai lần Thương ở hai lượt khác nhau tiêu 40.

**Lôi Thú Di Cổ** — Thay Chưởng Tâm Lôi bằng **Thú Hồn Thức Tỉnh**.
- Đủ 6 trống: chọn một **Con Mồi** và hóa thú ngay trong lượt (không giáng sét lúc biến hình). Mỗi trống đáng lẽ nhận được đổi thành tiêu 1 trống, gây 150% Công vào Con Mồi. Giữ quyền chọn mục tiêu của đòn thường; chỉ sét của thú khóa đích. Tia này không tự kích Thương, tích trống hay Ấn.
- Mỗi tia lan của Ấn Lôi do đồng đội dùng cũng tiêu một trống để giật Con Mồi ngay. Tia đầu lượt tính vào Mãnh Sư và Tiềm Long. Khi đánh thường hoặc sét Giáp, Thương hạ Con Mồi, trống từ đòn đó được tích ở dạng người.
- Khóa Lôi Kiếp trong dạng thú. Hết trống hoặc Con Mồi gục thì hoàn hình; giữ trống dư, không chuyển mục tiêu. Tránh tiêu trống khi chim đang bay. Qua trận giữ số trống, xóa mục tiêu. Chân thân dùng `loithu.webp`.
- Chủ ý cho tổng sát thương cao hơn dạng thường: mỗi tia 11 vào địch trung tính, tối đa 66 qua sáu lần, chưa tính đòn đánh kèm.

Cài đặt có ô **Thử trang bị riêng**: Lục Thiểm đi trước với 6 trống, cả hai tướng đeo sẵn đồ riêng; trận không ghi vào run.

[Mở] Đồ đặc biệt của Vô Ảnh. Các hướng tạm gác (Lôi Hổ Phù, Dẫn Lôi Châm, Quy Nhất Châu) ở [lưu trữ](../luu-tru/THIET-KE-CU.md#vật-phẩm--các-hướng-đã-gác) và [Bãi đỗ](../BAI-DO.md).

## 9. Đã bỏ

- 6 món trang bị đổi chỉ số cố định (Hoán Cốt Đan thay thế).
- Đẩy lùi địch trên timeline, Thế Mạng, Tử Bạo, Phản Kích (18/12).
- Đồng Quy Ấn bản cũ, Đoạt Hồn Linh (19/12, xem [nhap/VAT-PHAM-KHIEU-CHIEN.md](../nhap/VAT-PHAM-KHIEU-CHIEN.md)).
