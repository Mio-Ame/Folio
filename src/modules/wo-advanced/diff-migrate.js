// Card update / swap diff & bidirectional migration engine.
// Safety rule: if the old worldbook is exclusively bound to this card, default to in-place overwrite
// (preventing duplicate sprawl). If shared across >=2 characters, lock in-place overwrite and require save-as-new.
export function computeWriteStrategy({ oldWorldName, targetAvatar, characters = [] }) {
  if (!oldWorldName) {
    return { mode: "create-new", sharedCount: 0, sharedWith: [], canOverwrite: false };
  }
  const bound = (characters || []).filter((c) => c?.data?.extensions?.world === oldWorldName);
  const others = bound.filter((c) => c.avatar !== targetAvatar);
  const sharedCount = bound.length;
  if (others.length > 0) {
    return {
      mode: "save-as-new",
      sharedCount,
      sharedWith: others.map((c) => c.name || c.avatar),
      canOverwrite: false,
      reason: `该旧世界书被 ${sharedCount} 张角色卡共用，已强制启用「另存新书」保护。`,
    };
  }
  return {
    mode: "overwrite-in-place",
    sharedCount: bound.length || 1,
    sharedWith: [],
    canOverwrite: true,
    reason: "旧世界书仅由当前角色独占，默认原位覆盖以防副本增殖。",
  };
}

function entryKey(entry) {
  return String(entry?.comment || (Array.isArray(entry?.key) ? entry.key.join(",") : "") || entry?.uid || "").trim();
}

export function diffCards({ oldCard = {}, newCard = {}, oldEntries = {}, newEntries = {} }) {
  const fieldChanges = [];
  const fields = [
    ["description", oldCard?.data?.description || oldCard?.description || "", newCard?.data?.description || newCard?.description || ""],
    ["first_mes", oldCard?.data?.first_mes || oldCard?.first_mes || "", newCard?.data?.first_mes || newCard?.first_mes || ""],
    ["scenario", oldCard?.data?.scenario || oldCard?.scenario || "", newCard?.data?.scenario || newCard?.scenario || ""],
  ];
  for (const [field, before, after] of fields) {
    if (before !== after) {
      fieldChanges.push({ field, oldLen: before.length, newLen: after.length });
    }
  }

  const oldMap = new Map();
  const newMap = new Map();
  for (const e of Object.values(oldEntries || {})) {
    const k = entryKey(e);
    if (k) oldMap.set(k, e);
  }
  for (const e of Object.values(newEntries || {})) {
    const k = entryKey(e);
    if (k) newMap.set(k, e);
  }

  const added = [];
  const removed = [];
  const modified = [];
  for (const [k, e] of newMap) {
    if (!oldMap.has(k)) added.push({ key: k, entry: e });
    else if (String(oldMap.get(k).content || "") !== String(e.content || "")) {
      modified.push({ key: k, oldEntry: oldMap.get(k), newEntry: e });
    }
  }
  for (const [k, e] of oldMap) {
    if (!newMap.has(k)) removed.push({ key: k, entry: e });
  }

  const oldRegexCount = oldCard?.data?.extensions?.regex_scripts?.length || 0;
  const newRegexCount = newCard?.data?.extensions?.regex_scripts?.length || 0;

  return {
    fieldChanges,
    worldbookDiff: { added, removed, modified },
    regexDiff: { oldCount: oldRegexCount, newCount: newRegexCount },
  };
}
