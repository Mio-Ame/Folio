const titles = ["初见", "故人来信", "灯下", "风起时", "归途", "长夜将明"];
function catalog() {
  return titles
    .map((t, i) =>
      line(
        "chapter:" + i,
        "第 " +
          (i + 1) +
          " 章　" +
          t +
          (s.bookmarks.includes(current + ":" + i)
            ? icon("bookmark", 16, true)
            : ""),
        i === chapter ? "<small>当前</small>" : arrow,
      ),
    )
    .join("");
}
const noteList = (all = false) =>
  s.notes
    .filter((n) => all || n.id === current)
    .map((n) =>
      line(
        "detail:" + n.id,
        escape(n.text),
        "<small>" + books[n.id].name + "</small>",
      ),
    )
    .join("") || '<p class="fl-muted">暂无笔记</p>';
function detail() {
  const b = books[current];
  return (
    `<div class="fl-card fl-ink fl-row fl-detail">${art(current)}<div class="fl-col fl-grow"><h2>${b.name}</h2>${btn("archives", b.file + icon("chevron-down", 16))}${btn("read:" + current, "继续对话", "fl-primary")}</div>${btn("fav:" + current, icon("star", 24, favorite(b)), "fl-blue", favorite(b) ? "取消收藏" : "收藏")}</div>` +
    metrics([
      [b.floors + " 楼", "总楼层", "layers"],
      [words(b), "累计字数", "book-open"],
      [clock([455, 243, 879, 130][current] || b.floors), "累计时长", "clock"],
    ]) +
    `<div class="fl-card">${tabs(["统计", "信息", "手记", "笔记", "目录", "角色"], detailTab, "detailtab")}${
      [
        chart(
          week.map((v) => Math.round(v / (current + 2))),
          undefined,
          "近 7 日",
        ),
        b.desc + line("archives", "当前存档", b.file) + "作者 · " + b.author,
        `<textarea class="fl-field" rows="6" id="fl-journal" placeholder="写下你的剧情计划…">${escape(s["journal" + current] || "")}</textarea>`,
        noteList() + line("addnote", "新建笔记", icon("plus")),
        catalog(),
        quickRow(b) + line("persona", art(11, "fl-round") + "Ame"),
      ][detailTab]
    }</div>`
  );
}
const readThemes = ["宣纸", "暖杏", "青竹", "夜色"],
  papers = ["var(--fl-read-bg)", "#f3e5ce", "#e0ecdf", "#171b21"];
