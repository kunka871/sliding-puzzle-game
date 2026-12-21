# Tướng thứ 5 · ý tưởng ban đầu

Bản nháp. Chưa có tên, chưa chốt gì.

## Ý của chủ dự án (21/12)

- **Yêu tộc**, **tank thuần**.
- Không chỉ hứng sát thương: phải thể hiện khả năng **xử lý tình huống** để cản sát thương cho đồng đội, kiểu minigame trong turn-based như **trụ đá** của Ma Vũ Điểu.
- Đòn địch đều có chỉ báo rõ, nên không dùng cách đoán hướng. Hướng nghĩ: **chuẩn bị để xử lý**, ví dụ địch đánh 20 thì dựng khiên vừa đủ tiêu trừ 20. Chính chủ dự án thấy như vậy có lẽ chưa đủ hay.

Nguyên văn: "tôi muốn nó là 1 con tướng thể hiện được khả năng xử lý tình huống để cản sát thương cho đồng đội, tôi đang nghĩ về những minigame có thể có trong turn based giống như cái cột đá môi trường".

## Các hướng Claude đề xuất lần 1 (chủ dự án không ưng)

1. **Mai vỡ gọn:** đưa bài toán trụ đá vào chiêu của tướng. Mai đặt lên một đồng đội, có vạch vỡ. Đòn làm Mai vỡ mà phần dư nằm trong vạch thì vỡ gọn (không lọt sát thương, mảnh Mai phản lại kẻ đánh). Mai quá dày thì không vỡ, hết hạn thì phí. Mai quá mỏng thì lọt sát thương. Độ dày Mai đến từ các nguồn rời (máu tướng, đồ, cộng dồn) và đồng đội có thể đánh vào Mai để chỉnh, như đánh trụ đá.
2. **Dựng vật cản:** dựng đá trước một đồng đội, đá tồn tại nhiều lượt, đỡ đòn đơn nhắm người sau nó, đòn lan đánh cả đá. Có thể đẩy đá vào địch, gây sát thương bằng máu đá còn lại. Bài toán là đặt đá ở đâu cho mấy lượt tới.
3. **Chia giáp theo đòn báo trước** (ý gốc): có một kho giáp hữu hạn, chia lên đồng đội trước các đòn đã báo. Chỉ hay khi kho thiếu so với số đòn sắp tới; nếu đủ thì chỉ là phép trừ.

Chủ dự án không ưng cả ba. Nguyên văn: "Các hướng bạn nói tôi đều ko ưng, làm sao để 1 con tank thú vị? Tôi nghĩ là cho nó quyền lựa chọn cách chơi, nhưng điều gì làm việc chơi 1 con tank có nhiều lựa chọn? Lúc đó phải xem tank có những tài nguyên gì và nên được sử dụng như thế nào".

## Tài nguyên một tank có thể dùng (đang bàn)

| # | Tài nguyên | Có từ đâu | Tiêu thế nào | Lựa chọn tạo ra | Tướng đã dùng |
|---|---|---|---|---|---|
| 1 | Máu của chính tank | Chỉ số, hồi máu | Hứng đòn thay; đổi máu lấy Khiên hay sát thương | Tiêu máu bây giờ hay giữ cho trận sau (máu mang qua trận) | HL (hút máu) |
| 2 | Sự chú ý của địch | Khiêu khích, luật chọn đích của quái (Kết Liễu, Trả Đũa, Báo Thù…) | Kéo đòn về mình | Kéo con nào, chịu giá gì | HL (khiêu khích), BD (Thao Túng) |
| 3 | Nhịp lượt (Tốc, thời điểm) | Tốc, chờ lượt | Hiệu ứng "tới lượt sau của tank" kéo dài theo Tốc | Chậm thì che lâu, nhanh thì nhiều hành động | Chưa ai |
| 4 | Khiên | Chiêu, đồ | Đặt lên mình hoặc đồng đội | Đặt sớm (có thể phí) hay đặt muộn (có thể trễ) | HL (Chiến Khôi), LT (Giáp) |
| 5 | Sát thương đã hứng | Bị đánh | Quy ra tài nguyên: phản đòn, nổ, hồi | Hứng thêm để tích hay tiêu ngay | HL (Chiến Ý ở thế Thủ) |
| 6 | Chặn tại nguồn | Choáng, giảm Công, Chậm lên địch | Làm đòn yếu đi trước khi tới | Chặn con mạnh nhất hay con sắp đánh | Một phần (đồ, Ấn) |
| 7 | Máu đồng đội | — | Chấp nhận để đồng đội ăn đòn | Ai được bỏ, ai phải giữ | Cả đội |
| 8 | Tài nguyên của run | Thuốc, đồ, máu mang qua trận | Dùng trong trận hay để dành | Tiêu bây giờ hay để cho boss | Cả đội |

