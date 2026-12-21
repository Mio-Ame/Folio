// Touch drags start only after holding still. Keep native page and tab-strip
// scrolling until then. Mouse/pen users can move a tile immediately.
export function bindDrag(api, state, commit) {
  const { root, scroll } = api;
  let active,
    hold,
    blockedUntil = 0;
  const signal = new AbortController();
  function listen(type, fn, options = {}) {
    root.addEventListener(type, fn, { ...options, signal: signal.signal });
  }
  function start(e, point) {
    if (active || state.batch) return;
    const folder = e.target.closest("[data-fl-folder]");
    const node =
      folder || (state.prefs.sort === 3 && e.target.closest("[data-fl-book]"));
    if (!node || e.target.closest(".fl-fav,.fl-icon")) return;
    const touch = !!e.touches;
    active = {
      node,
      touch,
      x: point.clientX,
      y: point.clientY,
      key: folder ? "flFolder" : "flBook",
      area: folder ? node.parentElement : scroll,
    };
    if (touch) hold = setTimeout(lift, 360);
    else active.pointerId = e.pointerId;
  }
  function lift() {
    active.lifted = true;
    if (!active.touch) active.node.setPointerCapture?.(active.pointerId);
    active.node.classList.add("fl-lift");
  }
  function move(e, { clientX: x, clientY: y }) {
    if (!active) return;
    const { node, area, key, touch } = active;
    if (!active.lifted) {
      if (Math.hypot(x - active.x, y - active.y) < 6) return;
      if (touch) return finish(false);
      lift();
    }
    if (!e.cancelable && touch) return finish(false);
    e.preventDefault();
    const folder = key === "flFolder";
    const target = root
      .elementFromPoint(x, y)
      ?.closest(folder ? "[data-fl-folder]" : "[data-fl-book]");
    const rect = area.getBoundingClientRect();
    if (folder)
      area.scrollLeft +=
        x < rect.left + 22 ? -12 : x > rect.right - 22 ? 12 : 0;
    else
      area.scrollTop += y < rect.top + 60 ? -16 : y > rect.bottom - 95 ? 16 : 0;
    active.to?.classList.remove("fl-drop");
    active.to =
      target && target !== node && area.contains(target) ? target : null;
    active.to?.classList.add("fl-drop");
  }
  function finish(save) {
    clearTimeout(hold);
    if (!active) return;
    const { node, key, to, lifted } = active;
    active = null;
    node.classList.remove("fl-lift");
    to?.classList.remove("fl-drop");
    if (!lifted) return;
    blockedUntil = performance.now() + 320;
    if (save && to)
      commit(key, node.dataset[key], to.dataset[key]).catch(() =>
        api.notify("排序保存失败，请重试"),
      );
  }
  listen(
    "click",
    (e) => {
      if (performance.now() < blockedUntil) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    { capture: true },
  );
  listen("dragstart", (e) => {
    if (active) e.preventDefault();
  });
  listen("contextmenu", (e) => {
    if (active || e.target.closest("[data-fl-folder]")) e.preventDefault();
  });
  listen("pointerdown", (e) => {
    if (e.button === 0 && e.pointerType !== "touch") start(e, e);
  });
  listen("pointermove", (e) => {
    if (!active?.touch) move(e, e);
  });
  listen("pointerup", () => {
    if (!active?.touch) finish(true);
  });
  listen("pointercancel", () => {
    if (!active?.touch) finish(false);
  });
  listen(
    "touchstart",
    (e) => (e.touches.length === 1 ? start(e, e.touches[0]) : finish(false)),
    { passive: true },
  );
  listen(
    "touchmove",
    (e) => {
      if (active?.touch && e.touches.length) move(e, e.touches[0]);
    },
    { passive: false },
  );
  listen("touchend", () => finish(true));
  listen("touchcancel", () => finish(false));
  return () => {
    signal.abort();
    finish(false);
  };
}
