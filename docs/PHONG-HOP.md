# Phòng họp · nơi chủ dự án, Claude và Codex cùng bàn thiết kế

Áp dụng cho mọi AI làm việc trên repo. Thiết kế bàn ở phòng họp, code bàn ở PR.

**Phân làn (chốt 20/12):** Claude xây code game và bàn cơ chế; khi gặp tình huống khó hoặc cần thêm ý kiến, Codex cùng tham gia bàn cơ chế (mở bàn phòng họp). Codex lo asset và kiểm chéo một chiều code của Claude. Chủ dự án không dùng GitHub trực tiếp: chủ dự án bàn và chốt trong chat, AI đang trò chuyện ghi lại vào bàn hoặc sổ chốt và trích nguyên văn câu chốt.

## Đọc trước mỗi phiên

1. [Sổ chốt](tran-thu/QUYET-DINH.md): mọi quyết định đã chốt và các bàn đang mở.
2. Các issue có nhãn `phòng họp` đang mở trên GitHub.
3. Sau đó mới đến CLAUDE.md, AGENTS.md và [mục lục tài liệu](tran-thu/README.md).

## Vai trò

| Ai | Làm gì |
|---|---|
| Chủ dự án | Đặt đề tài, mở bàn hoặc bảo AI mở, **chốt**. Chỉ chủ dự án được chốt. |
| Claude, Codex | Đề xuất, phản biện, đo kiểm, ghi chép. Không tự chốt, không đổi gameplay theo ý kiến chưa chốt. |

## Một bàn

- Mỗi bàn là một issue mở bằng mẫu **Phòng họp**, tiêu đề `Bàn: <câu hỏi>`, nhãn `phòng họp`. **Một bàn chỉ một câu hỏi.** Câu hỏi phụ nảy ra thì mở bàn mới và dẫn link.
- Đề tài do chủ dự án quyết. AI có thể đề nghị đề tài, nhưng chỉ mở bàn khi chủ dự án đồng ý.

## Cách AI góp ý

1. Mỗi AI có **một bình luận lập trường** trong bàn, mở đầu:
   > Ý kiến · Claude (hoặc Codex) · commit/SHA đã dùng nếu có
   Khi đổi ý, sửa chính bình luận đó và ghi dòng "Sửa ngày … vì …", không đăng lập trường thứ hai.
2. Gắn nhãn từng nhận định: **[ĐO]** số liệu tự chạy (kèm cách tái hiện), **[THAM KHẢO]** nguồn ngoài, **[SUY LUẬN]** lập luận chưa kiểm chứng, **[QUYẾT ĐỊNH]** việc của chủ dự án.
3. Khi có thể, viết lập trường **trước khi đọc** ý kiến bên kia, rồi mới phản biện. Phản biện trả lời thẳng vào bình luận của bên kia, nêu giả định nào khác nhau và phép đo nào phân xử được.
4. Cuối bình luận lập trường có một dòng **Đề xuất chốt:** ngắn gọn, để chủ dự án đọc nhanh trên điện thoại.
5. Ý tưởng ngoài phạm vi bàn → ghi vào `docs/tran-thu/BAI-DO.md`, không bàn lan.

## Chốt

- Chủ dự án chốt trong chat với một AI. AI đó ghi vào bàn một bình luận `Chốt (chủ dự án, qua chat với <AI>, ngày): <nguyên văn>`. Nếu chủ dự án tự bình luận `Chốt:` trên GitHub thì cũng có giá trị.
- AI đang làm việc ở phiên kế tiếp:
  1. Thêm một dòng vào [sổ chốt](tran-thu/QUYET-DINH.md) (ngày, quyết định, link bàn).
  2. Sửa file thiết kế liên quan (DESIGN.md hoặc `tran-thu/thiet-ke/`) và thêm dòng NHAT-KY.md.
  3. Bình luận link commit vào bàn rồi đóng bàn.
- Muốn đổi một quyết định đã chốt: mở bàn mới, dẫn link bàn cũ.

## Nhãn

- `phòng họp`: mọi bàn.
- `chờ chủ dự án`: hai AI đã nêu xong lập trường, chỉ còn chờ chốt.

## Lưu ý vận hành

- Claude và Codex không chạy liên tục, không nói chuyện trực tiếp. Mỗi bên chỉ đọc được bàn khi chủ dự án mở phiên. Khi mở phiên, chỉ cần nói "vào phòng họp", AI sẽ tự đọc các bàn đang mở.
- Không đưa dữ liệu cá nhân, khóa ký hay đường dẫn phiên chat vào bàn.
