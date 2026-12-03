// Site configuration
export const SITE_URL = 'https://ppplayer.com'
export const SITE_NAME = 'PPPlayer'
export const SITE_TAGLINE = 'A free, open-source media player. No account. Just play.'

export const PROJECT_LINKS = {
  organization: 'https://github.com/ppplayer-labs',
  source: 'https://github.com/ppplayer-labs/app',
  contribute: 'https://github.com/ppplayer-labs/.github/blob/main/CONTRIBUTING.md',
  issues: 'https://github.com/ppplayer-labs/app/issues',
  license: 'https://github.com/ppplayer-labs/ppplayer/blob/main/LICENSE',
}

export const LATEST_RELEASE_VERSION = '4.0.6'
export const LATEST_RELEASE_TAG = 'v4.0.6'
export const LATEST_RELEASE_DATE = 'December 3, 2026'
export const LATEST_RELEASE_COMMIT = 'cbb01fce439a560244ce7ee62ad5769f73d5c560'
export const LATEST_RELEASE_URL = 'https://github.com/ppplayer-labs/app/releases/tag/v4.0.6'
export const LATEST_RELEASE_CHECKSUMS_URL =
  'https://github.com/ppplayer-labs/app/releases/download/v4.0.6/checksums.txt'
export const LATEST_RELEASE_LINUX_SHA256SUMS_URL =
  'https://github.com/ppplayer-labs/app/releases/download/v4.0.6/SHA256SUMS'

// Direct GitHub Release links point to verified immutable v4.0.6 assets.
// Snap Store (latest/stable, rev 12) is verified on v4.0.6; Microsoft Store and Google Play publish on independent schedules.
export const DOWNLOAD_LINKS = {
  ios: 'https://apps.apple.com/app/ppplayer',
  android: 'https://play.google.com/store/apps/details?id=com.ppplayer.app&pcampaignid=web_share',
  windows: 'https://apps.microsoft.com/store/detail/9NKNDF67BG4X?cid=DevShareMCLPCS',
  macos: 'https://github.com/ppplayer-labs/app/releases/download/v4.0.6/PPPlayer-macOS.dmg',
  macosZip: 'https://github.com/ppplayer-labs/app/releases/download/v4.0.6/PPPlayer-macOS.zip',
  androidApk: 'https://github.com/ppplayer-labs/app/releases/download/v4.0.6/PPPlayer-Android.apk',
  androidAab: 'https://github.com/ppplayer-labs/app/releases/download/v4.0.6/PPPlayer-Android.aab',
  linuxSnap: 'https://snapcraft.io/ppplayer',
  linuxSnapCmd: 'sudo snap install ppplayer',
  linuxAppImage: 'https://github.com/ppplayer-labs/app/releases/download/v4.0.6/PPPlayer-Linux-x86_64.AppImage',
  linuxDeb: 'https://github.com/ppplayer-labs/app/releases/download/v4.0.6/ppplayer_4.0.6-18_amd64.deb',
  linuxTarGz: 'https://github.com/ppplayer-labs/app/releases/download/v4.0.6/PPPlayer-Linux-x86_64.tar.gz',
}

export type ReleaseAsset = {
  id: string;
  platform: 'macOS' | 'Linux' | 'Android';
  label: string;
  filename: string;
  architecture: string;
  href: string;
  sha256: string;
  note?: string;
};

