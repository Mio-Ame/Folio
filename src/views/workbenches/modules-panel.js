// Module Master Switchboard & external extension coexistence manager.
import { coexistenceTargets } from "../../adapters/native.js";
import { esc, btn, icon } from "../ui.js";

export function renderModulesPanel(container, api) {
  const modules = api.registry?.list() || [];
  const coex = coexistenceTargets();
  const prefs = (api.settings.coexistence ??= {});

  const modRows = modules
    .map(
      (m) => `<div class="fl-wb-card">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px;min-width:0">
          <b>${esc(m.name)} ${m.loaded ? '<span class="fl-pill-tag">已加载</span>' : '<span class="fl-muted" style="font-size:11px">未加载</span>'}</b>
          <small>${esc(m.desc)}</small>
        </div>
        <span class="fl-line-val">
          ${btn("mod-toggle:" + m.id, icon(m.enabled ? "toggle-right" : "toggle-left", 28), "fl-icon", m.enabled ? "停用模块" : "启用模块")}
        </span>
      </div>
    </div>`,
    )
    .join("");

  const coexRows = coex.length
    ? coex
        .map((c) => {
          const mode = prefs[c.id] || "yield";
          return `<div class="fl-wb-card">
            <div class="fl-between">
              <div class="fl-col" style="gap:2px">
                <b>${esc(c.label)}</b>
                <small>检测到同类扩展已启用，请选择协作方式。</small>
              </div>
              <span class="fl-row" style="gap:4px">
                ${btn("coex:" + c.id + ":takeover", "由 Folio 接管", mode === "takeover" ? "fl-primary" : "fl-soft")}
                ${btn("coex:" + c.id + ":yield", "自动退让", mode === "yield" ? "fl-primary" : "fl-soft")}
              </span>
            </div>
          </div>`;
        })
        .join("")
    : '<p class="fl-muted">未检测到重叠或冲突的独立扩展。</p>';

  container.innerHTML = `<div class="fl-wb-section">
    <div class="fl-between">
      <div class="fl-col" style="gap:2px">
        <b>内置模块总开关</b>
        <small>关闭的模块零预加载、零界面注入、零常驻监听。</small>
      </div>
      ${btn("mod-gc", "释放缓存", "fl-soft")}
    </div>
    <div class="fl-wb-list">${modRows}</div>
    <hr class="fl-hr">
    <b>外部扩展共存探测</b>
    <div class="fl-wb-list">${coexRows}</div>
  </div>`;

  container.onclick = (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const [act, a, b] = el.dataset.act.split(":");
    if (act === "mod-toggle") {
      const cur = api.registry.isEnabled(a);
      api.registry.setEnabled(a, !cur);
      api.notify(!cur ? "已启用模块（按需加载）" : "已停用模块并卸载监听");
      renderModulesPanel(container, api);
    } else if (act === "mod-gc") {
      const n = api.registry.releaseAllCaches();
      api.notify(`已释放 ${n} 个模块的临时缓存`);
    } else if (act === "coex") {
      prefs[a] = b;
      api.save();
      api.notify(b === "takeover" ? "已设为由 Folio 接管" : "已设为 Folio 自动退让");
      renderModulesPanel(container, api);
    }
  };
}
