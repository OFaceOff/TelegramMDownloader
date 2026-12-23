// ==UserScript==
// @name         TelegramMDownloader
// @namespace    https://github.com/OFaceOff/TelegramMDownloader
// @version      2.0.8
// @description  Baixe imagens, GIFs, vídeos e mensagens de voz no Telegram Web
// @description:pt-BR  Baixe imagens, GIFs, vídeos e mensagens de voz no Telegram Web
// @description:en  Download images, GIFs, videos and voice messages on Telegram Web
// @author       FaceOff
// @website      https://github.com/OFaceOff/TelegramMDownloader
// @match        https://web.telegram.org/*
// @match        https://webk.telegram.org/*
// @match        https://webz.telegram.org/*
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNjNkOGZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMTY2OGUzIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3QgeD0iMiIgeT0iMiIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiByeD0iMTkiIGZpbGw9InVybCgjZykiIHN0cm9rZT0iI2M3ZWNmZiIgc3Ryb2tlLW9wYWNpdHk9Ii43NSIgc3Ryb2tlLXdpZHRoPSIzIi8+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTMyIDEzdjIzTTIxLjUgMjYuNSAzMiAzN2wxMC41LTEwLjUiLz48cGF0aCBkPSJNMTQgNDlxNC41LTUgOSAwdDkgMCA5IDAgOSAwIi8+PC9nPjwvc3ZnPg==
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @sandbox      raw
// @updateURL    https://raw.githubusercontent.com/OFaceOff/TelegramMDownloader/main/telegrammdownloader.user.js
// @downloadURL  https://raw.githubusercontent.com/OFaceOff/TelegramMDownloader/main/telegrammdownloader.user.js
// ==/UserScript==

