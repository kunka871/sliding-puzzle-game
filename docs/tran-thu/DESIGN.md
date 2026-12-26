# Path of Infinity · Thiết kế hiện hành

**Nguồn chuẩn duy nhất.** File này và các file trong [thiet-ke/](thiet-ke/) mô tả game *đang là gì*. Mâu thuẫn với chỗ khác thì ở đây đúng. Cập nhật 20/12/2026, khớp bản chơi thử **v1.0.2 (65)**.

**Path of Infinity** là tên tạm, trước đây là Luân Hồi Đạo. Thư mục `games/tran-thu`, mã gói `vn.tranthu.game` (gói thử `vn.tranthu.game.mavu`) giữ nguyên để người chơi cập nhật đúng bản đã cài. Đang ở **giai đoạn 1** ([kế hoạch](KE-HOACH.md)).

**Nhãn dùng trong mọi file thiết kế:**
- **[Chốt]** chủ dự án đã chốt (ngày ghi kèm). Muốn đổi phải bàn lại.
- **[Thử]** đang có trong bản chơi thử, con số chờ đánh giá.
- **[Mở]** chưa quyết.

## Mục lục thiết kế

| File | Nội dung |
|---|---|
| [thiet-ke/HANH-TRINH.md](thiet-ke/HANH-TRINH.md) | Trải nghiệm từ run đầu đến run thứ 100, nhiệm vụ đội hình và mở khóa |
| [thiet-ke/CHIEN-DAU.md](thiet-ke/CHIEN-DAU.md) | Luật nền, dòng thời gian, công thức sát thương, trạng thái, Ấn hệ, quái chọn mục tiêu, giữa các trận, bỏ lượt, Dưỡng thương |
| [thiet-ke/NHAN-VAT.md](thiet-ke/NHAN-VAT.md) | Khung nhân vật, bốn tộc, đặt tên, Vô Ảnh, Lục Thiểm, Huyết Luyện |
| [thiet-ke/QUAI.md](thiet-ke/QUAI.md) | Nguyên tắc quái, lính và tinh anh chương 1, Địa Hỏa Long, Ma Vũ Điểu và trụ đá |
| [thiet-ke/VAT-PHAM.md](thiet-ke/VAT-PHAM.md) | Ba loại vật phẩm, luật ô đồ, rơi đồ, 6 trang bị chung, Hoán Cốt Đan, thuốc, Chiến Thư, trang bị kích hoạt, trang bị riêng |
| [thiet-ke/CAN-BANG.md](thiet-ke/CAN-BANG.md) | Nguyên lý cân bằng, ngân sách điểm, bảng chỉ số hiện hành, tăng trưởng theo tầng |
| [thiet-ke/GIAO-DIEN.md](thiet-ke/GIAO-DIEN.md) | Phong cách hình, trình bày trận, HUD, biểu tượng, âm thanh, màn hình ngoài trận |

GDD trình bày cho người đọc (Claude Doc): https://claude.ai/artifact/2xPKEhFwGxM6u7bKyBhFuw. **Có phần cũ đã lỗi thời**, luôn đối chiếu với file này.

## 1. Giá trị cốt lõi [Chốt 08–15/12]

- **Chiến đấu là trọng tâm** [Chốt 26/12]. Đường đi bổ trợ cách đánh. Tăng số lựa chọn có ý nghĩa trong từng tình huống, giảm số luật người chơi phải nhớ. Xem [hành trình người chơi](thiet-ke/HANH-TRINH.md).
- **Tổ hợp là cái hay.** Không run nào giống run nào, mỗi trận một điều kiện thắng, người chơi tự do sáng tạo lối đánh.
- **Random đầu vào, kết quả cố định.** Random quân, Ấn, địch, mục tiêu màn. Sát thương không trượt, không xúc xắc.
- **Không có gì đi kèm.** Ấn và đồ đều là phần thưởng ngẫu nhiên. Run không có Ấn vẫn phải thắng được.
- **Mảnh nào cũng phải tương tác với mảnh khác.** Mảnh chỉ cộng số mà không tác động gì thì loại.
- **Cơ chế quan trọng hơn con số; game là tổ hợp.** Cân bằng thì ưu tiên sửa cơ chế; chỉnh số chỉ để tinh chỉnh. Nhân vật gốc chừa chỗ cho Ấn và vật phẩm tạo tổ hợp.
- **Không đặt giới hạn cứng; để địch có cách phá.** Áp dụng cho khiên, choáng, tốc độ...
- **Cơ chế đơn giản thì mới mix dễ.** Mỗi chiêu ghép từ các mảnh đã chốt; mỗi nhân vật tối đa 1 cơ chế độc quyền.
- **Độ phức tạp do người chơi chọn.** Chơi đơn giản vẫn được; ai muốn thì đào sâu (tích tầng, canh nhịp, combo).
- **Ít chi phí:** dồn tài nguyên vào thứ tốn thời gian nhưng không tốn tiền (thiết kế, hệ thống, tổ hợp, câu chữ, quest).
- **Chiêu phải là thứ dùng có tính toán**, không phải cứ hồi xong là bấm.
- **Không đóng khung vai trò** (tank, sát thủ, hỗ trợ...). Vai trò do người chơi và build quyết định.
- Tôn trọng người chơi muốn chơi theo cách riêng dù thắng hay thua. Tránh một lối chơi luôn tối ưu.

## 2. Cấu trúc run

