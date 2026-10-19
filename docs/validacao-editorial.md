# Validação técnica editorial — 19/10/2026

Implementação local para revisão. Nenhum deploy, envio de mensagem à equipe ou
alteração de propriedade GA4/GTM foi realizado.

## Verificações executadas

- Instalação repetível com pnpm 9.15.9 e lockfile congelado: passou.
- Build Vite cliente + SSR + TypeScript: passou. Quatro páginas públicas atuais
  (`/`, `/sobre`, `/contato`, `/privacidade`), mais fallback 404.
- Vitest: 41 testes passaram em 9 arquivos (inclui 18 testes do contrato Markdown
  e 3 de medição/consentimento, além dos testes existentes).
- `npm run test:editorial`: passou em checkout temporário independente, com 12
  matérias de fixture. Verifica publicação sem componentes, metadados, Article/
  BreadcrumbList, paginação 9+3 sem repetição/omissão, relacionados sem autorreferência,
  destaque não duplicado, seções vazias ausentes e projetos retirados da home.
- Teste integrado: 12 requisições verificam páginas, sitemap, robots, ads.txt,
  redirecionamento 308 e 404 de URL desconhecida, seção vazia e rascunho.
- Auditoria do artefato de teste: texto secreto de rascunho ausente de HTML/JS/XML/
  JSON/TXT; imagem editorial não publicada ausente do diretório público final.
- Prévia local de rascunho válido: HTTP 200, conteúdo presente, cache no-store e
  noindex. O servidor está vinculado a loopback; não depende de noindex para restrição.
- Chromium: home e artigo em 360/390/768/1366 px sem rolagem horizontal; artigo com
  zoom de 200%; atalho de teclado alcança o conteúdo. Nenhum erro JS observado.
- Consentimento: recusa persistida entre páginas; sem scripts externos antes da
  autorização. Testes do GA verificam um page_view, parâmetros previstos e remoção
  de parâmetros livres de URL. Isso não comprova recebimento no destino.
- `git diff --check`: passou. `npm run lint`: permanece com 9 erros em código
  legado (Tailwind/Biome, semântica do carousel e chave por índice), além de avisos.
  A interface editorial nova passou no lint específico de `app.tsx`.

## Comparação móvel local

Base anterior: commit `d02c90b`. Três carregamentos frios por versão, Chromium
headless, viewport 390×844, escala 1, CPU 4×, latência 150 ms, download 1,6 Mbit/s,
upload 750 Kbit/s, cache desativado, respostas de texto comprimidas. LCP/CLS obtidos
por PerformanceObserver, antes de interações. Home sem permissão de anúncios ou GA.

| Versão | LCP nas 3 execuções (ms) | Mediana LCP (ms) | Mediana CLS | Transferência mediana de recursos |
| --- | --- | --- | --- | --- |
| Antes | 3924, 3756, 3628 | 3756 | 0.000 | 447.6 KB |
| Depois | 1160, 1144, 1280 | 1160 | 0.000 | 651.5 KB |

O conteúdo visível mudou (inclusive remoção dos projetos solicitada pelo usuário).
A transferência de recursos também depende do lazy loading e de quais imagens
entram na janela de observação; não representa redução garantida de bytes. Este
ensaio local não é Lighthouse, dado de campo ou evidência de percentil 75. INP de
campo não foi medido. Repetir no deploy de revisão com matérias e imagens reais,
e posteriormente acompanhar Core Web Vitals quando houver amostra suficiente.

## Situação do PRD

| Requisitos | Situação |
| --- | --- |
| RF01 | Acentuação corrigida; projetos retirados conforme orientação; privacidade com rota estática. Links do domínio publicado ainda precisam de revisão após deploy. |
| RF02–RF05 | Implementados e exercitados com fixtures; aguardam matérias reais. |
| RF06 | Sobre, contato por Instagram e privacidade implementados. Parceiros preservados. |
| RF07–RF09 | Markdown validado, prévia local restrita, rascunhos excluídos, datas futuras rejeitadas, 308 e histórico via Git. |
| RNF01–RNF02 | HTML, metadados, JSON-LD, sitemap e 404 verificados localmente. Conferência pública após deploy ainda pendente. |
| RNF03–RNF04 | Leitura responsiva, teclado, zoom, movimento reduzido, dimensões e carregamento de mídia verificados no ambiente local. Revisão de campo pendente. |
| RNF05–RNF06 | Sanitização e exclusão de rascunhos testadas; processo de deploy/reversão documentado. Revisão operacional de privacidade e primeiro deploy pendentes. |
| Mensuração | Código e payloads testados, sem coleta ativada. GTM-KMNCWCDF informado; propriedade/fluxo GA4 ainda não identificados. |
| E02/E05/E06 | Conteúdo inicial, distribuição e avaliação do piloto dependem de materiais e operação reais; não executados. |

## Próximas ações do responsável

1. Encaminhar [o briefing](briefing-social-media.md) para preparar as matérias reais.
2. Conferir [o GA4 associado ao GTM](ga4.md), reutilizando um fluxo correto ou criando
   um do domínio principal se não existir. Não instalar duas tags em paralelo.
3. Revisar os textos institucionais e as condições reais de dados/publicidade,
   incluindo eventual exigência de CMP e identificação do responsável.
4. Após receber conteúdo, revisar autoria, direitos, fontes e prévias; validar
   o deploy de revisão e o recebimento dos eventos antes da divulgação.

Todos os P0 e o lançamento editorial **ainda não estão aprovados**. O código e as
verificações locais não substituem conteúdo real, aprovação editorial ou medição funcional.
