# Cân bằng và chỉ số

Một phần của [thiết kế hiện hành](../DESIGN.md). Nhãn: **[Chốt]** · **[Thử]** · **[Mở]**. Phương pháp đo và số liệu ở [do-luong/](../do-luong/NGAN-SACH.md). Các bảng số cũ (thử 0.90, mốc trước thử nghiệm) ở [lưu trữ](../luu-tru/THIET-KE-CU.md#cân-bằng--các-bảng-số-cũ).

## 1. Nguyên lý [Chốt]

- **Cơ chế quan trọng hơn con số; game là tổ hợp.** Cân bằng thì ưu tiên sửa cơ chế và cách các mảnh ghép với nhau; chỉnh số chỉ để tinh chỉnh. Chủ dự án tự cân số.
- **Cân bằng cuốn chiếu** (16/12): làm đến đâu chỉnh đến đấy. Mỗi thay đổi chạy lại bot; con số ghi vào NHAT-KY để lần ngược được. Mốc cho nhân vật gốc: run thắng được nhưng không dễ.
- **Thang ×10** (chốt 21/12): Máu, Công, Khiên, sát thương nhân 10 để các hiệu ứng % ra số mịn; Tốc giữ nguyên. Đang chuyển theo [phương án](../nhap/NHAN-10.md); bảng dưới vẫn là số cũ đến khi xong.
- **Không đặt giới hạn cứng; để địch có cách phá.**
- Quái dùng **chung bảng giá** với phe mình.
- Mỗi chiêu có ngân sách riêng tiêu vào hiệu ứng theo bảng giá; combo không tính giá. [Mở] Bảng giá kỹ năng.

## 2. Ngân sách điểm chỉ số [Thử, bảng giá từ 0.90]

- Mỗi tướng và lính có **100 điểm** trước thưởng tộc. **1 Máu = 1 điểm · 1 Công = 7 điểm · 1 Tốc = 5 điểm.** Sàn: Máu 10, Công 2, Tốc 2. Tốc theo bước 2 (phe mình chẵn, địch lẻ).
- Tính thưởng tộc trên điểm gốc: Công = phần nguyên của (điểm Công × 1,2 nếu Yêu/Linh) ÷ 7, lấy đúng một lần. Yêu nhân Máu ×1,2. Công từ trang bị và hiệu ứng cộng sau. Giữ bảng điểm trong bản lưu; không suy ngược ngân sách từ Công hiển thị.
- **Quy đổi 0.103.0:** bốn lính và hai tinh anh chuyển 10% điểm Công sang Máu trước thưởng tộc.
- Miniboss và boss dùng ngân sách lớn hơn: Địa Hỏa Long 300 điểm, Thôn Thiên 500 điểm.
- [Mở] Giá Tốc (10 hay 12 điểm cho 2 Tốc). Hai AI thống nhất Tốc đang rẻ ([kết luận đo](../do-luong/NGAN-SACH.md#kết-luận-hai-ai-đã-thống-nhất-2012-chưa-phải-quyết-định-của-chủ-dự-án)).

## 3. Chỉ số hiện hành

Theo code v1.1.0 (thang ×10, [phương án](../nhap/NHAN-10.md)). Máu quái chưa tính tăng trưởng tầng. Quy đổi điểm sang Máu và Công vẫn làm tròn theo bậc cũ rồi mới nhân 10, nên chỉ số đúng bằng ×10 bản v1.0.2.

| Đơn vị | Tộc | Điểm Máu / Công / Tốc | Máu | Công | Tốc |
|---|---|---|---:|---:|---:|
| Huyết Luyện | Quỷ | 40 / 30 / 30 | 400 | 40 | 6 |
| Vô Ảnh | Yêu | 15 / 45 / 40 | 180 | 70 | 8 |
| Lục Thiểm | Linh | 25 / 45 / 30 | 250 | 70 | 6 |
| Mê Vụ Giáp Trùng | Yêu | 62,5 / 22,5 / 15 | 750 | 30 | 3 |
| Mê Vụ Quỷ Nha | Yêu | 42,5 / 22,5 / 35 | 510 | 30 | 7 |
| Mê Vụ Lữ Khách | Nhân | 43,5 / 31,5 / 25 | 435 | 40 | 5 |
| Mê Vụ Phong Linh | Linh | 52,5 / 22,5 / 25 | 525 | 30 | 5 |
| Thạch Tâm (tinh anh) | Linh | 61,5 / 36 / 15 | 615 | 60 | 3 |
| Mê Vụ Liệp Khuyển (tinh anh) | Yêu | 42,5 / 22,5 / 25 | 510 | 30 | 5 |
| Địa Hỏa Long (miniboss) | Linh | 226 / 49 / 25 | 2260 | 80 | 5 |
| Ma Vũ Điểu (boss) | Yêu | đặt tay | 4050 | 100 | 5 |

- **Tốc theo luật chẵn lẻ [Chốt 21/12, tạm]:** Quỷ Nha 8 → 7, Lữ Khách 4 → 5, Thạch Tâm 2,5 → 3. Điểm Tốc chênh bù vào Máu để giữ tổng điểm và giữ nguyên Công: Quỷ Nha +5 điểm (450 → 510 máu), Lữ Khách −5 (485 → 435), Thạch Tâm −2,5 (640 → 615). Địa Hỏa Long 6 → 5, +5 điểm Máu (2210 → 2260), ở v1.2.2.

## 4. Run thử 10 tầng [Thử v1.0.2]

- **Máu quái thường và tinh anh** tăng tuyến tính theo tầng, mỗi bước thêm 3,75% máu gốc sau thưởng tộc: tầng 1 dùng 100%, tầng 5 dùng 115%, tầng 9 chạm trần 130%. Làm tròn gần nhất sau khi nhân. Đánh lại không cộng thêm.
- Từ v1.0.2, Công và Tốc của quái giữ nguyên qua các tầng. Hiệu ứng trong trận như Thị Huyết vẫn tác động bình thường. Địa Hỏa Long và Ma Vũ Điểu giữ nguyên toàn bộ chỉ số.
- **Mục tiêu cân bằng:** đội có một món hợp lối chơi cho mỗi tướng vẫn cần chọn đích và quản lý tài nguyên tốt mới qua run.
- Mốc bot (20/12, v1.0.2, 300 run mỗi cấu hình): đội không đồ thắng 29%, đội đeo Chiến Khôi + Huyết Khế + Âm Dương Lôi Hoàn thắng 46%.
- So cặp v1.0.2 và v1.1.0 (21/12, cùng 300 bản đồ, seed 1, không thuốc riêng cho Huyết Luyện): không đồ 73 → 78 trận thắng, đội đeo đồ trên 98 → 118. Phần tăng chủ yếu do hồi máu (hút máu, thuốc, Ấn Mộc) không còn bị làm tròn xuống mất phần lẻ: giả lập lại cách làm tròn cũ cho hồi máu đưa đội đeo đồ về 95. Chỉnh khi chuẩn hóa chỉ số.
- Đo riêng số hành động của mỗi phe. Mục tiêu khoảng chục lượt ra quyết định của người chơi mỗi trận.
