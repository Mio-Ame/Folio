// Reader performance engine: dynamic floor windowing (mobile 24 / desktop 60),
// floor-0 <style> anchor guard, and visibilitychange hibernation.
// Never removes native #chat .mes nodes.
export function computeDormantIndices(total, anchorIndex, windowSize) {
  const half = Math.max(4, Math.floor(windowSize / 2));
  const start = Math.max(0, anchorIndex - half);
  const end = Math.min(total - 1, anchorIndex + half);
  return { start, end };
}

export function installPerfEngine({ signal, diag, onHibernate, onWake }) {
  const styleHostId = "fl-floor0-styles";
  let floor0Key = "";
  let chatObserver = null;
  let scrollTimer = 0;
  let paused = false;

  function ensureStyleHost() {
    let el = document.getElementById(styleHostId);
    if (!el) {
      el = document.createElement("style");
      el.id = styleHostId;
      document.head.append(el);
    }
    return el;
  }

  function syncFloor0Styles() {
    const floor0 = document.querySelector('#chat .mes[mesid="0"]');
    if (!floor0) return;
    const styles = floor0.querySelectorAll("style");
    if (!styles.length) return;
    const css = [...styles].map((s) => s.textContent || "").join("\n").trim();
    if (!css) return;
    const key = `${css.length}:${css.slice(0, 64)}`;
    if (key === floor0Key) return;
    floor0Key = key;
    ensureStyleHost().textContent = css;
    diag?.recordTrace("perf", "floor0-style-len", css.length);
  }

  function clearFloor0Styles() {
    floor0Key = "";
    const el = document.getElementById(styleHostId);
    if (el) el.textContent = "";
  }

  function applyWindow() {
    if (paused) return;
    const chat = document.getElementById("chat");
    if (!chat) return;
    const nodes = [...document.querySelectorAll("#chat .mes")];
    if (!nodes.length) return;
    const isMobile = window.innerWidth < 1024;
    const limit = isMobile ? 24 : 60;
    if (nodes.length <= limit) {
      for (const node of nodes) node.classList.remove("fl-mes-dormant");
      return;
    }

    const rect = chat.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    let anchor = nodes.length - 1;
    let bestDist = Infinity;
    for (let i = 0; i < nodes.length; i++) {
      const r = nodes[i].getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - midY);
      if (d < bestDist) {
        bestDist = d;
        anchor = i;
      }
    }
    const { start, end } = computeDormantIndices(nodes.length, anchor, limit);
    let dormant = 0;
    for (let i = 0; i < nodes.length; i++) {
      const id = nodes[i].getAttribute("mesid");
      const keep = id === "0" || (i >= start && i <= end);
      nodes[i].classList.toggle("fl-mes-dormant", !keep);
      if (!keep) dormant++;
    }
    diag?.recordTrace("perf", "dormant", `${dormant}/${nodes.length}`);
  }

  function scheduleWindow() {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(applyWindow, 120);
  }

  function attach() {
    syncFloor0Styles();
    applyWindow();
    const chat = document.getElementById("chat");
    if (!chat || chatObserver) return;
    chat.addEventListener("scroll", scheduleWindow, { passive: true, signal });
    if (typeof MutationObserver === "function") {
      chatObserver = new MutationObserver(() => {
        syncFloor0Styles();
        scheduleWindow();
      });
      chatObserver.observe(chat, { childList: true });
    }
  }

  function onVisibility() {
    if (document.hidden) {
      paused = true;
      clearTimeout(scrollTimer);
      onHibernate?.();
    } else {
      paused = false;
      onWake?.();
      scheduleWindow();
    }
  }

  document.addEventListener("visibilitychange", onVisibility, { signal });

  function destroy() {
    clearTimeout(scrollTimer);
    chatObserver?.disconnect();
    chatObserver = null;
    document.getElementById(styleHostId)?.remove();
    for (const node of document.querySelectorAll("#chat .mes.fl-mes-dormant")) {
      node.classList.remove("fl-mes-dormant");
    }
  }

  signal?.addEventListener("abort", destroy, { once: true });

  return { attach, applyWindow, syncFloor0Styles, clearFloor0Styles, destroy };
}
