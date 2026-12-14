#!/usr/bin/env bash
# Builds the Google-login proof-of-concept APK.
# 1. Gradle builds the new code (GitaApp, GoogleAuthBridge) plus the Credential Manager libraries.
# 2. The original app code (legacy/classes.dex) is added as an extra dex file, unchanged.
# 3. The APK is aligned and signed.
set -euo pipefail
cd "$(dirname "$0")"
SDK=${ANDROID_HOME:-/opt/android-sdk}
BT=$SDK/build-tools/35.0.0
KS=${GITA_KEYSTORE:-../keystore/gita-release.jks}
KS_PASS=${GITA_KS_PASS:-gitapoc123}
OUT=${1:-build/Gita-google-login-poc.apk}

gradle -q :app:assembleRelease
UNSIGNED=app/build/outputs/apk/release/app-release-unsigned.apk

# The original code expects the notification icon at 0x7f020000.
RES=$("$BT/aapt2" dump resources "$UNSIGNED")
if [[ "$RES" != *"0x7f020000 drawable/aaa_legacy_ic_note"* ]]; then
  echo "ERROR: drawable/aaa_legacy_ic_note is not 0x7f020000; the reminder notification would break." >&2
  exit 1
fi

WORK=build/poc; rm -rf "$WORK"; mkdir -p "$WORK/dex"
cp "$UNSIGNED" "$WORK/merged.apk"
n=$(unzip -Z1 "$WORK/merged.apk" | grep -cE '^classes[0-9]*\.dex$')
cp legacy/classes.dex "$WORK/dex/classes$((n + 1)).dex"
(cd "$WORK/dex" && zip -q -j ../merged.apk "classes$((n + 1)).dex")

"$BT/zipalign" -p -f 4 "$WORK/merged.apk" "$WORK/aligned.apk"
"$BT/apksigner" sign --ks "$KS" --ks-key-alias gita --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" \
  --out "$OUT" "$WORK/aligned.apk"
"$BT/apksigner" verify "$OUT"
echo "Built $OUT"
