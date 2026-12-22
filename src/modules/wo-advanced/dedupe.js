// Streaming duplicate worldbook detector with AbortController & safe rebind-before-delete.
function fingerprint(entry) {
  const content = String(entry?.content || "")
    .replace(/\s+/g, "")
    .toLowerCase();
  if (!content) return "";
  return `${content.length}:${content.slice(0, 80)}:${content.slice(-40)}`;
}

export function computeBookSignature(bookData) {
  const fps = Object.values(bookData?.entries || {})
    .map(fingerprint)
    .filter(Boolean)
    .sort();
  return `${fps.length}|${fps.join("#")}`;
}

export async function streamScanDuplicates({
  bookNames = [],
  loadBook,
  signal,
  onProgress = () => {},
} = {}) {
  const sigMap = new Map();
  const total = bookNames.length;
  for (let i = 0; i < total; i++) {
    if (signal?.aborted) return { aborted: true, groups: [] };
    const name = bookNames[i];
    const data = await loadBook(name, signal);
    if (signal?.aborted) return { aborted: true, groups: [] };
    const sig = computeBookSignature(data);
    if (sig && !sig.startsWith("0|")) {
      const list = sigMap.get(sig) || [];
      list.push(name);
      sigMap.set(sig, list);
    }
    onProgress({ done: i + 1, total, current: name });
    // Yield between books so mobile WebViews remain responsive.
    await new Promise((r) => setTimeout(r, 0));
  }
  const groups = [...sigMap.values()].filter((g) => g.length > 1);
  return { aborted: false, groups };
}

// Verify target rebind succeeds BEFORE deleting the redundant worldbook.
export async function safeRebindAndDelete({ oldName, newName, rebindFn, deleteFn }) {
  if (!oldName || !newName || oldName === newName) {
    throw new Error("改绑目标无效");
  }
  const rebound = await rebindFn(oldName, newName);
  if (!rebound) {
    throw new Error("改绑校验未通过，已取消删除原世界书");
  }
  const deleted = await deleteFn(oldName);
  if (!deleted) {
    throw new Error("已改绑至新书，但删除原书失败，请手动检查");
  }
  return { ok: true, oldName, newName };
}
