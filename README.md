# TelegramMDownloader

**Português** | [English](README.en.md)

![Do chat direto para a sua pasta](assets/capa.png)

Script para o [Telegram Web](https://web.telegram.org/) que baixa fotos, vídeos, GIFs e mensagens de voz, mostra o progresso em um painel com o visual do próprio Telegram e deixa você abrir o que baixou sem sair da conversa.

**[Instalar o script](https://raw.githubusercontent.com/OFaceOff/TelegramMDownloader/main/telegrammdownloader.user.js)** (precisa do Tampermonkey, veja abaixo)

**[Testar a demonstração no site](https://ofaceoff.github.io/TelegramMDownloader/)**

![Demonstração: abrir uma foto, baixar e abrir pelo painel](assets/demo.gif)

As imagens são de uma simulação: a conversa e os arquivos são fictícios.

## O que ele faz

- Põe um botão de baixar no player, nos Stories e nas mensagens de voz.
- Mostra um painel com progresso, cancelar e tentar de novo, com até dois downloads ao mesmo tempo.
- Salva em Downloads, como um download comum. Se quiser, escolha outra pasta nos ajustes: nela, nomes repetidos ganham um número e nada é sobrescrito.
- Abre a foto, ou reproduz o vídeo e o áudio, por cima da conversa.
- Tem uma Pasta em cada item salvo: com a [extensão opcional](#opcional-abrir-a-pasta-do-arquivo), ela abre o Explorador de Arquivos com o item selecionado.
- Deixa você escolher se o painel fica sempre aberto ou fecha quando a lista esvazia, nos ajustes do painel ou no menu do Tampermonkey.
- Tem uma vassoura que limpa a lista sem apagar arquivo nenhum.
- Fala português e inglês, seguindo o idioma do navegador ou a sua escolha.

![Painel de downloads com vídeo, áudio e foto concluídos](assets/painel.png)

## Instalação

1. Instale o [Tampermonkey](https://www.tampermonkey.net/).
2. Permita que ele rode scripts. No Chrome, Edge e Brave, abra a página de extensões (`chrome://extensions`, `edge://extensions` ou `brave://extensions`), entre nos detalhes do Tampermonkey e ative **Allow User Scripts**. Se essa opção não existir, ative o **Modo do desenvolvedor**. O motivo está nas [perguntas frequentes do Tampermonkey](https://www.tampermonkey.net/faq.php?q=Q209).
3. Abra o [link de instalação](https://raw.githubusercontent.com/OFaceOff/TelegramMDownloader/main/telegrammdownloader.user.js) e clique em **Instalar** na tela do Tampermonkey.
4. Abra o [Telegram Web](https://web.telegram.org/) ou recarregue a aba que já estava aberta.

Prefere colar à mão? Copie o conteúdo de [`telegrammdownloader.user.js`](telegrammdownloader.user.js), escolha "Criar um novo script" no Tampermonkey, apague o que vier escrito, cole e salve com `Ctrl + S`.

## Opcional: abrir a pasta do arquivo

Um script do Tampermonkey não pode abrir o Explorador de Arquivos; só uma extensão do navegador pode. A pasta [`extensao/`](extensao/) tem uma, bem pequena, para Chrome, Edge e Brave:

1. Baixe o projeto ([ZIP](https://github.com/OFaceOff/TelegramMDownloader/archive/refs/heads/main.zip)) e extraia.
2. Abra a página de extensões e ligue o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** e escolha a pasta `extensao`. Não apague nem mova essa pasta depois.
4. Recarregue o Telegram Web.

Ela pede só a permissão de downloads, roda apenas no Telegram Web e só faz uma coisa: mostrar na pasta um arquivo que o Telegram Web baixou. Sem ela, a Pasta mostra o atalho `Ctrl+J`, que abre os downloads do navegador.

Arquivos salvos numa pasta escolhida por você não entram nos downloads do navegador, então para eles a Pasta só informa o nome da pasta.

## Como usar

1. Abra uma foto ou um vídeo e clique em baixar. Em mensagens de voz, reproduza a mensagem e use o botão que aparece na barra do player, no topo da conversa; o arquivo sai como `voz_data_hora.ogg`.
2. O arquivo vai para Downloads. Para usar outra pasta, abra os ajustes do painel e clique em **Escolher pasta**. O navegador recusa Downloads e a Área de Trabalho inteiros, então use uma pasta dentro deles, como `Downloads\Telegram`. Se ele perguntar sobre a permissão, escolha permitir em todas as visitas.
3. Clique no item concluído para ver ou reproduzir.
4. Use a Pasta para ver onde o arquivo está, o X para tirar o item da lista e a vassoura para limpar o que já terminou.

Para trocar de pasta ou de idioma, ou para ligar **Manter painel aberto**, abra os ajustes no topo do painel. **Usar Downloads** volta ao padrão.

## Navegadores

| Navegador | Baixar e abrir pelo painel | Escolher outra pasta |
| --- | --- | --- |
| Chrome e Edge | Sim | Sim |
| Brave | Sim | Depois de ativar **File System Access API** em `brave://flags` e reiniciar |
| Firefox | Sim, para os Downloads do navegador | Não |

## Privacidade

O script não tem servidor, conta nem estatísticas. As requisições que ele faz servem para buscar a própria mídia que você mandou baixar. A pasta escolhida fica guardada no seu navegador, e quem consulta o GitHub é o Tampermonkey, para saber se há versão nova.

## Dúvidas

**Funciona no aplicativo do Telegram?** Não, só no Telegram Web, nas versões K e A.

**Onde os arquivos são salvos?** Por padrão, na pasta Downloads. Para mudar, use **Escolher pasta** nos ajustes do painel.

**Um vídeo abriu um menu de qualidade.** Em alguns vídeos com várias qualidades, o botão de baixar abre o menu do próprio Telegram. Quem faz esse download é o Telegram, então ele não aparece no painel nem vai para a pasta escolhida.

**Recarreguei a página e a lista sumiu.** A lista vale só enquanto a aba está aberta. Os arquivos continuam na pasta.

**A Pasta não abriu o Explorador.** Instale a [extensão opcional](#opcional-abrir-a-pasta-do-arquivo) e recarregue a aba.

**O botão de baixar não apareceu.** Confira o passo 2 da instalação, veja se o script está ligado no Tampermonkey e recarregue a aba.

## O site

O site com a demonstração fica na raiz do repositório: [`index.html`](index.html) em português e [`en/index.html`](en/index.html) em inglês, com os arquivos em [`assets/`](assets/). É HTML, CSS e JavaScript puros, sem dependências, e também abre direto pelo arquivo `index.html`.

Tem tema claro e escuro: começa seguindo o sistema e o botão no topo guarda a sua escolha. O idioma é escolhido pelo navegador de quem visita: português abre em português e os outros idiomas abrem em inglês. Os botões PT e EN trocam a qualquer momento, sem tirar você do ponto em que estava, e a escolha fica guardada.

O texto em inglês fica em `en/index.html`, separado do português: ao mudar um, mude o outro.

Para publicar no GitHub Pages: **Settings**, **Pages**, **Deploy from a branch**, branch `main`, pasta `/ (root)`.

## Créditos

Feito por Face Off. As fontes do site são Bricolage Grotesque e Figtree, sob a [SIL Open Font License](assets/fonts-license.txt).

Projeto independente, sem ligação com o Telegram. Baixe apenas o que você tem direito de guardar.
