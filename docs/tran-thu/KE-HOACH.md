# Kế hoạch: Path of Infinity

Bức tranh lớn, chia theo giai đoạn. **Chỉ làm việc của giai đoạn hiện tại**; việc của giai đoạn sau ghi ở đây hoặc vào `BAI-DO.md`.
Mỗi giai đoạn kết thúc bằng một bản chơi được và câu hỏi "đạt chưa".

**Hiện tại: Giai đoạn 1.**

## Tầm nhìn dài hạn (chủ dự án, 15/12)

- **Mục tiêu cuối là một cộng đồng**, không chỉ một game bán được. Các trụ cột hợp với hướng này đã có trong thiết kế: PvP gián tiếp tạo map / vượt map (BAI-DO), questline theo tổ hợp đội, bảng xếp hạng người tạo map.
- **Muốn có thu nhập, không muốn nổi tiếng cá nhân:** phát hành dưới tên studio/công ty, mọi kênh cộng đồng đứng tên studio.
- Cộng đồng cần vận hành đều (cập nhật, kiểm duyệt, sự kiện): đây là khâu yếu của chủ dự án, AI hỗ trợ phần soạn nội dung và theo dõi.

## Các giai đoạn

| # | Giai đoạn | Tiêu chí qua |
|---|---|---|
| 0 | **Nền móng** ✅ luật chiến đấu, khung nhân vật, tộc, cân bằng theo điểm, Blight, sân đấu thử (0.6x) | Xong |
| 1 | **Một trận hay** | Đấu 3v3 nhiều trận liền vẫn thấy hay; mỗi đội hình đánh một kiểu |
| 2 | **Một run ngắn** | Thua xong muốn chơi lại ngay |
| 3 | **Chiều sâu** | Mỗi run một khác; sau 10 run vẫn còn thứ để khám phá |
| Sau | PvP thử thách, phát hành | Tính khi tới |

## Kho hạng mục

| Mảng | GĐ1: một trận hay | GĐ2: một run | GĐ3: chiều sâu | Về sau |
|---|---|---|---|---|
| Hệ thống | Buff/debuff cơ bản, hai loại sát thương, bảng chữ song ngữ Việt–Anh | Item cơ bản, phần thưởng, chiêu mộ, lưu game | Lên cấp, con đường phát triển của tộc, ghép item | |
| Nhân vật phe mình | 4 (mỗi tộc 1) | ~12 | Hướng tới 30+, thêm dần | Thêm dần |
| Quái, boss | 4–5 quái, 1 boss | Chương 1 (sương mù): 4 lính, 2 tinh anh, 2 miniboss, 2 boss | Thêm boss, chương 2–3 (đích 50–60 loại) | |
| Hình ảnh | Tranh nhân vật, quái, nền sân, giao diện trận | Bản đồ, biểu tượng item | Tranh boss, hiệu ứng chiêu | Tranh chính thức |
| Hoạt ảnh | Mức 1: thở, lao, chém (đã có) | | Mức 2: cắt mảnh gắn xương | |
| Âm thanh | Vài tiếng đánh cơ bản | Nhạc nền | Đầy đủ | |
| Chế độ chơi | Một trận | Một run | Run dài nhiều chương | PvP thử thách |

## Ghi chú vận hành

- Mỗi buổi làm việc mở đầu bằng: đang ở giai đoạn mấy, việc gì tiếp.
- **Chất lượng trải nghiệm trước số lượng.** 30+ nhân vật là đích dài hạn, không phải hạn chót; mỗi con phải chỉn chu và chơi hay mới thêm con tiếp, không vẽ ra rồi để đó.
- **Cân bằng cuốn chiếu** (chốt 16/12): làm đến đâu chỉnh đến đấy, không cố cân hoàn hảo khi chưa có item, Ấn đầy đủ và quái các chương. Mỗi thay đổi chạy lại bot để không làm hỏng chỗ khác; con số ghi vào NHAT-KY để lần ngược được. Mốc tham khảo cho nhân vật gốc: run thắng được nhưng không dễ.
- Dây chuyền làm nhân vật (khuôn thiết kế, khuôn prompt ảnh, khuôn code) dùng để bớt việc lặp lại, không phải để chạy số lượng.

## Thứ tự việc (chốt 14/12)

1. Đủ đội 3 tướng trước: ~~xong 16/12~~ (Huyết Luyện, Vô Ảnh thay Blight, Lục Thiểm; bản 0.86).
2. Thiết kế UX/UI một vòng (chốt 14/12, sau tướng 3).
3. Rồi mới quay lại quái chương 1: tinh anh 2, 2 miniboss, 2 boss; cân lại độ khó với đội đủ 3.
4. (15/12) Làm sớm run thử 10 trận tối giản (0.78) để có bối cảnh cân bằng; phần thưởng, shop, sự kiện, tuyển quân, trùm vẫn thuộc Giai đoạn 2.
5. Ý tưởng mới giữa chừng vào BAI-DO.md, trừ khi nó chặn việc đang làm.

## Trước khi phát hành thương mại

- Tra nhãn hiệu cho các tên quan trọng (tên game, tên tướng như Blight, Rokusen) trên WIPO Global Brand Database.
- **Vẽ lại đồng bộ cả bộ nhân vật một đợt** (chốt 15/12: ảnh hiện tại chỉ là ảnh tạm); xem lại điều khoản dùng ảnh AI hoặc thuê họa sĩ.
