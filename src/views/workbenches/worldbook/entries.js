// Worldbook entry-level list renderer: grouping, green/blue light batch toggles,
// recursion flags, and DB control read-only protection badge.
import { isDbControlEntry } from "./store.js";
import { esc, btn } from "../../ui.js";

export function renderWorldbookEntries({
  entries = {},
  worldName = "",
  entryGroupMap = {},
  selectedUids = new Set(),
} = {}) {
  const list = Object.entries(entries || {});
  if (!list.length) return '<p class="fl-muted">当前世界书暂无条目。</p>';

  const grouped = new Map();
  for (const [uid, entry] of list) {
    const group = isDbControlEntry(entry)
      ? "数据库控制项（只读保护）"
      : entryGroupMap?.[uid] || "默认条目";
    const arr = grouped.get(group) || [];
    arr.push([uid, entry]);
    grouped.set(group, arr);
  }

  let html = `<div class="fl-row" style="gap:6px;flex-wrap:wrap;margin:8px 0">
    ${btn("wb-batch:green", "批量绿灯", "fl-soft")}
    ${btn("wb-batch:blue", "批量蓝灯", "fl-soft")}
    ${btn("wb-batch:on", "全部开启", "fl-soft")}
    ${btn("wb-batch:off", "全部关闭", "fl-soft")}
    ${btn("wb-batch:norec", "关递归", "fl-soft")}
  </div>`;

  for (const [groupName, items] of grouped) {
    html += `<div class="fl-wb-group">
      <div class="fl-between" style="padding:4px 0"><small><b>${esc(groupName)}</b> (${items.length})</small></div>`;
    for (const [uid, entry] of items) {
      const locked = isDbControlEntry(entry);
      const checked = selectedUids.has(uid);
      const light = entry.constant ? "蓝灯" : "绿灯";
      const label = entry.comment || (Array.isArray(entry.key) ? entry.key.slice(0, 2).join(", ") : `条目 #${uid}`);
      html += `<div class="fl-wb-card ${entry.disable ? "fl-node-done" : ""}">
        <div class="fl-between">
          <label class="fl-row" style="gap:8px;min-width:0;cursor:${locked ? "not-allowed" : "pointer"}">
            <input type="checkbox" data-wb-uid="${esc(uid)}" ${checked ? "checked" : ""} ${locked ? "disabled" : ""}>
            <span class="fl-cut">
              <b>${esc(label)}</b>
              <small class="fl-muted"> · ${light}${locked ? " · 只读" : ""}</small>
            </span>
          </label>
          <span class="fl-line-val fl-row" style="gap:4px">
            ${locked
              ? '<span class="fl-pill-tag">保护</span>'
              : `${btn(`wb-toggle-light:${uid}`, light, "fl-soft")}${btn(`wb-toggle-on:${uid}`, entry.disable ? "已关" : "开启", entry.disable ? "fl-soft" : "fl-primary")}${btn(`wb-lib:${uid}`, "存库", "fl-soft")}`}
          </span>
        </div>
      </div>`;
    }
    html += "</div>";
  }
  return html;
}
