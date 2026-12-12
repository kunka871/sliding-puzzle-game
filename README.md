# Mobile Games

Các game mobile nhỏ viết bằng HTML5 + JavaScript, đóng gói thành APK Android bằng WebView.

| Game | Thể loại | Trạng thái |
|---|---|---|
| [`games/tran-thu`](games/tran-thu) | Roguelike chiến thuật theo lượt, quái thú Á Đông. Thiết kế: [`docs/tran-thu/DESIGN.md`](docs/tran-thu/DESIGN.md) | Đang chốt thiết kế, bản thử 0.41 |
| [`games/leo-thap`](games/leo-thap) | Roguelite đánh bài theo lượt: chỉ ra quyết định, không cần phản xạ | Bản chơi thử 0.1 |
| [`games/chuon-chuon`](games/chuon-chuon) | Chạm để bay, né thân tre | 1.1 |

## Leo Tháp: tóm tắt thiết kế

- **Vòng chơi:** leo 15 tầng, mỗi tầng chọn 1 trong 2–3 lối (đánh quái / tinh anh / lửa trại / cửa hàng / bí ẩn). Tầng 8 có kho báu, tầng 15 có trùm.
- **Trận đánh:** 3 năng lượng, rút 5 lá mỗi lượt. Kẻ địch báo trước hành động lượt tới, người chơi quyết định đánh hay thủ.
- **Ngẫu nhiên:** kẻ địch, phần thưởng bài, bảo vật, sự kiện, lối đi.
- **Nâng cấp vĩnh viễn:** thua vẫn nhận Linh hồn → tăng chỉ số và **mở khoá lá bài, bảo vật mới vào bể ngẫu nhiên**.
- Tự lưu sau mỗi bước, tắt app lúc nào cũng được.

Muốn chỉnh cân bằng thì sửa `games/leo-thap/data.js`: mọi con số (sát thương, máu quái, giá, …) đều nằm ở đó.

## Chạy thử trên máy tính

Mở `games/<tên>/index.html` bằng Chrome, bật chế độ giả lập điện thoại (F12 → biểu tượng điện thoại).

## Build APK

```bash
# Ubuntu: cài công cụ một lần
sudo apt-get install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23
# build (ra file dist/<tên>-<phiên bản>.apk)
tools/build-apk.sh games/leo-thap
```

Tên gói, tên app, phiên bản nằm trong `games/<tên>/game.conf`. Tăng `VCODE` mỗi lần phát hành bản mới.

Khoá ký (`release.keystore`) **không** được commit lên git. Nếu mất khoá, phải gỡ app cũ thì mới cài được bản mới.
Khi đưa lên Google Play thì nên chuyển sang Gradle + Play App Signing.
