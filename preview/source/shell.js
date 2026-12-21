function FlIcon({ slot, fallback, size = 22, fill = false }) {
  const custom = slot && s.custom[slot];
  if (custom?.startsWith("data:image/"))
    return `<img class="fl-replacement" width="${size}" height="${size}" src="${escape(custom)}" alt="">`;
  if (custom)
    return `<span class="fl-glyph" style="font-size:${size}px">${escape(custom)}</span>`;
  return `<svg width="${size}" height="${size}" aria-hidden="true" fill="currentColor" viewBox="0 0 256 256"><use href="#fl-i-${fallback}${fill ? "-fill" : ""}"/></svg>`;
}
const icon = (fallback, size = 21, fill = false) =>
  FlIcon({ fallback, size, fill });
const actionIcon = (slot, fallback, fill = false) =>
  FlIcon({ slot: "action." + slot, fallback, fill });
const navKey = (i, selected, dark) => `nav.${i}.${+selected}.${+dark}`;
const btn = (a, t, c = "", label = "") =>
  `<button data-act="${a}" class="${c}" ${label ? 'title="' + label + '" aria-label="' + label + '"' : ""}>${t}</button>`;
const ib = (a, n, l, size = 22) => btn(a, icon(n, size), "fl-icon", l);
const art = (id, c = "") =>
  `<span class="fl-art ${c}" style="--fl-x:${((id % 4) * 100) / 3}%;--fl-y:${Math.floor(id / 4) * 50}%"></span>`;
const escape = (t) =>
  String(t)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const arrow = icon("chevron-right", 17);
const line = (a, t, v = arrow) =>
  btn(a, `<span class="fl-row">${t}</span>${v}`, "fl-line");
const segment = (list, value, k, images = []) =>
  `<div class="fl-segment">${list.map((t, i) => btn(k + ":" + i, (images[i] ? icon(images[i], 17) : "") + t, value === i ? "fl-on" : "")).join("")}</div>`;
const range = (k, t, min, max, step = 1) =>
  `<label class="fl-line fl-row">${t}<input type="range" data-key="${k}" min="${min}" max="${max}" step="${step}" value="${s[k]}"><output>${s[k]}</output></label>`;
const toggle = (k, t) =>
  line("toggle:" + k, t, icon(s[k] ? "toggle-right" : "toggle-left", 28));
const words = (b) =>
  b.words < 10000 ? b.words + " 字" : (b.words / 10000).toFixed(1) + " 万字";
const time = (m) =>
  m < 60 ? m + " 分钟" : Math.floor(m / 60) + " 小时 " + (m % 60) + " 分钟";
const clock = (m) => Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
function links(c) {
  const active = page === 4 ? 3 : page >= 5 ? 1 : page;
  return `<nav class="fl-links ${c}">${navIcons.map((n, i) => btn("go:" + i, FlIcon({ slot: navKey(i, active === i, s.dark), fallback: n, size: 23, fill: active === i }) + ["首页", "书架", "统计", "我的"][i], active === i ? "fl-on" : "")).join("")}</nav>`;
}
const quickRow = (b) =>
  btn(
    "read:" + b.id,
    art(b.id, "fl-round") +
      `<span class="fl-cut">${b.name}<small>${b.file}</small></span>`,
    "fl-quick",
  );