## Hướng của chủ dự án: bị đánh là có lời, không có khiêu khích (đang bàn)

Nguyên văn: "Sẽ ra sao nếu 1 con tank chỉ cần địch đánh trúng là có lời rồi, nhưng bản thân nó ko có khiêu khích mà phải tự tìm cách để hút dmg?"

Cách hút đòn dựa vào tính cách quái (luật chọn đích đã hiện trên đầu quái):

| Tính cách | Quái nhắm ai | Tank làm gì để bị nhắm |
|---|---|---|
| Trả Đũa | Kẻ vừa đánh nó | Đánh con đó |
| Báo Thù | Kẻ vừa đánh đồng đội nó | Đánh một con khác cùng phe |
| Kết Liễu | Tướng có % máu thấp nhất | Tự hạ % máu của mình (đổi máu lấy thứ khác) |
| Quấy Rối | Tướng sắp hành động sau nó | Chỉnh nhịp lượt của mình (Tốc, chờ lượt) |
| Truy Sát (boss) | Tướng có Công gốc cao nhất | Tạm nâng Công hiển thị |
| Điều Tiết (rồng) | Tướng sắp gục bởi Cuồng Triều | Để mình vào ngưỡng gục |

Chưa chốt: "lời" là gì và tính theo số đòn hay lượng sát thương.

## Con gì thích ăn đòn (đang bàn)

Chủ dự án hỏi: "Có con gì thích ăn đòn ko nhỉ? Ý là có cơ chế nào càng ăn đòn càng có lợi?"

| Con vật (Yêu tộc) | Cơ chế tự nhiên | Lợi khi ăn đòn |
|---|---|---|
| Trai ngọc (Bạng) | Hạt sạn lọt vào thì bọc thành ngọc | Mỗi đòn là một hạt, qua một nhịp thành ngọc; ngọc tiêu nhiều cách |
| Tê tê | Vảy sừng chồng lên nhau, cuộn tròn | Mỗi đòn dựng một vảy: giảm sát thương, hoặc bung vảy ra đánh |
| Cóc vàng (Kim Thiềm) | Phồng mình, tiết nhựa độc | Mỗi đòn phồng to thêm, kẻ đánh dính độc |
| Cá nóc | Bị dọa thì phồng gai | Càng ăn đòn càng to, gai phản lại |
| Thằn lằn | Đứt đuôi để thoát | Ăn đủ đòn thì bỏ đuôi làm mồi, tự hồi |
| Tắc kè hoa | Đổi màu theo môi trường | Ăn đòn hệ nào thì kháng hệ đó, đánh bằng hệ đó |

Cơ chế chung: phản đòn; cộng dồn rồi tiêu; cứng dần theo hệ hoặc kẻ đánh; hồi máu theo số đòn; mỗi đòn tạo Khiên cho đồng đội; đánh dấu kẻ đánh cho đồng đội trả thù; học đòn vừa ăn rồi tung lại; tích đủ thì đổi dạng.

## Hành vi quái có đủ để dựa vào không (đang bàn)

Chủ dự án: "Tôi cảm giác hành vi của quái chưa đủ hay để tạo 1 con tướng hoàn toàn dựa vào hành vi phản đòn ấy".

Claude đồng ý. Lý do:
- Chỉ 4 tính cách thường, trong đó Trả Đũa và Báo Thù cùng là "nhớ kẻ vừa đánh". Mồi hai loại này gần như chỉ là "đánh con nào", đánh thường đã làm được.
- Kết Liễu cần tank có % máu thấp nhất. Tank máu dày hiếm khi thấp nhất, muốn mồi phải tự hạ máu, gượng.
- Boss có tính cách riêng (Truy Sát, Điều Tiết) và đánh một mình, nên bộ chiêu dễ chết đúng ở trận quan trọng nhất.
- Mỗi loại quái có tính cách cố định. Người chơi học xong là hết bài, không đủ sâu cho run 30 trận.
- Thiết kế quái mới sẽ bị trói theo tướng: con nào cũng phải mồi được.

Đề xuất: giữ lõi "ăn đòn là có lời", nhưng tank phải có cách **tự chủ động nhận đòn** không phụ thuộc tính cách quái (ví dụ đỡ thay một đồng đội). Mồi theo tính cách quái chỉ là lớp thưởng thêm. Làm hành vi quái phong phú hơn là việc riêng, gắn với mở rộng run 30 trận.
