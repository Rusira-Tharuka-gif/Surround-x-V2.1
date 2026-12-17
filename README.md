<div align="center">

<!-- Quick Navigation & Status Badges -->
<a href="#features"><img src="https://img.shields.io/badge/Features-5.1_%26_8D_Studio-0EA5E9?style=for-the-badge&labelColor=080B1A" alt="Features" /></a>
<a href="#51-surround-channel-architecture"><img src="https://img.shields.io/badge/DSP-48_kHz_6CH_Matrix-6366F1?style=for-the-badge&labelColor=080B1A" alt="5.1 DSP Architecture" /></a>
<a href="#download--install"><img src="https://img.shields.io/badge/Download-Android_APK-22C55E?style=for-the-badge&logo=android&logoColor=white&labelColor=080B1A" alt="Download Android APK" /></a>
<a href="#download--install"><img src="https://img.shields.io/badge/Download-Windows_EXE-38BDF8?style=for-the-badge&logo=windows&logoColor=white&labelColor=080B1A" alt="Download Windows EXE" /></a>
<a href="../../releases"><img src="https://img.shields.io/badge/GitHub-Releases-A855F7?style=for-the-badge&logo=github&logoColor=white&labelColor=080B1A" alt="GitHub Releases" /></a>

<br /><br />

<!-- Animated Midnight Blue-Violet Glass Hero Panel -->
<img src="./.github/assets/surround-x-panel.svg" alt="Surround X — Stereo to 5.1 Surround &amp; 8D Spatial Audio Mastering Studio" width="100%" />

<p>
  <strong>Studio-grade Stereo to 5.1 Surround Sound (AC3 / DTS / FLAC) &amp; 360° 8D Spatial Audio Converter</strong><br />
  <sub>Local 48 kHz WASM mastering · Interactive 6-channel Acoustic Stage Monitor · Cross-platform for Web, Windows &amp; Android</sub>
</p>

</div>

---

## Overview

**Surround X** transforms standard stereo audio tracks into discrete **5.1 surround sound** (`FL`, `FR`, `C`, `LFE`, `SL`, `SR`) or **360° binaural 8D spatial audio** completely locally — with zero cloud uploads or server round-trips.

Built around a **Midnight Blue-Violet** glassmorphic studio console, Surround X pairs a real-time **Acoustic Stage Monitor** and **8D Spatial Radar** with a non-blocking **Web Worker + FFmpeg WASM** DSP pipeline capable of mastering long audio files smoothly across **Web**, **Windows Desktop (`.exe`)**, and **Android (`.apk`)**.

| Platform | Runtime & Packaging | Highlights |
| :--- | :--- | :--- |
| **Web Studio** | React 19 + Vite 8 + TypeScript | Real-time Web Audio 6-channel routing, AudioWorklet playback, DSP Workers, FFmpeg WASM |
| **Windows Desktop** | Electron 45 (`.exe` Installer & Portable) | Multi-channel hardware output (`--try-supported-channel-layouts`), system tray, taskbar progress & native notifications |
| **Android Mobile** | Capacitor 8 + Gradle (`.apk`) | Foreground conversion service, silent progress status bar, wake lock, and native MediaStore export to `Downloads/Surround X` |

---

## Download & Install

Pre-built binaries are automatically compiled, unit-tested, and published to **[GitHub Releases](../../releases)** on every push to `main` / `master` or version tag (`v*`).

> **[Open GitHub Releases Page →](../../releases)**

### Android (`.apk`)
1. Download **`Surround-X-<version>-android-debug.apk`** from the latest release under **Assets**.
2. Open the APK on your Android device (Android 7.0+ / API 24+) and allow installation from your browser or file manager if prompted.
3. Grant **Notification** permission when prompted so long conversions continue reliably in the background with silent status-bar progress and a completion alert.
4. Converted files are saved directly to **`Downloads/Surround X/`** via Android MediaStore, with instant **Open** and **Share** actions.

