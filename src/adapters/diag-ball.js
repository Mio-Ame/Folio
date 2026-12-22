// Dev diagnostic floating ball compliant with all 5 universal floating-ball dock rules.
// Set DEV_QUICK_DIAG_BALL = false before merging to main.
export const DEV_QUICK_DIAG_BALL = true;

function downloadText(filename, text) {
  const blob = new Blob([text], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function isTakenByDock(el) {
  if (!el || el.parentElement !== document.body) return true;
  const s = el.style;
  if (s.getPropertyValue("display") === "none" && s.getPropertyPriority("display") === "important")
    return true;
  if (s.getPropertyValue("opacity") === "0" && s.getPropertyPriority("opacity") === "important")
    return true;
  if (
    s.getPropertyValue("pointer-events") === "none" &&
    s.getPropertyPriority("pointer-events") === "important"
  )
    return true;
  for (const attr of el.getAttributeNames?.() || []) {
    if (/^data-.*ignore$/i.test(attr)) return true;
  }
  return false;
}

export function installDiagBall({ diag, onRescan, notify, signal }) {
  window.folioBuildDiagnostic = (mode = "dev") => diag.build(mode);
  if (!DEV_QUICK_DIAG_BALL || !document.body) return () => {};

  const ball = document.createElement("button");
  ball.type = "button";
  ball.id = "fl-diag-ball";
  ball.className = "fl-floating-ball";
  ball.title = "Folio 诊断（单击详细 / 双击简短）";
  ball.setAttribute("aria-label", "Folio 诊断");
  ball.textContent = "诊";
  ball.style.cssText =
    "position:fixed;right:14px;bottom:146px;width:44px;height:44px;border-radius:50%;" +
    "border:1px solid rgba(255,255,255,0.65);background:rgba(47,116,181,0.88);color:#fff;" +
    "font:600 14px/1 -apple-system,BlinkMacSystemFont,sans-serif;cursor:grab;z-index:1000002;" +
    "box-shadow:0 4px 14px rgba(15,35,60,0.28);backdrop-filter:blur(10px);touch-action:none;" +
    "display:flex;align-items:center;justify-content:center;padding:0;";

  const sub = document.createElement("button");
  sub.type = "button";
  sub.id = "fl-diag-refresh";
  sub.className = "fl-floating-ball-sub";
  sub.title = "立即刷新 Folio 状态";
  sub.setAttribute("aria-label", "刷新 Folio 状态");
  sub.textContent = "↻";
  sub.style.cssText =
    "position:fixed;right:64px;bottom:152px;width:32px;height:32px;border-radius:50%;" +
    "border:1px solid rgba(255,255,255,0.6);background:rgba(32,53,80,0.8);color:#fff;" +
    "font:600 15px/1 sans-serif;cursor:pointer;z-index:1000002;" +
    "box-shadow:0 3px 10px rgba(15,35,60,0.22);display:flex;align-items:center;justify-content:center;padding:0;";

  document.body.append(ball, sub);

  let drag = null;
  let suppressClick = false;
  let clickTimer = 0;

  const exportDiag = (mode) => {
    const text = diag.build(mode);
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const ext = mode === "short" ? "txt" : "json";
    try {
      navigator.clipboard?.writeText?.(text).catch(() => {});
      downloadText(`folio-diag-${mode}-${stamp}.${ext}`, text);
      notify?.(mode === "short" ? "已导出简短诊断" : "已导出详细诊断 JSON");
    } catch {
      console.info("[Folio Diag]", text);
      notify?.("诊断已输出至控制台");
    }
    diag.recordTrace("ball", "export", mode);
  };

  ball.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    if (isTakenByDock(ball)) return;
    const rect = ball.getBoundingClientRect();
    drag = { x: e.clientX, y: e.clientY, left: rect.left, top: rect.top, moved: false };
    ball.setPointerCapture?.(e.pointerId);
  });
  ball.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    const nx = Math.max(4, Math.min(window.innerWidth - 48, drag.left + dx));
    const ny = Math.max(4, Math.min(window.innerHeight - 48, drag.top + dy));
    ball.style.left = `${nx}px`;
    ball.style.top = `${ny}px`;
    ball.style.right = "auto";
    ball.style.bottom = "auto";
    sub.style.left = `${Math.max(4, nx - 38)}px`;
    sub.style.top = `${ny + 6}px`;
    sub.style.right = "auto";
    sub.style.bottom = "auto";
  });
  ball.addEventListener("pointerup", () => {
    if (drag?.moved) {
      suppressClick = true;
      setTimeout(() => (suppressClick = false), 80);
    }
    drag = null;
  });
  ball.addEventListener("click", (e) => {
    e.stopPropagation();
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    if (clickTimer) {
      clearTimeout(clickTimer);
      clickTimer = 0;
      exportDiag("short");
      return;
    }
    clickTimer = setTimeout(() => {
      clickTimer = 0;
      exportDiag("dev");
    }, 320);
  });

  sub.addEventListener("click", (e) => {
    e.stopPropagation();
    diag.recordTrace("ball", "rescan", 1);
    onRescan?.();
    notify?.("已刷新 Folio 状态与观察器");
  });

  const cleanup = () => {
    clearTimeout(clickTimer);
    ball.remove();
    sub.remove();
    delete window.folioBuildDiagnostic;
  };
  signal?.addEventListener("abort", cleanup, { once: true });
  return cleanup;
}
