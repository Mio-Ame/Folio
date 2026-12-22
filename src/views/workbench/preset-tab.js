// Real read/write Preset tab: switch active preset and toggle/edit prompt entries in place.
import { esc, btn, icon } from "../ui.js";

function presetSelect(ctx) {
  if (typeof document === "undefined") return null;
  return [...document.querySelectorAll("select[data-preset-manager-for]")].find(
    (el) => el.dataset.presetManagerFor === ctx?.mainApi,
  );
}

export function createPresetTab(api) {
  let expandedId = "";

  async function render(container) {
    const ctx = api.context?.() || {};
    const sel = presetSelect(ctx);
    const options = sel ? [...sel.options] : [];
    const prompts = ctx?.chatCompletionSettings?.prompts || [];

    container.innerHTML = `<div class="fl-wb-section">
      <label class="fl-wb-label">当前预设</label>
      <select id="fl-pre-sel" class="fl-field">
        ${options.map((o) => `<option value="${esc(o.value)}" ${o.value === sel?.value ? "selected" : ""}>${esc(o.textContent?.trim() || o.value)}</option>`).join("") || '<option value="">未读取到预设列表</option>'}
      </select>

      <label class="fl-wb-label">提示词条目（${prompts.length} 条）</label>
      <div class="fl-wb-list">${
        prompts.length
          ? prompts
              .slice(0, 60)
              .map((p) => {
                const pid = p.identifier || p.name;
                const open = expandedId === pid;
                return `<div class="fl-wb-card ${p.enabled === false ? "fl-wb-dim" : ""}">
                  <div class="fl-between">
                    <button type="button" class="fl-wb-row fl-grow" data-act="pre-exp:${esc(pid)}">
                      <span class="fl-cut"><b>${esc(p.name || pid)}</b></span>
                    </button>
                    <span class="fl-row" style="gap:4px">
                      ${btn("pre-tog:" + pid, p.enabled === false ? "已关" : "开启", p.enabled === false ? "fl-soft" : "fl-primary")}
                      ${icon(open ? "chevron-down" : "chevron-right", 15)}
                    </span>
                  </div>
                  ${open
                    ? `<div class="fl-wb-editor">
                         <textarea class="fl-field fl-area" spellcheck="false" rows="5" id="fl-pre-text">${esc(p.content || "")}</textarea>
                         <div style="margin-top:6px;text-align:right">${btn("pre-save:" + pid, "保存内容", "fl-primary")}</div>
                       </div>`
                    : ""}
                </div>`;
              })
              .join("")
          : '<p class="fl-muted">当前预设暂无可编辑条目。</p>'
      }</div>
    </div>`;

    container.onchange = (e) => {
      if (e.target.id === "fl-pre-sel" && sel) {
        sel.value = e.target.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        api.notify("已切换预设");
        setTimeout(() => render(container), 120);
      }
    };

    container.onclick = (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, ...rest] = el.dataset.act.split(":");
      const pid = rest.join(":");
      const item = prompts.find((p) => (p.identifier || p.name) === pid);
      if (act === "pre-exp") {
        expandedId = expandedId === pid ? "" : pid;
        render(container);
      } else if (act === "pre-tog" && item) {
        item.enabled = item.enabled === false;
        ctx.saveSettingsDebounced?.();
        render(container);
      } else if (act === "pre-save" && item) {
        const ta = container.querySelector("#fl-pre-text");
        if (ta) item.content = ta.value;
        ctx.saveSettingsDebounced?.();
        api.notify("已保存提示词条目");
        render(container);
      }
    };
  }

  return { render };
}
