import {
  purifyText
} from "./chunk-AWOMSDRJ.js";
import {
  btn,
  esc,
  icon
} from "./chunk-5BM6LYPD.js";

// src/modules/multi-pane/queue.js
function createMultiPaneQueue({ bridge, context, onUpdate = () => {
} } = {}) {
  let mode = "compat-queue";
  const tasks = [];
  let running = false;
  function setMode(next) {
    mode = next === "parallel" ? "parallel" : "compat-queue";
    onUpdate();
  }
  async function enqueue({ charId, file, prompt }) {
    const task = {
      id: `mp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      charId,
      file,
      prompt: String(prompt || "").trim(),
      status: "queued",
      reply: "",
      error: "",
      mode
    };
    if (!task.prompt) throw new Error("\u8BF7\u8F93\u5165\u6D88\u606F\u5185\u5BB9");
    tasks.push(task);
    onUpdate();
    if (mode === "parallel") {
      return runParallel(task);
    }
    return drainCompatQueue();
  }
  async function runParallel(task) {
    task.status = "running";
    onUpdate();
    try {
      const ctx = context?.() || {};
      if (typeof ctx.generateQuietPrompt === "function") {
        task.reply = String(await ctx.generateQuietPrompt(task.prompt, false, true)).trim();
        task.status = "done";
      } else {
        task.error = "\u5F53\u524D\u9152\u9986\u4E0D\u652F\u6301\u540E\u53F0\u5E76\u53D1\u63A5\u53E3\uFF0C\u8BF7\u5207\u6362\u4E3A\u517C\u5BB9\u961F\u5217\u6A21\u5F0F\u3002";
        task.status = "failed";
      }
    } catch (err) {
      task.error = err?.message || "\u5E76\u53D1\u8BF7\u6C42\u5931\u8D25";
      task.status = "failed";
    }
    onUpdate();
    return task;
  }
  async function drainCompatQueue() {
    if (running) return;
    running = true;
    try {
      while (tasks.some((t) => t.status === "queued" && t.mode === "compat-queue")) {
        const task = tasks.find((t) => t.status === "queued" && t.mode === "compat-queue");
        if (!task) break;
        task.status = "running";
        onUpdate();
        try {
          if (bridge?.open && task.charId) {
            await bridge.open(task.charId, task.file);
          }
          const ctx = context?.() || {};
          const input = typeof document !== "undefined" ? document.getElementById("send_textarea") : null;
          const sendBtn = typeof document !== "undefined" ? document.getElementById("send_but") : null;
          if (input && sendBtn) {
            input.value = task.prompt;
            input.dispatchEvent(new Event("input", { bubbles: true }));
            sendBtn.click();
          } else if (typeof ctx.Generate === "function") {
            await ctx.Generate("normal");
          }
          task.status = "done";
        } catch (err) {
          task.error = err?.message || "\u961F\u5217\u6267\u884C\u5931\u8D25";
          task.status = "failed";
        }
        onUpdate();
      }
    } finally {
      running = false;
    }
  }
  function list() {
    return tasks.slice(-12);
  }
  function clear() {
    tasks.length = 0;
    onUpdate();
  }
  return {
    getMode: () => mode,
    setMode,
    enqueue,
    list,
    clear
  };
}

// src/modules/multi-pane/index.js
function createModule(deps = {}) {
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
        ${btn("mp-swap", "\u5207\u4E3B\u680F", "fl-soft")}
        ${btn("mp-close-pane", "\xD7", "fl-icon", "\u5173\u95ED\u5206\u5C4F")}
      </div>
    </header>
    <div class="fl-pane-body">
      <p class="fl-pane-quote">${esc(quote || "\u6682\u65E0\u6700\u65B0\u6458\u5F55\uFF0C\u53EF\u53D1\u9001\u6D88\u606F\u7EE7\u7EED\u4E92\u52A8\u3002")}</p>
      ${tasks.map((t) => `<div class="fl-pane-task"><b>\u6211\uFF1A</b>${esc(t.prompt)}<br><small>${t.status === "running" ? "\u751F\u6210\u4E2D\u2026" : t.status === "failed" ? esc(t.error) : esc(t.reply || "\u5DF2\u9001\u5165\u4E3B\u961F\u5217\u6267\u884C")}</small></div>`).join("")}
    </div>
    <div class="fl-pane-foot">
      <small class="fl-pane-warn">\u4F9D\u8D56\u524D\u53F0 DOM \u72B6\u6001\u680F\u7684\u91CD\u578B\u5361\u5EFA\u8BAE\u7528\u300C\u517C\u5BB9\u961F\u5217\u300D</small>
      <div class="fl-row" style="gap:6px">
        <input type="text" id="fl-mp-input" class="fl-field fl-grow" spellcheck="false" placeholder="\u53D1\u7ED9 ${esc(target.name)}\u2026">
        ${btn("mp-send", "\u53D1\u9001", "fl-primary")}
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
          <b>\u591A\u7EBF\u5206\u5C4F\u5267\u573A</b>
          <small>\u5BBD\u5C4F\uFF08\u22651024px\uFF09\u652F\u6301\u53CC\u680F\u5E76\u6392\u804A\u5929\uFF1B\u79FB\u52A8\u7AEF\u53EF\u5728\u9605\u8BFB\u9875\u9876\u680F\u591A\u6807\u7B7E\u79D2\u5207 2\u20134 \u4E2A\u89D2\u8272\u3002</small>
        </div>
      </div>
      <div class="fl-segment" style="margin:10px 0">
        ${btn("mp-mode:compat-queue", "\u517C\u5BB9\u961F\u5217\uFF08\u63A8\u8350\uFF09", mode === "compat-queue" ? "fl-on" : "")}
        ${btn("mp-mode:parallel", "\u6781\u901F\u5E76\u53D1", mode === "parallel" ? "fl-on" : "")}
      </div>
      <p class="fl-muted" style="font-size:12px;margin-bottom:10px">
        ${mode === "parallel" ? "\u63D0\u793A\uFF1A\u6781\u901F\u5E76\u53D1\u8D70\u72EC\u7ACB\u540E\u53F0\u8BF7\u6C42\uFF0C\u4F9D\u8D56\u524D\u53F0 DOM \u6E32\u67D3\u7684\u91CD\u578B\u72B6\u6001\u680F\u811A\u672C\u53EF\u80FD\u65E0\u6CD5\u540C\u6B65\u89E6\u53D1\u3002" : "\u63D0\u793A\uFF1A\u517C\u5BB9\u961F\u5217\u6309\u987A\u5E8F\u5207\u6362\u89D2\u8272\u5E76\u89E6\u53D1\u9152\u9986\u539F\u751F\u751F\u6210\uFF0C\u4FDD\u8BC1\u6240\u6709\u524D\u7AEF\u72B6\u6001\u680F\u811A\u672C\u5B8C\u6574\u8FD0\u884C\u3002"}
      </p>
      <b>\u5DF2\u9489\u9009\u6807\u7B7E\uFF08${pinnedIds.size}/4\uFF09</b>
      <div class="fl-wb-list">${books.map((b) => {
      const pinned = pinnedIds.has(b.id);
      const opened = secondCharId === b.id;
      return `<div class="fl-wb-card ${opened ? "fl-wb-active" : ""}">
            <div class="fl-between">
              <span class="fl-cut"><b>${esc(b.name)}</b> <small>${esc(b.file || "")}</small></span>
              <span class="fl-line-val fl-row" style="gap:6px">
                ${btn("mp-pin:" + b.id, icon("push-pin", 16, pinned), "fl-icon", pinned ? "\u53D6\u6D88\u9489\u9009" : "\u9489\u9009\u6807\u7B7E")}
                ${btn("mp-open:" + b.id, opened ? "\u5206\u5C4F\u4E2D" : "\u53F3\u680F\u6253\u5F00", opened ? "fl-primary" : "fl-soft")}
              </span>
            </div>
          </div>`;
    }).join("")}</div>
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
        else api?.notify?.("\u6700\u591A\u540C\u65F6\u9489\u9009 4 \u4E2A\u6807\u7B7E");
        persistPins();
        renderPanel(container, api);
      } else if (act === "mp-open") {
        secondCharId = secondCharId === val ? "" : val;
        if (window.innerWidth >= 1024) renderSplitPane(api);
        else api?.notify?.("\u79FB\u52A8\u7AEF\u8BF7\u901A\u8FC7\u9876\u680F\u591A\u6807\u7B7E\u79D2\u5207\u89D2\u8272");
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
    destroy
  };
}
export {
  createModule
};