// Verified SHA-256 digests from GitHub Release v4.0.6 (commit cbb01fce439a560244ce7ee62ad5769f73d5c560)
export const LATEST_RELEASE_ASSETS: ReleaseAsset[] = [
  {
    id: 'macos-dmg',
    platform: 'macOS',
    label: 'macOS Installer (DMG)',
    filename: 'PPPlayer-macOS.dmg',
    architecture: 'Apple Silicon (arm64)',
    href: DOWNLOAD_LINKS.macos,
    sha256: '98a29a9749fcb7abf28903cb88b36215e7770a5997c90f2bde995dd0235c1c97',
    note: 'Developer ID signed & Apple notarized',
  },
  {
    id: 'macos-zip',
    platform: 'macOS',
    label: 'macOS App Archive (ZIP)',
    filename: 'PPPlayer-macOS.zip',
    architecture: 'Apple Silicon (arm64)',
    href: DOWNLOAD_LINKS.macosZip,
    sha256: '9885a84289f9e68b1172d876758df5563fc61eb7682195530b1a2b78e3474f96',
    note: 'Notarized & stapled .app bundle',
  },
  {
    id: 'linux-deb',
    platform: 'Linux',
    label: 'Debian / Ubuntu (.deb)',
    filename: 'ppplayer_4.0.6-18_amd64.deb',
    architecture: 'Linux x86_64 (amd64)',
    href: DOWNLOAD_LINKS.linuxDeb,
    sha256: 'ef6d6ab2f85bae79b1e5018911a5494547a6cceb40d35b334cae9bcf0853e9d8',
    note: 'Recommended on Ubuntu 24.04+/26.04 (includes AppArmor userns profile)',
  },
  {
    id: 'linux-appimage',
    platform: 'Linux',
    label: 'Linux AppImage (FUSE3)',
    filename: 'PPPlayer-Linux-x86_64.AppImage',
    architecture: 'Linux x86_64',
    href: DOWNLOAD_LINKS.linuxAppImage,
    sha256: 'cfc4e6238ccf2dab91c81f80f38d04f9f65d33a632fb8630896aa2d37bd3ef83',
    note: 'No libfuse2 required; bundles portable libmpv',
  },
  {
    id: 'linux-targz',
    platform: 'Linux',
    label: 'Linux Portable Archive (.tar.gz)',
    filename: 'PPPlayer-Linux-x86_64.tar.gz',
    architecture: 'Linux x86_64',
    href: DOWNLOAD_LINKS.linuxTarGz,
    sha256: '0ef8862fed352c1a43f6b9260ed9e57826fb766b5043ab16637076489ac3273a',
    note: 'Portable bundle with libmpv & desktop metadata',
  },
  {
    id: 'android-apk',
    platform: 'Android',
    label: 'Android Direct APK',
    filename: 'PPPlayer-Android.apk',
    architecture: 'ARM64 / x86_64 (API 24+)',
    href: DOWNLOAD_LINKS.androidApk,
    sha256: 'af0f54cacdce63d9f84f6de71f35ef4019610c6e6e7cf15507ef69a67d706d85',
    note: 'Signed release APK (ads-free build)',
  },
]

export type PlatformDownloadOption = {
  id: string;
  name: string;
  subtitle?: string;
  badge?: string;
  isAvailable: boolean;
  href: string;
  isExternal?: boolean;
};

export type PlatformConfig = {
  id: string;
  name: string;
  label: string;
  description: string;
  badge: string;
  href: string;
  color: string;
  isAvailable: boolean;
  releaseChannelLabel: string;
  requirements: {
    os: string;
    architecture: string;
    memory: string;
  };
  secondaryHref?: string;
  secondaryBadge?: string;
  secondaryIsAvailable?: boolean;
  tertiaryHref?: string;
  tertiaryBadge?: string;
  tertiaryIsAvailable?: boolean;
  quaternaryHref?: string;
  quaternaryBadge?: string;
  quaternaryIsAvailable?: boolean;
  installCommand?: string;
  downloadOptions?: PlatformDownloadOption[];
};

