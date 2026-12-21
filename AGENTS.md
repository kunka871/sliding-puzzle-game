# Path of Infinity · Codex và Claude

Đọc [CLAUDE.md](CLAUDE.md) để nắm quy ước dự án và đường dẫn tài liệu. Với Path of Infinity, đọc [mục lục tài liệu](docs/tran-thu/README.md), sổ chốt, kế hoạch và các file thiết kế liên quan trước khi sửa. Chủ dự án chốt thay đổi gameplay.

## Làm song song

- Trước khi nhận việc, kiểm tra main mới nhất và các PR đang mở. Tạo nhánh riêng từ main cho từng việc, dùng codex/<việc> hoặc claude/<việc>. Mỗi nhánh có một tác giả. Không đẩy thẳng lên main, không ghi đè nhánh của nhau.
- Mở PR nháp sớm để ghi phạm vi, các hàm hoặc file dự kiến sửa và AI sẽ review. Nếu cùng sửa index.html, chia theo hàm. Khi cùng cần sửa một hàm, thống nhất thứ tự qua PR và cập nhật từ main sau khi PR trước được gộp.
- Trước khi bàn giao, chạy kiểm thử liên quan, xem lại diff, ghi rõ kết quả và phần chưa thử. Không đưa dữ liệu cá nhân, khóa ký hoặc đường dẫn phiên chat vào Git.

## Review chéo

1. Review một chiều (chốt 20/12): Claude viết code game, Codex review. Claude không review asset của Codex. Khi được giao review, đọc diff so với base và kiểm tra độc lập trên đúng commit HEAD của PR. Không tự sửa nhánh tác giả khi review.
2. Ghi kết luận trên PR theo mẫu bên dưới. Với lỗi chặn gộp, nêu file/dòng, cách tái hiện, kết quả mong đợi và thực tế. Phân biệt lỗi với góp ý tùy chọn. Nếu thiếu điều kiện kiểm tra quan trọng, ghi rõ phần còn thiếu.
3. Tác giả sửa trên nhánh cũ và trả lời từng điểm. Có commit mới thì review lại phần thay đổi và cập nhật SHA. Khi main thay đổi có ảnh hưởng, đồng bộ và chạy lại test.
4. PR sửa code game chỉ gộp khi Codex đã duyệt đúng HEAD và chủ dự án đồng ý. PR chỉ sửa tài liệu gộp khi chủ dự án đồng ý. Nếu hai AI dùng chung tài khoản, dùng bình luận ký tên để ghi nhận review. Bình luận này không thay thế phê duyệt bắt buộc của GitHub. Quy trình này cần mở phiên AI còn lại để review.

> Người review · Codex
> Commit · SHA
> Kết luận · Đạt / Cần sửa / Chưa đủ dữ liệu
> Đã kiểm tra · lệnh, kết quả và giới hạn
> Lỗi chặn gộp · nếu có

## Kiểm thử

Từ gốc repo, chạy `node --test tests/*.test.cjs` với Node.js 22 trở lên, không cần cài thư viện. Bộ test chạy logic bản thử trong Node với seed cố định. Khi đổi cấu trúc script, cập nhật cách nạp trong test. Với thay đổi giao diện, thử thêm trên trình duyệt ngang hoặc APK. Ghi rõ nếu chưa kiểm tra được.
