# Ghi nhớ chung cho dự án (đọc đầu tiên)

## Bàn giao cho Claude · đo ngân sách sức mạnh

[PR #10](https://github.com/kunka871/sliding-puzzle-game/pull/10) nối tiếp #9, giữ nguyên game v1.0.2. Xem [phương pháp và số liệu](docs/tran-thu/NGAN-SACH.md). Review cách ghép seed, chi phí trước thưởng tộc, hồi thực và Khiên trong `tools/budget`. Chạy `node --test tests/*.test.cjs`. Chưa chốt giá hoặc trần chung.

## Bàn giao trước · Path of Infinity v1.0.2 (65)

[PR #9](https://github.com/kunka871/sliding-puzzle-game/pull/9) nối tiếp #8. Kiểm tra Công và Tốc cố định qua tầng, hệ số máu đạt 1,30 ở tầng 9 trước làm tròn. Hai boss giữ nguyên. Chạy `node --test tests/*.test.cjs`. Chưa thêm hồi máu tự nhiên hoặc đổi bộ chiêu của Lục Thiểm.

## Bàn giao trước · Path of Infinity v1.0.1 (64)

[PR #8](https://github.com/kunka871/sliding-puzzle-game/pull/8) nối tiếp #7. Kiểm tra nhận một trong hai món, bỏ qua đan, cất hoặc đeo, tiếp tục run khi chưa nhận và chống nhận hai lần. Chạy `node --test tests/*.test.cjs`, `node tools/check-items.cjs`, `node tools/check-recovery.cjs` và `node tools/check-tran-thu.cjs`. Lôi Kiếp đầu lượt mới là ý tưởng đang bàn.

## Bàn giao trước · Path of Infinity v1.0.0 (63)

Bản thử [PR #7](https://github.com/kunka871/sliding-puzzle-game/pull/7) nối tiếp 0.103.0 ở #6. Chủ dự án sẽ duyệt số cân bằng. Xem [quy tắc thử](docs/tran-thu/DESIGN.md#quy-tắc-thử-v100) trước khi dùng bảng cũ. Kiểm tra lại riêng Hoán Cốt, kháng của Địa Hỏa Long, Đoạt Mệnh với Bảo Giám và trụ đá. Chạy `node --test tests/*.test.cjs` và các lệnh `node tools/check-*.cjs` lần lượt.

## Lịch sử bàn giao · Luân Hồi Đạo 0.103.0 (62)

Đã xử lý review 4f4ebda tại d703c21 và cập nhật mô tả thưởng tộc Mãnh Sư. Re-review trên HEAD mới nhất của PR #6. Kiểm tra đặc biệt chuyển 10% điểm Công của quái sang Máu, di trú túi 11 lên 15, hồi chiêu và nợ theo lượt người dùng, Tiên Phong Lệnh khi hòa thời gian, đấu kín và tải lại. Chạy thêm `node tools/check-artifacts.cjs` trên Chromium. Xem các mức tạm thử trong DESIGN.md. Chưa kiểm tra Android thật hay cân bằng dài hạn.

Bản 0.102.1 giảm hút máu gốc của Huyết Luyện còn 25%. Toái Cốt đủ 15 Chiến Ý chỉ đánh một địch. Thử riêng đòn trần, Bảo Giám và Ấn Lôi. Địch mất đủ 51 máu thì hồi 15, đeo Cổ Thư hồi 30 trước khi tính phần dư vào Chiến Khôi. Kiểm tra quái thường và tinh anh giảm 10% Công gốc, giữ nguyên boss. Kiểm thử đã bao gồm cả 11 món có thể rơi.

Bản 0.102.0 thêm Dưỡng thương. Trên bản đồ → Đội hình, chọn Vô Ảnh khi còn 3/18 máu. Thử đổi người, hủy nghỉ và vào trận. Đánh lại hoặc tải lại vẫn chỉ có hai tướng trên sân. Khi thắng, Vô Ảnh trở lại với 13/18 máu, giữ hồi chiêu và Tập Kích. Thử thêm Đồng Sinh Giáp khi một người nghỉ, ô Nghỉ chân, thay đổi trần máu bằng Hoán Cốt và thua khi tướng cuối trên sân gục. Chạy `node tools/check-recovery.cjs` với Playwright và Chromium.

Bản 0.101.1 giới hạn phần Khiên của Chiến Khôi ở 100% máu tối đa sau trang bị. Thử nạp run cũ có 300 Khiên, đổi còn 12 máu bằng Hoán Cốt, thêm Huyết Cổ và kiểm tra Khiên riêng của Ma Vũ Điểu. Chạy thêm `node tools/check-survival.cjs` để so sánh cùng 300 chuỗi bốn trận với các cách bảo vệ Vô Ảnh và Lục Thiểm. Mô phỏng giả định có sẵn đồ và hai bình thuốc, không dùng để suy ra tỉ lệ thắng thực tế.

Review [PR #6](https://github.com/kunka871/sliding-puzzle-game/pull/6) trên HEAD mới nhất của `codex/loi-thu-0101`, so với `codex/vat-pham-act1` (PR #5). Thử nhanh từ menu chính → Cài đặt → Thử trang bị riêng. Lục Thiểm đi trước với 6 trống. Chọn Hóa thú rồi chạm hai lần lên một địch. Chọn Thần Khí, chạm một đồng minh và một địch theo thứ tự tùy ý rồi xác nhận bằng cách chạm lại. Đánh lại để thử Lôi Kiếp chủ động thay cho hóa thú.

- Kiểm tra giới hạn riêng từng lượt của Giáp và Thương, phản sét, Địa Chấn và kết thúc săn khi Con Mồi gục. Hệ số 150% mỗi trống của Lôi Thú được phép mạnh hơn bản gốc. Hình thú không đeo trống trên lưng.
- Kiểm tra trạng thái qua trận, dự báo, Khiên của Chiến Khôi, quyền dùng Huyết Quyền, giới hạn người đeo và bản lưu cũ. Đối chiếu [thông số thử](docs/tran-thu/DESIGN.md#trang-bị-riêng-của-lục-thiểm). Vẫn dùng thang HP gốc. Khi chuyển sang ×10 cần đo lại làm tròn từng nhịp sét và hao Khiên.
- Chạy `node --test tests/*.test.cjs` và các kịch bản Chromium trong `tools/check-*.cjs`. Chưa thử trên máy Android thật.

## Mốc cũ · 0.100.0 (57)

Review [PR #5](https://github.com/kunka871/sliding-puzzle-game/pull/5) so với `codex/hanh-vi-combat`. Kiểm tra HEAD mới nhất. Mốc 72c710f đã có khóa ngang, cdd3b5e là bản mẫu độc lập. Phần tích hợp thật nằm sau hai mốc đó. So sánh với thiết kế 2b9d229 và phần Hành trang trong DESIGN. Xem kỹ thời điểm kích hoạt nhẫn, chuỗi giáp, sát thương gương và lưu thuốc. Chạy thêm `node tools/check-items.cjs`. Ghi kết luận trên PR theo AGENTS.md, không tự gộp.

## Mốc cũ · 0.99.7 (54)

Nhánh `codex/hanh-vi-combat` nối tiếp `codex/act1-094` của PR #3. Bản chơi thử 0.99.7 ở commit `e5d1f98`. Khi review, lấy SHA mới nhất của PR, đối chiếu với nhánh đích và ghi kết luận theo [AGENTS.md](AGENTS.md). Không sửa trực tiếp trên nhánh Codex.

Đọc [Ghi nhớ Act 1](docs/tran-thu/GAME-DESIGN-ACT-1.md), [nhật ký mới nhất](docs/tran-thu/NHAT-KY.md) và các mục tương ứng trong [thiết kế hiện hành](docs/tran-thu/DESIGN.md). Thôn Thiên là boss thử nghiệm cũ. Ma Vũ Điểu ở tầng 10 của run mới.

### Ưu tiên kiểm tra

- **Giao diện 0.99.9** · Chạm biểu tượng trên đầu quái để xem đòn kế và hành vi. Chạm thanh máu để chọn đích. Mở và đóng chi tiết khi đang xem trước phải giữ chiêu, Ấn, mục tiêu và lượt. Kiểm tra cả nhóm bốn địch, Khiêu khích, ẩn thân, dự báo hạ gục và khi Ma Vũ Điểu bay vào sương. APK và web chỉ chơi ngang, kể cả màn siêu rộng. Cửa sổ dọc chỉ hiện lời nhắc xoay ngang.
- **Cân bằng 0.99.6** · Toái Cốt đủ 15 Chiến Ý gây 100% lên đích chính và 50% lên từng đích phụ. Địa Hỏa Long có 221 máu, 7 sát thương, 6 Tốc. Điều Tiết tính riêng Trảo và đánh thường. Kiểm tra đòn thực tế so với dự báo khi đổi đích.
- **Xuyên trận 0.99.5** · Kiểm tra hồi chiêu, Chiến Ý, trống Lôi Kiếp, Tập Kích từ hạ địch và Ấn khi qua ô nghỉ, tải lại, đánh lại và bắt đầu run mới. Bỏ lượt vẫn tính hiệu ứng cuối lượt.
- **Các bản trước** · Kiểm tra trụ đá chặn Không Kích, thuốc tốn lượt, Chiến Ý khi Khiên đỡ sát thương, hiệu ứng âm thanh và số nhịp của đòn diện rộng. Bom Khói là tùy chọn thử nghiệm, mặc định tắt.

Từ gốc repo, chạy `node --test tests/*.test.cjs` với Node.js 22 trở lên. Khi có Playwright và Chromium, chạy lần lượt `node tools/check-tran-thu.cjs` và `node tools/check-combat-layout.cjs`. Đặt `CHROMIUM_PATH` nếu Chromium ở đường dẫn khác `/usr/bin/chromium`. Còn cần kiểm tra thao tác trên Android thật và cân bằng cả run, nhất là lượng máu còn lại sau tầng 5.

Bản APK thử đã giao dùng mã gói `vn.tranthu.game.mavu`. Cấu hình build chuẩn trong repo dùng `vn.tranthu.game`. Khi thử cài đè cần cùng mã gói và chứng chỉ ký. Không đưa khóa ký lên Git.

File này dành cho mọi phiên AI làm việc trên repo. Đọc hết trước khi làm gì.

Trước khi làm việc hoặc review, đọc phần **Làm song song** và **Review chéo** trong [AGENTS.md](AGENTS.md). Claude dùng nhánh riêng và review PR do Codex viết.

## Repo này là gì

Bộ game mobile nhỏ viết bằng HTML5 + JS, đóng gói APK Android qua WebView (không dùng Gradle).
Dự án chính hiện tại: **Path of Infinity** (tên cũ "Trận Thử"; thư mục và mã gói vẫn giữ `tran-thu`), game roguelike chiến thuật theo lượt trên điện thoại (`games/tran-thu`).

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
