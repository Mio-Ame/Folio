import { readingBar, detailStats } from "./reading.js";
import { esc, icon, btn, ib, line, cover, words, arrow } from "./ui.js";
const pages = ["首页", "书架", "统计", "我的"];
const navIcons = ["house", "library", "chart-column", "user-round"];
const nativeBtn = (key, name, sign) => line("native:" + key, icon(sign) + name);
const lastTime = (b) =>
  b.time ? new Date(b.time).toLocaleDateString("zh-CN") : "暂无记录";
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
function home(api, books) {
  if (!books.length)
    return `<section class="fl-card fl-ink fl-empty fl-col"><h2>第一本故事</h2><p>从酒馆导入角色卡，或创建一个新角色。</p>${btn("native:import", "导入角色卡", "fl-primary") + btn("native:create", "新建角色卡", "fl-soft")}</section>`;
  const i = api.state.slide % Math.min(5, books.length),
    b = books[i];
  const stats = [
    ["stack", b.floors == null ? "楼层待统计" : b.floors + " 楼"],
    ["book-open", words(b)],
    ["clock", lastTime(b)],
  ];
  return `<div class="fl-home fl-col">
 <section class="fl-card fl-current">
 ${cover(b, "fl-halo")}<div class="fl-panorama"></div>
 <div class="fl-between fl-herotop"><h2 class="fl-row"><span class="fl-blue">${icon("book-open", 24, true)}</span>正在继续的故事</h2>
 <div class="fl-row fl-stepper">${books.length > 1 ? ib("slide:-1", "chevron-left", "上一位角色", 18) + ib("slide:1", "chevron-right", "下一位角色", 18) : ""}</div></div>
 <div class="fl-story">
 ${btn("details:" + b.id, cover(b, "fl-cover fl-hero"), "fl-hardcover", b.name + " · 查看详情")}
 <div class="fl-blurb">${btn("details:" + b.id, esc(b.name), "fl-name fl-cut")}<p class="fl-cut">${esc(b.file || "新对话")}</p></div>
 <div class="fl-badges">${stats.map(([n, t]) => `<span>${icon(n, 16)}${t}</span>`).join("")}</div>
 <p class="fl-quote">${esc((b.quote || b.desc || "翻开故事，开始对话。").slice(0, 90))}</p>
 ${btn("open:" + b.id, (b.floors === 0 ? "开始对话" : "继续对话") + icon("arrow-right", 19), "fl-primary")}
 </div></section>
 ${summary(books)}
 <section class="fl-card"><div class="fl-between"><h2>最近在聊</h2>${btn("go:1", "查看书架" + arrow, "fl-blue")}</div>
 <div class="fl-recent">${books
   .slice(0, 6)
   .map((b) => quick(b))
   .join("")}</div></section></div>`;
}
function summary(books) {
  return `<div class="fl-numbers">${[
    ["go:1", "books", "书架角色", books.length, "张"],
    ["quickFav", "star", "收藏角色", books.filter((b) => b.fav).length, "张"],
    [
      "go:2",
      "stack",
      "已统计角色",
      books.filter((b) => b.words != null).length,
      "张",
    ],
  ]
    .map(([a, n, t, v, u]) =>
      btn(
        a,
        `<span class="fl-statIcon">${icon(n, 25)}</span><span class="fl-statText"><small>${t}</small><span><b>${v}</b> ${u}</span></span>`,
        "fl-card",
      ),
    )
    .join("")}</div>`;
}
function stats(books) {
  const counted = books
    .filter((b) => b.words != null)
    .sort((a, b) => b.words - a.words);
  return `<div class="fl-col">${summary(books)}
 <section class="fl-card"><h2>当前存档字数</h2><p class="fl-muted">每位角色只计入当前活跃存档。全部分支合计见角色详情。</p>
 <h2 class="fl-blue fl-period">${words({ words: counted.reduce((total, b) => total + b.words, 0) })}</h2>
 ${counted
   .slice(0, 15)
   .map((b) =>
     line(
       "details:" + b.id,
       cover(b, "fl-round") + esc(b.name),
       words(b) + (b.tokens == null ? "" : " · " + b.tokens + " Token"),
     ),
   )
   .join("")}</section></div>`;
}
function profile(api) {
  return `<div class="fl-profile fl-col">
 ${btn("native:persona", icon("user-circle", 42) + '<h2 class="fl-grow">' + esc(api.context().name1 || "我的人设") + "</h2>" + arrow, "fl-person")}
 <h3>书架管理</h3><section class="fl-card fl-ink">${line("shelf-folders", icon("folder-tree") + "分类管理") + line("shelf-settings", icon("sliders-horizontal") + "书架设置") + line("shelf-gallery", icon("images") + "封面图集") + line("storage", icon("stack") + "本地存储")}</section>
 <h3>酒馆工具</h3><section class="fl-card">${line("dock", icon("puzzle-piece") + "插件收纳坞") + nativeBtn("api", "API 连接", "plug") + nativeBtn("world", "世界书", "book-marked") + nativeBtn("preset", "预设", "sliders-horizontal") + nativeBtn("extensions", "扩展管理", "puzzle-piece")}</section>
 <h3>外观与安全</h3><section class="fl-card">${line("palette", icon("palette") + "调色盘") + line("safe", icon("shield-check") + "安全模式") + line("native:temp", icon("arrow-square-out") + "临时收起到原生酒馆") + line("native:off", icon("log-out") + "关闭 Folio")}</section></div>`;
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
    () => home(api, books),
    () => shelf.render(),
    () => stats(books),
    () => profile(api),
  ][page]();
  const pins = api.targets().filter((t) => api.settings.pins.includes(t.key));
  return {
    sidebar,
    content: `<div class="fl-stage"><main class="fl-main"><header class="fl-heading fl-between"><h1>${pages[page]}</h1><div class="fl-row">${head}</div></header>
 ${pins.length ? '<div class="fl-pins fl-row fl-scroll">' + pins.map((t) => btn("launch:" + t.key, esc(t.label), "fl-soft")).join("") + "</div>" : ""}
 ${main}</main></div>${links(page, true)}${api.settings.hide ? "" : btn("palette", icon("palette", 26), "fl-float", "调色盘")}`,
  };
}
export function showDock(api) {
  const html = api
    .targets()
    .map((t) => {
      const pinned = api.settings.pins.includes(t.key);
      return `<div class="fl-row">${line("launch:" + t.key, esc(t.label)) + btn("pin:" + t.key, icon("push-pin", 20, pinned), "fl-icon", pinned ? "取消固定" : "固定")}</div>`;
    })
    .join("");
  api.sheet("插件收纳坞", html + line("native:extensions", "全部扩展"));
}
export function showDetails(api, id) {
  const b = api.books().find((b) => b.id === id);
  if (!b) return api.close();
  api.sheet(
    b.name,
    `<div class="fl-row fl-detail">${cover(b, "fl-cover")}<div class="fl-grow fl-col"><b>${esc(b.author || "作者未填写")}</b><div id="fl-detail-stats" data-fl-id="${esc(id)}">${detailStats(b)}</div>${btn("open:" + id, "继续对话", "fl-primary")}</div></div>
 <p class="fl-summary">${esc(b.desc?.slice(0, 600))}</p>
 ${line("fav:" + id, icon("star", 21, b.fav) + (b.fav ? "取消收藏" : "加入收藏"))}
 ${line("files:" + id, "切换存档")}
 ${b.tags.length ? '<p class="fl-muted">标签 · ' + b.tags.map(esc).join(" / ") + "</p>" : ""}`,
  );
}
