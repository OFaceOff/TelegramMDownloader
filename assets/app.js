(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const memory = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} },
  };

  const UI = {
    pt: {
      pageTitle: "TelegramMDownloader: do chat direto para a sua pasta",
      siteLanguage: "Idioma do site", themeDark: "Usar tema escuro", themeLight: "Usar tema claro", demoLabel: "Demonstração interativa", panelLabel: "Painel de downloads", browserLabel: "Seu navegador",
      openPhoto: "Abrir a foto", openVideo: "Abrir o vídeo", playVoice: "Tocar a mensagem de voz", download: "Baixar", close: "Fechar",
      downloads: "Downloads", hide: "Recolher", show: "Expandir", dismiss: "Remover download", cancel: "Cancelar", retry: "Tentar de novo",
      settings: "Ajustes", clearDone: "Limpar da lista o que já foi baixado", auto: "Auto", progressOf: "{done} de {total}",
      clickToOpen: "Clique para abrir", showFolder: "Mostrar na pasta", folderNone: "Salvando em Downloads",
      folderPick: "Escolher pasta", folderChange: "Trocar", folderReset: "Usar Downloads", preparing: "Preparando",
      completed: "Concluído", handedOff: "Enviado ao navegador", cancelled: "Cancelado", openFile: "Abrir {name}",
      play: "Reproduzir", pause: "Pausar", photoName: "foto", voiceName: "voz",
      pickerTitle: "Escolha a pasta de downloads", pickerSelect: "Selecionar pasta", pickerCancel: "Cancelar",
      explorerTitle: "Explorador de Arquivos", explorerEmpty: "Esta pasta está vazia",
      keepPanel: "Manter painel aberto", emptyList: "Nenhum download na lista",
      copy: "Copiar", copied: "Copiado", copyFail: "Selecione e copie",
    },
    en: {
      pageTitle: "TelegramMDownloader: from the chat to your folder",
      siteLanguage: "Site language", themeDark: "Use dark theme", themeLight: "Use light theme", demoLabel: "Interactive demo", panelLabel: "Download panel", browserLabel: "Your browser",
      openPhoto: "Open the photo", openVideo: "Open the video", playVoice: "Play the voice message", download: "Download", close: "Close",
      downloads: "Downloads", hide: "Collapse", show: "Expand", dismiss: "Dismiss download", cancel: "Cancel", retry: "Retry",
      settings: "Settings", clearDone: "Clear finished downloads from the list", auto: "Auto", progressOf: "{done} of {total}",
      clickToOpen: "Click to open", showFolder: "Show in folder", folderNone: "Saving to Downloads",
      folderPick: "Choose folder", folderChange: "Change", folderReset: "Use Downloads", preparing: "Preparing",
      completed: "Completed", handedOff: "Sent to browser", cancelled: "Cancelled", openFile: "Open {name}",
      play: "Play", pause: "Pause", photoName: "photo", voiceName: "voice",
      pickerTitle: "Choose the download folder", pickerSelect: "Select folder", pickerCancel: "Cancel",
      explorerTitle: "File Explorer", explorerEmpty: "This folder is empty",
      keepPanel: "Keep panel open", emptyList: "No downloads in the list",
      copy: "Copy", copied: "Copied", copyFail: "Select and copy",
    },
  };

  const language = document.documentElement.lang.toLowerCase().startsWith("en") ? "en" : "pt";
  const fill = (text, params = {}) => text.replace(/\{(\w+)\}/g, (match, name) => params[name] ?? match);
  const panelLanguage = () => state.panelLanguage === "auto" ? language : state.panelLanguage;
  const say = (key, params) => fill(UI[panelLanguage()][key], params);

  const ICONS = {
    down: '<path d="M12 5v13M6.5 12.5 12 18l5.5-5.5"/>',
    play: '<path d="M8.5 6v12l10-6Z" fill="currentColor"/>',
    pause: '<path d="M8 5h3v14H8zM14 5h3v14h-3z" fill="currentColor"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    folder: '<path d="M3 7.5a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    broom: '<path d="m20 4-7 7M10.5 8.5l5 5M10.5 8.5C9 11 6.5 12.5 3.5 13l7.5 7.5c2.5-1.5 4.5-4 4.5-7M7 16.5l2-2"/>',
    tune: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/>',
    close: '<path d="M7 7l10 10M17 7 7 17"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    retry: '<path d="M18.5 9A7 7 0 1 0 19 13M19 4.5V9h-4.5"/>',
    chevron: '<path d="m6 9.5 6 6 6-6"/>',
  };
  const icon = (name) =>
    `<svg class="tmd-icon tmd-icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

  const seeded = (seed) => () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const oval = (g, x, y, rx, ry) => {
    g.beginPath();
    g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
  };
  const drawSunrise = (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#37439a");
    sky.addColorStop(.55, "#ff8a5c");
    sky.addColorStop(.82, "#ffd27a");
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);
    const sunX = w * .64;
    const sunY = h * .52;
    const glow = g.createRadialGradient(sunX, sunY, 0, sunX, sunY, h * .65);
    glow.addColorStop(0, "rgba(255,246,200,.85)");
    glow.addColorStop(1, "rgba(255,246,200,0)");
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#fff4c8";
    oval(g, sunX, sunY, h * .13, h * .13);
    g.fillStyle = "rgba(255,218,196,.5)";
    [[.2, .22, .2], [.8, .17, .13], [.42, .34, .11]].forEach(([x, y, r]) => oval(g, w * x, h * y, w * r, h * .025));
    const ridge = (base, height, color, seed) => {
      const next = seeded(seed);
      g.fillStyle = color;
      g.beginPath();
      g.moveTo(0, h);
      for (let i = 0; i <= 9; i++) g.lineTo(w * i / 9, h * (base - next() * height));
      g.lineTo(w, h);
      g.fill();
    };
    ridge(.76, .25, "#8a5a96", 911);
    ridge(.87, .2, "#533a76", 4027);
    ridge(.99, .2, "#261d49", 1205);
    g.strokeStyle = "#2b2050";
    g.lineWidth = Math.max(1, h * .008);
    g.lineCap = "round";
    [[.22, .4, 1], [.29, .35, .75], [.34, .43, .6]].forEach(([x, y, s]) => {
      const size = h * .035 * s;
      g.beginPath();
      g.moveTo(w * x - size, h * y);
      g.quadraticCurveTo(w * x - size / 2, h * y - size * .7, w * x, h * y);
      g.quadraticCurveTo(w * x + size / 2, h * y - size * .7, w * x + size, h * y);
      g.stroke();
    });
  };
  const drawRiver = (g, w, h, time) => {
    const sky = g.createLinearGradient(0, 0, 0, h * .6);
    sky.addColorStop(0, "#9fdcff");
    sky.addColorStop(1, "#f4fbff");
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#ffffff";
    [[.16, .17, 1], [.72, .12, .8]].forEach(([x, y, s]) => {
      const cx = ((x * w + time * 5 * s) % (w * 1.3)) - w * .1;
      oval(g, cx, h * y, w * .08 * s, h * .05 * s);
      oval(g, cx + w * .05 * s, h * y - h * .03 * s, w * .05 * s, h * .06 * s);
    });
    g.fillStyle = "#86c7a8";
    g.beginPath();
    g.moveTo(0, h * .55);
    g.quadraticCurveTo(w * .25, h * .24, w * .52, h * .5);
    g.quadraticCurveTo(w * .76, h * .28, w, h * .46);
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.fill();
    const pines = (base, size, color, seed) => {
      const next = seeded(seed);
      g.fillStyle = color;
      for (let x = -size; x < w + size; x += size * .62) {
        const tall = size * (1.2 + next());
        g.beginPath();
        g.moveTo(x, h * base);
        g.lineTo(x + size / 2, h * base - tall);
        g.lineTo(x + size, h * base);
        g.fill();
      }
      g.fillRect(0, h * base - 1, w, h);
    };
    pines(.57, w * .05, "#2f7f66", 77);
    pines(.65, w * .075, "#175443", 3301);
    const water = g.createLinearGradient(0, h * .62, 0, h);
    water.addColorStop(0, "#8fd8ff");
    water.addColorStop(1, "#1f74c4");
    g.fillStyle = water;
    g.beginPath();
    g.moveTo(w * .4, h * .63);
    g.lineTo(w * .58, h * .63);
    g.bezierCurveTo(w * .7, h * .75, w * .96, h * .85, w * 1.08, h);
    g.lineTo(w * -.08, h);
    g.bezierCurveTo(w * .12, h * .84, w * .44, h * .76, w * .4, h * .63);
    g.fill();
    g.save();
    g.clip();
    g.strokeStyle = "rgba(255,255,255,.75)";
    g.lineCap = "round";
    const next = seeded(515);
    for (let i = 0; i < 26; i++) {
      const depth = next();
      const y = h * (.66 + depth * .33) + Math.sin(time * 2 + i) * h * .006;
      const length = w * (.02 + depth * .08);
      const x = ((next() * w * 1.4 + time * (14 + depth * 46)) % (w * 1.4)) - w * .2;
      g.lineWidth = Math.max(1, h * (.004 + depth * .008));
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + length / 2, y - h * .012, x + length, y);
      g.stroke();
    }
    g.restore();
  };
  const drawWave = (g, w, h, progress, light) => {
    g.clearRect(0, 0, w, h);
    const next = seeded(2024);
    const count = Math.max(12, Math.floor(w / 5));
    for (let i = 0; i < count; i++) {
      const tall = Math.max(3, h * (.15 + next() * .85) * Math.sin(Math.PI * (i + 1) / (count + 1)) ** .4);
      const idle = document.documentElement.dataset.theme === "dark" ? "#45627f" : "#b9cbe4";
      g.fillStyle = i / count < progress ? (light ? "#ffffff" : "#3390ec") : (light ? "rgba(255,255,255,.35)" : idle);
      g.beginPath();
      g.roundRect(i * w / count, (h - tall) / 2, Math.max(2, w / count - 2), tall, 2);
      g.fill();
    }
  };
  const surface = (canvas) => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return null;
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    }
    const g = canvas.getContext("2d");
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { g, w, h };
  };
  const paint = (canvas, kind, { time = 2, progress = 0, light = false } = {}) => {
    const area = surface(canvas);
    if (!area) return;
    if (kind === "image") drawSunrise(area.g, area.w, area.h);
    else if (kind === "video") drawRiver(area.g, area.w, area.h, time);
    else drawWave(area.g, area.w, area.h, progress, light);
  };
  const inView = (element) => {
    const box = element.getBoundingClientRect();
    return box.width > 0 && box.bottom > 0 && box.top < innerHeight;
  };

  const app = $("#demo-app");
  const panel = $("#panel");
  const viewer = $("#viewer");
  const viewerCanvas = $("#viewer-canvas");
  const preview = $("#preview");
  const sheet = $("#sheet");
  const pinned = $("#pinned");
  const ghost = $("#ghost");
  const thumbs = { photo: $('.media[data-media="photo"] canvas'), video: $('.media[data-media="video"] canvas') };
  const wave = $("#voice-wave");

  const stamp = () => {
    const d = new Date();
    const two = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}_${two(d.getHours())}-${two(d.getMinutes())}-${two(d.getSeconds())}`;
  };
  const MEDIA = {
    photo: { kind: "image", size: 290816, time: 1300, name: () => `${say("photoName")}_${stamp()}.jpg` },
    video: { kind: "video", size: 3250586, time: 2400, name: () => (language === "en" ? "river-this-morning.mp4" : "rio-hoje-cedo.mp4") },
    voice: { kind: "audio", size: 49152, time: 900, name: () => `${say("voiceName")}_${stamp()}.ogg` },
  };
  const bytes = (value) => {
    const unit = value >= 1048576 ? "MB" : "KB";
    const amount = unit === "MB" ? value / 1048576 : value / 1024;
    return `${amount.toLocaleString(panelLanguage() === "pt" ? "pt-BR" : "en", { maximumFractionDigits: unit === "MB" ? 1 : 0 })} ${unit}`;
  };

  const state = {
    folder: false, files: [], tasks: [], nextId: 1,
    collapsed: false, settings: false, panelLanguage: "auto", keep: false,
  };
  let viewing = "";
  let pendingFolder = null;
  let voiceStart = 0;
  let previewState = null;
  let coachStep = 1;

  const setStep = (step) => {
    coachStep = step;
    $$("#coach li").forEach((item, index) => {
      item.classList.toggle("done", index < step - 1);
      item.classList.toggle("now", index === step - 1);
      if (index === step - 1) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
  };

  panel.innerHTML = `
    <header class="tmd-header">
      <strong class="tmd-title"></strong>
      <span class="tmd-badge" hidden></span>
      <span class="tmd-spacer"></span>
      <button class="tmd-round tmd-clear" type="button" hidden>${icon("broom")}</button>
      <button class="tmd-round tmd-language" type="button" aria-expanded="false" aria-controls="tmd-settings">${icon("tune")}</button>
      <button class="tmd-round tmd-collapse" type="button" aria-expanded="true">${icon("chevron")}</button>
    </header>
    <div class="tmd-body"><div class="tmd-clip">
      <div id="tmd-settings" class="tmd-settings" inert><div class="tmd-clip">
        <div class="tmd-segments" role="group">
          <button type="button" data-panel="auto"></button>
          <button type="button" data-panel="pt">Português</button>
          <button type="button" data-panel="en">English</button>
        </div>
        <div class="tmd-folder">${icon("folder")}<span class="tmd-folder-name"></span><button type="button" class="tmd-folder-reset" hidden></button><button type="button" class="tmd-folder-pick"></button></div>
        <div class="tmd-option"><span class="tmd-option-name" id="demo-keep-name"></span><button type="button" class="tmd-switch" role="switch" aria-checked="false" aria-labelledby="demo-keep-name"></button></div>
      </div></div>
      <div class="tmd-list"></div>
      <p class="tmd-empty" hidden></p>
    </div></div>`;
  const list = $(".tmd-list", panel);

  const label = (element, text) => {
    element.setAttribute("aria-label", text);
    element.title = text;
  };
  const renderRow = (task) => {
    const row = task.row;
    const openable = task.state === "completed";
    const retryable = task.state === "cancelled";
    row.dataset.state = task.state;
    row.dataset.kind = task.kind;
    row.classList.toggle("tmd-openable", openable);
    row.classList.toggle("tmd-spinning", task.state === "preparing");
    row.tabIndex = openable ? 0 : -1;
    $(".tmd-name", row).textContent = task.name;
    let text = say(task.state === "downloading" ? "progressOf" : task.state,
      { done: bytes(task.size * task.progress), total: bytes(task.size) });
    if (task.state === "completed") text = `${bytes(task.size)} · ${say("clickToOpen")}`;
    $(".tmd-meta", row).textContent = text;
    const action = $(".tmd-action", row);
    action.disabled = task.finished && !openable && !retryable;
    label(action, openable ? say("openFile", { name: task.name }) : say(retryable ? "retry" : task.finished ? task.state : "cancel"));
    $("circle", row).style.strokeDashoffset = 131.95 * (1 - (task.state === "preparing" ? .25 : task.progress));
    const reveal = $(".tmd-reveal", row);
    reveal.hidden = !openable;
    label(reveal, say("showFolder"));
    label($(".tmd-dismiss", row), say("dismiss"));
  };
  const renderPanel = () => {
    panel.hidden = !state.tasks.length && !state.keep && !state.settings;
    $(".tmd-option-name", panel).textContent = say("keepPanel");
    $(".tmd-switch", panel).setAttribute("aria-checked", String(state.keep));
    const empty = $(".tmd-empty", panel);
    empty.hidden = state.tasks.length > 0;
    empty.textContent = say("emptyList");
    panel.classList.toggle("tmd-collapsed", state.collapsed);
    $(".tmd-title", panel).textContent = say("downloads");
    const active = state.tasks.filter((task) => !task.finished).length;
    const badge = $(".tmd-badge", panel);
    badge.hidden = active === 0;
    badge.textContent = active;
    const clear = $(".tmd-clear", panel);
    clear.hidden = !state.tasks.some((task) => task.finished);
    label(clear, say("clearDone"));
    const toggle = $(".tmd-language", panel);
    label(toggle, say("settings"));
    toggle.setAttribute("aria-expanded", String(state.settings));
    const settings = $(".tmd-settings", panel);
    settings.classList.toggle("tmd-open", state.settings);
    settings.inert = !state.settings;
    const collapse = $(".tmd-collapse", panel);
    label(collapse, say(state.collapsed ? "show" : "hide"));
    collapse.setAttribute("aria-expanded", String(!state.collapsed));
    $$("[data-panel]", panel).forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.panel === state.panelLanguage)));
    $('[data-panel="auto"]', panel).textContent = say("auto");
    const folderName = $(".tmd-folder-name", panel);
    folderName.textContent = state.folder ? "Telegram" : say("folderNone");
    folderName.title = folderName.textContent;
    $(".tmd-folder-pick", panel).textContent = say(state.folder ? "folderChange" : "folderPick");
    const reset = $(".tmd-folder-reset", panel);
    reset.hidden = !state.folder;
    reset.textContent = say("folderReset");
    state.tasks.forEach(renderRow);
    makeRoom();
  };
  const makeRoom = () => {
    const narrow = app.clientWidth < 720 && !panel.hidden;
    $(".messages").style.paddingBottom = narrow ? `${panel.offsetHeight + 24}px` : "";
  };

  const finish = (task, result) => {
    task.finished = true;
    task.state = result;
    if (result !== "cancelled") task.progress = 1;
    renderPanel();
  };
  const dismiss = (task) => {
    task.finished = true;
    task.row.classList.add("tmd-leaving");
    setTimeout(() => {
      task.row.remove();
      state.tasks = state.tasks.filter((other) => other !== task);
      if (!state.keep && !state.tasks.length) state.settings = false;
      renderPanel();
    }, reduced ? 0 : 220);
  };
  const addRow = (task) => {
    const row = document.createElement("div");
    row.className = "tmd-row";
    row.innerHTML = `
      <div class="tmd-media">
        <button type="button" class="tmd-action">${icon("down")}${icon("close")}${icon("check")}${icon("retry")}${icon("play")}${icon("eye")}</button>
        <svg class="tmd-ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/></svg>
      </div>
      <div class="tmd-info"><p class="tmd-name" dir="auto"></p><p class="tmd-meta"></p></div>
      <button type="button" class="tmd-round tmd-reveal">${icon("folder")}</button>
      <button type="button" class="tmd-round tmd-dismiss">${icon("close")}</button>`;
    task.row = row;
    $(".tmd-dismiss", row).onclick = () => dismiss(task);
    $(".tmd-reveal", row).onclick = () => showFolder(task);
    $(".tmd-action", row).onclick = () => {
      if (task.state === "completed") openPreview(task);
      else if (task.state === "cancelled") {
        dismiss(task);
        download(task.key, task.source);
      } else if (!task.finished) finish(task, "cancelled");
    };
    row.onclick = (event) => {
      if (!event.target.closest("button") && task.state === "completed") openPreview(task);
    };
    row.onkeydown = (event) => {
      if (event.key === "Enter" && event.target === row && task.state === "completed") openPreview(task);
    };
    list.prepend(row);
  };

  const local = (element) => {
    const base = app.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    return { x: box.left - base.left, y: box.top - base.top, w: box.width, h: box.height };
  };
  const fly = (origin, task) => new Promise((resolve) => {
    if (reduced || !origin.w) {
      resolve();
      return;
    }
    const flyer = document.createElement("div");
    flyer.className = "flyer";
    const canvas = document.createElement("canvas");
    flyer.appendChild(canvas);
    Object.assign(flyer.style, { width: `${origin.w}px`, height: `${origin.h}px` });
    app.appendChild(flyer);
    paint(canvas, task.kind === "audio" ? "image" : task.kind);
    const start = { x: origin.x + origin.w / 2, y: origin.y + origin.h / 2 };
    const begin = performance.now();
    const frame = (now) => {
      const raw = Math.min(1, (now - begin) / 860);
      const t = raw < .5 ? 4 * raw ** 3 : 1 - (-2 * raw + 2) ** 3 / 2;
      const end = local($(".tmd-action", task.row));
      const goal = { x: end.x + end.w / 2, y: end.y + end.h / 2 };
      const bend = { x: start.x + (goal.x - start.x) * .25, y: Math.max(30, Math.min(start.y, goal.y) - 150) };
      const at = (axis) => (1 - t) ** 2 * start[axis] + 2 * (1 - t) * t * bend[axis] + t * t * goal[axis];
      const speed = (axis) => 2 * (1 - t) * (bend[axis] - start[axis]) + 2 * t * (goal[axis] - bend[axis]);
      const w = origin.w + (48 - origin.w) * t;
      const h = origin.h + (48 - origin.h) * t;
      const angle = Math.atan2(speed("y"), speed("x"));
      const stretch = Math.sin(Math.PI * raw) * .28;
      Object.assign(flyer.style, {
        width: `${w}px`,
        height: `${h}px`,
        borderRadius: `${12 + (Math.min(w, h) / 2 - 12) * t}px`,
        transform: `translate(${at("x") - w / 2}px, ${at("y") - h / 2}px) rotate(${angle}rad) scale(${1 + stretch}, ${1 / (1 + stretch)}) rotate(${-angle}rad)`,
      });
      if (raw < 1) requestAnimationFrame(frame);
      else {
        flyer.remove();
        resolve();
      }
    };
    requestAnimationFrame(frame);
  });
  const progress = (task) => new Promise((resolve) => {
    const begin = performance.now();
    const duration = reduced ? 200 : MEDIA[task.key].time;
    const frame = (now) => {
      if (task.finished) {
        resolve();
        return;
      }
      task.progress = Math.min(1, (now - begin) / duration);
      renderRow(task);
      if (task.progress < 1) requestAnimationFrame(frame);
      else resolve();
    };
    requestAnimationFrame(frame);
  });
  const uniqueName = (name, folder) => {
    const dot = name.lastIndexOf(".");
    let candidate = name;
    for (let i = 1; state.files.some((file) => file.folder === folder && file.name === candidate); i++) {
      candidate = `${name.slice(0, dot)} (${i})${name.slice(dot)}`;
    }
    return candidate;
  };

  const closeSheet = () => {
    sheet.hidden = true;
    sheet.innerHTML = "";
  };
  const settleFolder = (chosen) => {
    if (!pendingFolder) return;
    const { resolve } = pendingFolder;
    pendingFolder = null;
    closeSheet();
    if (chosen) {
      state.folder = true;
      if (coachStep === 4) setStep(5);
    }
    resolve(chosen);
    renderPanel();
  };
  const chooseFolder = () => {
    if (pendingFolder) return pendingFolder.promise;
    let resolve;
    const promise = new Promise((done) => { resolve = done; });
    pendingFolder = { promise, resolve };
    sheet.innerHTML = `
      <div class="picker" role="dialog" aria-modal="true" aria-label="${say("pickerTitle")}">
        <header>${say("pickerTitle")}</header>
        <p class="where">Downloads</p>
        <div class="files">
          <button type="button" class="file" aria-pressed="true">
            <svg viewBox="0 0 56 50" aria-hidden="true"><path d="M4 10a5 5 0 0 1 5-5h13l6 6h19a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" fill="#ffc83d"/></svg>
            <span>Telegram</span>
          </button>
        </div>
        <footer><button type="button" data-answer="no">${say("pickerCancel")}</button><button type="button" class="main" data-answer="yes">${say("pickerSelect")}</button></footer>
      </div>`;
    sheet.hidden = false;
    $$("[data-answer]", sheet).forEach((button) => {
      button.onclick = () => settleFolder(button.dataset.answer === "yes");
    });
    return promise;
  };
  const showFolder = (task) => {
    const files = state.files.filter((file) => file.folder === task.folder);
    const selected = files.find((file) => file.name === task.name) || files[0];
    sheet.innerHTML = `
      <div class="picker" role="dialog" aria-modal="true" aria-label="${say("explorerTitle")}">
        <header>${say("explorerTitle")}<button type="button" data-answer="no" aria-label="${say("close")}">×</button></header>
        <p class="where">${task.folder ? "Downloads › Telegram" : "Downloads"}</p>
        <div class="files"></div>
      </div>`;
    sheet.hidden = false;
    const grid = $(".files", sheet);
    if (!files.length) grid.innerHTML = `<p class="empty">${say("explorerEmpty")}</p>`;
    files.forEach((file) => {
      const item = document.createElement("div");
      item.className = "file";
      item.setAttribute("aria-current", String(file === selected));
      item.innerHTML = "<canvas></canvas><span></span>";
      $("span", item).textContent = file.name;
      grid.appendChild(item);
      paint($("canvas", item), MEDIA[file.key].kind, { progress: 1 });
    });
    $('[data-answer="no"]', sheet).onclick = closeSheet;
    $('[data-answer="no"]', sheet).focus({ preventScroll: true });
  };

  const download = async (key, source) => {
    const media = MEDIA[key];
    const running = state.tasks.find((task) => task.key === key && !task.finished);
    state.collapsed = false;
    if (running) {
      renderPanel();
      return;
    }
    const origin = source && source.getClientRects().length ? local(source) : { x: 0, y: 0, w: 0, h: 0 };
    const task = {
      id: state.nextId++, key, source, kind: media.kind, size: media.size, name: media.name(),
      progress: 0, state: "preparing", folder: state.folder, finished: false,
    };
    state.tasks.push(task);
    addRow(task);
    renderPanel();
    await fly(origin, task);
    if (task.finished) return;
    task.state = "downloading";
    await progress(task);
    if (task.finished) return;
    task.name = uniqueName(task.name, task.folder);
    state.files.push({ name: task.name, key, folder: task.folder });
    finish(task, "completed");
    if (coachStep < 3) setStep(3);
  };

  const openViewer = (key) => {
    viewing = key;
    viewer.hidden = false;
    $("#viewer-who").textContent = key === "video" ? "Léo" : "Ana";
    paint(viewerCanvas, MEDIA[key].kind);
    if (coachStep === 1) setStep(2);
  };
  const closeViewer = () => {
    viewing = "";
    viewer.hidden = true;
  };
  const closePreview = () => {
    previewState = null;
    preview.hidden = true;
    preview.innerHTML = "";
  };
  const openPreview = (task) => {
    const moving = task.kind !== "image";
    preview.innerHTML = `
      <div class="preview-bar"><span></span><button type="button" class="icon-btn">${icon("close")}</button></div>
      <div class="preview-stage">
        <canvas class="${task.kind === "audio" ? "sound" : "picture"}"></canvas>
        ${moving ? '<div class="controls"><button type="button"></button><span class="track"><span></span></span><span class="clock"></span></div>' : ""}
      </div>`;
    preview.hidden = false;
    $(".preview-bar span", preview).textContent = task.name;
    const close = $(".preview-bar button", preview);
    label(close, say("close"));
    close.onclick = closePreview;
    const canvas = $("canvas", preview);
    previewState = { kind: task.kind, canvas, at: 0, length: task.kind === "audio" ? 12 : 8, playing: moving && !reduced, last: performance.now() };
    if (moving) {
      const button = $(".controls button", preview);
      const sync = () => {
        button.innerHTML = icon(previewState.playing ? "pause" : "play");
        button.lastChild.style.opacity = 1;
        label(button, say(previewState.playing ? "pause" : "play"));
      };
      button.onclick = () => {
        previewState.playing = !previewState.playing;
        sync();
      };
      sync();
    }
    paint(canvas, task.kind, { light: true });
    close.focus({ preventScroll: true });
    if (coachStep < 4) setStep(4);
  };
  preview.onclick = (event) => {
    if (event.target === preview || event.target.classList.contains("preview-stage")) closePreview();
  };

  const stopVoice = () => {
    voiceStart = 0;
    pinned.hidden = true;
    paint(wave, "audio");
    $("#voice-play").innerHTML = '<svg viewBox="0 0 24 24"><path d="M8.5 6v12l10-6Z"/></svg>';
  };
  $("#voice-play").onclick = () => {
    if (voiceStart) {
      stopVoice();
      return;
    }
    voiceStart = performance.now();
    pinned.hidden = false;
    $("#voice-play").innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5h3v14H8zM14 5h3v14h-3z"/></svg>';
    if (coachStep === 1) setStep(2);
  };
  $("#pinned-download").onclick = () => download("voice", $("#voice-play"));
  $("#pinned-close").onclick = stopVoice;
  $$(".media").forEach((button) => {
    button.onclick = () => openViewer(button.dataset.media);
  });
  $("#viewer-close").onclick = closeViewer;
  $("#viewer-download").onclick = () => download(viewing, viewerCanvas);

  $(".tmd-clear", panel).onclick = () => state.tasks.filter((task) => task.finished).forEach(dismiss);
  $(".tmd-language", panel).onclick = () => {
    state.settings = !state.settings;
    if (state.settings) state.collapsed = false;
    renderPanel();
  };
  $(".tmd-collapse", panel).onclick = () => {
    state.collapsed = !state.collapsed;
    state.settings = false;
    renderPanel();
  };
  $$("[data-panel]", panel).forEach((button) => {
    button.onclick = () => {
      state.panelLanguage = button.dataset.panel;
      renderPanel();
    };
  });
  $(".tmd-switch", panel).onclick = () => {
    state.keep = !state.keep;
    renderPanel();
  };
  $(".tmd-folder-pick", panel).onclick = () => chooseFolder();
  $(".tmd-folder-reset", panel).onclick = () => {
    state.folder = false;
    renderPanel();
    $(".tmd-folder-pick", panel).focus({ preventScroll: true });
  };

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!preview.hidden) closePreview();
    else if (pendingFolder) settleFolder(false);
    else if (!sheet.hidden) closeSheet();
    else if (!viewer.hidden) closeViewer();
  });

  let run = 0;
  const stopAutoplay = () => {
    run++;
    ghost.classList.remove("on");
  };
  const autoplay = async () => {
    const current = ++run;
    const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const reach = async (target) => {
      const box = local(target);
      ghost.style.transform = `translate(${box.x + box.w / 2 - 5}px, ${box.y + box.h / 2 - 3}px)`;
      await pause(900);
      if (current !== run) return false;
      const ring = document.createElement("span");
      ring.className = "press";
      Object.assign(ring.style, { left: `${box.x + box.w / 2}px`, top: `${box.y + box.h / 2}px` });
      app.appendChild(ring);
      setTimeout(() => ring.remove(), 600);
      return true;
    };
    await pause(1300);
    if (current !== run) return;
    ghost.style.transform = `translate(${app.clientWidth * .6}px, ${app.clientHeight * .8}px)`;
    ghost.classList.add("on");
    await pause(100);
    if (!await reach(thumbs.photo)) return;
    openViewer("photo");
    await pause(600);
    if (current !== run || !await reach($("#viewer-download"))) return;
    download("photo", viewerCanvas);
    await pause(1900);
    if (current !== run || !await reach($("#viewer-close"))) return;
    closeViewer();
    await pause(2400);
    if (current === run) ghost.classList.remove("on");
  };
  ["pointerdown", "keydown"].forEach((type) => {
    $("#demo-window").addEventListener(type, () => {
      stopAutoplay();
      interacted = true;
    }, { passive: true });
  });
  let interacted = false;

  const reset = () => {
    stopAutoplay();
    settleFolder(false);
    closeSheet();
    closePreview();
    closeViewer();
    stopVoice();
    state.tasks.forEach((task) => {
      task.finished = true;
      task.row.remove();
    });
    Object.assign(state, { folder: false, files: [], tasks: [], collapsed: false, settings: false, panelLanguage: "auto", keep: false });
    $$(".flyer", app).forEach((element) => element.remove());
    renderPanel();
    setStep(1);
  };
  $("#demo-reset").onclick = reset;

  const paintStill = () => {
    paint(thumbs.photo, "image");
    paint(thumbs.video, "video");
    paint(wave, "audio");
    if (viewing) paint(viewerCanvas, MEDIA[viewing].kind);
    paint($("#story-video"), "video");
  };

  const applyLanguage = () => {
    $$("[data-t-label]").forEach((element) => element.setAttribute("aria-label", UI[language][element.dataset.tLabel]));
    $$(".copy").forEach((button) => { button.dataset.hint = UI[language].copy; });
    renderPanel();
    setStep(coachStep);
  };
  const places = () => $$(".stage > section, main > section, main .story-step, footer");
  $$("[data-lang]").forEach((link) => {
    link.addEventListener("click", (event) => {
      memory.set("tmdl-language", link.dataset.lang);
      if (link.hasAttribute("aria-current")) return event.preventDefault();
      const boxes = places().map((element) => element.getBoundingClientRect());
      const index = scrollY > 40 ? boxes.findLastIndex((box) => box.height && box.top <= 80) : -1;
      try {
        if (index < 0) sessionStorage.removeItem("tmdl-place");
        else sessionStorage.setItem("tmdl-place", JSON.stringify([index, (80 - boxes[index].top) / boxes[index].height]));
      } catch {}
    });
  });
  const restorePlace = () => {
    let saved = null;
    try {
      saved = JSON.parse(sessionStorage.getItem("tmdl-place"));
      sessionStorage.removeItem("tmdl-place");
    } catch {}
    const element = saved && places()[saved[0]];
    if (!element) return;
    const box = element.getBoundingClientRect();
    scrollTo({ top: scrollY + box.top - 80 + saved[1] * box.height, behavior: "instant" });
  };
  document.fonts.ready.then(() => requestAnimationFrame(restorePlace));

  const root = document.documentElement;
  const themeButton = $("#theme");
  const applyTheme = (theme) => {
    const name = UI[language][theme === "dark" ? "themeLight" : "themeDark"];
    root.dataset.theme = theme;
    $('meta[name="theme-color"]').content = theme === "dark" ? "#102056" : "#2451e6";
    themeButton.setAttribute("aria-label", name);
    themeButton.title = name;
    paintStill();
  };
  themeButton.onclick = () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    memory.set("tmdl-theme", next);
    applyTheme(next);
  };
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    if (!memory.get("tmdl-theme")) applyTheme(event.matches ? "dark" : "light");
  });

  const tabs = $$('[role="tab"]');
  const chooseBrowser = (browser) => {
    tabs.forEach((tab) => {
      const selected = tab.dataset.browser === browser;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    $$("[data-only]").forEach((element) => { element.hidden = !element.dataset.only.split(" ").includes(browser); });
  };
  tabs.forEach((tab, index) => {
    tab.onclick = () => chooseBrowser(tab.dataset.browser);
    tab.onkeydown = (event) => {
      const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!move) return;
      const next = tabs[(index + move + tabs.length) % tabs.length];
      next.focus();
      chooseBrowser(next.dataset.browser);
    };
  });
  const agent = navigator.userAgent;
  chooseBrowser(agent.includes("Edg/") ? "edge" : agent.includes("Firefox/") ? "firefox" : navigator.brave ? "brave" : "chrome");
  $$(".copy").forEach((button) => {
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.dataset.hint = UI[language].copied;
      } catch {
        button.dataset.hint = UI[language].copyFail;
      }
      setTimeout(() => { button.dataset.hint = UI[language].copy; }, 1800);
    };
  });

  const stage = $("#story-stage");
  const storySteps = $$(".story-step");
  const showScene = (step) => {
    stage.dataset.scene = step.dataset.scene;
    storySteps.forEach((other) => other.classList.toggle("on", other === step));
  };
  showScene(storySteps[0]);
  const narrow = matchMedia("(max-width: 980px)").matches;
  const sceneWatch = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) showScene(entry.target); });
  }, { rootMargin: narrow ? "-68% 0px -28% 0px" : "-48% 0px -48% 0px" });
  storySteps.forEach((step) => sceneWatch.observe(step));

  const nav = $("#nav");
  const steps = $("#steps");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 24);
    const box = steps.getBoundingClientRect();
    const line = innerHeight * .65;
    steps.style.setProperty("--p", Math.max(0, Math.min(1, (line - box.top) / box.height)));
    [...steps.children].forEach((item) => item.classList.toggle("reached", item.getBoundingClientRect().top < line));
  };
  addEventListener("scroll", onScroll, { passive: true });

  new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    $(".giant").classList.add("seen");
  }, { threshold: .4 }).observe($(".giant"));
  new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    if (!reduced && !interacted && !state.tasks.length) autoplay();
  }, { threshold: .8 }).observe(app);

  if (!reduced && matchMedia("(pointer: fine)").matches) {
    $$(".btn").forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const box = button.getBoundingClientRect();
        button.style.transform = `translate(${(event.clientX - box.left - box.width / 2) * .12}px, ${(event.clientY - box.top - box.height / 2) * .22}px)`;
      });
      button.addEventListener("pointerleave", () => { button.style.transform = ""; });
    });
  }

  const waves = $$(".liquid");
  let lastScroll = scrollY;
  let energy = 0;
  const shapeWave = (svg, index, time) => {
    const amplitude = 15 + Math.min(34, energy * .9);
    const points = [];
    for (let x = 0; x <= 1440; x += 120) {
      const y = 60 + Math.sin(x / 190 + time / 900 + index * 2) * amplitude + Math.sin(x / 93 - time / 1300) * amplitude * .3;
      points.push([x, Math.max(3, Math.min(117, y))]);
    }
    let d = `M0 ${points[0][1]}`;
    for (let i = 1; i < points.length - 1; i++) {
      d += ` Q${points[i][0]} ${points[i][1]} ${(points[i][0] + points[i + 1][0]) / 2} ${(points[i][1] + points[i + 1][1]) / 2}`;
    }
    d += ` L1440 ${points.at(-1)[1]} V121 H0Z`;
    svg.firstElementChild.setAttribute("d", d);
  };
  const loop = (now) => {
    energy += (Math.min(60, Math.abs(scrollY - lastScroll)) - energy) * .07;
    lastScroll = scrollY;
    waves.forEach((svg, index) => { if (inView(svg)) shapeWave(svg, index, now); });
    const time = now / 1000;
    if (inView(app)) {
      paint(thumbs.video, "video", { time });
      if (viewing === "video") paint(viewerCanvas, "video", { time });
      if (voiceStart) {
        const played = (now - voiceStart) / 12000;
        if (played >= 1) stopVoice();
        else paint(wave, "audio", { progress: played });
      }
      if (previewState && previewState.kind !== "image") {
        const delta = previewState.playing ? (now - previewState.last) / 1000 : 0;
        previewState.at = (previewState.at + delta) % previewState.length;
        previewState.last = now;
        paint(previewState.canvas, previewState.kind, { time: previewState.at, progress: previewState.at / previewState.length, light: true });
        $(".track span", preview).style.transform = `scaleX(${previewState.at / previewState.length})`;
        $(".clock", preview).textContent = `0:${String(Math.floor(previewState.at)).padStart(2, "0")}`;
      }
    }
    if (inView(stage) && stage.dataset.scene === "1") paint($("#story-video"), "video", { time });
    requestAnimationFrame(loop);
  };

  applyLanguage();
  applyTheme(root.dataset.theme || "light");
  onScroll();
  waves.forEach((svg, index) => shapeWave(svg, index, 0));
  addEventListener("resize", () => requestAnimationFrame(() => {
    paintStill();
    makeRoom();
  }));
  panel.addEventListener("transitionend", makeRoom);
  if (!reduced) requestAnimationFrame(loop);
})();
