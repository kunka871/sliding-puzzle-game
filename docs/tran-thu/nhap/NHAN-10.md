# Nhân ×10 chỉ số · phương án và các mục cần chốt

**Trạng thái:** đã làm trong code v1.1.0 (21/12). Kết quả và độ lệch bot xem [Cân bằng](../thiet-ke/CAN-BANG.md#4-run-thử-10-tầng-thử-v102).

Chủ dự án chốt 21/12: **nhân ×10** để giữ nguyên các cơ chế tính theo % (chiêu và hiệu ứng tăng theo Công khi có đồ). Thay quyết định "giữ số nhỏ nguyên" cùng ngày.

## Nguyên tắc

- **×10 thuần, không đổi cân bằng.** Bản ×10 phải chơi giống hệt bản hiện tại; bot so trước và sau trên cùng seed. Chỉnh cân bằng để sau.
- **Nhân ×10:** Máu, Công, Khiên, mọi sát thương và lượng hồi, các số cộng thẳng (Thị Huyết, Huyết Khế, Sĩ khí…), các ngưỡng tính bằng sát thương.
- **Giữ nguyên:** Tốc và dòng thời gian, mọi %, số lượt, hồi chiêu, số trống, số Ấn, số tầng hiệu ứng, số bình thuốc.
- **Bảng điểm:** vẫn 100 điểm. 1 điểm = 10 Máu; 7 điểm = 10 Công; 5 điểm = 1 Tốc.

## Mục tự động (nhân thẳng, không cần chốt)

Chỉ số mọi tướng và quái · Thị Huyết +20 · Huyết Khế +20 Công (Tốc +2 giữ) · Sĩ khí +10 · Mãnh Sư: trên 120 sát thương, 60 Khiên · Vụ Ảnh còn 10 · Thạch Tâm 70 Khiên · Ma Vũ Điểu bổ nhào 200, Khiên đầu trận 200 · Sàn Hoán Cốt 100 Máu / 20 Công.

## Mục cần chốt

| # | Mục | Vì sao cần chốt | Trạng thái |
|---|---|---|---|
| 1 | Chiến Ý: 1 điểm mỗi điểm sát thương, trần 15, Toái Cốt +2 mỗi điểm | Sát thương ×10 thì Chiến Ý tích nhanh gấp 10 | ✅ 21/12: giữ 1:1, **trần 150**, Toái Cốt +2 mỗi điểm (đủ Chiến Ý ra 340, thế Công 510) |
| 2 | Hai chỗ Tốc lẻ: Thạch Tâm 2,5, Tiềm Long −0,5 | Tốc không nhân nên vẫn lẻ | ✅ 21/12: giữ nguyên, xem lại khi cân Tốc (không gây lỗi làm tròn) |
| 3 | Hiển thị số lớn trên thanh máu, số bay | Kiểm tra vừa khung trên điện thoại | Claude tự kiểm khi làm code |

## Kết quả trong code (v1.1.0)

- Hằng số `SCALE=10` và `CY_MAX=150` trong `index.html`. Quy đổi điểm giữ bậc làm tròn cũ rồi nhân 10 (Huyết Luyện 40 Công chứ không phải 42).
- Các phép tính % trong trận (sát thương, hút máu, Khiên theo % máu, Thiêu Đốt…) tính thẳng trên số lớn nên mịn hơn. Đây là nguồn lệch duy nhất so với bản cũ, chủ yếu ở hồi máu.
- Vụ Ảnh giờ là "tối đa 10": nhát nhỏ hơn 10 giữ nguyên, không bị đẩy lên.
- Run lưu từ bản cũ tự nhân máu, Khiên Chiến Khôi, nợ Đăng và Chiến Ý một lần khi tải.
- Thanh máu tự thu nhỏ chữ khi số dài (ví dụ `387/400 +196`) trên màn hình 568 × 320.
