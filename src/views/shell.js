// Responsive 4-tab Folio shell + filtered plugin dock (supports rename/hide/pin).
import { readingBar } from "./reading.js";
import { renderHome } from "./home.js";
import { renderStats } from "./stats.js";
import { renderProfile } from "./profile.js";
import { showCharDetails } from "./char-detail/index.js";
import { esc, icon, btn, ib, line, cover } from "./ui.js";

const pages = ["首页", "书架", "统计", "我的"];
const navIcons = ["house", "library", "chart-column", "user-round"];

function links(page, mobile) {
  return `<nav class="fl-links ${mobile ? "fl-nav" : "fl-col"}">${pages.map((p, i) => btn("go:" + i, icon(navIcons[i], 23, i === page) + p, page === i ? "fl-on" : "")).join("")}</nav>`;
}

function quick(b, reading = false) {
  return btn(
    (reading ? "open:" : "details:") + b.id,
    cover(b, "fl-round") +
      `<span class="fl-cut">${esc(b.name)}<small class="fl-cut">${esc(b.file || b.author || "新故事")}</small></span>`,
    "fl-quick",
  );
}

function side(api, books) {
  const fav = api.state.quick;
  const rows = (fav ? books.filter((b) => b.fav) : books).slice(0, 8);
  return `<div class="fl-logo fl-row"><span class="fl-blue">${icon("book-open", 38, true)}</span>Folio</div>
 ${links(api.state.page, false)}
 <div class="fl-switch fl-row">${btn("quick:0", "最近在聊", fav ? "" : "fl-on")}·${btn("quick:1", "收藏", fav ? "fl-on" : "")}</div>
 <div class="fl-grow fl-scroll">${rows.map((b) => quick(b, api.state.reading)).join("") || "<small>暂无角色</small>"}</div>
 <footer class="fl-sidefoot fl-between">${btn("go:3", icon("user-circle", 28) + esc(api.context().name1 || "我的"), "fl-cut") + ib("dock", "puzzle-piece", "插件收纳坞")}</footer>`;
}

export function renderShell(api, shelf) {
  const { page } = api.state;
  const books = api
    .books()
    .slice()
    .sort((a, b) => b.time - a.time);
  const sidebar = side(api, books);
  if (api.state.reading) return { sidebar, content: readingBar(api, books) };
  const head =
    page === 1
      ? shelf.header()
      : ib(
          "dark",
          api.settings.themeId === "ink" ? "sun" : "moon",
          "切换明暗模式",
        ) + ib("dock", "puzzle-piece", "插件收纳坞");
  const main = [
    () => renderHome(api, books),
    () => shelf.render(),
    () => renderStats(api, books),
    () => renderProfile(api),
  ][page]();
  const pins = (api.targets?.() || []).filter((t) => api.settings?.pins?.includes(t.key));
  return {
    sidebar,
    content: `<div class="fl-stage"><main class="fl-main"><header class="fl-heading fl-between"><h1>${pages[page]}</h1><div class="fl-row">${head}</div></header>
 ${pins.length ? '<div class="fl-pins fl-row fl-scroll">' + pins.map((t) => btn("launch:" + t.key, esc(t.label), "fl-soft")).join("") + "</div>" : ""}
 ${main}</main></div>${links(page, true)}${api.settings?.hide ? "" : btn("palette", icon("palette", 26), "fl-float", "调色盘")}`,
  };
}

export function showDock(api) {
  const list = api.targets?.() || [];
  const html = list
    .map((t) => {
      const pinned = api.settings?.pins?.includes(t.key);
      return `<div class="fl-row fl-dock-row">
        ${line("launch:" + t.key, esc(t.label))}
        ${btn("dock-rename:" + t.key, icon("square-pen", 17), "fl-icon", "重命名")}
        ${btn("dock-hide:" + t.key, icon("eye-off", 17), "fl-icon", "隐藏")}
        ${btn("pin:" + t.key, icon("push-pin", 18, pinned), "fl-icon", pinned ? "取消固定" : "固定")}
      </div>`;
    })
    .join("");
  api.sheet(
    "插件收纳坞",
    `<div class="fl-col" style="gap:6px">
      ${html || '<p class="fl-muted">当前未检测到可见的第三方快捷入口。</p>'}
      <hr class="fl-hr">
      ${line("dock-reset-hidden", "恢复已隐藏入口")}
      ${line("native-fallback:extensions", "打开酒馆原生扩展管理")}
    </div>`,
  );
}

export function showDetails(api, id) {
  return showCharDetails(api, id, "info");
}