**Thiết kế đích** [Chốt 08–13/12]
- **Khởi đầu:** hiện 5 quân ngẫu nhiên, chọn 3. Đội 3 nhân vật mỗi trận.
- **Quân chết** mất luôn trong run. Hồi sinh chỉ qua phép hoặc phần thưởng. Tuyển được quân mới giữa run.
- **Bản đồ rẽ nhánh:** trận thường, trận khó, shop, hồi máu, sự kiện, trùm. Có vàng để mua ở shop.
- **Phần thưởng nhiều loại:** buff, giảm sức địch, hồi máu, hồi sinh, đồ, Ấn, quân mới.
- **Mỗi run chơi một Act**, lưu sau mỗi nút. Mỗi Act có bộ địch và trùm riêng. Qua Act mới, build lại từ đầu; chỉ số gốc giữ nguyên.
- **Sau khi thắng Act** [Chốt hướng 26/12] · Lưu dấu đội và bộ trang bị. Nhiệm vụ theo tổ hợp đội mở phần thưởng đặc biệt. Ưu tiên mở thêm cách chơi.
- **Viện trợ giữa các Act** [Mở, chưa cài] · Từ mốc 50% Act sau, mượn một tướng từ đội đã lưu để thay một tướng trong đúng một trận; tướng mượn gục vẫn còn nguyên trong bản lưu. Còn mở giới hạn số lần mượn, cách tính mốc 50% và phạm vi chọn đội cũ.

**Bản chơi thử hiện tại** [Thử v1.0.2]
- Đội cố định 3 tướng (chưa có màn chọn 5 lấy 3). Bản đồ 10 tầng sinh ngẫu nhiên, đi trái sang phải, mỗi tầng 2–3 nút nối rẽ nhánh không cắt chéo.
- Nút: **Trận thường** (3 trong 4 loại lính, không lặp), **Tinh anh** (1 tinh anh + 3 lính, từ tầng 2), **Nghỉ chân** (tướng còn sống hồi 40% máu tối đa, Quỷ +20%; tầng 9 luôn có ít nhất một), **Địa Hỏa Long** ở nhánh tầng 5, **Ma Vũ Điểu** ở tầng 10.
- Thắng trận được chọn 1 trong 2 vật phẩm. Đội giữ máu còn lại sau trận. Tướng gục rời đội đến hết run. Cả đội gục thì thua run. Tự lưu sau mỗi nút.
- Chưa có: vàng/shop, sự kiện, tuyển quân.

## 3. Câu chuyện [Chốt hướng 14/12]

- Có **cốt truyện đủ hay**: dễ hiểu, không xoắn não, nhưng bí ẩn khó đoán. Kể chủ yếu bằng chữ, hé lộ dần.
- **Tiền đề:** các nhân vật là **những kẻ lang thang vô định trong một thế giới nguy hiểm**. Tộc khác nhau, người lạ gặp trên đường, nhưng không có lựa chọn nào khác ngoài kết hợp để vượt qua. Giải thích tự nhiên vì sao đội hình ngẫu nhiên, người chết mất hẳn, người mới gia nhập dọc đường.
- **Không áp lực thời gian.** Động lực là tiến về phía trước để thoát khỏi tình cảnh mù mịt, không phải bị thứ gì đuổi.
- **Questline:** hoàn thành bằng một số tổ hợp đội nhất định và phá một số map cụ thể. Câu chuyện mở dần qua quest, đồng thời đẩy người chơi thử tổ hợp mới.
- **Câu chuyện phải có ý nghĩa, truyền tải một thông điệp.** Thông điệp chưa vội, để nảy ra tự nhiên (đã loại: duyên khởi, vô thường, thuận tự nhiên, phi lý; "dù mất mát vẫn bước tiếp").
- **Chương 1: vùng sương mù.** Sương tượng trưng cho sự bí ẩn; sinh vật trong sương để ngỏ nhiều cách giải thích. Vượt qua thì sương tan, lộ đường và một mảnh sự thật.
- Đã loại: hành trình hoá thân, tai ương lan tràn, vòng lặp, có thứ đuổi phía sau.
- [Mở] Vì sao họ lang thang, thế giới này là gì.

## 4. Còn mở (tổng hợp)

Mỗi mục có ghi chi tiết ở file chủ đề tương ứng. Các câu hỏi đang bàn ba bên nằm ở [sổ chốt](QUYET-DINH.md).

- Chuyển sang thang ×10 ([phương án](nhap/NHAN-10.md)); giá Tốc; bảng giá kỹ năng ([Cân bằng](thiet-ke/CAN-BANG.md)).
- Nhân vật thứ tư trở đi; lên cấp (đề xuất 3 cấp, mỗi cấp chọn 1 trong 2 nâng cấp); con đường phát triển của từng tộc.
- Vòng phần thưởng đầy đủ, vàng, cửa hàng, sự kiện, tuyển quân; đồ đặc biệt của Vô Ảnh ([Vật phẩm](thiet-ke/VAT-PHAM.md)).
- Tinh anh thứ ba, miniboss và boss còn lại của chương 1 ([Quái](thiet-ke/QUAI.md)).
- Bảng trọng số hành vi quái ([Chiến đấu](thiet-ke/CHIEN-DAU.md)).
- Nhạc nền; đợt vẽ lại đồng bộ ([Giao diện](thiet-ke/GIAO-DIEN.md)).
