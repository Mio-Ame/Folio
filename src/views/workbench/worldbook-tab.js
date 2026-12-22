// Real read/write Worldbook workbench: shows BOTH character-bound and global worldbooks,
// lets user open any worldbook, view/search all entries, expand & edit title/keywords/content/
// green-blue light/position/depth/order, add/delete entries, and write directly to ST.
import { esc, btn, icon } from "../ui.js";

const POSITIONS = [
  [0, "角色定义前"],
  [1, "角色定义后"],
  [2, "作者注释前"],
  [3, "作者注释后"],
  [4, "@D 深度插入"],
];

export function createWorldbookTab(api) {
  let openBook = "";
  let bookData = null;
  let expandedUid = "";
  let query = "";

  function headers(ctx) {
    return { "Content-Type": "application/json", ...(ctx?.getRequestHeaders?.() || {}) };
  }

  function listGlobalBooks() {
    const sel = typeof document !== "undefined" ? document.querySelector("#world_info") : null;
    if (!sel) return [];
    return [...sel.options].map((o) => ({
      value: o.value,
      name: o.textContent?.trim() || o.value,
      selected: Boolean(o.selected),
    }));
  }

  async function loadBook(name) {
    const ctx = api.context?.() || {};
    const res = await fetch("/api/worldinfo/get", {
      method: "POST",
      headers: headers(ctx),
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error(`读取世界书失败（HTTP ${res.status}）`);
    bookData = await res.json();
    openBook = name;
    expandedUid = "";
  }

  async function saveBook(name, data) {
    const ctx = api.context?.() || {};
    const res = await fetch("/api/worldinfo/edit", {
      method: "POST",
      headers: headers(ctx),
      body: JSON.stringify({ name, data }),
    });
    if (!res.ok) throw new Error(`保存世界书失败（HTTP ${res.status}）`);
    try {
      if (typeof window !== "undefined" && typeof CustomEvent === "function") {
        window.dispatchEvent(new CustomEvent("wbo:entries-updated", { detail: { worldName: name } }));
      }
    } catch {
      // Ignore in Node tests.
    }
  }

  function renderEntryEditor(uid, entry) {
    const keys = Array.isArray(entry.key) ? entry.key.join(", ") : String(entry.key || "");
    const pos = Number(entry.position ?? 0);
    const depth = Number(entry.depth ?? 4);
    const order = Number(entry.order ?? 100);
    return `<div class="fl-wb-editor" data-edit-uid="${esc(uid)}">
      <label class="fl-wb-label">条目标题</label>
      <input type="text" class="fl-field" data-f="comment" spellcheck="false" value="${esc(entry.comment || "")}">
      <label class="fl-wb-label">触发关键词（逗号分隔）</label>
      <input type="text" class="fl-field" data-f="key" spellcheck="false" value="${esc(keys)}">
      <label class="fl-wb-label">条目正文</label>
      <textarea class="fl-field fl-area" data-f="content" spellcheck="false" rows="6">${esc(entry.content || "")}</textarea>
      <div class="fl-row" style="gap:6px;flex-wrap:wrap;margin-top:6px">
        <select class="fl-field fl-grow" data-f="position">
          ${POSITIONS.map(([v, label]) => `<option value="${v}" ${v === pos ? "selected" : ""}>${label}</option>`).join("")}
        </select>
        <label class="fl-row" style="gap:4px"><small>深度</small><input type="number" class="fl-field" style="width:60px" data-f="depth" value="${depth}"></label>
        <label class="fl-row" style="gap:4px"><small>顺序</small><input type="number" class="fl-field" style="width:64px" data-f="order" value="${order}"></label>
      </div>
      <div class="fl-row" style="gap:6px;margin-top:8px;justify-content:space-between">
        <div class="fl-row" style="gap:6px">
          ${btn("wb-light:" + uid, entry.constant ? "蓝灯（常驻）" : "绿灯（触发）", "fl-soft")}
          ${btn("wb-enable:" + uid, entry.disable ? "已关闭" : "已开启", entry.disable ? "fl-soft" : "fl-primary")}
        </div>
        <div class="fl-row" style="gap:6px">
          ${btn("wb-del:" + uid, "删除", "fl-soft")}
          ${btn("wb-save:" + uid, "保存条目", "fl-primary")}
        </div>
      </div>
    </div>`;
  }

  async function render(container) {
    const ctx = api.context?.() || {};
    const card = ctx.characters?.[ctx.characterId];
    const charWorld = card?.data?.extensions?.world || "";
    const globals = listGlobalBooks();

    if (openBook && bookData) {
      const entries = Object.entries(bookData.entries || {});
      const q = query.trim().toLowerCase();
      const filtered = q
        ? entries.filter(([, e]) =>
            `${e.comment || ""} ${Array.isArray(e.key) ? e.key.join(" ") : ""} ${e.content || ""}`
              .toLowerCase()
              .includes(q),
          )
        : entries;

      container.innerHTML = `<div class="fl-wb-section">
        <div class="fl-between">
          <div class="fl-row" style="gap:6px;min-width:0">
            ${btn("wb-back", icon("chevron-left", 17) + "返回", "fl-soft")}
            <b class="fl-cut">${esc(openBook)}</b>
          </div>
          ${btn("wb-new", "+ 新建条目", "fl-primary")}
        </div>
        <input type="search" id="fl-wb-q" class="fl-field" spellcheck="false" placeholder="搜索标题、关键词或正文…" value="${esc(query)}">
        <div class="fl-wb-list">${
          filtered.length
            ? filtered
                .map(([uid, e]) => {
                  const isOpen = expandedUid === uid;
                  const title = e.comment || (Array.isArray(e.key) && e.key[0]) || `条目 #${uid}`;
                  const badge = e.constant ? "蓝灯" : "绿灯";
                  return `<div class="fl-wb-card ${e.disable ? "fl-wb-dim" : ""}">
                    <button type="button" class="fl-wb-row fl-between" data-act="wb-expand:${esc(uid)}">
                      <span class="fl-cut"><b>${esc(title)}</b> <small class="fl-muted">${badge}${e.disable ? " · 关" : ""}</small></span>
                      <span class="fl-line-val">${icon(isOpen ? "chevron-down" : "chevron-right", 16)}</span>
                    </button>
                    ${isOpen ? renderEntryEditor(uid, e) : ""}
                  </div>`;
                })
                .join("")
            : '<p class="fl-muted">没有匹配的条目。</p>'
        }</div>
      </div>`;
    } else {
      container.innerHTML = `<div class="fl-wb-section">
        <label class="fl-wb-label">当前角色绑定世界书</label>
        ${charWorld
          ? `<div class="fl-wb-card fl-between">
               <button type="button" class="fl-wb-row fl-grow" data-act="wb-open:${esc(charWorld)}"><b class="fl-cut">${esc(charWorld)}</b></button>
               ${btn("wb-open:" + charWorld, "打开编辑", "fl-primary")}
             </div>`
          : '<p class="fl-muted">当前角色未绑定专属世界书。</p>'}

        <label class="fl-wb-label">全局世界书（点击开关或直接打开编辑）</label>
        <div class="fl-wb-list">${
          globals.length
            ? globals
                .map(
                  (g) => `<div class="fl-wb-card fl-between">
                    <button type="button" class="fl-wb-row fl-grow" data-act="wb-open:${esc(g.name)}"><span class="fl-cut"><b>${esc(g.name)}</b></span></button>
                    <span class="fl-row" style="gap:4px">
                      ${btn("wb-global:" + g.value, g.selected ? "已启用" : "未启用", g.selected ? "fl-primary" : "fl-soft")}
                      ${btn("wb-open:" + g.name, "条目", "fl-soft")}
                    </span>
                  </div>`,
                )
                .join("")
            : '<p class="fl-muted">当前酒馆暂无世界书。</p>'
        }</div>
      </div>`;
    }

    container.oninput = (e) => {
      if (e.target.id === "fl-wb-q") {
        query = e.target.value;
        render(container);
      }
    };

    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, ...rest] = el.dataset.act.split(":");
      const val = rest.join(":");
      try {
        if (act === "wb-open") {
          await loadBook(val);
          await render(container);
        } else if (act === "wb-back") {
          openBook = "";
          bookData = null;
          expandedUid = "";
          query = "";
          await render(container);
        } else if (act === "wb-global") {
          const sel = document.querySelector("#world_info");
          const opt = sel ? [...sel.options].find((o) => o.value === val) : null;
          if (opt) {
            opt.selected = !opt.selected;
            sel.dispatchEvent(new Event("change", { bubbles: true }));
            api.notify(opt.selected ? "已启用全局世界书" : "已关闭全局世界书");
            await render(container);
          }
        } else if (act === "wb-expand") {
          expandedUid = expandedUid === val ? "" : val;
          await render(container);
        } else if (act === "wb-light" && bookData?.entries?.[val]) {
          bookData.entries[val].constant = !bookData.entries[val].constant;
          await saveBook(openBook, bookData);
          await render(container);
        } else if (act === "wb-enable" && bookData?.entries?.[val]) {
          bookData.entries[val].disable = !bookData.entries[val].disable;
          await saveBook(openBook, bookData);
          await render(container);
        } else if (act === "wb-save" && bookData?.entries?.[val]) {
          const box = container.querySelector(`[data-edit-uid="${CSS.escape?.(val) || val}"]`);
          const entry = bookData.entries[val];
          if (box) {
            entry.comment = box.querySelector('[data-f="comment"]').value.trim();
            entry.key = box
              .querySelector('[data-f="key"]')
              .value.split(/[,，]/)
              .map((s) => s.trim())
              .filter(Boolean);
            entry.content = box.querySelector('[data-f="content"]').value;
            entry.position = Number(box.querySelector('[data-f="position"]').value) || 0;
            entry.depth = Number(box.querySelector('[data-f="depth"]').value) || 0;
            entry.order = Number(box.querySelector('[data-f="order"]').value) || 100;
          }
          await saveBook(openBook, bookData);
          api.notify("已写回酒馆世界书");
          await render(container);
        } else if (act === "wb-new" && bookData) {
          bookData.entries ??= {};
          const maxUid = Object.keys(bookData.entries).reduce((m, k) => Math.max(m, Number(k) || 0), -1);
          const nextUid = String(maxUid + 1);
          bookData.entries[nextUid] = {
            uid: Number(nextUid),
            comment: "新条目",
            key: [],
            content: "",
            constant: false,
            disable: false,
            position: 0,
            depth: 4,
            order: 100,
          };
          expandedUid = nextUid;
          await saveBook(openBook, bookData);
          await render(container);
        } else if (act === "wb-del" && bookData?.entries?.[val]) {
          if (!confirm("确定删除该世界书条目？")) return;
          delete bookData.entries[val];
          expandedUid = "";
          await saveBook(openBook, bookData);
          api.notify("已删除条目");
          await render(container);
        }
      } catch (err) {
        api.notify(err?.message || "世界书操作失败");
      }
    };
  }

  return { render, loadBook, saveBook };
}
