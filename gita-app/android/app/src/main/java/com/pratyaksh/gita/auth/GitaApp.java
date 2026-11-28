package com.pratyaksh.gita.auth;

import android.app.Activity;
import android.app.Application;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.webkit.WebView;

import java.lang.reflect.Field;

/**
 * Adds the Google sign-in bridge ("GAuth") to the original app's WebView.
 *
 * The original MainActivity (in legacy/classes.dex) is left unchanged. Once it has created its
 * WebView, this attaches the bridge and loads the page again so the page can see window.GAuth.
 */
public class GitaApp extends Application implements Application.ActivityLifecycleCallbacks {
    private static final String TAG = "GitaAuth";
    private static final String MAIN = "com.pratyaksh.gita.MainActivity";
    private static final String START_URL = "file:///android_asset/index.html";

    @Override
    public void onCreate() {
        super.onCreate();
        registerActivityLifecycleCallbacks(this);
    }

    @Override
    public void onActivityCreated(Activity activity, Bundle savedInstanceState) {
        if (!MAIN.equals(activity.getClass().getName())) return;
        // Runs after MainActivity.onCreate() has finished and its WebView exists.
        new Handler(Looper.getMainLooper()).post(() -> attach(activity));
    }

    private void attach(Activity activity) {
        try {
            Field f = activity.getClass().getDeclaredField("web");
            f.setAccessible(true);
            WebView web = (WebView) f.get(activity);
            if (web == null) return;
            web.addJavascriptInterface(new GoogleAuthBridge(activity, web), "GAuth");
            web.loadUrl(START_URL); // a JS interface is only visible to pages loaded after it is added
        } catch (Exception e) {
            Log.e(TAG, "Could not attach Google sign-in to the WebView", e);
        }
    }

    @Override public void onActivityStarted(Activity a) {}
    @Override public void onActivityResumed(Activity a) {}
    @Override public void onActivityPaused(Activity a) {}
    @Override public void onActivityStopped(Activity a) {}
    @Override public void onActivitySaveInstanceState(Activity a, Bundle b) {}
    @Override public void onActivityDestroyed(Activity a) {}
}