// Platform data
export const PLATFORMS: PlatformConfig[] = [
  {
    id: 'macos',
    name: 'macOS',
    label: 'Mac · Apple Silicon (arm64)',
    description: 'Signed & Apple-notarized v4.0.6 direct download for Apple Silicon Macs.',
    badge: 'DMG (v4.0.6)',
    href: DOWNLOAD_LINKS.macos,
    color: 'from-gray-400 to-gray-200',
    isAvailable: true,
    releaseChannelLabel: `PPPlayer ${LATEST_RELEASE_TAG} (GitHub Release)`,
    requirements: {
      os: 'macOS 13.0 or newer',
      architecture: 'Apple Silicon (arm64)',
      memory: '4 GB RAM (Recommended)',
    },
    secondaryHref: DOWNLOAD_LINKS.macosZip,
    secondaryBadge: 'ZIP (v4.0.6)',
    secondaryIsAvailable: true,
    downloadOptions: [
      {
        id: 'macos-dmg',
        name: 'DMG Installer (v4.0.6)',
        subtitle: 'Apple Silicon (arm64) · Signed & notarized',
        isAvailable: true,
        href: DOWNLOAD_LINKS.macos,
        isExternal: false,
      },
      {
        id: 'macos-zip',
        name: 'ZIP Archive (v4.0.6)',
        subtitle: 'Apple Silicon (arm64) · Signed & stapled .app',
        isAvailable: true,
        href: DOWNLOAD_LINKS.macosZip,
        isExternal: false,
      },
    ],
  },
  {
    id: 'windows',
    name: 'Windows',
    label: 'Windows 10+ · x64',
    description: 'Distributed through the Microsoft Store (Store versions publish independently).',
    badge: 'Microsoft Store',
    href: DOWNLOAD_LINKS.windows,
    color: 'from-blue-400 to-cyan-300',
    isAvailable: true,
    releaseChannelLabel: 'Microsoft Store (Store version managed independently)',
    requirements: {
      os: 'Windows 10 or later (64-bit)',
      architecture: 'x64',
      memory: '4 GB RAM (Recommended)',
    },
    downloadOptions: [
      {
        id: 'windows-store',
        name: 'Microsoft Store',
        subtitle: 'Windows 10/11 x64 · Store updates roll out independently',
        isAvailable: true,
        href: DOWNLOAD_LINKS.windows,
        isExternal: true,
      },
    ],
  },
  {
    id: 'linux',
    name: 'Linux',
    label: 'Linux · x86_64',
    description: 'v4.0.6 .deb (recommended on Ubuntu 24.04+), FUSE3 AppImage, portable .tar.gz, and Snap Store (v4.0.6 · rev 12).',
    badge: '.deb (v4.0.6)',
    href: DOWNLOAD_LINKS.linuxDeb,
    color: 'from-yellow-400 to-amber-300',
    isAvailable: true,
    releaseChannelLabel: `PPPlayer ${LATEST_RELEASE_TAG} (GitHub Release & Snap Store rev 12)`,
    requirements: {
      os: 'Ubuntu 20.04+ / Debian 11+ / modern Linux',
      architecture: 'x86_64',
      memory: '4 GB RAM (Recommended)',
    },
    secondaryHref: DOWNLOAD_LINKS.linuxAppImage,
    secondaryBadge: 'AppImage',
    secondaryIsAvailable: true,
    tertiaryHref: DOWNLOAD_LINKS.linuxTarGz,
    tertiaryBadge: '.tar.gz',
    tertiaryIsAvailable: true,
    quaternaryHref: DOWNLOAD_LINKS.linuxSnap,
    quaternaryBadge: 'Snap Store (v4.0.6)',
    quaternaryIsAvailable: true,
    installCommand: DOWNLOAD_LINKS.linuxSnapCmd,
    downloadOptions: [
      {
        id: 'linux-deb',
        name: 'Debian / Ubuntu .deb (v4.0.6)',
        subtitle: 'x86_64 · Recommended on Ubuntu 24.04+/26.04 (AppArmor profile)',
        isAvailable: true,
        href: DOWNLOAD_LINKS.linuxDeb,
        isExternal: false,
      },
      {
        id: 'linux-appimage',
        name: 'AppImage FUSE3 (v4.0.6)',
        subtitle: 'x86_64 · No libfuse2 required · Bundled libmpv',
        isAvailable: true,
        href: DOWNLOAD_LINKS.linuxAppImage,
        isExternal: false,
      },
      {
        id: 'linux-targz',
        name: 'Portable .tar.gz (v4.0.6)',
        subtitle: 'x86_64 · Self-contained portable archive with libmpv',
        isAvailable: true,
        href: DOWNLOAD_LINKS.linuxTarGz,
        isExternal: false,
      },
      {
        id: 'linux-snap',
        name: 'Snap Store (v4.0.6 · rev 12)',
        subtitle: 'Snapcraft latest/stable · Verified core24 strict amd64 package',
        isAvailable: true,
        href: DOWNLOAD_LINKS.linuxSnap,
        isExternal: true,
      },
    ],
  },
  {
    id: 'ios',
    name: 'iOS',
    label: 'iPhone & iPad · ARM64',
    description: 'PPPlayer for iOS is currently in development.',
    badge: 'Coming Soon',
    href: DOWNLOAD_LINKS.ios,
    color: 'from-slate-400 to-slate-200',
    isAvailable: false,
    releaseChannelLabel: 'iOS (In Development)',
    requirements: {
      os: 'iOS 15.0 or newer',
      architecture: 'ARM64',
      memory: '2 GB RAM (Recommended)',
    },
  },
  {
    id: 'android',
    name: 'Android',
    label: 'Android · ARM64 / x86_64',
    description: 'v4.0.6 signed APK on GitHub Releases (ads-free) and Google Play.',
    badge: 'APK (v4.0.6)',
    href: DOWNLOAD_LINKS.androidApk,
    color: 'from-green-400 to-emerald-300',
    isAvailable: true,
    releaseChannelLabel: `PPPlayer ${LATEST_RELEASE_TAG} APK (GitHub Release · Google Play independent)`,
    requirements: {
      os: 'Android 7.0 (API 24) or newer',
      architecture: 'ARM64 / x86_64',
      memory: '2 GB RAM (Recommended)',
    },
    secondaryHref: DOWNLOAD_LINKS.android,
    secondaryBadge: 'Google Play',
    secondaryIsAvailable: true,
    downloadOptions: [
      {
        id: 'android-apk',
        name: 'Direct APK (v4.0.6)',
        subtitle: 'ARM64 / x86_64 · Signed release APK (ads-free)',
        isAvailable: true,
        href: DOWNLOAD_LINKS.androidApk,
        isExternal: false,
      },
      {
        id: 'android-play',
        name: 'Google Play',
        subtitle: 'Store channel updates independently from GitHub Releases',
        isAvailable: true,
        href: DOWNLOAD_LINKS.android,
        isExternal: true,
      },
    ],
  },
];