function side() {
  return `<aside class="fl-side fl-col"><div class="fl-logo fl-row"><span class="fl-blue">${icon("book-open", 38, true)}</span>Folio</div>${links("fl-col")}<div class="fl-switch fl-row">${btn("quick:0", "最近在聊", quick ? "" : "fl-on")}<span>·</span>${btn("quick:1", "收藏", quick ? "fl-on" : "")}</div><div class="fl-scroll fl-grow">${(quick ? books.filter((b) => s.fav.includes(b.id)) : books.slice(0, 5)).map(quickRow).join("") || "暂无收藏"}</div><footer class="fl-sidefoot fl-between">${btn("go:3", art(11, "fl-round") + "<b>Ame</b>")}${ib("settings", "settings", "应用设置", 20)}</footer></aside>`;
}
let searching = false;
function heading() {
  const tools =
    page === 1
      ? ib("search", "search", "搜索角色") +
        ib("views", viewIcons[s.view], "书架视图")
      : ib("dark", s.dark ? "sun" : "moon", "切换明暗模式");
  return `<header class="fl-heading fl-between"><div class="fl-row">${page >= 4 ? ib("back", "arrow-left", "返回") : ""}<h1>${pages[page]}</h1></div><div class="fl-row">${tools}${ib("more", "circle-ellipsis", "更多", 24)}</div></header>`;
}
function apply() {
  root.dataset.flDark = +s.dark;
  document.querySelector('meta[name="theme-color"]').content = s.dark
    ? "#131e31"
    : "#e9f2fc";
  root.dataset.flFace = s.face;
  root.dataset.flInk = s.ink;
  root.style.setProperty("--fl-read-max-width", s.width + "px");
  root.style.setProperty(
    "--fl-accent",
    s.dark && s.accent === defaults.accent ? "#659fd5" : s.accent,
  );
  root.style.setProperty("--fl-watermark-opacity", s.mark / 100);
  root.style.setProperty("--fl-read-font-size", s.font + "px");
  root.style.setProperty("--fl-read-line-height", s.line);
  root.dataset.flFrame = +s.frame;
  root.dataset.flCover = +s.cover;
  root.dataset.flInput = s.input;
}
function draw() {
  apply();
  save();
  const enteringSpines =
    page === 1 && s.view === 3 && !document.querySelector(".fl-main");
  document.title = "Folio · " + pages[page];
  const draft =
    document.querySelector("#fl-message")?.dataset.book === String(current)
      ? document.querySelector("#fl-message").value
      : "";
  app.innerHTML =
    side() +
    `<div class="fl-stage">${page === 6 ? reader() : '<main class="fl-main">' + heading() + [home, shelf, stats, profile, mix, detail][page]() + "</main>" + links("fl-nav")}</div>` +
    (s.hide ? "" : btn("palette", icon("palette", 26), "fl-float", "调色盘")) +
    (s.effect ? '<div class="fl-snow"></div>' : "");
  if (draft && document.querySelector("#fl-message"))
    document.querySelector("#fl-message").value = draft;
  if (enteringSpines)
    document.querySelector("#fl-results").innerHTML = results();
}
const week = [32, 55, 24, 68, 42, 78, 45];
function chart(
  vals = week,
  labels = ["周一", "周二", "周三", "周四", "周五", "周六", "今天"],
  title = "近 7 日",
  unit = "分钟",
) {
  const step = Math.ceil(Math.max(...vals) / 30) * 10;
  return `<section class="fl-card fl-trend" ${page === 0 ? 'data-act="go:2" tabindex="0" role="button"' : ""}><div class="fl-between"><h2>${title}</h2><span class="fl-row fl-muted">共 ${time(vals.reduce((a, b) => a + b, 0))}${page === 0 ? arrow : ""}</span></div><div class="fl-plot"><div class="fl-axis">${[3, 2, 1, 0].map((i) => "<span>" + step * i + (i === 3 ? " " + unit : "") + "</span>").join("")}</div><div class="fl-bars">${[0, 1, 2, 3].map((i) => `<div class="fl-gridline" style="bottom:${(100 * i) / 3}%"></div>`).join("")}${vals.map((v, i) => `<div class="fl-bar" style="height:${(100 * v) / (step * 3)}%"><b>${v}</b><span>${labels[i]}</span></div>`).join("")}</div></div></section>`;
}
const quotes = [
  "“山中雪已停，要不要一起去看日出？”",
  "“等到满城枫红，我还在这里等你。”",
  "“星海有尽头，可我们还没有。”",
  "“明天，也来图书馆吧。”",
];
const duration = (b) => [455, 243, 879, 130][b.id] || b.floors;
const volume = [
  "第三卷 · 雪落松间",
  "第二卷 · 故城秋色",
  "第五卷 · 遥远信号",
  "第一卷 · 窗边的夏天",
];
function home() {
  const b = books[slide];
  const badges = [
    ["stack", b.floors + " 楼"],
    ["book-open", words(b)],
    ["clock", time(duration(b))],
  ];
  const numbers = [
    ["goal", "hourglass", "今日沉浸", "45", "分钟"],
    ["go:2", "calendar-check", "连续陪伴", "12", "天"],
    ["go:2", "pen-nib", "本月累计", "41.3", "万字"],
  ];
  return `<div class="fl-home fl-col">
 <section class="fl-card fl-current">
 ${art(slide, "fl-halo")}<div class="fl-panorama"></div>
 <div class="fl-between fl-herotop"><h2 class="fl-row"><span class="fl-blue">${icon("book-open", 24, true)}</span>正在继续的故事</h2><div class="fl-row fl-stepper">${ib("slide:" + ((slide + 3) % 4), "chevron-left", "上一位角色", 18)}${ib("slide:" + ((slide + 1) % 4), "chevron-right", "下一位角色", 18)}</div></div>
 <div class="fl-story">
 ${btn("detail:" + slide, art(slide, "fl-cover"), "fl-hardcover", b.name + " · 查看详情")}
 <div class="fl-blurb">${btn("detail:" + slide, b.name, "fl-name")}<p>${b.file}<span> / </span>${volume[slide]}</p></div>
 <div class="fl-badges">${badges.map(([n, t]) => `<span>${icon(n, 16)}${t}</span>`).join("")}</div>
 <p class="fl-quote">${quotes[slide]}</p>
 ${btn("resume:" + slide, "继续对话" + icon("arrow-right", 19), "fl-primary")}
 </div></section>
 <div class="fl-numbers">${numbers.map(([a, n, t, v, u], i) => btn(a, `<span class="fl-statIcon">${icon(n, 25)}</span><span class="fl-statText"><small>${t}</small><span><b>${v}</b> ${u}</span></span>${!i ? `<span class="fl-progress"><span style="width:${Math.min(100, 4500 / s.goal)}%"></span></span>` : ""}`, "fl-card")).join("")}</div>
 ${chart(week, undefined, "近 7 日对话节奏")}
 ${s.banner ? btn("report", icon("book-bookmark", 25) + "<b>2026 年度手账</b>" + arrow, "fl-annual") : ""}
 </div>`;
}
