import { readAction, filterQuick, detailStats } from "./reading.js";
import { openQuickControl, applyQuickAction } from "./quick-controls.js";
import { btn, ib, line, esc, icon, showSheet, words } from "./ui.js";
import { createShelf } from "./bookshelf/index.js";
import { renderShell, showDock, showDetails } from "./shell.js";
import { createStore } from "../core/store.js";
import { nativeTarget, dockTargets } from "../adapters/native.js";
import { gestures } from "./gestures.js";

const MATERIALS = [
  ["liquid", "液态玻璃"],
  ["frosted", "轻磨砂"],
  ["paper", "极简纸面"],
];

export function controller(services) {
  const { root, host, bridge, settings, save, covers, db, notify, signal, diag, tracker } =
    services;
  const scroll = root.querySelector(".fl-body");
  const stage = root.querySelector("#fl-app");
  stage.innerHTML =
    '<aside class="fl-side fl-col"></aside><div id="fl-content"></div>';
  const side = stage.querySelector(".fl-side");
  const content = stage.querySelector("#fl-content");
  let lastSide, lastBar, auxBar, heartbeatTimer;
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
  function syncAuxBar() {
    if (!state.active || !state.reading) {
      auxBar?.remove();
      auxBar = null;
      return;
    }
    const formSheld = document.getElementById("form_sheld");
    const sendForm = document.getElementById("send_form");
    if (!formSheld || !sendForm) return;
    if (!auxBar || !auxBar.isConnected) {
      auxBar = document.createElement("div");
      auxBar.id = "fl-reader-aux";
      auxBar.className = "fl-reader-aux";
      auxBar.innerHTML =
        '<button type="button" class="fl-aux-chip" data-aux="reroll">重 Roll</button>' +
        '<button type="button" class="fl-aux-chip" data-aux="dock">插件收纳</button>';
      auxBar.addEventListener("click", (e) => {
        const act = e.target.closest("[data-aux]")?.dataset.aux;
        if (!act) return;
        e.stopPropagation();
        if (act === "reroll") {
          const regen = document.getElementById("option_regenerate");
          if (regen) regen.click();
          else services.context()?.Generate?.("regenerate");
        } else if (act === "dock") {
          showDock(api);
        }
      });
      formSheld.insertBefore(auxBar, sendForm);
    }
  }
  function suspend() {
    close();
    auxBar?.remove();
    auxBar = null;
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
  function nativeFallback(key) {
    const run = nativeTarget(key);
    suspend();
    run();
  }
  function native(key) {
    if (key === "temp") return suspend();
    if (key === "off") return services.stop();
    if (["world", "preset", "api", "persona"].includes(key)) {
      return openQuickControl(api, key);
    }
    return nativeFallback(key);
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
    refreshCovers,
    targets: () => dockTargets(settings.dockMeta),
  };
  const shelf = createShelf(api);
  function draw() {
    if (signal.aborted || !state.active) return;
    diag?.recordRun("draw");
    const focus = root.activeElement;
    const cursor =
      focus?.id === "fl-shelf-query"
        ? [focus.selectionStart, focus.selectionEnd]
        : null;
    const top = scroll.scrollTop;
    const dark = settings.themeId === "ink";
    const mat = settings.material || "liquid";
    const surfaceHex = dark ? "#131820" : "#eef4fb";
    host.dataset.flDark = +dark;
    host.dataset.flMaterial = mat;
    host.dataset.flView = state.reading ? "reading" : "folio";
    services.stageMode(true, state.reading, dark, surfaceHex);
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
    syncAuxBar();
    scroll.scrollTop = top;
    if (cursor) {
      const q = root.getElementById("fl-shelf-query");
      q?.focus({ preventScroll: true });
      q?.setSelectionRange(...cursor);
    }
    refreshCovers();
  }
  function palette() {
    const mat = settings.material || "liquid";
    sheet(
      "调色盘与材质",
      `<div class="fl-segment" style="margin-bottom:10px">${MATERIALS.map(([id, label]) => btn("mat:" + id, label, mat === id ? "fl-on" : "")).join("")}</div>` +
      `<div class="fl-colors fl-between">${["#2f74b5", "#397361", "#875636", "#9d5973", "#72609a", "#455363"].map((c) => btn("color:" + c, c === settings.accent ? icon("check", 18) : "", "", c).replace("<button ", '<button style="background:' + c + '" ')).join("")}</div>` +
        line(
          "dark",
          icon("moon") + "深色模式",
          icon(settings.themeId === "ink" ? "toggle-right" : "toggle-left", 28),
        ) +
        line("hide", settings.hide ? "显示悬浮调色盘" : "隐藏悬浮调色盘") +
        line("dock", icon("puzzle-piece") + "插件收纳坞") +
        line("diag-export", icon("download") + "导出脱敏诊断报告") +
        line("native:temp", icon("arrow-square-out") + "临时收起到原生酒馆") +
        line("native:off", icon("log-out") + "关闭 Folio"),
    );
  }
  async function dispatch(action, el) {
    const [name, ...rest] = action.split(":"),
      v = rest.join(":");
    if (name.startsWith("shelf-")) return shelf.action(name, v, el);
    if (name === "read") return readAction(api, v);
    if (name === "qc") return openQuickControl(api, v);
    if (name === "native-fallback") return nativeFallback(v);
    if (applyQuickAction(api, name, v)) return;
    if (name === "mat") {
      settings.material = v;
      save();
      draw();
      if (modal.childElementCount) palette();
      return;
    }
    if (name === "annual") {
      const books = api.books();
      const totalWords = books.reduce((s, b) => s + (b.words || 0), 0);
      const a = tracker?.summary(Date.now(), totalWords)?.annualSummary || {
        year: new Date().getFullYear(),
        activeDaysCount: 0,
        totalMinutes: 0,
        totalWords,
        peakDay: { id: "—", minutes: 0 },
      };
      return sheet(
        `${a.year} 年度阅读手账`,
        `<div class="fl-col" style="gap:8px">
          <div class="fl-info-card fl-between"><span>活跃天数</span><b>${a.activeDaysCount} 天</b></div>
          <div class="fl-info-card fl-between"><span>累计沉浸</span><b>${a.totalMinutes} 分钟</b></div>
          <div class="fl-info-card fl-between"><span>累计字数</span><b>${words({ words: a.totalWords })}</b></div>
          <div class="fl-info-card fl-between"><span>最投入的一天</span><b>${esc(a.peakDay.id)}（${a.peakDay.minutes} 分）</b></div>
        </div>`,
      );
    }
    if (name === "dock-rename") {
      const meta = (settings.dockMeta ??= {});
      const next = prompt("输入新显示名称（留空恢复默认）", meta[v]?.alias || "");
      if (next !== null) {
        meta[v] = { ...(meta[v] || {}), alias: next.trim() };
        save();
        draw();
        showDock(api);
      }
      return;
    }
    if (name === "dock-hide") {
      const meta = (settings.dockMeta ??= {});
      meta[v] = { ...(meta[v] || {}), hidden: true };
      save();
      draw();
      showDock(api);
      return;
    }
    if (name === "dock-reset-hidden") {
      if (settings.dockMeta) {
        for (const k of Object.keys(settings.dockMeta)) delete settings.dockMeta[k].hidden;
        save();
        showDock(api);
        notify("已恢复所有隐藏入口");
      }
      return;
    }
    if (name === "diag-export") {
      const text = diag?.build?.("dev") || "{}";
      const blob = new Blob([text], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `folio-diag-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
      return notify("已导出脱敏诊断报告");
    }
    if (name === "close") return close();
    if (name === "go") {
      close();
      if (state.reading) {
        bridge.refreshCounts();
        tracker?.resetIdle();
      }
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
      const item = api.targets().find((x) => x.key === v);
      if (!item) return showDock(api);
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
        "本地存储与诊断",
        `<p>当前站点用量 · ${estimate?.usage != null ? (estimate.usage / 1048576).toFixed(1) + " MB" : "浏览器未提供"}</p>` +
          line("orphans", "清理无引用素材") +
          line(
            "saver",
            settings.saveData ? "关闭省流量模式" : "开启省流量模式",
          ) +
          line("diag-export", "导出脱敏诊断报告"),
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
  heartbeatTimer = setInterval(() => {
    if (!state.active || !state.reading || document.hidden) return;
    const cur = services.context().characters?.[services.context().characterId]?.avatar;
    if (cur) tracker?.tick(cur);
  }, 15_000);
  signal.addEventListener(
    "abort",
    () => {
      clearInterval(heartbeatTimer);
      auxBar?.remove();
      shelf.destroy();
      store.destroy();
    },
    { once: true },
  );
  return { resume, changed: () => store.changed(), state, draw };
}
