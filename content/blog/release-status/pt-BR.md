---
title: "Status de Lançamento do PPPlayer 4.0.6"
excerpt: "O PPPlayer 4.0.6 está disponível no GitHub Releases com Chromium 0.5.10 (corrigindo o erro de perfil no Windows), proteção de instância única no Windows, continuidade de reprodução em segundo plano no desktop, melhorias de mídia/Wayland no Linux e build sem anúncios."
date: "2026-12-03"
author: "Equipe PPPlayer"
category: "Atualizações"
readTime: "4"
isDraft: false
---

O PPPlayer 4.0.6 é a publicação mais recente do aplicativo no GitHub, lançada em 3 de dezembro de 2026 (commit `cbb01fce439a560244ce7ee62ad5769f73d5c560`). O [GitHub Release v4.0.6](https://github.com/ppplayer-labs/app/releases/tag/v4.0.6) é a fonte pública oficial de downloads diretos e somas de verificação SHA-256 ([checksums.txt](https://github.com/ppplayer-labs/app/releases/download/v4.0.6/checksums.txt)).

**O PPPlayer 4.0.6 foi publicado oficialmente no GitHub Releases e na Snap Store (`latest/stable`, revisão `12`).** Metadados do build: Aplicativo `4.0.6+18`, Publicador: `Devflier`. Esta versão é distribuída **completamente sem anúncios** (SDK Google Mobile Ads, fluxo UMP e permissão de Advertising ID removidos).

## Novidades na versão 4.0.6 (incluindo melhorias da 4.0.4–4.0.5)

- **Correção do erro de perfil do Chromium no Windows (`flutter_chromium_webview ^0.5.10`):** Mantém em cache e reutiliza instâncias persistentes de `CefRequestContext` (`profile_ppplayer_youtube_session`) durante todo o ciclo de vida do CEF e torna idempotentes as gravações de preferência de autoplay — eliminando o diálogo `"Profile error occurred — Your preferences can not be read"` no Windows durante trocas rápidas de faixa e após a reclamação ociosa de 60 segundos.
- **Proteção de instância única no Windows:** Adiciona um mutex nomeado Win32 (`Local\PPPlayer_SingleInstance_Mutex`) após o despacho de subprocessos do CEF para que abrir o PPPlayer novamente foque a janela existente em vez de colidir no diretório de perfil compartilhado (Hive/SQLite/CEF).
- **Continuidade de reprodução em segundo plano e minimizado no desktop (4.0.5):** Mantém a reprodução ativa e o avanço automático de faixas funcionando quando a janela está minimizada, oculta (`Cmd+H`) ou em outro Space do macOS sem depender do `TickerMode`, desbloqueia streams MediaKit iniciados enquanto minimizado e limita o App Nap do macOS estritamente à reprodução ativa.
- **Estabilidade MediaKit, fallback de software e throttling no Wayland no Linux (4.0.4):** Evita que erros recuperáveis de sondagem de decodificador por hardware abortem a reprodução local, seleciona automaticamente renderização por software em `llvmpipe`/`SwiftShader`/`SVGA3D` sem invocar `libva`, suporta suspensão de renderização em 1 FPS sob oclusão total no GNOME Wayland e traz equalizador leve de `~11 Hz`.
- **Compatibilidade Linux, `libmpv` empacotada e versão sem anúncios:** AppImage FUSE3 (dispensa `libfuse2`), `libmpv.so.2` portátil empacotada, `.deb` com perfil AppArmor restrito `/etc/apparmor.d/ppplayer` e distribuição totalmente sem SDKs de anúncios ou fluxos de consentimento.

## Compatibilidade e independência das lojas

| Plataforma | GitHub Release `v4.0.6` (download direto) | Lojas (ciclos independentes) |
| --- | --- | --- |
| **macOS** | macOS 13.0+, **somente Apple Silicon (`arm64`)** — `PPPlayer-macOS.dmg` e `PPPlayer-macOS.zip` assinados com Developer ID, notarizados e grampeados pela Apple. Builds Intel/universais não são qualificados. | Somente via GitHub Releases. |
| **Linux (`x86_64`)** | `ppplayer_4.0.6-18_amd64.deb` (**recomendado no Ubuntu 24.04+/26.04** com perfil AppArmor `userns`), `PPPlayer-Linux-x86_64.AppImage` (FUSE3) e `PPPlayer-Linux-x86_64.tar.gz` portátil (todos com `SHA256SUMS`). | A **Snap Store (`sudo snap install ppplayer`) está no ar e verificada publicamente na `v4.0.6` (`latest/stable`, revisão `12`, `core24`, `strict`, `amd64`, SHA-256 `7428c0465a1416fba2741e0d4f628c3df2e8c03a0534f16af712abe857155117`)**. O envio ao Flathub segue em revisão. |
| **Windows (`x64`)** | Pacotes MSIX não assinados para a Store **não** são anexados ao GitHub Releases público. | Distribuído pela **Microsoft Store** (`Windows 10/11 x64`). As atualizações da Microsoft Store seguem aprovação própria e não são anunciadas como `v4.0.6` até confirmação pública na loja. |
| **Android** | Android 7.0 (API 24)+, `ARM64` e `x86_64` — `PPPlayer-Android.apk` assinado e sem anúncios no GitHub Releases. | A atualização na **Google Play** segue trilha independente. |
| **iOS** | Ainda sem publicação pública. | iOS 15.0+ (iPhone/iPad) em desenvolvimento. |

## Orientação AppArmor no Linux (Ubuntu 24.04+ / 26.04)

O Ubuntu 24.04+ restringe namespaces de usuário sem privilégios por padrão. O PPPlayer **nunca** relaxa políticas globais do AppArmor nem recorre a `--no-sandbox`:

- **Recomendado:** Instale `ppplayer_4.0.6-18_amd64.deb`, que configura o perfil restrito `/etc/apparmor.d/ppplayer` autorizando `userns` apenas para `/opt/ppplayer/{ppplayer,lib/flutter_chromium_webview_subprocess}` e preservando o sandbox nativo do Chromium.
- **AppImage e `.tar.gz` portáteis:** Executam diretamente em sistemas FUSE3 com mídia local via `libmpv.so.2` empacotada e exibem orientações claras caso o AppArmor do Ubuntu restrinja `userns` para o Chromium.

## Limitações conhecidas

A reprodução do YouTube em segundo plano no Android continua não suportada nesta versão. Baixe os pacotes verificados da versão `v4.0.6` e seus checksums no [GitHub Release v4.0.6](https://github.com/ppplayer-labs/app/releases/tag/v4.0.6).
