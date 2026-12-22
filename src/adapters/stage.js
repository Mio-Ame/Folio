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

  function render(active, reading, dark, surfaceHex = "") {
    const next = active ? (dark ? "fl-ink-base" : "fl-paper-base") : "";
    const stateKey = `${next}|${surfaceHex}`;
    body.classList.toggle("fl-shell", active);
    body.classList.toggle("fl-reading", active && reading);
    if (stateKey === last) return;
    last = stateKey;
    body.classList.toggle("fl-ink-base", next === "fl-ink-base");
    body.classList.toggle("fl-paper-base", next === "fl-paper-base");
    if (tauri) applyTauriBackdrop(active, dark, surfaceHex);
  }

  signal.addEventListener(
    "abort",
    () => {
      render(false, false, false);
      html?.classList?.toggle?.("fl-tt-cover", false);
      body.classList.toggle("fl-tt-cover", false);
      body.classList.toggle("fl-pure-reading", false);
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
