// Dual-pane worldbook stitch & compare.
// All edits stay strictly inside the in-memory draft map; only saveToHost() writes back once.
export function createStitchDraft(leftBook = null, rightBook = null) {
  let draft = null;
  let dirty = false;

  function load(left, right) {
    leftBook = left;
    rightBook = right;
    const entries = {};
    let idx = 0;
    for (const entry of Object.values(left?.entries || {})) {
      entries[String(idx)] = { ...structuredClone(entry), uid: idx, _origin: "left" };
      idx++;
    }
    draft = { name: left?.name || "缝合草稿", entries, nextUid: idx };
    dirty = false;
    return draft;
  }

  function addFromRight(rightUid) {
    if (!draft || !rightBook?.entries?.[rightUid]) return null;
    const uid = draft.nextUid++;
    const cloned = { ...structuredClone(rightBook.entries[rightUid]), uid, _origin: "right" };
    draft.entries[String(uid)] = cloned;
    dirty = true;
    return cloned;
  }

  function removeEntry(uid) {
    if (!draft || !draft.entries[String(uid)]) return false;
    delete draft.entries[String(uid)];
    dirty = true;
    return true;
  }

  function compareKeys() {
    const leftSet = new Set(Object.values(leftBook?.entries || {}).map((e) => e.comment || e.key?.[0] || ""));
    const rightSet = new Set(Object.values(rightBook?.entries || {}).map((e) => e.comment || e.key?.[0] || ""));
    const onlyLeft = [...leftSet].filter((k) => k && !rightSet.has(k));
    const onlyRight = [...rightSet].filter((k) => k && !leftSet.has(k));
    const shared = [...leftSet].filter((k) => k && rightSet.has(k));
    return { onlyLeft, onlyRight, shared };
  }

  function buildPayload(targetName) {
    const cleanEntries = {};
    for (const [k, v] of Object.entries(draft?.entries || {})) {
      const copy = { ...v };
      delete copy._origin;
      cleanEntries[k] = copy;
    }
    return { name: targetName || draft?.name || "缝合世界书", data: { entries: cleanEntries } };
  }

  async function saveToHost(fetchFn, headers, targetName) {
    if (!draft) throw new Error("没有可保存的草稿");
    const payload = buildPayload(targetName);
    const res = await fetchFn("/api/worldinfo/edit", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`保存世界书失败（${res.status}）`);
    dirty = false;
    return payload.name;
  }

  function clear() {
    leftBook = null;
    rightBook = null;
    draft = null;
    dirty = false;
  }

  if (leftBook || rightBook) load(leftBook, rightBook);

  return {
    load,
    addFromRight,
    removeEntry,
    compareKeys,
    buildPayload,
    saveToHost,
    clear,
    isDirty: () => dirty,
    getDraft: () => draft,
  };
}
