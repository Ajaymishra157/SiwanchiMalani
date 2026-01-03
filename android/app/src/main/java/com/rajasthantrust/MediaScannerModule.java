package com.rajasthantrust;// Replace with your package name

import android.media.MediaScannerConnection;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class MediaScannerModule extends ReactContextBaseJavaModule {
    private final ReactApplicationContext reactContext;

    public MediaScannerModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
    }

    @Override
    public String getName() {
        return "MediaScannerModule";
    }

    @ReactMethod
    public void scanFile(String filePath, String mimeType) {
        MediaScannerConnection.scanFile(
            reactContext,
            new String[]{filePath},
            new String[]{mimeType},
            null
        );
    }
}
