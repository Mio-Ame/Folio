// src/views/ui.js
var esc = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
var icon = (name, size = 21, fill = false) => `<svg width="${Number(size)}" height="${Number(size)}" aria-hidden="true" fill="currentColor" viewBox="0 0 256 256"><use href="#fl-i-${esc(name)}${fill ? "-fill" : ""}"/></svg>`;
var btn = (action, html, cls = "", label = "") => `<button type="button" data-act="${esc(action)}" class="${esc(cls)}" ${label ? 'title="' + esc(label) + '" aria-label="' + esc(label) + '"' : ""}>${html}</button>`;
var ib = (action, n, label, size = 22) => btn(action, icon(n, size), "fl-icon", label);
var arrow = icon("chevron-right", 17);
var line = (action, html, rightHtml = arrow) => btn(action, `<span class="fl-row">${html}</span>${rightHtml}`, "fl-line");
var words = (b) => b.words == null ? "\u5B57\u6570\u5F85\u7EDF\u8BA1" : b.words >= 1e4 ? (b.words / 1e4).toFixed(1) + " \u4E07\u5B57" : b.words + " \u5B57";
function nativeThumbnail(id) {
  try {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const url = ctx?.getThumbnailUrl?.("avatar", id);
    if (typeof url === "string" && url) return url;
  } catch {
  }
  return "/thumbnail?type=avatar&file=" + encodeURIComponent(id);
}
function cover(book, cls = "") {
  const large = cls.includes("fl-hero") || cls.includes("fl-halo");
  return `<span class="fl-art ${esc(cls)}"><span class="fl-letter">${esc(Array.from(book.name || "\u4E66")[0])}</span>${book.cover ? `<img alt="" decoding="async" src="${esc(nativeThumbnail(book.id))}" data-fl-src="${esc(book.cover)}" ${large ? "data-fl-large" : ""}>` : ""}</span>`;
}
function showSheet(root, title, content) {
  const slot = root.querySelector("#fl-modal");
  slot.innerHTML = `<div class="fl-overlay"><section class="fl-sheet" aria-label="${esc(title)}" role="dialog" aria-modal="true"><header class="fl-between"><h2>${esc(title)}</h2>${ib("close", "x", "\u5173\u95ED")}</header>${content}</section></div>`;
}

export {
  esc,
  icon,
  btn,
  ib,
  arrow,
  line,
  words,
  cover,
  showSheet
};
