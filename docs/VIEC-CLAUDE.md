# Sổ việc của Claude

Việc đã chốt nhưng chưa cài vào game. Claude làm theo thứ tự, xong thì ghi phiên bản và chuyển sang **Xong**. Báo cáo v1.2.0: [bao-cao/V1.2.0.md](tran-thu/bao-cao/V1.2.0.md). Việc giao Codex nằm ở [sổ việc Codex](VIEC-CODEX.md).

| # | Việc | Trạng thái | Chốt ngày |
|---|---|---|---|
| 1 | Vô Ảnh: tàng hình có lựa chọn | Xong v1.2.0, chờ Codex kiểm | 21/12 |
| 2 | Lục Thiểm: Khu Lôi Quyết, trống theo hành động | Xong v1.2.0, chờ Codex kiểm | 21/12 |
| 3 | Huyết Luyện: khiêu khích có chọn lọc, hai thế đảo nhau | Xong v1.2.0, chờ Codex kiểm | 21/12 |
| 4 | Giữ nút chiêu để xem mô tả đầy đủ | Xong v1.2.0, chờ Codex kiểm | 21/12 |
| 5 | Thanh chiêu chỉ có hình; viết lại mọi mô tả chiêu theo chuẩn mới | Xong v1.2.0, chờ Codex kiểm | 21/12 |
| 6 | Ấn nguyên tố làm lại: tích bằng bình sát thương theo hệ, hệ đến từ vật phẩm, vật phẩm chuyển sát thương thành nguyên tố, quái kháng vật lý hoặc nguyên tố ~25%. [Nháp](tran-thu/nhap/AN-NGUYEN-TO.md) | **Làm sau** (chủ dự án dặn đừng quên) | 21/12 |

### 1. Vô Ảnh: tàng hình có lựa chọn

Mục tiêu: mỗi lượt đang hồi chiêu, VA có từ hai lựa chọn trở lên. Không thêm chiêu mới.

- **Bỏ lượt khi đang tàng hình** thì giữ tàng hình sang lượt kế. Tối đa 1 lần liền; lượt sau phải ra tay. Không dùng được khi VA là tướng duy nhất còn sống. Chí mạng của lượt kế **vẫn giữ** sang lượt ra tay.
- **Đánh thường gây sát thương khi đang tàng hình** thì giảm 1 lượt hồi cho cả Sát Cơ và Đoạt Mệnh.
- Mọi đòn gây sát thương vẫn làm lộ tàng hình như hiện nay.
- Sơ Hở đếm theo lượt của **quái bị Sơ Hở** (quy ước lượt 21/12).
- Sau khi cài: đo lại bằng `tools/budget/search`, mục tiêu giá trị bộ chiêu VA gần LT (~75 điểm). Lệch thì chỉnh mức giảm hồi chiêu, không đổi cơ chế.

### 2. Lục Thiểm: Khu Lôi Quyết, trống theo hành động

Bản chốt cuối ngày 21/12, thay bản "dựng, lan, nổ" cùng ngày. Mục tiêu: LT khắc chế đám đông, hai nửa công và thủ cân xứng, mỗi nước là nước đúng ở một tình huống hợp lý.

1. **Lôi Kiếp** giữ nguyên (6 trống, 2 × Công lên mỗi địch, nhận 1 Ấn Lôi). Không kích nổ dấu.
2. **Kim Lôi Thần Khí** giữ như cũ (Giáp hoặc Thương, +2 trống, hồi 2 lượt). Thêm: **dùng lên địch gây 100% sát thương cơ bản** rồi đặt Thương; đòn này không kích Thương vừa đặt.
3. **Chưởng Tâm Lôi đổi tên thành Khu Lôi Quyết**, tiêu **cố định 3 trống**:
   - Đánh địch không mang Thương: một đòn đơn, Công × 3.
   - Đánh địch mang Thương: đòn như trên, và mọi địch khác nhận **dấu dùng một lần** (kích sét 1 lần khi trúng đòn phe mình rồi mất).
   - Dùng lên đồng đội mang Giáp: cả đội nhận Giáp bằng **20% máu tối đa của chính người nhận**, tồn tại 2 lượt người đeo, phản sét như Giáp gốc.
4. **Trống:** bỏ "+1 trống đầu lượt", thay bằng **+1 trống cho mỗi hành động** của LT, kể cả lượt tiêu trống. Bỏ lượt (chờ) không được trống. Các nguồn trống khác giữ nguyên (đánh thường, Thần Khí, giật sét, Ấn Lôi).
5. Sét phản từ Kim Lôi Giáp tính cho **người đeo** (Trả Đũa, Báo Thù nhắm người đeo).
6. Giáp và Khiên của Giáp đếm theo lượt người đeo, tồn tại 2 lượt.
7. Xóa vật phẩm Lôi Thú (Thú Hồn Thức Tỉnh); chuyển mô tả vào `luu-tru/`.
8. Xem lại Âm Dương Lôi Hoàn (có cả Giáp và Thương, dấu lan làm Giáp cạn nhanh).
9. Theo dõi riêng: AoE cuối run. Lôi Kiếp giữ số cố định nên có thể vẫn yếu ở tầng cao; nếu bot cho thấy vậy thì chỉnh riêng Lôi Kiếp.

