// Unified 5-Tab Workbench Drawer: 世界书 | 预设 | API | 人设 | 快照
// Zero native-jump fallback buttons; closes only via explicit close or Escape.
import { createWorldbookTab } from "./worldbook-tab.js";
import { createPresetTab } from "./preset-tab.js";
import { createApiTab } from "./api-tab.js";
import { createPersonaTab } from "./persona-tab.js";
import { createSnapshotTab } from "./snapshot-tab.js";
import { btn, ib } from "../ui.js";

const TABS = [
  { id: "worldbook", label: "世界书" },
  { id: "preset", label: "预设" },
  { id: "api", label: "API" },
  { id: "persona", label: "人设" },
  { id: "snapshot", label: "快照" },
];

export function createWorkbenchDrawer(api) {
  let activeTab = "";
  let hostEl = null;
  const worldbookTab = createWorldbookTab(api);
  const presetTab = createPresetTab(api);
  const apiTab = createApiTab(api);
  const personaTab = createPersonaTab(api);
  const snapshotTab = createSnapshotTab(api);

  function ensureHost() {
    if (!hostEl || !hostEl.isConnected) {
      hostEl = api.root.getElementById("fl-wb-host");
      if (!hostEl) {
        hostEl = document.createElement("div");
        hostEl.id = "fl-wb-host";
        api.root.querySelector(".fl-body")?.append(hostEl);
      }
    }
    return hostEl;
  }

  function onWindowKeyDown(e) {
    if (e.key === "Escape" && activeTab) {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  }

  function close() {
    activeTab = "";
    if (typeof window !== "undefined") {
      window.removeEventListener?.("keydown", onWindowKeyDown, true);
    }
    if (hostEl) hostEl.innerHTML = "";
    if (typeof document !== "undefined" && document.body) {
      document.body.classList.toggle("fl-wb-open", false);
    }
  }

  async function renderTabContent(body) {
    if (activeTab === "worldbook") await worldbookTab.render(body);
    else if (activeTab === "preset") await presetTab.render(body);
    else if (activeTab === "api") await apiTab.render(body);
    else if (activeTab === "persona") await personaTab.render(body);
    else if (activeTab === "snapshot") await snapshotTab.render(body);
  }

  async function open(tabId = "worldbook") {
    activeTab = TABS.some((t) => t.id === tabId) ? tabId : "worldbook";
    const el = ensureHost();
    if (typeof document !== "undefined" && document.body) {
      document.body.classList.toggle("fl-wb-open", true);
    }
    if (typeof window !== "undefined") {
      window.removeEventListener?.("keydown", onWindowKeyDown, true);
      window.addEventListener?.("keydown", onWindowKeyDown, true);
    }

    el.innerHTML = `<div class="fl-wb-backdrop">
      <section class="fl-wb-drawer" role="dialog" aria-modal="true" aria-label="Folio 工作台">
        <header class="fl-wb-head fl-between">
          <b>工作台</b>
          ${ib("wb-close", "x", "关闭")}
        </header>
        <nav class="fl-wb-tabs fl-scroll">${TABS.map((t) =>
          btn("wb-tab:" + t.id, t.label, activeTab === t.id ? "fl-on" : ""),
        ).join("")}</nav>
        <div class="fl-wb-body fl-scroll" id="fl-wb-body"></div>
      </section>
    </div>`;

    const backdrop = el.querySelector(".fl-wb-backdrop");
    backdrop?.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        e.stopPropagation();
        close();
      }
    });
    el.querySelector(".fl-wb-head")?.addEventListener("click", (e) => {
      if (e.target.closest('[data-act="wb-close"]')) {
        e.stopPropagation();
        close();
      }
    });
    el.querySelector(".fl-wb-tabs")?.addEventListener("click", (e) => {
      const target = e.target.closest("[data-act]");
      if (!target) return;
      e.stopPropagation();
      const next = target.dataset.act.replace(/^wb-tab:/, "");
      if (next && next !== activeTab) open(next);
    });

    const body = el.querySelector("#fl-wb-body");
    await renderTabContent(body);
  }

  return {
    open,
    close,
    isOpen: () => Boolean(activeTab),
    destroy: close,
  };
}
