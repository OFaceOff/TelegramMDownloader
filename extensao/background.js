const ORIGINS = ["https://web.telegram.org", "https://webk.telegram.org", "https://webz.telegram.org"];

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const origin = sender.url ? new URL(sender.url).origin : "";
  const allowed = sender.id === chrome.runtime.id && message?.type === "reveal" && ORIGINS.includes(origin) &&
    typeof message.url === "string" && message.url.startsWith(`blob:${origin}/`);
  if (!allowed) {
    sendResponse({ ok: false });
    return false;
  }
  chrome.downloads.search({ url: message.url, orderBy: ["-startTime"], limit: 1 }, (items) => {
    const item = items?.[0];
    if (!item || item.exists === false) {
      sendResponse({ ok: false, reason: "missing" });
      return;
    }
    chrome.downloads.show(item.id);
    sendResponse({ ok: true });
  });
  return true;
});
