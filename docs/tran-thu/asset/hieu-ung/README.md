# Path of Infinity · Hiệu ứng chiến đấu

Bản mẫu cho [mục 9](../../../VIEC-CODEX.md) trên sân 568 × 320, đối chiếu v1.3.1 (`9ddbda2`). Đợt đầu gồm Huyết Ti, Thao Túng, Thiên Hạ Đồng Mệnh, Dấu Lôi, Giáp lan và các Ấn. Claude điều phối sự kiện trong trận thật. Mốc thời gian ở đây tính theo tốc độ 1×.

Giữ thanh máu, hàng lượt và ý định quái ở lớp trên. Tơ buông từ trời. Thứ tự gắn thay cho bộ đếm thời hạn. Đích nhận hiệu ứng, lượng máu và Khiên lấy từ kết quả xử lý từng đợt.

## Xem và thử

Mở [index.html](index.html) từ thư mục đã tải, giữ nguyên các file bên cạnh. Chạm sân để tạm dừng, kéo thanh thời gian, chọn tốc độ từ 0,25× đến 2× hoặc bấm **Mốc chính**. Tắt **Tự chuyển** để lặp một cảnh. **Thử chọn** cho phép chạm từng người trong cùng một tình huống. Bản mẫu dùng ảnh sân bất động của PR #45. Các số nổi là ví dụ cố định, mã vẽ độc lập với trình chiến đấu. Khi lắp vào game, giữ giao diện chạm và dự báo đang có.

![Sáu tình huống Huyết Ti](mau/01.jpg)

| Mốc | Hình ở kích thước gốc | Mã tham khảo |
|---|---|---|
| 01–20 | [Gắn, đổi](mau/01.jpg) · [Truyền, chặn, điều khiển](mau/07.jpg) · [Miễn, Đồng Mệnh](mau/13.jpg) · [Gục](mau/19.jpg) | [to.js](to.js) |
| 21–33 | [Dấu, Ấn và Giáp](mau/19.jpg) · [Kho và Ấn](mau/25.jpg) · [Phong, Hoả, Kim](mau/31.jpg) | [loi.js](loi.js) |
| 34–52 | [Choáng và tốc độ](mau/31.jpg) · [Khiên, hồi và kéo đích](mau/37.jpg) · [Ẩn mình và kết liễu](mau/43.jpg) · [Lượt và phản đòn](mau/49.jpg) | [trang-thai.js](trang-thai.js) |
| 53–65 | [Đổi thế](mau/49.jpg) · [Chiêu riêng](mau/55.jpg) · [Nuốt, gánh và nợ](mau/61.jpg) | [trang-thai.js](trang-thai.js) |
| 66–72 | [Đánh vào Khiên](mau/61.jpg) · [Năm đích còn lại và trạng thái ban đầu](mau/67.jpg) | [du-bao.js](du-bao.js) |

## Khi chọn nước

Cảnh 72 là lúc chưa ra tay. Lục Thiểm mang đầu 1, Lữ Khách mang đầu 2 và có 20 Khiên. Trong phần Thử chọn, chạm Lữ Khách để thấy đòn 50 lấy 20 Khiên, 30 máu và hồi 9 cho Lục Thiểm. Đổi sang Giáp Trùng làm mờ đầu 1 và hiện dấu cắt. Chọn Lục Thiểm thì đầu 1 đổi thành đầu 2. Hủy chọn trả về nguyên trạng. Các cảnh minh họa riêng từng phương án.

**Đề xuất cho giao diện thật** · Lấy chênh lệch từ bản sao dự báo. So sánh danh sách UID trước và sau để xác định đầu rời mạng, đầu giữ lại và đầu mới. Chỉ dùng dấu × khi đầu thực sự mất. Dự báo viền ngọc `#65F9EA`, tơ tương lai nét đứt 3/4 px. Dùng ô số có sẵn của game thay cho ô mẫu dưới chân. Chừa khoảng trống cho nút chạm. Dự báo không phát vụ nổ, số bay hay tiếng trúng đòn.

## Quy ước tích hợp

- [ve.js](ve.js) chứa hình nét, tia, hạt và ký hiệu. [xem.js](xem.js) chỉ phục vụ trình xem, che vùng thanh máu của ảnh chụp bằng mặt nạ cố định. Trong game dùng tọa độ hiện tại của nhân vật và đặt lớp HUD trên hiệu ứng. Kích thước dưới đây tính theo px ở 568 × 320. Nhân theo chiều cao sân hữu dụng. Số 14 px, hình dấu 24–30 px, nét sáng tối thiểu 1 px với viền tối. Không nhận sự kiện chạm trên lớp vẽ.
- Đỉnh đầu đi theo chuyển động thực của hình. Tọa độ mẫu tính từ góc trái trên khung sprite, theo tỷ lệ rộng và cao. Rồng khoảng (0,18, 0,21), chim đậu (0,13, 0,53), chim bay (0,22, 0,42), Giáp Trùng (0,34, 0,30). Hiệu chỉnh theo dáng. Nếu liên kết còn hiệu lực khi bay thì giữ tín hiệu. Dấu thứ tự nằm ở khoảng trống phía trên ý định, lệch ngang nếu đụng HUD. Nếu cột quá chật, đặt cạnh vòng chân, giữ mốc chạm đầu. Tối đa một cụm trên mỗi người.
- Ảnh chụp cho thấy lớp chữ phụ cần đứng riêng. Chừa vùng máu, Ấn, chân dung đích và hàng lượt. Nếu nhiều số cùng đến, xếp theo người nhận, gộp cùng loại trong cùng đợt. Không gộp phần mất Khiên với phần mất máu. Khi tua nhanh giữ mốc chạm và dấu còn lại, ưu tiên bỏ hạt phụ. Mốc chính của mỗi cảnh nằm trong lời gọi `scene`. Khoảng 2,2 giây mỗi cảnh gồm cả lúc đứng xem, không phải thời gian khóa thao tác.

