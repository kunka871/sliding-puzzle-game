# Cân bằng và chỉ số

Một phần của [thiết kế hiện hành](../DESIGN.md). Nhãn: **[Chốt]** · **[Thử]** · **[Mở]**. Phương pháp đo và số liệu ở [do-luong/](../do-luong/NGAN-SACH.md). Các bảng số cũ (thử 0.90, mốc trước thử nghiệm) ở [lưu trữ](../luu-tru/THIET-KE-CU.md#cân-bằng--các-bảng-số-cũ).

## 1. Nguyên lý [Chốt]

- **Cơ chế quan trọng hơn con số; game là tổ hợp.** Cân bằng thì ưu tiên sửa cơ chế và cách các mảnh ghép với nhau; chỉnh số chỉ để tinh chỉnh. Chủ dự án tự cân số.
- **Cân bằng cuốn chiếu** (16/12): làm đến đâu chỉnh đến đấy. Mỗi thay đổi chạy lại bot; con số ghi vào NHAT-KY để lần ngược được. Mốc cho nhân vật gốc: run thắng được nhưng không dễ.
- **Số nhỏ, mọi thứ là số nguyên** (21/12). Hiệu ứng lên Công và sát thương chỉ cộng thẳng hoặc nhân số nguyên (×2, ×3); % chỉ dùng trên Máu và Khiên. Nội dung cũ đang chuyển theo [danh sách](../nhap/SO-NGUYEN.md).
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

Theo code v1.0.2. Máu quái chưa tính tăng trưởng tầng.

| Đơn vị | Tộc | Điểm Máu / Công / Tốc | Máu | Công | Tốc |
|---|---|---|---:|---:|---:|
| Huyết Luyện | Quỷ | 40 / 30 / 30 | 40 | 4 | 6 |
| Vô Ảnh | Yêu | 15 / 45 / 40 | 18 | 7 | 8 |
| Lục Thiểm | Linh | 25 / 45 / 30 | 25 | 7 | 6 |
| Mê Vụ Giáp Trùng | Yêu | 62,5 / 22,5 / 15 | 75 | 3 | 3 |
| Mê Vụ Quỷ Nha | Yêu | 37,5 / 22,5 / 40 | 45 | 3 | 8 |
| Mê Vụ Lữ Khách | Nhân | 48,5 / 31,5 / 20 | 48,5 | 4 | 4 |
| Mê Vụ Phong Linh | Linh | 52,5 / 22,5 / 25 | 52,5 | 3 | 5 |
| Thạch Tâm (tinh anh) | Linh | 64 / 36 / 12,5 | 64 | 6 | 2,5 |
| Mê Vụ Liệp Khuyển (tinh anh) | Yêu | 42,5 / 22,5 / 25 | 51 | 3 | 5 |
| Địa Hỏa Long (miniboss) | Linh | 221 / 49 / 30 | 221 | 8 | 6 |
| Ma Vũ Điểu (boss) | Yêu | đặt tay | 405 | 10 | 5 |

## 4. Run thử 10 tầng [Thử v1.0.2]

- **Máu quái thường và tinh anh** tăng tuyến tính theo tầng, mỗi bước thêm 3,75% máu gốc sau thưởng tộc: tầng 1 dùng 100%, tầng 5 dùng 115%, tầng 9 chạm trần 130%. Làm tròn gần nhất sau khi nhân. Đánh lại không cộng thêm.
- Từ v1.0.2, Công và Tốc của quái giữ nguyên qua các tầng. Hiệu ứng trong trận như Thị Huyết vẫn tác động bình thường. Địa Hỏa Long và Ma Vũ Điểu giữ nguyên toàn bộ chỉ số.
- **Mục tiêu cân bằng:** đội có một món hợp lối chơi cho mỗi tướng vẫn cần chọn đích và quản lý tài nguyên tốt mới qua run.
- Mốc bot (20/12, v1.0.2, 300 run mỗi cấu hình): đội không đồ thắng 29%, đội đeo Chiến Khôi + Huyết Khế + Âm Dương Lôi Hoàn thắng 46%.
- Đo riêng số hành động của mỗi phe. Mục tiêu khoảng chục lượt ra quyết định của người chơi mỗi trận.
