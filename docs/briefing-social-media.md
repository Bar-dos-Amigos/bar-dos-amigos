# Pedido de conteúdo para o piloto editorial

Precisamos de 2–3 matérias originais para o Bar dos Amigos Online. As pautas
candidatas são AFANTASIA, Rebel Tower e cobertura/guia de evento, **somente se
houver material real suficiente**. Não apresentar essas pautas como já apuradas.

Para cada matéria, entregar:

- Um arquivo `.md`, usando o modelo abaixo, com título, resumo e texto completo.
- Nome real de quem assina e link público de referência da pessoa. O desenvolvimento
  cadastra esse autor antes da prévia; o slug deve corresponder ao cadastro.
- Fontes com nome e URL. Em entrevista, anexar transcrição ou registro autorizado,
  confirmar grafia dos nomes/cargos e preservar o sentido das falas. Não criar citações.
- Capa em WebP/AVIF/JPG/PNG, até 2 MB, com dimensões, descrição acessível, crédito e
  licença/autorização. Enviar as imagens como arquivos, não somente links temporários.
- Identificar o que foi presenciado pelo Bar e o que veio de fontes externas.
- Chamada para Instagram que acrescente contexto e cumpra a promessa do artigo.
  O link final terá `utm_source=instagram&utm_medium=organic_social`.

Use `status: draft`. Não invente informações para completar o modelo: marque
pendências e mantenha o texto em rascunho. O conteúdo só será publicado após
revisão de fatos, fontes, direitos das imagens, autoria e prévia no site.

## Modelo do arquivo da matéria

```yaml
---
id: preencher-identificador
slug: preencher-endereco
title: PREENCHER TÍTULO
summary: PREENCHER RESUMO
section: noticias
topics: [games]
author: preencher-autor
status: draft
featured: false
cover:
  src: /assets/editorial/preencher-capa.webp
  alt: PREENCHER DESCRIÇÃO DA IMAGEM
  credit: PREENCHER CRÉDITO REAL
  permission: PREENCHER LICENÇA OU AUTORIZAÇÃO
  width: 1200
  height: 675
sources:
  - label: PREENCHER NOME DA FONTE
    url: https://PREENCHER-ENDERECO-REAL
# firsthand: Contexto da apuração própria, se aplicável.
related: []
---
Introdução: apresente o assunto e o que o leitor vai encontrar.

## PREENCHER INTERTÍTULO

Desenvolva com informações verificadas e atribuição de fontes.
```

Escolha `noticias`, `guias` ou `eventos` conforme a matéria. Não é necessário
preencher todas as seções no lançamento. A apresentação editorial usa o conteúdo
real disponível e oculta as seções vazias. Instruções técnicas completas:
[editorial.md](editorial.md).
