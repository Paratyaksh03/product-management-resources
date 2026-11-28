package com.pratyaksh.gita.auth;

import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import androidx.credentials.ClearCredentialStateRequest;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.ClearCredentialException;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import androidx.credentials.exceptions.NoCredentialException;

import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;

import org.json.JSONObject;

import java.security.MessageDigest;
import java.util.concurrent.Executor;

/**
 * JavaScript interface "GAuth": Sign in with Google through Android Credential Manager.
 *
 * JS calls GAuth.signIn(); the result comes back as onGoogleSignIn(json) or
 * onGoogleSignInError(code, message). Codes: cancelled, no_account, config, failed.
 */
public class GoogleAuthBridge {
    private static final String PREFS = "gauth";
    private static final String KEY_CLIENT_ID = "webClientId";

    private final Activity activity;
    private final WebView web;
    private final SharedPreferences prefs;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final Executor mainExecutor = main::post;

    GoogleAuthBridge(Activity activity, WebView web) {
        this.activity = activity;
        this.web = web;
        this.prefs = activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    /** True when a Google Web client ID is available (built in, or entered in the app). */
    @JavascriptInterface
    public boolean configured() {
        return !clientId().isEmpty();
    }

    /** Saves a Web client ID entered in the app (test builds only). */
    @JavascriptInterface
    public void setClientId(String id) {
        prefs.edit().putString(KEY_CLIENT_ID, id == null ? "" : id.trim()).apply();
    }

    /** Package name and signing-certificate SHA-1, which must be registered in Google Cloud. */
    @JavascriptInterface
    public String info() {
        JSONObject o = new JSONObject();
        try {
            o.put("pkg", activity.getPackageName());
            o.put("sha1", signingSha1());
            o.put("clientId", clientId());
            o.put("version", BuildConfig.VERSION_NAME);
        } catch (Exception ignored) {
        }
        return o.toString();
    }

    @JavascriptInterface
    public void signIn() {
        main.post(this::doSignIn);
    }

    @JavascriptInterface
    public void signOut() {
        main.post(() -> CredentialManager.create(activity).clearCredentialStateAsync(
                new ClearCredentialStateRequest(), null, mainExecutor,
                new CredentialManagerCallback<Void, ClearCredentialException>() {
                    @Override public void onResult(Void unused) {}
                    @Override public void onError(ClearCredentialException e) {}
                }));
    }

    private void doSignIn() {
        String id = clientId();
        if (id.isEmpty()) {
            error("config", "Google sign-in is not set up in this build.");
            return;
        }
        GetSignInWithGoogleOption option = new GetSignInWithGoogleOption.Builder(id).build();
        GetCredentialRequest request = new GetCredentialRequest.Builder()
                .addCredentialOption(option)
                .build();

        CredentialManager.create(activity).getCredentialAsync(activity, request, null, mainExecutor,
                new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                    @Override
                    public void onResult(GetCredentialResponse response) {
                        handle(response.getCredential());
                    }

                    @Override
                    public void onError(GetCredentialException e) {
                        if (e instanceof GetCredentialCancellationException) {
                            error("cancelled", "Sign-in was cancelled.");
                        } else if (e instanceof NoCredentialException) {
                            error("no_account", "No Google account was found on this phone. "
                                    + "Add one in the phone's Settings, then try again.");
                        } else {
                            String msg = String.valueOf(e.getMessage());
                            boolean looksLikeSetup = msg.contains("28444") || msg.contains("10:")
                                    || msg.toLowerCase().contains("developer");
                            error(looksLikeSetup ? "config" : "failed",
                                    e.getClass().getSimpleName() + ": " + msg);
                        }
                    }
                });
    }

    private void handle(Credential credential) {
        if (credential instanceof CustomCredential
                && GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(credential.getType())) {
            try {
                GoogleIdTokenCredential g = GoogleIdTokenCredential.createFrom(credential.getData());
                JSONObject o = new JSONObject();
                o.put("email", g.getId());
                o.put("name", g.getDisplayName() == null ? "" : g.getDisplayName());
                o.put("photo", g.getProfilePictureUri() == null ? "" : g.getProfilePictureUri().toString());
                // The ID token is not sent anywhere in this proof of concept. A backend
                // (for example Firebase Auth) would verify it to create a real account.
                o.put("hasIdToken", g.getIdToken() != null && !g.getIdToken().isEmpty());
                js("onGoogleSignIn", o.toString());
            } catch (Exception e) {
                error("failed", "Could not read the Google account: " + e.getMessage());
            }
        } else {
            error("failed", "Unexpected sign-in response.");
        }
    }

    private void error(String code, String message) {
        js("onGoogleSignInError", code, message);
    }

    private void js(String fn, String... args) {
        StringBuilder sb = new StringBuilder("window.").append(fn).append(" && window.").append(fn).append('(');
        for (int i = 0; i < args.length; i++) {
            if (i > 0) sb.append(',');
            sb.append(JSONObject.quote(args[i]));
        }
        sb.append(')');
        String code = sb.toString();
        main.post(() -> web.evaluateJavascript(code, null));
    }

    private String clientId() {
        String saved = prefs.getString(KEY_CLIENT_ID, "");
        if (saved != null && !saved.isEmpty()) return saved;
        return BuildConfig.WEB_CLIENT_ID == null ? "" : BuildConfig.WEB_CLIENT_ID;
    }

    @SuppressWarnings("deprecation")
    private String signingSha1() {
        try {
            PackageManager pm = activity.getPackageManager();
            Signature[] sigs;
            if (Build.VERSION.SDK_INT >= 28) {
                PackageInfo pi = pm.getPackageInfo(activity.getPackageName(), PackageManager.GET_SIGNING_CERTIFICATES);
                sigs = pi.signingInfo.getApkContentsSigners();
            } else {
                PackageInfo pi = pm.getPackageInfo(activity.getPackageName(), PackageManager.GET_SIGNATURES);
                sigs = pi.signatures;
            }
            byte[] d = MessageDigest.getInstance("SHA-1").digest(sigs[0].toByteArray());
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < d.length; i++) {
                if (i > 0) sb.append(':');
                sb.append(String.format("%02X", d[i]));
            }
            return sb.toString();
        } catch (Exception e) {
            return "unknown";
        }
    }
}
