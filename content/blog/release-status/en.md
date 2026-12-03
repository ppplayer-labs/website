---
title: "PPPlayer 4.0.6 Release Status"
excerpt: "PPPlayer 4.0.6 is now available on GitHub Releases with hosted Chromium 0.5.10 (fixing the Windows profile preferences error dialog), Windows single-instance launch protection, desktop background/minimized playback continuity, Linux Wayland/MediaKit hardening, and an ads-free build."
date: "2026-12-03"
author: "PPPlayer Team"
category: "Updates"
readTime: "4"
isDraft: false
---

PPPlayer 4.0.6 is the latest published GitHub app release, dated December 3, 2026 (commit `cbb01fce439a560244ce7ee62ad5769f73d5c560`). [GitHub Release v4.0.6](https://github.com/ppplayer-labs/app/releases/tag/v4.0.6) is the authoritative public download source for direct installers and verified SHA-256 checksums ([checksums.txt](https://github.com/ppplayer-labs/app/releases/download/v4.0.6/checksums.txt)).

**PPPlayer 4.0.6 is officially published on GitHub Releases and the Snap Store (`latest/stable`, revision `12`).** Build metadata: Application `4.0.6+18`, Publisher: `Devflier`. This release ships **completely ads-free** (Google Mobile Ads SDK, UMP consent, and Advertising ID permission removed).

## What's new in 4.0.6 (including 4.0.4–4.0.5 improvements)

- **Windows Chromium profile error fix (`flutter_chromium_webview ^0.5.10`):** Caches and reuses named persistent `CefRequestContext` instances (`profile_ppplayer_youtube_session`) for the lifetime of the CEF runtime and makes autoplay preference writes idempotent — eliminating Windows `"Profile error occurred — Your preferences can not be read"` modal dialogs during rapid track switches and 60-second idle browser reclamation.
- **Windows single-instance protection:** Adds a Win32 named mutex (`Local\PPPlayer_SingleInstance_Mutex`) after CEF subprocess dispatch so launching PPPlayer a second time focuses the existing window instead of colliding on the shared Hive/SQLite/CEF profile directory.
- **Desktop background & minimized playback continuity (4.0.5):** Keeps active playback and automatic next-track advancement running when windows are minimized, hidden (`Cmd+H`), or moved across macOS Spaces without depending on `TickerMode`, unblocks detached MediaKit desktop stream startup while minimized, and scopes macOS App Nap strictly to active playback.
- **Linux MediaKit, graphics fallback & Wayland throttling (4.0.4):** Prevents recoverable hardware decoder probe errors from aborting local playback, automatically selects software rendering on `llvmpipe`/`SwiftShader`/`SVGA3D` without invoking `libva`, supports GNOME Wayland full-occlusion 1 FPS Chromium throttling, and ships a low-overhead `~11 Hz` equalizer.
- **Linux compatibility, bundled `libmpv` & ads-free build:** FUSE3 AppImage (no `libfuse2`), bundled portable `libmpv.so.2`, root-owned `.deb` with narrowly scoped `/etc/apparmor.d/ppplayer` userns profile, and zero advertising SDKs or tracking consent flows.

## Platform compatibility & independent Store channels

| Platform | Direct GitHub Release `v4.0.6` | Store channels (tracked independently) |
| --- | --- | --- |
| **macOS** | macOS 13.0+, **Apple Silicon (`arm64`) only** — Developer ID signed, Apple notarized & stapled `PPPlayer-macOS.dmg` and `PPPlayer-macOS.zip`. Intel/universal builds are not qualified. | Direct GitHub Release only. |
| **Linux (`x86_64`)** | `ppplayer_4.0.6-18_amd64.deb` (**recommended on Ubuntu 24.04+/26.04** with AppArmor `userns` profile), FUSE3 `PPPlayer-Linux-x86_64.AppImage`, and portable `PPPlayer-Linux-x86_64.tar.gz` (all with `SHA256SUMS`). | **Snap Store (`sudo snap install ppplayer`) is live and publicly verified on `v4.0.6` (`latest/stable`, revision `12`, `core24`, `strict`, `amd64`, SHA-256 `7428c0465a1416fba2741e0d4f628c3df2e8c03a0534f16af712abe857155117`)**. Flathub submission remains pending review. |
| **Windows (`x64`)** | Unsigned Store-targeted MSIX packages are **not** attached to public GitHub Releases. | Distributed via the **Microsoft Store** (`Windows 10/11 x64`). Microsoft Store updates publish independently after Store certification completes and are not advertised as `v4.0.6` until publicly verified in the Store. |
| **Android** | Android 7.0 (API 24)+, `ARM64` & `x86_64` — signed, ads-free `PPPlayer-Android.apk` on GitHub Releases. | **Google Play** updates are managed independently. |
| **iOS** | Not yet publicly released. | iOS 15.0+ (iPhone/iPad) currently in development. |

## Linux AppArmor guidance (Ubuntu 24.04+ / 26.04)

Ubuntu 24.04+ restricts unprivileged user namespaces by default. PPPlayer **never** weakens system-wide AppArmor settings or adds an unrestricted `--no-sandbox` fallback:

- **Recommended:** Install `ppplayer_4.0.6-18_amd64.deb`, which ships a narrowly scoped `/etc/apparmor.d/ppplayer` profile allowing `userns` only for `/opt/ppplayer/{ppplayer,lib/flutter_chromium_webview_subprocess}` while keeping Chromium's native sandbox active.
- **Portable AppImage & `.tar.gz`:** Launch directly on FUSE3 systems and play local audio/video out of the box via bundled `libmpv.so.2`, with clear non-destructive preflight diagnostics if Ubuntu AppArmor blocks unprivileged Chromium `userns`.

## Known limitations

Background YouTube playback on Android remains unsupported in this version. Download verified `v4.0.6` packages and checksums from [GitHub Release v4.0.6](https://github.com/ppplayer-labs/app/releases/tag/v4.0.6).