**Tiêu chí cân bằng:** dùng `tools/budget/search`, đếm tỉ lệ bot chọn từng nước theo loại trận (lính, tinh anh, boss). Không nước nào gần 0% hay gần 100% ở mọi loại trận; mỗi nước là lựa chọn chính ở ít nhất một tình huống dưới đây. Lệch thì chỉnh con số trước, cơ chế sau.

| Nước | Tình huống nên đúng |
|---|---|
| Thần Khí · Giáp | Đồng đội sắp bị dồn đánh, có quái Trả Đũa hoặc Báo Thù |
| Thần Khí · Thương | Mở trận, cần sát thương và dựng Thương |
| Đánh thường | Tích trống, tự kích Thương |
| Khu Lôi Quyết đánh thẳng | Một con nguy hiểm phải hạ ngay, boss, kết thúc |
| Khu Lôi Quyết lan dấu | Từ 3 địch, đồng đội sắp ra nhiều đòn |
| Khu Lôi Quyết lan Giáp | Cả đội sắp chịu đòn diện rộng hoặc bị dồn |
| Lôi Kiếp | Địch còn đông, đủ 6 trống |

### 3. Huyết Luyện: khiêu khích có chọn lọc, hai thế đảo nhau

Mục tiêu: bỏ nút "Giữ thế" không làm gì; ×1,5 của thế Công có nghĩa thật; bảo vệ đồng đội chia cho cả đội thay vì một Khiêu khích che tất cả.

| | Đánh thường | Toái Cốt |
|---|---|---|
| **Thế Thủ** | 100%, **khiêu khích con bị đánh** đến hết lượt kế của con đó. Không hút máu, không tích Chiến Ý theo sát thương gây ra | **Hút máu**, không thêm sát thương |
| **Thế Công** | 150%, hút máu, tích Chiến Ý theo sát thương gây ra | **+50% sát thương**, không hút máu |

- Hút máu và bùng nổ **đảo nhau** giữa hai thế (chủ ý của chủ dự án): thế Công hồi đều qua đánh thường, thế Thủ hồi một lần lớn qua Toái Cốt.
- Thế Thủ **không còn khiêu khích toàn bộ**. Nhận sát thương ở thế Thủ (kể cả phần Khiên đỡ) vẫn tích Chiến Ý.
- Bỏ nút "Giữ thế". Đổi thế vẫn miễn phí, mỗi lượt một lần.
- Sửa mô tả nội tại Huyết Chiến cho khớp (hút máu theo thế và theo chiêu).
- Xem lại Mãnh Sư Hộ Uyển: sau thay đổi là nguồn khiêu khích toàn bộ duy nhất.
- Chiến Khôi giữ nguyên; khi đo ghi thêm lượng Khiên Chiến Khôi mang qua mỗi trận. Hút máu ở thế Công khi đầy máu vẫn tạo Khiên, nên cần xem có tích dày dần qua run không.
- Đo sau khi cài: game có thể khó hơn vì hai tướng máu giấy lộ nhiều hơn; chỉnh sức quái nếu cần. Đếm tỉ lệ bot chọn từng ô trong bảng trên theo loại trận.

### 4. Giữ nút chiêu để xem mô tả đầy đủ

- Giữ một nút chiêu khoảng 0,4 giây thì hiện mô tả đầy đủ của chiêu đó. Chạm nhanh vẫn là chọn chiêu như cũ.
- Cài v1.2.0: thả tay bảng **vẫn mở** để đọc và cuộn (mô tả đầy đủ dài hơn khung); chạm ra ngoài hoặc nút × thì đóng, cú chạm đó không chọn chiêu.
- Dùng được cả với chiêu đang hồi hoặc chưa đủ điều kiện (nút đang mờ).
- Mô tả kèm số thực tế lúc đó (ví dụ sát thương Toái Cốt với Chiến Ý hiện tại, số trống), dùng lại phần tính số của bảng thông tin tướng.
- Kiểu dáng tạm theo bảng thông tin tướng hiện có; Codex có thể thiết kế lại sau.

### 5. Thanh chiêu chỉ có hình; viết lại mọi mô tả chiêu theo chuẩn mới

- **Bỏ chữ dưới nút chiêu.** Nút chỉ còn biểu tượng và số lượt hồi. Khi chạm chọn chiêu, tên chiêu hiện ở dòng hướng dẫn phía trên ("Toái Cốt · Chọn địch"). Mô tả đầy đủ xem bằng cách giữ nút (mục 4).
- **Nút đổi thế Huyết Luyện** dùng hai hình theo thế sắp chuyển sang khi Codex giao (sổ Codex mục 5). Trước đó vẫn dùng hình hiện tại.
- **Đánh thường** dùng một biểu tượng chung cho mọi tướng khi Codex giao (sổ Codex mục 4).
- **Viết lại mọi mô tả chiêu, nội tại, trạng thái và trang bị** theo chuẩn chốt 21/12: rõ ràng, đầy đủ, trung tính, mặc định người đọc chưa biết gì về game. Cụ thể: mỗi mô tả nói chiêu làm gì, lên ai, tốn gì, kéo dài bao lâu (tính theo lượt của ai), tương tác đặc biệt; không dùng từ tắt hay tên gọi nội bộ; mỗi thuật ngữ riêng (Khiêu khích, Chiến Ý, Trống, Ấn…) có một câu giải thích ở nơi xuất hiện đầu tiên hoặc trong bảng thuật ngữ.
