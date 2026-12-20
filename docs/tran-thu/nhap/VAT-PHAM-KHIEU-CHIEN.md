# Path of Infinity · Năm ý tưởng vật phẩm để bàn lần lượt

Bản nháp 19/12/2026. Món 1 đã chốt loại vật phẩm, cách chọn đấu sĩ và điều kiện thắng. Tên và phần thưởng vẫn đang bàn. Bản 0.103.0 đã đưa món đầu vào chơi thử theo [DESIGN](../thiet-ke/VAT-PHAM.md#sinh-tử-chiến-thư-chốt-luật-1912-thưởng-thử-01030). Bốn ý tưởng còn lại chưa triển khai.

## 1. Sinh Tử Chiến Thư · tên tạm

Một phong thư khiêu chiến buộc vào mũi tên, bắn sang trận tuyến đối phương.

### Luật đã chốt

- **Vật phẩm tiêu hao** — Mỗi cuộc quyết đấu tiêu hao một phong Chiến Thư, dù thắng hay thua. Nếu còn thư, người chơi có thể cử lại đấu sĩ đã thắng.
- Mỗi phe chọn kín một đấu sĩ của mình. Người chơi tự chọn. AI cử người mà nó đánh giá có cơ hội thắng cao nhất, hoàn toàn không biết lựa chọn của người chơi. Chỉ công khai khi cả hai đã chọn xong.
- Có thể khiêu chiến cả miniboss và boss cuối Act, gồm Địa Hỏa Long và Ma Vũ Điểu. Nếu boss đứng một mình, nó đương nhiên ứng chiến. Nếu có đồng đội, AI vẫn chọn kín theo luật chung.
- Hai đấu sĩ đánh tay đôi. Ai có Tốc cao hơn ra đòn trước. Bên thua mất đấu sĩ đó.
- Phe thắng được thưởng sau cuộc đấu.

### Đề xuất để thử, chưa chốt

- Trừ một phong thư khi cuộc đấu bắt đầu. Hủy trước khi xác nhận chọn đấu sĩ thì vẫn giữ thư.
- AI khóa lựa chọn trước khi mở màn chọn của người chơi. Có thể so cơ hội thắng trung bình của từng ứng viên trước mọi đấu sĩ hợp lệ bên người chơi.
- Hai đấu sĩ mang theo máu, khiên, hồi chiêu và hiệu ứng hiện tại. Các đơn vị còn lại tạm dừng và không can thiệp. Người thắng trở về với trạng thái còn lại.
- **Sĩ khí** — Toàn bộ đơn vị còn sống của phe thắng, kể cả đấu sĩ, tăng 1 Công đến hết trận hiện tại. Áp dụng cho cả hai phe theo cùng một luật. Không cộng dồn, không mang sang trận sau. Tính trước bước làm tròn cuối.
- Khi boss đứng một mình, hạ được nó là thắng trận ngay nên Sĩ khí không còn dịp phát huy. Nếu boss thắng và đội người chơi vẫn còn người, chính boss sẽ hưởng Sĩ khí trong phần còn lại của trận.
- Còn cần bàn cách xử lý Tốc bằng nhau, cả hai cùng gục, trận đấu kéo dài và việc dùng thư có tốn lượt hay không.

**Hướng cũ đã gác lại** — Sinh Tử Khế từng dùng cược máu để so sát thương trong ba lượt hoặc cược vào khả năng dùng Khiên đỡ trọn một đòn.

## 2. Đoạt Hồn Linh · gác lại

Phải theo dõi liên kết giữa hai đơn vị và chờ năm lượt mới phân thắng thua. Giữ ý tưởng để tham khảo.

> *“Chuông reo ba tiếng. Kẻ còn giữ nó sẽ phải trả lời.”*

Người dùng giữ chuông trước. Khi người giữ gây sát thương trực tiếp lên đối thủ đã chọn, chuông chuyển chủ và mạnh hơn. Đến mốc định trước trên thanh lượt, chuông nổ trên người đang giữ nó.

## 3. Phá Quân Kỳ · gác hướng trận pháp để dành cho boss

> *“Hai quân cùng dựng một ngọn cờ, đến cuối cùng chỉ một bên được mang về.”*

**[Huyết Sát Kỳ · ý tưởng cho boss tương lai](../BAI-DO.md#huyết-sát-kỳ)** — Cắm cờ giữa chiến trường. Mỗi khi một đơn vị bất kỳ mất máu, máu của đơn vị đó vẽ thêm một phần trận pháp dưới chân cờ.

**Bản nháp Tụ Huyết khi còn là vật phẩm** — Cứ một máu thực mất thì cờ tích một điểm, tối đa 12. Khiên hấp thụ hết đòn thì cờ không nhận gì. Hiện số máu tích được trên cờ. Ngay khi cờ có máu, bất kỳ đơn vị nào của cả hai phe cũng có thể dùng lượt của mình để nhổ cờ và tự hồi bằng số điểm đã tích, tối đa đến đầy máu. Trận pháp tan ngay khi có người nhổ cờ. Cần cân nhắc chi phí cắm cờ và cách AI quyết định giành cờ.

**Phương án tranh lượt trước đó** — Dùng một lượt để dựng cờ giữa sân. Đơn vị đầu tiên của bất kỳ phe nào hạ được đối thủ sẽ giành cờ và được hành động thêm một lần ngay sau đó. Cờ biến mất sau khi có người đoạt cờ.

**Bản đầu** — Hai bên khởi đầu với ba điểm mỗi bên. Gây sát thương trực tiếp lên đối thủ để cướp một điểm, tối đa một điểm mỗi hành động. Ai chiếm đủ sáu điểm trước được thêm một lượt, bên thua bị choáng một lượt.

## 4. Thế Mệnh Phù · hướng thay thế đang đề xuất

> *“Trên lá phù viết tên người được cứu. Kẻ điểm chỉ mới là người trả giá.”*

Chọn một đồng đội khác để bảo vệ. Lần tới người đó sắp gục vì một đòn của địch, lá phù cháy và người dùng nhận thay trọn đòn, kể cả khi chính mình có thể gục. Đòn nhẹ vẫn đi qua như thường. Nếu là đòn diện rộng, người dùng chịu cả phần của mình lẫn phần nhận thay. Đề xuất dùng một lần trong trận, chưa chốt cách kích hoạt.

### Đồng Quy Ấn · gác bản cũ

Tác động lên quá nhiều cơ chế cùng lúc, chủ yếu khuyến khích dồn sát thương trước khi địch kịp đáp trả.

> *“Muốn lấy mạng ta, trước hết hãy đặt mạng mình lên bàn cân.”*

Hai bên mất Khiên, bị cấm hồi máu và chịu thêm 50% sát thương. Kéo dài đến khi một bên gục hoặc mỗi bên đã đi ba lượt. Nếu có người gục, người còn sống được hồi toàn bộ máu đã mất trong thời gian hiệu lực.

## 5. Thiên Bình Sinh Tử · chờ bàn

> *“Trời đất vốn công bằng. Chỉ có kẻ đặt vật lên bàn cân mới biết mình đã đánh cược điều gì.”*

Mỗi bên đặt cược một phần máu tối đa. Sát thương làm cán cân nghiêng về phía người gây ra. Vượt giới hạn khiến cán cân lật ngược về phía đối thủ. Sau ba lượt riêng mỗi bên, bên chiếm ưu thế nhận toàn bộ tiền cược dưới dạng Khiên.
