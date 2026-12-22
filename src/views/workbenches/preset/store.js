// Preset workbench store: offline draft editing isolated from live chat preset + 15-step undo stack.
const MAX_UNDO = 15;

export function createPresetStore({ db } = {}) {
  const undoStack = [];
  let drafts = [];
  let activeDraftId = "";

  async function loadDrafts() {
    const rows = (await db?.all("presetDrafts")) || [];
    drafts = rows.filter((r) => r && !r.deleted).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    return drafts;
  }

  function pushUndo(draft) {
    undoStack.push(structuredClone(draft));
    if (undoStack.length > MAX_UNDO) undoStack.shift();
  }

  async function createOfflineDraft({ name = "离线预设草稿", prompts = [], raw = null } = {}) {
    const draft = {
      id: `pre_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      name: String(name || "离线草稿").slice(0, 60),
      prompts: Array.isArray(prompts) ? structuredClone(prompts) : [],
      raw: raw ? structuredClone(raw) : null,
      updatedAt: Date.now(),
    };
    await db?.put("presetDrafts", draft);
    drafts.unshift(draft);
    activeDraftId = draft.id;
    return draft;
  }

  async function togglePromptEntry(draftId, identifier) {
    const draft = drafts.find((d) => d.id === draftId);
    if (!draft) return null;
    pushUndo(draft);
    draft.prompts = draft.prompts.map((p) =>
      p.identifier === identifier ? { ...p, enabled: p.enabled === false } : p,
    );
    draft.updatedAt = Date.now();
    await db?.put("presetDrafts", structuredClone(draft));
    return draft;
  }

  async function updatePromptContent(draftId, identifier, content) {
    const draft = drafts.find((d) => d.id === draftId);
    if (!draft) return null;
    pushUndo(draft);
    draft.prompts = draft.prompts.map((p) =>
      p.identifier === identifier ? { ...p, content: String(content ?? "") } : p,
    );
    draft.updatedAt = Date.now();
    await db?.put("presetDrafts", structuredClone(draft));
    return draft;
  }

  async function undo() {
    const prev = undoStack.pop();
    if (!prev) return null;
    const idx = drafts.findIndex((d) => d.id === prev.id);
    if (idx >= 0) drafts[idx] = prev;
    else drafts.unshift(prev);
    await db?.put("presetDrafts", structuredClone(prev));
    return prev;
  }

  async function removeDraft(id) {
    drafts = drafts.filter((d) => d.id !== id);
    await db?.delete("presetDrafts", id);
    if (activeDraftId === id) activeDraftId = drafts[0]?.id || "";
  }

  return {
    loadDrafts,
    getDrafts: () => drafts,
    getActiveDraftId: () => activeDraftId,
    setActiveDraftId: (id) => (activeDraftId = id),
    createOfflineDraft,
    togglePromptEntry,
    updatePromptContent,
    undo,
    undoCount: () => undoStack.length,
    removeDraft,
  };
}
