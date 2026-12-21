export function gestures(root, host, signal, dispatch) {
  let start,
    ignoreUntil = 0;
  const bind = (event, fn) => root.addEventListener(event, fn, { signal });
  bind("pointerdown", (event) => {
    const float = event.target.closest(".fl-float");
    if (!float && !event.target.closest(".fl-current")) return;
    start = {
      x: event.clientX,
      y: event.clientY,
      float,
      rect: float?.getBoundingClientRect(),
    };
    if (float) float.setPointerCapture(event.pointerId);
  });
  function clamp(a, min, max) {
    return Math.min(Math.max(a, min), max);
  }
  bind("pointermove", (e) => {
    if (!start?.float) return;
    const dx = e.clientX - start.x,
      dy = e.clientY - start.y;
    if (!start.moved && Math.hypot(dx, dy) < 7) return;
    start.moved = true;
    host.style.setProperty(
      "--fl-left",
      clamp(start.rect.left + dx, 4, innerWidth - 60) + "px",
    );
    host.style.setProperty(
      "--fl-top",
      clamp(start.rect.top + dy, 4, innerHeight - 60) + "px",
    );
  });
  bind("pointerup", (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    if (
      !start.float &&
      Math.abs(dx) > 46 &&
      Math.abs(dx) > Math.abs(e.clientY - start.y)
    ) {
      start.moved = true;
      dispatch(dx > 0 ? "slide:-1" : "slide:1");
    }
    if (start.moved) ignoreUntil = Date.now() + 180;
    start = null;
  });
  bind("pointercancel", () => {
    start = null;
  });
  window.addEventListener(
    "resize",
    () => {
      host.style.removeProperty("--fl-left");
      host.style.removeProperty("--fl-top");
    },
    { signal },
  );
  return () => Date.now() < ignoreUntil;
}