(function () {
  const UI_LANGUAGES = {
    "pt-BR": "Português", en: "English",
  };
  const UI_MESSAGES = {
    "pt-BR": {
      downloads: "Downloads", mediaDownloads: "Downloads de mídia",
      download: "Baixar", loadingMedia: "Carregando mídia", hide: "Recolher", show: "Expandir",
      dismiss: "Remover download", progress: "Progresso do download", cancel: "Cancelar", retry: "Tentar de novo",
      language: "Idioma", automatic: "Auto", progressOf: "{done} de {total}", photoName: "foto", voiceName: "voz",
      settings: "Ajustes", clearDone: "Limpar da lista o que já foi baixado", openFile: "Abrir {name}",
      clickToOpen: "Clique para abrir", showFolder: "Mostrar na pasta", close: "Fechar",
      keepPanel: "Manter painel aberto", keepPanelMenuOn: "Painel sempre aberto: ligado",
      keepPanelMenuOff: "Painel sempre aberto: desligado", emptyList: "Nenhum download na lista",
      revealShortcut: "Aperte Ctrl+J para ver o arquivo na pasta", revealFolder: "Está na pasta “{name}”",
      revealFailed: "Não abriu. Aperte Ctrl+J para ver o arquivo",
      updateTitle: "TelegramMDownloader atualizado", updateFrom: "Da versão {from} para a {to}",
      updateTo: "Agora na versão {to}",
      folderNone: "Salvando em Downloads", folderPick: "Escolher pasta", folderChange: "Trocar",
      folderReset: "Usar Downloads", folderSkipped: "Sem acesso à pasta: foi para Downloads", missingFile: "Arquivo não encontrado. Foi movido ou apagado?",
      missingFolder: "A pasta escolhida não existe mais. Tente de novo para baixar em Downloads.",
      noAccess: "Sem permissão para acessar o arquivo",
      preparing: "Preparando", queued: "Na fila", downloading: "Baixando", saving: "Salvando",
      completed: "Concluído", handedOff: "Enviado ao navegador", failed: "Falhou", cancelled: "Cancelado",
      rate: "{speed}/s", video: "vídeo", audio: "áudio", image: "imagem", unknownType: "um tipo de arquivo desconhecido",
      errorHttp: "Falha no pedido de download (HTTP {status})",
      errorMime: "Esperado: {kind}. Recebido: {mime}",
      errorRangeMissing: "Content-Range ausente ou inválido",
      errorRangeInconsistent: "Partes da mídia não conferem; o download foi interrompido para não gerar um arquivo corrompido",
      errorRangeUnsupported: "O servidor deixou de aceitar download em partes",
      errorLength: "Content-Length inválido", errorEmpty: "Resposta de mídia vazia",
      errorTooLarge: "A mídia recebida é maior que o tamanho esperado",
      errorIncomplete: "Mídia incompleta; a quantidade de bytes recebida não confere",
      errorTimeout: "Nenhum dado recebido por 30 segundos. Tente novamente.",
      errorUnexpected: "Falha no download: {message}",
    },
    en: {
      downloads: "Downloads", mediaDownloads: "Media downloads",
      download: "Download", loadingMedia: "Media is loading", hide: "Collapse", show: "Expand",
      dismiss: "Dismiss download", progress: "Download progress", cancel: "Cancel", retry: "Retry",
      language: "Language", automatic: "Auto", progressOf: "{done} of {total}", photoName: "photo", voiceName: "voice",
      settings: "Settings", clearDone: "Clear finished downloads from the list", openFile: "Open {name}",
      clickToOpen: "Click to open", showFolder: "Show in folder", close: "Close",
      keepPanel: "Keep panel open", keepPanelMenuOn: "Always-open panel: on",
      keepPanelMenuOff: "Always-open panel: off", emptyList: "No downloads in the list",
      revealShortcut: "Press Ctrl+J to see the file in its folder", revealFolder: "It is in the “{name}” folder",
      revealFailed: "It did not open. Press Ctrl+J to see the file",
      updateTitle: "TelegramMDownloader updated", updateFrom: "From version {from} to {to}",
      updateTo: "Now on version {to}",
      folderNone: "Saving to Downloads", folderPick: "Choose folder", folderChange: "Change",
      folderReset: "Use Downloads", folderSkipped: "No folder access: sent to Downloads", missingFile: "File not found. Was it moved or deleted?",
      missingFolder: "The chosen folder no longer exists. Retry to download to Downloads.",
      noAccess: "No permission to access the file",
      preparing: "Preparing", queued: "Queued", downloading: "Downloading", saving: "Saving",
      completed: "Completed", handedOff: "Sent to browser", failed: "Failed", cancelled: "Cancelled",
      rate: "{speed}/s", video: "video", audio: "audio", image: "image", unknownType: "an unknown file type",
      errorHttp: "Download request failed (HTTP {status})",
      errorMime: "Expected {kind}, received {mime}",
      errorRangeMissing: "Missing or invalid Content-Range",
      errorRangeInconsistent: "Inconsistent media range; download stopped to avoid a corrupt file",
      errorRangeUnsupported: "Server stopped supporting partial downloads",
      errorLength: "Invalid Content-Length", errorEmpty: "Empty media response",
      errorTooLarge: "Media response exceeds the expected size",
      errorIncomplete: "Incomplete media response; received byte count does not match",
      errorTimeout: "No data received for 30 seconds. Please retry.",
      errorUnexpected: "Download failed: {message}",
    },
  };
  const LANGUAGE_STORAGE_KEY = "telegrammdownloader-language";
  const matchLanguage = (tag) => {
    const prefix = String(tag || "").toLowerCase().split(/[-_]/)[0];
    return prefix === "pt" ? "pt-BR" : prefix === "en" ? "en" : null;
  };
  const readLanguagePreference = () => {
    try {
      const value = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return Object.hasOwn(UI_LANGUAGES, value) ? value : "auto";
    } catch {
      return "auto";
    }
  };
  let languagePreference = readLanguagePreference();
  const KEEP_PANEL_STORAGE_KEY = "telegrammdownloader-keep-panel";
  const readKeepPanel = () => {
    try {
      if (typeof GM_getValue === "function") return GM_getValue(KEEP_PANEL_STORAGE_KEY, false) === true;
      return localStorage.getItem(KEEP_PANEL_STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  };
  let keepPanel = readKeepPanel();
  const VERSION_STORAGE_KEY = "telegrammdownloader-version";
  const UPDATE_NOTICE_MS = 6000;
  const scriptVersion = typeof GM_info !== "undefined" ? GM_info.script?.version || "" : "";
  const readSeenVersion = () => {
    try {
      if (typeof GM_getValue === "function") return GM_getValue(VERSION_STORAGE_KEY, "");
      return localStorage.getItem(VERSION_STORAGE_KEY) || "";
    } catch {
      return "";
    }
  };
  const resolveLanguage = () => languagePreference !== "auto" ? languagePreference :
    (navigator.languages || [navigator.language]).map(matchLanguage).find(Boolean) || "en";
  let uiLanguage = resolveLanguage();
  const translate = (language, key, params = {}) =>
    (UI_MESSAGES[language]?.[key] ?? UI_MESSAGES.en[key] ?? key).replace(
      /\{(\w+)\}/g, (placeholder, name) => Object.hasOwn(params, name) ? String(params[name]) : placeholder
    );
  const t = (key, params) => translate(uiLanguage, key, params);
  let integerFormat = new Intl.NumberFormat(uiLanguage, { maximumFractionDigits: 0 });
  let decimalFormat = new Intl.NumberFormat(uiLanguage, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const downloadError = (key, params = {}, name = "Error") => {
    const diagnostic = { ...params };
    if (key === "errorMime") {
      diagnostic.kind = translate("en", params.kind);
      diagnostic.mime ||= translate("en", "unknownType");
    }
    return Object.assign(new Error(translate("en", key, diagnostic)), { name, translationKey: key, params });
  };
  const formatDownloadError = (error) => {
    if (!error) return "";
    if (!error.translationKey) return t("errorUnexpected", { message: error.message || String(error) });
    const params = { ...error.params };
    if (error.translationKey === "errorMime") {
      params.kind = t(params.kind);
      params.mime ||= t("unknownType");
    }
    return t(error.translationKey, params);
  };
  const localizeDownloadButton = (button, loading = false) => {
    const label = t(loading ? "loadingMedia" : "download");
    if (button.title !== label) button.title = label;
    if (button.getAttribute("aria-label") !== label) button.setAttribute("aria-label", label);
    if (button.lang !== uiLanguage) button.lang = uiLanguage;
  };
  const logger = {
    info: (message, fileName = null) => {
      console.log(
        `[TelegramMDownloader] ${fileName ? `${fileName}: ` : ""}${message}`
      );
    },
    error: (message, fileName = null) => {
      console.error(
        `[TelegramMDownloader] ${fileName ? `${fileName}: ` : ""}${message}`
      );
    },
  };
  const WEB_K_DOWNLOAD_BUTTON_SELECTOR = [
    "button.quality-download-options-button-menu",
    "button.tgico-download",
    'button[aria-label="Download"]',
    'button[title="Download"]',
  ].join(", ");
  const getWebKDownloadButtons = (container) =>
    Array.from(container.querySelectorAll(WEB_K_DOWNLOAD_BUTTON_SELECTOR)).filter(
      (button) =>
        !button.matches(".tmd-download, ._tmd_download_button_pinned")
    );
  const isUsableDownloadButton = (button) => {
    if (button.disabled || button.getAttribute("aria-disabled") === "true" ||
        button.hidden || button.classList.contains("hide") || button.closest("[inert]")) {
      return false;
    }
    const style = getComputedStyle(button);
    return style.visibility !== "hidden" && style.visibility !== "collapse" &&
      button.getClientRects().length > 0;
  };
  let webKDownloadGlyph = "";
  const createWebKDownloadIcon = (buttonIcon = false) =>
    `<span class="tgico tmd-download-icon${buttonIcon ? " button-icon" : ""}" aria-hidden="true">${
      webKDownloadGlyph ||
      '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle" aria-hidden="true" focusable="false"><path d="M12 4v11M7.500 10.500 12 15l4.500-4.500M5 19.500h14"/></svg>'
    }</span>`;
  const refreshWebKDownloadIcon = () => {
    for (const button of getWebKDownloadButtons(document)) {
      const glyph = button.querySelector(":scope > .tgico")?.textContent.trim();
      if (!glyph || !/^[\uE000-\uF8FF]$/.test(glyph)) continue;
      if (glyph !== webKDownloadGlyph) {
        webKDownloadGlyph = glyph;
        document.querySelectorAll(".tmd-download-icon").forEach((icon) => {
          icon.textContent = glyph;
        });
      }
      return;
    }
  };
  const contentRangeRegex = /^bytes (\d+)-(\d+)\/(\d+)$/;
  const REFRESH_DELAY = 2000;
  const DOWNLOAD_CHUNK_SIZE = 4 * 1024 * 1024;
  const fetchMediaPart = async (url, offset, total, kind, options = {}) => {
    const controller = new AbortController();
    const abort = () => controller.abort(options.signal.reason);
    let timer;
    let reader;
    const resetTimeout = () => {
      clearTimeout(timer);
      timer = setTimeout(() => controller.abort(
        downloadError("errorTimeout", {}, "TimeoutError")
      ), 30000);
    };
    const checkAborted = () => {
      if (controller.signal.aborted) throw controller.signal.reason;
    };
    if (options.signal?.aborted) abort();
    options.signal?.addEventListener("abort", abort, { once: true });
    resetTimeout();
    try {
      checkAborted();
      const res = await fetch(url, {
        headers: { Range: `bytes=${offset}-${offset + DOWNLOAD_CHUNK_SIZE - 1}` },
        signal: controller.signal,
      });
      if (res.status !== 200 && res.status !== 206) {
        throw downloadError("errorHttp", { status: res.status });
      }
      const mime = res.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
      if (!mime?.startsWith(`${kind}/`)) {
        throw downloadError("errorMime", { kind, mime });
      }
      let expectedSize;
      let totalSize;
      if (res.status === 206) {
        const match = res.headers.get("Content-Range")?.match(contentRangeRegex);
        if (!match) throw downloadError("errorRangeMissing");
        const [start, end, size] = match.slice(1).map(Number);
        if (![start, end, size].every(Number.isSafeInteger) ||
            start !== offset || end < start || size <= end ||
            (total !== null && total !== size)) {
          throw downloadError("errorRangeInconsistent");
        }
        expectedSize = end - start + 1;
        totalSize = size;
      } else {
        if (offset !== 0) throw downloadError("errorRangeUnsupported");
        const length = res.headers.get("Content-Length");
        if (length !== null && !res.headers.has("Content-Encoding")) {
          if (!/^\d+$/.test(length) || !Number.isSafeInteger(Number(length))) {
            throw downloadError("errorLength");
          }
          expectedSize = Number(length);
          totalSize = expectedSize;
        }
      }
      if (!res.body) throw downloadError("errorEmpty");
      reader = res.body.getReader();
      controller.signal.addEventListener("abort", () => {
        reader.cancel().catch(() => {});
      }, { once: true });
      const chunks = [];
      let received = 0;
      options.onProgress?.(offset, totalSize ?? null);
      while (true) {
        checkAborted();
        const { value, done } = await reader.read();
        checkAborted();
        if (done) break;
        received += value.byteLength;
        if (expectedSize !== undefined && received > expectedSize) {
          throw downloadError("errorTooLarge");
        }
        clearTimeout(timer);
        if (options.write) await options.write(value, mime);
        else chunks.push(value);
        checkAborted();
        resetTimeout();
        options.onProgress?.(offset + received, totalSize ?? null);
      }
      if (!received || (expectedSize !== undefined && received !== expectedSize)) {
        throw downloadError("errorIncomplete");
      }
      return {
        blob: options.write ? null : new Blob(chunks, { type: mime }),
        mime, totalSize: totalSize ?? received, nextOffset: offset + received,
      };
    } catch (error) {
      controller.abort(error);
      throw controller.signal.reason || error;
    } finally {
      clearTimeout(timer);
      options.signal?.removeEventListener("abort", abort);
      if (reader) {
        await reader.cancel().catch(() => {});
        reader.releaseLock();
      }
    }
  };
  const hashCode = (s) => {
    var h = 0,
      l = s.length,
      i = 0;
    if (l > 0) {
      while (i < l) {
        h = ((h << 5) - h + s.charCodeAt(i++)) | 0;
      }
    }
    return h >>> 0;
  };

  const getMediaMetadata = (url) => {
    try {
      return JSON.parse(decodeURIComponent(url.split("/").pop()));
    } catch {
      return {};
    }
  };
  const getDownloadFileName = (url, mime, kind, suggested) => {
    const extensions = {
      "video/mp4": ["mp4", "m4v"], "video/webm": ["webm"],
      "video/quicktime": ["mov"], "video/x-matroska": ["mkv"],
      "audio/ogg": ["ogg", "oga", "opus"], "audio/mpeg": ["mp3"],
      "audio/mp4": ["m4a"], "audio/webm": ["webm"], "audio/aac": ["aac"],
      "audio/wav": ["wav"], "audio/x-wav": ["wav"],
      "image/jpeg": ["jpg", "jpeg"], "image/png": ["png"],
      "image/webp": ["webp"], "image/gif": ["gif"], "image/avif": ["avif"],
      "image/heic": ["heic"], "image/bmp": ["bmp"], "image/svg+xml": ["svg"],
    };
    const metadata = getMediaMetadata(url);
    let name = typeof metadata?.fileName === "string" ? metadata.fileName : "";
    if (!name) {
      try {
        const basename = decodeURIComponent(new URL(url, location.href).pathname.split("/").pop());
        if (/\.[a-z0-9]{2,5}$/i.test(basename)) name = basename;
      } catch {
      }
    }
    name = (name || suggested || hashCode(url).toString(36)).replace(/[\x00-\x1f\x7f<>:"/\\|?*]/g, "_")
      .replace(/[. ]+$/, "") || hashCode(url).toString(36);
    if (name.length > 180) name = name.slice(0, 160) + name.slice(-12);
    if (/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(name)) name = "_" + name;
    const allowed = extensions[mime?.toLowerCase()] || (mime ? null :
      (kind === "video" ? ["mp4"] : kind === "audio" ? ["ogg"] : ["jpg"]));
    const dot = name.lastIndexOf(".");
    const mediaExtensions = new Set([...Object.values(extensions).flat(),
      "avi", "3gp", "flv", "wmv", "mpg", "mpeg", "flac", "amr", "wma", "tif", "tiff", "ico"]);
    if (!allowed) {
      return dot > 0 && mediaExtensions.has(name.slice(dot + 1).toLowerCase()) ? name : name + ".bin";
    }
    if (dot > 0 && allowed.includes(name.slice(dot + 1).toLowerCase())) return name;
    return (dot > 0 ? name.slice(0, dot) : name) + "." + allowed[0];
  };
  const saveMediaBlob = (blob, fileName) => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return url;
  };

  const pageWindow = typeof unsafeWindow === "undefined" ? window : unsafeWindow;
  const isTopPage = () => pageWindow.self === pageWindow.top;
  const canUseFolder = () => typeof pageWindow.showDirectoryPicker === "function" && isTopPage();
  const hasFolderHelper = () => document.documentElement.getAttribute("data-tmd-folder-helper") === "1";
  let saveFolder = null;
  let folderRequest = null;
  let fileQueue = Promise.resolve();
  const folderStore = (mode, action) => new Promise((resolve, reject) => {
    const open = indexedDB.open("telegrammdownloader", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("handles");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const database = open.result;
      const transaction = database.transaction("handles", mode);
      const request = action(transaction.objectStore("handles"));
      transaction.oncomplete = () => { database.close(); resolve(request.result); };
      transaction.onabort = () => { database.close(); reject(transaction.error); };
    };
  });
  const usedBefore = new Promise((resolve) => resolve(indexedDB.databases())).then(
    (databases) => databases.some((database) => database.name === "telegrammdownloader"),
    () => false
  );
  const folderReady = usedBefore.then(() => folderStore("readonly", (store) => store.get("folder")))
    .then((handle) => { saveFolder = handle || null; }, () => {});
  const forgetFolder = () => {
    saveFolder = null;
    folderStore("readwrite", (store) => store.delete("folder")).catch(() => {});
    refreshFolderRow();
  };
  const pickFolder = () => {
    folderRequest ||= pageWindow.showDirectoryPicker({ mode: "readwrite", startIn: saveFolder || "downloads" })
      .then((handle) => {
        saveFolder = handle;
        refreshFolderRow();
        folderStore("readwrite", (store) => store.put(handle, "folder")).catch(() => {});
      })
      .finally(() => { folderRequest = null; });
    return folderRequest;
  };
  const useFolder = async () => {
    await folderReady;
    const folder = saveFolder;
    if (!folder) return null;
    const options = { mode: "readwrite" };
    const granted = await folder.queryPermission(options) === "granted" ||
      await folder.requestPermission(options) === "granted";
    if (!granted) throw new Error("folder");
    return folder;
  };
  const findFreeName = async (folder, fileName) => {
    const dot = fileName.lastIndexOf(".");
    const base = dot > 0 ? fileName.slice(0, dot) : fileName;
    const extension = dot > 0 ? fileName.slice(dot) : "";
    for (let index = 0; index < 10000; index++) {
      const name = index ? `${base} (${index})${extension}` : fileName;
      try {
        await folder.getFileHandle(name);
      } catch (error) {
        if (error.name === "NotFoundError") return name;
        if (error.name !== "TypeMismatchError") throw error;
      }
    }
    throw new Error(fileName);
  };
  const createUniqueFile = (folder, fileName) => {
    const created = fileQueue.then(async () =>
      folder.getFileHandle(await findFreeName(folder, fileName), { create: true }));
    fileQueue = created.catch(() => {});
    return created;
  };

  const downloadTasks = new Map();
  const activeDownloads = new Map();
  const downloadQueue = [];
  const MAX_CONCURRENT_DOWNLOADS = 2;
  let runningDownloads = 0;

  const formatBytes = (bytes) => {
    const units = ["B", "KB", "MB", "GB", "TB"];
    const index = Math.min(Math.floor(Math.log(Math.max(bytes, 1)) / Math.log(1024)), units.length - 1);
    return `${(index ? decimalFormat : integerFormat).format(bytes / (1024 ** index))} ${units[index]}`;
  };
  const RING_LENGTH = 2 * Math.PI * 21;
  const ICONS = {
    down: '<path d="M12 5v13M6.5 12.5 12 18l5.5-5.5"/>',
    play: '<path d="M8.5 6v12l10-6Z" fill="currentColor"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    folder: '<path d="M3 7.5a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    broom: '<path d="m20 4-7 7M10.5 8.5l5 5M10.5 8.5C9 11 6.5 12.5 3.5 13l7.5 7.5c2.500-1.5 4.500-4 4.500-7M7 16.500l2-2"/>',
    tune: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/>',
    close: '<path d="M7 7l10 10M17 7 7 17"/>',
    check: '<path d="m5 12.5 4.5 4.500L19 7.5"/>',
    retry: '<path d="M18.5 9A7 7 0 1 0 19 13M19 4.500V9h-4.5"/>',
    chevron: '<path d="m6 9.5 6 6 6-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9s1.2-6.4 3.7-9Z"/>',
  };
  const icon = (name) =>
    `<svg class="tmd-icon tmd-icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
  const findRow = (task) => document.getElementById("tmd-file-" + task.id);
  const setCollapsed = (collapsed) => {
    const panel = document.getElementById("tmd-panel");
    panel.classList.toggle("tmd-collapsed", collapsed);
    panel.querySelector(".tmd-body").inert = collapsed;
    const toggle = panel.querySelector(".tmd-collapse");
    const label = t(collapsed ? "show" : "hide");
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    if (collapsed) setSettingsOpen(false);
  };
  const updateTaskPanel = () => {
    const panel = document.getElementById("tmd-panel");
    if (!panel) return;
    const hasRows = Boolean(panel.querySelector(".tmd-row"));
    const hasTasks = Boolean(panel.querySelector(".tmd-task"));
    const settingsOpen = panel.querySelector(".tmd-settings").classList.contains("tmd-open");
    const pinned = keepPanel && isTopPage();
    panel.hidden = !hasRows && !pinned && !settingsOpen;
    panel.classList.toggle("tmd-pinned", pinned);
    panel.classList.toggle("tmd-closing", !panel.hidden && !hasTasks && !pinned && !settingsOpen);
    const empty = panel.querySelector(".tmd-empty");
    empty.hidden = hasRows;
    empty.textContent = t("emptyList");
    panel.querySelector(".tmd-title").textContent = t("downloads");
    panel.querySelector(".tmd-clear").hidden = ![...downloadTasks.values()].some((task) => task.finished);
    const badge = panel.querySelector(".tmd-badge");
    badge.hidden = !activeDownloads.size;
    badge.textContent = integerFormat.format(activeDownloads.size);
  };
  const dismissTask = (task) => {
    const row = findRow(task);
    if (task.finished) downloadTasks.delete(task.id);
    if (row) {
      row.removeAttribute("id");
      row.classList.replace("tmd-task", "tmd-leaving");
      row.inert = true;
      setTimeout(() => {
        row.remove();
        updateTaskPanel();
      }, 220);
    }
    const panel = document.getElementById("tmd-panel");
    if (!keepPanel && !panel.querySelector(".tmd-task")) setSettingsOpen(false);
    updateTaskPanel();
  };
  const showTask = (task) => {
    const panel = document.getElementById("tmd-panel");
    setCollapsed(false);
    let row = findRow(task);
    if (!row) {
      row = document.createElement("div");
      row.id = "tmd-file-" + task.id;
      row.className = "tmd-row tmd-task";
      row.tabIndex = -1;
      row.innerHTML = `
        <div class="tmd-media">
          <button type="button" class="tmd-action">${icon("down")}${icon("close")}${icon("check")}${icon("retry")}${icon("play")}${icon("eye")}</button>
          <svg class="tmd-ring" viewBox="0 0 48 48" role="progressbar" aria-valuemin="0" aria-valuemax="100"><circle cx="24" cy="24" r="21"/></svg>
        </div>
        <div class="tmd-info"><p class="tmd-name" dir="auto"></p><p class="tmd-meta"></p></div>
        <button type="button" class="tmd-round tmd-reveal">${icon("folder")}</button>
        <button type="button" class="tmd-round tmd-dismiss">${icon("close")}</button>
        <span class="tmd-state" role="status" aria-live="polite"></span>`;
      row.querySelector(".tmd-dismiss").onclick = () => dismissTask(task);
      row.querySelector(".tmd-reveal").onclick = () => revealFile(task);
      row.onclick = (event) => {
        if (!event.target.closest("button") && row.classList.contains("tmd-openable")) openFile(task);
      };
      row.onkeydown = (event) => {
        if (event.key === "Enter" && event.target === row && row.classList.contains("tmd-openable")) openFile(task);
      };
      row.querySelector(".tmd-action").onclick = () => {
        if (["failed", "cancelled"].includes(task.state)) {
          dismissTask(task);
          downloadMedia(task.url, task.kind, task.suggestedName);
        } else if (row.classList.contains("tmd-openable")) {
          openFile(task);
        } else if (!task.finished && task.state !== "saving") {
          task.controller.abort(new DOMException("Download cancelled", "AbortError"));
          if (!task.running) finishTask(task, "cancelled");
        }
      };
      panel.querySelector(".tmd-list").prepend(row);
    }
    renderTask(task);
    return row;
  };
  const renderTask = (task) => {
    const row = findRow(task);
    if (!row) return;
    const label = t(task.state);
    const percent = task.total ? Math.min(100, Math.floor(task.received * 100 / task.total)) : null;
    const spinning = ["preparing", "queued", "saving"].includes(task.state) ||
      (task.state === "downloading" && percent === null);
    row.dataset.state = task.state;
    row.classList.toggle("tmd-spinning", spinning);
    const name = row.querySelector(".tmd-name");
    name.textContent = task.fileName;
    name.title = task.fileName;
    const state = row.querySelector(".tmd-state");
    if (state.textContent !== label) state.textContent = label;
    const ring = row.querySelector(".tmd-ring");
    ring.setAttribute("aria-label", t("progress"));
    if (percent === null) ring.removeAttribute("aria-valuenow");
    else ring.setAttribute("aria-valuenow", percent);
    ring.setAttribute("aria-valuetext", label);
    ring.querySelector("circle").style.strokeDashoffset =
      RING_LENGTH * (1 - (spinning ? 0.28 : Math.max((percent ?? 0) / 100, 0.02)));
    const saved = ["completed", "handedOff"].includes(task.state);
    const openable = saved && Boolean(task.file || task.blob);
    row.classList.toggle("tmd-openable", openable);
    row.dataset.kind = task.kind;
    row.tabIndex = openable ? 0 : -1;
    const reveal = row.querySelector(".tmd-reveal");
    reveal.hidden = !saved;
    reveal.title = t("showFolder");
    reveal.setAttribute("aria-label", t("showFolder"));
    let text = label;
    if (task.notice) {
      text = t(task.notice, task.noticeParams);
    } else if (task.error) {
      text = formatDownloadError(task.error);
    } else if (task.state === "downloading" && task.received) {
      const speed = task.received / Math.max((performance.now() - task.startedAt) / 1000, 0.1);
      const amount = task.total !== null
        ? t("progressOf", { done: formatBytes(task.received), total: formatBytes(task.total) })
        : formatBytes(task.received);
      text = `${amount} · ${t("rate", { speed: formatBytes(speed) })}`;
    } else if (saved) {
      const detail = task.folderSkipped ? t("folderSkipped") : openable ? t("clickToOpen") : label;
      text = `${formatBytes(task.received)} · ${detail}`;
    }
    row.querySelector(".tmd-meta").textContent = text;
    const retryable = ["failed", "cancelled"].includes(task.state);
    const action = row.querySelector(".tmd-action");
    const actionLabel = openable ? t("openFile", { name: task.fileName }) :
      t(retryable ? "retry" : task.finished ? task.state : "cancel");
    action.setAttribute("aria-label", actionLabel);
    action.title = actionLabel;
    action.disabled = !retryable && !openable && (task.finished || task.state === "saving");
    const dismiss = row.querySelector(".tmd-dismiss");
    dismiss.hidden = !task.finished;
    dismiss.setAttribute("aria-label", t("dismiss"));
    dismiss.title = t("dismiss");
    task.renderedAt = performance.now();
    task.renderedBytes = task.received;
    updateTaskPanel();
  };
  const finishTask = (task, state, error) => {
    if (task.finished) return;
    task.finished = true;
    clearTimeout(task.progressTimer);
    task.state = state;
    task.error = error;
    if (activeDownloads.get(task.key) === task) activeDownloads.delete(task.key);
    if (error) logger.error(error, task.fileName);
    renderTask(task);
    if (!findRow(task)) downloadTasks.delete(task.id);
    updateTaskPanel();
    task.resolve({ state, fileName: task.fileName, received: task.received });
  };
  const MAX_PREVIEW_BYTES = 512 * 1024 * 1024;
  const keepForPreview = (task, blob) => {
    task.blob = blob;
    let kept = 0;
    for (const other of [...downloadTasks.values()].reverse()) {
      if (!other.blob) continue;
      if (kept + other.blob.size <= MAX_PREVIEW_BYTES) {
        kept += other.blob.size;
      } else {
        other.blob = null;
        renderTask(other);
      }
    }
  };
  const runTask = async (task) => {
    const parts = [];
    let writable;
    let createdHere = false;
    const openWritable = async (mime) => {
      task.file = await createUniqueFile(task.folder, getDownloadFileName(task.url, mime, task.kind, task.suggestedName));
      createdHere = true;
      task.fileName = task.file.name;
      writable = await task.file.createWritable();
    };
    const checkCancelled = () => {
      if (task.controller.signal.aborted) throw task.controller.signal.reason;
    };
    try {
      checkCancelled();
      task.state = "preparing";
      renderTask(task);
      task.state = "downloading";
      task.startedAt = performance.now();
      renderTask(task);
      let offset = 0;
      let total = null;
      let mime;
      do {
        const part = await fetchMediaPart(task.url, offset, total, task.kind, {
          signal: task.controller.signal,
          write: task.folder ? async (chunk, type) => {
            if (!writable) await openWritable(type);
            await writable.write(chunk);
          } : undefined,
          onProgress: (received, size) => {
            task.received = received;
            task.total = size;
            if ((!task.renderedBytes && received) || performance.now() - task.renderedAt >= 100 || received === size) {
              renderTask(task);
            } else if (!task.progressTimer) {
              task.progressTimer = setTimeout(() => {
                task.progressTimer = null;
                renderTask(task);
              }, 100);
            }
          },
        });
        checkCancelled();
        if (part.blob) parts.push(part.blob);
        offset = part.nextOffset;
        total = part.totalSize;
        mime = part.mime;
        task.fileName = task.file?.name || getDownloadFileName(task.url, mime, task.kind, task.suggestedName);
        task.received = offset;
        task.total = total;
        renderTask(task);
      } while (offset < total);
      checkCancelled();
      task.state = "saving";
      renderTask(task);
      if (writable) await writable.close();
      else {
        const blob = new Blob(parts, { type: mime });
        task.downloadUrl = saveMediaBlob(blob, task.fileName);
        keepForPreview(task, blob);
      }
      finishTask(task, writable ? "completed" : "handedOff");
    } catch (error) {
      if (writable) {
        try { await writable.abort(); } catch { }
      }
      if (createdHere) {
        try { await task.folder.removeEntry(task.file.name); } catch { }
      }
      task.file = null;
      if (task.folder && error.name === "NotFoundError") {
        forgetFolder();
        error = downloadError("missingFolder");
      }
      if (task.controller.signal.aborted || error.name === "AbortError") finishTask(task, "cancelled");
      else finishTask(task, "failed", error);
    } finally {
      parts.length = 0;
    }
  };
  const pumpDownloads = () => {
    while (runningDownloads < MAX_CONCURRENT_DOWNLOADS && downloadQueue.length) {
      const task = downloadQueue.shift();
      if (task.finished) continue;
      runningDownloads++;
      task.running = true;
      runTask(task).finally(() => {
        task.running = false;
        runningDownloads--;
        pumpDownloads();
      });
    }
  };
  const formatStamp = (date) => {
    const pad = (value) => String(value).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_` +
      `${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}`;
  };
  const downloadMedia = (url, kind, suggested) => {
    if (typeof url !== "string" || !url) return Promise.resolve();
    const key = `${kind}:${url}`;
    const existing = activeDownloads.get(key);
    if (existing) {
      const card = showTask(existing);
      card.scrollIntoView({ block: "nearest" });
      card.focus({ preventScroll: true });
      return existing.promise;
    }
    for (const previous of downloadTasks.values()) {
      if (downloadTasks.size < 20) break;
      if (previous.finished) dismissTask(previous);
    }
    const baseName = kind === "image" ? t("photoName") : kind === "audio" ? t("voiceName") : "video";
    const suggestedName = suggested || `${baseName}_${formatStamp(new Date())}`;
    const task = {
      id: Math.random().toString(36).slice(2) + Date.now().toString(36),
      key, url, kind, suggestedName,
      fileName: getDownloadFileName(url, getMediaMetadata(url)?.mimeType, kind, suggestedName),
      state: "preparing", received: 0, total: null, controller: new AbortController(),
      startedAt: performance.now(), renderedAt: 0, finished: false,
    };
    task.promise = new Promise(resolve => { task.resolve = resolve; });
    downloadTasks.set(task.id, task);
    activeDownloads.set(key, task);
    showTask(task);
    const enqueue = (folder) => {
      if (task.finished) return;
      task.folder = folder;
      task.state = "queued";
      renderTask(task);
      downloadQueue.push(task);
      pumpDownloads();
    };
    (canUseFolder() ? useFolder() : Promise.resolve(null)).then(enqueue, () => {
      task.folderSkipped = true;
      enqueue(null);
    });
    return task.promise;
  };
  const tmdDownloadVideo = (url) => downloadMedia(url, "video");
  const tmdDownloadImage = (url) => downloadMedia(url, "image");

  const getMediaSource = (media) =>
    media?.getAttribute("src") ? media.src :
      media?.currentSrc || media?.querySelector("source")?.src;

  const pinnedPlayers = new Map();
  const isVoiceElement = (element) => element.matches(".is-voice") || Boolean(element.querySelector(".is-voice"));
  const getAudioElementPeer = (element) => element.closest("[data-peer-id]")?.getAttribute("data-peer-id");
  const rememberPinnedPlayers = () => {
    document.querySelectorAll(".bubble audio-element").forEach((element) => {
      const mid = element.getAttribute("data-mid");
      const peer = getAudioElementPeer(element);
      if (!element.audio || !mid || !peer) return;
      const key = `${peer}:${mid}`;
      pinnedPlayers.delete(key);
      if (element.closest(".bubble").classList.contains("no-forwards")) return;
      pinnedPlayers.set(key, { audio: element.audio, voice: isVoiceElement(element) });
      if (pinnedPlayers.size > 200) pinnedPlayers.delete(pinnedPlayers.keys().next().value);
    });
  };

  const getPinnedMedia = () => {
    const pinned = document.querySelector(".pinned-audio");
    const mid = pinned?.getAttribute("data-mid");
    if (!mid) return null;
    const peer = pinned.getAttribute("data-peer-id");
    const candidates = Array.from(document.querySelectorAll("audio-element")).filter(
      (element) => element.closest(".bubble") && element.getAttribute("data-mid") === mid &&
        (!peer || getAudioElementPeer(element) === peer)
    );
    const element = candidates.length === 1 ? candidates[0] :
      candidates.find((candidate) => candidate.audio && !candidate.audio.paused);
    const player = element?.audio ?
      { audio: element.audio, voice: isVoiceElement(element) } : pinnedPlayers.get(`${peer}:${mid}`);
    const url = getMediaSource(player?.audio);
    if (!url) return null;
    const kind = player.audio.tagName === "AUDIO" ? "audio" : "video";
    const name = kind === "audio" && !player.voice ? `audio_${formatStamp(new Date())}` : "";
    return { url, kind, name };
  };

  const getViewerSlide = (viewer) => {
    let slides = viewer.querySelectorAll(".media-viewer-movers .media-viewer-mover");
    if (!slides.length) slides = viewer.querySelectorAll(".media-viewer-movers .media-viewer-aspecter");
    return slides[slides.length - 1] || null;
  };
  const getViewerImage = (slide) => Array.from(slide?.querySelectorAll("img.thumbnail") || []).reduce(
    (best, image) => !best || image.naturalWidth >= best.naturalWidth ? image : best, null
  );

  const probeMedia = (url) => fetch(url, { headers: { Range: "bytes=0-0" } }).then((response) => {
    response.body?.cancel().catch(() => {});
    return response.ok;
  }, () => false);
  const canFetchMedia = async (url) => !/\/hls\//.test(url) && (!url.startsWith("blob:") || await probeMedia(url));

  const holdMenuOpen = () => {
    const startedAt = performance.now();
    const release = () => window.removeEventListener("mousemove", guard, true);
    const guard = (event) => {
      const menu = document.querySelector(".btn-menu.active");
      if (!menu) {
        if (performance.now() - startedAt > 1000) release();
        else event.stopPropagation();
        return;
      }
      const rect = menu.getBoundingClientRect();
      const near = event.clientX > rect.left - 40 && event.clientX < rect.right + 40 &&
        event.clientY > rect.top - 40 && event.clientY < rect.bottom + 40;
      if (near) release();
      else event.stopPropagation();
    };
    window.addEventListener("mousemove", guard, true);
  };
  const openWebKQualityMenu = (button) => {
    const press = () => {
      holdMenuOpen();
      if ("ontouchstart" in pageWindow) {
        button.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, button: 0 }));
      } else button.click();
    };
    if (document.fullscreenElement) {
      document.exitFullscreen().then(() => setTimeout(press, 300), () => {});
    } else setTimeout(press, 0);
  };

  const downloadCurrentWebKMedia = async () => {
    const viewer = document.querySelector(".media-viewer-whole");
    if (!viewer) return;
    const buttons = viewer.querySelector(".media-viewer-topbar .media-viewer-buttons");
    const nativeDownload = buttons && getWebKDownloadButtons(buttons).find(
      (button) => isUsableDownloadButton(button) && !button.matches(
        '.quality-download-options-button-menu, .btn-menu-toggle, [aria-haspopup="menu"], [aria-haspopup="true"]'
      )
    );
    if (nativeDownload) {
      nativeDownload.click();
      return;
    }
    const slide = getViewerSlide(viewer);
    const videoUrl = getMediaSource(slide?.querySelector("video"));
    if (videoUrl) {
      const qualityButton = buttons?.querySelector(".quality-download-options-button-menu");
      if (!qualityButton || viewer.classList.contains("no-forwards") || await canFetchMedia(videoUrl)) {
        tmdDownloadVideo(videoUrl);
      } else openWebKQualityMenu(qualityButton);
      return;
    }
    const imageUrl = getMediaSource(getViewerImage(slide));
    if (imageUrl) tmdDownloadImage(imageUrl);
  };

  logger.info("Iniciando");

  const createDownloadButton = (className, iconHTML, onClick) => {
    const button = document.createElement("button");
    button.className = className;
    button.innerHTML = iconHTML;
    button.type = "button";
    localizeDownloadButton(button);
    button.onclick = onClick;
    return button;
  };
  const getWebADownloadButtons = (container) =>
    Array.from(container.querySelectorAll("button, a[download]")).filter((button) =>
      !button.classList.contains("tmd-download") &&
      (button.querySelector(".icon-download") || button.title === "Download" ||
        button.getAttribute("aria-label") === "Download") && isUsableDownloadButton(button)
    );
  const downloadCurrentWebAMedia = () => {
    const media = document.querySelector("#MediaViewer .MediaViewerSlide--active");
    const videoUrl = getMediaSource(media?.querySelector(".VideoPlayer video"));
    const imageUrl = getMediaSource(media?.querySelector(".MediaViewerContent > div > img"));
    if (videoUrl) tmdDownloadVideo(videoUrl);
    else if (imageUrl) tmdDownloadImage(imageUrl);
  };

  const readableBlobs = new Map();
  const isDownloadable = (url) => {
    if (!url || /\/hls\//.test(url)) return false;
    if (!url.startsWith("blob:")) return true;
    if (!readableBlobs.has(url)) {
      readableBlobs.set(url, false);
      probeMedia(url).then((readable) => readableBlobs.set(url, readable));
    }
    return readableBlobs.get(url);
  };
  const checkViewerVideos = () => {
    document.querySelectorAll(".media-viewer-movers .media-viewer-aspecter video, #MediaViewer .MediaViewerSlide--active video")
      .forEach((video) => isDownloadable(getMediaSource(video)));
  };
  const getViewerVideoDownload = (video) => {
    const url = getMediaSource(video);
    return isDownloadable(url) ? { url, kind: "video" } : null;
  };
  const getNativeViewerDownload = (target) => {
    if (!(target instanceof Element) || target.closest(".btn-menu")) return null;
    const action = target.closest("#MediaViewer .MediaViewerActions a[download], #MediaViewer .MediaViewerActions button");
    if (action) {
      if (action.matches(".tmd-download") || !action.querySelector(".icon-download")) return null;
      const slide = document.querySelector("#MediaViewer .MediaViewerSlide--active");
      const video = slide?.querySelector("video");
      if (video) return getViewerVideoDownload(video);
      return action.matches("a[href]")
        ? { url: action.href, kind: "image", name: action.getAttribute("download") } : null;
    }
    const button = target.closest(".media-viewer-whole .media-viewer-topbar .media-viewer-buttons button");
    if (!button || button.matches(".tmd-download") || !button.matches(WEB_K_DOWNLOAD_BUTTON_SELECTOR)) return null;
    const media = getViewerSlide(button.closest(".media-viewer-whole"));
    if (!media) return null;
    const video = media.querySelector("video");
    if (video) return getViewerVideoDownload(video);
    const url = getMediaSource(getViewerImage(media));
    return url && !url.startsWith("data:") ? { url, kind: "image" } : null;
  };
  ["mousedown", "click"].forEach((type) => {
    window.addEventListener(type, (event) => {
      if (type === "mousedown" && event.button !== 0) return;
      const media = getNativeViewerDownload(event.target);
      if (!media) return;
      event.stopImmediatePropagation();
      if (type === "click") {
        event.preventDefault();
        downloadMedia(media.url, media.kind, media.name);
      }
    }, true);
  });

  let webAPlayer = null;
  const webAMessages = new Map();
  const watchWebAPlayback = (onPlay) => {
    if (typeof exportFunction === "function") return;
    try {
      const prototype = pageWindow.HTMLMediaElement.prototype;
      const play = prototype.play;
      prototype.play = function (...args) {
        try {
          if (this.getAttribute("preload") !== null &&
              (this.tagName === "AUDIO" || (this.disablePictureInPicture && !this.loop && !this.muted))) {
            webAPlayer = this;
            setTimeout(onPlay, 300);
          }
        } catch { }
        return play.apply(this, args);
      };
    } catch (error) {
      logger.error(error);
    }
  };
  const getWebAPlayerToggle = () =>
    Array.from(document.querySelectorAll("button.toggle-play")).find((button) => !button.closest(".Audio")) || null;
  const inspectWebAMessage = (toggle, url) => {
    const label = toggle.getAttribute("aria-label");
    if (!label || webAPlayer.paused) return;
    const playing = Array.from(document.querySelectorAll(".Message .Audio button.toggle-play"))
      .filter((button) => button.getAttribute("aria-label") === label);
    if (playing.length !== 1) return;
    const message = playing[0].closest(".Message");
    if (message.classList.contains("is-protected")) webAMessages.set(url, { allowed: false });
    else if (!webAMessages.has(url)) {
      webAMessages.set(url, { allowed: true, voice: Boolean(message.querySelector(".waveform-canvas")) });
    }
  };
  const getWebAAudio = () => {
    const url = webAPlayer?.tagName === "AUDIO" ? getMediaSource(webAPlayer) : null;
    const message = url && webAMessages.get(url);
    if (!message?.allowed) return null;
    return { url, name: message.voice ? "" : `audio_${formatStamp(new Date())}` };
  };
  const refreshWebAPlayer = () => {
    const toggle = getWebAPlayerToggle();
    if (!toggle) return;
    const url = webAPlayer?.tagName === "AUDIO" ? getMediaSource(webAPlayer) : null;
    if (url) inspectWebAMessage(toggle, url);
    const player = toggle.parentElement;
    const existing = player.querySelector(":scope > button.tmd-download");
    if (!getWebAAudio()) {
      existing?.remove();
      return;
    }
    if (existing) return;
    const button = createDownloadButton(
      "Button smaller translucent round tmd-download",
      '<i class="icon icon-download" aria-hidden="true"></i>',
      (event) => {
        event.stopPropagation();
        const audio = getWebAAudio();
        if (audio) downloadMedia(audio.url, "audio", audio.name);
      }
    );
    const close = player.querySelector(":scope > button > .icon-close")?.parentElement;
    player.insertBefore(button, close || null);
  };

  const refreshWebA = () => {
    checkViewerVideos();
    refreshWebAPlayer();
    const story = document.getElementById("StoryViewer");
    if (story) {
      const header = story.querySelector(".GrsJNw3y") || story.querySelector(".DropdownMenu")?.parentNode;
      if (header && !header.querySelector(".tmd-download") && !getWebADownloadButtons(header).length) {
        header.prepend(createDownloadButton(
          "Button TkphaPyQ tiny translucent-white round tmd-download",
          '<i class="icon icon-download" aria-hidden="true"></i>',
          () => {
            const current = document.getElementById("StoryViewer");
            const videoUrl = getMediaSource(current?.querySelector("video"));
            const images = current?.querySelectorAll("img.PVZ8TOWS");
            const imageUrl = getMediaSource(images?.[images.length - 1]);
            if (videoUrl) tmdDownloadVideo(videoUrl);
            else if (imageUrl) tmdDownloadImage(imageUrl);
          }
        ));
      }
    }
    const media = document.querySelector("#MediaViewer .MediaViewerSlide--active");
    const actions = document.querySelector("#MediaViewer .MediaViewerActions");
    if (!media || !actions) return;
    const video = media.querySelector(".VideoPlayer video");
    const image = media.querySelector(".MediaViewerContent > div > img");
    if (!getMediaSource(video) && !getMediaSource(image)) return;
    const makeButton = () => createDownloadButton(
      "Button smaller translucent-white round tmd-download",
      '<i class="icon icon-download" aria-hidden="true"></i>',
      downloadCurrentWebAMedia
    );
    if (getWebADownloadButtons(actions).length) {
      actions.querySelectorAll("button.tmd-download").forEach((button) => button.remove());
    } else if (!actions.querySelector("button.tmd-download")) {
      actions.prepend(makeButton());
    }
    const controls = media.querySelector(".VideoPlayerControls .buttons");
    if (video && controls && !controls.querySelector("button.tmd-download")) {
      const spacer = controls.querySelector(".spacer");
      if (spacer) spacer.after(makeButton());
      else controls.appendChild(makeButton());
    }
  };

  const refreshWebK = () => {
    refreshWebKDownloadIcon();
    checkViewerVideos();
    rememberPinnedPlayers();

    const pinnedAudio = document.querySelector(".pinned-audio");
    const pinnedUtils = pinnedAudio?.querySelector(".pinned-container-wrapper-utils");
    if (pinnedUtils) {
      let button = pinnedUtils.querySelector("._tmd_download_button_pinned");
      if (!button) {
        button = document.createElement("button");
        button.className = "btn-icon tgico-download _tmd_download_button_pinned";
        button.innerHTML = createWebKDownloadIcon(true);
        button.type = "button";
        button.onclick = (event) => {
          event.stopPropagation();
          const media = getPinnedMedia();
          if (!media) return;
          downloadMedia(media.url, media.kind, media.name);
        };
        pinnedUtils.appendChild(button);
      }
      const disabled = !getPinnedMedia();
      if (button.disabled !== disabled) button.disabled = disabled;
      localizeDownloadButton(button, disabled);
    }

    const storiesContainer = document.getElementById("stories-viewer");
    if (storiesContainer) {
      const createDownloadButton = () => {
        const downloadButton = document.createElement("button");
        downloadButton.className = "btn-icon rp tmd-download";
        downloadButton.innerHTML = `${createWebKDownloadIcon()}<div class="c-ripple"></div>`;
        downloadButton.setAttribute("type", "button");
        localizeDownloadButton(downloadButton);
        downloadButton.onclick = () => {
          const video = storiesContainer.querySelector("video.media-video");
          const videoSrc =
            video?.src ||
            video?.currentSrc ||
            video?.querySelector("source")?.src;
          if (videoSrc) {
            tmdDownloadVideo(videoSrc);
          } else {
            const imageSrc =
              storiesContainer.querySelector("img.media-photo")?.src;
            if (imageSrc) tmdDownloadImage(imageSrc);
          }
        };
        return downloadButton;
      };

      const storyHeader = storiesContainer.querySelector(
        "[class*='_ViewerStoryHeaderRight']"
      );
      if (storyHeader && !storyHeader.querySelector(".tmd-download")) {
        storyHeader.prepend(createDownloadButton());
      }

      const storyFooter = storiesContainer.querySelector(
        "[class*='_ViewerStoryFooterRight']"
      );
      if (storyFooter && !storyFooter.querySelector(".tmd-download")) {
        storyFooter.prepend(createDownloadButton());
      }
    }

    const mediaContainer = document.querySelector(".media-viewer-whole");
    if (!mediaContainer) return;
    const mediaSlide = getViewerSlide(mediaContainer);
    const mediaButtons = mediaContainer.querySelector(
      ".media-viewer-topbar .media-viewer-buttons"
    );
    if (!mediaSlide || !mediaButtons) return;

    for (const button of getWebKDownloadButtons(mediaButtons)) {
      if (!button.disabled && button.getAttribute("aria-disabled") !== "true") {
        button.classList.remove("hide");
      }
    }

    const nativeDownloadButtons = getWebKDownloadButtons(mediaButtons).filter(isUsableDownloadButton);
    if (nativeDownloadButtons.length > 0) {
      mediaButtons.querySelectorAll("button.tmd-download").forEach((button) => {
        button.remove();
      });
    }
    const hasDownloadButton =
      nativeDownloadButtons.length > 0 ||
      mediaButtons.querySelector("button.tmd-download");

    if (mediaSlide.querySelector(".ckin__player")) {

      const controls = mediaSlide.querySelector(
        ".default__controls.ckin__controls"
      );
      if (controls && !controls.querySelector(".tmd-download")) {
        const brControls = controls.querySelector(
          ".bottom-controls .right-controls"
        );
        const downloadButton = document.createElement("button");
        downloadButton.className =
          "btn-icon default__button tgico-download tmd-download";
        downloadButton.innerHTML = createWebKDownloadIcon();
        downloadButton.setAttribute("type", "button");
        localizeDownloadButton(downloadButton);
        downloadButton.onclick = downloadCurrentWebKMedia;
        brControls?.prepend(downloadButton);
      }
    } else if (
      mediaSlide.querySelector("video") &&
      !hasDownloadButton
    ) {
      const downloadButton = document.createElement("button");
      downloadButton.className = "btn-icon tgico-download tmd-download";
      downloadButton.innerHTML = createWebKDownloadIcon(true);
      downloadButton.setAttribute("type", "button");
      localizeDownloadButton(downloadButton);
      downloadButton.onclick = downloadCurrentWebKMedia;
      mediaButtons.prepend(downloadButton);
    } else if (!hasDownloadButton) {
      if (
        !mediaSlide.querySelector("img.thumbnail") ||
        !mediaSlide.querySelector("img.thumbnail").src
      ) {
        return;
      }
      const downloadButton = document.createElement("button");
      downloadButton.className = "btn-icon tgico-download tmd-download";
      downloadButton.innerHTML = createWebKDownloadIcon(true);
      downloadButton.setAttribute("type", "button");
      localizeDownloadButton(downloadButton);
      downloadButton.onclick = downloadCurrentWebKMedia;
      mediaButtons.prepend(downloadButton);
    }
  };

  const panel = document.createElement("section");
  panel.id = "tmd-panel";
  panel.dir = "ltr";
  panel.hidden = true;
  panel.innerHTML = `
    <header class="tmd-header">
      <strong class="tmd-title"></strong>
      <span class="tmd-badge" hidden></span>
      <span class="tmd-spacer"></span>
      <button class="tmd-round tmd-clear" type="button" hidden>${icon("broom")}</button>
      <button class="tmd-round tmd-language" type="button" aria-expanded="false" aria-controls="tmd-settings">${icon("tune")}</button>
      <button class="tmd-round tmd-collapse" type="button" aria-expanded="true" aria-controls="tmd-body">${icon("chevron")}</button>
    </header>
    <div id="tmd-body" class="tmd-body"><div class="tmd-clip">
      <div id="tmd-settings" class="tmd-settings" inert><div class="tmd-clip">
        <div class="tmd-segments" role="group"></div>
        <div class="tmd-folder">${icon("folder")}<span class="tmd-folder-name"></span><button type="button" class="tmd-folder-reset" hidden></button><button type="button" class="tmd-folder-pick"></button></div>
        <div class="tmd-option"><span class="tmd-option-name" id="tmd-keep-name"></span><button type="button" class="tmd-switch" role="switch" aria-checked="false" aria-labelledby="tmd-keep-name"></button></div>
      </div></div>
      <div class="tmd-list"></div>
      <p class="tmd-empty" hidden></p>
    </div></div>`;
  const segments = panel.querySelector(".tmd-segments");
  const settings = panel.querySelector("#tmd-settings");
  const settingsToggle = panel.querySelector(".tmd-language");
  const clearButton = panel.querySelector(".tmd-clear");
  clearButton.onclick = (event) => {
    event.stopPropagation();
    for (const task of [...downloadTasks.values()]) {
      if (task.finished) dismissTask(task);
    }
  };
  const refreshFolderRow = () => {
    const row = panel.querySelector(".tmd-folder");
    const active = Boolean(saveFolder);
    row.hidden = !canUseFolder();
    const name = row.querySelector(".tmd-folder-name");
    name.textContent = active ? saveFolder.name : t("folderNone");
    name.title = name.textContent;
    row.querySelector(".tmd-folder-pick").textContent = t(active ? "folderChange" : "folderPick");
    const reset = row.querySelector(".tmd-folder-reset");
    reset.hidden = !active;
    reset.textContent = t("folderReset");
  };
  panel.querySelector(".tmd-folder-pick").onclick = () => {
    pickFolder().catch(() => {});
  };
  panel.querySelector(".tmd-folder-reset").onclick = () => {
    forgetFolder();
    panel.querySelector(".tmd-folder-pick").focus({ preventScroll: true });
  };
  const keepSwitch = panel.querySelector(".tmd-switch");
  let menuCommand = null;
  const refreshKeepPanel = () => {
    panel.querySelector(".tmd-option-name").textContent = t("keepPanel");
    keepSwitch.setAttribute("aria-checked", String(keepPanel));
    if (typeof GM_registerMenuCommand !== "function" || !isTopPage()) return;
    if (menuCommand !== null && typeof GM_unregisterMenuCommand === "function") GM_unregisterMenuCommand(menuCommand);
    menuCommand = GM_registerMenuCommand(t(keepPanel ? "keepPanelMenuOn" : "keepPanelMenuOff"), () => setKeepPanel(!keepPanel));
  };
  const applyKeepPanel = (value) => {
    keepPanel = value;
    refreshKeepPanel();
    if (keepPanel) setCollapsed(false);
    updateTaskPanel();
  };
  const setKeepPanel = (value) => {
    try {
      if (typeof GM_setValue === "function") GM_setValue(KEEP_PANEL_STORAGE_KEY, value);
      else localStorage.setItem(KEEP_PANEL_STORAGE_KEY, value ? "1" : "0");
    } catch {
      logger.info("Preferência do painel não foi salva");
    }
    applyKeepPanel(value);
  };
  keepSwitch.onclick = () => setKeepPanel(!keepPanel);
  if (typeof GM_addValueChangeListener === "function") {
    GM_addValueChangeListener(KEEP_PANEL_STORAGE_KEY, (name, previous, value, remote) => {
      if (remote) applyKeepPanel(value === true);
    });
  } else {
    window.addEventListener("storage", event => {
      if (event.key === KEEP_PANEL_STORAGE_KEY || event.key === null) applyKeepPanel(readKeepPanel());
    });
  }
  let preview = null;
  const closePreview = () => {
    if (!preview) return;
    const { overlay, url } = preview;
    preview = null;
    overlay.remove();
    URL.revokeObjectURL(url);
  };
  const showPreview = (file, kind) => {
    const prefix = file.type.split("/")[0];
    const type = ["image", "video", "audio"].includes(prefix) ? prefix : kind;
    if (!type) return;
    closePreview();
    const url = URL.createObjectURL(file);
    const overlay = document.createElement("div");
    overlay.id = "tmd-preview";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", file.name);
    overlay.innerHTML = `
      <header class="tmd-preview-bar">
        <span class="tmd-preview-name" dir="auto"></span>
        <button type="button" class="tmd-preview-close">${icon("close")}</button>
      </header>
      <div class="tmd-preview-stage"></div>`;
    overlay.querySelector(".tmd-preview-name").textContent = file.name;
    const close = overlay.querySelector(".tmd-preview-close");
    close.title = t("close");
    close.setAttribute("aria-label", t("close"));
    const media = document.createElement(type === "image" ? "img" : type);
    if (type === "image") media.alt = file.name;
    else {
      media.controls = true;
      media.autoplay = true;
    }
    media.src = url;
    const stage = overlay.querySelector(".tmd-preview-stage");
    stage.appendChild(media);
    overlay.onclick = (event) => {
      event.stopPropagation();
      if (event.target === overlay || event.target === stage || close.contains(event.target)) closePreview();
    };
    preview = { overlay, url };
    document.body.appendChild(overlay);
    close.focus();
  };
  window.addEventListener("keydown", (event) => {
    if (!preview) return;
    event.stopImmediatePropagation();
    if (event.key === "Escape") {
      event.preventDefault();
      closePreview();
    }
  }, true);
  const openFile = async (task) => {
    try {
      const file = task.file ? await task.file.getFile() :
        new File([task.blob], task.fileName, { type: task.blob.type });
      showPreview(file, task.kind);
      task.notice = "";
    } catch (error) {
      task.notice = error.name === "NotFoundError" ? "missingFile" : "noAccess";
    }
    renderTask(task);
  };
  const showNotice = (task, key, params) => {
    task.notice = key;
    task.noticeParams = params;
    renderTask(task);
    clearTimeout(task.noticeTimer);
    task.noticeTimer = setTimeout(() => {
      task.notice = "";
      renderTask(task);
    }, 8000);
  };
  let revealRequests = 0;
  const askFolderHelper = (url) => new Promise((resolve) => {
    const requestId = `${Date.now()}-${++revealRequests}`;
    let timer;
    const finish = (result) => {
      clearTimeout(timer);
      window.removeEventListener("message", listen);
      resolve(result);
    };
    const listen = (event) => {
      const data = event.data;
      if (event.origin !== location.origin || data?.source !== "tmd-helper" || data.requestId !== requestId) return;
      finish(data);
    };
    timer = setTimeout(() => finish({ ok: false }), 3000);
    window.addEventListener("message", listen);
    pageWindow.postMessage({ source: "tmd-page", type: "reveal", requestId, url }, location.origin);
  });
  const revealFile = async (task) => {
    if (task.folder) {
      showNotice(task, "revealFolder", { name: task.folder.name });
    } else if (!hasFolderHelper() || !task.downloadUrl) {
      showNotice(task, "revealShortcut");
    } else {
      const result = await askFolderHelper(task.downloadUrl);
      if (!result.ok) showNotice(task, result.reason === "missing" ? "missingFile" : "revealFailed");
    }
  };
  const setSettingsOpen = (open) => {
    const returnFocus = !open && settings.contains(document.activeElement);
    settings.classList.toggle("tmd-open", open);
    settings.inert = !open;
    settingsToggle.setAttribute("aria-expanded", String(open));
    if (open) {
      refreshFolderRow();
      setCollapsed(false);
      segments.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    } else {
      updateTaskPanel();
      if (returnFocus && !panel.hidden) settingsToggle.focus();
    }
  };
  settingsToggle.onclick = () => setSettingsOpen(!settings.classList.contains("tmd-open"));
  panel.addEventListener("keydown", event => {
    if (event.key === "Escape" && settings.classList.contains("tmd-open")) {
      event.preventDefault();
      event.stopPropagation();
      setSettingsOpen(false);
    }
  });
  document.addEventListener("click", event => {
    if (settings.classList.contains("tmd-open") && !settings.contains(event.target) && !settingsToggle.contains(event.target)) {
      setSettingsOpen(false);
    }
  });
  const refreshLanguage = () => {
    uiLanguage = resolveLanguage();
    integerFormat = new Intl.NumberFormat(uiLanguage, { maximumFractionDigits: 0 });
    decimalFormat = new Intl.NumberFormat(uiLanguage, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    panel.lang = uiLanguage;
    panel.setAttribute("aria-label", t("mediaDownloads"));
    settingsToggle.title = t("settings");
    settingsToggle.setAttribute("aria-label", t("settings"));
    clearButton.title = t("clearDone");
    clearButton.setAttribute("aria-label", t("clearDone"));
    refreshFolderRow();
    refreshKeepPanel();
    segments.setAttribute("aria-label", t("language"));
    segments.querySelector('[data-value="auto"]').textContent = t("automatic");
    for (const option of segments.children) {
      option.setAttribute("aria-pressed", String(option.dataset.value === languagePreference));
    }
    setCollapsed(panel.classList.contains("tmd-collapsed"));
    for (const task of downloadTasks.values()) renderTask(task);
    updateTaskPanel();
    document.querySelectorAll("button.tmd-download, button._tmd_download_button_pinned").forEach(button => {
      localizeDownloadButton(button, button.matches("._tmd_download_button_pinned:disabled"));
    });
  };
  const chooseLanguage = (value) => {
    languagePreference = Object.hasOwn(UI_LANGUAGES, value) ? value : "auto";
    try {
      if (languagePreference === "auto") localStorage.removeItem(LANGUAGE_STORAGE_KEY);
      else localStorage.setItem(LANGUAGE_STORAGE_KEY, languagePreference);
    } catch {
      logger.info("localStorage indisponível");
    }
    refreshLanguage();
  };
  for (const [value, label] of [["auto", ""], ...Object.entries(UI_LANGUAGES)]) {
    const option = document.createElement("button");
    option.type = "button";
    option.dataset.value = value;
    option.textContent = label;
    if (value !== "auto") option.lang = value;
    option.onclick = () => chooseLanguage(value);
    segments.appendChild(option);
  }
  window.addEventListener("languagechange", () => {
    if (languagePreference === "auto") refreshLanguage();
  });
  window.addEventListener("storage", event => {
    if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) {
      languagePreference = readLanguagePreference();
      refreshLanguage();
    }
  });
  panel.querySelector(".tmd-collapse").onclick = () => setCollapsed(!panel.classList.contains("tmd-collapsed"));
  const saveSeenVersion = () => {
    try {
      if (typeof GM_setValue === "function") GM_setValue(VERSION_STORAGE_KEY, scriptVersion);
      else localStorage.setItem(VERSION_STORAGE_KEY, scriptVersion);
    } catch {
      logger.info("Versão não foi salva");
    }
  };
  const showUpdateNotice = (previous) => {
    const notice = document.createElement("div");
    notice.id = "tmd-update";
    notice.lang = uiLanguage;
    notice.dir = "ltr";
    notice.setAttribute("role", "status");
    notice.innerHTML = `
      <span class="tmd-update-mark">${icon("check")}</span>
      <div class="tmd-update-text"><strong></strong><span></span></div>
      <button type="button" class="tmd-update-close">${icon("close")}</button>
      <span class="tmd-update-time" aria-hidden="true"></span>`;
    notice.querySelector("strong").textContent = t("updateTitle");
    notice.querySelector(".tmd-update-text span").textContent =
      t(previous ? "updateFrom" : "updateTo", { from: previous, to: scriptVersion });
    const close = notice.querySelector(".tmd-update-close");
    close.title = t("close");
    close.setAttribute("aria-label", t("close"));
    document.body.appendChild(notice);
    const timer = notice.querySelector(".tmd-update-time").animate(
      [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }],
      { duration: UPDATE_NOTICE_MS, fill: "forwards" }
    );
    const dismiss = () => {
      timer.onfinish = null;
      timer.pause();
      notice.classList.add("tmd-update-leaving");
      setTimeout(() => notice.remove(), 220);
    };
    timer.onfinish = dismiss;
    notice.onpointerenter = () => timer.pause();
    notice.onpointerleave = () => timer.play();
    close.onclick = (event) => {
      event.stopPropagation();
      dismiss();
    };
  };
  const announceUpdate = async () => {
    if (!scriptVersion || !isTopPage()) return;
    const existed = await usedBefore;
    const show = () => {
      if (document.hidden) return;
      document.removeEventListener("visibilitychange", show);
      const previous = readSeenVersion();
      if (previous === scriptVersion) return;
      saveSeenVersion();
      if (previous || existed) showUpdateNotice(previous);
    };
    document.addEventListener("visibilitychange", show);
    show();
  };
  const style = document.createElement("style");
  style.textContent = `
    #tmd-panel, #tmd-update {
      --tmd-fallback-surface: #ffffff; --tmd-fallback-text: #000000; --tmd-fallback-muted: #707579; --tmd-fallback-accent: #3390ec;
      --tmd-rim: rgba(255, 255, 255, .7);
      --tmd-surface: var(--surface-color, var(--color-background, var(--tmd-fallback-surface)));
      --tmd-text: var(--primary-text-color, var(--color-text, var(--tmd-fallback-text)));
      --tmd-muted: var(--secondary-text-color, var(--color-text-secondary, var(--tmd-fallback-muted)));
      --tmd-accent: var(--primary-color, var(--color-primary, var(--tmd-fallback-accent)));
      --tmd-danger: var(--danger-color, var(--color-error, #e53935));
      --tmd-success: var(--green-color, var(--color-green, #00c73e));
      --tmd-hover: color-mix(in srgb, var(--tmd-muted) 12%, transparent);
      --tmd-ease: cubic-bezier(.32, .72, 0, 1);
    }
    #tmd-panel {
      box-sizing: border-box; position: fixed; z-index: 2147483646;
      right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom));
      width: min(360px, calc(100vw - 32px)); padding: 6px; overflow: hidden; text-align: start;
      color: var(--tmd-text); background: color-mix(in srgb, var(--tmd-surface) 78%, transparent);
      -webkit-backdrop-filter: blur(30px) saturate(180%); backdrop-filter: blur(30px) saturate(180%);
      border-radius: 24px;
      box-shadow: inset 0 1px 0 var(--tmd-rim), 0 10px 40px -8px rgba(0, 0, 0, .3), 0 0 0 1px rgba(0, 0, 0, .05);
      font: 400 14px/1.35 var(--font-regular, "Roboto", -apple-system, "Segoe UI", system-ui, sans-serif);
      transform-origin: bottom right; animation: tmd-in .35s var(--tmd-ease);
      transition: width .3s var(--tmd-ease), opacity .2s, transform .2s var(--tmd-ease);
    }
    html.night :is(#tmd-panel, #tmd-update), html.theme-dark :is(#tmd-panel, #tmd-update) {
      --tmd-fallback-surface: #212121; --tmd-fallback-text: #ffffff; --tmd-fallback-muted: #aaaaaa; --tmd-fallback-accent: #8774e1;
      --tmd-rim: rgba(255, 255, 255, .1);
    }
    html.no-backdrop #tmd-panel, body.no-glass-effect #tmd-panel { background: var(--tmd-surface); -webkit-backdrop-filter: none; backdrop-filter: none; }
    #tmd-panel[hidden], #tmd-panel [hidden] { display: none !important; }
    #tmd-panel * { box-sizing: border-box; }
    #tmd-panel p { margin: 0; }
    #tmd-panel button { appearance: none; border: 0; margin: 0; padding: 0; background: transparent; color: inherit; font: inherit; cursor: pointer; }
    #tmd-panel button:focus-visible, #tmd-panel .tmd-row:focus-visible { outline: 2px solid var(--tmd-accent); outline-offset: -2px; }
    #tmd-panel .tmd-header { display: flex; align-items: center; gap: 4px; padding: 2px 2px 2px 12px; }
    #tmd-panel .tmd-title { font-size: 16px; font-weight: 500; margin-right: 4px; }
    #tmd-panel .tmd-badge { display: inline-flex; align-items: center; justify-content: center; min-width: 22px; height: 22px; padding: 0 7px; border-radius: 11px; background: var(--tmd-accent); color: #fff; font-size: 12px; font-weight: 500; animation: tmd-pop .3s var(--tmd-ease); }
    #tmd-panel .tmd-round { display: inline-flex; flex: 0 0 auto; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 50%; color: var(--tmd-muted); transition: background-color .2s, transform .2s var(--tmd-ease); }
    #tmd-panel .tmd-round:hover, #tmd-panel .tmd-round[aria-controls="tmd-settings"][aria-expanded="true"] { background: var(--tmd-hover); }
    #tmd-panel .tmd-round:active { transform: scale(.9); }
    #tmd-panel .tmd-round .tmd-icon { width: 20px; height: 20px; }
    #tmd-panel .tmd-spacer { flex: 1; }
    #tmd-panel .tmd-folder { display: flex; align-items: center; gap: 10px; margin: 0 4px 6px; padding: 4px 4px 4px 12px; border-radius: 19px; background: var(--tmd-hover); }
    #tmd-panel .tmd-folder .tmd-icon { flex: 0 0 auto; width: 18px; height: 18px; color: var(--tmd-muted); }
    #tmd-panel .tmd-folder-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; }
    #tmd-panel .tmd-folder-pick, #tmd-panel .tmd-folder-reset { flex: 0 0 auto; height: 30px; padding: 0 10px; border-radius: 15px; font-size: 13px; font-weight: 500; color: var(--tmd-accent); }
    #tmd-panel .tmd-folder-reset { color: var(--tmd-muted); margin-right: -6px; }
    #tmd-panel .tmd-folder-pick:hover, #tmd-panel .tmd-folder-reset:hover { background: var(--tmd-surface); }
    #tmd-panel .tmd-openable { cursor: pointer; }
    #tmd-panel .tmd-reveal { width: 32px; height: 32px; margin-right: -8px; }
    #tmd-panel .tmd-collapse .tmd-icon { transition: transform .3s var(--tmd-ease); }
    #tmd-panel.tmd-collapsed { width: 240px; }
    #tmd-panel.tmd-collapsed .tmd-collapse .tmd-icon { transform: rotate(180deg); }
    #tmd-panel .tmd-body, #tmd-panel .tmd-settings { display: grid; grid-template-columns: minmax(0, 1fr); transition: grid-template-rows .3s var(--tmd-ease), opacity .2s; }
    #tmd-panel .tmd-body { grid-template-rows: 1fr; }
    #tmd-panel.tmd-collapsed .tmd-body { grid-template-rows: 0fr; opacity: 0; }
    #tmd-panel .tmd-settings { grid-template-rows: 0fr; opacity: 0; }
    #tmd-panel .tmd-settings.tmd-open { grid-template-rows: 1fr; opacity: 1; }
    #tmd-panel .tmd-clip { min-height: 0; overflow: hidden; }
    #tmd-panel .tmd-segments { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 2px; margin: 6px 4px; padding: 3px; border-radius: 19px; background: var(--tmd-hover); }
    #tmd-panel .tmd-segments button { height: 32px; border-radius: 16px; font-size: 13px; font-weight: 500; color: var(--tmd-muted); transition: background-color .25s, color .25s, box-shadow .25s; }
    #tmd-panel .tmd-segments button[aria-pressed="true"] { background: var(--tmd-surface); color: var(--tmd-accent); box-shadow: 0 1px 5px rgba(0, 0, 0, .16); }
    #tmd-panel .tmd-list { max-height: min(420px, calc(100vh - 180px)); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
    #tmd-panel .tmd-row { position: relative; display: flex; align-items: center; gap: 12px; padding: 8px; border-radius: 18px; animation: tmd-row-in .3s var(--tmd-ease); transition: background-color .2s, opacity .2s, transform .2s var(--tmd-ease); }
    #tmd-panel .tmd-row:hover { background: var(--tmd-hover); }
    #tmd-panel .tmd-leaving { opacity: 0; transform: translateX(32px); }
    #tmd-panel .tmd-media { position: relative; flex: 0 0 48px; width: 48px; height: 48px; }
    #tmd-panel .tmd-action { display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 50%; background: var(--tmd-accent); color: #fff; transition: background-color .25s, transform .2s var(--tmd-ease); }
    #tmd-panel .tmd-action:disabled { cursor: default; }
    #tmd-panel .tmd-action:not(:disabled):active { transform: scale(.9); }
    #tmd-panel .tmd-action .tmd-icon { position: absolute; width: 22px; height: 22px; opacity: 0; transform: scale(.4) rotate(-45deg); transition: opacity .2s, transform .25s var(--tmd-ease); }
    #tmd-panel [data-state="preparing"] .tmd-action .tmd-icon-close, #tmd-panel [data-state="queued"] .tmd-action .tmd-icon-close,
    #tmd-panel [data-state="downloading"] .tmd-action .tmd-icon-close, #tmd-panel [data-state="saving"] .tmd-action .tmd-icon-down,
    #tmd-panel [data-state="completed"] .tmd-action .tmd-icon-check, #tmd-panel [data-state="handedOff"] .tmd-action .tmd-icon-check,
    #tmd-panel [data-state="failed"] .tmd-action .tmd-icon-retry, #tmd-panel [data-state="cancelled"] .tmd-action .tmd-icon-retry { opacity: 1; transform: none; }
    #tmd-panel .tmd-openable .tmd-action .tmd-icon-check { opacity: 0; transform: scale(.4); }
    #tmd-panel .tmd-openable:not([data-kind="image"]) .tmd-action .tmd-icon-play,
    #tmd-panel .tmd-openable[data-kind="image"] .tmd-action .tmd-icon-eye { opacity: 1; transform: none; }
    #tmd-panel [data-state="completed"] .tmd-action, #tmd-panel [data-state="handedOff"] .tmd-action { background: var(--tmd-success); }
    #tmd-panel [data-state="failed"] .tmd-action { background: var(--tmd-danger); }
    #tmd-panel [data-state="cancelled"] .tmd-action { background: var(--tmd-muted); }
    #tmd-panel .tmd-ring { position: absolute; top: 0; left: 0; width: 48px; height: 48px; pointer-events: none; transform: rotate(-90deg); transition: opacity .2s; }
    #tmd-panel .tmd-ring circle { fill: none; stroke: #fff; stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 131.95; transition: stroke-dashoffset .25s linear; }
    #tmd-panel [data-state="completed"] .tmd-ring, #tmd-panel [data-state="handedOff"] .tmd-ring,
    #tmd-panel [data-state="failed"] .tmd-ring, #tmd-panel [data-state="cancelled"] .tmd-ring { opacity: 0; }
    #tmd-panel .tmd-spinning .tmd-ring { animation: tmd-spin 1.1s linear infinite; }
    #tmd-panel .tmd-info { flex: 1; min-width: 0; }
    #tmd-panel .tmd-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
    #tmd-panel .tmd-meta { margin-top: 2px; color: var(--tmd-muted); font-size: 13px; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
    #tmd-panel [data-state="failed"] .tmd-meta { color: var(--tmd-danger); }
    #tmd-panel .tmd-dismiss { width: 32px; height: 32px; }
    #tmd-panel .tmd-state { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    #tmd-panel .tmd-option { display: flex; align-items: center; gap: 10px; margin: 0 4px 6px; padding: 7px 8px 7px 12px; border-radius: 19px; background: var(--tmd-hover); }
    #tmd-panel .tmd-option-name { flex: 1; min-width: 0; font-size: 13px; }
    #tmd-panel .tmd-switch { position: relative; flex: 0 0 auto; width: 40px; height: 24px; margin: 0; padding: 0; border: 0; border-radius: 12px; background: color-mix(in srgb, var(--tmd-muted) 45%, transparent); cursor: pointer; transition: background .2s; }
    #tmd-panel .tmd-switch::after { content: ""; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .3); transition: transform .2s var(--tmd-ease); }
    #tmd-panel .tmd-switch[aria-checked="true"] { background: var(--tmd-accent); }
    #tmd-panel .tmd-switch[aria-checked="true"]::after { transform: translateX(16px); }
    #tmd-panel .tmd-empty { margin: 0; padding: 10px 12px 14px; text-align: center; color: var(--tmd-muted); font-size: 13px; }
    #tmd-panel.tmd-pinned { bottom: max(84px, env(safe-area-inset-bottom)); }
    #tmd-panel.tmd-closing { opacity: 0; transform: translateY(12px) scale(.96); pointer-events: none; }
    #tmd-preview { position: fixed; inset: 0; z-index: 2147483647; display: flex; flex-direction: column; background: rgba(0, 0, 0, .92); color: #fff; font: 400 14px/1.35 var(--font-regular, "Roboto", -apple-system, "Segoe UI", system-ui, sans-serif); animation: tmd-fade .2s; }
    #tmd-preview .tmd-preview-bar { display: flex; align-items: center; gap: 12px; padding: 12px 16px; }
    #tmd-preview .tmd-preview-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
    #tmd-preview .tmd-preview-close { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: inherit; cursor: pointer; }
    #tmd-preview .tmd-preview-close:hover { background: rgba(255, 255, 255, .12); }
    #tmd-preview .tmd-icon { width: 22px; height: 22px; }
    #tmd-preview .tmd-preview-stage { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 0 16px 16px; }
    #tmd-preview img, #tmd-preview video { width: auto; height: auto; max-width: 100%; max-height: 100%; margin: 0; border-radius: 12px; }
    #tmd-preview audio { width: min(480px, 100%); }
    #tmd-update {
      box-sizing: border-box; position: fixed; z-index: 2147483646;
      top: max(68px, env(safe-area-inset-top)); right: max(16px, env(safe-area-inset-right));
      display: flex; align-items: center; gap: 12px; width: max-content; max-width: calc(100vw - 32px);
      padding: 10px 8px 13px 10px; overflow: hidden; text-align: start;
      color: var(--tmd-text); background: var(--tmd-surface); border-radius: 18px;
      box-shadow: inset 0 1px 0 var(--tmd-rim), 0 10px 40px -8px rgba(0, 0, 0, .3), 0 0 0 1px rgba(0, 0, 0, .05);
      font: 400 14px/1.35 var(--font-regular, "Roboto", -apple-system, "Segoe UI", system-ui, sans-serif);
      animation: tmd-update-in .35s var(--tmd-ease); transition: opacity .2s, transform .2s var(--tmd-ease);
    }
    #tmd-update * { box-sizing: border-box; }
    #tmd-update.tmd-update-leaving { opacity: 0; transform: translateY(-10px); pointer-events: none; }
    #tmd-update .tmd-update-mark { display: flex; flex: 0 0 auto; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 50%; background: var(--tmd-success); color: #fff; }
    #tmd-update .tmd-icon { width: 18px; height: 18px; }
    #tmd-update .tmd-update-text { display: grid; min-width: 0; }
    #tmd-update strong { font-size: 14px; font-weight: 500; }
    #tmd-update .tmd-update-text span { color: var(--tmd-muted); font-size: 13px; }
    #tmd-update .tmd-update-close { appearance: none; display: inline-flex; flex: 0 0 auto; align-items: center; justify-content: center; width: 32px; height: 32px; margin: 0; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--tmd-muted); cursor: pointer; }
    #tmd-update .tmd-update-close:hover { background: var(--tmd-hover); }
    #tmd-update .tmd-update-close:focus-visible { outline: 2px solid var(--tmd-accent); outline-offset: -2px; }
    #tmd-update .tmd-update-time { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: var(--tmd-accent); transform-origin: left; }
    @keyframes tmd-update-in { from { opacity: 0; transform: translateY(-12px); } }
    @keyframes tmd-fade { from { opacity: 0; } }
    @keyframes tmd-in { from { opacity: 0; transform: translateY(20px) scale(.94); } }
    @keyframes tmd-row-in { from { opacity: 0; transform: translateY(10px); } }
    @keyframes tmd-pop { from { transform: scale(.4); } }
    @keyframes tmd-spin { from { transform: rotate(-90deg); } to { transform: rotate(270deg); } }
    @media (prefers-reduced-motion: reduce) {
      #tmd-panel, #tmd-panel *, #tmd-update { animation: none !important; transition: none !important; }
      #tmd-update .tmd-update-time { visibility: hidden; }
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(panel);
  refreshLanguage();
  folderReady.then(refreshFolderRow);
  announceUpdate();

  const isWebK = location.hostname === "webk.telegram.org" || location.pathname.startsWith("/k/");
  const isWebA = location.hostname === "webz.telegram.org" || location.pathname.startsWith("/a/");
  const refreshApp = isWebK ? refreshWebK : isWebA ? refreshWebA : null;
  if (refreshApp) {
    const roots = isWebK
      ? ".media-viewer-whole, #stories-viewer, .pinned-audio, audio-element"
      : "#MediaViewer, #StoryViewer, button.toggle-play";
    let pending;
    const scheduleRefresh = () => {
      if (pending) return;
      pending = setTimeout(() => {
        pending = null;
        refreshApp();
      }, 100);
    };
    const observer = new MutationObserver((records) => {
      if (records.some((record) => {
        const target = record.target instanceof Element ? record.target : record.target.parentElement;
        if (target?.closest("#tmd-panel, .tmd-download, ._tmd_download_button_pinned")) return false;
        return target?.closest(roots) || Array.from(record.addedNodes).some((node) =>
          node instanceof Element && (node.matches(roots) || node.querySelector(roots))
        );
      })) scheduleRefresh();
    });
    observer.observe(document.body, {
      childList: true, subtree: true, attributes: true,
      attributeFilter: ["class", "src", "data-mid", "data-peer-id", "disabled", "aria-disabled", "hidden"],
    });
    setInterval(() => { if (!document.hidden) refreshApp(); }, REFRESH_DELAY);
    document.addEventListener("visibilitychange", scheduleRefresh);
    if (isWebA) watchWebAPlayback(scheduleRefresh);
    refreshApp();
  }

  logger.info("Pronto");
})();
