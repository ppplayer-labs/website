import React from 'react'
import { Link } from '@/i18n/routing'
import {
  LATEST_RELEASE_ASSETS,
  LATEST_RELEASE_CHECKSUMS_URL,
  LATEST_RELEASE_DATE,
  LATEST_RELEASE_LINUX_SHA256SUMS_URL,
  LATEST_RELEASE_TAG,
  LATEST_RELEASE_URL,
} from '@/lib/constants'

export default function ReleaseVerificationSection({ locale }: { locale: string }) {
  const isPt = locale === 'pt-BR'

  return (
    <section
      aria-labelledby="release-verification-heading"
      className="py-12 md:py-20 bg-[var(--color-bg-base)] text-white relative z-10 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-red-400 mb-2">
              {isPt ? `Lançamento verificado no GitHub · ${LATEST_RELEASE_DATE}` : `Verified GitHub Release · ${LATEST_RELEASE_DATE}`}
            </p>
            <h2
              id="release-verification-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white"
            >
              {isPt
                ? `Downloads diretos e SHA-256 do PPPlayer ${LATEST_RELEASE_TAG}`
                : `PPPlayer ${LATEST_RELEASE_TAG} Direct Downloads & SHA-256 Verification`}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
              {isPt
                ? 'Versão sem anúncios com Chromium 0.5.10 (cache de perfil persistente no Windows e proteção de instância única), continuidade de reprodução em segundo plano e minimizado no desktop, além de correções de mídia e Wayland no Linux.'
                : 'Ads-free release with Chromium 0.5.10 (persistent profile context reuse on Windows and single-instance protection), desktop background and minimized playback continuity, and Linux Wayland/MediaKit stability improvements.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <a
              href={LATEST_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white transition-colors"
            >
              GitHub Release {LATEST_RELEASE_TAG}
            </a>
            <a
              href={LATEST_RELEASE_CHECKSUMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition-colors"
            >
              checksums.txt
            </a>
            <a
              href={LATEST_RELEASE_LINUX_SHA256SUMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition-colors"
            >
              Linux SHA256SUMS
            </a>
          </div>
        </div>

        {/* Verified Asset Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LATEST_RELEASE_ASSETS.map((asset) => (
            <div
              key={asset.id}
              className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-red-400">
                    {asset.platform}
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 font-medium">
                    {asset.architecture}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{asset.label}</h3>
                {asset.note && (
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{asset.note}</p>
                )}
              </div>

              <div className="space-y-3">
                <div className="rounded-xl bg-black/40 border border-white/5 p-2.5">
                  <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">
                    SHA-256 ({asset.filename})
                  </span>
                  <code className="block font-mono text-[11px] text-slate-300 break-all select-all leading-relaxed">
                    {asset.sha256}
                  </code>
                </div>
                <a
                  href={asset.href}
                  download
                  className="inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white text-black hover:bg-slate-200 text-xs font-semibold transition-colors"
                >
                  <span>{isPt ? `Baixar ${asset.filename}` : `Download ${asset.filename}`}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Store Independence & Linux AppArmor Guidance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
              {isPt ? 'Microsoft Store, Snap Store e Google Play' : 'Independent Store Channels (Microsoft Store & Snap Store)'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {isPt
                ? `A Microsoft Store (Windows), a Snap Store (Linux) e a Google Play (Android) seguem ciclos próprios de certificação e publicação. O PPPlayer ${LATEST_RELEASE_TAG} está publicado e verificado no GitHub Releases; as versões nas lojas permanecem independentes até que cada publicação seja verificada.`
                : `Microsoft Store (Windows), Snap Store (Linux), and Google Play (Android) maintain independent certification and release schedules. Direct downloads above serve verified ${LATEST_RELEASE_TAG} GitHub Release artifacts; Store channels are not advertised as ${LATEST_RELEASE_TAG} until each Store listing is publicly verified.`}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
              {isPt ? 'Compatibilidade Linux e orientação AppArmor' : 'Linux Compatibility & AppArmor Guidance'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {isPt
                ? 'No Ubuntu 24.04+/26.04, recomendamos o pacote .deb: ele instala um perfil AppArmor restrito (/etc/apparmor.d/ppplayer) que preserva o sandbox nativo do Chromium. O AppImage usa FUSE3 (dispensa libfuse2) e, junto com o .tar.gz portátil, empacota libmpv para mídia local sem enfraquecer o AppArmor.'
                : 'On Ubuntu 24.04+/26.04, the .deb package is recommended because it ships a narrowly scoped /etc/apparmor.d/ppplayer userns profile that preserves Chromium\u2019s native sandbox. The FUSE3 AppImage requires no libfuse2, and both the AppImage and portable .tar.gz bundle libmpv.so.2 for out-of-the-box local playback with non-destructive sandbox diagnostics.'}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
              <Link href="/changelog" className="text-red-400 hover:text-red-300 underline">
                {isPt ? `Ver notas completas da versão ${LATEST_RELEASE_TAG}` : `Read full ${LATEST_RELEASE_TAG} changelog`}
              </Link>
              <Link href="/blog/release-status" className="text-slate-300 hover:text-white underline">
                {isPt ? 'Status de lançamento por plataforma' : 'Platform release status'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
