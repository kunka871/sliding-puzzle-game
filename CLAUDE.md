# Ghi nhớ chung cho dự án (đọc đầu tiên)

## Phân làn và nơi bàn (chốt 20/12)

- **Claude** xây toàn bộ code game, bàn cơ chế với chủ dự án, đo cân bằng (`tools/budget`), build APK. Chỉ Claude sửa code game.
- **Codex** thiết kế asset (hình, giao diện, âm thanh), kiểm chéo một chiều code của Claude, và cùng bàn cơ chế khi gặp tình huống khó hoặc cần thêm ý kiến.
- Chủ dự án không dùng GitHub: bàn và chốt trong chat. Xem [phòng họp](docs/PHONG-HOP.md) và [sổ chốt](docs/tran-thu/QUYET-DINH.md).
- Lịch sử bàn giao cũ (v0.89 → v1.0.2) nằm trong các PR #1–#10 (đã gộp hoặc đóng).

## Repo này là gì

Bộ game mobile nhỏ viết bằng HTML5 + JS, đóng gói APK Android qua WebView (không dùng Gradle).
Dự án chính hiện tại: **Path of Infinity** (tên cũ "Trận Thử"; thư mục và mã gói vẫn giữ `tran-thu`), game roguelike chiến thuật theo lượt trên điện thoại (`games/tran-thu`).

## Tài liệu

Mục lục đầy đủ: [`docs/tran-thu/README.md`](docs/tran-thu/README.md). Tóm tắt:

| Nội dung | File | Ghi chú |
|---|---|---|
| Thiết kế hiện hành | `docs/tran-thu/DESIGN.md` + `docs/tran-thu/thiet-ke/` | **Nguồn chuẩn duy nhất.** Mâu thuẫn với chỗ khác thì đây đúng. Nhãn [Chốt] / [Thử] / [Mở] |
| Sổ chốt | `docs/tran-thu/QUYET-DINH.md` | Một dòng mỗi quyết định của chủ dự án, cùng các câu hỏi đang mở |
| Nhật ký quyết định + phiên bản | `docs/tran-thu/NHAT-KY.md` | Ghi theo ngày, mới nhất ở trên |
| Kế hoạch tổng, giai đoạn hiện tại | `docs/tran-thu/KE-HOACH.md` | Đọc để biết đang làm gì tiếp |
| Bãi đỗ ý tưởng | `docs/tran-thu/BAI-DO.md` | Ý tưởng hay nhưng chưa làm; chỉ mở lại khi chủ dự án đồng ý |
| Bản nháp chờ duyệt | `docs/tran-thu/nhap/` | Chốt xong thì chuyển vào `thiet-ke/` |
| Đo cân bằng | `docs/tran-thu/do-luong/`, `tools/budget/` | Phương pháp và số liệu bot |
| Lưu trữ | `docs/tran-thu/luu-tru/` | Thiết kế cũ, không còn hiệu lực |
| Bản chơi thử | `games/tran-thu/index.html` | Phiên bản xem trong NHAT-KY.md |

Mỗi khi chốt một quyết định: sửa file thiết kế liên quan, thêm một dòng vào `NHAT-KY.md` **và** `QUYET-DINH.md`. Phần thiết kế bị thay thì chuyển sang `luu-tru/THIET-KE-CU.md`, không để lẫn bản cũ với bản mới.

## Cách làm việc với chủ dự án

- Trả lời tiếng Việt, xưng "bạn/mình"; thuật ngữ kỹ thuật tiếng Anh khi cần. Ngắn gọn, thẳng thắn.
- Chủ dự án không phải lập trình viên, giỏi ý tưởng và "băm" trên một bản có sẵn, yếu khâu vận hành. AI lo phần vận hành: ghi chép, giữ thứ tự, chống lan man.
- **Bàn và chốt từng điểm một.** Mỗi lượt chỉ hỏi một câu, có đề xuất kèm lý do. Không dồn nhiều câu hỏi.
- **Chốt xong mới sửa code.** Không tự ý đổi bản chơi thử khi thiết kế đang bàn.
- **Prompt gen ảnh viết bằng tiếng Việt** (chủ dự án cần đọc được; ChatGPT/Gemini hiểu tốt tiếng Việt). Thuật ngữ khó dịch thì giữ tiếng Anh trong ngoặc.
- Ý tưởng ngoài phạm vi đang bàn → ghi vào `BAI-DO.md`, không làm ngay.
- Không bê nguyên cơ chế game khác; được tham khảo nhưng phải khớp luật của game này.

## Kỹ thuật

- Build APK: `bash tools/build-apk.sh games/<tên>` → `dist/<APK hoặc tên thư mục>-<VNAME>.apk` (Path of Infinity: `dist/path-of-infinity-<VNAME>.apk`). Cấu hình ở `games/<tên>/game.conf` (PKG, LABEL, VCODE, VNAME, BG, APK).
- **Chỉ build APK khi chủ dự án yêu cầu** (chốt 21/12, để đỡ tốn thời gian). Xong việc code thì chạy test, đẩy lên, báo; không tự build hay gửi APK.
- Keystore `release.keystore` **không bao giờ commit** (đã có trong .gitignore).
- Kiểm thử: Playwright headless gọi thẳng hàm JS của trang (bot tự đánh, chụp màn hình). Bản chơi thử có nút ⚙ "Hộp cát" cho bot chạy hàng trăm trận.
- Không đưa tên, email hay thông tin cá nhân của chủ dự án vào repo.
