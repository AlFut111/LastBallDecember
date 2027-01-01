#!/bin/bash
set -exuo pipefail
exec </dev/null
BT=$(find "$ANDROID_HOME/build-tools" -type f -name apksigner | sort -V |tail -1)
export PATH="$(dirname "$BT"):$PATH"
JAR=$(find "$ANDROID_HOME/platforms" -name android.jar |sort -V|tail -1)
mkdir -p tmp/classes tmp/dex
for f in media/*.txt;do base64 -d "$f" > "assets/$(basename "$f" .txt)"; done
sha256sum -c checksums
mkdir -p res/drawable-nodpi
mv assets/lantern.png res/drawable-nodpi/
mkdir -p res/mipmap-nodpi res/mipmap-anydpi-v26 res/drawable
cp res/drawable-nodpi/lantern.png res/mipmap-nodpi/game.png
cat >res/drawable/evening.xml <<'BG'
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
 <gradient android:angle="270" android:startColor="#556079" android:centerColor="#c49563" android:endColor="#7b8698"/>
</shape>
BG
cat >res/mipmap-anydpi-v26/game.xml <<'ICON'
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
 <background android:drawable="@drawable/evening"/>
 <foreground><inset android:drawable="@drawable/lantern" android:inset="13%"/></foreground>
</adaptive-icon>
ICON
aapt2 compile --dir res -o tmp/res.zip
javac -source 8 -target 8 -classpath "$JAR" -d tmp/classes Main.java
timeout 50s d8 --min-api 24 --lib "$JAR" --output tmp/dex tmp/classes/ru/december/lastball/Main.class
timeout 25s aapt2 link -I "$JAR" --manifest AndroidManifest.xml -A assets tmp/res.zip -o tmp/app.apk
(cd tmp/dex && zip ../app.apk classes.dex)
zipalign -f 4 tmp/app.apk tmp/aligned.apk
keytool -genkeypair -noprompt -storetype PKCS12 -keypass android -keystore tmp/test.p12 -alias ball -storepass android -keyalg RSA -validity 10000 -dname CN=December
timeout 25s apksigner sign --ks tmp/test.p12 --ks-pass pass:android --out LastBallDecember.apk tmp/aligned.apk
apksigner verify --verbose LastBallDecember.apk
