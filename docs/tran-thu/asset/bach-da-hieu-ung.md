# Bạch Dạ · Bàn giao hướng hình ảnh và hiệu ứng tơ

**Chủ dự án tạm giữ tạo hình thứ ba và để phần hoàn thiện hình ảnh làm sau.** Báo cáo này ghi lại kết quả thử mẫu của [mục 8](../../VIEC-CODEX.md). Các tệp PNG chưa được đưa vào game. Khi triển khai, Claude lấy luật từ [nháp Bạch Dạ](../nhap/BACH-DA-CHOT.md). Những thông số vẽ dưới đây chỉ dùng để thử hiệu ứng.

## Hướng hình ảnh sau khi xem mẫu

- **Bạch Dạ** là một người đàn ông từng trải, thần bí, tiêu sái. Dáng đứng thả lỏng, một tay sau lưng, tay kia nhấc chỉ bằng nhẫn bạc. Tóc đen buộc lỏng, áo trắng bạc lót chàm, gấu áo có sen thủy mặc. Giữ nét cười tự tin. Khi vẽ lại, giảm vẻ đẹp trai trau chuốt. Tránh mắt trắng, vuốt dài, dáng gù và áo tang rách của bản thứ hai.
- **Se Duyên** dùng những sợi chỉ đỏ mảnh đan thành nút đồng tâm. Chừa khoảng trống giữa các vòng để nhìn rõ ở 44 px.
- **Thao Túng** tạm giữ bàn tay đeo nhẫn giật ba sợi chỉ ở vai và hai cổ tay một bóng người. Hình người chỉ xuất hiện trong biểu tượng.
- **Thiên Hạ Đồng Mệnh** dùng nhiều sợi chỉ mảnh đan thành cánh sen. Đóa sen nở úp trên cao, tơ từ chóp cánh phủ xuống đội hình địch. Bỏ bàn tay đỡ hoa ở dưới.

## Hiệu ứng trên sân

**Mỗi mục tiêu mang tơ có một cụm chỉ từ trời buông xuống đỉnh đầu.** Bỏ các đường nối ngang giữa nhân vật vì chúng che sân và khó theo dõi khi nhiều địch cùng liên kết. Khi Bạch Dạ ra lệnh, ánh sáng đi từ nhẫn lên cao. Khi truyền, người chơi nhận ra nguồn và đích qua thứ tự sáng của các cụm tơ.

| Tình huống | Cách thể hiện trong mẫu |
|---|---|
| Gắn tơ | Ba sợi hội tụ trên đỉnh đầu trong 530 ms. Một chấm đánh dấu đầu gốc cũ nhất, hai chấm đánh dấu đầu mới hơn. Dấu chấm thể hiện thứ tự gắn, không đếm lượt. |
| Truyền sát thương hoặc hồi máu | Hạt sáng đi từ người mất máu lên cao trong 360 ms rồi rơi xuống các đích nhận cùng lúc trong 390 ms. Hạt đỏ son `#FF294B` báo sát thương, xanh ngọc `#55FFCE` báo hồi máu. Số nổi xuất hiện khi hạt tới đích. |
| Thao Túng | Sau khi xác nhận, kéo căng cụm tơ trên kẻ bị điều khiển trong 350 ms. Chớp nét cắt ở đỉnh đầu rồi tắt cụm bị tiêu trong 270 ms. Hiển thị đích hành động mới bằng giao diện dự báo của game. |
| Thiên Hạ Đồng Mệnh | Sen bảy cánh mở trên cao trong 750 ms. Trong lúc hoa nở, tơ mới thả xuống trong 635 ms. Sen tan dần trong 540 ms. Dù một địch liên kết với nhiều bên, trên đầu nó chỉ hiện một cụm tơ. |

Mẫu ở khung 568 × 320 dùng tơ gốc nét liền đỏ `#FF264F` rộng 1,2 px, hai sợi biên 0,68 px ở 50% độ đục, quầng sáng 1,8 px. Tơ mở rộng dùng nét đứt `#FF7691` dài 4,5 px cách 3,5 px, không có chấm. Đặt điểm neo theo đầu thật của từng loại quái. Vẽ tơ sau thanh máu, số nổi, thanh lượt và dự báo. Không để lớp hiệu ứng nhận thao tác chạm.

Claude lấy thứ tự gắn, danh sách đích, lượng truyền thực tế và thời điểm gỡ tơ từ trạng thái trận đấu. Chỉ phát hạt cho sự kiện truyền thực sự xảy ra. Thời lượng hoạt ảnh không quyết định thời hạn tơ hay thứ tự lượt. Những trường hợp đang bàn trong bản nháp vẫn để ngỏ.

## Phạm vi đã thử

Đã xem sáu cảnh độc lập trên Chromium ở 568 × 320, gồm gắn tơ, truyền sát thương, hồi máu, giật dây, một đồng minh liên kết với ba địch và liên kết toàn bộ địch. Mẫu sân dùng tạo hình thứ hai. Bản thứ ba đã xem riêng khi thu nhỏ. Khi tích hợp cần căn lại điểm phát theo nhẫn của bản thứ ba và thử với đội hình đông, số nổi chồng nhau và mục tiêu đang di chuyển. Chưa thử trong APK.
