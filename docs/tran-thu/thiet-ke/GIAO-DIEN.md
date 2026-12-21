# Giao diện, hình ảnh và âm thanh

Một phần của [thiết kế hiện hành](../DESIGN.md). Nhãn: **[Chốt]** · **[Thử]** · **[Mở]**. Từ 20/12, Codex thiết kế mọi thứ về asset (hình, giao diện, âm thanh). Prompt tạo ảnh ở [art/PROMPTS.md](../art/PROMPTS.md).

## 1. Hình ảnh [Chốt 13–15/12]

- **Phong cách:** cách điệu, khối hình rõ, viền đậm vừa phải, tô màu đẹp; cơ bắp và dáng người được cường điệu. Ưu tiên dễ đọc khi hiển thị nhỏ trên điện thoại. Chốt thiết kế hình bằng lời từng điểm rồi mới tạo ảnh. Prompt viết bằng tiếng Việt.
- **Nhân vật là tranh 2D có hoạt ảnh** (không phải 3D): bước 1 co giãn nhẹ (thở, đung đưa, nén rồi bật khi ra đòn); bước 2 (sau) cắt mảnh gắn xương.
- **Ảnh hiện tại là ảnh tạm** (15/12): chỉ cần đủ nhận ra nhân vật. Khi bộ nhân vật chương 1 chốt xong gameplay thì **vẽ lại cả bộ một đợt** (hoặc thuê họa sĩ) cho đồng bộ. Dừng làm asset mới tới đợt vẽ lại; chỗ thiếu dùng emoji. Ảnh AI vào repo chỉ khi chủ dự án duyệt.
- **Ít chi phí:** hạn chế thứ tốn tiền (tranh vẽ nhiều, lồng tiếng, cảnh động).

## 2. Trình bày trận đấu [Chốt 13–14/12]

- Màn hình **xoay ngang**, phe mình bên trái, quái bên phải. Không dùng khung thẻ; thanh máu nổi trên đầu, nút chiêu hình tròn.
- **Bố cục sân:** mỗi bên tối đa 5 ô, 2 hàng (trước 3, sau 2 so le, hàng sau nhỏ hơn). Chỉ để hiển thị, không có luật vị trí. Quái bay lơ lửng trên ô.
- APK giữ hướng ngang (sensorLandscape). Web chỉ chơi ngang; cửa sổ dọc hoặc vuông thì ẩn sân, hiện lời nhắc xoay. Màn siêu rộng giới hạn vùng giữa rộng tối đa 2,25 lần chiều cao. Đổi hướng khi đang chọn chiêu giữ nguyên mục tiêu và Ấn.

## 3. HUD chiến đấu [Thử 0.99.9]

- Viền vàng và dấu thoi đánh dấu lượt hiện tại và chiêu đang chọn. Tướng đến lượt có vòng sáng, chân dung nổi trên thanh lượt, thông tin ở góc trái dưới.
- Nút Ấn đặt tách nhẹ bên trái cụm kỹ năng; chọn Ấn trước hoặc sau chiêu đều được.
- **Chọn chiêu → chạm mục tiêu để xem trước → chạm lại để xác nhận.** Đổi mục tiêu hoặc Ấn để tính lại; chạm nền trống để hủy. Dự báo máu, khiên, hiệu ứng, mục tiêu nảy và thanh lượt sau chiêu. Khi xem trước, thanh lượt và viền máu mục tiêu chuyển xanh ngọc; thanh máu hiện số hiện tại → số dự kiến.
- Tối đa 4 biểu tượng trạng thái dưới thanh máu, còn lại ghi +N. Khi chưa chọn chiêu, chạm một đơn vị để xem chi tiết (Hành vi, Hiệu ứng, Kỹ năng cuộn riêng); trên màn ngang bảng hiện ở phía đối diện.
- Chạm nút trên thanh máu quái để xem đòn sắp tới, mục tiêu và lý do chọn đích. Quái thường và tinh anh hiện sát thương cùng chân dung tướng bị nhắm hoặc biểu tượng cả đội; boss giữ cảnh báo chiêu. Viền đỏ báo Khiêu khích, viền xanh báo dự đoán. Đọc chi tiết không tiêu lượt.
- Trên bản đồ, dấu thoi vàng đánh dấu điểm có thể đi. Thanh đội và nút Đội hình nằm cùng cụm trên màn ngang từ 640 px; màn hẹp tách nút để chừa chỗ cho túi thuốc.
- Khi sửa giao diện chiến đấu, chạy `node tools/check-combat-layout.cjs`.

## 4. Biểu tượng chiêu [Chốt 15/12]

