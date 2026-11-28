# NetMirror (Ad-Free, Redesigned & Secure)

<p align="center">
  <img src="art/icon.png" width="128" height="128" alt="NetMirror Logo" />
</p>

<p align="center">
  <b>A modernized, privacy-hardened, and performance-tuned build of NetMirror.</b><br />
  Automated startup verification bypass, dedicated native Settings UI, 120Hz VRR refresh rate engine, in-app updates, and hardware-accelerated 60 FPS / 900ms motion physics.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Android-3DDC84?style=flat-square&logo=android&logoColor=white" alt="Platform Android" />
  <img src="https://img.shields.io/badge/Version-v3.5.0_(Beta_1)-blue?style=flat-square" alt="Version v3.5.0 (Beta 1)" />
  <img src="https://img.shields.io/badge/Target_SDK-35-blue?style=flat-square" alt="Target SDK 35" />
  <img src="https://img.shields.io/badge/Ad--Free-Automated-success?style=flat-square" alt="Ad-Free" />
  <img src="https://img.shields.io/badge/Display-120Hz_%2F_VRR-purple?style=flat-square" alt="120Hz VRR" />
  <img src="https://img.shields.io/badge/Tablet-Optimized-indigo?style=flat-square" alt="Tablet Optimized" />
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