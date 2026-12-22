// Preset Workbench UI: offline editing & import isolated from live active preset + 15-step undo.
import { createPresetStore } from "./store.js";
import { esc, btn, icon } from "../../ui.js";

export function createPresetWorkbench(api) {
  const store = createPresetStore({ db: api.db });
  let loaded = false;

  async function render(container) {
    if (!loaded) {
      await store.loadDrafts();
      loaded = true;
    }
    const drafts = store.getDrafts();
    const activeId = store.getActiveDraftId() || drafts[0]?.id || "";
    const cur = drafts.find((d) => d.id === activeId) || null;
    if (cur) store.setActiveDraftId(cur.id);

    const ctx = api.context?.() || {};
    const liveSel =
      typeof document !== "undefined"
        ? [...document.querySelectorAll("select[data-preset-manager-for]")].find(
            (el) => el.dataset.presetManagerFor === ctx.mainApi,
          )
        : null;
    const liveName = liveSel?.selectedOptions?.[0]?.textContent?.trim() || "未读取";

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px">
          <b>预设工作台（离线隔离编辑）</b>
          <small>当前对话预设：${esc(liveName)} · 导入和编辑草稿不会切走当前对话预设。</small>
        </div>
        ${btn("pre-undo", `撤回(${store.undoCount()})`, "fl-soft")}
      </div>
      <div class="fl-row" style="gap:6px;margin:10px 0;flex-wrap:wrap">
        <input type="file" id="fl-pre-import" accept=".json" style="display:none">
        ${btn("pre-import-btn", "离线导入 JSON", "fl-primary")}
        ${btn("pre-new", "新建空白草稿", "fl-soft")}
      </div>
      <div class="fl-row fl-scroll" style="gap:6px;margin-bottom:8px">
        ${drafts.map((d) => btn("pre-sel:" + d.id, esc(d.name), d.id === activeId ? "fl-primary" : "fl-soft")).join("") || '<small class="fl-muted">暂无离线草稿</small>'}
      </div>
      ${cur
        ? `<div class="fl-wb-card">
            <div class="fl-between">
              <b>${esc(cur.name)}</b>
              <span class="fl-row" style="gap:4px">
                ${btn("pre-export:" + cur.id, "导出", "fl-soft")}
                ${btn("pre-del:" + cur.id, icon("x", 15), "fl-icon", "删除草稿")}
              </span>
            </div>
            <div class="fl-wb-list" style="margin-top:8px">
              ${cur.prompts.length
                ? cur.prompts
                    .slice(0, 60)
                    .map(
                      (p) => `<div class="fl-between" style="padding:6px 0;border-bottom:1px solid var(--fl-border-color)">
                        <span class="fl-cut"><b>${esc(p.name || p.identifier)}</b></span>
                        ${btn("pre-tog:" + p.identifier, p.enabled === false ? "已关" : "开启", p.enabled === false ? "fl-soft" : "fl-primary")}
                      </div>`,
                    )
                    .join("")
                : '<p class="fl-muted">该草稿暂无可切换提示词条目。</p>'}
            </div>
          </div>`
        : ""}
    </div>`;

    container.onchange = async (e) => {
      if (e.target.id === "fl-pre-import") {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const json = JSON.parse(await file.text());
          const prompts = Array.isArray(json.prompts)
            ? json.prompts.map((p, i) => ({
                identifier: p.identifier || `p_${i}`,
                name: p.name || `条目 ${i + 1}`,
                enabled: p.enabled !== false,
                content: p.content || "",
              }))
            : [];
          await store.createOfflineDraft({
            name: file.name.replace(/\.json$/i, ""),
            prompts,
            raw: json,
          });
          api.notify("已离线导入预设草稿（未切换当前对话预设）");
          await render(container);
        } catch (err) {
          api.notify(err?.message || "导入预设失败");
        }
      }
    };

    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, ...rest] = el.dataset.act.split(":");
      const val = rest.join(":");
      if (act === "pre-import-btn") {
        container.querySelector("#fl-pre-import")?.click();
      } else if (act === "pre-new") {
        await store.createOfflineDraft({
          name: `草稿 ${drafts.length + 1}`,
          prompts: [{ identifier: "main", name: "主提示词", enabled: true, content: "" }],
        });
        await render(container);
      } else if (act === "pre-sel") {
        store.setActiveDraftId(val);
        await render(container);
      } else if (act === "pre-tog" && cur) {
        await store.togglePromptEntry(cur.id, val);
        await render(container);
      } else if (act === "pre-undo") {
        if (await store.undo()) {
          api.notify("已撤回上一步预设修改");
          await render(container);
        }
      } else if (act === "pre-del") {
        await store.removeDraft(val);
        await render(container);
      } else if (act === "pre-export" && cur) {
        const out = JSON.stringify({ ...(cur.raw || {}), name: cur.name, prompts: cur.prompts }, null, 2);
        const blob = new Blob([out], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${cur.name}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        api.notify("已导出预设 JSON");
      }
    };
  }

  return { render, store };
}
