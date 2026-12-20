# Luật chiến đấu

Một phần của [thiết kế hiện hành](../DESIGN.md). Nhãn: **[Chốt]** chủ dự án đã chốt · **[Thử]** đang có trong bản chơi thử, chờ đánh giá · **[Mở]** chưa quyết.

## 1. Luật nền [Chốt]

- **Không có vị trí.** Không có ô đứng, tầm đánh, đổi chỗ, đẩy/kéo. Chiều sâu đến từ combo cơ chế.
- **1 lượt = 1 hành động** của 1 nhân vật. Đây là nền để mọi phép tính cân bằng đứng được.
- **Dòng thời gian (CTB):** thời gian chờ = 100 ÷ Tốc. Tốc cao thì đi nhiều lần hơn. Cuộc đua Tốc được kiểm soát bằng nguồn cung Tốc, không bằng trần. Thay đổi Tốc có tác dụng ngay, tính theo tỉ lệ thời gian còn chờ. Không còn khái niệm "vòng".
- **Tốc:** phe mình số chẵn, địch số lẻ. Mọi thay đổi Tốc theo bước 2. Hai lượt trùng thời điểm thì Tốc cao đi trước; cùng phe, cùng Tốc thì theo thứ tự đội.
- **Hiển thị lượt:** thanh thời gian có khoảng cách thật, hiện 8 lượt tới. Chọn chiêu Nhanh/Chậm thì hiện bóng mờ vị trí mới. Bảng chi tiết hiện Tốc bằng vạch kèm câu so sánh.
- **Hiệu ứng "n lượt"** giảm vào cuối lượt của con mang nó.
- **Ý định địch:** biểu tượng trên đầu, bấm vào thì hiện bảng chi tiết. Địch luôn làm đúng như đã báo; mục tiêu đổi thì ý định cập nhật.

## 2. Công thức sát thương và làm tròn (v1.0.0) [Thử]

Sát thương của một chiêu lên một đích = **Công × hệ số + số điểm cộng thẳng**. Cả hai thành phần có thể tăng theo số tầng. Nhập tổng của chiêu trước khi chia nhát. Ví dụ 7 Công, chiêu nhân đôi cộng 3 gây 17; chia ba nhát thì 6, 5, 6.

1. Tính thưởng tộc trên điểm gốc rồi lấy phần nguyên của Công đúng một lần (bảng điểm ở [Cân bằng](CAN-BANG.md)). Cộng Công từ trang bị và hiệu ứng sau bước này. Không suy ngược ngân sách từ Công hiển thị.
2. Tính tổng trên từng đích sau thế đánh, chí mạng, dấu, Ấn và kháng. Làm tròn gần nhất, nửa điểm làm tròn lên. Đòn có sát thương tối thiểu 1 cho cả chuỗi, miễn nhiễm vẫn nhận 0. Hiệu ứng trên nhát đầu như Ấn Hỏa chỉ áp khi xử lý nhát đó.
3. Nhát thứ k nhận phần chênh lệch giữa tổng đến k và tổng đến k−1 sau làm tròn. Mỗi nhát xử lý Khiên, Vụ Ảnh, phản đòn và kết liễu riêng. Không bù sát thương đã bị chặn. Nếu trạng thái hay tập đích thay đổi, nhát kế dùng trạng thái mới.
4. Bảo Giám chỉ giảm 20% khi chia cho ít nhất hai đích. Phân bổ phần dư cho phần lẻ lớn nhất, hòa thì ưu tiên đích được chọn rồi thứ tự ô. Phần bằng 0 không kích phản sét, không phá Vụ Ảnh.
5. Ấn Mộc dùng máu thực mất. Ấn Thổ dùng sát thương trước Khiên. Tính thưởng Quỷ trước khi lấy phần nguyên của hồi phục và Khiên.

