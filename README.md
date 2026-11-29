# NetMirror (Ad-Free, Redesigned & Secure)

<p align="center">
  <img src="art/icon.png" width="128" height="128" alt="NetMirror Logo" />
</p>

<p align="center">
  <b>A modernized, privacy-hardened, and performance-tuned build of NetMirror.</b><br />
  Automated startup verification bypass, dedicated native Settings UI, 120Hz VRR refresh rate engine, in-app updates, and hardware-accelerated 60 FPS / 900ms motion physics.
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/badges/dark/pill-platform.svg" />
    <source media="(prefers-color-scheme: light)" srcset="art/badges/light/pill-platform.svg" />
    <img src="art/badges/dark/pill-platform.svg" alt="Platform Android" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/badges/dark/pill-version.svg" />
    <source media="(prefers-color-scheme: light)" srcset="art/badges/light/pill-version.svg" />
    <img src="art/badges/dark/pill-version.svg" alt="Version v3.5.0 (Beta 1)" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/badges/dark/pill-sdk.svg" />
    <source media="(prefers-color-scheme: light)" srcset="art/badges/light/pill-sdk.svg" />
    <img src="art/badges/dark/pill-sdk.svg" alt="Target SDK 35" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/badges/dark/pill-adfree.svg" />
    <source media="(prefers-color-scheme: light)" srcset="art/badges/light/pill-adfree.svg" />
    <img src="art/badges/dark/pill-adfree.svg" alt="Ad-Free" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/badges/dark/pill-display.svg" />
    <source media="(prefers-color-scheme: light)" srcset="art/badges/light/pill-display.svg" />
    <img src="art/badges/dark/pill-display.svg" alt="120Hz / VRR" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/badges/dark/pill-tablet.svg" />
    <source media="(prefers-color-scheme: light)" srcset="art/badges/light/pill-tablet.svg" />
    <img src="art/badges/dark/pill-tablet.svg" alt="Tablet Optimized" />
  </picture>
  <a href="https://github.com/smartworldarafath/Netmirror/releases">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="art/badges/dark/pill-downloads.svg" />
      <source media="(prefers-color-scheme: light)" srcset="art/badges/light/pill-downloads.svg" />
      <img src="art/badges/dark/pill-downloads.svg" alt="Total Downloads" />
    </picture>
  </a>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/badges/dark/pill-visitors.svg" />
    <source media="(prefers-color-scheme: light)" srcset="art/badges/light/pill-visitors.svg" />
    <img src="art/badges/dark/pill-visitors.svg" alt="Total Visitors" />
  </picture>
  <img src="https://komarev.com/ghpvc/?username=smartworldarafath-Netmirror&abbreviated=false" width="1" height="1" alt="" />
</p>

---


<div align="center">

### 🛠️ Languages & Tech Stack

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/smartworldarafath/smartworldarafath/main/assets/readme/dark/pill-smali.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/smartworldarafath/smartworldarafath/main/assets/readme/light/pill-smali.svg" />
    <img src="https://raw.githubusercontent.com/smartworldarafath/smartworldarafath/main/assets/readme/dark/pill-smali.svg" alt="Smali" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/smartworldarafath/smartworldarafath/main/assets/readme/dark/pill-js.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/smartworldarafath/smartworldarafath/main/assets/readme/light/pill-js.svg" />
    <img src="https://raw.githubusercontent.com/smartworldarafath/smartworldarafath/main/assets/readme/dark/pill-js.svg" alt="JavaScript" />
  </picture>
</p>

</div>

## 🚀 What's New in v3.5.0 (Beta 1)

### 1. 🎨 Complete Settings, App Info & App Updates Redesign
* **Glassmorphic Settings UI:** Modernized full-screen Settings with ambient radial glow, inline search filter, colored gradient icon badges, and reorganized sections (`History`, `Likes`, `Saved`, `Appearance`, `Video Quality`, `1080p Full HD Streaming`, `App Info`, `App Updates`, `Advanced`).
* **App Info & Updates:** Redesigned App Info (Build 350, Beta 1, package copy action) and App Updates (live APK size, semver comparison, glowing update trigger).

### 2. 📚 Library & Playback Quality Engine
* **Watch History (15-Day Retention):** YouTube-style grouped watch history stored in `localStorage` with automatic deletion of entries older than 15 calendar days.
* **Saved & Likes:** Categorized `Series` and `Movies` capsule views; `My List` saves titles directly into `Saved`.
* **Video Quality Selector:** `Low`, `Medium`, and `High` preference automatically applied to JW Player streams.

### 3. 🌗 Tri-Mode Theme Engine, Floating Dock & UI Redesigns
* **Floating Pill Navigation Dock:** Modern translucent pill dock (`Home`, `Series`, `Movies`, `Setting`) with a 3D neon "N" centerpiece, spring-physics glowing red indicator, and full-bleed content behind the dock.
* **Appearance Modes:** Grey Dark (default), pure `#000000` AMOLED Dark, and fully optimized Light Mode across the entire app (video player locked to dark).
* **Details Modal & Player Panel:** Redesigned details sheet with capsule tabs, action bar (`My List`, `Share`, `Rate`, `Reports`), and a transparent frosted-blur JW Player settings menu.

