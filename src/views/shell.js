import { readingBar, detailStats } from "./reading.js";
import { renderHome } from "./home.js";
import { renderSafeMarkdown } from "./safe-markdown.js";
import { esc, icon, btn, ib, line, cover, words, arrow } from "./ui.js";
const pages = ["首页", "书架", "统计", "我的"];
const navIcons = ["house", "library", "chart-column", "user-round"];
const wbBtn = (tab, name, sign) => line("wb:" + tab, icon(sign) + name);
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
function stats(api, books) {
  const counted = books
    .filter((b) => b.words != null)
    .sort((a, b) => b.words - a.words);
  const totalWords = counted.reduce((total, b) => total + b.words, 0);
  const tr = api.tracker?.summary(Date.now(), totalWords) || {
    todayMinutes: 0,
    streakDays: 0,
    monthWords: totalWords,
  };
  return `<div class="fl-col fl-stats-page">
    <div class="fl-numbers">${[
      ["go:1", "books", "书架角色", books.length, "张"],
      ["quickFav", "star", "收藏角色", books.filter((b) => b.fav).length, "张"],
      ["annual", "calendar-days", "连续陪伴", tr.streakDays, "天"],
    ]
      .map(([a, n, t, v, u]) =>
        btn(
          a,
          `<span class="fl-statIcon">${icon(n, 22)}</span><span class="fl-statText"><small>${t}</small><span><b>${v}</b> ${u}</span></span>`,
          "fl-card",
        ),
      )
      .join("")}</div>
    <section class="fl-card">
      <div class="fl-between">
        <h2>当前存档字数</h2>
        ${btn("annual", "年度手账", "fl-soft")}
      </div>
      <p class="fl-muted">每位角色只计入当前活跃存档。全部分支合计见角色详情。</p>
      <h2 class="fl-blue fl-period">${words({ words: totalWords })}</h2>
      <div class="fl-stats-rows">${counted
        .slice(0, 20)
        .map((b) =>
          line(
            "details:" + b.id,
            cover(b, "fl-round") + `<span class="fl-cut">${esc(b.name)}</span>`,
            `<span class="fl-line-val">${esc(words(b))}${b.tokens == null ? "" : " · " + b.tokens + " Token"}</span>`,
          ),
        )
        .join("") || '<p class="fl-muted">暂无已统计角色</p>'}</div>
    </section>
  </div>`;
}
function profile(api) {
  return `<div class="fl-profile fl-col">
 ${btn("wb:persona", `<span class="fl-row">${icon("user-circle", 40)}<span class="fl-col" style="gap:2px;text-align:left"><b>${esc(api.context().name1 || "我的人设")}</b><small>点击切换或编辑人设描述</small></span></span>` + arrow, "fl-person fl-card")}
 <h3>工作台</h3><section class="fl-card fl-list-card">${wbBtn("worldbook", "世界书", "book-marked") + wbBtn("preset", "预设", "sliders-horizontal") + wbBtn("api", "API 连接", "plug") + wbBtn("persona", "人设", "user-round") + wbBtn("snapshot", "环境快照", "layers")}</section>
 <h3>书架管理</h3><section class="fl-card fl-list-card">${line("shelf-folders", icon("folder-tree") + "分类管理") + line("shelf-settings", icon("sliders-horizontal") + "书架设置") + line("shelf-gallery", icon("images") + "封面图集") + line("storage", icon("stack") + "本地存储与诊断")}</section>
 <h3>外观与安全</h3><section class="fl-card fl-list-card">${line("dock", icon("puzzle-piece") + "插件收纳坞") + line("palette", icon("palette") + "调色盘与材质") + line("safe", icon("shield-check") + "安全模式") + line("native:off", icon("log-out") + "关闭 Folio") + line("native:temp", icon("arrow-square-out") + "切回原生酒馆")}</section></div>`;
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
    () => stats(api, books),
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
  api.refreshTargets?.();
  const list = api.targets();
  const html = list
    .map((t) => {
      const pinned = api.settings.pins.includes(t.key);
      return `<div class="fl-row fl-dock-row">${line("launch:" + t.key, esc(t.label)) + (t.canHideOriginal ? btn("dock-hide-orig:" + t.key, icon(t.originalHidden ? "eye" : "eye-off", 17), "fl-icon", t.originalHidden ? "显示原生浮标" : "隐藏原生浮标") : "") + btn("dock-rename:" + t.key, icon("square-pen", 17), "fl-icon", "重命名") + btn("dock-hide:" + t.key, icon("x", 16), "fl-icon", "移出收纳") + btn("pin:" + t.key, icon("push-pin", 19, pinned), "fl-icon", pinned ? "取消固定" : "固定")}</div>`;
    })
    .join("");
  api.sheet(
    "插件收纳坞",
    `<div class="fl-col" style="gap:6px">${html || '<p class="fl-muted">当前未检测到扩展菜单项或第三方悬浮入口。</p>'}<hr class="fl-hr">${line("dock-reset-hidden", "恢复已隐藏入口与原生浮标")}</div>`,
  );
}
export function showDetails(api, id) {
  const b = api.books().find((b) => b.id === id);
  if (!b) return api.close();
  api.sheet(
    b.name,
    `<div class="fl-row fl-detail">${cover(b, "fl-cover")}<div class="fl-grow fl-col"><b>${esc(b.author || "作者未填写")}</b><div id="fl-detail-stats" data-fl-id="${esc(id)}">${detailStats(b)}</div>${btn("open:" + id, "继续对话", "fl-primary")}</div></div>
 <div class="fl-md-wrap" style="margin-top:10px">${renderSafeMarkdown(b.desc?.slice(0, 1200) || "作者未填写简介。")}</div>
 <div class="fl-list-card" style="margin-top:8px">
 ${line("fav:" + id, icon("star", 21, b.fav) + (b.fav ? "取消收藏" : "加入收藏"))}
 ${line("files:" + id, icon("books") + "切换存档")}
 </div>
 ${b.tags.length ? '<p class="fl-muted" style="margin-top:8px">标签 · ' + b.tags.map(esc).join(" / ") + "</p>" : ""}`,
  );
}