## 1a · Bạch Dạ

| Cảnh | Bắt đầu → kết thúc, màu và thời lượng gợi ý ở 1× |
|---|---|
| 01, 07–09, 17 | Đầu mất máu lóe cam `#FF8646`, số trừ ở chân. Hạt hồng `#FF9CB6` chạy từ đầu lên cao 320 ms. Hạt nhận từ cao xuống đầu đích 340 ms. Cộng xanh `#54FFBC` hoặc vết chém đỏ `#FF325B` 390 ms, số thực nhận 850 ms. Nhiều đích nhận cùng nhịp. Chỉ truyền một lần cho mỗi cặp. |
| 02 | Trời → đỉnh đầu. Lõi đỏ `#FF325B` 2,35 px, viền tối 4,35 px, ánh hồng 0,8 px, hai sợi 1,1 px. Thoi 24 × 28 px. Một đầu dùng chấm, đủ hai đầu dùng **1** viền cam có khấc và **2** viền hồng. Vòng chân đỏ 48 × 12 px. Tơ thường không có thời hạn. |
| 03–04 | Sau đòn hoặc hồi, nhẫn → trời 220 ms. Cụm chỉ hạ 350 ms, vòng siết đầu 290 ms. Hồi xanh, đòn cam, tơ đỏ. |
| 05–06 | Nối lại sáng thoi tại chỗ trong 650 ms rồi cập nhật thứ tự. Đầu bị đẩy chớp đường cắt trắng `#FFF7E6` ngay nút và bật lên 390 ms, đầu còn lại giữ nguyên vị trí. |
| 10 | Chặn trọn ở thân, Khiên lam `#68DCFF` rung 570 ms. Không phát hạt. Khi phần truyền đến đích bị Khiên đỡ, vẫn phát hạt đến đích và báo mất Khiên tại đó. |
| 11–13 | Tiêu đúng sợi bằng nhát cắt 390 ms, hiện dấu giật dây tím `#CD9AFF` 220 ms trên quái. Đích cũ có ×, đích mới có tâm ngắm. Thay chân dung ngay trong ô ý định, hiện tên cũ → mới ở lớp phụ. Khi hành động, dấu → đầu 320 ms, thân → đích 260 ms, lóe tím 360 ms. Xóa theo lệnh thực tế. Nếu lệnh mất hiệu lực, bỏ dấu và trả về ý định hiện hành. |
| 14, 43 | Khóa khiên lam có × cạnh ý định trong suốt thời gian miễn. Khi thử chọn, dội lam tại chỗ 650 ms, giữ nguyên tơ. |
| 15–18 | Nhẫn → trời 270 ms. Sen úp 7 cánh hồng đỏ bung khoảng 480 ms, thả tơ 420 ms trong lúc bung, mờ dần ở cuối. Tổng phần hoa 1.100 ms. Tơ thêm nét đứt hồng 5/4 px, sen nhỏ thay số. Khi đến đầu lượt Bạch Dạ, tơ thêm rút trong 400 ms, giữ tơ gốc. |
| 19–20 | Từ nút thoi rơi xuống 390 ms, hồng nhạt dần. Người mang gục thì rơi riêng cụm đó. Bạch Dạ gục thì rơi đồng thời cả mạng, dấu lệnh đã đặt vẫn giữ. |

## 1b · Lan và nổ

