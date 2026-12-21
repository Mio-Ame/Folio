export const esc = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
export const icon = (name, size = 21, fill = false) =>
  `<svg width="${Number(size)}" height="${Number(size)}" aria-hidden="true" fill="currentColor" viewBox="0 0 256 256"><use href="#fl-i-${esc(name)}${fill ? "-fill" : ""}"/></svg>`;
export const btn = (action, html, cls = "", label = "") =>
  `<button type="button" data-act="${esc(action)}" class="${esc(cls)}" ${label ? 'title="' + esc(label) + '" aria-label="' + esc(label) + '"' : ""}>${html}</button>`;
export const ib = (action, n, label, size = 22) =>
  btn(action, icon(n, size), "fl-icon", label);
export const arrow = icon("chevron-right", 17);
export const line = (action, html, rightHtml = arrow) =>
  btn(action, `<span class="fl-row">${html}</span>${rightHtml}`, "fl-line");
export const words = (b) =>
  b.words == null
    ? "字数待统计"
    : b.words >= 10000
      ? (b.words / 10000).toFixed(1) + " 万字"
      : b.words + " 字";
function nativeThumbnail(id) {
  try {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const url = ctx?.getThumbnailUrl?.("avatar", id);
    if (typeof url === "string" && url) return url;
  } catch {
    // Older hosts can expose the context before their thumbnail API is ready.
  }
  return "/thumbnail?type=avatar&file=" + encodeURIComponent(id);
}

export function cover(book, cls = "") {
  const large = cls.includes("fl-hero") || cls.includes("fl-halo");
  return `<span class="fl-art ${esc(cls)}"><span class="fl-letter">${esc(Array.from(book.name || "书")[0])}</span>${book.cover ? `<img alt="" decoding="async" src="${esc(nativeThumbnail(book.id))}" data-fl-src="${esc(book.cover)}" ${large ? "data-fl-large" : ""}>` : ""}</span>`;
}
export function showSheet(root, title, content) {
  const slot = root.querySelector("#fl-modal");
  slot.innerHTML = `<div class="fl-overlay"><section class="fl-sheet" aria-label="${esc(title)}" role="dialog" aria-modal="true"><header class="fl-between"><h2>${esc(title)}</h2>${ib("close", "x", "关闭")}</header>${content}</section></div>`;
}