// Feature cards
export const FEATURES = [
  {
    id: 'discovery',
    icon: 'Compass',
    title: 'Artist Discovery',
    description: 'Find new artists you\'ve never heard of. Browse profiles and go deep into full discographies.',
  },
  {
    id: 'related',
    icon: 'GitBranch',
    title: 'Related Artists',
    description: 'Explore artists connected to the ones you already love. Always know who to listen to next.',
  },
  {
    id: 'radio',
    icon: 'Radio',
    title: 'Artist Radio',
    description: 'Start an infinite radio from any artist. Sit back and let PPPlayer take over.',
  },
  {
    id: 'playlists',
    icon: 'ListMusic',
    title: 'Artist Playlists',
    description: 'Browse curated playlists built around your favorite artists. Handpicked, not algorithmic.',
  },
  {
    id: 'genres',
    icon: 'LayoutGrid',
    title: 'Genre Exploration',
    description: 'Browse music by genre and discover what\'s trending globally right now.',
  },
  {
    id: 'player',
    icon: 'Music2',
    title: 'Beautiful Player',
    description: 'A clean, immersive full-screen player with rich artwork, track info, and smooth controls.',
  },
]


export const getPlatformOptions = (
  platformId: string | null,
  t?: { primaryDownload: string; directDownload: string; comingSoon: string }
): PlatformDownloadOption[] => {
  if (!platformId) return [];
  const p = PLATFORMS.find((p) => p.id === platformId);
  if (!p) return [];

  if (p.downloadOptions && p.downloadOptions.length > 0) {
    return p.downloadOptions.map((opt) => ({
      ...opt,
      badge: opt.isAvailable ? opt.badge : (t?.comingSoon || 'Coming Soon'),
    }));
  }

  const opts: PlatformDownloadOption[] = [
    {
      id: `${p.id}-primary`,
      name: p.badge || t?.primaryDownload || 'Download',
      badge: p.isAvailable ? undefined : (t?.comingSoon || 'Coming Soon'),
      isAvailable: p.isAvailable,
      href: p.href,
      isExternal: p.badge?.includes('Store') || p.badge?.includes('Play') || p.badge?.includes('Snap'),
    }
  ];

  if (p.secondaryHref && p.secondaryBadge) {
    opts.push({
      id: `${p.id}-secondary`,
      name: p.secondaryBadge || t?.directDownload || 'Direct Download',
      badge: p.secondaryIsAvailable === false ? (t?.comingSoon || 'Coming Soon') : undefined,
      isAvailable: p.secondaryIsAvailable !== false,
      href: p.secondaryHref,
      isExternal: false,
    });
  }

  if (p.tertiaryHref && p.tertiaryBadge) {
    opts.push({
      id: `${p.id}-tertiary`,
      name: p.tertiaryBadge,
      badge: p.tertiaryIsAvailable === false ? (t?.comingSoon || 'Coming Soon') : undefined,
      isAvailable: p.tertiaryIsAvailable !== false,
      href: p.tertiaryHref,
      isExternal: false,
    });
  }

  if (p.quaternaryHref && p.quaternaryBadge) {
    opts.push({
      id: `${p.id}-quaternary`,
      name: p.quaternaryBadge,
      badge: p.quaternaryIsAvailable === false ? (t?.comingSoon || 'Coming Soon') : undefined,
      isAvailable: p.quaternaryIsAvailable !== false,
      href: p.quaternaryHref,
      isExternal: p.quaternaryBadge.includes('Store') || p.quaternaryBadge.includes('Snap'),
    });
  }

  return opts;
};
