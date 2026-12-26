# Ra đòn · Path of Infinity

Bàn giao cho Claude theo [PR #58](https://github.com/kunka871/sliding-puzzle-game/pull/58) ở `2fd1755` (v1.4.0). Tất cả file ở đây độc lập với bản phát hành. **Để tích hợp chỉ cần `ra-don.js` rồi `nhip.js`**, nạp theo thứ tự đó. Bộ vẽ dùng hình gốc trong game, tách một số bộ phận thành lớp có khớp và vẽ hiệu ứng bằng Canvas 2D. Các mặt nạ phụ thuộc hình và tỉ lệ hiện tại. Nếu đổi hình, kiểm tra lại `PARTS` và `eyes`.

![Tám khung từ trang xem lại](mau.jpg)

## Xem ngay

Từ gốc repo, với Node 22 trở lên. Bản main vào thời điểm làm thiếu hình Bạch Dạ và Quỷ Ảnh. Dùng mốc của Claude để đóng gói cả hình và font vào một file mở được khi offline.

```sh
git fetch origin refs/pull/58/head
node docs/tran-thu/asset/ra-don/dong-goi.cjs /tmp/Vo-Dai.html git:2fd1755
```

Nếu đã có thư mục game đủ hình, thay `git:2fd1755` bằng đường dẫn tới `games/tran-thu`. Có thể mở `index.html` trực tiếp trong cây đủ hình. Chọn nhân vật, chọn đòn, kéo thanh thời gian hoặc dùng phím cách và hai phím mũi tên. Nút tốc độ có ×1, ×0,5, ×0,25, ×1,5. Các hình thoi đánh dấu nhịp tiếp xúc, chuyển thế hoặc phát hiệu ứng. Nút **Toàn sân** đổi cỡ nhân vật và thêm đồng đội để xem độ rõ.

**79 cảnh** ghép từ **64 đoạn**. Một số cảnh liên tiếp cùng dùng một đòn gốc, chẳng hạn bản sao của Quỷ Ảnh. Số thứ tự trong video và trang xem giống nhau.

| Cảnh | Nhân vật | Mã sau dấu chấm trong `PoIMotion.clips` |
|---|---|---|
| 01–07 | Huyết Luyện · huyetluyen | atk, guard, bh, cong, tc, wall, qp |
| 08–12 | Vô Ảnh · voanh | atk, ambush, sm, ks (tách thành ks1 và ks2), kill |
| 13–22 | Lục Thiểm · lucthiem | atk, ag, armor, pair, pl, spread, team, lk, return, spark |
| 23–27 | Bạch Dạ · bachda | atk, heal, tt, thdm và cảnh đổi đích Vỏ Sương |
| 28–49 | Quỷ Ảnh · quyanh | shift, urge, self, na, echo, th. Gồm 9 bóng đánh chủ thể và 8 tuyệt kỹ mượn được ở #58 |
| 50–51 | Giáp Trùng · giaptrung | atk, vo |
| 52 | Quỷ Nha · quynha | atk |
| 53–55 | Lữ Khách · lukhach | atk, dn, đổi đích do Thao Túng |
| 56–57 | Phong Linh · phonglinh | atk, pn |
| 58–60 | Thạch Tâm · thachtam | atk, gs, dc |
| 61–63 | Liệp Khuyển · misthound | atk, veil, rage |
| 64–67 | Địa Hỏa Long · drake | atk, claw, wave, scales |
| 68–72 | Thôn Thiên · devourer | atk, swallow, fog, digest, release |
| 73–79 | Ma Vũ Điểu · mavu | atk, blade, storm (từng đợt dùng pulse), fly, dive, block, land |

## Nối vào trận

Ví dụ dưới đây dùng tên trong #58. Trong game, thời gian và tập đích do engine cấp. Bỏ qua khi chạy FAST. Không ghi dữ liệu hoạt ảnh vào save. Tạo một lần sau khi có `NOW`.

```js
const mot = PoIMotion.battle58({geo, spr, now:NOW, scene:()=>S, skip:()=>FAST});
```

1. Trong `frame1(now)`, gọi `mot.before(cx,now)` sau `drawThreads(t)` và trước vòng vẽ nhân vật. Đây là chỗ dọn đoạn hết hạn, đổi trận và vẽ bóng sau lưng.
2. Ở đúng dòng vẽ thân chính, dùng `if (!mot.body(cx,u,now)) drawLiving(...)`. Giữ nhẫn chọn, lớp trạng thái, khiên và HUD. Với `drawPhantom(p,t,now)`, thử `if(mot.body(cx,p,now))return` ngay đầu hàm. Bóng sao chép có cùng uid với vật chủ, phải truyền đúng đối tượng.
3. Gọi `mot.after(cx,now)` trước vòng `FX` để số, tín hiệu trạng thái và HUD vẫn nằm trên hiệu ứng. Gọi `mot.clear()` nếu thoát giữa chừng hoặc tua lại trong cùng trận.
4. Trong `hit`, thay phần đợi tiến lên hoặc phóng đạn bằng đoạn dưới. Danh sách minh họa khớp nhánh diện rộng ở #58. Nếu đã có danh sách đích chính thức, dùng danh sách ấy, giữ đích chính đầu tiên. Gương và sát thương truyền qua tơ vẫn theo tín hiệu riêng của game.

```js
if (!FAST && !o.storm && !o.nofx && !o.diving) {
  const shown = [tgt];
  if (o.allEnemies && tgt.side !== 'P') {
    shown.push(...S.units.filter(x => x.side === tgt.side && x !== tgt &&
      x !== src && alive(x) && !x.air));
  }
  const clip = mot.hit(src,tgt,move,aoe,o,MOVES,shown);
  if (clip) await W(clip.impact);
  else if (bolt) await boltFx(o.from||src,tgt,!!o.from,o);
  else await lunge(src,tgt,aoe);
}
```

Đến `impact` thì để game tính và trả kết quả như cũ. Không đợi thêm cả `end`. Đoạn thu đòn chạy dưới các phản ứng. Mỗi nhân vật chỉ có một thân chuyển động cùng lúc. Chú ý giữ âm thanh tụ lực vốn phát trong `boltFx`. Khi dùng nét vẽ mới, bỏ qua các nét trùng ở `impact` (edge, fist, gust), `fxReap`, `fxQuakeCrack`, gale và rupture. Giữ số máu, khiên, vỡ khiên, cờ choáng, đòn hụt và các tín hiệu đổi đích. Khi vẽ nhiều đích, `nhip.js` đặt độ đậm hiệu ứng 73%, có thể truyền `{opacity:1}` vào `play` để so với trang xem.

### Ngoại lệ và động tác không qua hit

Gọi `mot.play(key,nguoiRaDon,[...dich],tuyChon)` ở lúc phát tín hiệu tương ứng. Hàm trả mô tả đoạn hoặc null. Có thể dùng `fxOnly:true` để giữ thân gốc. Tùy chọn `until:()=>...` dừng khi điều kiện không còn đúng.

- **Huyết Luyện** dùng bh khi vào Thủ và cong khi trở về Công ở toggleStance. Dùng đúng hình theo stance. Đổi thế không làm chậm lượt kế.
- **Vô Ảnh** dùng sm với toàn bộ đích Sơ Hở. Dùng ks1, ks2 theo từng `o.cut` đã xảy ra. Chỉ dùng kill tại `fxExecute`. Cảnh ks liền hai đòn phục vụ xem trước.
- **Lục Thiểm** dùng armor cho Giáp, pair theo [địch, đồng minh] nếu gộp hai phần Thần Khí. Khi chọn pair hoặc spread, thay đoạn ag hoặc pl tương ứng. Spread nhận [đích chính, ...đích nhận dấu], team nhận [đích mặc Giáp, ...người còn lại]. Lôi Kiếp có mốc 160 + 190 × i ms cho sáu đợt. Trong trận có phản ứng xen kẽ, giữ vòng kiep và các mốc stormStrike thật, có thể chỉ lấy phần thân bằng cách gọi draw với pass body. Dừng nếu Lục Thiểm gục hoặc hết đích. Tránh phát cả đoạn liền lẫn sáu tia cũ.
- **Bạch Dạ** dùng heal tại fxHealBind, tt với [quái, đích mới], thdm với các thân trong web đã loại trùng. Thao Túng chỉ chuyển tơ. Đến lượt quái mới vẽ đòn theo đích thật. Giữ tơ trạng thái trên đầu sau khi đoạn kết thúc.
- **Quỷ Ảnh** truyền vật chủ thật vào shift, urge, na, echo. Shift lấy chủ cũ làm nguồn, chủ mới làm đích. Tạm ẩn bóng đứng yên khi đã vẽ bóng chuyển. Self và th lấy vật chủ làm nguồn và quái được chọn làm đích, sau đó cho chính `S.phantom` dùng đường hit bình thường. Với Vỏ Sương mượn, truyền [host, mate] đã lọc null. `PoIMotion.borrow` liệt kê tám chiêu. Mỗi lần Như Ảnh lặp chỉ vẽ nếu lượt lặp thật sự diễn ra.
- **Quái** dùng vo với đúng các thân nhận khiên, gs lúc hồi giáp, veil và rage tại lúc phát nội tại, scales khi giáp rồng kích hoạt. Thôn Thiên nhận đúng thân bị nuốt hoặc thả. Nếu game đã vẽ người được thả, dùng `hidePassenger:true`. Fog lấy danh sách hứng Hắc Vụ. Digest chạy tại lúc đếm ngược kết thúc.
- **Ma Vũ Điểu** dùng pulse cho mỗi đợt thật. Fly khi cất cánh, block lấy [S.rock], dive lấy các tướng trúng đòn, land khi bị hủy. Thay phần di chuyển thủ công `u.an.mv` ở birdTurn khi dùng dive hoặc block. Chỉ neo hoạt ảnh vào trụ trong lúc còn giữ đối tượng trụ.

Có thể dùng trực tiếp `PoIMotion.draw(ctx,key,source,targets,elapsedMs,{pass:'fx'})`. Tọa độ `{x,y,w,h,img}` tính theo pixel sân sau khi đặt DPR, x là giữa hình, y là chân. Bỏ pass để vẽ cả thân và hiệu ứng. Giá trị trả về cho biết đã thay thân hay chưa. Trường `marks` của mỗi đoạn cho biết các mốc minh họa. Mốc có thể đổi khi lắp cho khớp tốc độ đang chơi.

## Hổ Khanh

Mở riêng [ho-khanh.html](ho-khanh.html). Đây là bản thử bằng hình vector có khớp, dựa theo [nháp #60](https://github.com/kunka871/sliding-puzzle-game/pull/60). Có 4 binh khí × 4 động tác gồm Ứng Biến, đánh thường, cường hóa và tuyệt kỹ. Mã sóc và đại đao cùng chiều dài danh nghĩa, chùy ngắn hơn với đầu lớn. Hoành Tảo minh họa tình huống hạ một đích rồi quét lại. Các bia chỉ giúp xem hướng đòn. Tướng này chưa có trong #58 và chưa dùng tranh nhân vật mới.

## Kiểm tra lại

```sh
node --test tests/*.test.cjs
tmpdir=$(mktemp -d)
git archive 2fd1755 games/tran-thu | tar -xf - -C "$tmpdir"
# Cần Playwright và Chromium. Bỏ CHROMIUM nếu dùng Chromium kèm Playwright.
CHROMIUM=/usr/bin/chromium node docs/tran-thu/asset/ra-don/kiem-tra.cjs /tmp/Vo-Dai.html "$tmpdir/games/tran-thu"
```

Bộ kiểm tra vẽ 1.014 khung ở hai cỡ sân, kiểm tra 64 đoạn riêng, thao tác trên 1280×720, 568×320 và 390×844. Tham số cuối bật thử nối trong bộ nhớ trên #58 bằng frame1, spr, geo, các dạng bóng và hit. Không sửa bản game trên đĩa. Chưa đo FPS trên Android hoặc chơi trọn một run đã lắp tất cả hiệu ứng.

Ngoài kiểm tra khung hình, script cho chạy cùng một đòn trước và sau khi nối hình trong bộ nhớ của trình duyệt. Bốn mẫu gồm đánh thường Huyết Luyện, nhát đầu Đoạt Mệnh, cầu sét Lục Thiểm và đánh địch bằng Bạch Dạ. Phép so sánh chỉ xét kết quả hit, HP, khiên, trạng thái chết của đích và số lượt. Không suy rộng ra các tổ hợp trang bị, phản đòn hay tốc độ máy khác.
