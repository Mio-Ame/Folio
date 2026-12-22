// API / Key Pool Workbench UI.
import { createApiPool, maskApiKey } from "./pool.js";
import { esc, btn, icon } from "../../ui.js";

export function createApiWorkbench(api) {
  const pool = createApiPool({
    db: api.db,
    settings: api.settings,
    save: api.save,
    context: api.context,
  });
  let loaded = false;

  async function render(container) {
    if (!loaded) {
      await pool.load();
      loaded = true;
    }
    const list = pool.list();
    const activeId = api.settings?.api?.activeProfileId || "";

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-col" style="gap:2px">
        <b>API 渠道与多 Key 池</b>
        <small>管理备用 Key、备注用途、一键测活与限额快速顺延切换。</small>
      </div>
      <div class="fl-col" style="gap:6px;margin:10px 0">
        <div class="fl-row" style="gap:6px">
          <input type="text" id="fl-api-name" class="fl-field fl-grow" spellcheck="false" placeholder="名称（如：主站 Key-1）">
          <input type="text" id="fl-api-provider" class="fl-field" style="width:110px" spellcheck="false" placeholder="渠道">
        </div>
        <input type="text" id="fl-api-endpoint" class="fl-field" spellcheck="false" placeholder="API 地址（如 https://api.example.com/v1）">
        <div class="fl-row" style="gap:6px">
          <input type="text" id="fl-api-model" class="fl-field fl-grow" spellcheck="false" placeholder="模型名">
          <input type="password" id="fl-api-key" class="fl-field fl-grow" spellcheck="false" placeholder="API Key">
        </div>
        <div class="fl-row" style="gap:6px">
          <input type="text" id="fl-api-note" class="fl-field fl-grow" spellcheck="false" placeholder="用途备注（可选）">
          ${btn("api-add", "添加到池", "fl-primary")}
        </div>
      </div>
      <div class="fl-wb-list">${
        list
          .map((p) => {
            const dot = p.status === "ok" ? "● 正常" : p.status === "error" ? "● 异常" : "○ 未测";
            const isActive = p.id === activeId;
            return `<div class="fl-wb-card ${isActive ? "fl-wb-active" : ""}">
              <div class="fl-between">
                <div class="fl-col" style="gap:2px;min-width:0">
                  <b>${esc(p.name)} <small>${esc(dot)}</small>${isActive ? ' <span class="fl-pill-tag">当前</span>' : ""}</b>
                  <small class="fl-cut">${esc(p.provider)} · ${esc(p.model || "默认模型")} · ${esc(maskApiKey(p.apiKey))}</small>
                  ${p.note ? `<small class="fl-muted">${esc(p.note)}</small>` : ""}
                </div>
                <span class="fl-line-val fl-row" style="gap:4px">
                  ${btn("api-test:" + p.id, "测活", "fl-soft")}
                  ${btn("api-use:" + p.id, "启用", isActive ? "fl-soft" : "fl-primary")}
                  ${btn("api-fail:" + p.id, "顺延", "fl-soft")}
                  ${btn("api-del:" + p.id, icon("x", 15), "fl-icon", "删除")}
                </span>
              </div>
            </div>`;
          })
          .join("") || '<p class="fl-muted">暂无 Key 配置，添加后可一键测活与故障顺延。</p>'
      }</div>
    </div>`;

    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, id] = el.dataset.act.split(":");
      try {
        if (act === "api-add") {
          const name = container.querySelector("#fl-api-name")?.value?.trim();
          const provider = container.querySelector("#fl-api-provider")?.value?.trim() || "openai";
          const endpoint = container.querySelector("#fl-api-endpoint")?.value?.trim();
          const model = container.querySelector("#fl-api-model")?.value?.trim();
          const apiKey = container.querySelector("#fl-api-key")?.value?.trim();
          const note = container.querySelector("#fl-api-note")?.value?.trim();
          if (!name) return api.notify("请填写渠道名称");
          await pool.upsert({ name, provider, endpoint, model, apiKey, note });
          api.notify("已添加到 API Key 池");
          await render(container);
        } else if (act === "api-test") {
          api.notify("正在测活…");
          const res = await pool.checkHealth(id);
          api.notify(res.message);
          await render(container);
        } else if (act === "api-use") {
          pool.applyToHost(id);
          api.notify("已切换当前 API 渠道配置");
          await render(container);
        } else if (act === "api-fail") {
          const next = pool.failoverNext(id);
          api.notify(next ? `已顺延切换至：${next.name}` : "同渠道下暂无其他可用 Key");
          await render(container);
        } else if (act === "api-del") {
          await pool.remove(id);
          await render(container);
        }
      } catch (err) {
        api.notify(err?.message || "操作失败");
      }
    };
  }

  return { render, pool };
}