### Windows Desktop (`.exe` x64)
Choose either Windows binary from the latest release under **Assets**:
- **NSIS Installer (`Surround-X-<version>-win-x64.exe`):** Standard Windows installer with custom install directory, Start Menu entry, and Desktop shortcut.
- **Portable (`Surround-X-<version>-portable-x64.exe`):** Zero-install single executable — run directly from any folder or USB drive.

> **Hardware 5.1 / 7.1 Output:** The Electron desktop build automatically launches Chromium with `--try-supported-channel-layouts` enabled so compatible Windows 5.1/7.1 audio interfaces receive multi-channel hardware routing.

---

## Features

### 1. Four Spatial Mastering Export Formats
| Format | Channels | Spec & Bitrate | Best For |
| :--- | :--- | :--- | :--- |
| **AC3** | `5.1 (6 ch)` | Dolby Digital · `384 / 448 / 640 kbps` @ `48 kHz` | Home theaters, AV receivers, smart TVs, MKV/MP4 muxing |
| **DTS** | `5.1 (6 ch)` | DTS Coherent Acoustics · `768 kbps` @ `48 kHz` | High-bitrate surround playback & media servers |
| **FLAC** | `5.1 (6 ch)` | Lossless 24-bit/16-bit PCM compression @ `48 kHz` | Archival mastering & audiophile 5.1 playback |
| **8D Spatial** | `2.0 Binaural` | `MP3 320 kbps` or `WAV Lossless` (`Slow 12s / Medium 8s / Fast 4.5s`) | Headphones & immersive 360° rotating soundstage |

### 2. Three Precision Upmix Profiles
- **Cinema Pro:** Balanced theatrical separation — crystal-clear Center vocal anchoring, tight 120 Hz LFE sub-bass, and crisp spatial surrounds without hollow slapback echo.
- **Ambient Hall:** Expanded rear surround ambience and wider spatial presence for concert recordings and orchestral tracks.
- **Direct Discrete:** Clean, uncolored matrix mapping with strict per-channel isolation for analytical mixing and custom calibration.

### 3. Interactive Acoustic Stage Monitor & 8D Spatial Radar
- **6-Speaker Stage View:** Interactive `FL`, `C`, `FR`, `LFE`, `SL`, `SR` stage layout with real-time RMS/peak metering and bass-reactive stage glow.
- **Per-Channel Calibration:** Fine-tune individual channel gain (`-24 dB` to `+12 dB`), **Mute**, **Solo**, or run a **Sweep Calibration** tone across speakers.
- **Live 8D Radar:** Real-time azimuthal orbit indicator showing virtual listener rotation angle and stereo ear energy balance.
- **AudioWorklet Real-Time Engine:** Live 6-channel upmix preview and instant A/B auditioning before exporting.

### 4. High-Throughput Worker DSP & Safe Mastering
- **Chunked Streaming Architecture:** Processes long tracks (up to 90 min on desktop / 60 min on mobile) in bounded streaming windows without exhausting RAM.
- **C1-Continuous Soft Limiter (`softLimit95`):** Smoothly caps peaks at `-1.5 dBFS` (`<= 0.94` normalized) with zero foldback distortion or zipper noise, even on hot `-0.3 dBFS` mastered input tracks.
- **Phase-Clean LFE & Surrounds:** Isolates sub-bass (`55–120 Hz`) cleanly into `LFE` without muddying `SL`/`SR` surrounds or collapsing front `FL`/`FR` stereo width.
- **Native System Notifications:** Silent background progress in the OS notification/tray bar with a single alert on completion or cancellation.

---

## 5.1 Surround Channel Architecture

Surround X adheres to canonical **5.1 WAVEFORMATEXTENSIBLE (`0x003F`)** channel ordering and **ITU-R BS.775** downmix geometry:

