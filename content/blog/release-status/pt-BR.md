---
title: "Status de Lançamento do PPPlayer 4.0.3"
excerpt: "O PPPlayer 4.0.3 está disponível no GitHub Releases com otimizações de CPU e memória no Flutter, Chromium 0.5.8, renderização eficiente quando oculto ou minimizado, portabilidade Linux FUSE3/libmpv com orientação AppArmor e build sem anúncios."
date: "2026-11-28"
author: "Equipe PPPlayer"
category: "Atualizações"
readTime: "4"
isDraft: false
---

O PPPlayer 4.0.3 é a publicação mais recente do aplicativo no GitHub, lançada em 28 de novembro de 2026 (commit `aa53dd37ae9ed4d71569749d1d2210d71236981c`). O [GitHub Release v4.0.3](https://github.com/ppplayer-labs/app/releases/tag/v4.0.3) é a fonte pública oficial de downloads diretos e somas de verificação SHA-256 ([checksums.txt](https://github.com/ppplayer-labs/app/releases/download/v4.0.3/checksums.txt)).

**O PPPlayer 4.0.3 foi publicado oficialmente no GitHub Releases.** Metadados do build: Aplicativo `4.0.3+15`, Publicador: `Devflier`. Esta versão é distribuída **completamente sem anúncios** (SDK Google Mobile Ads, fluxo UMP e permissão de Advertising ID removidos).

## Novidades na versão 4.0.3

- **Otimizações de CPU e memória no Flutter:** Eliminadas animações ociosas em 60 FPS na Home, Configurações e Biblioteca (`0,0%` de CPU ociosa no Linux Wayland/X11 e `0,05%` no Windows), escopo reduzido de rebuilds do `playerProvider`, preservação do cache limitado de capas (`80 MB / 300 entradas`) e **reclamação automática do navegador Chromium após 60 segundos em pausa** (`-142 MB` de PSS / `-333 MB` de SumRSS no Linux) com retomada e busca transparentes.
- **Chromium `0.5.8` e renderização eficiente quando oculto/minimizado:** Atualizado para `flutter_chromium_webview ^0.5.8` publicado no pub.dev, trazendo suspensão de renderização off-screen no Linux via `SetWindowlessFrameRate(1)` e bloqueio de publicação de frames na textura (sem `WasHidden(true)`), além de detecção automática de janela minimizada no GTK — reduzindo o uso de CPU em até `88%` oculto e `96%` minimizado mantendo o áudio contínuo.
- **Confiabilidade do mini-vídeo e acessibilidade:** Preserva o último frame de vídeo válido durante transições para recuperação sem cintilação ao alternar Mostrar/Ocultar rapidamente (validado em 100 ciclos rápidos) e adiciona `ExcludeFocus` junto com `IgnorePointer` e `ExcludeSemantics` para evitar captura indevida de foco do teclado quando oculto.
- **Compatibilidade Linux, `libmpv` empacotada e orientação AppArmor:** AppImage migrado para FUSE3 (dispensa `libfuse2`), `libmpv.so.2` portátil empacotada no AppImage e no `.tar.gz`, pacote `.deb` com permissões padronizadas e perfil AppArmor restrito `/etc/apparmor.d/ppplayer` (recomendado no Ubuntu 24.04+/26.04 para preservar o sandbox nativo do Chromium), além de diagnóstico não destrutivo de `userns` nos inicializadores portáteis.
- **Versão sem anúncios:** Distribuída totalmente sem anúncios ou fluxos de consentimento publicitário.

## Compatibilidade e independência das lojas

| Plataforma | GitHub Release `v4.0.3` (download direto) | Lojas (ciclos independentes) |
| --- | --- | --- |
| **macOS** | macOS 13.0+, **somente Apple Silicon (`arm64`)** — `PPPlayer-macOS.dmg` e `PPPlayer-macOS.zip` assinados com Developer ID, notarizados e grampeados pela Apple. Builds Intel/universais não são qualificados. | Somente via GitHub Releases. |
| **Linux (`x86_64`)** | `ppplayer_4.0.3-15_amd64.deb` (**recomendado no Ubuntu 24.04+/26.04** com perfil AppArmor `userns`), `PPPlayer-Linux-x86_64.AppImage` (FUSE3) e `PPPlayer-Linux-x86_64.tar.gz` portátil (todos com `SHA256SUMS`). | A **Snap Store** segue atualização independente e não é anunciada como `v4.0.3` até verificação pública na Snapcraft. Envio ao Flathub segue em revisão. |
| **Windows (`x64`)** | Pacotes MSIX não assinados para a Store **não** são anexados ao GitHub Releases público. | Distribuído pela **Microsoft Store** (`Windows 10/11 x64`). As atualizações da Microsoft Store seguem aprovação própria e não são anunciadas como `v4.0.3` até confirmação pública na loja. |
| **Android** | Android 7.0 (API 24)+, `ARM64` e `x86_64` — `PPPlayer-Android.apk` assinado e sem anúncios no GitHub Releases. | A atualização na **Google Play** segue trilha independente. |
| **iOS** | Ainda sem publicação pública. | iOS 15.0+ (iPhone/iPad) em desenvolvimento. |

## Orientação AppArmor no Linux (Ubuntu 24.04+ / 26.04)

O Ubuntu 24.04+ restringe namespaces de usuário sem privilégios por padrão. O PPPlayer **nunca** relaxa políticas globais do AppArmor nem recorre a `--no-sandbox`:

- **Recomendado:** Instale `ppplayer_4.0.3-15_amd64.deb`, que configura o perfil restrito `/etc/apparmor.d/ppplayer` autorizando `userns` apenas para `/opt/ppplayer/{ppplayer,lib/flutter_chromium_webview_subprocess}` e preservando o sandbox nativo do Chromium.
- **AppImage e `.tar.gz` portáteis:** Executam diretamente em sistemas FUSE3 com mídia local via `libmpv.so.2` empacotada e exibem orientações claras caso o AppArmor do Ubuntu restrinja `userns` para o Chromium.

## Limitações conhecidas

A reprodução do YouTube em segundo plano no Android continua não suportada nesta versão. Baixe os pacotes verificados da versão `v4.0.3` e seus checksums no [GitHub Release v4.0.3](https://github.com/ppplayer-labs/app/releases/tag/v4.0.3).
