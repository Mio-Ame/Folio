// Lazy-loaded UI module for 5-in-1 Environment Snapshots.
import { createSnapshotEngine } from "./engine.js";
import { esc, btn, icon } from "../../views/ui.js";

export function createModule(deps = {}) {
  const engine = createSnapshotEngine(deps);
  let cache = [];

  async function render(container, api) {
    cache = await engine.list();
    const activeId = deps.settings?.activeSnapshotId || "";
    const curChar = deps.context?.()?.characters?.[deps.context?.()?.characterId];
    const binding = curChar && deps.db ? await deps.db.get("charMeta", curChar.avatar) : null;

    const rows = cache
      .map((s) => {
        const isActive = s.id === activeId;
        const isBound = binding?.boundSnapshotId === s.id;
        return `<div class="fl-wb-card ${isActive ? "fl-wb-active" : ""}">
          <div class="fl-between">
            <div class="fl-col" style="gap:2px">
              <b>${esc(s.name)}${isActive ? ' <span class="fl-pill-tag">当前</span>' : ""}${isBound ? ' <span class="fl-pill-tag">已绑本卡</span>' : ""}</b>
              <small class="fl-cut">预设：${esc(s.presetName || "当前")} · 世界书 ${s.globalWorldbooks?.length || 0} 全局 · 积木 ${s.personaSnippetIds?.length || 0} 条</small>
            </div>
            <span class="fl-line-val fl-row" style="gap:6px">
              ${btn("snap-apply:" + s.id, "切换", isActive ? "fl-soft" : "fl-primary")}
              ${curChar ? btn("snap-bind:" + s.id, isBound ? "解绑" : "绑本卡", "fl-soft") : ""}
              ${btn("snap-del:" + s.id, icon("x", 15), "fl-icon", "删除快照")}
            </span>
          </div>
        </div>`;
      })
      .join("");

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px">
          <b>五合一环境快照</b>
          <small>打包记录预设、世界书、人设积木与 API/Key 组合，进卡自动切换、离卡自动还原。</small>
        </div>
        ${engine.getRestorePending() ? btn("snap-restore", "还原全局", "fl-soft") : ""}
      </div>
      <div class="fl-row" style="gap:8px;margin-top:10px">
        <input type="text" id="fl-snap-name" class="fl-field fl-grow" spellcheck="false" placeholder="新快照名称（如：古风长篇档）">
        ${btn("snap-save", "存为新快照", "fl-primary")}
      </div>
      <div class="fl-wb-list">${rows || '<p class="fl-muted">暂无快照，点击上方将当前状态打包保存。</p>'}</div>
    </div>`;

    container.onclick = async (e) => {
      const actEl = e.target.closest("[data-act]");
      if (!actEl) return;
      const [name, ...rest] = actEl.dataset.act.split(":");
      const id = rest.join(":");
      try {
        if (name === "snap-save") {
          const input = container.querySelector("#fl-snap-name");
          const snap = engine.captureLive({ name: input?.value?.trim() || `快照 ${cache.length + 1}` });
          await engine.upsert(snap);
          api?.notify?.("已保存环境快照：" + snap.name);
          await render(container, api);
        } else if (name === "snap-apply") {
          const snap = cache.find((x) => x.id === id);
          if (snap) {
            await engine.applySnapshot(snap);
            api?.notify?.("已切换至：" + snap.name);
            await render(container, api);
          }
        } else if (name === "snap-bind" && curChar) {
          const prev = (await deps.db?.get("charMeta", curChar.avatar)) || { id: curChar.avatar };
          const nextId = prev.boundSnapshotId === id ? "" : id;
          await deps.db?.put("charMeta", { ...prev, boundSnapshotId: nextId, updatedAt: Date.now() });
          api?.notify?.(nextId ? "已绑定至当前角色卡" : "已解除角色卡绑定");
          await render(container, api);
        } else if (name === "snap-del") {
          await engine.remove(id);
          api?.notify?.("已删除快照");
          await render(container, api);
        } else if (name === "snap-restore") {
          await engine.restoreGlobal();
          api?.notify?.("已还原全局环境");
          await render(container, api);
        }
      } catch (err) {
        api?.notify?.(err?.message || "操作失败");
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
    restoreGlobal: engine.restoreGlobal,
  };
}
