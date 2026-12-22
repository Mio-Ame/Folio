// Worldbook Organizer high-frequency store: groups, display-by-character-name,
// memory-book collapse, DB control-item read-only protection, and 15-step undo stack.
const MAX_UNDO = 15;
const DB_CONTROL_RE =
  /^\s*(?:\[?(?:DB|SQL|MVU|SCHEMA|TABLE|DATABASE|INITVAR|UPDATEVARIABLE|数据库|变量表|表格控制|状态表控制)\]?)/i;
const MEMORY_BOOK_RE = /(?:记忆书|记忆库|总结|摘要|memory|summary|recap|chronicle)/i;

export function isDbControlEntry(entry) {
  const comment = String(entry?.comment || "").trim();
  const keys = Array.isArray(entry?.key) ? entry.key.join(" ") : String(entry?.key || "");
  return DB_CONTROL_RE.test(comment) || /^\s*(?:__db__|db_schema|mvu_control)/i.test(keys);
}

export function isMemoryBook(name) {
  return MEMORY_BOOK_RE.test(String(name || ""));
}

export function readExternalWboSettings(ctx) {
  const bag = ctx?.extensionSettings ?? ctx?.extension_settings ?? {};
  return bag.worldbook_organizer || null;
}

export function dispatchWboEvent(name, detail = {}) {
  try {
    if (typeof window !== "undefined" && typeof CustomEvent === "function") {
      window.dispatchEvent(new CustomEvent(name, { detail }));
    }
  } catch {
    // Keep pure Node tests error-free.
  }
}

export function createWorldbookStore({ db, context } = {}) {
  let meta = {
    id: "default",
    groups: [],
    assignments: {},
    aliases: {},
    globalHiddenGroupIds: [],
    editorHiddenGroupIds: [],
    showByCharName: true,
    collapseMemoryBooks: true,
    extraSaveBooks: {}, // `${charId}::${file}` -> string[]
    entryGroups: {}, // worldName -> { [uid]: groupName }
  };
  const undoStack = [];

  async function loadMeta() {
    const saved = await db?.get("woMeta", "default").catch(() => null);
    if (saved) meta = { ...meta, ...saved };
    // Read-only fallback from external extension settings if Folio has no local groups yet.
    const ext = readExternalWboSettings(context?.());
    if (ext && !meta.groups.length && Array.isArray(ext.groups)) {
      meta.groups = ext.groups.map((g) => ({ ...g }));
      meta.assignments = { ...(ext.assignments || {}), ...meta.assignments };
      meta.aliases = { ...(ext.aliases || {}), ...meta.aliases };
    }
    return meta;
  }

  async function saveMeta(reason = "update") {
    meta.updatedAt = Date.now();
    await db?.put("woMeta", structuredClone(meta));
    dispatchWboEvent("wbo:settings-updated", { reason });
    return meta;
  }

  function pushUndo(snapshot) {
    undoStack.push(structuredClone(snapshot));
    if (undoStack.length > MAX_UNDO) undoStack.shift();
  }

  function popUndo() {
    return undoStack.pop() || null;
  }

  function displayNameFor(worldName, characters = []) {
    if (meta.aliases?.[worldName]) return meta.aliases[worldName];
    if (meta.showByCharName) {
      const owner = characters.find((c) => c?.data?.extensions?.world === worldName);
      if (owner?.name) return `${owner.name} · ${worldName}`;
    }
    return worldName;
  }

  function addGroup(name, color = "#5b89b8") {
    const clean = String(name || "").trim();
    if (!clean) return null;
    const g = { id: `wg_${Date.now().toString(36)}`, name: clean, color, collapsed: false };
    meta.groups.push(g);
    return g;
  }

  function assignBook(worldName, groupId) {
    if (!groupId) delete meta.assignments[worldName];
    else meta.assignments[worldName] = groupId;
  }

  function batchToggleEntries(entries = {}, uids = [], patch = {}) {
    const before = {};
    const changed = [];
    for (const uid of uids) {
      const key = String(uid);
      const entry = entries[key];
      if (!entry) continue;
      if (isDbControlEntry(entry)) continue; // Read-only protection for DB control items.
      before[key] = structuredClone(entry);
      if (typeof patch.disable === "boolean") entry.disable = patch.disable;
      if (typeof patch.constant === "boolean") entry.constant = patch.constant;
      if (typeof patch.excludeRecursion === "boolean") entry.excludeRecursion = patch.excludeRecursion;
      if (typeof patch.preventRecursion === "boolean") entry.preventRecursion = patch.preventRecursion;
      changed.push(key);
    }
    if (changed.length) pushUndo({ type: "entries", before });
    return { changedCount: changed.length, changed, protectedSkipped: uids.length - changed.length };
  }

  function applyUndoToEntries(entries = {}) {
    const item = popUndo();
    if (!item || item.type !== "entries") return false;
    for (const [uid, prev] of Object.entries(item.before || {})) {
      entries[uid] = prev;
    }
    return true;
  }

  return {
    getMeta: () => meta,
    loadMeta,
    saveMeta,
    displayNameFor,
    addGroup,
    assignBook,
    batchToggleEntries,
    pushUndo,
    popUndo,
    applyUndoToEntries,
    undoCount: () => undoStack.length,
    isDbControlEntry,
    isMemoryBook,
  };
}