| Tình huống ở chỉ số gốc, địch đủ máu | 0.103.0 | v1.0.0 |
|---|---:|---:|
| Lôi Kiếp mỗi địch trung tính | 12 | 14 |
| Lôi Kiếp lên Địa Hỏa Long | 6 | 7 |
| Chưởng Tâm Lôi đủ 6 trống | 41 | 42 |
| Phản sét mỗi lần | 3 | 4 |
| Đoạt Mệnh thường | 18 | 18 |
| Sát Cơ rồi Đoạt Mệnh chí mạng | 42 | 39 |
| Toái Cốt 15 Chiến Ý, thế Công | 51 | 51 |
| Đấm thường thế Công qua Bảo Giám, 3 địch | 1 + 1 + 1 | 2 + 2 + 1 theo ưu tiên |
| Địa Chấn đầu run, mỗi tướng | 2 | 3 |
| Địa Hỏa Long thường / Trảo / Cuồng Triều | 8 / 12 / 6 | 8 / 12 / 6 |

**Đang thử trong v1:** Sĩ khí +1 Công, Huyết Khế +2 Công khi còn tối đa nửa máu, Liệp Khuyển +2 Công sau mỗi lượt của nó. Theo dõi Địa Chấn nhiều lần lên hai tướng mỏng máu và ngưỡng hạ gục của Vô Ảnh. Chưa áp đề xuất đổi Kim Lôi Giáp thành 5 Khiên hay đổi Ấn Kim thành cộng thẳng.

## 3. Trạng thái và hiệu ứng [Chốt]

