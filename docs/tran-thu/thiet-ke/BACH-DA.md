# Bạch Dạ · Nhân tộc

**Tướng thứ tư · Chưa cài vào game.** [Chốt] là quyết định của chủ dự án ngày 21/12. [Mở] là đề xuất hoặc câu hỏi cần bàn, chưa có kết quả chơi thử.

## Vai trò và chỉ số [Chốt]

Bạch Dạ là một khôi lỗi sư dùng **Huyết Ti** để điều khiển người sống. Trong đội ba người, hắn có thể thay một tướng gây sát thương hoặc một tướng đỡ đòn. Người chơi chọn giữa duy trì liên kết để hồi máu, truyền sát thương và cắt tơ để đổi mục tiêu hành động của địch.

| Chỉ số | Điểm phân bổ | Giá trị đầu trận khi chưa có đồ |
|---|---:|---:|
| Máu | 25 | 250 |
| Công | 25 | 30 |
| Tốc | 50 | 10 |

Tổng 100 điểm theo [quy tắc cân bằng](CAN-BANG.md). Nhân tộc dùng công thức cơ bản. Tốc 10 giúp Bạch Dạ sớm nối đủ hai đầu tơ. Công thấp khiến phần lớn hiệu quả phụ thuộc vào cách chọn cặp.

## Se Duyên · Nội tại [Chốt]

**Huyết Ti** nằm trong mô tả nội tại. Đánh thường giữ tên và biểu tượng chung. Mỗi đòn đánh thường gắn một sợi tơ lên mục tiêu, gây sát thương bằng **100% Công** nếu chọn địch hoặc hồi máu bằng **100% Công** nếu chọn đồng minh.

Bạch Dạ duy trì tối đa hai mục tiêu gốc. Khi chọn mục tiêu thứ ba, mục tiêu được nối sớm nhất mất tơ. Khi đủ hai đầu tơ, mỗi lần một bên chịu đòn sẽ tác động lên bên kia. Người chịu đòn vẫn chịu đủ sát thương theo luật trận đấu.

| Cặp | Bên chịu đòn | Hiệu ứng ở đầu kia |
|---|---|---|
| Hai đồng minh | Một trong hai | Đồng minh còn lại hồi máu |
| Hai địch | Một trong hai | Địch còn lại chịu sát thương |
| Một đồng minh và một địch | Đồng minh | Địch chịu sát thương |
| Một đồng minh và một địch | Địch | Đồng minh hồi máu |

## Thao Túng · Chiêu 1 [Chốt]

1. Chọn một kẻ địch có Huyết Ti. Chỉ cần một sợi trên chính kẻ đó.
2. Hiển thị hành động tiếp theo của nó để người chơi chọn lại mục tiêu. Đích mới không cần có tơ.
3. Khi xác nhận, tiêu hao tơ trên kẻ bị thao túng. Đến lượt của nó, nó thực hiện hành động đã hiển thị lên đích mới.

Giữ **100% hiệu lực gốc**. Quái vẫn là người thực hiện hành động. Đòn đơn có thể đánh đồng đội của quái, đòn nhiều mục tiêu có thể đánh phe quái, hiệu ứng có lợi có thể chuyển sang phe người chơi. Áp dụng luật sát thương thông thường. Nếu công thức dựa trên người nhận thì tính lại theo người nhận mới. Ví dụ, Khiên bằng 20% máu tối đa chuyển sang Huyết Luyện có 400 máu tối đa sẽ cho 80 Khiên trước thưởng Quỷ.

## Thiên Hạ Đồng Mệnh · Chiêu 2 [Chốt]

Mở rộng các liên kết sẵn có. Bạch Dạ không trực tiếp gây sát thương khi dùng chiêu.

| Hai đầu tơ gốc | Mạng liên kết sau khi thi triển |
|---|---|
| Một đồng minh và một địch | Đồng minh nối với tối đa **ba địch**, tính cả địch ban đầu. Đồng minh chịu đòn thì từng địch nhận sát thương qua tơ. Mỗi địch chịu đòn đều hồi máu cho đồng minh. Các địch không nối với nhau. |
| Hai địch | **Toàn bộ địch** nối từng đôi với nhau. Mỗi địch chịu đòn truyền sát thương tới từng địch còn lại. |

## Thông số đề xuất để thử [Mở]

| Cơ chế | Giá trị đề xuất |
|---|---|
| Se Duyên | Đồng minh mất máu truyền 50%. Địch mất máu truyền 20%. Tính riêng cho mỗi đầu nhận. |
| Thao Túng | Tốn lượt, hồi 4 lượt của Bạch Dạ. Chỉ đổi đích của hành động kế tiếp. |
| Thiên Hạ Đồng Mệnh | Tốn lượt, hồi 3 lượt của Bạch Dạ. Dùng cùng tỷ lệ với Se Duyên. Tơ mở rộng biến mất vào **đầu lượt kế tiếp của Bạch Dạ**. Giữ các tơ gốc còn hiệu lực. |