| Cảnh | Hình và nhịp |
|---|---|
| 21 | Khu Lôi Quyết từ Lục Thiểm tới Thương 400 ms. Sau khi trúng, sét vàng `#FFD455` tách từ thân người mang Thương sang thân các địch khác trong 560 ms. Mũi Thương dài, Dấu Lôi hình thoi 26 × 32 px có tia bên trong, đọng đến khi bị tiêu. |
| 22 | Dấu vỡ từ thoi xuống thân, tách 5 nhánh ngắn trong 450 ms. Không phát tia từ Lục Thiểm lần nữa, không để lại dấu. |
| 23 | Ấn tròn lam `#68DCFF` nổ tại thân đích chính 490 ms. Sau 65 ms, tia đi tới tất cả đích phụ trong 575 ms. Chỉ nơi thực trúng lóe và hiện số. Kết thúc không còn thoi. |
| 24 | Lục Thiểm → người có Giáp 440 ms, tách vàng tới đồng minh 510 ms. Khiên 6 cạnh có tia, nở 440 ms giữa thân từng người nhận, sau đó thu về trạng thái Giáp của game. |
| 25–26 | Ba chấm trên đích đủ hệ → huy hiệu tròn 4 đinh 400 ms → kho đúng phe 520 ms. Khi dùng, biểu tượng đi cùng đòn đến thân địch, lóe 400 ms. Không biến Ấn của phe thành trạng thái lâu dài trên quái. |
| 27, 30 | Mộc lá xanh `#54FFBC` hoặc Thổ núi cam `#FFA663` vỡ 400 ms, hạt cong từ thân đích về người ra đòn 430 ms. Hiện cộng máu hoặc Khiên. |
| 28, 31 | Thuỷ giọt lam `#77ADFF` kéo xuống trên đích, Phong gió ngọc `#65F9EA` đẩy lên trên người ra đòn. Ba nhịp cách 120 ms, mỗi nhịp 630 ms. Dùng đúng người di chuyển trên hàng lượt. |
| 29, 33 | Kim tinh thể `#FFEBAD` nứt tại thân 400 ms nếu Lộ sơ hở. Khi xuyên Khiên, vệt vàng cắt qua Khiên đang còn trong 490 ms. |
| 32 | Hoả đỏ cam `#FF5B39`, ba ngọn bùng từ bụng lên vai 780 ms. Hiện tổng sát thương của đòn. |

## 2–3 · Trạng thái và chiêu riêng

| Cảnh | Hình và nhịp |
|---|---|
| 34–37 | Choáng có ba sao vàng quay tại đầu trong lúc mất lượt. Chậm, Nhanh như 28, 31. Sơ hở nứt vàng ở thân 570 ms, thu về dấu nứt cạnh HUD. |
| 38–41 | Khiên lam nâng từ bụng lên ngực 480 ms hoặc nứt đôi văng khỏi ngực 570 ms. Hồi có năm dấu cộng xanh từ chân lên vai trong 1.000 ms. Chặn hồi gạch đỏ ngang dấu cộng ngay tại thân, 650 ms. |
| 42, 57 | Khiêu khích đơn và Mãnh Sư có hạt cam từ thân mỗi quái bị kéo về người kéo trong 530 ms. Đặt cùng tâm ngắm trên hai bên, cập nhật chân dung ý định. |
| 44–46 | Khói tím `#CD9AFF` chụm vào Vô Ảnh hoặc tản ra 580 ms. Mắt gạch là đang ẩn. Giữ ẩn cho khói xoay thêm một nhịp 750 ms, giữ mắt gạch. |
| 47–49 | Chí mạng hai nét cam giao nhau 570 ms tại thân. Kết liễu hai vệt đỏ khép vào tâm 470 ms, đầu lâu ở chỗ gục. Giảm hồi chiêu có vòng ngọc quay ngược trên đúng nút chiêu trong 680 ms. |
| 50–52 | Thêm lượt vòng vàng 920 ms quanh người đeo và chân dung mới. Sĩ khí nâng kiếm vàng chân → vai 500 ms, mỗi đồng minh lệch 80 ms. Phản đòn chớp lam ở người bị đánh 410 ms rồi quay về kẻ đánh 510 ms. |
| 53–56 | Đổi dáng 550 ms, sóng máu đỏ 750 ms, khiên hoặc đao trên đầu. Toái Cốt từ nắm đấm tới thân 390 ms rồi nứt đất 570 ms. Đoạt Mệnh của Vô Ảnh hai vệt chém tím ngược chiều, mỗi vệt 590 ms lệch 300 ms, bám từng nhát thật. |
| 58–61 | Trống vàng tại Lục Thiểm 680 ms. Hắc Vụ tím đen `#552182` từ Thôn Thiên tới chân cả đội 910 ms. Thị Huyết ba hạt đỏ chân → ngực Liệp Khuyển 580 ms. Nuốt kéo hạt tím từ tướng vào miệng 600 ms, đổi sang Khiên lam và dây khóa vàng. |
| 62–65 | Đồng Sinh dùng mắt xích hồng trên hai người, phần gánh theo cung thấp giữa hai thân 580 ms. Đứt liên kết có vạch đỏ trên xích người còn lại 640 ms. Nợ và trả nợ của Sinh Mệnh Đăng dùng ngọn lửa tím gần thân, hạt đi ra hoặc về trong 630 ms. Tách nợ khỏi Đồng Sinh theo v1.3.1. |

**Giới hạn** · Các nền JPG là khung chụp từ Chromium ở tỷ lệ 2×. Mỗi ảnh trong `mau/` ghép các mốc 568 × 320 của trình xem. Đây là thiết kế hình và nhịp. Khi tích hợp cần thử lại trên WebView, đặc biệt trận 4 địch, tơ trên quái bay, nhiều Khiên, số nổi trùng chỗ và tình huống lệnh đổi đích mất hiệu lực.