function readSettings() {
  return (
    range("brightness", "亮度", 40, 100) +
    range("font", "字号", 13, 26, 0.5) +
    range("line", "行距", 1.2, 2.6, 0.05) +
    '<h3 class="fl-period">阅读主题</h3><div class="fl-row">' +
    readThemes
      .map((t, i) =>
        btn("paper:" + i, t, "fl-paper " + (s.read === i ? "fl-on" : "")),
      )
      .join("") +
    "</div>" +
    line("slot:12", "排版与字体") +
    line("slot:10", "输入框布局") +
    line("archives", "切换存档")
  );
}
function reader() {
  const b = books[current],
    dark = s.read === 3 || (s.read === 0 && s.dark);
  return `<article class="fl-reader ${dark ? "fl-night" : "fl-day"}" style="--fl-paper:${papers[s.read]};color:${dark ? "#dde3ea" : "#24272c"};--fl-dim:${1 - s.brightness / 100}"><header class="fl-between">${ib("go:1", "arrow-left", "返回书架")}${btn("recent", b.name + icon("chevron-down", 15), "fl-cut")}<div class="fl-row">${ib("catalog", "list", "目录") + btn("controls", actionIcon("quickMenu", "sliders-horizontal"), "fl-icon", "对话快捷控制") + ib("palette", "palette", "调色盘")}</div></header>
<div class="fl-prose" data-act="menu"><div class="fl-between"><small>${b.file}</small>${btn("bookmark", actionIcon("bookmark", "bookmark", s.bookmarks.includes(current + ":" + chapter)), "fl-icon", "书签")}</div><h2>${chapter === 5 && current < 4 ? volume[current] : "第 " + (chapter + 1) + " 章　" + titles[chapter]}</h2><p>${b.desc}</p><p>${["清晨的风从檐角吹过，远处传来一声铃响。", "信上的墨迹已经褪色，唯独那枚朱印依旧鲜明。", "一盏孤灯，在微凉的夜色中轻轻摇曳。", "风卷起纸页，露出一行工整的字。", "来时的路，早已变了模样。", "天边隐约透出一线晨光。"][chapter]}</p><p>${b.name}在窗前停住，目光落在桌上的那封信上。</p><p>“等了这么久，终于有消息了。”</p>${s.divider ? "<hr>" : ""}<p>我伸出手，把折好的纸慢慢展开。上面是一幅手绘的地图，细细的线条一直延伸到纸张的边缘。</p><p>窗外渐渐安静下来，只有风翻动书页的声音。</p><p class="fl-dialogue">${quotes[current] || "“这一次，我们一起去吧。”"}</p></div>
<footer>${menu ? `<div class="fl-between fl-muted"><span>${clock(duration(b))} · ${Math.ceil(((chapter + 1) * b.floors) / 6)} / ${b.floors} 楼</span><span>4,820 Tokens · ${s.notes.filter((n) => n.id === current).length} 笔记</span></div><input type="range" aria-label="章节" data-key="chapter" min="0" max="5" value="${chapter}"><div class="fl-between">${["目录", "笔记", s.read === 3 ? "日间" : "夜间", "设置"].map((t, i) => btn(["catalog", "booknotes", "night", "reading"][i], icon(["list", "notebook-pen", s.read === 3 ? "sun" : "moon", "settings"][i]) + t, "fl-tile")).join("")}</div>` : s.input === 1 && !hiddenInput ? ib("pen", "pen", "显示输入框") : `<div class="fl-row"><input class="fl-field" placeholder="输入对话…" id="fl-message" data-book="${current}">${ib("demo", "refresh-cw", "重新生成") + ib("demo", "step-forward", "继续") + btn("simulate", simulating ? actionIcon("stop", "stop", true) : actionIcon("send", "send", true), "fl-icon", simulating ? "停止演示" : "模拟发送")}</div>`}</footer></article>`;
}
function sheet(t, body) {
  modal.innerHTML = `<div class="fl-overlay"><section class="fl-sheet" role="dialog" aria-modal="true" aria-label="${t}"><header class="fl-between"><h2>${t}</h2>${ib("close", "x", "关闭")}</header>${body}</section></div>`;
}
function close() {
  modal.innerHTML = "";
  activeSlot = -1;
}
function go(i) {
  close();
  if (i !== page) {
    previous = page;
    page = i;
  }
  if (i === 1) {
    searching = false;
    q = "";
    cat = "全部";
  }
  draw();
  scrollTo(0, 0);
}
const colors = [
  "#2f74b5",
  "#41796c",
  "#8b5e49",
  "#a05d74",
  "#776397",
  "#455363",
];
function swatches() {
  return `<div class="fl-col"><div class="fl-between fl-colors">${colors.map((c, i) => `<button style="background:${c}" data-act="color:${i}" aria-label="${c}">${c === s.accent ? icon("check", 18) : ""}</button>`).join("")}<input type="color" data-key="accent" aria-label="自定义颜色" value="${s.accent}"></div>${toggle("dark", "深色模式")}</div>`;
}
function palette() {
  sheet(
    "调色盘",
    swatches() +
      range("mark", "水印浓度", 0, 30) +
      line("go:4", icon("blend") + "主题混搭") +
      line("slot:1", icon("book-open") + "阅读主题") +
      line("hide", icon("eye-off") + "隐藏调色盘") +
      line("native", icon("log-out") + "一键切回原生酒馆"),
  );
}
let activeSlot = -1;
function slot(i) {
  activeSlot = i;
  sheet(
    slots[i],
    [
      swatches(),
      readSettings(),
      toggle("cover", "使用水墨书封边框") + range("radius", "封面圆角", 0, 24),
      customizer(false),
      toggle("splash", "月夜开屏") +
        '<div class="fl-banner" style="height:120px"></div>',
      segment(["隐藏", "收藏", "最近在聊"], s.stand, "stand"),
      range("mark", "水印浓度", 0, 30),
      toggle("frame", "书墨头像框") + quickRow(books[0]),
      toggle("divider", "章节分割线"),
      toggle("effect", "飘雪"),
      '<p class="fl-period">输入框</p>' +
        segment(["常驻胶囊", "纯阅读", "同宽居中"], s.input, "input") +
        '<p class="fl-period">书架视图</p>' +
        segment(views, s.view, "setview"),
      customizer(true),
      typePanel(),
    ][i] + line("follow", "恢复随主题", icon("rotate-ccw", 17)),
  );
}
const slotKeys = [
  ["accent", "dark"],
  ["read", "font", "line", "brightness"],
  ["radius", "cover"],
  [],
  ["splash"],
  ["stand"],
  ["mark"],
  ["frame"],
  ["divider"],
  ["effect"],
  ["input", "view"],
  [],
  ["face", "ink", "width"],
];
function changed(k) {
  const i = slotKeys.findIndex((keys) => keys.includes(k));
  if (i >= 0 && !s.overrides.includes(i)) s.overrides.push(i);
}
function refresh(k) {
  changed(k);
  draw();
  if (activeSlot >= 0) slot(activeSlot);
  else if (modal.textContent.includes("书架设置") && page === 1)
    shelfSettings();
  else if (
    modal.textContent.includes("调色盘") &&
    modal.querySelector("h2")?.innerText === "调色盘"
  )
    palette();
  else if (modal.textContent.includes("应用设置")) settings();
  else if (page === 6 && k === "read") sheet("阅读设置", readSettings());
}
function settings() {
  sheet(
    "应用设置",
    toggle("dark", "深色模式") +
      toggle("banner", "首页年度手账") +
      toggle("hide", "隐藏调色盘") +
      line("go:4", "主题混搭") +
      line("native", "一键切回原生酒馆"),
  );
}
const explain = (t, body) =>
  sheet(t, "<p>" + body + "</p>" + line("close", "知道了", icon("check")));
