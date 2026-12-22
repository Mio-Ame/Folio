import {
  btn,
  esc,
  icon
} from "./chunk-5BM6LYPD.js";

// src/modules/env-snapshot/engine.js
function createSnapshotEngine({ db, context, settings, save, bus } = {}) {
  let seq = 0;
  let restoreSnapshot = null;
  function captureLive({ name = "\u65B0\u5FEB\u7167", personaOverride = "" } = {}) {
    const ctx = context?.() || {};
    let presetName = "";
    let globalWorldbooks = [];
    if (typeof document !== "undefined") {
      const presetSel = [...document.querySelectorAll("select[data-preset-manager-for]")].find(
        (el) => el.dataset.presetManagerFor === ctx.mainApi
      );
      presetName = presetSel?.selectedOptions?.[0]?.textContent?.trim() || "";
      globalWorldbooks = [...document.querySelector("#world_info")?.selectedOptions || []].map(
        (opt) => opt.textContent?.trim() || opt.value
      );
    }
    const card = ctx.characters?.[ctx.characterId];
    const charWorld = card?.data?.extensions?.world || "";
    const now = Date.now();
    return {
      id: `snap_${now.toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      name: String(name || "\u672A\u547D\u540D\u5FEB\u7167").slice(0, 50),
      presetName,
      presetEntryOverrides: {},
      globalWorldbooks,
      charWorldbooks: charWorld ? [charWorld] : [],
      personaBaseId: ctx.name1 || settings?.persona?.baseId || "",
      personaSnippetIds: [...settings?.persona?.enabledIds || []],
      personaOverride: String(personaOverride || ""),
      apiProfileId: settings?.api?.activeProfileId || "",
      keyId: settings?.api?.activeKeyId || "",
      updatedAt: now
    };
  }
  async function list() {
    if (!db) return [];
    const rows = await db.all("snapshots") || [];
    return rows.filter((r) => r && !r.deleted).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }
  async function upsert(snapshot) {
    if (!snapshot?.id) throw new Error("\u5FEB\u7167\u7F3A\u5C11 ID");
    const next = { ...snapshot, updatedAt: Date.now() };
    await db?.put("snapshots", next);
    bus?.emit("snapshot:changed", { id: next.id });
    return next;
  }
  async function remove(id) {
    await db?.delete("snapshots", id);
    if (settings?.activeSnapshotId === id) {
      delete settings.activeSnapshotId;
      save?.();
    }
    bus?.emit("snapshot:changed", { id, removed: true });
  }
  async function applySnapshot(snapshot, { isCardBind = false } = {}) {
    if (!snapshot) return { applied: false, reason: "missing" };
    const ticket = ++seq;
    if (isCardBind && !restoreSnapshot) {
      restoreSnapshot = captureLive({ name: "__auto_restore__" });
    }
    const ctx = context?.() || {};
    if (ticket !== seq) return { applied: false, reason: "stale" };
    if (typeof document !== "undefined" && snapshot.presetName) {
      const sel = [...document.querySelectorAll("select[data-preset-manager-for]")].find(
        (el) => el.dataset.presetManagerFor === ctx.mainApi
      );
      if (sel) {
        const opt = [...sel.options].find(
          (o) => o.textContent?.trim() === snapshot.presetName || o.value === snapshot.presetName
        );
        if (opt && sel.value !== opt.value) {
          sel.value = opt.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
    }
    if (ticket !== seq) return { applied: false, reason: "stale" };
    if (settings) {
      settings.persona = {
        ...settings.persona || {},
        baseId: snapshot.personaBaseId || settings.persona?.baseId || "",
        enabledIds: [...snapshot.personaSnippetIds || []]
      };
      if (snapshot.apiProfileId) {
        settings.api = {
          ...settings.api || {},
          activeProfileId: snapshot.apiProfileId,
          activeKeyId: snapshot.keyId || ""
        };
      }
      settings.activeSnapshotId = snapshot.id;
      save?.();
    }
    bus?.emit("snapshot:applied", {
      id: snapshot.id,
      name: snapshot.name,
      isCardBind,
      personaOverride: snapshot.personaOverride || ""
    });
    return { applied: true, id: snapshot.id, ticket };
  }
  async function applyCardBinding(charId) {
    if (!db || !charId) return false;
    const meta = await db.get("charMeta", charId);
    const snapId = meta?.boundSnapshotId;
    if (!snapId) {
      if (restoreSnapshot) {
        const back = restoreSnapshot;
        restoreSnapshot = null;
        await applySnapshot(back, { isCardBind: false });
        return true;
      }
      return false;
    }
    const snap = await db.get("snapshots", snapId);
    if (!snap) return false;
    const res = await applySnapshot(snap, { isCardBind: true });
    return res.applied;
  }
  async function restoreGlobal() {
    if (!restoreSnapshot) return false;
    const back = restoreSnapshot;
    restoreSnapshot = null;
    await applySnapshot(back, { isCardBind: false });
    return true;
  }
  function releaseCache() {
  }
  return {
    captureLive,
    list,
    upsert,
    remove,
    applySnapshot,
    applyCardBinding,
    restoreGlobal,
    releaseCache,
    getRestorePending: () => Boolean(restoreSnapshot),
    getSeq: () => seq
  };
}

// src/modules/env-snapshot/index.js
function createModule(deps = {}) {
  const engine = createSnapshotEngine(deps);
  let cache = [];
  async function render(container, api) {
    cache = await engine.list();
    const activeId = deps.settings?.activeSnapshotId || "";
    const curChar = deps.context?.()?.characters?.[deps.context?.()?.characterId];
    const binding = curChar && deps.db ? await deps.db.get("charMeta", curChar.avatar) : null;
    const rows = cache.map((s) => {
      const isActive = s.id === activeId;
      const isBound = binding?.boundSnapshotId === s.id;
      return `<div class="fl-wb-card ${isActive ? "fl-wb-active" : ""}">
          <div class="fl-between">
            <div class="fl-col" style="gap:2px">
              <b>${esc(s.name)}${isActive ? ' <span class="fl-pill-tag">\u5F53\u524D</span>' : ""}${isBound ? ' <span class="fl-pill-tag">\u5DF2\u7ED1\u672C\u5361</span>' : ""}</b>
              <small class="fl-cut">\u9884\u8BBE\uFF1A${esc(s.presetName || "\u5F53\u524D")} \xB7 \u4E16\u754C\u4E66 ${s.globalWorldbooks?.length || 0} \u5168\u5C40 \xB7 \u79EF\u6728 ${s.personaSnippetIds?.length || 0} \u6761</small>
            </div>
            <span class="fl-line-val fl-row" style="gap:6px">
              ${btn("snap-apply:" + s.id, "\u5207\u6362", isActive ? "fl-soft" : "fl-primary")}
              ${curChar ? btn("snap-bind:" + s.id, isBound ? "\u89E3\u7ED1" : "\u7ED1\u672C\u5361", "fl-soft") : ""}
              ${btn("snap-del:" + s.id, icon("x", 15), "fl-icon", "\u5220\u9664\u5FEB\u7167")}
            </span>
          </div>
        </div>`;
    }).join("");
    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px">
          <b>\u4E94\u5408\u4E00\u73AF\u5883\u5FEB\u7167</b>
          <small>\u6253\u5305\u8BB0\u5F55\u9884\u8BBE\u3001\u4E16\u754C\u4E66\u3001\u4EBA\u8BBE\u79EF\u6728\u4E0E API/Key \u7EC4\u5408\uFF0C\u8FDB\u5361\u81EA\u52A8\u5207\u6362\u3001\u79BB\u5361\u81EA\u52A8\u8FD8\u539F\u3002</small>
        </div>
        ${engine.getRestorePending() ? btn("snap-restore", "\u8FD8\u539F\u5168\u5C40", "fl-soft") : ""}
      </div>
      <div class="fl-row" style="gap:8px;margin-top:10px">
        <input type="text" id="fl-snap-name" class="fl-field fl-grow" spellcheck="false" placeholder="\u65B0\u5FEB\u7167\u540D\u79F0\uFF08\u5982\uFF1A\u53E4\u98CE\u957F\u7BC7\u6863\uFF09">
        ${btn("snap-save", "\u5B58\u4E3A\u65B0\u5FEB\u7167", "fl-primary")}
      </div>
      <div class="fl-wb-list">${rows || '<p class="fl-muted">\u6682\u65E0\u5FEB\u7167\uFF0C\u70B9\u51FB\u4E0A\u65B9\u5C06\u5F53\u524D\u72B6\u6001\u6253\u5305\u4FDD\u5B58\u3002</p>'}</div>
    </div>`;
    container.onclick = async (e) => {
      const actEl = e.target.closest("[data-act]");
      if (!actEl) return;
      const [name, ...rest] = actEl.dataset.act.split(":");
      const id = rest.join(":");
      try {
        if (name === "snap-save") {
          const input = container.querySelector("#fl-snap-name");
          const snap = engine.captureLive({ name: input?.value?.trim() || `\u5FEB\u7167 ${cache.length + 1}` });
          await engine.upsert(snap);
          api?.notify?.("\u5DF2\u4FDD\u5B58\u73AF\u5883\u5FEB\u7167\uFF1A" + snap.name);
          await render(container, api);
        } else if (name === "snap-apply") {
          const snap = cache.find((x) => x.id === id);
          if (snap) {
            await engine.applySnapshot(snap);
            api?.notify?.("\u5DF2\u5207\u6362\u81F3\uFF1A" + snap.name);
            await render(container, api);
          }
        } else if (name === "snap-bind" && curChar) {
          const prev = await deps.db?.get("charMeta", curChar.avatar) || { id: curChar.avatar };
          const nextId = prev.boundSnapshotId === id ? "" : id;
          await deps.db?.put("charMeta", { ...prev, boundSnapshotId: nextId, updatedAt: Date.now() });
          api?.notify?.(nextId ? "\u5DF2\u7ED1\u5B9A\u81F3\u5F53\u524D\u89D2\u8272\u5361" : "\u5DF2\u89E3\u9664\u89D2\u8272\u5361\u7ED1\u5B9A");
          await render(container, api);
        } else if (name === "snap-del") {
          await engine.remove(id);
          api?.notify?.("\u5DF2\u5220\u9664\u5FEB\u7167");
          await render(container, api);
        } else if (name === "snap-restore") {
          await engine.restoreGlobal();
          api?.notify?.("\u5DF2\u8FD8\u539F\u5168\u5C40\u73AF\u5883");
          await render(container, api);
        }
      } catch (err) {
        api?.notify?.(err?.message || "\u64CD\u4F5C\u5931\u8D25");
      }
    };
  }
  function releaseCache() {
    cache = [];
    engine.releaseCache();
  }
  return {
    id: "env-snapshot",
    engine,
    render,
    releaseCache,
    destroy: releaseCache,
    applyCardBinding: engine.applyCardBinding,
    restoreGlobal: engine.restoreGlobal
  };
}
export {
  createModule
};
