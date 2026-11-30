package com.eepiemi.materialbook.utils

import android.content.pm.ActivityInfo
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.platform.LocalConfiguration

fun isAutoDesktopScreen(smallestScreenWidthDp: Int): Boolean = smallestScreenWidthDp >= 600

fun appOrientation(
    isFullscreen: Boolean,
    isMessagesLayerOpen: Boolean = false,
    browsingOrientation: String = "portrait",
): Int = when {
    isFullscreen -> ActivityInfo.SCREEN_ORIENTATION_FULL_SENSOR
    isMessagesLayerOpen -> ActivityInfo.SCREEN_ORIENTATION_FULL_USER
    browsingOrientation == "auto" -> ActivityInfo.SCREEN_ORIENTATION_FULL_USER
    browsingOrientation == "landscape" -> ActivityInfo.SCREEN_ORIENTATION_USER_LANDSCAPE
    else -> ActivityInfo.SCREEN_ORIENTATION_USER_PORTRAIT
}

// Trên tablet: mặc định mở bản Mobile (iPad Mode) để vuốt mượt, vẫn có thể bật Desktop trong Settings.
fun effectiveDesktop(userDesktopSetting: Boolean?, isAutoDesktop: Boolean): Boolean =
    userDesktopSetting ?: false

// Trên tablet (Xiaomi Pad 5): cho phép tự do xoay ngang/dọc ngay cả ở bản Mobile.
fun effectiveBrowsingOrientation(
    isEffectiveDesktop: Boolean,
    isAutoDesktop: Boolean,
    desktopOrientation: String,
): String = when {
    isEffectiveDesktop -> desktopOrientation
    isAutoDesktop -> "auto"
    else -> "portrait"
}

@Composable
fun rememberAutoDesktop(): Boolean {
    val configuration = LocalConfiguration.current
    return remember { isAutoDesktopScreen(configuration.smallestScreenWidthDp) }
}
