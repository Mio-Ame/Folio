// Real read/write Persona tab: switch persona and edit active persona description.
import { esc, btn, icon } from "../ui.js";

export function createPersonaTab(api) {
  function render(container) {
    const ctx = api.context?.() || {};
    const personas = ctx?.powerUserSettings?.personas || {};
    const currentName = ctx?.name1 || "未设置";
    const descEl = typeof document !== "undefined" ? document.querySelector("#persona_description") : null;
    const desc = descEl?.value ?? ctx?.powerUserSettings?.persona_description ?? "";
    const entries = Object.entries(personas);

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-wb-card fl-between">
        <span>当前人设</span>
        <b>${esc(currentName)}</b>
      </div>
      <label class="fl-wb-label">人设描述（直接同步酒馆）</label>
      <textarea id="fl-per-desc" class="fl-field fl-area" spellcheck="false" rows="5" placeholder="编辑当前人设描述…">${esc(desc)}</textarea>
      <div style="text-align:right;margin-top:6px">${btn("per-save", "保存人设描述", "fl-primary")}</div>

      <label class="fl-wb-label">切换人设</label>
      <div class="fl-wb-list">${
        entries.length
          ? entries
              .slice(0, 50)
              .map(([key, name]) => {
                const label = typeof name === "string" ? name : key;
                const active = label === currentName;
                return `<div class="fl-wb-card fl-between">
                  <span class="fl-cut"><b>${esc(label)}</b></span>
                  ${btn("per-use:" + key, active ? icon("check", 16) + " 当前" : "切换", active ? "fl-soft" : "fl-primary")}
                </div>`;
              })
              .join("")
          : '<p class="fl-muted">暂无其他已保存人设。</p>'
      }</div>
    </div>`;

    container.onclick = (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, ...rest] = el.dataset.act.split(":");
      const val = rest.join(":");
      if (act === "per-save") {
        const nextDesc = container.querySelector("#fl-per-desc")?.value ?? "";
        if (descEl) {
          descEl.value = nextDesc;
          descEl.dispatchEvent(new Event("input", { bubbles: true }));
          descEl.dispatchEvent(new Event("change", { bubbles: true }));
        }
        if (ctx?.powerUserSettings) ctx.powerUserSettings.persona_description = nextDesc;
        ctx?.saveSettingsDebounced?.();
        api.notify("已保存人设描述");
      } else if (act === "per-use") {
        const escKey = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(val) : val;
        const tile =
          document.querySelector(`#user_avatar_block [data-avatar-id="${escKey}"]`) ||
          document.querySelector(`#user_avatar_block [imgfile="${escKey}"]`);
        if (tile) {
          tile.click();
          api.notify("已切换人设");
          setTimeout(() => {
            api.draw();
            render(container);
          }, 120);
        } else {
          api.notify("未找到对应人设头像节点");
        }
      }
    };
  }

  return { render };
}
