// Lightweight in-Folio quick controls synced directly to native SillyTavern controls.
// Never calls suspend(); keeps explicit "打开酒馆原生高级面板" fallback at the bottom.
import { esc, btn, line, icon } from "./ui.js";

function activePresetSelect(ctx) {
  if (typeof document === "undefined") return null;
  return [...document.querySelectorAll("select[data-preset-manager-for]")].find(
    (el) => el.dataset.presetManagerFor === ctx?.mainApi,
  );
}

function showPresetSheet(api) {
  const ctx = api.context?.() || {};
  const sel = activePresetSelect(ctx);
  const options = sel ? [...sel.options] : [];
  const rows = options
    .map((o) => {
      const active = o.value === sel.value;
      return line(
        "qc-preset:" + o.value,
        esc(o.textContent?.trim() || o.value),
        active ? icon("check", 18) : "",
      );
    })
    .join("");

  api.sheet(
    "预设快捷切换",
    `<div class="fl-col" style="gap:6px">
      ${rows || '<p class="fl-muted">当前酒馆未读取到可用预设列表。</p>'}
      <hr class="fl-hr">
      ${line("native-fallback:preset", icon("arrow-square-out") + "打开酒馆原生高级面板")}
    </div>`,
  );
}

function showWorldSheet(api) {
  const sel = typeof document !== "undefined" ? document.querySelector("#world_info") : null;
  const options = sel ? [...sel.options] : [];
  const rows = options
    .slice(0, 80)
    .map((o) => {
      const on = o.selected;
      return line(
        "qc-world:" + o.value,
        `<span class="fl-cut">${esc(o.textContent?.trim() || o.value)}</span>`,
        icon(on ? "toggle-right" : "toggle-left", 26),
      );
    })
    .join("");

  api.sheet(
    "全局世界书开关",
    `<div class="fl-col" style="gap:6px">
      ${rows || '<p class="fl-muted">当前暂无全局世界书选项。</p>'}
      <hr class="fl-hr">
      ${line("native-fallback:world", icon("arrow-square-out") + "打开酒馆原生高级面板")}
    </div>`,
  );
}

function showApiSheet(api) {
  const ctx = api.context?.() || {};
  const status =
    ctx.onlineStatus === "no_connection"
      ? "未连接"
      : ctx.onlineStatus || "未知";
  const model =
    ctx.chatCompletionSettings?.custom_model ||
    ctx.chatCompletionSettings?.openai_model ||
    ctx.chatCompletionSettings?.claude_model ||
    ctx.modelTarget ||
    "跟随酒馆当前配置";
  api.sheet(
    "API 连接状态",
    `<div class="fl-col" style="gap:8px">
      <div class="fl-info-card fl-between"><span>当前接口</span><b class="fl-line-val">${esc(ctx.mainApi || "未设置")}</b></div>
      <div class="fl-info-card fl-between"><span>连接状态</span><b class="fl-line-val">${esc(status)}</b></div>
      <div class="fl-info-card fl-between"><span>当前模型</span><b class="fl-line-val fl-cut" style="max-width:60%">${esc(model)}</b></div>
      <hr class="fl-hr">
      ${line("native-fallback:api", icon("arrow-square-out") + "打开酒馆原生高级面板")}
    </div>`,
  );
}

function showPersonaSheet(api) {
  const ctx = api.context?.() || {};
  const personas = ctx.powerUserSettings?.personas || {};
  const current = ctx.name1 || "未设置";
  const entries = Object.entries(personas);
  const rows = entries
    .slice(0, 50)
    .map(([key, name]) => {
      const label = typeof name === "string" ? name : key;
      const active = label === current;
      return line(
        "qc-persona:" + key,
        `<span class="fl-cut">${esc(label)}</span>`,
        active ? icon("check", 18) : "",
      );
    })
    .join("");
  api.sheet(
    "我的人设",
    `<div class="fl-col" style="gap:6px">
      <div class="fl-info-card fl-between"><span>当前人设</span><b class="fl-line-val">${esc(current)}</b></div>
      ${rows || '<p class="fl-muted">暂无其他人设预设。</p>'}
      <hr class="fl-hr">
      ${line("native-fallback:persona", icon("arrow-square-out") + "打开酒馆原生高级面板")}
    </div>`,
  );
}

export function openQuickControl(api, key) {
  if (key === "preset") return showPresetSheet(api);
  if (key === "world") return showWorldSheet(api);
  if (key === "api") return showApiSheet(api);
  if (key === "persona") return showPersonaSheet(api);
}

export function applyQuickAction(api, name, value) {
  if (name === "qc-preset") {
    const sel = activePresetSelect(api.context?.());
    if (!sel) return api.notify("未找到原生预设选择器");
    sel.value = value;
    sel.dispatchEvent(new Event("change", { bubbles: true }));
    api.notify("已切换预设");
    showPresetSheet(api);
    return true;
  }
  if (name === "qc-world") {
    const sel = document.querySelector("#world_info");
    if (!sel) return api.notify("未找到原生世界书选择器");
    const opt = [...sel.options].find((o) => o.value === value);
    if (!opt) return false;
    opt.selected = !opt.selected;
    sel.dispatchEvent(new Event("change", { bubbles: true }));
    api.notify(opt.selected ? "已启用全局世界书" : "已关闭全局世界书");
    showWorldSheet(api);
    return true;
  }
  if (name === "qc-persona") {
    const tile =
      document.querySelector(`#user_avatar_block [data-avatar-id="${CSS.escape?.(value) || value}"]`) ||
      document.querySelector(`#user_avatar_block [imgfile="${CSS.escape?.(value) || value}"]`);
    if (tile) {
      tile.click();
      api.notify("已切换人设");
      setTimeout(() => api.draw(), 80);
      api.close();
      return true;
    }
    api.notify("请在原生高级面板中切换该人设");
    return true;
  }
  return false;
}
