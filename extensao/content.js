(() => {
  document.documentElement.setAttribute("data-tmd-folder-helper", "1");
  window.addEventListener("message", (event) => {
    const data = event.data;
    if (event.source !== window || event.origin !== location.origin || data?.source !== "tmd-page" || data.type !== "reveal") return;
    const reply = (result) => window.postMessage({ source: "tmd-helper", requestId: data.requestId, ...result }, location.origin);
    try {
      chrome.runtime.sendMessage({ type: "reveal", url: data.url }, (result) => {
        reply(chrome.runtime.lastError || !result ? { ok: false } : result);
      });
    } catch {
      reply({ ok: false });
    }
  });
})();
