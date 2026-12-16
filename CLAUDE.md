# Ghi nhớ chung cho dự án (đọc đầu tiên)

Ưu tiên đọc docs/tran-thu/GAME-DESIGN-ACT-1.md cho các quyết định sau 0.93.

Bản thử 0.94 · Xem quy ước thử nghiệm trong GAME-DESIGN-ACT-1.md. Để đối chiếu hành vi cũ, đọc docs/tran-thu/BAN-GIAO-0.93.md trước khi tiếp tục phần hành vi quái.

File này dành cho mọi phiên AI làm việc trên repo. Đọc hết trước khi làm gì.

Trước khi làm việc hoặc review, đọc phần **Làm song song** và **Review chéo** trong [AGENTS.md](AGENTS.md). Claude dùng nhánh riêng và review PR do Codex viết.

## Repo này là gì

Bộ game mobile nhỏ viết bằng HTML5 + JS, đóng gói APK Android qua WebView (không dùng Gradle).
Dự án chính hiện tại: **Luân Hồi Đạo** (tên cũ "Trận Thử"; thư mục và mã gói vẫn giữ `tran-thu`), game roguelike chiến thuật theo lượt trên điện thoại (`games/tran-thu`).

## Source of truth

| Nội dung | File | Ghi chú |
|---|---|---|
| Thiết kế hiện hành | `docs/tran-thu/DESIGN.md` | **Nguồn chuẩn duy nhất.** Mâu thuẫn với chỗ khác thì file này đúng |
| Nhật ký quyết định + phiên bản | `docs/tran-thu/NHAT-KY.md` | Ghi theo ngày, mới nhất ở trên |
| Kế hoạch tổng, giai đoạn hiện tại | `docs/tran-thu/KE-HOACH.md` | Đọc để biết đang làm gì tiếp |
| Bãi đỗ ý tưởng | `docs/tran-thu/BAI-DO.md` | Ý tưởng hay nhưng chưa làm; chỉ mở lại khi chủ dự án đồng ý |
| GDD trình bày (Claude Doc) | link trong DESIGN.md | Bản đọc cho người; **có phần cũ đã lỗi thời**, luôn đối chiếu DESIGN.md |
| Bản chơi thử | `games/tran-thu/index.html` | Có thể đi sau thiết kế; xem phiên bản trong NHAT-KY.md |

Mỗi khi chốt một quyết định: ghi vào `DESIGN.md` (sửa phần liên quan) **và** thêm một dòng vào `NHAT-KY.md`.

## Cách làm việc với chủ dự án

- Trả lời tiếng Việt, xưng "bạn/mình"; thuật ngữ kỹ thuật tiếng Anh khi cần. Ngắn gọn, thẳng thắn.
- Chủ dự án không phải lập trình viên, giỏi ý tưởng và "băm" trên một bản có sẵn, yếu khâu vận hành. AI lo phần vận hành: ghi chép, giữ thứ tự, chống lan man.
- **Bàn và chốt từng điểm một.** Mỗi lượt chỉ hỏi một câu, có đề xuất kèm lý do. Không dồn nhiều câu hỏi.
- **Chốt xong mới sửa code.** Không tự ý đổi bản chơi thử khi thiết kế đang bàn.
- **Prompt gen ảnh viết bằng tiếng Việt** (chủ dự án cần đọc được; ChatGPT/Gemini hiểu tốt tiếng Việt). Thuật ngữ khó dịch thì giữ tiếng Anh trong ngoặc.
- Ý tưởng ngoài phạm vi đang bàn → ghi vào `BAI-DO.md`, không làm ngay.
- Không bê nguyên cơ chế game khác; được tham khảo nhưng phải khớp luật của game này.

## Kỹ thuật

- Build APK: `bash tools/build-apk.sh games/<tên>` → `dist/<tên>-<VNAME>.apk`. Cấu hình ở `games/<tên>/game.conf` (PKG, LABEL, VCODE, VNAME, BG).
- Keystore `release.keystore` **không bao giờ commit** (đã có trong .gitignore).
- Kiểm thử: Playwright headless gọi thẳng hàm JS của trang (bot tự đánh, chụp màn hình). Bản chơi thử có nút ⚙ "Hộp cát" cho bot chạy hàng trăm trận.
- Không đưa tên, email hay thông tin cá nhân của chủ dự án vào repo.