function categories() {
  sheet(
    "分类管理",
    '<p class="fl-muted">全部与收藏固定在最前面</p>' +
      s.cats
        .map(
          (t, i) =>
            `<div class="fl-line fl-row"><span class="fl-grow">${t}</span>${i ? ib("up:" + i, "arrow-up", "上移") : ""}${i < s.cats.length - 1 ? ib("down:" + i, "arrow-down", "下移") : ""}</div>`,
        )
        .join(""),
  );
}
let variant = 0,
  scheme = 0,
  tool = 0,
  simulating = false;
function customizer(actionsOnly) {
  const labels = actionsOnly
    ? ["发送", "停止生成", "快捷工具", "收藏书签"]
    : ["首页", "书架", "统计", "我的"];
  const ids = ["send", "stop", "quickMenu", "bookmark"];
  return (
    (actionsOnly
      ? ""
      : segment(["浅色", "深色"], scheme, "scheme") +
        segment(["未选中", "已选中"], variant, "variant")) +
    labels
      .map((t, i) => {
        const key = actionsOnly
          ? "action." + ids[i]
          : navKey(i, variant, scheme);
        const val = s.custom[key] || "";
        return `<div class="fl-custom fl-line fl-row"><span class="fl-blue">${FlIcon({ slot: key, fallback: actionsOnly ? ["send", "stop", "sliders-horizontal", "bookmark"][i] : navIcons[i], fill: !actionsOnly && variant })}</span><span class="fl-grow">${t}<small>${val ? "单独换过" : "随主题"}</small></span><input aria-label="${t}字符" data-glyph="${key}" placeholder="字符" value="${val.startsWith("data:image/") ? "" : escape(val)}"><label title="上传图标">${icon("image")}<input hidden data-upload="${key}" accept="image/png,image/webp,image/svg+xml" type="file"></label>${ib("clear:" + key, "rotate-ccw", "重置图标", 18)}</div>`;
      })
      .join("") +
    "<small>可以输入一个字符或 Emoji，也可以上传 PNG、WebP 或 SVG 图片。</small>"
  );
}
function replaceIcon(key, val) {
  if (val) s.custom[key] = val;
  else delete s.custom[key];
  const nav = key.startsWith("nav."),
    i = nav ? 3 : 11;
  s.overrides = s.overrides.filter((x) => x !== i);
  if (Object.keys(s.custom).some((x) => x.startsWith(nav ? "nav." : "action.")))
    s.overrides.push(i);
  draw();
  if (activeSlot === i) slot(i);
}
function typePanel() {
  return `<p class="fl-example">山中雪已停，要不要一起去看日出？</p><b>正文字体</b>${segment(["系统", "宋体", "楷体"], s.face, "face")}<b>对白效果</b>${segment(["原色", "双色", "三色"], s.ink, "ink")}${range("width", "页宽", 420, 1080, 20)}${line("about", "关于与致谢")}`;
}
function toolsPanel() {
  const body = [
    "<p>模型渠道 · 示例</p>" +
      segment(["OpenAI", "Claude", "本地模型"], s.model, "model") +
      range("temperature", "Temperature", 0, 2, 0.1),
    segment(["日常", "叙事", "冒险"], s.preset, "preset") +
      toggle("creative", "允许自由发挥"),
    toggle("world", books[current].file + " · 世界书") +
      toggle("memory", "人物记忆"),
    segment(["Ame", "明月", "旅人"], s.persona, "persona"),
  ][tool];
  sheet(
    "对话快捷控制",
    tabs(["API", "预设", "世界书", "人设"], tool, "tool") +
      body +
      line("native", "打开酒馆原生完整面板") +
      "<small>仅演示快捷设置，未连接酒馆。</small>",
  );
}
async function poster() {
  sheet(
    "年度手账",
    '<canvas id="fl-poster" width="900" height="1160"></canvas>' +
      btn("saveposter", icon("download") + "保存 PNG", "fl-primary"),
  );
  const canvas = document.querySelector("#fl-poster"),
    ctx = canvas.getContext("2d");
  const banner = new Image();
  banner.src =
    getComputedStyle(
      document.querySelector(".fl-annual") ||
        Object.assign(document.createElement("div"), {
          className: "fl-banner",
        }),
    ).backgroundImage?.split('"')[1] || "";
  const mark = new Image();
  mark.src = getComputedStyle(root)
    .getPropertyValue("--fl-mark")
    .trim()
    .replace(/^url\(["']?|["']?\)$/g, "");
  if (!banner.getAttribute("src")) {
    const tmp = document.createElement("div");
    tmp.className = "fl-banner";
    modal.append(tmp);
    banner.src = getComputedStyle(tmp).backgroundImage.split('"')[1];
    tmp.remove();
  }
  await Promise.allSettled([banner.decode(), mark.decode()]);
  ctx.fillStyle = "#f7fbff";
  ctx.fillRect(0, 0, 900, 1160);
  ctx.fillStyle = "#11253e";
  ctx.fillRect(0, 0, 900, 300);
  if (banner.naturalWidth) ctx.drawImage(banner, 0, 0, 900, 300);
  if (mark.naturalWidth) {
    ctx.globalAlpha = 0.68;
    ctx.drawImage(mark, 0, 860, 900, 300);
    ctx.globalAlpha = 1;
  }
  const label = (text, x, y, font, color) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  };
  label("2026", 60, 157, "94px Georgia", "#f9e9ca");
  label("Folio   ·   年 度 手 账", 65, 223, "32px serif", "#f9e9ca");
  const thick = books.reduce((x, y) => (x.words > y.words ? x : y));
  for (const [i, [key, value]] of [
    ["累计沉浸时长", "41 小时 12 分钟"],
    ["累计对话字数", "296.6 万字"],
    ["最厚书脊", thick.name + " · " + words(thick)],
  ].entries()) {
    label(key, 62, 399 + i * 169, "30px sans-serif", "#60738a");
    label(value, 62, 481 + i * 169, "bold 55px serif", "#1d436b");
  }
  label("Folio   /   示例数据", 62, 922, "24px sans-serif", "#617593");
}
