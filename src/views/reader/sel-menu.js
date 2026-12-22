// iOS-style floating selection menu inside #chat .mes .mes_text:
// 直接改字 | 复制 | 书摘 | 打码 | 批注
export function installSelectionMenu({ signal, isReading, onAction }) {
  let menuEl = null;
  let current = null;
  let timer = 0;

  function hide() {
    current = null;
    if (menuEl) menuEl.hidden = true;
  }

  function ensureMenu() {
    if (menuEl && menuEl.isConnected) return menuEl;
    menuEl = document.createElement("div");
    menuEl.id = "fl-sel-menu";
    menuEl.className = "fl-sel-menu";
    menuEl.hidden = true;
    menuEl.innerHTML = [
      ["edit", "直接改字"],
      ["copy", "复制"],
      ["excerpt", "书摘"],
      ["redact", "打码"],
      ["note", "批注"],
    ]
      .map(([act, label]) => `<button type="button" data-sel-act="${act}">${label}</button>`)
      .join("");
    menuEl.addEventListener("pointerdown", (e) => e.preventDefault());
    menuEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sel-act]");
      if (!btn || !current) return;
      e.stopPropagation();
      const payload = { ...current };
      const act = btn.dataset.selAct;
      hide();
      window.getSelection?.()?.removeAllRanges?.();
      onAction?.(act, payload);
    });
    document.body.append(menuEl);
    return menuEl;
  }

  function extractContext(sel) {
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    const range = sel.getRangeAt(0);
    const node = range.commonAncestorContainer;
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return null;
    const mesText = el.closest?.(".mes_text");
    const mes = el.closest?.("#chat .mes");
    if (!mesText || !mes) return null;
    const selectedText = sel.toString().trim();
    if (!selectedText || selectedText.length > 2000) return null;
    const floorIndex = Number(mes.getAttribute("mesid"));
    if (!Number.isInteger(floorIndex) || floorIndex < 0) return null;

    const full = mesText.textContent || "";
    const pos = full.indexOf(selectedText);
    const beforeCtx = pos > 0 ? full.slice(Math.max(0, pos - 24), pos) : "";
    const afterCtx = pos >= 0 ? full.slice(pos + selectedText.length, pos + selectedText.length + 24) : "";
    return { floorIndex, selectedText, beforeCtx, afterCtx, rect: range.getBoundingClientRect() };
  }

  function inspect() {
    if (!isReading()) return hide();
    const sel = window.getSelection?.();
    const info = extractContext(sel);
    if (!info || (!info.rect.width && !info.rect.height)) return hide();
    current = info;
    const m = ensureMenu();
    m.hidden = false;
    const mw = m.offsetWidth || 280;
    const left = Math.max(8, Math.min(window.innerWidth - mw - 8, info.rect.left + info.rect.width / 2 - mw / 2));
    const top = Math.max(10, info.rect.top - 48);
    m.style.left = `${left}px`;
    m.style.top = `${top}px`;
  }

  function scheduleInspect() {
    clearTimeout(timer);
    timer = setTimeout(inspect, 90);
  }

  document.addEventListener("pointerup", scheduleInspect, { signal });
  document.addEventListener("selectionchange", scheduleInspect, { signal });
  document.addEventListener(
    "scroll",
    () => {
      if (menuEl && !menuEl.hidden) hide();
    },
    { capture: true, passive: true, signal },
  );

  const destroy = () => {
    clearTimeout(timer);
    menuEl?.remove();
    menuEl = null;
  };
  signal?.addEventListener("abort", destroy, { once: true });

  return { hide, destroy };
}
