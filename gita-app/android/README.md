# Gita app: Google login (proof of concept)

This adds **Sign in with Google** to the Gita app (`com.pratyaksh.gita`, v0.5-family-test) without changing its original code.

## How it works
- `legacy/classes.dex` holds the original app's compiled code (MainActivity, PlayerActivity, ReminderReceiver), unchanged.
- `app/src/main/java/com/pratyaksh/gita/auth/GitaApp.java` adds a `GAuth` JavaScript bridge to the app's WebView when it opens.
- `GoogleAuthBridge.java` signs in with Android **Credential Manager** ("Sign in with Google") and sends the name and email to the page.
- `app/src/main/assets/gauth.js` connects the existing "Sign in with Google" buttons to the bridge and adds an **Account** card to Settings (sign in / sign out).
- When signed in, the app sets `S.user`, so the 7-day guest limit stops applying.
- `app/src/main/assets/jaap-history.js` adds the Naam Jaap history screen (per-day malas and chants, per mantra, with totals and streak) and an "Add 1 mala" button.

The Google ID token is **not** sent anywhere yet. A real account (for example Firebase Auth) is the next step.

## Build
Needs JDK 17+, Gradle 8.9+ and the Android SDK (platform 35, build-tools 35.0.0).
```
./build-poc.sh            # writes build/Gita-google-login-poc.apk
```
Signing uses `../keystore/gita-release.jks` by default. Set `GITA_KEYSTORE` and `GITA_KS_PASS` to use another key. The keystore is not in this repository.

## One-time Google Cloud setup (required before sign-in works)
1. Go to https://console.cloud.google.com, then create a project (e.g. "Gita App").
2. **Google Auth Platform → Branding / OAuth consent screen**: choose *External*, fill in the app name and your email. While it is in *Testing*, add each tester's Gmail under **Audience → Test users**.
3. **Clients → Create client → Android**:
   - Package name: `com.pratyaksh.gita`
   - SHA-1: the signing certificate of the APK you install. For `gita-release.jks` (from v0.7) that is
     `BD:92:3A:20:02:E1:2A:83:EF:72:D1:52:25:0C:52:F5:C0:39:96:DE`
4. **Clients → Create client → Web application** (name it anything, no URLs needed). Copy its **Client ID** (`…apps.googleusercontent.com`).
5. Install the APK, tap **Sign in with Google**, and paste the Web client ID when the app asks. To skip the prompt, build with `gitaWebClientId=…` in `gradle.properties`.

The setup screen in the app also shows the package name and SHA-1 it is signed with.
