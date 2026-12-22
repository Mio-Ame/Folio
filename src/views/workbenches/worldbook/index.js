// Worldbook Organizer high-frequency workbench UI.
import { createWorldbookStore, dispatchWboEvent } from "./store.js";
import { renderWorldbookEntries } from "./entries.js";
import { esc, btn } from "../../ui.js";

export function createWorldbookWorkbench(api) {
  const store = createWorldbookStore({ db: api.db, context: api.context });
  let activeBook = "";
  let bookData = null;
  let selectedUids = new Set();
  let filterGroup = "all";
  let initialized = false;

  function listWorldNames() {
    const ctx = api.context?.() || {};
    if (Array.isArray(ctx.worldNames) && ctx.worldNames.length) return ctx.worldNames;
    if (typeof document === "undefined") return [];
    return [...(document.querySelector("#world_info")?.options || [])]
      .map((o) => o.textContent?.trim())
      .filter(Boolean);
  }

  async function fetchBook(name) {
    if (!name) return null;
    const ctx = api.context?.() || {};
    const res = await fetch("/api/worldinfo/get", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(ctx.getRequestHeaders?.() || {}) },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error(`读取世界书失败（${res.status}）`);
    return res.json();
  }

  async function saveBook(name, data) {
    const ctx = api.context?.() || {};
    const res = await fetch("/api/worldinfo/edit", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(ctx.getRequestHeaders?.() || {}) },
      body: JSON.stringify({ name, data }),
    });
    if (!res.ok) throw new Error(`保存世界书失败（${res.status}）`);
    dispatchWboEvent("wbo:entries-updated", { worldName: name });
  }

  async function render(container) {
    if (!initialized) {
      await store.loadMeta();
      initialized = true;
    }
    const meta = store.getMeta();
    const ctx = api.context?.() || {};
    const chars = ctx.characters || [];
    const curChar = chars[ctx.characterId];
    const saveKey = curChar ? `${curChar.avatar}::${ctx.chatId || curChar.chat || "default"}` : "";
    const extraBooks = saveKey ? meta.extraSaveBooks?.[saveKey] || [] : [];
    const names = listWorldNames();
    if (!activeBook && names.length) {
      activeBook = curChar?.data?.extensions?.world || names[0];
    }

    const normalBooks = [];
    const memoryBooks = [];
    for (const name of names) {
      if (filterGroup !== "all" && meta.assignments[name] !== filterGroup) continue;
      if (meta.collapseMemoryBooks && store.isMemoryBook(name)) memoryBooks.push(name);
      else normalBooks.push(name);
    }

    const bookOption = (name) =>
      `<option value="${esc(name)}" ${name === activeBook ? "selected" : ""}>${esc(store.displayNameFor(name, chars))}</option>`;

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px">
          <b>世界书工作台</b>
          <small>支持分组、按角色名显示、记忆书自动折叠、DB 控制项只读保护与 15 步撤回。</small>
        </div>
        <span class="fl-row" style="gap:4px">
          ${btn("wb-undo", `撤回(${store.undoCount()})`, "fl-soft")}
          ${btn("wb-open-adv", "缝合/对比", "fl-primary")}
        </span>
      </div>
      <div class="fl-row fl-scroll" style="gap:6px;margin:8px 0">
        ${btn("wb-grp:all", "全部", filterGroup === "all" ? "fl-primary" : "fl-soft")}
        ${meta.groups.map((g) => btn("wb-grp:" + g.id, esc(g.name), filterGroup === g.id ? "fl-primary" : "fl-soft")).join("")}
        ${btn("wb-add-grp", "+ 分组", "fl-soft")}
        ${btn("wb-toggle-charname", meta.showByCharName ? "按角色名:开" : "按角色名:关", "fl-soft")}
      </div>
      <div class="fl-row" style="gap:6px">
        <select id="fl-wb-select" class="fl-field fl-grow">
          ${normalBooks.map(bookOption).join("")}
          ${memoryBooks.length ? `<optgroup label="记忆书（已折叠 ${memoryBooks.length} 本）">${memoryBooks.map(bookOption).join("")}</optgroup>` : ""}
        </select>
        ${btn("wb-load", "读取", "fl-primary")}
        ${saveKey && activeBook ? btn("wb-bind-extra", extraBooks.includes(activeBook) ? "取消本档挂载" : "挂载本档", "fl-soft") : ""}
      </div>
      ${extraBooks.length ? `<small class="fl-muted">一档多书（当前存档额外挂载）：${extraBooks.map(esc).join("、")}</small>` : ""}
      <div id="fl-wb-entries" style="margin-top:10px">
        ${bookData
          ? renderWorldbookEntries({
              entries: bookData.entries,
              worldName: activeBook,
              entryGroupMap: meta.entryGroups?.[activeBook] || {},
              selectedUids,
            })
          : '<p class="fl-muted">点击「读取」加载当前世界书条目；亦可直接进入「缝合/对比」打开深度工坊。</p>'}
      </div>
    </div>`;

    container.onchange = (e) => {
      if (e.target.id === "fl-wb-select") {
        activeBook = e.target.value;
        selectedUids.clear();
        bookData = null;
      } else if (e.target.dataset?.wbUid) {
        const uid = e.target.dataset.wbUid;
        if (e.target.checked) selectedUids.add(uid);
        else selectedUids.delete(uid);
      }
    };

    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, ...rest] = el.dataset.act.split(":");
      const val = rest.join(":");
      try {
        if (act === "wb-grp") {
          filterGroup = val;
          await render(container);
        } else if (act === "wb-add-grp") {
          const name = prompt("请输入新世界书分组名称");
          if (name?.trim()) {
            store.addGroup(name.trim());
            await store.saveMeta("add-group");
            await render(container);
          }
        } else if (act === "wb-toggle-charname") {
          meta.showByCharName = !meta.showByCharName;
          await store.saveMeta("toggle-charname");
          await render(container);
        } else if (act === "wb-bind-extra" && saveKey && activeBook) {
          const cur = new Set(meta.extraSaveBooks[saveKey] || []);
          if (cur.has(activeBook)) cur.delete(activeBook);
          else cur.add(activeBook);
          meta.extraSaveBooks[saveKey] = [...cur];
          await store.saveMeta("extra-save-books");
          api.notify(cur.has(activeBook) ? "已挂载至当前存档" : "已取消挂载");
          await render(container);
        } else if (act === "wb-load" && activeBook) {
          bookData = await fetchBook(activeBook);
          selectedUids.clear();
          await render(container);
        } else if (act === "wb-open-adv") {
          await api.openLazyModule?.("wo-advanced", container);
        } else if (act === "wb-undo" && bookData) {
          if (store.applyUndoToEntries(bookData.entries)) {
            await saveBook(activeBook, bookData);
            api.notify("已撤回上一步世界书修改");
            await render(container);
          }
        } else if (act === "wb-batch" && bookData) {
          const uids = selectedUids.size ? [...selectedUids] : Object.keys(bookData.entries || {});
          const patch =
            val === "green"
              ? { constant: false }
              : val === "blue"
                ? { constant: true }
                : val === "on"
                  ? { disable: false }
                  : val === "off"
                    ? { disable: true }
                    : { excludeRecursion: true, preventRecursion: true };
          const res = store.batchToggleEntries(bookData.entries, uids, patch);
          if (res.changedCount > 0) {
            await saveBook(activeBook, bookData);
            api.notify(`已更新 ${res.changedCount} 条${res.protectedSkipped ? `（已跳过 ${res.protectedSkipped} 条保护项）` : ""}`);
          } else {
            api.notify("没有可变更的条目");
          }
          await render(container);
        } else if (act === "wb-toggle-light" && bookData?.entries?.[val]) {
          store.batchToggleEntries(bookData.entries, [val], { constant: !bookData.entries[val].constant });
          await saveBook(activeBook, bookData);
          await render(container);
        } else if (act === "wb-toggle-on" && bookData?.entries?.[val]) {
          store.batchToggleEntries(bookData.entries, [val], { disable: !bookData.entries[val].disable });
          await saveBook(activeBook, bookData);
          await render(container);
        } else if (act === "wb-lib" && bookData?.entries?.[val]) {
          const entry = bookData.entries[val];
          await api.db?.put("notes", {
            id: `elib_${Date.now().toString(36)}`,
            kind: "entry-lib",
            title: entry.comment || `条目 #${val}`,
            text: String(entry.content || ""),
            updatedAt: Date.now(),
          });
          api.notify("已收入跨面板条目库");
        }
      } catch (err) {
        api.notify(err?.message || "世界书操作失败");
      }
    };
  }

  return { render, store };
}
