# Operação editorial — Bar dos Amigos

## Arquitetura e desenvolvimento

React/Vite foi preservado. As páginas editoriais usam links HTML convencionais,
com um documento por endereço. O build gera o HTML completo no servidor de build
e hidrata apenas os comportamentos de consentimento, eventos e vídeos no cliente.
O roteador TanStack e componentes antigos permanecem no repositório como legado,
mas não participam da entrada editorial. Não há banco de dados ou API de publicação.

```sh
# Node 24; mesmo pnpm usado na preparação do ambiente
XDG_DATA_HOME=/workspace/.local/share XDG_CACHE_HOME=/workspace/.cache \
  CI=true npm exec --cache /workspace/.npm --yes --package=pnpm@9.15.9 -- \
  pnpm install --frozen-lockfile --store-dir /workspace/.pnpm-store-v9
npm run dev -- --host 127.0.0.1 --strictPort
npm test
npm run content:check
npm run test:editorial
npm run build
npm run serve
```

O servidor de `serve` testa o artefato de produção em loopback, porta 4173, com os
status reais. Não usar o fallback SPA de `vite preview` para testar 404.
Cada tarefa já é isolada; utilize o checkout existente. Não crie worktrees sem
pedido explícito. Não inclua `.env`, dados pessoais ou credenciais em conteúdo.

## Uma matéria sem mudar componentes

1. Cadastre a pessoa que realmente assina em `content/authors/<id>.json`:
   `{"name":"NOME REAL CONFIRMADO","url":"https://URL-PUBLICA-DA-PESSOA"}`.
2. Crie `content/posts/<id>.md`. Use frontmatter YAML ou JSON e corpo Markdown.
3. Comece com `status: draft`. O conteúdo privado fica em `content/`, nunca em
   `public/`. As capas e imagens editoriais podem ficar em `public/assets/editorial/`:
   **o build remove desse diretório todas as imagens não referenciadas por matérias
   publicadas**. Não coloque materiais privados em outros diretórios públicos.
   Se a própria existência de um arquivo no Git for confidencial, use somente um
   repositório privado com acesso restrito; status de rascunho não protege o Git.
4. Revise em `npm run preview:private` (loopback, porta 3001). Esse servidor inclui
   rascunhos, exige metadados válidos e usa no-store/noindex como complemento.
   **A restrição de acesso é o binding local**, não o noindex. Não compartilhe túnel,
   porta encaminhada, deploy ou artefato desse servidor. A configuração existente
   de acesso à máquina também precisa permanecer restrita. `EDITORIAL_PREVIEW=1`
   é rejeitado pelo build de produção.
5. Revise nomes, fatos, links, autoria, ortografia, permissão e créditos das imagens.
6. Troque o status para `published` e informe `publishedAt` com data já ocorrida e
   fuso. Data futura gera erro; não existe agendamento automático.
7. Rode as verificações, abra o artigo pelo endereço direto no artefato local e
   revise o diff. Publique pelo processo habitual do projeto após revisão editorial.

Modelo (substitua todos os campos antes da revisão; não é uma matéria real):

```yaml
---
id: identificador-estavel
slug: endereco-estavel
title: Título revisado
summary: Resumo que cumpre a promessa da chamada social.
section: noticias # noticias | guias | eventos
topics: [games]
author: id-da-pessoa-cadastrada
status: draft # draft | published
# publishedAt: '2026-10-19T12:00:00-03:00'
featured: false
cover:
  src: /assets/editorial/capa.webp
  alt: Descrição útil da imagem
  credit: Crédito real confirmado
  permission: Registro da licença ou autorização de uso
  width: 1200
  height: 675
sources:
  - label: Nome da fonte consultada
    url: https://endereco-real-da-fonte
# firsthand: Explique a participação direta na apuração, quando aplicável.
related: [] # IDs, não URLs; seção e temas são o fallback
redirects: [] # Endereços antigos completos, após mudança aprovada
# seoTitle e seoDescription são opcionais.
---
## Contexto

Texto apurado e revisado. Links devem apontar para fontes reais.
```

IDs são únicos, slugs geram endereços únicos por seção, e apenas um destaque pode
ser selecionado. O validador informa arquivo e campo. Exige título, resumo, corpo,
autor cadastrado, capa com dimensões/crédito/permissão e fontes ou relato próprio.
Declarações de autoria e direitos exigem revisão humana; o código não comprova
veracidade ou permissão de uso. Uma seção só tem menu e listagem pública quando
tem publicações. Paginação: nove por página; `/noticias/pagina/2` e equivalentes.

Para atualizar materialmente, adicione `updatedAt` com fuso e `updateReason`.
Não altere slug ou seção para corrigir texto. Se mudar um endereço, registre o
anterior em `redirects` na matéria nova: o build gera 308 permanente. Endereços
removidos sem redirecionamento retornam 404; 410 exige decisão posterior explícita.

## Imagens no corpo e vídeo