### 4. 🐛 Bug Fixes
* **Android Native Back Gesture:** Authoritative `pressfromAPP` hook ensures reliable back navigation across Settings, all subpages, Details modal, Search, Video Player, and Profile popup.
* **Profile Popup:** Icon-origin animated popup displaying the current app icon and `"Netmirror Activated Successfully"`.

---

## 🌟 Previous: v3.4.1 (Critical Hotfix)

### 1. ⚡ Resolved App Freeze & Image Loading Regression
* **Eliminated Event-Loop Starvation:** Removed recursive DOM MutationObserver that caused main-thread lockups and froze the user interface after 1-3 seconds.
* **Instant LazyLoad Processing:** Completely freed the JavaScript event loop, allowing `lazyload.min.js` to process image trays at maximum speed — zero blank placeholder boxes, all movie and series posters load instantly.
* **Zero-Overhead Player Stacking:** Retained pure CSS viewport stacking (`#player` z-index `99999`, bottom bar `5`), cleanly hiding the bottom navigation bar during video and pre-roll playback without any JavaScript observation overhead.

### 2. 🎨 Edge-to-Edge Glowing Glass App Icon (v3.4.0)
* High-resolution glowing glass "N" artwork across all mipmap densities (`mdpi`, `hdpi`, `xhdpi`, `xxhdpi`, `xxxhdpi`).
* Edge-to-edge scaling for adaptive circular, squircle, and round-rect launcher masks.
* Restored standard platform system colors in `colors.xml`.

---

## 🌟 Previous Features in v3.3.0

### 1. ⚙️ Dedicated Full-Screen Settings Suite
* **Modernized 1080p Control:** Removed the intrusive legacy floating dialog; integrated a sleek, smooth animated switch toggle with live backend cookie synchronization (`/mobile/setting.php`).
* **App Info Sub-Screen:** Detailed system and mod specifications (Version 3.3.0, Target SDK 35, Universal ABIs, sandbox audits).
* **Live In-App Updates:** Integrated directly with the [GitHub Releases API](https://api.github.com/repos/smartworldarafath/Netmirror/releases/latest) to fetch changelogs and download new APK updates from within the application.
* **Advanced Refresh Rate Engine:** User-selectable display modes:
  * **60Hz (Standard - Battery Saver)**
  * **90Hz (Balanced)**
  * **120Hz (Ultra Smooth 120 FPS)**
  * **Dynamic / Variable (VRR):** Touch boost to maximum refresh rate while scrolling, dropping to 60Hz when idle.
  * *Capability Check:* Displays friendly notification if the device's hardware does not physically support 120Hz.

### 2. 📱 Android Native Back Gesture Handling
* Seamless routing across all views:
  * Closes video player if playing (`.btn-payer-back`).
  * Dismisses details/trailer modals (`.btn-close2`).
  * Collapses search overlay if active.
  * Navigates back from Settings sub-pages to Settings main, and from Settings main to Home.
  * Handles standard web view history before prompting application exit.

### 3. 🖥️ Tablet & Large Screen Optimization
* Full support for Android tablets, foldables, and multi-window environments via `<supports-screens>` manifest declarations and adaptive CSS breakpoints (`min-width: 600px` / `min-width: 900px`).

### 4. 🛡️ Startup Ad Bypass & Zero Tracker Policy
* Automated invisible handshake with CDN gateway; zero forced browser redirections.
* 100% clean security audit: 0 media projection, 0 background audio recording, 0 location tracking.

---

## 📂 Repository Structure

```
NetMirror/
├── AndroidManifest.xml          # Cleaned manifest (SDK 35, tablet support, minimum permissions)
├── apktool.yml                  # Apktool v3.4.1 build configuration (versionCode: 341)
├── art/
│   └── icon.png                 # High-resolution application launcher logo
├── assets/
│   ├── enhancer.js              # Native JavaScript UI, Settings, 120Hz & SPA routing engine
│   └── index.android.bundle     # React Native runtime bundle
├── res/
│   ├── anim/                    # 900ms smooth cubic-bezier window animations
│   └── values/styles.xml        # Theme definitions linked to NetMirrorWindowAnimation
└── smali/
    ├── app/netmirror/nmv2/MainActivity.smali           # Pre-seeds CookieManager & applies display Hz
    └── com/reactnativecommunity/webview/
        ├── NetMirrorBridge.smali                       # Native JavaScriptInterface for 120Hz & updates
        ├── UIEnhancer.smali                            # Asset loader & VRR touch-boost engine
        └── i.smali                                     # WebViewClient lifecycle integration
```

---

## 🛠️ How to Build from Source

```bash
# 1. Build APK
apktool b . -o NetMirror_unaligned.apk

# 2. Zipalign (4-byte alignment)
zipalign -v -p 4 NetMirror_unaligned.apk NetMirror_aligned.apk

# 3. Sign with Android debug keystore
apksigner sign --ks ~/.android/debug.keystore --ks-pass pass:android --key-pass pass:android --out NetMirror_signed.apk NetMirror_aligned.apk

# 4. Install via ADB
adb install -r NetMirror_signed.apk
```

---

## ⚖️ Disclaimer

This project is intended strictly for educational, performance analysis, and accessibility enhancement purposes. All trademarks, logos, and media streaming endpoints belong to their respective owners.
