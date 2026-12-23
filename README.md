# TelegramMDownloader

![Do chat direto para a sua pasta](docs/assets/capa.png)

Script para o [Telegram Web](https://web.telegram.org/) que baixa fotos, vídeos, GIFs e mensagens de voz, mostra o progresso em um painel com o visual do próprio Telegram e deixa você abrir o que baixou sem sair da conversa.

**[Instalar o script](https://raw.githubusercontent.com/OFaceOff/TelegramMDownloader/main/telegrammdownloader.user.js)** (precisa do Tampermonkey, veja abaixo)

**[Testar a demonstração no site](https://ofaceoff.github.io/TelegramMDownloader/)**

![Demonstração: abrir uma foto, escolher a pasta, baixar e abrir pelo painel](docs/assets/demo.gif)

As imagens são de uma simulação: a conversa e os arquivos são fictícios.

## O que ele faz

- Põe um botão de baixar no player, nos Stories e nas mensagens de voz.
- Mostra um painel com progresso, cancelar e tentar de novo, com até dois downloads ao mesmo tempo.
- Pergunta a pasta uma vez e depois salva direto nela. Nomes repetidos ganham um número, nada é sobrescrito.
- Abre a foto, ou reproduz o vídeo e o áudio, a partir do arquivo salvo no seu computador.
- Tem uma pastinha em cada item salvo, que abre a janela de arquivos já na pasta de destino.
- Tem uma vassoura que limpa a lista sem apagar arquivo nenhum.
- Fala português e inglês, seguindo o idioma do navegador ou a sua escolha.

![Painel de downloads com vídeo, áudio e foto concluídos](docs/assets/painel.png)

## Instalação

1. Instale o [Tampermonkey](https://www.tampermonkey.net/).
2. Permita que ele rode scripts. No Chrome, Edge e Brave, abra a página de extensões (`chrome://extensions`, `edge://extensions` ou `brave://extensions`), entre nos detalhes do Tampermonkey e ative **Allow User Scripts**. Se essa opção não existir, ative o **Modo do desenvolvedor**. O motivo está nas [perguntas frequentes do Tampermonkey](https://www.tampermonkey.net/faq.php?q=Q209).
3. Abra o [link de instalação](https://raw.githubusercontent.com/OFaceOff/TelegramMDownloader/main/telegrammdownloader.user.js) e clique em **Instalar** na tela do Tampermonkey.
4. Abra o [Telegram Web](https://web.telegram.org/) ou recarregue a aba que já estava aberta.

Prefere colar à mão? Copie o conteúdo de [`telegrammdownloader.user.js`](telegrammdownloader.user.js), escolha "Criar um novo script" no Tampermonkey, apague o que vier escrito, cole e salve com `Ctrl + S`.

## Como usar

1. Abra uma foto ou um vídeo e clique em baixar. Mensagens de voz têm o botão na barra do player, no topo da conversa.
2. No primeiro download, escolha a pasta. Crie uma só para isso, como `Downloads\Telegram`, porque o navegador costuma recusar a pasta Downloads inteira. Se ele perguntar sobre a permissão, escolha permitir em todas as visitas.
3. Clique no item concluído para ver ou reproduzir.
4. Use a pastinha para chegar ao arquivo, o X para tirar o item da lista e a vassoura para limpar o que já terminou.

Para trocar de pasta ou de idioma, abra os ajustes no topo do painel.

## Navegadores

| Navegador | Baixar | Escolher pasta, abrir e tocar pelo painel |
| --- | --- | --- |
| Chrome e Edge | Sim | Sim |
| Brave | Sim | Depois de ativar **File System Access API** em `brave://flags` e reiniciar |
| Firefox | Sim, para os Downloads do navegador | Não |

## Privacidade

O script não tem servidor, conta nem estatísticas. As requisições que ele faz servem para buscar a própria mídia que você mandou baixar. A pasta escolhida fica guardada no seu navegador, e quem consulta o GitHub é o Tampermonkey, para saber se há versão nova.

## Dúvidas

**Funciona no aplicativo do Telegram?** Não, só no Telegram Web, nas versões K e A.

**Um vídeo abriu um menu de qualidade.** Vídeos com várias qualidades continuam usando o menu do próprio Telegram e não aparecem no painel.

**Recarreguei a página e a lista sumiu.** A lista vale só enquanto a aba está aberta. Os arquivos continuam na pasta.

**A pastinha não abriu o Explorador.** Um site não consegue abrir o Explorador de Arquivos, por isso ela abre a janela "Abrir" do sistema na pasta certa.

**O botão de baixar não apareceu.** Confira o passo 2 da instalação, veja se o script está ligado no Tampermonkey e recarregue a aba.

## O site

O site com a demonstração fica em [`docs/`](docs/). É HTML, CSS e JavaScript puros, sem dependências, e também abre direto pelo arquivo `docs/index.html`.

Para publicar no GitHub Pages: **Settings**, **Pages**, **Deploy from a branch**, branch `main`, pasta `/docs`.

## Créditos

Feito por Face Off. Baseado no [Telegram Media Downloader](https://github.com/Neet-Nestor/Telegram-Media-Downloader), de Nestor Qin, publicado sob GPLv3. As fontes do site são Bricolage Grotesque e Figtree, sob a [SIL Open Font License](docs/assets/fonts-license.txt).

Projeto independente, sem ligação com o Telegram. Baixe apenas o que você tem direito de guardar.

<details>
<summary><strong>English</strong></summary>

A userscript for Telegram Web that downloads photos, videos, GIFs and voice messages, shows progress in a Telegram-style panel and lets you open the saved files without leaving the chat.

**Install**

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. On Chrome, Edge and Brave, turn on **Allow User Scripts** in the Tampermonkey extension details, or **Developer mode** if that option is missing.
3. Open the [install link](https://raw.githubusercontent.com/OFaceOff/TelegramMDownloader/main/telegrammdownloader.user.js) and click **Install**.
4. Open or reload [Telegram Web](https://web.telegram.org/).

**Browsers.** Choosing a folder and playing files from the panel needs Chrome or Edge. Brave needs the File System Access API flag. On Firefox files go to the browser's Downloads folder.

**Privacy.** No server, account or analytics. The script only requests the media you ask it to download.

Based on [Telegram Media Downloader](https://github.com/Neet-Nestor/Telegram-Media-Downloader) by Nestor Qin, released under GPLv3. Not affiliated with Telegram. Only download what you have the right to keep.

</details>
