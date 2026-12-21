function actions(a) {
  const [k, v] = a.split(":"),
    i = Number(v);
  if (k === "about")
    return explain(
      "关于与致谢",
      "Folio · 视觉样板<br>图标来自 Phosphor Icons（MIT）。<br>排版方案参考 huixiangdanta 的 Pie-FontManager。此版仅演示系统字体与颜色效果，尚未集成原版代码。",
    );
  if (k === "clear") return replaceIcon(v, "");
  if (k === "scheme" || k === "variant") {
    if (k === "scheme") scheme = i;
    else variant = i;
    return slot(3);
  }
  if (k === "controls" || k === "tool") {
    if (k === "tool") tool = i;
    return toolsPanel();
  }
  if (["model", "preset", "persona"].includes(k) && v !== undefined) {
    s[k] = i;
    save();
    return toolsPanel();
  }
  if (k === "toggle" && ["world", "memory", "creative"].includes(v)) {
    s[v] = !s[v];
    save();
    return toolsPanel();
  }
  if (k === "simulate") {
    simulating = !simulating;
    draw();
    if (simulating)
      setTimeout(() => {
        if (simulating && page === 6) {
          simulating = false;
          draw();
        }
      }, 3000);
    return;
  }
  if (k === "face" || k === "ink") {
    s[k] = i;
    return refresh(k);
  }
  if (k === "go") return go(i);
  if (k === "back") return go(page === 5 ? 1 : previous === 4 ? 3 : previous);
  if (k === "close") return close();
  if (k === "more")
    return sheet(
      pages[page],
      (page === 1
        ? line("shelf", "书架设置") + line("cats", "分类管理")
        : line("report", "年度手账") + line("recent", "最近在聊")) +
        line("go:4", "主题混搭") +
        line("settings", "应用设置"),
    );
  if (k === "views")
    return sheet(
      "书架视图",
      views
        .map((v, j) =>
          line(
            "view:" + j,
            icon(viewIcons[j], 21, j === s.view) + v,
            j === s.view ? icon("check") : "",
          ),
        )
        .join("") + line("shelf", "书架设置"),
    );
  if (k === "search") {
    searching = !searching;
    q = "";
    draw();
    document.querySelector("#fl-search")?.focus();
    return;
  }
  if (k === "resume") {
    current = i;
    chapter = 5;
    menu = false;
    hiddenInput = false;
    return go(6);
  }
  if (k === "quick") quick = i;
  if (k === "slide") slide = i;
  if (k === "banner") s.banner = false;
  if (k === "dark") return actions("toggle:dark");
  if (k === "palette") return palette();
  if (k === "settings") return settings();
  if (k === "hide") {
    s.hide = true;
    root.style.removeProperty("--fl-left");
    root.style.removeProperty("--fl-top");
    close();
  }
  if (k === "goal")
    return sheet(
      "今日目标",
      range("goal", "目标分钟", 10, 180, 5) +
        line("close", "完成", icon("check")),
    );
  if (k === "report") return poster();
  if (k === "saveposter") {
    const link = document.createElement("a");
    link.download = "Folio-2026.png";
    link.href = document.querySelector("#fl-poster").toDataURL();
    link.click();
    return;
  }
  if (k === "recent")
    return sheet(
      "最近在聊",
      books.slice(0, 6).map(quickRow).join("") + line("go:1", "全部角色"),
    );
  if (k === "shelf") return shelfSettings();
  if (k === "cat") cat = cats()[i];
  if (k === "cats") return categories();
  if (["up", "down"].includes(k)) {
    const j = i + (k === "up" ? -1 : 1);
    [s.cats[i], s.cats[j]] = [s.cats[j], s.cats[i]];
    draw();
    return categories();
  }
  if (k === "options") {
    let b = books[i];
    return sheet(
      b.name,
      line("read:" + i, "继续对话") +
        line("detail:" + i, "查看详情") +
        line(
          "fav:" + i,
          favorite(b) ? "取消收藏" : "加入收藏",
          icon("star", 20, favorite(b)),
        ),
    );
  }
  if (k === "fav") {
    s.fav = favorite(books[i]) ? s.fav.filter((x) => x !== i) : [...s.fav, i];
    close();
  }
  if (k === "view") {
    close();
    s.view = i;
    changed("view");
  }
  if (k === "detail" || k === "read") {
    if (current !== i) chapter = 0;
    current = i;
    menu = true;
    hiddenInput = false;
    detailTab = 0;
    return go(k === "read" ? 6 : 5);
  }
  if (k === "period") {
    period = i;
    offset = 0;
  }
  if (k === "periodBack" && period < 4) offset = Math.max(-5, offset - 1);
  if (k === "periodNext") offset++;
  if (k === "slot") {
    scheme = +s.dark;
    variant = 0;
    return slot(i);
  }
  if (k === "reset" || k === "follow") {
    if (k === "reset") s.custom = {};
    else if ([3, 11].includes(activeSlot))
      for (const key of Object.keys(s.custom))
        if (key.startsWith(activeSlot === 3 ? "nav." : "action."))
          delete s.custom[key];

    (k === "reset" ? slotKeys : [slotKeys[activeSlot]])
      .flat()
      .forEach((key) => (s[key] = defaults[key]));
    s.overrides =
      k === "reset" ? [] : s.overrides.filter((n) => n !== activeSlot);
    close();
  }
  if (k === "toggle") {
    s[v] = !s[v];
    return refresh(v);
  }
  const field = {
    color: "accent",
    paper: "read",
    stand: "stand",
    setview: "view",
    sort: "sort",
    input: "input",
  }[k];
  if (field) {
    s[field] = k === "color" ? colors[i] : i;
    return refresh(field);
  }
  if (k === "detailtab") detailTab = i;
  if (k === "archives")
    return sheet(
      "切换存档",
      line("chapter:0", books[current].file + " · 主线") +
        line("chapter:3", books[current].file + " · 分支 · 风起时"),
    );
  if (k === "menu") {
    simulating = false;
    menu = !menu;
    hiddenInput = false;
  }
  if (k === "pen") hiddenInput = true;
  if (k === "night") s.read = s.read === 3 ? 0 : 3;
  if (k === "reading") return sheet("阅读设置", readSettings());
  if (k === "catalog" || k === "find")
    return sheet(
      books[current].name + " · " + words(books[current]),
      (k === "find"
        ? '<input id="fl-find" class="fl-field" placeholder="搜索章节">'
        : "") + catalog(),
    );
  if (k === "chapter") {
    chapter = i;
    return go(6);
  }
  if (k === "bookmark") {
    const id = current + ":" + chapter;
    s.bookmarks = s.bookmarks.includes(id)
      ? s.bookmarks.filter((x) => x !== id)
      : s.bookmarks.concat(id);
  }
  if (k === "notes" || k === "booknotes")
    return sheet(
      k === "notes" ? "全部笔记" : "笔记",
      noteList(k === "notes") +
        (k === "notes" ? "" : line("addnote", "新建笔记", icon("plus"))),
    );
  if (k === "addnote")
    return sheet(
      "新建笔记",
      '<textarea id="fl-note" class="fl-field" rows="5" placeholder="写下这一刻的想法…"></textarea>' +
        line("savenote", "保存", icon("check")),
    );
  if (k === "savenote") {
    const text = document.querySelector("#fl-note").value.trim();
    if (!text) return;
    s.notes.unshift({ id: current, text });
    close();
  }
  if (k === "persona")
    return sheet(
      "当前人设",
      line("close", art(11, "fl-round") + "Ame", icon("check")),
    );
  if (k === "tools")
    return explain(
      "酒馆工具",
      "离线样板展示原生抽屉的入口。接入酒馆后将直接打开对应的原生面板。",
    );
  if (k === "safe" || k === "native" || k === "demo")
    return explain(
      "离线视觉样板",
      "当前使用模拟数据，未接管酒馆，也不会向模型发送消息。",
    );
  if (k === "backup")
    return sheet(
      "同步与备份",
      line("download", "下载样板设置与笔记", icon("download")),
    );
  if (k === "download") {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(s, null, 2)], { type: "application/json" }),
    );
    link.download = "folio-preview.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1500);
    return close();
  }
  draw();
}