| Cơ chế | Luật |
|---|---|
| **Khiêu khích** | Đòn đơn mục tiêu của phe kia buộc phải nhắm vào con này. Đòn diện rộng không bị ảnh hưởng. Số lượt theo chiêu. Hai phe đều dùng được |
| **Khiên** | Chặn sát thương trước máu, cộng dồn, tồn tại tới khi vỡ, không giới hạn. Địch có xuyên giáp, phá khiên, kháng khiêu khích |
| **Choáng** | Mất lượt kế, không cộng dồn. **Choáng là hàng hiếm (14/12):** chỉ chiêu có điều kiện kích hoạt mới gây choáng; không có choáng từ đánh thường, Ấn hay chiêu dùng thoải mái. Không thêm luật kháng chung. "Kháng choáng sau khi tỉnh" là nội tại riêng cho trùm |
| **Suy yếu** | −25% sát thương gây ra. Không cộng dồn, số lượt theo chiêu |
| **Lộ sơ hở** | +25% sát thương nhận vào từ mọi nguồn. Không cộng dồn, số lượt theo chiêu. (Khác **Sơ Hở** của Vô Ảnh, chỉ tăng sát thương từ Vô Ảnh) |
| **Nhanh / Chậm** | Nhanh: rút 50% thời gian chờ còn lại. Chậm: cộng 50% một thanh chờ đầy. Chiêu riêng có thể mạnh hơn |
| **Thiêu đốt (lửa)** | Không phải DOT. Đòn lửa gắn tầng Bén lửa; đủ 3 tầng thì Bùng cháy: một cú sát thương, xoá tầng, lan 1 tầng sang mọi đồng bọn, có thể nổ dây chuyền. Khiên chặn được. (Bản thử: Thiêu Đốt của Địa Hỏa Long theo luật riêng, xem [Quái](QUAI.md#miniboss--địa-hỏa-long--infernal-drake-thử-0996)) |
| **Độc (DOT)** | Tầng cộng dồn; cuối mỗi lượt mất máu bằng số tầng rồi giảm 1. Khiên không chặn |
| **Hồi máu** | Không vượt máu tối đa, không hồi sinh |
| **Hồi tràn thành Khiên** | Phần hồi vượt máu tối đa chuyển thành Khiên (khởi điểm 50%) |
| **Tái sinh** | Tầng cộng dồn, cuối lượt hồi máu bằng số tầng rồi giảm 1. Độc và Tái sinh triệt tiêu nhau theo tầng |
| **Truyền khí** | Lấy máu con này cho con kia |
| **Hút máu** | Gây sát thương thì hồi lại một phần |

## 4. Hệ nguyên tố và Ấn [Chốt 14/12]

- **Hai loại sát thương:** *vật lý* (đánh thường, nanh vuốt, binh khí) và *nguyên tố* (chiêu mang tính chất lửa, băng, lôi, độc...). Mỗi chiêu mang nhãn một loại.
- **7 hệ** = ngũ hành (Kim, Mộc, Thuỷ, Hoả, Thổ) + Phong, Lôi. Không gán hệ cho nhân vật; tính chất nằm ở chiêu thức. Không làm tương khắc.
- **Tạo Ấn:** đủ 3 đòn cùng hệ lên một mục tiêu thì **phe gây đòn nhận 1 Ấn hệ đó**. Chỉ đòn nguyên tố tạo Ấn, nhưng **đòn nào cũng mang được Ấn** (vật lý vẫn có vai "kết liễu combo").
- **Dùng Ấn:** đến lượt, người chơi bấm Ấn để gắn vào đòn sắp đánh; đòn được cường hoá theo hệ rồi Ấn mất. Chỉ đòn gây sát thương dùng Ấn. Quái dùng Ấn tự động ngay ở đòn kế tiếp.
- **Kho chứa 2 Ấn:** hết lượt của bạn, kho còn tối đa 1 Ấn; dùng hay bỏ tuỳ bạn.
- Sát thương thêm từ Ấn (tia sét Lôi) không tính vào bộ đếm 3 đòn, để Ấn không tự đẻ Ấn. Ấn chỉ cường hoá nhát đầu của chiêu nhiều nhát.

| Hệ | Đòn mang Ấn |
|---|---|
| Hoả | +50% sát thương |
| Lôi | Sét lan: 25% sát thương của đòn sang **toàn bộ** kẻ địch khác. Mỗi tia lan cho Lục Thiểm +1 trống, kể cả khi đồng đội dùng (chốt 19/12) |
| Mộc | Người ra đòn hồi máu, nháp 25% sát thương gây ra (tính theo máu thật trừ được) |
| Thuỷ | Mục tiêu bị Chậm |
| Kim | Có khiên: đòn bỏ qua Khiên. Không có khiên: mục tiêu bị Lộ sơ hở 1 lượt |
| Thổ | Người ra đòn nhận Khiên, nháp 50% sát thương gây ra (tính cả phần khiên địch đỡ) |
| Phong | Người ra đòn được Nhanh |

[Mở] Trận chỉ 1 địch (boss) thì Ấn Lôi không có tác dụng.

## 5. Quái chọn mục tiêu (hành vi) [Thử từ 0.93]

Mỗi lính và tinh anh bốc một hành vi theo bảng trọng số khi tạo đội hình (từ 0.94), lưu cùng trận. Miniboss và boss dùng nhóm **Chiến Thuật**, thiết kế theo từng bộ chiêu.

| Hành vi | Biểu tượng | Đích cho đòn đơn |
|---|---|---|
| Kết Liễu | trái tim nứt | Tỷ lệ máu hiện tại / tối đa thấp nhất. Bỏ qua khiên. Chỉ là cách chọn đích, không thêm sát thương |
| Quấy Rối | đồng hồ cát | Tướng hợp lệ đầu tiên trên dòng thời gian ngay sau lượt của quái |
| Trả Đũa | mũi tên quay lại | Người gần nhất làm chính quái đó mất máu |
| Báo Thù | khiên khắc chéo | Người gần nhất làm một đồng đội khác của quái mất máu |
| Điều Tiết (Chiến Thuật) | cân | Đưa thêm tướng vào ngưỡng gục khi tung AOE |
| Truy Sát (Chiến Thuật) | tâm ngắm | Nhắm Công hoặc Tốc cao nhất, có thể bỏ qua Khiêu khích |

**Quy ước:**
- Loại tướng gục và đang ẩn mình. Ưu tiên Khiêu khích trong nhóm còn lại, sau đó xét hành vi. Hòa hoặc không có người gây sát thương hợp lệ thì chọn theo thứ tự ô. Không có đích thì chờ. Tạo khiên và đòn toàn đội giữ luật riêng. Không mặc định mọi Chiến Thuật đều xuyên Khiêu khích.
- Quấy Rối xét thời điểm hành động, kể cả thay đổi do Nhanh, Chậm. Dự báo giả định lịch hiện tại tiếp tục, cập nhật lại sau mỗi thay đổi.
- Mỗi quái có bộ nhớ riêng kể từ lượt trước của nó. Chỉ mất HP mới tính; đòn bị khiên đỡ hết không ghi đè. Đòn lan, phản, diện rộng và đòn hạ gục đồng đội đều tính nếu thực sự gây mất HP. Đánh chính quái Báo Thù không xóa ký ức về đồng đội.
- Mỗi lần đến lượt, quái chọn hành động rồi xóa ký ức, kể cả khi tạo khiên, chờ hoặc bị Khiêu khích. Phản sát thương phát sinh sau đó tính cho lượt tiếp theo. Không truy ngược người đánh cũ.
- Ví dụ: Vô Ảnh đánh Lữ Khách khiến cả Lữ Khách và Giáp Trùng nhớ Vô Ảnh. Huyết Luyện đánh Giáp Trùng không đổi hai ký ức này. Nếu Huyết Luyện đánh Quỷ Nha, Giáp Trùng chuyển sang Huyết Luyện còn Lữ Khách vẫn nhắm Vô Ảnh.
- Trên sân hiện tiêu chí, hành động và đích. Đỏ khi Khiêu khích, xanh khi xem trước. Dự báo dùng bản sao trạng thái, hủy chọn không đổi đích thật. Nhật ký trận ghi người gây sát thương, nạn nhân và quyết định chọn đích.

[Mở] Bảng trọng số hành vi theo loài.

## 6. Giữa các trận [Thử 0.99.5]

- Sau khi thắng, lưu hồi chiêu của từng tướng còn sống, Chiến Ý của Huyết Luyện, trống Lôi Kiếp của Lục Thiểm, Tập Kích chưa dùng của Vô Ảnh và tối đa một Ấn của đội (hai Ấn giống nhau thì giữ một). Nút **Đội hình** trên bản đồ cho xem những gì còn lại.
- Chỉ lượt của chính tướng đó mới giảm hồi chiêu. Ô Nghỉ chân giữ nguyên tài nguyên và hồi chiêu. Đánh lại dùng đúng trạng thái lúc vào trận.
- Tập Kích do hạ địch cho Vô Ảnh ẩn thân và chí mạng ở lượt kế tiếp, kể cả khi lượt ấy thuộc trận sau. Ẩn thân từ Sát Cơ, Sơ Hở, Khiên thường, Thiêu Đốt và hiệu ứng tạm thời khác kết thúc cùng trận. Riêng Khiên từ Chiến Khôi được giữ khi còn đeo. Huyết Luyện vào trận ở thế Công.

## 7. Bỏ lượt [Thử 0.99.5]

- **Bỏ lượt** cho xem thứ tự hành động tiếp theo trước khi xác nhận. Tướng không đánh, không tiêu Ấn. Hồi chiêu, Thiêu Đốt và nội tại vẫn tính. Ví dụ Lục Thiểm mang 5 trống sang trận sau, trống thứ 6 đầu lượt được giữ khi bỏ lượt.
- Huyết Luyện ở thế Thủ dùng **Giữ thế**. Khi Ma Vũ Điểu ẩn trong sương, giữ nút **Chờ lượt** của cơ chế trụ đá.

## 8. Dưỡng thương [Thử 0.102.0]

- Chạm chân dung trên bản đồ hoặc mở **Đội hình → Dưỡng thương**. Chọn tối đa một tướng còn sống dưới ngưỡng hồi. Có thể đổi người hoặc hủy trước trận. Cần ít nhất một tướng khác còn sống để ra trận.
- Tướng nghỉ vắng mặt suốt trận kế tiếp, kể cả khi đánh lại hoặc tải lại. Đồng Sinh Giáp tạm ngừng liên kết với người nghỉ. Nếu mọi tướng trên sân gục, run kết thúc.
- Khi đội thắng, tướng nghỉ trở lại với **70% máu tối đa sau trang bị**, làm tròn gần nhất (Vô Ảnh còn 3/18 hay 10/18 đều trở lại 13/18). Giữ hồi chiêu, Chiến Ý, trống, Tập Kích và Khiên Chiến Khôi. Ấn của đội theo kết quả trận vừa đánh.
- Ô Nghỉ chân vẫn hồi máu theo luật riêng. Nếu đổi đồ hoặc hồi máu khiến tướng đạt ngưỡng, game tự hủy lựa chọn.
