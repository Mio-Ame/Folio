// Keep the host's chat tree in place. Reparenting it into the shadow root
// would break delegated handlers, ST selectors, and embedded frames.
export function installStage(signal, css) {
  const style = document.createElement("style");
  style.id = "fl-stage-style";
  style.textContent = css;
  document.head.append(style);
  const body = document.body;
  const tauri =
    window.__TAURI_RUNNING__ || window.__TAURI_INTERNALS__ || window.__TAURI__;
  let last = "";
  let backdrop;
  function render(active, reading, dark) {
    const next = active ? (dark ? "fl-ink-base" : "fl-paper-base") : "";
    body.classList.toggle("fl-shell", active);
    body.classList.toggle("fl-reading", active && reading);
    if (next === last) return;
    last = next;
    body.classList.toggle("fl-ink-base", next === "fl-ink-base");
    body.classList.toggle("fl-paper-base", next === "fl-paper-base");
    if (!tauri) return;
    backdrop ??= import("/scripts/window-backdrop.js");
    backdrop.then((module) => module.applyWindowBackdrop?.()).catch(() => {});
  }
  signal.addEventListener(
    "abort",
    () => {
      render(false, false, false);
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
