#!/usr/bin/env bash
# Chạy thử bản release trên máy ảo: cài, TẮT MẠNG, mở, chụp màn hình, kiểm tra không văng.
set -x
P=com.babelisa.toanlop3
mkdir -p smoke
shot() { adb exec-out screencap -p > "smoke/$1.png"; }
adb install build/app/outputs/flutter-apk/app-release.apk
adb shell cmd connectivity airplane-mode enable
adb logcat -c
adb shell am start -W -n $P/vn.ongvang.toan_lop_3.MainActivity | tee smoke/start.txt
sleep 6; shot 1-mo
sleep 14; shot 2-sau-20s
adb shell input tap 540 1500; sleep 6; shot 3-cham-giua
adb shell input tap 540 2000; sleep 6; shot 4-cham-duoi
adb shell input swipe 540 1800 540 600 400; sleep 3; shot 5-cuon
adb shell input tap 540 1200; sleep 8; shot 6-cham
adb shell pidof $P > smoke/pid.txt || echo "DA VANG" > smoke/pid.txt
adb logcat -d | grep -E "flutter|AndroidRuntime|FATAL|$P" | tail -300 > smoke/logcat.txt
exit 0
