import { readAction, filterQuick, detailStats } from "./reading.js";
import { btn, ib, line, esc, icon, showSheet } from "./ui.js";
import { createShelf } from "./bookshelf/index.js";
import { renderShell, showDock, showDetails } from "./shell.js";
import { createStore } from "../core/store.js";
import { nativeTarget, dockTargets } from "../adapters/native.js";
import { gestures } from "./gestures.js";

export function controller(services) {
  const { root, host, bridge, settings, save, covers, db, notify, signal } =
    services;
  const scroll = root.querySelector(".fl-body");
  const stage = root.querySelector("#fl-app");
  stage.innerHTML =
    '<aside class="fl-side fl-col"></aside><div id="fl-content"></div>';
  const side = stage.querySelector(".fl-side");
  const content = stage.querySelector("#fl-content");
  let lastSide, lastBar;
  const modal = root.querySelector("#fl-modal");
  const store = createStore(draw),
    { state } = store;
  const refreshCovers = () => covers.observe(root);
  let files = [],
    fileId,
    sequence = 0;
  function close() {
    sequence++;
    if (modal.childElementCount) {
      modal.replaceChildren();
      refreshCovers();
    }
  }
  function sheet(title, body) {
    if (signal.aborted) return;
    showSheet(root, title, body);
    refreshCovers();
  }
  function suspend() {
    close();
    state.active = false;
    host.dataset.flView = "native";
    scroll.hidden = true;
    root.querySelector("#fl-return").hidden = false;
    services.stageMode(false, false, false);
  }
  function resume() {
    if (signal.aborted) return;
    scroll.hidden = false;
    root.querySelector("#fl-return").hidden = true;
    state.active = true;
    bridge.refreshCounts();
    draw();
  }
  async function open(id, file) {
    if (state.opening) return;
    if (
      !document.querySelector("#sheld #chat") ||
      !document.querySelector("#sheld #send_form")
    )
      throw Error("当前酒馆尚未加载聊天区");
    const prev = services.context();
    const newChat =
      !state.hasOpened ||
      prev.characters?.[prev.characterId]?.avatar !== id ||
      (file && prev.chatId !== file);
    state.opening = true;
    try {
      await bridge.open(id, file);
      if (signal.aborted || !state.active) return;
      close();
      state.reading = true;
      state.hasOpened = true;
      draw();
      if (newChat)
        requestAnimationFrame(() => {
          if (!signal.aborted && state.active && state.reading) {
            const chat = document.getElementById("chat");
            if (chat) chat.scrollTop = chat.scrollHeight;
          }
        });
    } finally {
      state.opening = false;
    }
  }
  function native(key) {
    if (key === "temp") return suspend();
    if (key === "off") return services.stop();
    const run = nativeTarget(key);
    suspend();
    run();
  }
  const api = {
    ...services,
    scroll,
    state,
    save,
    books: () => bridge.books(),
    folders: services.folders,
    open,
    native,
    details: (id) => showDetails(api, id),
    favorite: async (id, wanted) => {
      await bridge.favorite(id, wanted);
      store.changed();
    },
    files: (id) => bridge.files(id),
    sheet,
    close,
    draw,
    refreshCovers,
    targets: dockTargets,
  };
  const shelf = createShelf(api);
  function draw() {
    if (signal.aborted || !state.active) return;
    const focus = root.activeElement;
    const cursor =
      focus?.id === "fl-shelf-query"
        ? [focus.selectionStart, focus.selectionEnd]
        : null;
    const top = scroll.scrollTop;
    const dark = settings.themeId === "ink";
    host.dataset.flDark = +dark;
    host.dataset.flView = state.reading ? "reading" : "folio";
    services.stageMode(true, state.reading, dark);
    if (settings.accent && /^#[0-9a-f]{6}$/i.test(settings.accent))
      host.style.setProperty("--fl-accent", settings.accent);
    else host.style.removeProperty("--fl-accent");
    const details = root.getElementById("fl-detail-stats");
    if (details) {
      const card = api.books().find((b) => b.id === details.dataset.flId);
      if (card) details.innerHTML = detailStats(card);
    }
    const shell = renderShell(api, shelf);
    if (lastSide !== shell.sidebar) {
      const top = side.querySelector(".fl-scroll")?.scrollTop || 0;
      side.innerHTML = lastSide = shell.sidebar;
      side.querySelector(".fl-scroll").scrollTop = top;
    }
    if (!state.reading || lastBar !== shell.content)
      content.innerHTML = shell.content;
    lastBar = state.reading ? shell.content : undefined;
    shelf.afterRender();
    scroll.scrollTop = top;
    if (cursor) {
      const q = root.getElementById("fl-shelf-query");
      q?.focus({ preventScroll: true });
      q?.setSelectionRange(...cursor);
    }
    refreshCovers();
  }
  function palette() {
    sheet(
      "调色盘",
      `<div class="fl-colors fl-between">${["#2f74b5", "#397361", "#875636", "#9d5973", "#72609a", "#455363"].map((c) => btn("color:" + c, c === settings.accent ? icon("check", 18) : "", "", c).replace("<button ", '<button style="background:' + c + '" ')).join("")}</div>` +
        line(
          "dark",
          icon("moon") + "深色模式",
          icon(settings.themeId === "ink" ? "toggle-right" : "toggle-left", 28),
        ) +
        line("hide", settings.hide ? "显示悬浮调色盘" : "隐藏悬浮调色盘") +
        line("dock", icon("puzzle-piece") + "插件收纳坞") +
        line("native:temp", icon("arrow-square-out") + "临时收起到原生酒馆") +
        line("native:off", icon("log-out") + "关闭 Folio"),
    );
  }
  async function dispatch(action, el) {
    const [name, ...rest] = action.split(":"),
      v = rest.join(":");
    if (name.startsWith("shelf-")) return shelf.action(name, v, el);
    if (name === "read") return readAction(api, v);
    if (name === "close") return close();
    if (name === "go") {
      close();
      if (state.reading) bridge.refreshCounts();
      state.reading = false;
      state.page = Number(v);
      scroll.scrollTop = 0;
      return draw();
    }
    if (name === "quick") return store.set({ quick: v === "1" });
    if (name === "quickFav")
      return sheet(
        "收藏角色",
        api
          .books()
          .filter((b) => b.fav)
          .map((b) => line("details:" + b.id, esc(b.name)))
          .join("") || "<p>暂未收藏角色</p>",
      );
    if (name === "resume") return resume();
    if (name === "slide") {
      const n = Math.min(5, api.books().length);
      if (n) store.set({ slide: (state.slide + Number(v) + n) % n });
      return;
    }
    if (name === "native") return native(v);
    if (name === "open") return open(v);
    if (name === "details") return api.details(v);
    if (name === "fav") {
      if (el.disabled) return;
      el.disabled = true;
      try {
        await api.favorite(v, !api.books().find((x) => x.id === v).fav);
        if (el.isConnected) api.details(v);
      } finally {
        el.disabled = false;
      }
      return;
    }
    if (name === "files") {
      const n = ++sequence;
      fileId = v;
      files = await api.files(v);
      if (n === sequence)
        sheet(
          "切换存档",
          files.map((f, i) => line("file:" + i, esc(f))).join("") ||
            "<p>暂无其他存档</p>",
        );
      return;
    }
    if (name === "file") return open(fileId, files[Number(v)]);
    if (name === "dock") return showDock(api);
    if (name === "launch") {
      const item = dockTargets().find((x) => x.key === v);
      if (!item) return showDock(api);
      suspend();
      item.run();
      return;
    }
    if (name === "pin") {
      if (settings.pins.includes(v))
        settings.pins = settings.pins.filter((x) => x !== v);
      else if (settings.pins.length < 8) settings.pins.push(v);
      else throw Error("最多固定 8 个入口");
      save();
      draw();
      return showDock(api);
    }
    if (name === "palette") return palette();
    if (["dark", "color", "hide"].includes(name)) {
      if (name === "dark") {
        settings.themeId = settings.themeId === "ink" ? "paper" : "ink";
        delete settings.accent;
      }
      if (name === "color") settings.accent = v;
      if (name === "hide") settings.hide = !settings.hide;
      save();
      draw();

      if (modal.childElementCount) palette();
      return;
    }
    if (name === "safe") {
      const url = new URL(location.href);
      url.searchParams.set("fl_safe", "1");
      return sheet(
        "安全模式",
        "<p>下次以此地址进入将跳过 Folio。删除 fl_safe 参数后恢复。</p>" +
          `<a class="fl-safe" href="${esc(url.href)}">以原生模式重新加载</a>`,
      );
    }
    if (name === "storage") {
      const estimate = await navigator.storage?.estimate?.();
      return sheet(
        "本地存储",
        `<p>当前站点用量 · ${estimate?.usage != null ? (estimate.usage / 1048576).toFixed(1) + " MB" : "浏览器未提供"}</p>` +
          line("orphans", "清理无引用素材") +
          line(
            "saver",
            settings.saveData ? "关闭省流量模式" : "开启省流量模式",
          ),
      );
    }
    if (name === "orphans") {
      const n = await db.cleanOrphans();
      close();
      notify("已清理 " + n + " 份无引用素材");
      return;
    }
    if (name === "saver") {
      settings.saveData = !settings.saveData;
      save();
      close();
    }
  }
  const report = (error) => {
    if (!signal.aborted) notify(error?.message || String(error));
  };
  const suppress = gestures(root, host, signal, dispatch);
  root.addEventListener(
    "click",
    (e) => {
      if (suppress()) {
        e.preventDefault();
        return;
      }
      if (e.target.matches(".fl-overlay")) return close();
      const el = e.target.closest("[data-act]");
      if (el) dispatch(el.dataset.act, el).catch(report);
    },
    { signal },
  );
  const input = (e) => {
    const el = e.target;
    if (el.id === "fl-quick-filter") {
      if (e.type === "input") filterQuick(api, el.value);
      return;
    }
    if (!el.hasAttribute("data-fl-shelf")) return;
    if (
      el.matches("select,[type=file],[type=checkbox]") !==
      (e.type === "change")
    )
      return;
    Promise.resolve()
      .then(() => shelf.input(el))
      .catch(report);
  };
  for (const event of ["input", "change"])
    root.addEventListener(event, input, { signal });
  root.addEventListener(
    "keydown",
    (e) => {
      e.stopPropagation();
      if (e.key === "Escape") {
        if (modal.childElementCount) close();
        else if (state.reading) dispatch("go:1").catch(report);
        else if (state.active) suspend();
      }
    },
    { signal },
  );
  signal.addEventListener(
    "abort",
    () => {
      shelf.destroy();
      store.destroy();
    },
    { once: true },
  );
  return { resume, changed: () => store.changed(), state, draw };
}