- Cho phép Bạch Dạ nối tơ và hồi máu cho bản thân. Trong trận, tơ gốc tồn tại đến khi bị thay thế, tiêu hao hoặc người mang tơ chết.
- Tính lượng truyền từ máu thực mất sau Khiên, bỏ phần sát thương dư. Hồi máu theo luật chung, gồm thưởng tộc và giới hạn máu tối đa.
- Mỗi nhát trúng có thể kích hoạt tơ. Không giới hạn số lần trong lượt. Sát thương do tơ truyền không kích hoạt lại Huyết Ti. Với đòn nhiều nhát, dùng [quy tắc làm tròn của trận đấu](CHIEN-DAU.md) để tránh sai số tích lũy.

## Tình huống kiểm tra khi triển khai

Các ví dụ dùng chỉ số gốc, không có trang bị. Các dòng ghi [Mở] minh họa kết quả nếu dùng thông số đề xuất. Giả định đủ máu để chịu đòn và đủ máu thiếu để hồi, không có Khiên nếu không ghi khác.

| Thao tác | Kết quả cần kiểm tra |
|---|---|
| Đánh thường lần lượt lên đồng minh A, địch B, địch C | A được hồi 30 trước thưởng tộc. Đòn đánh lên B và C có sát thương cơ bản 30. Sau lần thứ ba chỉ B và C còn tơ. |
| Chỉ địch B có tơ, B sắp đánh một mục tiêu | Thấy hành động trước khi xác nhận. Chọn được địch C chưa có tơ. B mất tơ và đánh C đúng lượt của B. |
| Quái sắp tạo Khiên 20% máu tối đa, đổi đích sang Huyết Luyện | 80 Khiên cơ bản, 96 sau thưởng Quỷ 20%. |
| [Mở] Hai đồng minh nối nhau, A nhận đòn 100 có Khiên đỡ 40 | A mất 60 máu. B hồi 30 trước thưởng tộc. |
| [Mở] Huyết Luyện nối với một địch, lần lượt mỗi bên mất 100 máu do đòn trực tiếp | Lần đầu địch nhận 50 sát thương từ tơ. Lần sau Huyết Luyện hồi 20, thành 24 sau thưởng Quỷ. Không truyền ngược. |
| [Mở] Một đồng minh nối ba địch, đồng minh mất 100 máu | Mỗi địch nhận 50 sát thương. Nếu cả ba địch sau đó cùng mất 100 máu mỗi con do đòn diện rộng, đồng minh hồi tổng cộng 60 trước thưởng tộc. |
| [Mở] Ba địch nối từng đôi, mỗi con mất 100 máu do cùng một đòn | Mỗi con nhận thêm 20 từ mỗi con còn lại, tổng cộng mất 140 mỗi con. Không có lượt truyền tiếp theo. |

## Cần bàn với chủ dự án [Mở]

1. Chọn lại mục tiêu đang mang tơ có đổi thứ tự hai sợi không? Đòn tạo sợi thứ hai có kích hoạt liên kết ngay không?
2. Thiên Hạ Đồng Mệnh xử lý thế nào khi hai đầu đều là đồng minh? Nếu có hơn ba địch thì ai chọn hai địch bổ sung?
3. Thao Túng có cho quái tự đánh mình không? Áp dụng thế nào với tinh anh, miniboss và boss, đặc biệt khi chỉ còn một địch?
4. Nếu đích mới chết hoặc trở nên không hợp lệ trước lượt quái, hành động đã chọn xử lý thế nào?
5. Khi Bạch Dạ chết, tơ và lệnh Thao Túng đang chờ có còn hiệu lực không?
6. Sát thương truyền tương tác thế nào với Khiên bên nhận, Dấu Lôi, Kim Lôi Thương, Chiến Ý và phản ứng của quái?

## Hình ảnh và thao tác [Mở]

Khôi lỗi sư nam, phong cách Trung Hoa cổ, vẻ ma mị. Tơ đỏ máu đi từ đầu ngón tay. Đánh dấu thứ tự hai đầu tơ để người chơi biết sợi nào sắp bị thay. Khi truyền hiệu ứng, ánh sáng chạy theo chiều truyền. Thao Túng dùng động tác giật dây. Với Thiên Hạ Đồng Mệnh, Bạch Dạ xòe tay để các sợi tơ tỏa ra như một đóa sen máu.
