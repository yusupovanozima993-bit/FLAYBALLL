#!/usr/bin/env bash
# `npx cap add android` dan keyin ishlaydi: gorizontal ekran + to'liq ekran
set -e
cp tools/android/MainActivity.java android/app/src/main/java/com/flyball/game/MainActivity.java
M=android/app/src/main/AndroidManifest.xml
sed -i 's#<activity#<activity android:screenOrientation="sensorLandscape"#' "$M"
grep -q screenOrientation "$M" && echo "Manifest tayyor"
