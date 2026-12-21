# Bạch Dạ · các điểm chốt chi tiết

Bản nháp ghi từng điểm chủ dự án chốt khi bàn chi tiết thiết kế của Codex ([PR #34](https://github.com/kunka871/sliding-puzzle-game/pull/34), `thiet-ke/BACH-DA.md`). Bàn xong toàn bộ thì gộp vào thiết kế chính và sổ chốt, rồi Claude mới code.

## Đã chốt

| # | Điểm | Chốt | Nguyên văn |
|---|---|---|---|
| 1 | Lượng truyền qua Huyết Ti | Mỗi lần một đầu tơ **mất máu thật** (sau Khiên), đầu kia nhận **30%** lượng đó: là sát thương nếu đầu kia là địch, là hồi máu nếu là đồng minh. Đánh vào Khiên thì không truyền. | "Chỉ 30% thôi" |
| 2 | Vòng lặp | Sát thương và hồi máu qua tơ **không truyền tiếp**. Đề xuất kèm (chưa nghe phản đối): không kích hiệu ứng khi trúng đòn (Kim Lôi Thương, Giáp phản sét, Dấu Lôi, đốm gió, Địa chấn). | "ko truyền đi truyền lại" |
| 3 | Chỉ số gốc | **Máu 27 điểm → 270 · Công 28 điểm → 40 · Tốc 45 điểm → 9** (đủ 100 điểm, Nhân tộc không thưởng). [Thử]: đo bot khi code xong, xem lại khi chốt giá Tốc. Thay đề xuất của Codex (250 / 30 / Tốc 10; 25 điểm Công chỉ dùng được 21). | "Tôi muốn tốc 9, còn lại công 40 cũng dc" |

## Còn bàn (theo thứ tự)

1. Hồi chiêu hoặc giá của Thao Túng.
2. Hồi chiêu và thời hạn của Thiên Hạ Đồng Mệnh.
3. Thời hạn của tơ.
4. Boss có bị Thao Túng không, đòn nào.
5. Thao Túng so với Khiêu khích; ai bị quái Trả Đũa, Báo Thù nhớ.
6. Đồng Sinh Giáp khi người đeo cũng có tơ.
7. Tên "Huyết Ti" (trùng chữ Huyết với Huyết Luyện).

## Ghi chú kèm

- **Luật chẵn lẻ Tốc** (phe mình chẵn, địch lẻ; `thiet-ke/CHIEN-DAU.md`, `thiet-ke/CAN-BANG.md`): Tốc 9 của Bạch Dạ phá luật này. Thực tế code đã phá từ trước (quái Tốc 8, 4, 2.5). Đề xuất (chưa nghe phản đối): bỏ luật chẵn lẻ, giữ bước đổi 2; trùng thời điểm thì Tốc cao đi trước, cùng Tốc thì phe mình trước rồi theo thứ tự đội (đúng như code đang chạy).

