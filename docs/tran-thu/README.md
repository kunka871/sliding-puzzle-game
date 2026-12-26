# Tài liệu Path of Infinity · bắt đầu ở đây

Mục lục cho người và AI. Mỗi loại thông tin chỉ có **một chỗ ở**; chỗ khác chỉ dẫn link tới đó.

## Đọc theo thứ tự

1. [QUYET-DINH.md](QUYET-DINH.md) · **sổ chốt**: các quyết định gần đây của chủ dự án và câu hỏi đang mở.
2. [KE-HOACH.md](KE-HOACH.md) · đang ở giai đoạn nào, việc gì tiếp.
3. [DESIGN.md](DESIGN.md) · **thiết kế hiện hành, nguồn chuẩn duy nhất**: giá trị cốt lõi, cấu trúc run, câu chuyện, mục lục các file chủ đề.
4. File chủ đề trong [thiet-ke/](thiet-ke/) khi cần chi tiết.

## Cấu trúc thư mục

| Chỗ | Chứa gì | Khi nào sửa |
|---|---|---|
| [DESIGN.md](DESIGN.md) + [thiet-ke/](thiet-ke/) | Game **đang là gì**: luật, nhân vật, quái, vật phẩm, cân bằng, giao diện | Khi chủ dự án chốt, hoặc khi bản chơi thử đổi luật |
| [QUYET-DINH.md](QUYET-DINH.md) | Một dòng cho mỗi quyết định chủ dự án chốt (từ 20/12) | Ngay khi chốt |
| [NHAT-KY.md](NHAT-KY.md) | Nhật ký theo ngày: quyết định và từng bản chơi thử | Mỗi lần chốt hoặc ra bản |
| [KE-HOACH.md](KE-HOACH.md) | Tầm nhìn, giai đoạn, kho hạng mục | Khi đổi giai đoạn hoặc thứ tự việc |
| [BAI-DO.md](BAI-DO.md) | Ý tưởng hay nhưng chưa làm, kèm lý do cất | Khi có ý tưởng ngoài phạm vi đang bàn |
| [../VIEC-CLAUDE.md](../VIEC-CLAUDE.md) | Việc đã chốt, chờ Claude cài vào game | Khi chốt một thay đổi chưa làm ngay |
| [../VIEC-CODEX.md](../VIEC-CODEX.md) | Sổ việc Claude giao Codex (giao diện, hình, âm thanh) | Khi bàn ra việc thuộc làn Codex |
| [nhap/](nhap/) | Bản nháp **chờ duyệt**: lời dẫn trang bị, ý tưởng vật phẩm khiêu chiến, quái có cá tính, tướng Hổ Khanh | Khi đang bàn; chốt xong chuyển nội dung vào `thiet-ke/` |
| [bao-cao/](bao-cao/) | Báo cáo thay đổi từng bản code, kèm nguyên nhân, cho Codex kiểm chéo | Khi gộp một bản code |
| [do-luong/](do-luong/) | Phương pháp đo cân bằng và số liệu bot | Khi chạy phép đo mới |
| [art/](art/) | Ảnh gốc đã duyệt và prompt tạo ảnh | Khi chủ dự án duyệt ảnh mới |
| [luu-tru/](luu-tru/) | Thiết kế cũ, bản giao cũ, bản mẫu đã xong việc. **Không còn hiệu lực** | Chỉ thêm, không sửa |

## Quy ước

- **Nhãn trạng thái** trong file thiết kế: **[Chốt]** chủ dự án đã chốt · **[Thử]** đang có trong bản chơi thử, chờ đánh giá · **[Mở]** chưa quyết.
- File thiết kế chỉ mô tả **hiện tại**. Bản cũ bị thay thì chuyển sang [luu-tru/THIET-KE-CU.md](luu-tru/THIET-KE-CU.md), không để lẫn.
- Tên file viết hoa không dấu, nối bằng gạch ngang. Ngày viết dạng 20/12.
- Mã trong game: `games/tran-thu/`. Luật dùng phòng họp ba bên: [../PHONG-HOP.md](../PHONG-HOP.md).
