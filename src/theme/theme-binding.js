// Per-card reading theme/snapshot binding and theme-scoped managed regex lifecycle.
export function createThemeBinding({ db, notify } = {}) {
  const managedStyles = new Map(); // themeId -> styleEl

  function applyManagedRegexNote(themeId, rules = []) {
    if (!themeId || !Array.isArray(rules) || !rules.length) return;
    // Record managed theme rules on global handle for safe inspection without mutating ST globals.
    if (typeof window !== "undefined") {
      window.__ST_FOLIO__ = window.__ST_FOLIO__ || {};
      window.__ST_FOLIO__.managedThemeRules = {
        themeId,
        count: rules.length,
        rules: rules.map((r) => ({ name: String(r.name || "rule"), enabled: r.enabled !== false })),
      };
    }
  }

  function applyThemeCss(themeId, cssText) {
    if (typeof document === "undefined") return;
    clearManaged();
    if (!cssText || typeof cssText !== "string") return;
    // Reject bare global tag !important rules in community theme CSS.
    if (/(?:^|[\s{;])(?:\*|html|body|button|input|select)\s*\{[^}]*!important/i.test(cssText)) {
      notify?.("已拦截主题包中的全局 !important 样式以保护原生界面");
      return;
    }
    const style = document.createElement("style");
    style.id = "fl-theme-managed-css";
    style.dataset.flTheme = themeId;
    style.textContent = cssText;
    document.head.append(style);
    managedStyles.set(themeId, style);
  }

  function clearManaged() {
    for (const el of managedStyles.values()) el.remove();
    managedStyles.clear();
    if (typeof window !== "undefined" && window.__ST_FOLIO__) {
      delete window.__ST_FOLIO__.managedThemeRules;
    }
  }

  async function getCardBinding(charId) {
    if (!db || !charId) return null;
    try {
      return (await db.get("charMeta", charId)) || null;
    } catch {
      return null;
    }
  }

  async function saveCardBinding(charId, patch) {
    if (!db || !charId) return null;
    const prev = (await getCardBinding(charId)) || { id: charId };
    const next = { ...prev, ...patch, id: charId, updatedAt: Date.now() };
    await db.put("charMeta", next);
    return next;
  }

  function destroy() {
    clearManaged();
  }

  return {
    applyThemeCss,
    applyManagedRegexNote,
    clearManaged,
    getCardBinding,
    saveCardBinding,
    destroy,
  };
}
