// Lazy-loaded Multi-Pane Theater: PC >=1024px split pane + mobile top multi-tab pill bar.
import { createMultiPaneQueue } from "./queue.js";
import { purifyText } from "../../core/content-purifier.js";
import { esc, btn, icon } from "../../views/ui.js";

export function createModule(deps = {}) {
  const pinnedIds = new Set(deps.settings?.multiPaneIds || []);
  let secondCharId = "";
  let paneEl = null;
  let tabBarEl = null;
  let queue;

  function persistPins() {
    if (deps.settings) {
      deps.settings.multiPaneIds = [...pinnedIds].slice(0, 4);
      deps.save?.();
    }
  }

  function removePane() {
    paneEl?.remove();
    paneEl = null;
    if (typeof document !== "undefined" && document.body) {
      document.body.classList.remove("fl-split-active");
    }
  }

  function removeTabBar() {
    tabBarEl?.remove();
    tabBarEl = null;
  }

  function renderSplitPane(api) {
    if (typeof document === "undefined" || !document.body) return;
    if (window.innerWidth < 1024 || !secondCharId) {
      removePane();
      return;
    }
    const books = api?.books?.() || [];
    const target = books.find((b) => b.id === secondCharId);
    if (!target) return removePane();
    if (!paneEl) {
      paneEl = document.createElement("aside");
      paneEl.id = "fl-second-pane";
      paneEl.className = "fl-second-pane";
      document.body.append(paneEl);
    }
    document.body.classList.add("fl-split-active");
    const tasks = queue.list().filter((t) => t.charId === secondCharId);
    const quote = purifyText(target.quote || target.desc || "", { stripMarkdown: true });

    paneEl.innerHTML = `<header class="fl-between">
      <b>${esc(target.name)}</b>
      <div class="fl-row" style="gap:4px">
        ${btn("mp-swap", "切主栏", "fl-soft")}
        ${btn("mp-close-pane", "×", "fl-icon", "关闭分屏")}
      </div>
    </header>
    <div class="fl-pane-body">
      <p class="fl-pane-quote">${esc(quote || "暂无最新摘录，可发送消息继续互动。")}</p>
      ${tasks.map((t) => `<div class="fl-pane-task"><b>我：</b>${esc(t.prompt)}<br><small>${t.status === "running" ? "生成中…" : t.status === "failed" ? esc(t.error) : esc(t.reply || "已送入主队列执行")}</small></div>`).join("")}
    </div>
    <div class="fl-pane-foot">
      <small class="fl-pane-warn">依赖前台 DOM 状态栏的重型卡建议用「兼容队列」</small>
      <div class="fl-row" style="gap:6px">
        <input type="text" id="fl-mp-input" class="fl-field fl-grow" spellcheck="false" placeholder="发给 ${esc(target.name)}…">
        ${btn("mp-send", "发送", "fl-primary")}
      </div>
    </div>`;

    paneEl.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const act = el.dataset.act;
      if (act === "mp-close-pane") {
        secondCharId = "";
        removePane();
      } else if (act === "mp-swap") {
        await api?.open?.(secondCharId);
      } else if (act === "mp-send") {
        const val = paneEl.querySelector("#fl-mp-input")?.value?.trim();
        if (!val) return;
        await queue.enqueue({ charId: secondCharId, file: target.file, prompt: val });
        renderSplitPane(api);
      }
    };
  }

  function renderPanel(container, api) {
    queue ??= createMultiPaneQueue({ ...deps, onUpdate: () => renderSplitPane(api) });
    const books = (api?.books?.() || []).slice(0, 30);
    const mode = queue.getMode();

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px">
          <b>多线分屏剧场</b>
          <small>宽屏（≥1024px）支持双栏并排聊天；移动端可在阅读页顶栏多标签秒切 2–4 个角色。</small>
        </div>
      </div>
      <div class="fl-segment" style="margin:10px 0">
        ${btn("mp-mode:compat-queue", "兼容队列（推荐）", mode === "compat-queue" ? "fl-on" : "")}
        ${btn("mp-mode:parallel", "极速并发", mode === "parallel" ? "fl-on" : "")}
      </div>
      <p class="fl-muted" style="font-size:12px;margin-bottom:10px">
        ${mode === "parallel"
          ? "提示：极速并发走独立后台请求，依赖前台 DOM 渲染的重型状态栏脚本可能无法同步触发。"
          : "提示：兼容队列按顺序切换角色并触发酒馆原生生成，保证所有前端状态栏脚本完整运行。"}
      </p>
      <b>已钉选标签（${pinnedIds.size}/4）</b>
      <div class="fl-wb-list">${books
        .map((b) => {
          const pinned = pinnedIds.has(b.id);
          const opened = secondCharId === b.id;
          return `<div class="fl-wb-card ${opened ? "fl-wb-active" : ""}">
            <div class="fl-between">
              <span class="fl-cut"><b>${esc(b.name)}</b> <small>${esc(b.file || "")}</small></span>
              <span class="fl-line-val fl-row" style="gap:6px">
                ${btn("mp-pin:" + b.id, icon("push-pin", 16, pinned), "fl-icon", pinned ? "取消钉选" : "钉选标签")}
                ${btn("mp-open:" + b.id, opened ? "分屏中" : "右栏打开", opened ? "fl-primary" : "fl-soft")}
              </span>
            </div>
          </div>`;
        })
        .join("")}</div>
    </div>`;

    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, ...rest] = el.dataset.act.split(":");
      const val = rest.join(":");
      if (act === "mp-mode") {
        queue.setMode(val);
        renderPanel(container, api);
      } else if (act === "mp-pin") {
        if (pinnedIds.has(val)) pinnedIds.delete(val);
        else if (pinnedIds.size < 4) pinnedIds.add(val);
        else api?.notify?.("最多同时钉选 4 个标签");
        persistPins();
        renderPanel(container, api);
      } else if (act === "mp-open") {
        secondCharId = secondCharId === val ? "" : val;
        if (window.innerWidth >= 1024) renderSplitPane(api);
        else api?.notify?.("移动端请通过顶栏多标签秒切角色");
        renderPanel(container, api);
      }
    };
  }

  function releaseCache() {
    queue?.clear();
  }

  function destroy() {
    removePane();
    removeTabBar();
    releaseCache();
  }

  return {
    id: "multi-pane",
    render: renderPanel,
    renderSplitPane,
    getPinnedIds: () => [...pinnedIds],
    releaseCache,
    destroy,
  };
}
