function tabs(list, v, k) {
  return `<div class="fl-tabs fl-scroll">${list.map((x, i) => btn(k + ":" + i, x, i === v ? "fl-on" : "")).join("")}</div>`;
}
const cats = () => ["全部", "收藏", ...s.cats];
const favorite = (b) => s.fav.includes(b.id);
function filtered() {
  return books
    .filter(
      (b) =>
        (cat === "全部" || (cat === "收藏" && favorite(b)) || b.cat === cat) &&
        [b.name, b.file, b.author]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .sort(
      (a, b) =>
        [a.id - b.id, b.words - a.words, a.name.localeCompare(b.name, "zh-CN")][
          s.sort
        ],
    );
}
function shelf() {
  return (
    tabs(cats(), cats().indexOf(cat), "cat") +
    (searching
      ? `<label class="fl-row fl-search">${icon("search")}<input id="fl-search" type="search" placeholder="搜索 ${books.length} 张角色卡" value="${escape(q)}"></label>`
      : "") +
    `<div id="fl-results">${results()}</div>`
  );
}
function results() {
  const list = filtered(),
    stand = (s.stand === 1 ? books.filter(favorite) : books).slice(0, 4);
  const top =
    s.view !== 3 &&
    !searching &&
    !q &&
    cat === "全部" &&
    s.stand &&
    stand.length
      ? `<div class="fl-show">${stand.map((b, i) => btn("detail:" + (stand[1 - i] || b).id, art((stand[1 - i] || b).id, "fl-cover"), "", (stand[1 - i] || b).name)).join("")}<div class="fl-board"></div></div>`
      : "";
  return (
    top +
    `<div class="fl-between fl-view"><span class="fl-muted">共 ${list.length} 张角色卡</span>${btn("shelf", icon("sliders-horizontal", 18) + "书架设置")}</div>` +
    (!list.length
      ? '<div class="fl-card fl-muted">没有符合条件的角色卡</div>'
      : s.view === 3
        ? spines(list)
        : `<div style="--fl-cols:${s.cols};--fl-wide:${s.cols + 2};--fl-radius:${s.radius}px;--fl-space:${s.gap}px;margin-inline:${s.view === 2 ? s.margin : 0}px" class="${["fl-grid", "fl-flow", "fl-list fl-col " + (s.compact ? "fl-compact " : "") + (s.lines ? "fl-lines" : "")][s.view]}">${list
            .map((b) => {
              const cover = art(b.id, "fl-cover").replace(
                "</span>",
                (s.badge
                  ? `<span class="fl-badge">共 ${b.floors} 楼</span>`
                  : "") + "</span>",
              );
              return s.view === 2
                ? `<article class="fl-card fl-ink">${cover}${btn("detail:" + b.id, `<h3 class="fl-blue">${b.name}</h3><span class="fl-cut">${b.file} · ${b.author}</span><p>${b.desc}</p><small>${words(b)} · ${b.time}</small>`, "fl-col fl-grow")}${ib("options:" + b.id, "ellipsis", "角色操作")}</article>`
                : btn(
                    "detail:" + b.id,
                    cover +
                      `<b class="fl-cut">${b.name} ${favorite(b) ? icon("star", 13, true) : ""}</b><small class="fl-cut">${s.words ? words(b) : b.file}</small>`,
                    "fl-tome",
                  );
            })
            .join("")}</div>`)
  );
}
function spines(list) {
  let w =
      (document.querySelector(".fl-main")?.clientWidth || innerWidth * 0.9) -
      40,
    rows = [""],
    used = 0;
  list.forEach((b) => {
    const thick =
      b.words < 10000 ? 28 : b.words < 50000 ? 36 : b.words < 200000 ? 46 : 56;
    if (used + thick > w) {
      rows.push("");
      used = 0;
    }
    used += thick;
    rows[rows.length - 1] +=
      `<button class="fl-spine" data-act="options:${b.id}" style="width:${thick}px;height:${210 - ((b.id * 17) % 28)}px;--fl-cloth:${b.color}">${art(b.id, "fl-round")}<b>${b.name}</b></button>`;
  });
  return rows
    .map(
      (row) =>
        `<div class="fl-shelfrow">${row}<div class="fl-board"></div></div>`,
    )
    .join("");
}
function shelfSettings() {
  sheet(
    "书架设置",
    `<div class="fl-col"><b>展示台</b>${segment(["隐藏", "收藏", "最近在聊"], s.stand, "stand")}<b>排序</b>${segment(["最近游玩", "字数", "名称"], s.sort, "sort")}<b>视图</b>${segment(views, s.view, "setview")}</div>` +
      (s.view === 2
        ? toggle("compact", "紧凑模式") +
          toggle("lines", "显示分割线") +
          range("gap", "行间距", 0, 32) +
          range("margin", "左右边距", 0, 24)
        : s.view === 3
          ? '<p class="fl-line">书脊随字数增厚，轻触书脊查看详情。</p>'
          : range("cols", "移动端列数", 2, 4) +
            range("radius", "封面圆角", 0, 24) +
            toggle("words", "显示字数")) +
      (s.view !== 3 ? toggle("badge", "显示楼层角标") : ""),
  );
}
function stats() {
  const labels = ["日", "周", "月", "年", "总"],
    data = [
      [5, 4, 8, 7, 9, 12],
      week,
      [90, 116, 80, 58],
      [345, 404, 226, 663, 323, 511],
      [834, 1251, 2472],
    ];
  const vals = data[period].map((v) => Math.round(v * Math.pow(0.84, -offset))),
    sum = vals.reduce((a, b) => a + b, 0);
  return (
    segment(labels, period, "period") +
    `<div class="fl-between fl-period">${period === 4 || offset === -5 ? '<span class="fl-icon"></span>' : ib("periodBack", "chevron-left", "上一期")}<h3>${["2026年12月" + (27 + offset) + "日", "2026年 第" + (52 + offset) + "周", "2026年" + (12 + offset) + "月", 2026 + offset + "年", "全部时间"][period]}</h3>${offset ? ib("periodNext", "chevron-right", "下一期") : '<span class="fl-icon"></span>'}</div>` +
    metrics([
      [time(sum), "对话时长", "clock"],
      [[1, 7, 16, 127, 218][period] + " 天", "活跃天数", "calendar-days"],
      [Math.round(sum * 1.2) / 10 + " 万字", "对话字数", "book-open"],
      [[2, 5, 8, 12, 12][period] + " 张", "在聊角色", "users"],
    ]) +
    chart(
      vals,
      [
        ["上午", "中午", "下午", "傍晚", "晚间", "深夜"],
        undefined,
        ["第1周", "第2周", "第3周", "第4周"],
        ["1–2", "3–4", "5–6", "7–8", "9–10", "11–12"],
        ["2024", "2025", "2026"],
      ][period],
      "对话时间趋势",
    ) +
    `<div class="fl-card"><h2>常聊角色</h2>${books.slice(0, 3).map(quickRow).join("")}</div>`
  );
}
function metrics(items) {
  return `<div class="fl-card fl-ink fl-metrics">${items.map(([n, l, i]) => `<div><h2 class="fl-blue">${n}</h2><small>${icon(i, 16)} ${l}</small></div>`).join("")}</div>`;
}
const slots = [
    "主题配色",
    "阅读主题",
    "封面图集",
    "底栏图集",
    "启动图集",
    "书架顶图",
    "卡片水印",
    "头像框",
    "楼层分割线",
    "主题特效",
    "布局 DIY",
    "高频操作图标",
    "排版与字体",
  ],
  slotIcons = [
    "palette",
    "book-open",
    "book-image",
    "panel-bottom",
    "image",
    "gallery-horizontal",
    "droplet",
    "circle-user-round",
    "separator-horizontal",
    "sparkles",
    "panels-top-left",
    "paper-plane-tilt",
    "type",
  ];
const tiles = (items) =>
  `<div class="fl-card fl-tiles fl-ink">${items.map(([a, i, t]) => btn(a, icon(i, 24) + t, "fl-tile")).join("")}</div>`;
function profile() {
  return `<div class="fl-col fl-profile">${btn("persona", art(11, "fl-round") + '<h2 class="fl-grow">Ame</h2>' + arrow, "fl-person")}<div class="fl-two">${btn("backup", icon("refresh-cw") + "同步与备份", "fl-card") + btn("notes", icon("notebook-pen") + "全部笔记", "fl-card")}</div><h3>数据管理</h3>${tiles(
    [
      ["go:1", "library", "角色卡管理"],
      ["cats", "folder-tree", "分类管理"],
      ["recent", "history", "最近存档"],
      ["notes", "notebook", "游玩笔记"],
    ],
  )}<h3>外观</h3>${tiles([["settings", "moon", "应用外观"], ["go:4", "blend", "主题混搭"], ...slots.slice(0, 6).map((t, i) => ["slot:" + i, slotIcons[i], t])])}<h3>工具</h3>${tiles(
    [
      ["tools", "plug", "API 连接"],
      ["tools", "headphones", "听书"],
      ["tools", "blocks", "扩展收纳坞"],
      ["tools", "book-marked", "世界书"],
    ],
  )}<h3>资源</h3>${tiles([
    ["report", "scroll-text", "年度报告"],
    ["palette", "palette", "调色盘"],
    ["safe", "shield-check", "安全模式"],
    ["about", "info", "关于与致谢"],
  ])}${btn("native", "一键切回原生酒馆", "fl-soft")}</div>`;
}
function mix() {
  return `<div class="fl-card fl-samples" style="--fl-paper:${papers[s.read]};--fl-ink:${s.read === 3 || (s.read === 0 && s.dark) ? "#ddd" : "#222"}">${[
    "首页",
    "书架",
    "阅读",
  ]
    .map((t, i) =>
      btn(
        ["go:0", "go:1", "read:" + slide][i],
        `<div class="fl-mini"><b>${i === 2 ? "云深不知处" : t}</b>${
          i === 0
            ? '<div class="fl-miniHero fl-row">' +
              art(slide) +
              books[slide].name +
              '</div><div class="fl-miniNums">45　12　41.3</div><div class="fl-miniChart">' +
              week
                .map((v) => '<span style="height:' + v + '%"></span>')
                .join("") +
              "</div>"
            : i === 1
              ? '<div class="fl-thumb">' +
                books
                  .slice(0, 6)
                  .map((b) => art(b.id))
                  .join("") +
                "</div>"
              : "<p>山中落了一夜的雪。清晨，风从檐角吹过，一枚铜铃轻轻响了起来。</p><p>他缓步走近，在石阶下停住。</p>"
        }</div>` + t,
        "fl-sample",
      ),
    )
    .join(
      "",
    )}</div><div class="fl-card">${toggle("link", "切换主题时保留单独设置") + toggle("random", "启动随机换主题")}</div><div class="fl-between fl-period"><h2>混搭槽位</h2>${btn("reset", "恢复默认", "fl-blue")}</div><div class="fl-slots">${slots.map((t, i) => btn("slot:" + i, icon(slotIcons[i], 25) + `<div class="fl-grow">${t}<small>${s.overrides.includes(i) ? "单独换过" : "随主题"}</small></div>` + arrow, "fl-card")).join("")}</div>`;
}