| Index | Channel | Role | Azimuth / Band | Signal Routing |
| :---: | :--- | :--- | :---: | :--- |
| `0` | **FL** | Front Left | `-30°` | Preserved wide stereo left imaging without center collapse |
| `1` | **FR** | Front Right | `+30°` | Preserved wide stereo right imaging without center collapse |
| `2` | **C** | Center | `0°` | Phase-coherent mid/vocal extraction free of zipper crackle |
| `3` | **LFE** | Subwoofer | `≤ 120 Hz LPF` | Isolated low-frequency effects with controlled headroom |
| `4` | **SL** | Surround Left | `-110°` | Directional left ambient/side cues without `SL = -SR` cross-bleed |
| `5` | **SR** | Surround Right | `+110°` | Directional right ambient/side cues without cross-bleed |

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lucide Icons
- **Audio DSP & Encoding:** Web Audio API, `AudioWorklet`, Dedicated Web Workers, `@ffmpeg/ffmpeg` (`0.12.x` WASM core)
- **Desktop Packaging:** Electron 45 + `electron-builder` (NSIS Installer & Portable `.exe`)
- **Mobile Packaging:** Capacitor 8 + Android Gradle (`BackgroundConversionPlugin` & Foreground Service)
- **Testing:** Node.js native test runner (`tsx --test`) with **54 unit tests** covering DSP math, WAVE/AC3 headers, chunk alignment, download adapters, and visualizer physics

---

## Local Development & Building

### Prerequisites
- **Node.js 22+** and **npm**
- **Android APK (optional local build):** Java 21 (Temurin) + Android SDK (`compileSdk 36`)
- **Windows EXE (optional local build):** Windows 10/11 x64

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd surround-x
npm install --legacy-peer-deps
```

### 2. Run Web Studio & Tests
```bash
# Start Vite dev server on http://localhost:3000
npm run dev

# Run TypeScript typecheck and all 54 DSP / export unit tests
npm run lint
npm test

# Build production web bundle (dist/)
npm run build
```

### 3. Build Windows Desktop (`.exe`)
```bash
# Run Electron desktop app in development mode
npm run electron:dev

# Package Windows NSIS Installer + Portable .exe into release/
npm run build:win
```

### 4. Build Android (`.apk`)
```bash
# Build web bundle and sync into Capacitor Android project
npm run cap:sync

# Compile Debug APK via Gradle
cd android
./gradlew assembleDebug --no-daemon
# Output: android/app/build/outputs/apk/debug/app-debug.apk
```

---

## Automated CI/CD & GitHub Releases

Every push to `main`, `master`, or a `v*` tag triggers [`.github/workflows/release-builds.yml`](./.github/workflows/release-builds.yml):

```text
  push (main / master / v*)
         │
         ├──▶ [Job 1: build-android (ubuntu-latest)]
         │      └─ npm lint & test ─▶ vite build ─▶ cap sync ─▶ Gradle assembleDebug (.apk)
         │
         ├──▶ [Job 2: build-windows (windows-latest)]
         │      └─ npm lint & test ─▶ vite build ─▶ electron-builder (win-x64.exe & portable-x64.exe)
         │
         └──▶ [Job 3: publish-release]
                └─ Collects APK + EXE binaries ─▶ Publishes GitHub Release automatically
```

---

## Credits & Appreciation

- **Created & Developed by:** **Rusira Tharuka** (`All rights reserved. Developed by rusira`)
- **Special Thanks:**
  - **ChamathZ** — Software engineering insight, flow review, and technical perspective
  - **Minidu Madusith** — Steady brotherly backing and real-world support along the build
- **AI Engineering Partner:** **Powered by Google AI Studio & Gemini**

---

<div align="center">
  <a href="../../releases">
    <img src="https://img.shields.io/badge/Get_Latest_APK_%26_Windows_EXE-Releases-6366F1?style=for-the-badge&logo=github&labelColor=050510" alt="Download Latest Release" />
  </a>
</div>
