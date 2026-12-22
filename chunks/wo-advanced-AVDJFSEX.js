import {
  btn,
  esc
} from "./chunk-5BM6LYPD.js";

// src/modules/wo-advanced/stitch.js
function createStitchDraft(leftBook = null, rightBook = null) {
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
    draft = { name: left?.name || "\u7F1D\u5408\u8349\u7A3F", entries, nextUid: idx };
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
    return { name: targetName || draft?.name || "\u7F1D\u5408\u4E16\u754C\u4E66", data: { entries: cleanEntries } };
  }
  async function saveToHost(fetchFn, headers, targetName) {
    if (!draft) throw new Error("\u6CA1\u6709\u53EF\u4FDD\u5B58\u7684\u8349\u7A3F");
    const payload = buildPayload(targetName);
    const res = await fetchFn("/api/worldinfo/edit", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`\u4FDD\u5B58\u4E16\u754C\u4E66\u5931\u8D25\uFF08${res.status}\uFF09`);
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
    getDraft: () => draft
  };
}

// src/modules/wo-advanced/diff-migrate.js
function computeWriteStrategy({ oldWorldName, targetAvatar, characters = [] }) {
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
      reason: `\u8BE5\u65E7\u4E16\u754C\u4E66\u88AB ${sharedCount} \u5F20\u89D2\u8272\u5361\u5171\u7528\uFF0C\u5DF2\u5F3A\u5236\u542F\u7528\u300C\u53E6\u5B58\u65B0\u4E66\u300D\u4FDD\u62A4\u3002`
    };
  }
  return {
    mode: "overwrite-in-place",
    sharedCount: bound.length || 1,
    sharedWith: [],
    canOverwrite: true,
    reason: "\u65E7\u4E16\u754C\u4E66\u4EC5\u7531\u5F53\u524D\u89D2\u8272\u72EC\u5360\uFF0C\u9ED8\u8BA4\u539F\u4F4D\u8986\u76D6\u4EE5\u9632\u526F\u672C\u589E\u6B96\u3002"
  };
}
function entryKey(entry) {
  return String(entry?.comment || (Array.isArray(entry?.key) ? entry.key.join(",") : "") || entry?.uid || "").trim();
}
function diffCards({ oldCard = {}, newCard = {}, oldEntries = {}, newEntries = {} }) {
  const fieldChanges = [];
  const fields = [
    ["description", oldCard?.data?.description || oldCard?.description || "", newCard?.data?.description || newCard?.description || ""],
    ["first_mes", oldCard?.data?.first_mes || oldCard?.first_mes || "", newCard?.data?.first_mes || newCard?.first_mes || ""],
    ["scenario", oldCard?.data?.scenario || oldCard?.scenario || "", newCard?.data?.scenario || newCard?.scenario || ""]
  ];
  for (const [field, before, after] of fields) {
    if (before !== after) {
      fieldChanges.push({ field, oldLen: before.length, newLen: after.length });
    }
  }
  const oldMap = /* @__PURE__ */ new Map();
  const newMap = /* @__PURE__ */ new Map();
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
    regexDiff: { oldCount: oldRegexCount, newCount: newRegexCount }
  };
}

// src/modules/wo-advanced/dedupe.js
function fingerprint(entry) {
  const content = String(entry?.content || "").replace(/\s+/g, "").toLowerCase();
  if (!content) return "";
  return `${content.length}:${content.slice(0, 80)}:${content.slice(-40)}`;
}
function computeBookSignature(bookData) {
  const fps = Object.values(bookData?.entries || {}).map(fingerprint).filter(Boolean).sort();
  return `${fps.length}|${fps.join("#")}`;
}
async function streamScanDuplicates({
  bookNames = [],
  loadBook,
  signal,
  onProgress = () => {
  }
} = {}) {
  const sigMap = /* @__PURE__ */ new Map();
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
    await new Promise((r) => setTimeout(r, 0));
  }
  const groups = [...sigMap.values()].filter((g) => g.length > 1);
  return { aborted: false, groups };
}

