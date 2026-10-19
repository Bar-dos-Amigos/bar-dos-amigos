# Como escolher o GA4 do domínio principal

`GTM-KMNCWCDF`, informado pelo responsável, é um contêiner do **Google Tag Manager**.
Ele pode gerenciar uma tag do GA4, mas não identifica por si só a propriedade ou
o fluxo de dados. Um ID de medição GA4 tem o formato `G-…`.

Não instalamos esse contêiner nem criamos uma nova propriedade por presunção.
Um contêiner existente pode carregar outras tags, duplicar a medição ou apontar
para um subdomínio. No repositório original não foi encontrada instalação de GA4
ou GTM; isso não comprova ausência de injeções na hospedagem ou configurações externas.

1. Abra o contêiner `GTM-KMNCWCDF` no Google Tag Manager, na conta da equipe.
   Em **Tags**, procure “Tag do Google” ou uma tag de configuração do GA4 e veja
   o ID `G-…` configurado. Confira também os acionadores e a versão publicada.
2. No Google Analytics, abra **Administrador → Fluxos de dados → Web** e confira
   nome, URL e ID do fluxo. Confirme que a propriedade é destinada a
   `bardosamigos.com.br`, separada de Guardian of Bravantus/Paldex conforme o PRD.
3. Se já existir um fluxo apropriado e acessível à equipe, reutilize-o. Não é
   necessário gerar outro ID só porque o site mudou. Se não existir, crie uma
   propriedade GA4 do Bar dos Amigos e um fluxo Web para o domínio principal.
4. Envie somente o ID público `G-…` e confirme a propriedade/fluxo escolhido.
   Não são necessárias senhas, cookies de sessão ou tokens.
5. Escolha **uma única instalação**: a implementação direta já preparada neste
   código ou o contêiner GTM, depois de revisar as tags nele. Não carregue as duas
   versões do GA4 em paralelo. Para a opção direta, o ID vai em `VITE_GA4_ID` no
   ambiente de build. Para GTM, a integração e as regras de consentimento devem
   ser ajustadas após inventariar o contêiner; colar o ID agora não é suficiente.

Antes do piloto, testar com autorização de medição: chegada por Instagram,
um único page_view por navegação, cliques em relacionados e Discord, hostname
correto e ausência de dados pessoais. Conferir o recebimento em Tempo real/DebugView.
O código mantém a medição desligada até que o fluxo seja confirmado.
