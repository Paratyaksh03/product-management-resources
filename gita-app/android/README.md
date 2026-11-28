# Gita app: Google login (proof of concept)

This adds **Sign in with Google** to the Gita app (`com.pratyaksh.gita`, v0.5-family-test) without changing its original code.

## How it works
- `legacy/classes.dex` holds the original app's compiled code (MainActivity, PlayerActivity, ReminderReceiver), unchanged.
- `app/src/main/java/com/pratyaksh/gita/auth/GitaApp.java` adds a `GAuth` JavaScript bridge to the app's WebView when it opens.
- `GoogleAuthBridge.java` signs in with Android **Credential Manager** ("Sign in with Google") and sends the name and email to the page.
- `app/src/main/assets/gauth.js` connects the existing "Sign in with Google" buttons to the bridge and adds an **Account** card to Settings (sign in / sign out).
- When signed in, the app sets `S.user`, so the 7-day guest limit stops applying.

The Google ID token is **not** sent anywhere yet. A real account (for example Firebase Auth) is the next step.

## Build
Needs JDK 17+, Gradle 8.9+ and the Android SDK (platform 35, build-tools 35.0.0).
```
./build-poc.sh            # writes build/Gita-google-login-poc.apk
```
Signing uses `../keystore/gita-poc.jks` by default. Set `GITA_KEYSTORE` and `GITA_KS_PASS` to use another key. The keystore is not in this repository.

## One-time Google Cloud setup (required before sign-in works)
1. Go to https://console.cloud.google.com, then create a project (e.g. "Gita App").
2. **Google Auth Platform → Branding / OAuth consent screen**: choose *External*, fill in the app name and your email. While it is in *Testing*, add each tester's Gmail under **Audience → Test users**.
3. **Clients → Create client → Android**:
   - Package name: `com.pratyaksh.gita`
   - SHA-1: the signing certificate of the APK you install. For `gita-poc.jks` that is
     `A9:FD:C0:D5:03:01:4B:3C:2B:86:54:1C:4D:A7:EF:6E:0F:AE:4B:CB`
4. **Clients → Create client → Web application** (name it anything, no URLs needed). Copy its **Client ID** (`…apps.googleusercontent.com`).
5. Install the APK, tap **Sign in with Google**, and paste the Web client ID when the app asks. To skip the prompt, build with `gitaWebClientId=…` in `gradle.properties`.

The setup screen in the app also shows the package name and SHA-1 it is signed with.
