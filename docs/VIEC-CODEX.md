# Sổ việc giao Codex

Claude ghi việc vào đây khi bàn với chủ dự án. Khi đủ nhiều, chủ dự án bảo Codex: **"làm theo sổ việc của Claude"**. Codex đọc file này trên nhánh `main`, làm các mục có trạng thái **Giao**, rồi mở PR như thường lệ.

- Phân làn (chốt 20/12): Codex thiết kế giao diện, hình, âm thanh. **Code game do Claude viết.** Với việc giao diện, Codex giao bản thiết kế (ảnh mẫu, kích thước, màu, chữ, các trạng thái), Claude cài vào game.
- Trạng thái: **Gom** (đang ghi, chưa làm) · **Giao** (Codex làm được) · **Xong** (ghi link PR).
- Chưa rõ ý thì hỏi qua [phòng họp](PHONG-HOP.md), không tự đoán luật chơi.

## Không cản luồng việc của Claude (chốt 21/12)

Claude và chủ dự án đang làm song song (code game, bàn thiết kế, đo bot). Khi làm việc trong sổ này:

1. **Chỉ sửa file thuộc việc được giao.** Asset để ở file mới (ví dụ `games/tran-thu/icons/<tên>.png`), bản thiết kế giao diện để ở `docs/tran-thu/asset/`. Không ghi đè file asset game đang dùng, trừ khi mục việc ghi rõ.
2. **Không sửa** `games/tran-thu/index.html`, `game.conf`, `tests/`, `tools/`. Claude cài asset vào game.
3. **Không sửa** sổ chốt (`QUYET-DINH.md`), nhật ký (`NHAT-KY.md`), `VIEC-CLAUDE.md`, `thiet-ke/`, `nhap/`, `bao-cao/`. Các file này Claude ghi theo lời chủ dự án.
4. **Mỗi việc một nhánh `codex/<việc>` từ `main`, một PR riêng.** Không đẩy commit, không mở PR sửa thay lên nhánh `claude/*`. Kiểm chéo thì chỉ bình luận trên PR.
5. **Không tự đổi luật chơi hay con số.** Có ý khác về cơ chế thì ghi vào bình luận PR, gắn chữ "đề xuất", không gắn [Chốt].
6. **Tướng mới (như Bạch Dạ, [PR #34](https://github.com/kunka871/sliding-puzzle-game/pull/34)):** Codex viết hướng chung. Chi tiết và số do Claude bàn với chủ dự án trong `nhap/`. Trong lúc đang bàn, không sửa thêm PR đó; bàn xong Claude gộp vào thiết kế.
7. Ảnh AI chỉ đưa vào repo khi chủ dự án đã duyệt.
8. Làm xong một mục thì báo link PR trong bình luận; Claude đổi trạng thái trong sổ này.

## Danh sách

| # | Việc | Trạng thái | Ngày ghi |
|---|---|---|---|
| 1 | Hiện rõ mục tiêu thật của quái khi bị Khiêu khích kéo | Gom | 21/12 |
| 7 | Kiểm chéo v1.2.0 (bộ chiêu mới ba tướng) theo [báo cáo](https://github.com/kunka871/sliding-puzzle-game/blob/claude/bo-chieu-v1.2/docs/tran-thu/bao-cao/V1.2.0.md), bình luận vào [PR #31](https://github.com/kunka871/sliding-puzzle-game/pull/31) | **Giao** | 21/12 |
| 3 | Kiểm chéo v1.1.0 (thang ×10) | **Xong** · [review ở PR #19](https://github.com/kunka871/sliding-puzzle-game/pull/19), Claude đã xử lý trong PR #31 | 21/12 |
| 9 | **Hiệu ứng cho mọi sự kiện trong trận** (mục 2 phần dấu lan, Giáp lan gộp vào đây) | **Giao** | 21/12 |
| 2 | Lục Thiểm: biểu tượng Khu Lôi Quyết | **Xong** · [PR #39](https://github.com/kunka871/sliding-puzzle-game/pull/39), Claude đã lắp ở v1.3.1 | 21/12 |
| 4 | Biểu tượng Đánh thường dùng chung cho mọi tướng | **Xong** · [PR #36](https://github.com/kunka871/sliding-puzzle-game/pull/36), Claude đã lắp ở v1.3.1 | 21/12 |
| 5 | Huyết Luyện: hai biểu tượng cho nút đổi thế | **Giao** | 21/12 |
| 6 | Bảng mô tả khi giữ nút chiêu (bản tạm đã cài ở v1.2.0: thả tay vẫn mở, chạm ngoài đóng) | Gom | 21/12 |
| 8 | Bạch Dạ: hình nhân vật, ba biểu tượng chiêu, mẫu hiệu ứng tơ | **Xong** · [PR #43](https://github.com/kunka871/sliding-puzzle-game/pull/43), Claude đã lắp ở v1.3.0 ([PR #45](https://github.com/kunka871/sliding-puzzle-game/pull/45)) | 21/12 |

## Luật chung cho thanh chiêu (chốt 21/12)

Áp dụng cho mọi biểu tượng chiêu từ nay, cả tướng mới về sau.

1. **Nút chiêu chỉ có hình, không có chữ bên dưới.** Trên nút chỉ có biểu tượng và số lượt hồi (nếu đang hồi). Tên chiêu hiện ở dòng hướng dẫn phía trên khi người chơi chạm chọn chiêu. Mô tả đầy đủ hiện khi giữ nút khoảng 0,4 giây. Vì vậy **biểu tượng phải tự nói chiêu làm gì**, người chơi không đọc được tên.
2. **Đánh thường dùng một biểu tượng chung cho mọi tướng** (mục 4). Nhìn là biết "đánh một địch". Khác biệt riêng của từng tướng nằm trong mô tả khi giữ nút, không nằm trong hình.
3. **Mỗi chiêu riêng của tướng có biểu tượng riêng**, khác hẳn biểu tượng Đánh thường và các chiêu khác của chính tướng đó.
4. **Kỹ thuật:** PNG nền trong suốt, 160 × 160 px, hình tròn đặt giữa (như các file trong `games/tran-thu/icons/`). Phải đọc được khi thu nhỏ còn 44 px, kích thước nút nhỏ nhất trên màn 568 × 320. Giữ phong cách các biểu tượng hiện có: vẽ tay kiểu tranh, nền tối, ánh sáng theo hệ (Lôi màu vàng, Huyết màu đỏ).
5. **Vô Ảnh** giữ nguyên biểu tượng hiện tại (quyết định của chủ dự án).
6. Mọi chữ mô tả trong game do Claude viết theo kiểu **hai lớp** (chốt 21/12): dòng chính ngắn kèm số thực tế; thuật ngữ in đậm, định nghĩa một lần trong bảng thuật ngữ bên dưới. Thiết kế bảng giữ nút (mục 6) phải chứa được cả hai lớp.

### 1. Hiện rõ mục tiêu thật của quái khi bị Khiêu khích kéo

- **Vấn đề:** hiện chỉ có avatar nhỏ cho biết quái sắp đánh ai. Khi Huyết Luyện bật Khiêu khích, quái lẽ ra đánh Lục Thiểm sẽ quay sang đánh Huyết Luyện, nhưng người chơi không thấy rõ sự chuyển hướng này.
- **Đã cài ở v1.2.0 ([PR #31](https://github.com/kunka871/sliding-puzzle-game/pull/31)):** Khiêu khích của Huyết Luyện là **từng con** (đánh thường ở thế Thủ khiêu khích đúng con bị đánh, đến hết lượt kế của con đó). Hiện game chỉ ghi chữ "怒 Khiêu khích" trên thanh máu con bị kéo; cần biểu tượng cho biết con nào đang bị khiêu khích, bởi ai, và còn bao lâu. Mãnh Sư Hộ Uyển vẫn khiêu khích mọi địch.
- **Cần thể hiện:** quái **định** nhắm ai theo cách chọn mục tiêu của nó (Kết Liễu, Quấy Rối, Trả Đũa, Báo Thù…), và **thực tế** sẽ đánh ai vì Khiêu khích. Ví dụ: "định đánh Lục Thiểm → bị Huyết Luyện kéo".
- **Ràng buộc:** màn hình ngang nhỏ nhất 568×320; không che thanh máu; đọc được trong một liếc mắt.
- **Giao lại:** bản thiết kế cho cả hai trạng thái (bình thường và bị kéo), kèm ghi chú cho Claude cài.

### 2. Lục Thiểm: biểu tượng Khu Lôi Quyết, dấu lan, Giáp lan

**Biểu tượng Khu Lôi Quyết · Giao** (chốt 21/12)

- **Thay file** `games/tran-thu/icons/lucthiem_pl.png` (hình bàn tay xòe phóng sét, của chiêu cũ Chưởng Tâm Lôi).
- **Ý nghĩa chiêu:** "Quyết" là pháp quyết, tay kết ấn để ra lệnh. Lục Thiểm không đẩy sét ra mà **điều khiển sét đi đúng chỗ**: đánh mạnh một địch, hoặc lan dấu sét sang các địch khác, hoặc lan Giáp sét cho cả đội.
- **Hình:** một bàn tay kết ấn **kiếm chỉ**: ngón trỏ và ngón giữa duỗi thẳng sát nhau, ngón cái giữ hai ngón còn lại gập vào lòng bàn tay. Một **tia sét vàng chạy dọc theo hai ngón đang duỗi**, từ gốc ngón ra tới đầu ngón, rồi phóng thẳng ra khỏi đầu ngón theo một hướng rõ ràng (không tỏa tứ phía).
- **Phải khác:** biểu tượng Lôi Kiếp (sét từ trời đánh xuống), Kim Lôi Thần Khí (hình người khổng lồ bằng sét) và hình cũ (bàn tay xòe).
- **Màu và phong cách:** sét vàng trên nền tối như các biểu tượng Lục Thiểm khác.

**Dấu Lôi và Giáp lan · Gom** (chưa bàn hình cụ thể, chưa làm):

- **Đã cài ở v1.2.0:** Khu Lôi Quyết đánh con mang Thương thì mọi địch khác nhận **Dấu Lôi** (dùng một lần); dùng lên đồng đội mang Giáp thì cả đội nhận Kim Lôi Giáp. Hiện Dấu Lôi chỉ hiện chữ "ϟ Dấu" trên thanh máu, lúc lan chỉ có vòng sáng tạm.
- **Cần:** biểu tượng Dấu Lôi trên quái, phân biệt với Kim Lôi Thương; hiệu ứng lúc dấu lan và lúc Giáp lan.
- **Ràng buộc:** 568×320; không che thanh máu và biểu tượng mục tiêu của quái (mục 1).

### 4. Biểu tượng Đánh thường dùng chung cho mọi tướng · Giao

- **Thay:** `icons/lucthiem_atk.png` (dùi gõ trống), `icons/huyetluyen_atk.png` (nắm đấm quấn băng) và biểu tượng vẽ bằng nét của Vô Ảnh. Sau khi có hình mới, cả ba tướng và mọi tướng về sau dùng chung một file.
- **Ý nghĩa:** hành động cơ bản nhất, đánh một địch, không tốn gì, tướng nào cũng có. Người chưa chơi bao giờ nhìn vào phải hiểu ngay là "tấn công".
- **Yêu cầu:** trung tính, không gắn với tộc, hệ hay vũ khí riêng của tướng nào (không trống, không băng quấn tay, không dao găm). Không dùng màu vàng của Lôi hay đỏ của Huyết để khỏi lẫn với chiêu riêng.
- **Giao lại:** hai phương án để chủ dự án chọn, mỗi phương án kèm ảnh thu nhỏ 44 px đặt cạnh các biểu tượng hiện có.

### 5. Huyết Luyện: hai biểu tượng cho nút đổi thế · Giao

- **Nút này làm gì:** Huyết Luyện có hai thế. Nút "Huyết Quỷ Quyền Thức" đổi qua lại giữa hai thế, không mất lượt, mỗi lượt một lần.
  - **Thế Thủ:** đánh thường kéo con bị đánh phải đánh Huyết Luyện (khiêu khích), hứng đòn để tích Chiến Ý.
  - **Thế Công:** mọi đòn mạnh thêm 50%, đánh thường hút máu.
- **Hiện tại:** một hình duy nhất (hai cánh tay quấn băng bắt chéo, `icons/huyetluyen_bh.png`). Hình này chỉ gợi "thủ thế", không cho biết đây là nút đổi qua lại và bấm vào sẽ sang thế nào.
- **Cần:** **hai file**, nút hiện **hình của thế sắp chuyển sang**. Game tự đổi hình theo trạng thái.
  - `huyetluyen_bh_thu.png` · **Sang thế Thủ:** hai cánh tay quấn băng bắt chéo che trước ngực; sau lưng là hào quang đỏ thẫm hình chiếc khiên; khí thế đang gầm thét, gợi ý thách thức kẻ địch lao vào mình.
  - `huyetluyen_bh_cong.png` · **Sang thế Công:** một nắm đấm quấn băng lao thẳng về phía trước, máu bắn theo, có vệt tốc độ; gợi ý ra đòn mạnh và hút máu.
- **Phải khác:** biểu tượng Toái Cốt (nắm đấm làm vỡ xương) và Đánh thường chung (mục 4). Hai hình phải phân biệt được với nhau khi chỉ còn 44 px.

### 8. Bạch Dạ: hình nhân vật, ba biểu tượng chiêu, mẫu hiệu ứng tơ · Giao

Bộ chiêu: thiết kế của Codex ở [PR #34](https://github.com/kunka871/sliding-puzzle-game/pull/34), các điểm đã chốt chi tiết ở [nháp của Claude](https://github.com/kunka871/sliding-puzzle-game/blob/claude/bach-da-chot/docs/tran-thu/nhap/BACH-DA-CHOT.md). Tên "Huyết Ti" có thể đổi, nên **không đặt chữ trong hình**.

**Ý chung (chủ dự án duyệt 21/12)**
- "Bạch" là áo trắng bạc, "Dạ" là đêm: tông chủ đạo trắng, đen, chàm đêm. **Tơ đỏ tươi phát sáng là điểm nhấn duy nhất.**
- Gốc văn hóa: **sợi chỉ đỏ của Nguyệt Lão**, nhưng là một Nguyệt Lão tà: se duyên để điều khiển, không phải để kết đôi.
- Phải khác Huyết Luyện khi thu nhỏ: HL đỏ sẫm, to con, cơ bắp; BD mảnh khảnh, áo trắng, chỉ có tơ là đỏ.
- **Tơ luồn ra từ những chiếc nhẫn trên ngón tay**, không dùng thanh điều khiển rối, không vẽ con rối (người chơi dễ tưởng con rối là một đơn vị trên sân). Nguyên văn: "sợi chỉ nối từ bàn tay luôn. Có thể là tay đeo nhẫn và sợi chỉ từ đó mà luồn ra".

**Cần giao**
1. `games/tran-thu/bachda.png` · **Hình nhân vật:** nam, trang phục Trung Hoa cổ, vẻ ma mị. Một tay giơ lên, ngón xòe, đeo nhẫn; tơ đỏ từ các nhẫn chạy ra khỏi khung. Cùng kiểu với `voanh.png`, `rokusen.png`, `huyetluyen.png`: vẽ tay bán thực, toàn thân, nền trong suốt, cao 800 px.
2. Ba biểu tượng theo [luật chung thanh chiêu](#luật-chung-cho-thanh-chiêu-chốt-2112) (PNG 160 × 160, đọc được ở 44 px; Đánh thường dùng biểu tượng chung ở mục 4):
   - `icons/bachda_sd.png` · **Se Duyên (nội tại):** sợi chỉ đỏ thắt nút, nối hai đầu.
   - `icons/bachda_tt.png` · **Thao Túng:** bàn tay đeo nhẫn, tơ đỏ luồn từ nhẫn ra kéo giật một hình nhân. Không có thanh điều khiển.
   - `icons/bachda_thdm.png` · **Thiên Hạ Đồng Mệnh:** bàn tay xòe, tơ tỏa ra thành đóa sen máu.
3. `docs/tran-thu/asset/bach-da-hieu-ung.md` kèm ảnh mẫu cùng thư mục · **Hiệu ứng trên sân** (Claude vẽ bằng canvas theo mẫu này, nên ghi rõ mã màu, độ dày, độ sáng, tốc độ):
   - Tơ thường: đường đỏ mảnh, hơi lượn, nối hai đầu. Sợi cũ hơn (sẽ bị thay khi gắn sợi thứ ba) phải nhận ra được: mờ hơn hoặc đánh số.
   - Truyền qua tơ: hạt sáng chạy dọc sợi theo đúng chiều truyền. Đỏ là sát thương, một màu khác (ví dụ xanh ngọc) là hồi máu.
   - Liên kết của Thiên Hạ Đồng Mệnh (chỉ sống 1 lượt): khác tơ thường, ví dụ nét đứt hoặc mảnh hơn, để biết nó sắp tan.
   - Động tác Thao Túng: giật dây. Thiên Hạ Đồng Mệnh: tơ tỏa như sen máu.
   - Màn hình nhỏ nhất 568 × 320: tơ không che thanh máu và số hiển thị.

**Cách giao:** ảnh AI chỉ vào repo khi chủ dự án đã duyệt. Đưa bản mẫu để chủ dự án chọn trước, kèm prompt viết bằng tiếng Việt. Một nhánh `codex/bach-da-asset`, một PR riêng, không sửa PR #34 trong lúc đang bàn chi tiết.

### 9. Hiệu ứng cho mọi sự kiện trong trận · Giao

- **Vì sao:** chủ dự án chơi thử v1.3.0: "animation hơi cùi nên làm tôi nhìn ko được trực quan lắm" · "Khi LT làm nổ ấn lan sang địch thì ko có hiệu ứng nên ko để ý, nói chung phải có hiệu ứng cho tất cả, bảo con codex làm đi".
- **Nguyên tắc:** mỗi sự kiện làm đổi trạng thái trận (máu, khiên, hiệu ứng, thứ tự lượt) phải có hình riêng, nhìn là biết **ai làm gì lên ai**, không cần đọc chữ. Chữ nổi hiện tại giữ làm lớp phụ. Màn nhỏ nhất 568 × 320, không che thanh máu và biểu tượng mục tiêu của quái.
- **Thứ tự và nhịp do Claude lo:** các sự kiện nối nhau sẽ chạy lần lượt (đòn → số máu → hiệu ứng kéo theo). Codex ghi thời lượng đề xuất cho từng hiệu ứng (ms), Claude xếp chuỗi.
- **Cách giao:** như [`asset/bach-da-hieu-ung.md`](tran-thu/asset/bach-da-hieu-ung.md): mỗi hiệu ứng có mô tả hình, màu (mã hex), thời lượng, điểm bắt đầu và kết thúc (tay, đầu, chân, giữa thân), kèm ảnh mẫu. Có thể chia đợt, **làm đợt 1 trước**.

**Đợt 1a · Bạch Dạ: mọi tình huống của tơ, tơ rõ hơn** (chủ dự án: "Chốt tơ vĩnh viễn đi, nhân tiện ra lệnh codex làm asset rõ ràng các tình huống lên, tơ cũng rõ lên chút")

Tơ hiện vẽ theo [`asset/bach-da-hieu-ung.md`](tran-thu/asset/bach-da-hieu-ung.md) nhưng chủ dự án thấy chưa rõ. **Từ v1.3.1 tơ không tự hết hạn.**

| Tình huống | Luật | Cần thấy |
|---|---|---|
| Tơ đang nối | Tối đa 2 đầu (địch hoặc đồng minh), hai đầu nối nhau | Tơ **dày và sáng hơn**, đọc được ở 568 × 320 trên nền tối; nhìn là biết hai đầu nào nối nhau |
| Sợi cũ và sợi mới | Nối người thứ ba thì sợi cũ nhất mất | Phân biệt ngay sợi nào sẽ mất, không cần mở bảng |
| Gắn tơ (Se Duyên lên địch hoặc đồng minh) | Đòn hoặc hồi máu xong mới gắn | Tơ bay tới và thắt vào người |
| Nối lại người đang có tơ | Sợi đó thành sợi mới, sợi kia giữ nguyên | Không có gì mất; sợi đó sáng lên |
| Sợi thứ ba đẩy sợi cũ | Sợi cũ nhất mất | Sợi cũ đứt rõ ràng |
| Truyền 30% | Một đầu mất máu thật, đầu kia nhận 30%: địch chịu sát thương, đồng minh hồi | Từ đâu sang đâu, sát thương hay hồi, bao nhiêu |
| Khiên chặn | Đòn bị Khiên đỡ trọn thì không truyền | Thấy rõ là không truyền |
| Thao Túng · lúc dùng | Chọn địch mang tơ và đích mới; tiêu sợi tơ đó | Tơ của con đó bị dùng hết, con đó mang dấu "bị điều khiển" |
| Thao Túng · chờ tới lượt | Hành động kế của nó đổi sang đích mới | Nhìn sân là biết nó sẽ đánh ai thay vì ai |
| Thao Túng · lúc nó ra đòn | | Thấy đòn này do Bạch Dạ điều khiển |
| Miễn khống chế | Không Thao Túng được | Khác hẳn trạng thái bình thường |
| Thiên Hạ Đồng Mệnh | Liên kết thêm, mất vào đầu lượt kế của Bạch Dạ | Phân biệt với tơ gốc; thấy lúc nó mất |
| Tơ mất vì gục | Người mang gục hoặc Bạch Dạ gục | Tơ rơi hoặc đứt |

**Đợt 1b · lan và nổ (chủ dự án nêu trực tiếp)**

| Sự kiện | Hiện có | Cần thấy |
|---|---|---|
| Khu Lôi Quyết lan **Dấu Lôi** sang các địch khác | Vòng sáng tạm trên từng con | Sét chạy từ con mang Thương sang từng con, dấu đọng lại trên người |
| **Dấu Lôi** bị kích (đòn sau chạm con mang dấu) | Chữ "Dấu Lôi" + tia sét thường | Dấu vỡ ra thành tia sét, khác tia sét thường |
| **Ấn Lôi** nổ lan sang cả phe (25% sát thương) | Tia sét nhỏ + chữ ⚡ | Nổ ở con mang Ấn rồi lan, nhìn rõ con nào trúng |
| Kim Lôi Giáp lan cả đội | Vòng sáng tạm | Giáp sét phủ lên từng đồng đội |
| Nổ Ấn các hệ khác: Mộc (hút máu), Thủy (Chậm), Kim (Lộ sơ hở), Thổ (Khiên), Phong (Nhanh) | Chỉ chữ | Một hình riêng cho mỗi hệ, cùng khung với Ấn Lôi |
| Gắn Ấn lên địch (+Ấn) | Chỉ chữ | Ấn hiện trên người, đọc được hệ |

**Đợt 2 · trạng thái (hiện chỉ có chữ nổi)**

Choáng · Chậm · Nhanh · Lộ sơ hở · Khiên tăng · Khiên vỡ · Hồi máu · Chặn hồi máu · Bị khiêu khích (con nào, bởi ai) · Miễn khống chế · Ẩn mình, hiện hình, giữ tàng hình · Chí mạng · Kết liễu · Hồi chiêu −1 · Thêm lượt (Tiềm Long) · Sĩ khí · Phản đòn (sát thương dội lại).

**Đợt 3 · chiêu riêng còn thiếu**

Huyết Luyện: đổi thế (đang có trống đỏ), Toái Cốt, Đoạt Mệnh, Mãnh Sư khiêu khích cả bầy · Lục Thiểm: trống +1 · Quái: Hắc Vụ, Thị Huyết, Nuốt, Đồng Sinh (nợ máu, trả nợ, đứt liên kết) · Bạch Dạ: xem lại nhịp tơ sau khi chủ dự án chơi thêm.

### 6. Bảng mô tả khi giữ nút chiêu · Gom

- Đã có trong game (v1.2.0, PR #31): giữ nút chiêu khoảng 0,4 giây thì hiện bảng mô tả ở bên trái. Thả tay bảng **vẫn mở** để đọc và cuộn; chạm ra ngoài hoặc nút × thì đóng. Nội dung hai lớp: dòng chính, rồi bảng thuật ngữ (gạch đứt phân cách). Kiểu dáng tạm mượn bảng thông tin tướng. Chưa bàn thiết kế lại.
