// Keep the host's chat tree in place. Reparenting it into the shadow root
// would break delegated handlers, ST selectors, and embedded frames.
export function installStage(signal, css) {
  const style = document.createElement("style");
  style.id = "fl-stage-style";
  style.textContent = css;
  document.head.append(style);
  const body = document.body;
  const html = document.documentElement;
  const tauri = Boolean(
    window.__TAURI_RUNNING__ || window.__TAURI_INTERNALS__ || window.__TAURI__,
  );
  const prevHtmlBg = html?.style?.backgroundColor ?? "";
  const prevBodyBg = body?.style?.backgroundColor ?? "";
  const themeMeta = document.querySelector?.('meta[name="theme-color"]');
  const prevThemeColor = themeMeta?.getAttribute?.("content") ?? null;
  let last = "";
  let backdrop;
  let internalMove = false;
  let headObserver = null;
  let activePaperMode = false;
  const savedCustomDisabled = new WeakMap();
  const trackedCustomStyles = new Set();

  function ensureStageStyleLast() {
    if (!document.head || document.head.lastElementChild === style) return;
    internalMove = true;
    try {
      document.head.append(style);
    } finally {
      internalMove = false;
    }
  }

  // Non-destructively disable SillyTavern's live #custom-style element without
  // mutating powerUserSettings.custom_css or #customCSS.value.
  function suppressCustomStyle(on) {
    if (on) {
      const cs = document.getElementById?.("custom-style");
      if (!cs) return;
      if (!savedCustomDisabled.has(cs)) {
        savedCustomDisabled.set(cs, Boolean(cs.disabled));
        trackedCustomStyles.add(cs);
      }
      cs.disabled = true;
      return;
    }
    for (const cs of trackedCustomStyles) {
      cs.disabled = savedCustomDisabled.get(cs) ?? false;
      savedCustomDisabled.delete(cs);
    }
    trackedCustomStyles.clear();
    const cs = document.getElementById?.("custom-style");
    if (cs && cs.disabled && !savedCustomDisabled.has(cs)) {
      cs.disabled = false;
    }
  }

  function syncHeadObserver(on) {
    if (!on) {
      headObserver?.disconnect?.();
      headObserver = null;
      return;
    }
    if (headObserver || typeof MutationObserver !== "function" || !document.head) return;
    headObserver = new MutationObserver(() => {
      if (internalMove || !activePaperMode || signal.aborted) return;
      suppressCustomStyle(true);
      ensureStageStyleLast();
    });
    headObserver.observe(document.head, { childList: true });
  }

  function applyTauriBackdrop(active, dark, surfaceHex) {
    html?.classList?.toggle("fl-tt-cover", active);
    body.classList.toggle("fl-tt-cover", active);
    if (active) {
      const bg = surfaceHex || (dark ? "#131820" : "#eef4fb");
      if (html?.style) html.style.backgroundColor = bg;
      if (body?.style) body.style.backgroundColor = bg;
      themeMeta?.setAttribute?.("content", bg);
    } else {
      if (html?.style) html.style.backgroundColor = prevHtmlBg;
      if (body?.style) body.style.backgroundColor = prevBodyBg;
      if (themeMeta && prevThemeColor != null) {
        themeMeta.setAttribute("content", prevThemeColor);
      }
    }
    backdrop ??= import("/scripts/window-backdrop.js");
    backdrop.then((module) => module.applyWindowBackdrop?.()).catch(() => {});
  }

  function render(active, reading, dark, surfaceHex = "", options = {}) {
    const next = active ? (dark ? "fl-ink-base" : "fl-paper-base") : "";
    const paperMode = Boolean(active && !options.passThrough);
    const sideCollapsed = Boolean(active && options.sidebarCollapsed);
    const stateKey = `${next}|${surfaceHex}|${paperMode}|${sideCollapsed}`;
    body.classList.toggle("fl-shell", active);
    body.classList.toggle("fl-reading", active && reading);
    body.classList.toggle("fl-side-collapsed", sideCollapsed);
    html?.classList?.toggle("fl-paper-mode", paperMode);
    html?.classList?.toggle("fl-paper-dark", paperMode && dark);
    html?.classList?.toggle("fl-paper-light", paperMode && !dark);
    if (paperMode !== activePaperMode) {
      activePaperMode = paperMode;
      suppressCustomStyle(paperMode);
      syncHeadObserver(paperMode);
      if (paperMode) ensureStageStyleLast();
    } else if (paperMode) {
      suppressCustomStyle(true);
      ensureStageStyleLast();
    }
    if (stateKey === last) return;
    last = stateKey;
    body.classList.toggle("fl-ink-base", next === "fl-ink-base");
    body.classList.toggle("fl-paper-base", next === "fl-paper-base");
    if (tauri) applyTauriBackdrop(active, dark, surfaceHex);
  }

  signal.addEventListener(
    "abort",
    () => {
      activePaperMode = false;
      syncHeadObserver(false);
      suppressCustomStyle(false);
      render(false, false, false);
      html?.classList?.toggle?.("fl-paper-mode", false);
      html?.classList?.toggle?.("fl-paper-dark", false);
      html?.classList?.toggle?.("fl-paper-light", false);
      html?.classList?.toggle?.("fl-tt-cover", false);
      body.classList.toggle("fl-tt-cover", false);
      body.classList.toggle("fl-pure-reading", false);
      body.classList.toggle("fl-side-collapsed", false);
      style.remove();
    },
    { once: true },
  );
  return render;
}

export async function jumpToFloor(ctx, index, signal) {
  if (!Number.isInteger(index) || index < 0 || !ctx.chat?.[index])
    throw Error("该楼层已变化，请重新打开目录");
  const find = () =>
    document.querySelector('#chat .mes[mesid="' + index + '"]');
  if (!find()) {
    if (ctx.scrollToMessage) await ctx.scrollToMessage(index);
    else {
      const mod = await import("/script.js");
      const first = Number(
        document.querySelector("#chat .mes[mesid]")?.getAttribute("mesid"),
      );
      if (first > index && !signal.aborted)
        await mod.showMoreMessages?.(first - index);
    }
  }
  if (signal.aborted) return;
  const node = find();
  if (!node) throw Error("当前酒馆尚未加载此楼层");
  node.scrollIntoView({ block: "center", behavior: "instant" });
}
