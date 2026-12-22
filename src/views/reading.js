import { btn, ib, icon, esc, line, cover, words } from "./ui.js";
import { plainText } from "../core/words.js";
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
 <div class="fl-reading-tools">
   ${btn("wb:worldbook", icon("book-marked", 16) + "<span>世界书</span>", "fl-reading-tool", "世界书")}
   ${btn("wb:preset", icon("sliders-horizontal", 16) + "<span>预设</span>", "fl-reading-tool", "预设")}
   ${btn("wb:api", icon("plug", 16) + "<span>API</span>", "fl-reading-tool", "API")}
   ${btn("wb:persona", icon("user-round", 16) + "<span>人设</span>", "fl-reading-tool", "人设")}
 </div>
 ${ib("read:toc", "list", "目录")}${ib("palette", "palette", "调色盘")}
 </header>`;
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
  const preset = Array.from(
    document.querySelectorAll("select[data-preset-manager-for]"),
  ).find((el) => el.dataset.presetManagerFor === ctx.mainApi);
  const activeWorlds = document.querySelector("#world_info")?.selectedOptions;
  const entries = [
    [
      "api",
      "plug",
      "API 连接",
      ctx.onlineStatus === "no_connection"
        ? "未连接"
        : ctx.onlineStatus || ctx.mainApi,
    ],
    [
      "preset",
      "sliders-horizontal",
      "预设",
      preset?.selectedOptions?.[0]?.textContent,
    ],
    [
      "world",
      "book-open",
      "世界书",
      activeWorlds?.length
        ? activeWorlds.length + " 本全局启用"
        : "全局与角色绑定",
    ],
    ["persona", "user-circle", "人设", ctx.name1],
  ];
  const current = ctx.characters?.[ctx.characterId];
  return api.sheet(
    "对话快捷控制",
    (current
      ? line("details:" + current.avatar, icon("books") + "角色与存档")
      : "") +
      '<p class="fl-control-hint">打开酒馆原生面板</p>' +
      entries
        .map(([key, sign, name, status]) =>
          line(
            "qc:" + key,
            icon(sign) + name,
            '<small class="fl-cut fl-line-val">' +
              esc(status || "查看") +
              "</small>" +
              icon("chevron-right", 16),
          ),
        )
        .join("") +
      line("dock", icon("puzzle-piece") + "插件收纳坞") +
      line("native:temp", icon("arrow-square-out") + "临时收起到原生酒馆"),
  );
}
function directory(api, offset = 0) {
  const rows = api.context().chat || [];
  const end = Math.max(0, rows.length - offset),
    start = Math.max(0, end - 40);
  let html = start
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
  // Cut out the redundant secondary menu: open the 5-Tab workbench directly in 1 click!
  if (action === "controls") return api.openWorkbench?.("worldbook");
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