- Biểu tượng tròn, vẽ tay cùng chất tranh nhân vật; mỗi tướng một màu chủ đạo (Lục Thiểm vàng sét, Huyết Luyện đỏ máu). Trong cùng một tướng, các biểu tượng khác nhau về hình dáng chính (nhìn bóng đen vẫn phân biệt). Gen kèm ảnh nhân vật để không lạc tông.
- **Đánh thường dùng chung một biểu tượng:** cây kiếm nhỏ, màu trung tính (thép, chuôi vàng).
- **Lục Thiểm:** Lôi Kiếp = 6 tia sét to xé mây giông đổ dồn xuống một điểm, nhìn từ dưới lên. Chiêu khiên (nay là Kim Lôi Thần Khí) = pháp tướng sét: bóng người nhỏ giữa bộ giáp thiên tướng khổng lồ bằng tia sét vàng; tránh nét Susanoo. Khu Lôi Quyết (thay Chưởng Tâm Lôi) = tay kết ấn kiếm chỉ, sét chạy dọc hai ngón rồi phóng ra một hướng (chốt 21/12, Codex vẽ).
- **Huyết Luyện:** Toái Cốt = nắm đấm lao thẳng vào người xem, đốt tay đỏ rực như sắt nung, vòng sóng chấn động, xương vỡ bắn. (Biểu tượng Chiến Huyết, Bất Hoại thuộc bộ chiêu cũ, xem [lưu trữ](../luu-tru/THIET-KE-CU.md).)
- Vô Ảnh dùng biểu tượng nét (0.99.8).
- **Thanh chiêu chỉ có hình** [Chốt 21/12, cài v1.2.0]: nút không còn chữ, chỉ hình và số lượt hồi. Chạm chọn chiêu thì tên hiện ở đầu dòng hướng dẫn ("Khu Lôi Quyết · Chọn địch…"). Ô Ấn vẫn giữ chữ. Chi tiết hình mới (Khu Lôi Quyết kiếm chỉ, Đánh thường chung, hai nút đổi thế) ở [sổ việc Codex](../../VIEC-CODEX.md).
- **Giữ nút chiêu ~0,4 giây** [Chốt 21/12, cài v1.2.0]: bảng mô tả đầy đủ kèm số thực tế, dùng được cả nút mờ. Thả tay bảng vẫn mở để đọc và cuộn; chạm ra ngoài hoặc nút × thì đóng, cú chạm đó không chọn chiêu. Mô tả dài xuống dòng theo từng ý.
- **Chuẩn viết mô tả** [Chốt 21/12]: rõ ràng, đầy đủ, trung tính, viết cho người chưa biết gì. Mỗi mô tả nói: làm gì, lên ai, tốn gì, kéo dài bao lâu và đếm theo lượt của ai, tương tác đặc biệt. Không viết tắt.
- **Mô tả hai lớp** [Chốt 21/12, cài v1.2.0]: dòng chính ngắn (mục tiêu dưới 30 chữ), nói chiêu làm gì kèm số thực tế. Thuật ngữ viết hoa đúng tên trong bảng thuật ngữ (`GLOSS` trong code) thì tự in đậm, định nghĩa hiện một lần bên dưới. Mỗi thuật ngữ chỉ định nghĩa ở một chỗ; bảng hiệu ứng dùng lại cùng dòng định nghĩa. Thuật ngữ mới (kể cả của tướng mới) thêm vào bảng thuật ngữ, không giải thích lại trong từng chiêu.

## 5. Âm thanh [Thử 0.99]

- Hiệu ứng âm thanh chạy tại máy sau lần chạm đầu. Cài đặt bốn mức Tắt, Nhỏ, Vừa (mặc định), To. Dự báo và bot không phát âm thanh.
- **Lục Thiểm:** bản thu [Storm, Thunderbolts](https://commons.wikimedia.org/wiki/File:Storm_thunderbolts.ogg) (Jc Guan, PDSounds 301, phạm vi công cộng), cắt, chỉnh cao độ, lọc và phối stereo trong `thunder.js`. Mỗi tia Lôi Kiếp một tiếng sét riêng; tia cuối có đuôi sấm 2,35 giây. Chơi nhanh giảm âm lượng các lớp chồng.
- **Cận chiến** (0.99.1): Vô Ảnh chém kèm tiếng kim loại; Đoạt Mệnh đổi hướng và tiếng chém ở nhát hai nếu địch còn sống; Sát Cơ có tiếng lướt riêng. Huyết Luyện đánh thường có tiếng đấm trầm và sóng xung kích; Toái Cốt va đập nặng hơn. Phối trong `melee.js` từ nguồn CC0 [37 Hits/Punches](https://opengameart.org/content/37-hitspunches) (Independent.nu), [RPG Sound Pack](https://opengameart.org/content/rpg-sound-pack) và [Swishes Sound Pack](https://opengameart.org/content/swishes-sound-pack) (artisticdude).
- [Mở] Nhạc nền.

## 6. Hoạt ảnh đòn đánh [Thử 0.99–0.99.1]

- Lôi Kiếp: gom tia chính và tia lan vào cùng nhịp, vòng sáng sáu dấu, sét phân nhánh; sáu nhịp khoảng 0,93 giây ở 1×. Cuối chuỗi hiện tổng máu và Khiên thực mất trên từng địch.
- Một đợt diện rộng chỉ có một động tác và một tiếng va chạm; mỗi mục tiêu vẫn có số riêng. Địa Chấn và Phong Nhận trúng cả đội trước khi xử lý phản đòn. Tia lan từ Ấn Lôi hiện đồng thời. Long Quyển Phong giữ ba đợt riêng; Chưởng Tâm Lôi giữ nhịp nảy.

## 7. Màn hình ngoài trận [Thử 0.78–0.79]

- **Màn hình chính:** Tiếp tục (hiện tầng đang đi), Run mới (hỏi lại nếu đang có run), Cài đặt, Thoát (trên APK). Rời hoặc tắt app giữa trận: khi Tiếp tục, trận đánh lại từ đầu với máu trước trận.
- **Cài đặt:** tốc độ hoạt ảnh 1x/2x/3x, rung màn hình, âm lượng. **Thử nghiệm:** bất tử, ép trận kế, nhảy tầng, hồi đầy + hồi sinh, thắng ngay, đánh lại, +1 Ấn, bỏ run, Đấu thử Ma Vũ Điểu, Thử trang bị riêng, Bom Khói.
- **Báo cáo lỗi:** game ghi diễn biến, thao tác và lỗi vào nhật ký trên máy (800 dòng gần nhất); nút Xuất báo cáo cho Chép hoặc Chia sẻ. Không tự gửi đi đâu.
