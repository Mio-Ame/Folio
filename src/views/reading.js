// Reading stage topbar, quick switcher, unified workbench controls, and structured directory.
import { btn, ib, icon, esc, line, cover, words } from "./ui.js";
import { plainText } from "../core/words.js";
import { parseChapters } from "../core/chapter-parser.js";
import { jumpToFloor } from "../adapters/stage.js";

const tokens = (n) =>
  n == null ? "Token 待统计" : n.toLocaleString("zh-CN") + " Token";
export function currentStats(b) {
  return [words(b), (b.floors ?? "—") + " 楼", tokens(b.tokens)].join(" · ");
}
export function detailStats(b) {
  const total =
    b.allWords == null
      ? "已统计 " + b.countedFiles + " / " + (b.fileCount ?? "—") + " 份存档"
      : currentStats({
          words: b.allWords,
          floors: b.allFloors,
          tokens: b.allTokens,
        });
  return (
    "<small>当前存档 · " +
    currentStats(b) +
    "</small><small>全部分支合计 · " +
    total +
    "</small>"
  );
}
export function readingBar(api, books) {
  const ctx = api.context();
  const current = books.find(
    (b) => b.id === ctx.characters?.[ctx.characterId]?.avatar,
  );
  const title = esc(current?.name || ctx.name2 || "对话");
  const info = current ? currentStats(current) : "快捷切卡";
  const pinnedIds = api.settings?.multiPaneIds || [];
  const multiTabs =
    pinnedIds.length && typeof window !== "undefined" && window.innerWidth < 1024
      ? `<div class="fl-mp-strip fl-scroll">${pinnedIds
          .map((pid) => {
            const c = books.find((b) => b.id === pid);
            if (!c) return "";
            const on = c.id === current?.id;
            return btn("open:" + c.id, esc(c.name.slice(0, 6)), on ? "fl-mp-pill fl-on" : "fl-mp-pill");
          })
          .join("")}</div>`
      : "";

  return `<header class="fl-reading-bar">
    ${ib("go:1", "arrow-left", "返回书架")}
    ${btn(
      "read:switch",
      '<span class="fl-cut">' +
        title +
        "</span>" +
        icon("chevron-down", 15) +
        '<small class="fl-cut">' +
        info +
        "</small>",
      "fl-reading-name",
      "快捷切卡 · " + (current?.name || "对话"),
    )}
    ${ib("read:toc", "list", "目录")}${ib("pure-reading", "eye-off", "纯净阅读")}${ib("wb:plot", "sparkles", "剧情管家")}${ib("read:controls", "sliders-horizontal", "对话快捷控制")}${ib("palette", "palette", "调色盘")}
  </header>${multiTabs}`;
}
function quickRows(api, query) {
  const q = query.trim().toLocaleLowerCase();
  const books = api
    .books()
    .filter((b) =>
      [b.name, b.author, b.file].some((s) =>
        s?.toLocaleLowerCase().includes(q),
      ),
    )
    .sort((a, b) => b.time - a.time);
  return (
    books
      .slice(0, 24)
      .map((b) =>
        line(
          "open:" + b.id,
          cover(b, "fl-round") +
            '<span class="fl-cut">' +
            esc(b.name) +
            "</span>",
        ),
      )
      .join("") || "<p>没有匹配的角色</p>"
  );
}
export function filterQuick(api, query) {
  const results = api.root.getElementById("fl-quick-results");
  if (!results) return;
  results.innerHTML = quickRows(api, query);
  api.refreshCovers();
}
function controls(api) {
  const ctx = api.context();
  const current = ctx.characters?.[ctx.characterId];
  // Never suspend() when opening controls; route straight into unified Folio workbench!
  const entries = [
    ["wb:snapshot", "layers", "环境快照", "一键切换五合一环境"],
    ["wb:worldbook", "book-marked", "世界书", "分组与批量开关"],
    ["wb:preset", "sliders-horizontal", "预设工作台", "离线编辑与撤回"],
    ["wb:api", "plug", "API / Key 池", ctx.onlineStatus === "no_connection" ? "未连接" : ctx.mainApi || "管理"],
    ["wb:persona", "blocks", "积木人设", ctx.name1 || "微调"],
    ["wb:plot", "sparkles", "剧情管家", "导演侧聊与节点"],
    ["wb:excerpt", "notebook-pen", "书摘 / 导出", "海报与 TXT/EPUB"],
  ];
  return api.sheet(
    "对话快捷控制",
    (current ? line("details:" + current.avatar, icon("books") + "角色与存档") : "") +
      entries
        .map(([act, sign, name, status]) =>
          line(
            act,
            icon(sign) + name,
            `<small class="fl-line-val">${esc(status)}</small>` + icon("chevron-right", 16),
          ),
        )
        .join("") +
      line("dock", icon("puzzle-piece") + "插件收纳坞") +
      line("native:temp", icon("arrow-square-out") + "临时收起到原生酒馆"),
  );
}
function directory(api, offset = 0) {
  const rows = api.context().chat || [];
  const chapters = offset === 0 ? parseChapters(rows) : [];
  let html = "";
  if (chapters.length) {
    html += `<div class="fl-wb-card" style="margin-bottom:8px"><small><b>章节目录</b>（直读原文锚点）</small></div>`;
    for (const ch of chapters) {
      html += line(
        "read:jump:" + ch.floorIndex,
        `<small>#${ch.floorIndex}</small><span class="fl-cut"><b>${esc(ch.title)}</b></span>`,
        `<small class="fl-line-val">${esc(ch.subtitle || "")}</small>`,
      );
    }
    html += `<hr class="fl-hr">`;
  }
  const end = Math.max(0, rows.length - offset),
    start = Math.max(0, end - 40);
  html += start
    ? line("read:toc:" + (offset + 40), "更早的楼层", icon("caret-up"))
    : "";
  for (let i = start; i < end; i++) {
    const row = rows[i];
    const label = plainText(row?.mes).slice(0, 48) || "无正文";
    html += line(
      "read:jump:" + i,
      "<small>#" + i + '</small><span class="fl-cut">' + esc(label) + "</span>",
    );
  }
  if (offset > 0)
    html += line(
      "read:toc:" + Math.max(0, offset - 40),
      "更新的楼层",
      icon("caret-down"),
    );
  api.sheet(
    "目录 · " + rows.length + " 楼",
    '<div class="fl-directory">' + (html || "暂无楼层") + "</div>",
  );
}
export async function readAction(api, value) {
  const [action, n] = value.split(":");
  if (action === "controls") return controls(api);
  if (action === "qr") return api.openQrManager?.();
  if (action === "switch")
    return api.sheet(
      "快捷切卡",
      '<input class="fl-field" id="fl-quick-filter" type="search" spellcheck="false" placeholder="搜索角色、作者或存档" aria-label="搜索角色"><div id="fl-quick-results">' +
        quickRows(api, "") +
        "</div>",
    );
  if (action === "toc") return directory(api, Number(n || 0));
  if (action === "jump") {
    api.close();
    await jumpToFloor(api.context(), Number(n), api.signal);
  }
}
