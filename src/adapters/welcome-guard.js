// Prevents native welcome page (.welcomePanel / "最近的聊天") from leaking beneath Folio topbar.
// Uses a strictly scoped childList observer on #chat (NO subtree: true, NO document.body observer)
// throttled with requestAnimationFrame.
export function installWelcomeGuard({ context, isReading, onExitToFolio, signal }) {
  let rafId = 0;
  let chatObserver = null;
  let exiting = false;

  function checkWelcome() {
    rafId = 0;
    if (signal?.aborted || exiting || !isReading?.()) return;
    const ctx = context?.() || {};
    const chat = typeof document !== "undefined" ? document.getElementById("chat") : null;
    const hasWelcomePanel = Boolean(chat?.querySelector?.(".welcomePanel"));
    const noActiveChat = ctx.characterId == null && !ctx.groupId;
    if (hasWelcomePanel || noActiveChat) {
      exiting = true;
      try {
        onExitToFolio?.();
      } finally {
        setTimeout(() => (exiting = false), 150);
      }
    }
  }

  function scheduleCheck() {
    if (rafId || signal?.aborted) return;
    if (typeof requestAnimationFrame === "function") {
      rafId = requestAnimationFrame(checkWelcome);
    } else {
      checkWelcome();
    }
  }

  function attachChatObserver() {
    if (chatObserver || typeof MutationObserver !== "function") return;
    const chat = typeof document !== "undefined" ? document.getElementById("chat") : null;
    if (!chat) return;
    // Strictly scoped direct childList only — never subtree: true or document.body.
    chatObserver = new MutationObserver(scheduleCheck);
    chatObserver.observe(chat, { childList: true });
  }

  function onClickCapture(e) {
    if (!isReading?.()) return;
    const closeBtn = e.target?.closest?.("#option_close_chat");
    if (!closeBtn) return;
    e.preventDefault();
    e.stopPropagation();
    onExitToFolio?.();
  }

  const ctx = context?.();
  const evName = ctx?.eventTypes?.CHAT_CHANGED;
  if (evName && ctx?.eventSource?.on) {
    ctx.eventSource.on(evName, scheduleCheck);
  }
  if (typeof document !== "undefined") {
    document.addEventListener("click", onClickCapture, { capture: true, signal });
  }
  attachChatObserver();

  function destroy() {
    if (rafId && typeof cancelAnimationFrame === "function") cancelAnimationFrame(rafId);
    rafId = 0;
    chatObserver?.disconnect();
    chatObserver = null;
    if (evName && ctx?.eventSource) {
      (ctx.eventSource.removeListener ?? ctx.eventSource.off)?.call(
        ctx.eventSource,
        evName,
        scheduleCheck,
      );
    }
  }

  signal?.addEventListener("abort", destroy, { once: true });
  return { attachChatObserver, checkNow: checkWelcome, destroy };
}
