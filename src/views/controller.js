// Main Folio v2 UI controller. Never suspends Folio when opening cards or workbenches.
import { readAction, filterQuick, detailStats } from "./reading.js";
import { btn, line, esc, icon, showSheet } from "./ui.js";
import { createShelf } from "./bookshelf/index.js";
import { renderShell, showDock, showDetails } from "./shell.js";
import { createStore } from "../core/store.js";
import { nativeTarget, dockTargets } from "../adapters/native.js";
import { installPerfEngine } from "../adapters/perf-engine.js";
import { gestures } from "./gestures.js";
import { createWorkbenchHost } from "./workbenches/drawer-host.js";
import { createFloatingPalette } from "./floating-palette.js";
import { createQrBar } from "./reader/qr-bar.js";
import { createInputCapsule } from "./reader/input-capsule.js";
import { installSelectionMenu } from "./reader/sel-menu.js";
import { openInlineEdit, openQuickNote } from "./reader/inline-edit.js";
import { handleAuxAction } from "./actions.js";

export function controller(services) {
  const { root, host, bridge, settings, save, covers, db, notify, signal, diag, registry, tracker, tokenApplier } =
    services;
  const scroll = root.querySelector(".fl-body");
  const stage = root.querySelector("#fl-app");
  stage.innerHTML = '<aside class="fl-side fl-col"></aside><div id="fl-content"></div>';
  const side = stage.querySelector(".fl-side");
  const content = stage.querySelector("#fl-content");
  let lastSide, lastBar;
  const modal = root.querySelector("#fl-modal");
  const store = createStore(draw),
    { state } = store;
  const refreshCovers = () => covers.observe(root);
  let files = [],
    fileId,
    sequence = 0,
    heartbeatTimer = 0;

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
    workbenches.close();
    floatingPalette.close();
    inputCapsule.unmount();
    tracker?.resetIdle();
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
  function nativeFallback(key) {
    const run = nativeTarget(key);
    suspend();
    run();
  }
  function native(key) {
    if (key === "temp") return suspend();
    if (key === "off") return services.stop();
    // Map workbench keys straight into Folio instead of suspending!
    const wbMap = { world: "worldbook", preset: "preset", api: "api", persona: "persona" };
    if (wbMap[key]) return workbenches.open(wbMap[key]);
    return nativeFallback(key);
  }
  async function open(id, file) {
    if (state.opening) return;
    if (!document.querySelector("#sheld #chat") || !document.querySelector("#sheld #send_form"))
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
      diag?.recordAction("open-chat", id);
      if (registry?.isEnabled("env-snapshot")) {
        const snapMod = await registry.load("env-snapshot", { db, context: services.context, settings, save, bus: services.bus });
        await snapMod?.applyCardBinding?.(id);
      }
      await workbenches.syncPersona();
      if (registry?.isEnabled("plot-director")) {
        const plotMod = await registry.load("plot-director", { db, context: services.context, settings, save, bus: services.bus });
        const res = await plotMod?.syncCurrent?.();
        inputCapsule.setGuideNode(res?.node || null);
      }
      draw();
      perf.attach();
      inputCapsule.render();
      tracker?.tick(id);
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
  async function togglePureReading() {
    const mod = await registry?.load("excerpt-studio", { db, context: services.context, settings, save, bus: services.bus });
    if (!mod) return notify("书摘与纯净阅读模块已停用");
    const on = mod.togglePureReading();
    notify(on ? "已进入纯净阅读模式" : "已退出纯净阅读模式");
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
    nativeFallback,
    details: (id) => showDetails(api, id),
    favorite: async (id, wanted) => {
      await bridge.favorite(id, wanted);
      store.changed();
    },
    files: (id) => bridge.files(id),
    sheet,
    close,
    draw,
    dispatch: (act, el) => dispatch(act, el),
    refreshCovers,
    targets: () => dockTargets(settings.dockMeta),
    openDock: () => showDock(api),
    openWorkbench: (tab, initialText = "") => workbenches.open(tab, initialText),
    openQrManager: () => qrBar.showManager(),
    togglePureReading,
    applyTheme: () => tokenApplier?.apply({ host, settings, stageMode: services.stageMode, reading: state.reading }),
  };

  const shelf = createShelf(api);
  const workbenches = createWorkbenchHost(api);
  const floatingPalette = createFloatingPalette(api);
  const qrBar = createQrBar(api);
  const inputCapsule = createInputCapsule(api, qrBar);
  const perf = installPerfEngine({
    signal,
    diag,
    onHibernate: () => {
      tracker?.resetIdle();
      registry?.releaseAllCaches?.();
    },
    onWake: () => {
      if (state.active && state.reading) {
        const cur = services.context().characters?.[services.context().characterId]?.avatar;
        if (cur) tracker?.tick(cur);
      }
    },
  });

  installSelectionMenu({
    signal,
    isReading: () => state.active && state.reading,
    onAction: async (act, payload) => {
      if (act === "edit") openInlineEdit(api, payload);
      else if (act === "copy") {
        await navigator.clipboard?.writeText?.(payload.selectedText).catch(() => {});
        notify("已复制选中文本");
      } else if (act === "note") openQuickNote(api, payload);
      else if (act === "excerpt" || act === "redact") {
        await workbenches.open("excerpt");
        const ex = registry?.get("excerpt-studio");
        const body = root.querySelector("#fl-wb-body");
        if (ex?.render && body) ex.render(body, { initialText: payload.selectedText, api });
      }
    },
  });

  services.bus?.on("plot:updated", (arc) => {
    const node = arc?.nodes?.find((n) => n.id === arc.activeNodeId && !n.done) || null;
    inputCapsule.setGuideNode(node);
  });

  heartbeatTimer = setInterval(() => {
    if (!state.active || !state.reading || document.hidden) return;
    const cur = services.context().characters?.[services.context().characterId]?.avatar;
    if (cur) tracker?.tick(cur);
  }, 15_000);

  function draw() {
    if (signal.aborted || !state.active) return;
    diag?.recordRun("draw");
    const focus = root.activeElement;
    const cursor = focus?.id === "fl-shelf-query" ? [focus.selectionStart, focus.selectionEnd] : null;
    const top = scroll.scrollTop;
    host.dataset.flView = state.reading ? "reading" : "folio";
    api.applyTheme();
    const details = root.getElementById("fl-detail-stats");
    if (details) {
      const card = api.books().find((b) => b.id === details.dataset.flId);
      if (card) details.innerHTML = detailStats(card);
    }
    const shell = renderShell(api, shelf);
    if (lastSide !== shell.sidebar) {
      const sTop = side.querySelector(".fl-scroll")?.scrollTop || 0;
      side.innerHTML = lastSide = shell.sidebar;
      const sc = side.querySelector(".fl-scroll");
      if (sc) sc.scrollTop = sTop;
    }
    if (!state.reading || lastBar !== shell.content) content.innerHTML = shell.content;
    lastBar = state.reading ? shell.content : undefined;
    shelf.afterRender();
    if (state.reading) inputCapsule.render();
    else inputCapsule.unmount();
    scroll.scrollTop = top;
    if (cursor) {
      const q = root.getElementById("fl-shelf-query");
      q?.focus({ preventScroll: true });
      q?.setSelectionRange(...cursor);
    }
    refreshCovers();
  }

  async function dispatch(action, el) {
    const [name, ...rest] = action.split(":"),
      v = rest.join(":");
    diag?.recordUi("act", name);
    if (name.startsWith("shelf-")) return shelf.action(name, v, el);
    if (name === "read") return readAction(api, v);
    if (name === "wb") return workbenches.open(v);
    if (name === "pure-reading") return togglePureReading();
    if (name === "native-fallback") return nativeFallback(v);
    if (name === "palette") return floatingPalette.open(v || "material");
    if (name === "close") return close();
    if (await handleAuxAction(api, name, v)) return;
    if (name === "go") {
      close();
      workbenches.close();
      if (state.reading) {
        bridge.refreshCounts();
        tracker?.resetIdle();
        registry?.get("env-snapshot")?.restoreGlobal?.().catch(() => {});
      }
      state.reading = false;
      state.page = Number(v);
      scroll.scrollTop = 0;
      return draw();
    }
    if (name === "quick") return store.set({ quick: v === "1" });
    if (name === "quickFav")
      return sheet("收藏角色", api.books().filter((b) => b.fav).map((b) => line("details:" + b.id, esc(b.name))).join("") || "<p>暂未收藏角色</p>");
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
      if (n === sequence) sheet("切换存档", files.map((f, i) => line("file:" + i, esc(f))).join("") || "<p>暂无其他存档</p>");
      return;
    }
    if (name === "file") return open(fileId, files[Number(v)]);
    if (name === "dock") return showDock(api);
    if (name === "launch") {
      const item = api.targets().find((x) => x.key === v);
      if (!item) return showDock(api);
      item.run();
      return;
    }
    if (name === "pin") {
      if (settings.pins.includes(v)) settings.pins = settings.pins.filter((x) => x !== v);
      else if (settings.pins.length < 8) settings.pins.push(v);
      else throw Error("最多固定 8 个入口");
      save();
      draw();
      return showDock(api);
    }
    if (name === "dark") {
      settings.themeId = settings.themeId === "ink" ? "paper" : "ink";
      delete settings.accent;
      save();
      draw();
      return;
    }
    if (name === "safe") {
      const url = new URL(location.href);
      url.searchParams.set("fl_safe", "1");
      return sheet("安全模式", "<p>下次以此地址进入将跳过 Folio。删除 fl_safe 参数后恢复。</p>" + `<a class="fl-safe" href="${esc(url.href)}">以原生模式重新加载</a>`);
    }
    if (name === "orphans") {
      const n = await db.cleanOrphans();
      close();
      return notify("已清理 " + n + " 份无引用素材");
    }
    if (name === "saver") {
      settings.saveData = !settings.saveData;
      save();
      close();
    }
  }

  const report = (error) => {
    diag?.recordError("ui", error);
    if (!signal.aborted) notify(error?.message || String(error));
  };
  const suppress = gestures(root, host, signal, dispatch);
  root.addEventListener("click", (e) => {
    if (suppress()) {
      e.preventDefault();
      return;
    }
    if (e.target.matches(".fl-overlay")) return close();
    const el = e.target.closest("[data-act]");
    if (el) dispatch(el.dataset.act, el).catch(report);
  }, { signal });
  const input = (e) => {
    const el = e.target;
    if (el.id === "fl-quick-filter") {
      if (e.type === "input") filterQuick(api, el.value);
      return;
    }
    if (!el.hasAttribute("data-fl-shelf")) return;
    if (el.matches("select,[type=file],[type=checkbox]") !== (e.type === "change")) return;
    Promise.resolve().then(() => shelf.input(el)).catch(report);
  };
  for (const event of ["input", "change"]) root.addEventListener(event, input, { signal });
  root.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Escape") {
      if (modal.childElementCount) close();
      else if (workbenches.isOpen()) workbenches.close();
      else if (floatingPalette.isOpen()) floatingPalette.close();
      else if (state.reading) dispatch("go:1").catch(report);
      else if (state.active) suspend();
    }
  }, { signal });
  signal.addEventListener("abort", () => {
    clearInterval(heartbeatTimer);
    workbenches.destroy();
    floatingPalette.close();
    inputCapsule.unmount();
    perf.destroy();
    shelf.destroy();
    store.destroy();
  }, { once: true });

  qrBar.load().catch(() => {});
  return { resume, changed: () => store.changed(), state, draw, rescan: () => { perf.attach(); draw(); } };
}
