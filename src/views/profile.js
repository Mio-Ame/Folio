// Profile view refactored into 4 player mental-model groups with strict iOS left alignment.
import { esc, icon, btn, line, arrow } from "./ui.js";

function coreTile(action, sign, label) {
  return btn(
    action,
    `<span class="fl-core-icon">${icon(sign, 24)}</span><small class="fl-cut">${label}</small>`,
    "fl-core-tile",
  );
}

export function renderProfile(api) {
  const name1 = esc(api.context().name1 || "我的人设");
  return `<div class="fl-profile fl-col">
    ${btn(
      "wb:persona",
      `<span class="fl-row">${icon("user-circle", 40)}<span class="fl-col" style="gap:2px;text-align:left"><b>${name1}</b><small>核心底稿 · 点击进入积木人设工坊</small></span></span>${arrow}`,
      "fl-person fl-card",
    )}
    <div class="fl-row" style="gap:10px">
      ${btn("backup", icon("download", 18) + "备份同步", "fl-soft fl-grow")}
      ${btn("all-notes", icon("notebook-pen", 18) + "全部笔记", "fl-soft fl-grow")}
    </div>

    <h3>酒馆核心</h3>
    <section class="fl-card">
      <div class="fl-core-grid">
        ${coreTile("wb:snapshot", "layers", "环境快照")}
        ${coreTile("wb:worldbook", "book-marked", "世界书")}
        ${coreTile("wb:preset", "sliders-horizontal", "预设工作台")}
        ${coreTile("wb:api", "plug", "API/Key池")}
        ${coreTile("wb:persona", "blocks", "积木人设")}
        ${coreTile("wb:plot", "sparkles", "剧情管家")}
        ${coreTile("read:qr", "scroll-text", "快捷回复")}
        ${coreTile("wb:wo-advanced", "blend", "缝合与对比")}
      </div>
    </section>

    <h3>创作与分享</h3>
    <section class="fl-card fl-list-card">
      ${line("wb:excerpt", icon("notebook-pen") + "书摘 / 打码工坊")}
      ${line("wb:excerpt", icon("gallery-horizontal") + "分享模板库")}
      ${line("pure-reading", icon("eye-off") + "纯净阅读模式")}
      ${line("wb:excerpt", icon("book-open") + "聊天导出小说 (TXT/EPUB)")}
      ${line("all-notes", icon("history") + "我的手记与摘录")}
    </section>

    <h3>外观与美化</h3>
    <section class="fl-card fl-list-card">
      ${line("palette", icon("palette") + "悬浮实时调色盘")}
      ${line("palette:material", icon("droplet") + "材质与主题配色")}
      ${line("palette:reading", icon("book-image") + "阅读主题与纸纹")}
      ${line("palette:typography", icon("type") + "排版与字体")}
      ${line("shelf-gallery", icon("images") + "封面 / 轮播图集")}
      ${line("palette:themes", icon("layers") + "主题包与作者署名")}
    </section>

    <h3>效率与收纳</h3>
    <section class="fl-card fl-list-card">
      ${line("dock", icon("puzzle-piece") + "悬浮球收纳坞")}
      ${line("wb:multi-pane", icon("columns") + "多线分屏剧场")}
      ${line("wb:modules", icon("settings") + "内置模块总开关")}
      ${line("shelf-settings", icon("folder-tree") + "书架整理与分章规则")}
      ${line("storage", icon("stack") + "存储清理与诊断")}
      ${line("safe", icon("shield-check") + "安全模式")}
      ${line("native:temp", icon("arrow-square-out") + "一键切回原生酒馆")}
      ${line("native:off", icon("log-out") + "关闭 Folio")}
    </section>
  </div>`;
}
