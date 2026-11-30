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

// Trên tablet (Xiaomi Pad 5): mặc định chạy bản Desktop để áp giao diện iPad 2 cột mượt mà.
fun effectiveDesktop(userDesktopSetting: Boolean?, isAutoDesktop: Boolean): Boolean =
    userDesktopSetting ?: isAutoDesktop

// Trên tablet: luôn cho phép tự do xoay ngang/dọc theo cảm biến máy.
fun effectiveBrowsingOrientation(
    isEffectiveDesktop: Boolean,
    isAutoDesktop: Boolean,
    desktopOrientation: String,
): String = when {
    isAutoDesktop -> "auto"
    isEffectiveDesktop -> desktopOrientation
    else -> "portrait"
}

@Composable
fun rememberAutoDesktop(): Boolean {
    val configuration = LocalConfiguration.current
    return remember { isAutoDesktopScreen(configuration.smallestScreenWidthDp) }
}
