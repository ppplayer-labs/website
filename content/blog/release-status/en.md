---
title: "PPPlayer 4.0.3 Release Status"
excerpt: "PPPlayer 4.0.3 is now available on GitHub Releases with Flutter CPU/memory optimizations, Chromium 0.5.8, efficient hidden/minimized video rendering, Linux FUSE3/libmpv portability with AppArmor guidance, and an ads-free build."
date: "2026-11-28"
author: "PPPlayer Team"
category: "Updates"
readTime: "4"
isDraft: false
---

PPPlayer 4.0.3 is the latest published GitHub app release, dated November 28, 2026 (commit `aa53dd37ae9ed4d71569749d1d2210d71236981c`). [GitHub Release v4.0.3](https://github.com/ppplayer-labs/app/releases/tag/v4.0.3) is the authoritative public download source for direct installers and verified SHA-256 checksums ([checksums.txt](https://github.com/ppplayer-labs/app/releases/download/v4.0.3/checksums.txt)).

**PPPlayer 4.0.3 is officially published on GitHub Releases.** Build metadata: Application `4.0.3+15`, Publisher: `Devflier`. This release ships **completely ads-free** (Google Mobile Ads SDK, UMP consent, and Advertising ID permission removed).

## What's new in 4.0.3

- **Flutter CPU & memory optimizations:** Eliminated unnecessary idle 60 FPS animations across Home, Settings, and Library (`0.0%` idle CPU on Linux Wayland/X11 and `0.05%` on Windows), scoped `playerProvider` rebuilds during playback, preserved the bounded `80 MB / 300 entries` Home artwork cache, and added **60-second idle paused Chromium browser reclamation** (`-142 MB` PSS / `-333 MB` SumRSS on Linux) with transparent resume and seek.
- **Hosted Chromium `0.5.8` & efficient hidden/minimized video rendering:** Upgraded to published `flutter_chromium_webview ^0.5.8`, introducing Linux off-screen CEF rendering suspension via `SetWindowlessFrameRate(1)` and texture-frame publication gating (without `WasHidden(true)`) plus automatic GTK window-minimization throttling — reducing CPU usage by up to `88%` when hidden and `96%` when minimized while keeping background audio and JavaScript playback state intact.
- **Mini-video reliability & accessibility:** Preserves the last valid video frame buffer across suspended transitions for flicker-free rapid Hide/Show recovery (verified across 100 rapid cycles), and adds `ExcludeFocus` alongside `IgnorePointer` and `ExcludeSemantics` so hidden mini-video surfaces never capture keyboard focus.
- **Linux compatibility, bundled `libmpv` & AppArmor guidance:** Upgraded AppImage packaging to FUSE3 (`appimagetool 1.9.1` + static FUSE3 runtime, no `libfuse2` required), bundled portable `libmpv.so.2` in both `PPPlayer-Linux-x86_64.AppImage` and `PPPlayer-Linux-x86_64.tar.gz`, hardened root-owned `.deb` packaging with `/etc/apparmor.d/ppplayer` (recommended on Ubuntu 24.04+/26.04 to preserve Chromium's native sandbox), and added non-destructive sandbox preflight diagnostics in portable launchers.
- **Ads-free build:** Ships completely ads-free with no advertising SDKs or tracking consent flows.

## Platform compatibility & independent Store channels

| Platform | Direct GitHub Release `v4.0.3` | Store channels (tracked independently) |
| --- | --- | --- |
| **macOS** | macOS 13.0+, **Apple Silicon (`arm64`) only** — Developer ID signed, Apple notarized & stapled `PPPlayer-macOS.dmg` and `PPPlayer-macOS.zip`. Intel/universal builds are not qualified. | Direct GitHub Release only. |
| **Linux (`x86_64`)** | `ppplayer_4.0.3-15_amd64.deb` (**recommended on Ubuntu 24.04+/26.04** with AppArmor `userns` profile), FUSE3 `PPPlayer-Linux-x86_64.AppImage`, and portable `PPPlayer-Linux-x86_64.tar.gz` (all with `SHA256SUMS`). | **Snap Store** updates independently and is not advertised as `v4.0.3` until publicly verified on Snapcraft. Flathub submission remains pending review. |
| **Windows (`x64`)** | Unsigned Store-targeted MSIX packages are **not** attached to public GitHub Releases. | Distributed via the **Microsoft Store** (`Windows 10/11 x64`). Microsoft Store updates publish independently after Store certification completes and are not advertised as `v4.0.3` until publicly verified in the Store. |
| **Android** | Android 7.0 (API 24)+, `ARM64` & `x86_64` — signed, ads-free `PPPlayer-Android.apk` on GitHub Releases. | **Google Play** updates are managed independently. |
| **iOS** | Not yet publicly released. | iOS 15.0+ (iPhone/iPad) currently in development. |

## Linux AppArmor guidance (Ubuntu 24.04+ / 26.04)

Ubuntu 24.04+ restricts unprivileged user namespaces by default. PPPlayer **never** weakens system-wide AppArmor settings or adds an unrestricted `--no-sandbox` fallback:

- **Recommended:** Install `ppplayer_4.0.3-15_amd64.deb`, which ships a narrowly scoped `/etc/apparmor.d/ppplayer` profile allowing `userns` only for `/opt/ppplayer/{ppplayer,lib/flutter_chromium_webview_subprocess}` while keeping Chromium's native sandbox active.
- **Portable AppImage & `.tar.gz`:** Launch directly on FUSE3 systems and play local audio/video out of the box via bundled `libmpv.so.2`, with clear non-destructive preflight diagnostics if Ubuntu AppArmor blocks unprivileged Chromium `userns`.

## Known limitations

Background YouTube playback on Android remains unsupported in this version. Download verified `v4.0.3` packages and checksums from [GitHub Release v4.0.3](https://github.com/ppplayer-labs/app/releases/tag/v4.0.3).
