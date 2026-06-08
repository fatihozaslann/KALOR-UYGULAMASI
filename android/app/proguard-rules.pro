# FitMetal ProGuard Rules

# Capacitor kuralları
-keep class com.getcapacitor.** { *; }
-keep class com.fitmetal.app.** { *; }

# AndroidX
-keep class androidx.** { *; }
-keep interface androidx.** { *; }

# WebView JavaScript interface
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# Reflection için
-keepattributes Signature
-keepattributes *Annotation*
-keepattributes EnclosingMethod
-keepattributes InnerClasses

# Gson (eğer kullanılıyorsa)
-keep class com.google.gson.** { *; }

# Log'ları kaldır (release için)
-assumenosideeffects class android.util.Log {
    public static boolean isLoggable(java.lang.String, int);
    public static int v(...);
    public static int i(...);
    public static int w(...);
    public static int d(...);
}