// src/modules/wo-advanced/index.js
function createModule(deps = {}) {
  let tab = "stitch";
  let scanAbort = null;
  let bookCache = /* @__PURE__ */ new Map();
  let lastDupes = [];
  let stitch = createStitchDraft();
  let statusMsg = "";
  function releaseCache() {
    scanAbort?.abort();
    scanAbort = null;
    bookCache.clear();
    lastDupes = [];
    stitch.clear();
    statusMsg = "";
  }
  async function loadBook(name, signal) {
    if (bookCache.has(name)) return bookCache.get(name);
    const ctx = deps.context?.() || {};
    const headers = { "Content-Type": "application/json", ...ctx.getRequestHeaders?.() || {} };
    const res = await fetch("/api/worldinfo/get", {
      method: "POST",
      headers,
      body: JSON.stringify({ name }),
      signal
    });
    if (!res.ok) throw new Error(`\u8BFB\u53D6\u4E16\u754C\u4E66\u5931\u8D25\uFF1A${name}`);
    const data = await res.json();
    if (bookCache.size >= 6) {
      const oldest = bookCache.keys().next().value;
      bookCache.delete(oldest);
    }
    bookCache.set(name, data);
    return data;
  }
  function worldNames() {
    const ctx = deps.context?.() || {};
    if (Array.isArray(ctx.worldNames) && ctx.worldNames.length) return ctx.worldNames;
    if (typeof document === "undefined") return [];
    return [...document.querySelector("#world_info")?.options || []].map((o) => o.textContent?.trim()).filter(Boolean);
  }
  function render(container, api) {
    const names = worldNames();
    const ctx = deps.context?.() || {};
    const card = ctx.characters?.[ctx.characterId];
    const oldWorld = card?.data?.extensions?.world || "";
    const strat = computeWriteStrategy({
      oldWorldName: oldWorld,
      targetAvatar: card?.avatar,
      characters: ctx.characters || []
    });
    const opts = names.map((n) => `<option value="${esc(n)}">${esc(n)}</option>`).join("");
    let body = "";
    if (tab === "stitch") {
      const draft = stitch.getDraft();
      body = `<div class="fl-row" style="gap:6px;flex-wrap:wrap">
        <select id="fl-wo-left" class="fl-field fl-grow">${opts}</select>
        <select id="fl-wo-right" class="fl-field fl-grow">${opts}</select>
        ${btn("woa-load-stitch", "\u8F7D\u5165\u5BF9\u6BD4", "fl-primary")}
      </div>
      <div class="fl-wb-card" style="margin-top:8px">
        <small>\u6240\u6709\u7F16\u8F91\u505C\u7559\u5728\u5185\u5B58\u8349\u7A3F\u4E2D\uFF0C\u4EC5\u70B9\u51FB\u300C\u4FDD\u5B58\u5230\u9152\u9986\u300D\u65F6\u5355\u6B21\u5199\u56DE\uFF0C\u7EDD\u4E0D\u5207\u6362\u5F53\u524D\u5BF9\u8BDD\u9884\u8BBE\u3002</small>
        <div class="fl-row" style="gap:8px;margin-top:8px">
          <span>\u8349\u7A3F\u6761\u76EE\uFF1A<b>${Object.keys(draft?.entries || {}).length}</b> \u6761</span>
          ${btn("woa-save-stitch", "\u4FDD\u5B58\u5230\u9152\u9986", "fl-soft")}
        </div>
      </div>`;
    } else if (tab === "diff") {
      body = `<div class="fl-wb-card">
        <b>\u5F53\u524D\u89D2\u8272\uFF1A${esc(card?.name || "\u672A\u6253\u5F00\u89D2\u8272")}</b>
        <p class="fl-muted">\u65E7\u4E16\u754C\u4E66\uFF1A${esc(oldWorld || "\u672A\u7ED1\u5B9A")} \xB7 \u7B56\u7565\uFF1A<b>${strat.mode === "overwrite-in-place" ? "\u72EC\u5360\u539F\u4F4D\u8986\u76D6" : strat.mode === "save-as-new" ? "\u5171\u7528\u5F3A\u5236\u53E6\u5B58\u65B0\u4E66" : "\u65B0\u5EFA\u4E16\u754C\u4E66"}</b></p>
        <small>${esc(strat.reason || "\u8BF7\u9009\u62E9\u65B0\u7248\u672C\u89D2\u8272\u5361 JSON \u8FDB\u884C\u5DEE\u5F02\u5BF9\u6BD4\u3002")}</small>
        <div class="fl-row" style="gap:8px;margin-top:10px">
          <input type="file" id="fl-woa-card-file" accept=".json" class="fl-field fl-grow">
        </div>
        <div id="fl-woa-diff-out" class="fl-muted" style="margin-top:8px"></div>
      </div>`;
    } else {
      body = `<div class="fl-wb-card">
        <div class="fl-between">
          <span>\u5171 ${names.length} \u672C\u4E16\u754C\u4E66</span>
          <span class="fl-row" style="gap:6px">
            ${btn("woa-scan-dupe", "\u5F00\u59CB\u6D41\u5F0F\u67E5\u91CD", "fl-primary")}
            ${btn("woa-abort-dupe", "\u4E2D\u6B62\u5E76\u91CA\u653E\u7F13\u5B58", "fl-soft")}
          </span>
        </div>
        <div class="fl-wb-list" style="margin-top:8px">
          ${lastDupes.length ? lastDupes.map((g) => `<div class="fl-wb-card"><b>\u7591\u4F3C\u91CD\u590D\u7EC4\uFF1A</b>${g.map(esc).join(" / ")}</div>`).join("") : `<p class="fl-muted">${esc(statusMsg || "\u5173\u95ED\u5F39\u7A97\u6216\u5207\u5230\u540E\u53F0\u4F1A\u81EA\u52A8\u4E2D\u6B62\u626B\u63CF\u5E76\u91CA\u653E\u5927 JSON \u7F13\u5B58\u3002")}</p>`}
        </div>
      </div>`;
    }
    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-segment">
        ${btn("woa-tab:stitch", "\u53CC\u680F\u7F1D\u5408", tab === "stitch" ? "fl-on" : "")}
        ${btn("woa-tab:diff", "\u6362\u5361\u5BF9\u6BD4", tab === "diff" ? "fl-on" : "")}
        ${btn("woa-tab:dedupe", "\u6D41\u5F0F\u53BB\u91CD", tab === "dedupe" ? "fl-on" : "")}
      </div>
      <div style="margin-top:10px">${body}</div>
    </div>`;
    container.onchange = async (e) => {
      if (e.target.id === "fl-woa-card-file") {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const newCard = JSON.parse(await file.text());
          const oldData = oldWorld ? await loadBook(oldWorld) : { entries: {} };
          const newEntries = newCard?.data?.character_book?.entries || {};
          const diff = diffCards({ oldCard: card, newCard, oldEntries: oldData.entries, newEntries });
          const out = container.querySelector("#fl-woa-diff-out");
          if (out) {
            out.innerHTML = `\u5B57\u6BB5\u53D8\u66F4 ${diff.fieldChanges.length} \u9879 \xB7 \u4E16\u754C\u4E66\u65B0\u589E ${diff.worldbookDiff.added.length} / \u4FEE\u6539 ${diff.worldbookDiff.modified.length} / \u79FB\u9664 ${diff.worldbookDiff.removed.length} \xB7 \u6B63\u5219 ${diff.regexDiff.oldCount} \u2192 ${diff.regexDiff.newCount}`;
          }
        } catch (err) {
          api?.notify?.(err?.message || "\u89E3\u6790\u65B0\u5361\u5931\u8D25");
        }
      }
    };
    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, val] = el.dataset.act.split(":");
      try {
        if (act === "woa-tab") {
          tab = val;
          render(container, api);
        } else if (act === "woa-load-stitch") {
          const left = container.querySelector("#fl-wo-left")?.value;
          const right = container.querySelector("#fl-wo-right")?.value;
          if (!left || !right) return;
          const [lb, rb] = await Promise.all([loadBook(left), loadBook(right)]);
          stitch.load({ name: left, ...lb }, { name: right, ...rb });
          const cmp = stitch.compareKeys();
          api?.notify?.(`\u5BF9\u6BD4\u5B8C\u6210\uFF1A\u5171\u540C ${cmp.shared.length} \u6761\uFF0C\u5DE6\u72EC\u6709 ${cmp.onlyLeft.length}\uFF0C\u53F3\u72EC\u6709 ${cmp.onlyRight.length}`);
          render(container, api);
        } else if (act === "woa-save-stitch") {
          const headers = deps.context?.()?.getRequestHeaders?.() || {};
          const savedName = await stitch.saveToHost(fetch, headers);
          api?.notify?.(`\u5DF2\u5355\u6B21\u5199\u56DE\u4E16\u754C\u4E66\uFF1A${savedName}`);
        } else if (act === "woa-scan-dupe") {
          scanAbort?.abort();
          scanAbort = new AbortController();
          statusMsg = "\u6B63\u5728\u626B\u63CF\u2026";
          render(container, api);
          const res = await streamScanDuplicates({
            bookNames: names,
            loadBook,
            signal: scanAbort.signal,
            onProgress: ({ done, total }) => {
              statusMsg = `\u5DF2\u626B\u63CF ${done}/${total}`;
            }
          });
          lastDupes = res.groups;
          statusMsg = res.aborted ? "\u626B\u63CF\u5DF2\u4E2D\u6B62" : `\u626B\u63CF\u5B8C\u6210\uFF0C\u53D1\u73B0 ${lastDupes.length} \u7EC4\u91CD\u590D\u4E16\u754C\u4E66`;
          render(container, api);
        } else if (act === "woa-abort-dupe") {
          releaseCache();
          statusMsg = "\u5DF2\u4E2D\u6B62\u626B\u63CF\u5E76\u91CA\u653E\u5927 JSON \u7F13\u5B58";
          render(container, api);
        }
      } catch (err) {
        api?.notify?.(err?.message || "\u64CD\u4F5C\u5931\u8D25");
      }
    };
  }
  return {
    id: "wo-advanced",
    render,
    releaseCache,
    destroy: releaseCache,
    computeWriteStrategy
  };
}
export {
  createModule
};
