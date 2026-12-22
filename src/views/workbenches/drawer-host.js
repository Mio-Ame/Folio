// Unified Workbench Drawer Host: mobile glass bottom drawer, desktop >=1200px right-pinned dock.
// Never suspends Folio and never closes on window.resize (safe for mobile soft keyboards).
import { createWorldbookWorkbench } from "./worldbook/index.js";
import { createPresetWorkbench } from "./preset/index.js";
import { createApiWorkbench } from "./api/index.js";
import { createPersonaWorkbench } from "./persona/index.js";
import { renderEntryLibrary } from "./entry-library/index.js";
import { renderModulesPanel } from "./modules-panel.js";
import { btn, ib, esc } from "../ui.js";

const TABS = [
  { id: "snapshot", label: "环境快照", nativeKey: "" },
  { id: "worldbook", label: "世界书", nativeKey: "world" },
  { id: "preset", label: "预设", nativeKey: "preset" },
  { id: "api", label: "API/Key池", nativeKey: "api" },
  { id: "persona", label: "积木人设", nativeKey: "persona" },
  { id: "plot", label: "剧情管家", nativeKey: "" },
  { id: "entry-lib", label: "条目库", nativeKey: "" },
];

export function createWorkbenchHost(api) {
  let openTab = "";
  let docked = false;
  let hostEl = null;
  const wbWorldbook = createWorldbookWorkbench(api);
  const wbPreset = createPresetWorkbench(api);
  const wbApi = createApiWorkbench(api);
  const wbPersona = createPersonaWorkbench(api);

  function ensureHost() {
    if (!hostEl) {
      hostEl = api.root.getElementById("fl-workbench-host");
      if (!hostEl) {
        hostEl = document.createElement("div");
        hostEl.id = "fl-workbench-host";
        api.root.querySelector(".fl-body")?.append(hostEl);
      }
    }
    return hostEl;
  }

  function syncBodyDock() {
    if (typeof document === "undefined" || !document.body) return;
    const activeDock = Boolean(openTab) && docked && window.innerWidth >= 1200;
    document.body.classList.toggle("fl-wb-docked", activeDock);
  }

  function close() {
    openTab = "";
    docked = false;
    syncBodyDock();
    api.registry?.releaseAllCaches?.();
    if (hostEl) hostEl.innerHTML = "";
  }

  async function openLazyModule(modId, targetBody, renderOpts) {
    if (!api.registry?.isEnabled(modId)) {
      targetBody.innerHTML = `<div class="fl-wb-card"><p class="fl-muted">该功能模块已在「内置模块总开关」中停用。</p>${btn("wb-go:modules", "前往模块总开关", "fl-primary")}</div>`;
      return null;
    }
    targetBody.innerHTML = '<p class="fl-muted" style="padding:18px">正在按需加载模块…</p>';
    const mod = await api.registry.load(modId, {
      db: api.db,
      context: api.context,
      settings: api.settings,
      save: api.save,
      bus: api.bus,
      bridge: api.bridge,
    });
    if (mod?.render) {
      if (renderOpts) await mod.render(targetBody, renderOpts);
      else await mod.render(targetBody, api);
    }
    return mod;
  }

  async function renderTab(tabId, initialText = "") {
    openTab = tabId || "snapshot";
    const el = ensureHost();
    const isExtra = ["modules", "excerpt", "wo-advanced", "multi-pane"].includes(openTab);
    const curDef = TABS.find((t) => t.id === openTab);
    const titles = {
      modules: "模块总开关与共存管理",
      excerpt: "书摘 / 打码与小说导出",
      "wo-advanced": "世界书深度工坊",
      "multi-pane": "多线分屏剧场",
    };
    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1200;
    syncBodyDock();

    el.innerHTML = `<div class="fl-wb-backdrop ${docked && isDesktop ? "fl-wb-docked-wrap" : ""}">
      <section class="fl-wb-drawer ${docked && isDesktop ? "fl-wb-drawer-dock" : ""}" role="dialog" aria-label="Folio 工作台">
        <header class="fl-wb-head fl-between">
          <div class="fl-row" style="gap:8px;min-width:0">
            <b>${esc(titles[openTab] || "游玩工作台")}</b>
          </div>
          <div class="fl-row" style="gap:4px">
            ${isDesktop ? btn("wb-toggle-dock", docked ? "取消停靠" : "停靠右侧", "fl-soft") : ""}
            ${ib("wb-close", "x", "关闭工作台")}
          </div>
        </header>
        ${isExtra ? "" : `<nav class="fl-wb-tabs fl-scroll">${TABS.map((t) => btn("wb-go:" + t.id, t.label, openTab === t.id ? "fl-on" : "")).join("")}</nav>`}
        <div class="fl-wb-body fl-scroll" id="fl-wb-body"></div>
        ${curDef?.nativeKey
          ? `<footer class="fl-wb-foot">${btn("native-fallback:" + curDef.nativeKey, "打开酒馆原生高级面板", "fl-soft")}</footer>`
          : ""}
      </section>
    </div>`;

    const body = el.querySelector("#fl-wb-body");
    el.querySelector(".fl-wb-head").onclick = (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "wb-close") close();
      if (act === "wb-toggle-dock") {
        docked = !docked;
        renderTab(openTab);
      }
    };
    const tabsEl = el.querySelector(".fl-wb-tabs");
    if (tabsEl) {
      tabsEl.onclick = (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (act?.startsWith("wb-go:")) renderTab(act.slice(6));
      };
    }
    const footEl = el.querySelector(".fl-wb-foot");
    if (footEl) {
      footEl.onclick = (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (act?.startsWith("native-fallback:")) {
          close();
          api.nativeFallback?.(act.slice(16));
        }
      };
    }

    api.openLazyModule = openLazyModule;
    if (openTab === "snapshot") await openLazyModule("env-snapshot", body);
    else if (openTab === "worldbook") await wbWorldbook.render(body);
    else if (openTab === "preset") await wbPreset.render(body);
    else if (openTab === "api") await wbApi.render(body);
    else if (openTab === "persona") await wbPersona.render(body);
    else if (openTab === "plot") await openLazyModule("plot-director", body);
    else if (openTab === "entry-lib") await renderEntryLibrary(body, api);
    else if (openTab === "modules") renderModulesPanel(body, api);
    else if (openTab === "excerpt") await openLazyModule("excerpt-studio", body, { initialText, api });
    else if (openTab === "wo-advanced") await openLazyModule("wo-advanced", body);
    else if (openTab === "multi-pane") await openLazyModule("multi-pane", body);
  }

  return {
    open: (tabId, initialText = "") => renderTab(tabId, initialText),
    close,
    isOpen: () => Boolean(openTab),
    syncPersona: () => wbPersona.syncPrompt(),
    destroy: close,
  };
}
