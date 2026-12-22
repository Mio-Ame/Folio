import stageCss from "./styles/stage.css";
import { installStage } from "./adapters/stage.js";
import { enableSwitch } from "./adapters/enable.js";
import sprite from "./assets/icons-phosphor.svg";
import { openDB } from "./core/db.js";
import { createBridge } from "./core/st-bridge.js";
import { settingsFor } from "./core/store.js";
import { createEventBus } from "./core/event-bus.js";
import { createModuleRegistry } from "./core/module-registry.js";
import { createTracker } from "./core/tracker.js";
import { createDiagnostics } from "./core/diagnostics.js";
import { createTokenApplier } from "./theme/token-applier.js";
import { createThemeBinding } from "./theme/theme-binding.js";
import { installDiagBall } from "./adapters/diag-ball.js";
import { installGuards } from "./adapters/guards.js";
import { createCovers } from "./adapters/covers.js";
import {
  context,
  clickFavorite,
  refreshFavorites,
  rememberCharacter,
  conflicts,
} from "./adapters/native.js";
import { controller } from "./views/controller.js";
import { icon, showSheet, btn, esc } from "./views/ui.js";

const safe = new URLSearchParams(location.search).get("fl_safe") === "1";
let session;
function notify(text) {
  const el = session?.root?.getElementById("fl-notice");
  if (!el || !session?.ui?.state.active) {
    if (window.toastr) window.toastr.info(esc(text), "Folio");
    else console.info("[Folio]", text);
    return;
  }
  clearTimeout(session.timer);
  el.textContent = text;
  el.hidden = false;
  session.timer = setTimeout(() => (el.hidden = true), 3900);
}
function setEnabled(enabled) {
  const { settings, save } = settingsFor(context());
  settings.enabled = enabled;
  try {
    save();
  } catch (error) {
    notify(error.message);
  }
  if (enabled) activate(true);
  else teardown();
}
function updateSwitch(enabled) {
  enableSwitch(enabled, setEnabled);
}
function mount(host, root) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  const cssUrl = new URL("./style.css", import.meta.url);
  cssUrl.searchParams.set("v", "0.2.0-dev.1");
  link.href = cssUrl.href;
  const ready = new Promise((resolve, reject) => {
    link.onload = resolve;
    link.onerror = () => reject(Error("样式加载失败，请检查扩展文件"));
  });
  root.innerHTML =
    sprite +
    `<div class="fl-body" hidden><div id="fl-app"></div><div id="fl-modal"></div><div id="fl-notice" role="status" hidden></div></div><button type="button" id="fl-return" hidden title="回到 Folio" data-act="resume">${icon("books", 22)}</button>`;
  root.prepend(link);
  host.dataset.flActive = "1";
  host.dataset.flView = "native";
  document.body.append(host);
  return ready;
}
function startUI(s) {
  const { host, root, settings, save, db, folders, signal } = s;
  const bus = (s.bus = createEventBus());
  const registry = (s.registry = createModuleRegistry({ settings, save, bus }));
  const tracker = (s.tracker = createTracker({ db, onUpdate: () => s.ui?.changed() }));
  const tokenApplier = (s.tokenApplier = createTokenApplier());
  const themeBinding = (s.themeBinding = createThemeBinding({ db, notify }));
  const diag = (s.diag = createDiagnostics({
    version: "0.2.0-dev.1",
    getEnv: () => {
      const ctx = context();
      return {
        host: window.__TAURI_RUNNING__ ? "TauriTavern" : "SillyTavern",
        hostVersion: ctx?.version || ctx?.versionName || document.getElementById("version_display")?.textContent?.trim() || "unknown",
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        mobileViewport: window.innerWidth < 1024,
        renderPath: s.ui?.state.reading ? "reading" : "folio",
        theme: settings.themeId || "paper",
        material: settings.material || "liquid",
      };
    },
    getCounts: () => ({
      books: s.bridge?.books?.().length || 0,
      folders: folders?.length || 0,
      modulesLoaded: registry.list().filter((m) => m.loaded).length,
    }),
    getFlags: () => ({
      enabled: Boolean(settings.enabled),
      modules: { ...(settings.modules || {}) },
    }),
  }));
  bus.setErrorHandler((ev, err) => diag.recordError(`bus:${ev}`, err));

  const bridge = (s.bridge = createBridge({
    context,
    db,
    notify,
    clickFavorite,
    refreshFavorites,
    rememberCharacter,
    excludeGreeting: () => !!settings.shelf?.excludeGreeting,
    onChange: () => s.ui?.changed(),
    isVisible: () => !document.hidden && !!s.ui?.state.active,
  }));
  const covers = (s.covers = createCovers({
    db,
    notify,
    saveData: () => settings.saveData ?? navigator.connection?.saveData,
  }));
  document.addEventListener(
    "click",
    (e) => {
      const star = e.target.closest?.("#favorite_button");
      if (!star) return;
      const c = context();
      if (
        c.menuType !== "create" &&
        document.querySelector("#avatar_url_pole")?.value ===
          c.characters[c.characterId]?.avatar
      )
        bridge.nativeFavorite(star.classList.contains("fav_on"));
    },
    { signal },
  );
  s.ui = controller({
    context,
    bridge,
    db,
    folders,
    host,
    root,
    settings,
    save,
    covers,
    signal,
    notify,
    bus,
    registry,
    tracker,
    diag,
    tokenApplier,
    themeBinding,
    stop: () => setEnabled(false),
    stageMode: installStage(signal, stageCss),
  });
  window.__ST_FOLIO__.diag = diag;
  installDiagBall({ diag, onRescan: () => s.ui?.rescan?.(), notify, signal });
  s.ui.resume();
  Promise.resolve(tracker.start()).catch(() => {});
  Promise.resolve(bridge.start()).catch((err) => notify(err.message));
}
async function setup(s) {
  if (s.signal.aborted || s.started) return;
  s.started = true;
  const { settings, save } = settingsFor(context());
  updateSwitch(settings.enabled);
  if (!settings.enabled) {
    teardown();
    return;
  }
  Object.assign(s, { settings, save });
  const host = (s.host = document.createElement("fl-app-root"));
  host.id = "fl-host";
  const root = (s.root = host.attachShadow({ mode: "open" }));
  const ready = mount(host, root);
  const [db] = await Promise.all([
    openDB(settings.scope).then((db) => {
      if (s.signal.aborted) db.close();
      else s.db = db;
      return db;
    }),
    ready,
  ]);
  if (s.signal.aborted) return;
  s.folders = await db.all("folders");
  if (s.signal.aborted) return;
  const matches = conflicts();
  const shells = matches.filter((x) => !/(?:^|-)Pie-FontManager$/i.test(x));
  if (shells.length) {
    host.dataset.flView = "folio";
    root.querySelector(".fl-body").hidden = false;
    showSheet(
      root,
      "检测到其他布局",
      `<p>${esc(shells.join("、"))} 也会接管酒馆布局。建议只开启一种布局。</p><div class="fl-col fl-period">${btn("cancel", "暂时使用原生酒馆", "fl-primary")}${btn("continue", "继续使用 Folio", "fl-soft")}</div>`,
    );
    const proceed = await new Promise((resolve) => {
      const clicked = (e) => {
        const a = e.target.closest("[data-act]")?.dataset.act;
        if (a) {
          root.removeEventListener("click", clicked);
          resolve(a === "continue");
        }
      };
      root.addEventListener("click", clicked, { signal: s.signal });
      s.signal.addEventListener("abort", () => resolve(false), { once: true });
    });
    if (!proceed) {
      if (session === s) teardown();
      return;
    }
    root.getElementById("fl-modal").replaceChildren();
  }
  if (s.signal.aborted) return;
  save();
  startUI(s);
  if (matches.some((x) => /(?:^|-)Pie-FontManager$/i.test(x)))
    notify("已保留独立字体排版扩展的样式");
}
export function disable() {
  teardown();
  document.getElementById("fl-setting")?.remove();
}
function teardown() {
  if (!session) return;
  const s = session;
  updateSwitch(false);
  s.controller.abort();
  s.unlisten?.();
  clearTimeout(s.timer);
  clearTimeout(s.fallback);
  s.uninstall?.();
  s.registry?.destroyAll();
  s.tracker?.destroy();
  s.tokenApplier?.destroy();
  s.themeBinding?.destroy();
  s.bus?.clear();
  s.bridge?.destroy();
  s.covers?.destroy();
  s.db?.close();
  s.host?.remove();

  session = null;
  delete window.__ST_FOLIO__;
  delete window.__ST_FOLIO_LOADED__;
}
export function activate(immediate = false) {
  if (safe || session || window.__ST_FOLIO_LOADED__) return;
  if (!window.SillyTavern?.getContext) return;
  const controller = new AbortController();
  const s = (session = { controller, signal: controller.signal });
  window.__ST_FOLIO_LOADED__ = true;
  window.__ST_FOLIO__ = {
    disable: () => setEnabled(false),
    show: () => s.ui?.resume(),
    version: "0.2.0-dev.1",
  };
  try {
    const ctx = context();
    if (ctx.extensionSettings?.st_folio?.enabled === false) {
      updateSwitch(false);
      teardown();
      return;
    }
    s.uninstall = installGuards({ context, notify });
    const begin = () =>
      setup(s).catch((err) => {
        if (session !== s) return;
        console.error("[Folio]", err);
        teardown();
        notify(err.message || "无法加载，已退回原生酒馆");
      });
    const ready = ctx.eventTypes?.APP_READY;
    if (immediate !== true && ready && ctx.eventSource?.on) {
      ctx.eventSource.on(ready, begin);
      s.unlisten = () => {
        (ctx.eventSource.removeListener ?? ctx.eventSource.off)?.call(
          ctx.eventSource,
          ready,
          begin,
        );
      };
      // Hot-load and forks that don't emit APP_READY after activating an extension.
      s.fallback = setTimeout(begin, 6500);
    } else begin();
  } catch (err) {
    teardown();
    console.error("[Folio]", err);
  }
}
activate();
