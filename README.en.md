# TelegramMDownloader

[Português](README.md) | **English**

![From the chat to your folder](assets/capa-en.png)

A script for [Telegram Web](https://web.telegram.org/) that downloads photos, videos, GIFs and voice messages, shows progress in a panel that looks like part of Telegram, and lets you open what you saved without leaving the chat.

**[Install the script](https://raw.githubusercontent.com/OFaceOff/TelegramMDownloader/main/telegrammdownloader.user.js)** (requires Tampermonkey, see below)

**[Try the demo on the website](https://ofaceoff.github.io/TelegramMDownloader/)**

![Demo: open a photo, download it and open it from the panel](assets/demo-en.gif)

The images come from a simulation: the chat and the files are made up.

## What it does

- Adds a download button to the media viewer, to Stories and to voice messages.
- Shows a panel with progress, cancel and retry, running up to two downloads at a time.
- Saves to Downloads, like any download. If you like, pick another folder in the settings: there, repeated names get a number and nothing is overwritten.
- Opens the photo, or plays the video and audio, right over the conversation.
- Has a Folder button on each saved item: with the [optional extension](#optional-open-the-files-folder), it opens your file manager with the item selected.
- Lets you choose whether the panel stays open or closes when the list is empty, in the panel settings or in the Tampermonkey menu.
- Has a broom that clears the list without deleting any file.
- Speaks Portuguese and English, following your browser language or your own choice.

![Download panel with a video, an audio and a photo completed](assets/painel-en.png)

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Allow it to run scripts. On Chrome, Edge and Brave, open the extensions page (`chrome://extensions`, `edge://extensions` or `brave://extensions`), go to the Tampermonkey details and turn on **Allow User Scripts**. If that option is not there, turn on **Developer mode**. The reason is explained in the [Tampermonkey FAQ](https://www.tampermonkey.net/faq.php?q=Q209).
3. Open the [install link](https://raw.githubusercontent.com/OFaceOff/TelegramMDownloader/main/telegrammdownloader.user.js) and click **Install** on the Tampermonkey screen.
4. Open [Telegram Web](https://web.telegram.org/), or reload the tab that was already open.

Prefer to paste it by hand? Copy the contents of [`telegrammdownloader.user.js`](telegrammdownloader.user.js), choose "Create a new script" in Tampermonkey, delete whatever is there, paste and save with `Ctrl + S`.

## Optional: open the file's folder

A Tampermonkey script cannot open your file manager; only a browser extension can. The [`extensao/`](extensao/) folder holds a very small one for Chrome, Edge and Brave:

1. Download the project ([ZIP](https://github.com/OFaceOff/TelegramMDownloader/archive/refs/heads/main.zip)) and extract it.
2. Open the extensions page and turn on **Developer mode**.
3. Click **Load unpacked** and pick the `extensao` folder. Do not delete or move that folder afterwards.
4. Reload Telegram Web.

It asks only for the downloads permission, runs only on Telegram Web and does a single thing: show in its folder a file that Telegram Web downloaded. Without it, the folder button shows the `Ctrl+J` shortcut, which opens the browser downloads.

Files saved to a folder you picked do not appear in the browser downloads, so for those the folder button only tells you the folder name.

## How to use it

1. Open a photo or a video and click download. For voice messages, play the message and use the button that shows up on the player bar, at the top of the chat; the file is saved as `voice_date_time.ogg`.
2. The file goes to Downloads. To use another folder, open the panel settings and click **Choose folder**. The browser refuses the whole Downloads or Desktop folder, so use a folder inside them, such as `Downloads\Telegram`. If it asks about permission, choose to allow on every visit.
3. Click a completed item to view or play it.
4. Use the folder button to see where the file is, the X to remove the item from the list and the broom to clear what is finished.

To change the folder or the language, or to turn on **Keep panel open**, open the settings at the top of the panel. **Use Downloads** goes back to the default.

## Browsers

| Browser | Download and open from the panel | Choose another folder |
| --- | --- | --- |
| Chrome and Edge | Yes | Yes |
| Brave | Yes | After turning on **File System Access API** in `brave://flags` and restarting |
| Firefox | Yes, to the browser's Downloads | No |

## Privacy

The script has no server, account or analytics. The requests it makes are there to fetch the media you asked it to download. The chosen folder is stored in your browser, and Tampermonkey is the one that checks GitHub for a new version.

## Questions

**Does it work in the Telegram app?** No, only in Telegram Web, versions K and A.

**Where are the files saved?** In the Downloads folder by default. To change it, use **Choose folder** in the panel settings.

**A video opened a quality menu.** With some videos that come in several qualities, the download button opens Telegram's own menu. Telegram handles that download, so it does not show up in the panel or go to the folder you chose.

**I reloaded the page and the list is gone.** The list lasts only while the tab is open. The files stay in the folder.

**The folder button did not open my file manager.** Install the [optional extension](#optional-open-the-files-folder) and reload the tab.

**The download button did not show up.** Check step 2 of the installation, make sure the script is turned on in Tampermonkey and reload the tab.

## The website

The website with the demo lives at the root of the repository: [`index.html`](index.html) in Portuguese and [`en/index.html`](en/index.html) in English, with the files in [`assets/`](assets/). It is plain HTML, CSS and JavaScript with no dependencies, and it also opens straight from the `index.html` file.

It has a light and a dark theme: it starts by following your system, and the button at the top saves your choice. The language is picked from the visitor's browser: Portuguese opens in Portuguese and other languages open in English. The PT and EN buttons switch at any time, keeping you where you were, and the choice is saved.

The English text is in `en/index.html`, separate from the Portuguese one: when you change one, change the other.

To publish it on GitHub Pages: **Settings**, **Pages**, **Deploy from a branch**, branch `main`, folder `/ (root)`.

## Credits

Made by Face Off. The website fonts are Bricolage Grotesque and Figtree, under the [SIL Open Font License](assets/fonts-license.txt).

Independent project, not affiliated with Telegram. Only download what you have the right to keep.
