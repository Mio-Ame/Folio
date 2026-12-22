// Bookshelf custom pagination bar (12 / 24 / 36 / 48 / 60 / 全部 + quick page jump).
import { btn, esc } from "../ui.js";

export const PAGE_SIZES = [12, 24, 36, 48, 60, 0];

export function slicePage(list, page = 1, pageSize = 24) {
  const total = list.length;
  if (!pageSize || pageSize <= 0) {
    return { items: list, page: 1, totalPages: 1, total, pageSize: 0 };
  }
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.max(1, Math.min(totalPages, Number(page) || 1));
  const start = (safePage - 1) * pageSize;
  return {
    items: list.slice(start, start + pageSize),
    page: safePage,
    totalPages,
    total,
    pageSize,
  };
}

export function renderPager({ page, totalPages, total, pageSize }) {
  if (total <= 12 && !pageSize) return "";
  const sizeOpts = PAGE_SIZES.map(
    (s) =>
      `<option value="${s}" ${s === pageSize ? "selected" : ""}>${s === 0 ? "全部" : s + " / 页"}</option>`,
  ).join("");
  return `<div class="fl-pager fl-row fl-between">
    <div class="fl-row" style="gap:6px">
      ${btn("shelf-page:" + Math.max(1, page - 1), "上一页", "fl-soft")}
      <span class="fl-line-val">${page} / ${totalPages}</span>
      ${btn("shelf-page:" + Math.min(totalPages, page + 1), "下一页", "fl-soft")}
    </div>
    <div class="fl-row" style="gap:6px">
      <input type="number" min="1" max="${totalPages}" data-fl-shelf="pageJump" class="fl-field fl-pager-jump" value="${esc(page)}" aria-label="跳转页码">
      <select data-fl-shelf="pageSize" class="fl-field fl-pager-size" aria-label="每页数量">${sizeOpts}</select>
    </div>
  </div>`;
}