Imagens do corpo usam `![descrição](/assets/editorial/imagem.webp)` e precisam ser
declaradas em `media`, com os mesmos campos da capa. HTML livre é removido, URLs
executáveis e incorporações arbitrárias não são permitidas. Imagens locais têm
dimensões, adaptação ao espaço disponível e lazy loading fora da capa. Limite:
2 MB por imagem; prefira WebP/AVIF bem comprimidos. O crédito aparece no artigo.

Vídeos pertinentes podem ser declarados em `videos`:
`[{provider: youtube, id: ID_DE_11_CARACTERES, title: Título, context: Contexto editorial}]`.
O player só se conecta a `youtube-nocookie.com` após clique explícito, com título
acessível e espaço reservado. Não use autoplay ou HTML de embed fornecido por terceiros.

## Medição e privacidade

Não foi encontrado GA4/GTM na base original. Não foi reaproveitada a propriedade
de Guardian of Bravantus. `VITE_GA4_ID` fica vazio até confirmar o fluxo do domínio
principal; é um ID público, não um segredo. Defina-o no ambiente de build e refaça
o build somente após confirmação. Nenhuma coleta de Analytics começa sem escolha.

O código usa `send_page_view:false` e envia um `page_view` explícito por documento.
No GA4, desative a coleta automática de mudanças de histórico para evitar tags
externas duplicadas. Não instale um segundo gtag/GTM paralelo. Assegure que o fluxo
selecionado corresponde ao hostname principal e valide no DebugView/Tempo real:

- Uma visita direta e cada link interno: um `page_view`.
- Relacionado: `related_content_click` com `content_id`, `target_content_id`, `placement`.
- Discord: `community_link_click` com `content_id`, `destination`, `placement`.
- Link social: `?utm_source=instagram&utm_medium=organic_social`; nunca UTMs internos.

Só os dois parâmetros de aquisição previstos são preservados na URL enviada nos
eventos; parâmetros livres e a query do referrer são removidos. Não use nomes,
e-mails ou outros dados pessoais em slugs, títulos, UTMs ou parâmetros. As escolhas
são lembradas em localStorage e podem ser revistas no rodapé; retirar permissão
recarrega a página para interromper as integrações. Analytics e publicidade têm
escolhas independentes. O teste local do payload não comprova recebimento no GA4.

Inventário: AdSense existente (script e slot após projetos), banner local ExitLag
com link de indicação, links externos Instagram/Twitch/Discord/Paldex/jrdan.dev.
Não há embed de Discord, formulário, login ou newsletter. O AdSense agora espera
permissão de publicidade; o slot manual fica oculto enquanto a seção de projetos
estiver desativada (sua posição aprovada era após projetos). O banner local de
ExitLag continua separado. Validar
política, responsável, retenção dos logs da hospedagem e eventual CMP exigida
pelo Google/região antes do lançamento; esta interface não equivale a certificação
de CMP nem validação jurídica. Os subdomínios de GOB e Paldex não foram alterados.

## Deploy e reversão

`npm run build` produz `.vercel/output` no formato Build Output API v3: rotas
estáticas exatas, redirects 308, assets e fallback real 404. O projeto já usava
Vercel; confira as configurações do projeto antes do primeiro deploy e verifique
o artefato no ambiente de revisão. Não use rewrite global para `index.html`.
`ads.txt` passa a ser gerado estaticamente durante o build, com a mesma validação
do handler anterior e a declaração de Paldex. Mudanças em `ADSENSE_PUBLISHER_ID`
agora exigem rebuild. O handler anterior e seus testes continuam no repositório.
Os `NEXT_PUBLIC_ADSENSE_*` existentes continuam compatíveis. Os scripts e o SSR
ficam fora de `.vercel/output/static`; só o conteúdo publicado é serializado.

Antes de divulgar, confira no domínio real: status, redirect, HTML sem JavaScript,
metadados, sitemap, robots, privacidade, anúncios autorizados e recebimento no GA4.
Registre o SHA do código e o deploy aprovado. Para reverter, restaure o último deploy
aprovado na Vercel; se necessário, reverta o commit da matéria/configuração e faça
novo build. Não apague o histórico nem redefina o ramo compartilhado.

## Pendências de lançamento (não substituídas por dados fictícios)

- Receber 2–3 publicações reais revisadas, autoria confirmada, capas e direitos.
- Contato confirmado pelo responsável: Instagram @bar_dos_amigos_online.
- Projetos removidos da interface por solicitação do responsável. O cadastro histórico permanece apenas no código legado; não reativar sem nova revisão.
- Confirmar propriedade/fluxo GA4, recebimento e ausência de tags externas duplicadas.
- Validar política de privacidade, operação de anúncios e necessidade de CMP.
- Revisão editorial e deploy de revisão/publicação: não executados automaticamente.
- Distribuição semanal, esforço e avaliação de quatro semanas dependem da operação
  editorial e de dados reais; não são atividades concluídas por este código.

Não considerar todos os P0 aprovados ou o piloto lançado enquanto essas pendências
não forem resolvidas. Sem artigos reais, a home mantém apresentação e
parceiros e não expõe menus ou páginas editoriais vazias.

Materiais para a equipe: [briefing de conteúdo](briefing-social-media.md) e
[como identificar o GA4 a partir do GTM informado](ga4.md).
