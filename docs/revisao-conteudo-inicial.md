# Revisão dos materiais recebidos — 19/10/2026

Os dois arquivos Markdown enviados foram incorporados
em `content/posts/`, com `status: draft`. A autoria, os créditos e o texto de
RebelTower foram atualizados após as confirmações do responsável. Não possuem data de publicação.
Os textos não representam entrevistas transcritas: atribuem as informações às
páginas oficiais indicadas e descrevem separadamente o registro visual.

| Matéria | Caminho previsto | Pendências |
| --- | --- | --- |
| AFANTASIA | `/noticias/afantasia-memoria-identidade-aventura` | Receber a capa como arquivo e conferir as dimensões reais. Autoria e direitos confirmados. Steam, GameBlast e GameFM conferidos em 19/10/2026; ver `conferencia-afantasia.md`. Revalidar disponibilidade se a publicação ocorrer depois. |
| RebelTower | `/noticias/rebeltower-defesa-torres-exploracao` | Receber a capa como arquivo e conferir as dimensões reais. Autoria e direitos confirmados; relação com RebelTower: The Shattered Crown confirmada pela equipe. Revalidar informações mutáveis do site antes de publicar. |

## Fotos recebidas na conversa

As imagens visíveis correspondem aos registros descritos: a primeira mostra a
conversa diante do estande Sasanqua/AFANTASIA; a segunda, diante do estande Rebel
Tower. Não identificamos as pessoas por aparência nem deduzimos cargos.

Nesta entrega, as imagens inline não foram disponibilizadas como arquivos locais
ou IDs de download. Ainda é necessário anexar os JPG/PNG originais para salvar as
capas nos caminhos declarados, conferir dimensões reais e preparar o carregamento.
Não foi criada imagem substituta nem reconstrução por IA de um registro jornalístico.

## Autoria e validação

Assinatura confirmada: **João Pedro Alves Santos**, com referência pública em
https://www.instagram.com/system.joaopedro/. O cadastro está em
`content/authors/joao-pedro-alves-santos.json`, usado pelas duas matérias.

Crédito das duas imagens: **Bar dos Amigos**. O responsável confirmou o direito de
uso editorial dos frames e das pessoas retratadas em 19/10/2026; a confirmação
foi registrada no campo `cover.permission` das duas matérias.

A relação entre o jogo filmado e **RebelTower: The Shattered Crown**, da Starry
Night Games, foi confirmada pela equipe, conforme o responsável. O resumo e o
corpo foram atualizados para retirar a pendência. As mecânicas continuam atribuídas
à apresentação atual do site, sem afirmar que existiam na versão filmada.

As referências comentadas a vídeos, áudios e fichas de apuração não vieram como
anexos desta entrega. Não foi afirmado que esses registros foram conferidos.
Não atribuir falas aos entrevistados sem transcrição e revisão.

`npm run content:check` exclui rascunhos antes da validação pública. A prévia
privada exige metadados completos: a autoria já está válida; enquanto as capas
estiverem ausentes, ela acusa `cover.src`, conforme o contrato de publicação. Não foi
relaxado o validador nem criado autor fictício para contornar as pendências.

Após completar esses dados: conferir a prévia local, revisar os textos e fontes,
selecionar o destaque e definir a data com fuso. Só então mudar para `published`,
verificar o artefato público e seguir o processo de revisão/deploy documentado.
