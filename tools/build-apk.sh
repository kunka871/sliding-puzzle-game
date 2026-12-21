#!/bin/bash
# Đóng gói một game HTML trong games/<tên>/ thành APK Android (WebView, không cần Gradle).
# Dùng: tools/build-apk.sh games/leo-thap
# Cần: aapt, dalvik-exchange, zipalign, apksigner, android-sdk-platform-23
#   (Ubuntu: apt-get install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23)
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
GAME="$(cd "$1" && pwd)"; NAME="$(basename "$GAME")"
source "$GAME/game.conf"   # PKG, LABEL, VCODE, VNAME, BG, ORIENT (mặc định portrait), APK (tên file, tùy chọn)
AJAR=/usr/lib/android-sdk/platforms/android-23/android.jar
OUT="$ROOT/build/$NAME"; rm -rf "$OUT"; mkdir -p "$OUT"/{gen,classes,res/drawable,assets,src}

cp -r "$GAME/." "$OUT/assets/" && rm -f "$OUT/assets/game.conf" "$OUT/assets/icon.png"
cp "$GAME/icon.png" "$OUT/res/drawable/icon.png"
sed -e "s|__PKG__|$PKG|; s|__VCODE__|$VCODE|; s|__VNAME__|$VNAME|; s|__LABEL__|$LABEL|; s|__ORIENT__|${ORIENT:-portrait}|" \
  "$ROOT/android/AndroidManifest.xml.tpl" > "$OUT/AndroidManifest.xml"
mkdir -p "$OUT/src/${PKG//.//}"
sed -e "s|__PKG__|$PKG|; s|__BG__|${BG:-0xFF000000}|" "$ROOT/android/MainActivity.java.tpl" \
  > "$OUT/src/${PKG//.//}/MainActivity.java"

aapt package -f -m -J "$OUT/gen" -M "$OUT/AndroidManifest.xml" -S "$OUT/res" -A "$OUT/assets" \
  -I "$AJAR" -F "$OUT/unsigned.apk"
javac -nowarn -source 8 -target 8 -bootclasspath "$AJAR" -d "$OUT/classes" \
  $(find "$OUT/src" "$OUT/gen" -name '*.java') 2>&1 | grep -vE 'warning|^Picked up|^Note' || true
dalvik-exchange --dex --output="$OUT/classes.dex" "$OUT/classes"
(cd "$OUT" && aapt add unsigned.apk classes.dex >/dev/null)
zipalign -f 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"

# Khoá ký: KHÔNG commit lên git. Mất khoá = phải gỡ app cũ mới cài được bản mới.
KS="${KEYSTORE:-$ROOT/release.keystore}"
[ -f "$KS" ] || keytool -genkeypair -keystore "$KS" -storepass "${KS_PASS:-changeit}" -keypass "${KS_PASS:-changeit}" \
  -alias game -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Mobile Games" 2>/dev/null
mkdir -p "$ROOT/dist"
FILE="${APK:-$NAME}-$VNAME.apk"   # APK trong game.conf: tên file ra, mặc định theo thư mục
apksigner sign --ks "$KS" --ks-pass "pass:${KS_PASS:-changeit}" --ks-key-alias game \
  --out "$ROOT/dist/$FILE" "$OUT/aligned.apk"
apksigner verify "$ROOT/dist/$FILE" && echo "OK -> dist/$FILE ($(du -h "$ROOT/dist/$FILE" | cut -f1))"
