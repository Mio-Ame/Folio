// 5-in-1 Environment Snapshot tab persisted in FolioDB.notes (kind: "snapshot").
import { esc, btn, icon } from "../ui.js";

export function createSnapshotTab(api) {
  let list = [];
  let loaded = false;

  async function load() {
    const rows = (await api.db?.all("notes").catch(() => [])) || [];
    list = rows.filter((r) => r?.kind === "snapshot" && !r.deleted).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    loaded = true;
  }

  function capture(name) {
    const ctx = api.context?.() || {};
    const presetSel = [...document.querySelectorAll("select[data-preset-manager-for]")].find(
      (el) => el.dataset.presetManagerFor === ctx.mainApi,
    );
    const worlds = [...(document.querySelector("#world_info")?.selectedOptions || [])].map((o) => o.value);
    return {
      id: `snap_${Date.now().toString(36)}`,
      kind: "snapshot",
      name: String(name || `快照 ${list.length + 1}`).slice(0, 40),
      presetValue: presetSel?.value || "",
      presetLabel: presetSel?.selectedOptions?.[0]?.textContent?.trim() || "",
      globalWorlds: worlds,
      apiSource: ctx?.chatCompletionSettings?.chat_completion_source || "",
      personaName: ctx?.name1 || "",
      updatedAt: Date.now(),
    };
  }

  function apply(snap) {
    const ctx = api.context?.() || {};
    if (snap.presetValue) {
      const presetSel = [...document.querySelectorAll("select[data-preset-manager-for]")].find(
        (el) => el.dataset.presetManagerFor === ctx.mainApi,
      );
      if (presetSel) {
        presetSel.value = snap.presetValue;
        presetSel.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    const wiSel = document.querySelector("#world_info");
    if (wiSel && Array.isArray(snap.globalWorlds)) {
      const set = new Set(snap.globalWorlds);
      for (const o of wiSel.options) o.selected = set.has(o.value);
      wiSel.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (snap.apiSource && ctx?.chatCompletionSettings) {
      ctx.chatCompletionSettings.chat_completion_source = snap.apiSource;
      const srcSel = document.querySelector("#chat_completion_source");
      if (srcSel) {
        srcSel.value = snap.apiSource;
        srcSel.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    ctx?.saveSettingsDebounced?.();
  }

  async function render(container) {
    if (!loaded) await load();
    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-row" style="gap:6px">
        <input type="text" id="fl-snap-name" class="fl-field fl-grow" spellcheck="false" placeholder="新快照名称（如：古风长篇）">
        ${btn("snap-save", "存快照", "fl-primary")}
      </div>
      <div class="fl-wb-list">${
        list.length
          ? list
              .map(
                (s) => `<div class="fl-wb-card fl-between">
                  <div class="fl-col" style="gap:2px;min-width:0">
                    <b class="fl-cut">${esc(s.name)}</b>
                    <small class="fl-cut">预设 ${esc(s.presetLabel || "当前")} · 全局书 ${s.globalWorlds?.length || 0} 本 · ${esc(s.personaName || "人设")}</small>
                  </div>
                  <span class="fl-row" style="gap:4px">
                    ${btn("snap-use:" + s.id, "切换", "fl-primary")}
                    ${btn("snap-del:" + s.id, icon("x", 15), "fl-icon", "删除")}
                  </span>
                </div>`,
              )
              .join("")
          : '<p class="fl-muted">暂无快照，保存后可一键切换整套游玩配置。</p>'
      }</div>
    </div>`;

    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, id] = el.dataset.act.split(":");
      if (act === "snap-save") {
        const name = container.querySelector("#fl-snap-name")?.value?.trim();
        const rec = capture(name);
        await api.db?.put("notes", rec);
        list.unshift(rec);
        api.notify("已保存快照：" + rec.name);
        await render(container);
      } else if (act === "snap-use") {
        const snap = list.find((s) => s.id === id);
        if (snap) {
          apply(snap);
          api.notify("已切换至快照：" + snap.name);
        }
      } else if (act === "snap-del") {
        list = list.filter((s) => s.id !== id);
        await api.db?.delete("notes", id);
        await render(container);
      }
    };
  }

  return { render };
}
