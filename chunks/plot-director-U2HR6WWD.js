import {
  purifyText
} from "./chunk-AWOMSDRJ.js";
import {
  btn,
  esc,
  icon
} from "./chunk-5BM6LYPD.js";

// src/modules/plot-director/store.js
var ARC_TEMPLATES = {
  tragedy: {
    label: "\u60B2\u5267",
    nodes: [
      { title: "\u8D77 \xB7 \u6E29\u60C5\u57CB\u7EBF", detail: "\u5148\u5EFA\u7ACB\u65E5\u5E38\u7F81\u7ECA\u4E0E\u5F7C\u6B64\u4F9D\u8D56\u7684\u5C0F\u7EC6\u8282\uFF0C\u653E\u6162\u8282\u594F\u3002", done: false },
      { title: "\u8F6C \xB7 \u7ACB\u573A\u88C2\u7F1D", detail: "\u5F15\u5165\u4E0D\u53EF\u8C03\u548C\u7684\u76EE\u6807\u5DEE\u5F02\u6216\u65E7\u4E8B\u771F\u76F8\uFF0C\u514B\u5236\u62C9\u626F\u3002", done: false },
      { title: "\u8650 \xB7 \u9519\u8FC7\u4E0E\u4EE3\u4EF7", detail: "\u63A8\u52A8\u60C5\u7EEA\u5230\u8FBE\u4F4E\u70B9\uFF0C\u7559\u767D\u80DC\u8FC7\u76F4\u767D\u5636\u543C\u3002", done: false },
      { title: "\u6536 \xB7 \u4F59\u97F5\u843D\u5E55", detail: "\u5B8C\u6210\u60C5\u7EEA\u56DE\u6536\uFF0C\u4FDD\u6301\u4EBA\u7269\u5F27\u5149\u4E0E\u547D\u8FD0\u611F\u3002", done: false }
    ]
  },
  suspense: {
    label: "\u60AC\u7591",
    nodes: [
      { title: "\u8D77 \xB7 \u5F02\u5E38\u7EC6\u8282", detail: "\u629B\u51FA\u4E00\u5904\u8FDD\u548C\u7684\u65F6\u95F4/\u8BC1\u7269\u7EBF\u7D22\uFF0C\u4E0D\u6025\u7740\u89E3\u91CA\u3002", done: false },
      { title: "\u8F6C \xB7 \u8BEF\u5BFC\u4E0E\u8BD5\u63A2", detail: "\u8BA9\u5BF9\u624B\u6216\u914D\u89D2\u7ED9\u51FA\u534A\u771F\u534A\u5047\u7684\u8BC1\u8BCD\uFF0C\u63D0\u9AD8\u538B\u8FEB\u611F\u3002", done: false },
      { title: "\u7834 \xB7 \u5173\u952E\u5BF9\u8D28", detail: "\u5C06\u5148\u524D\u57CB\u4E0B\u7684\u4F0F\u7B14\u4E32\u8054\uFF0C\u63A8\u8FDB\u6B63\u9762\u4EA4\u950B\u3002", done: false },
      { title: "\u6536 \xB7 \u63ED\u793A\u4E0E\u60AC\u5FF5", detail: "\u89E3\u5F00\u672C\u6848\u6838\u5FC3\u8C1C\u56E2\uFF0C\u53EF\u7559\u4E00\u4E1D\u540E\u7EED\u4F59\u6CE2\u3002", done: false }
    ]
  },
  romance: {
    label: "\u5347\u6E29",
    nodes: [
      { title: "\u8D77 \xB7 \u5FAE\u5999\u7834\u51B0", detail: "\u901A\u8FC7\u5177\u4F53\u5171\u540C\u4EFB\u52A1\u62C9\u8FD1\u8DDD\u79BB\uFF0C\u589E\u52A0\u89C6\u7EBF\u4E0E\u52A8\u4F5C\u63CF\u5199\u3002", done: false },
      { title: "\u8F6C \xB7 \u5FC3\u610F\u8BD5\u63A2", detail: "\u5B89\u6392\u534A\u5F00\u73A9\u7B11\u7684\u8D8A\u754C\u77AC\u95F4\uFF0C\u89C2\u5BDF\u5BF9\u65B9\u7684\u514B\u5236\u4E0E\u52A8\u6447\u3002", done: false },
      { title: "\u5347 \xB7 \u5766\u8BDA\u76F8\u5F85", detail: "\u5378\u4E0B\u9632\u5FA1\u5410\u9732\u771F\u5B9E\u60F3\u6CD5\uFF0C\u5B8C\u6210\u5173\u7CFB\u9636\u6BB5\u8DC3\u8FC1\u3002", done: false },
      { title: "\u6536 \xB7 \u65E5\u5E38\u4F59\u751C", detail: "\u56DE\u5230\u81EA\u7136\u677E\u5F1B\u7684\u76F8\u5904\uFF0C\u907F\u514D\u8FC7\u5EA6\u717D\u60C5\u3002", done: false }
    ]
  }
};
function createPlotStore({ db, bus } = {}) {
  function keyFor(charId, file) {
    return `${charId || "global"}::${file || "default"}`;
  }
  async function load(charId, file) {
    const id = keyFor(charId, file);
    const existing = await db?.get("plotArcs", id).catch(() => null);
    if (existing) return existing;
    return {
      id,
      charId: charId || "global",
      file: file || "default",
      style: "custom",
      sideMessages: [],
      nodes: [],
      activeNodeId: "",
      updatedAt: Date.now()
    };
  }
  async function saveArc(arc) {
    const next = { ...arc, updatedAt: Date.now() };
    await db?.put("plotArcs", next);
    bus?.emit("plot:updated", next);
    return next;
  }
  function applyTemplate(arc, templateKey) {
    const tpl = ARC_TEMPLATES[templateKey];
    if (!tpl) return arc;
    const base = Date.now().toString(36);
    const nodes = tpl.nodes.map((n, i) => ({
      id: `node_${base}_${i}`,
      title: n.title,
      detail: n.detail,
      done: false,
      style: templateKey
    }));
    return {
      ...arc,
      style: templateKey,
      nodes,
      activeNodeId: nodes[0]?.id || ""
    };
  }
  function activeNode(arc) {
    if (!arc?.activeNodeId) return null;
    return arc.nodes?.find((n) => n.id === arc.activeNodeId && !n.done) || null;
  }
  return { load, saveArc, applyTemplate, activeNode };
}

// src/modules/plot-director/injector.js
var PROMPT_KEY = "st_folio_plot_director";
function buildGuidePrompt(node) {
  if (!node) return "";
  return `[\u5267\u60C5\u8282\u594F\u5F15\u5BFC \u2014 \u4EC5\u4F5C\u5E55\u540E\u53C2\u8003\uFF0C\u52FF\u76F4\u767D\u590D\u8FF0]
\u5F53\u524D\u9636\u6BB5\uFF1A${node.title}
\u65B9\u5411\u8981\u70B9\uFF1A${node.detail || "\u81EA\u7136\u63A8\u8FDB\u5F53\u524D\u9636\u6BB5\u51B2\u7A81\u4E0E\u60C5\u611F\u3002"}
\u8BF7\u4EE5\u89D2\u8272\u672C\u4EBA\u89C6\u89D2\u81EA\u7136\u6F14\u7ECE\uFF0C\u7981\u6B62\u8F93\u51FA OOC \u6216\u9636\u6BB5\u6807\u9898\u3002`;
}
function syncPlotPrompt(ctx, node) {
  const prompt = buildGuidePrompt(node);
  if (typeof ctx?.setExtensionPrompt === "function") {
    ctx.setExtensionPrompt(PROMPT_KEY, prompt, 1, 1, false, 0);
    return Boolean(prompt);
  }
  return false;
}
function clearPlotPrompt(ctx) {
  if (typeof ctx?.setExtensionPrompt === "function") {
    ctx.setExtensionPrompt(PROMPT_KEY, "", 1, 1, false, 0);
  }
}
function buildSideChatContext(ctx, sideMessages = [], userAsk = "") {
  const card = ctx?.characters?.[ctx?.characterId];
  const cardDesc = purifyText(card?.data?.description || card?.description || "", {
    stripMarkdown: true
  }).slice(0, 420);
  const recent = (ctx?.chat || []).slice(-6).map((m) => `${m.is_user ? "\u6211" : card?.name || "\u89D2\u8272"}: ${purifyText(m?.mes || "", { stripOoc: true }).slice(0, 140)}`).filter(Boolean).join("\n");
  const history = sideMessages.slice(-8).map((m) => `${m.role === "user" ? "\u5BFC\u6F14" : "\u52A9\u624B"}: ${m.text}`).join("\n");
  return [
    "\u4F60\u662F\u72EC\u7ACB\u7684\u5267\u60C5\u5BFC\u6F14\u52A9\u624B\uFF0C\u53EA\u4E0E\u7528\u6237\u5E55\u540E\u8BA8\u8BBA\u8D70\u5411\uFF0C\u4E0D\u4EE3\u66FF\u89D2\u8272\u53D1\u8A00\u3002",
    card ? `\u5F53\u524D\u89D2\u8272\uFF1A${card.name || "\u672A\u547D\u540D"}
\u89D2\u8272\u7B80\u4ECB\uFF1A${cardDesc || "\u65E0"}` : "",
    recent ? `\u8FD1\u671F\u5267\u60C5\u6897\u6982\uFF1A
${recent}` : "",
    history ? `\u6B64\u524D\u8BA8\u8BBA\uFF1A
${history}` : "",
    `\u7528\u6237\u672C\u8F6E\u63D0\u95EE\uFF1A${userAsk}`,
    "\u8BF7\u7528\u7B80\u6D01\u4E2D\u6587\u7ED9\u51FA\u53EF\u6267\u884C\u7684\u4E0B\u4E00\u6B65\u5267\u60C5\u5EFA\u8BAE\uFF08\u4E0D\u8D85\u8FC7 220 \u5B57\uFF09\u3002"
  ].filter(Boolean).join("\n\n");
}

// src/modules/plot-director/index.js
function createModule(deps = {}) {
  const store = createPlotStore(deps);
  let currentArc = null;
  let sending = false;
  function activeChar() {
    const ctx = deps.context?.() || {};
    const card = ctx.characters?.[ctx.characterId];
    return { ctx, charId: card?.avatar || "global", file: ctx.chatId || card?.chat || "default" };
  }
  async function syncCurrent() {
    const { ctx, charId, file } = activeChar();
    currentArc = await store.load(charId, file);
    const node = store.activeNode(currentArc);
    syncPlotPrompt(ctx, node);
    return { arc: currentArc, node };
  }
  async function render(container, api) {
    const { ctx, charId, file } = activeChar();
    if (!currentArc || currentArc.charId !== charId || currentArc.file !== file) {
      currentArc = await store.load(charId, file);
    }
    const arc = currentArc;
    const active = store.activeNode(arc);
    syncPlotPrompt(ctx, active);
    const nodesHtml = arc.nodes.map((n) => {
      const isActive = n.id === arc.activeNodeId && !n.done;
      return `<div class="fl-wb-card ${isActive ? "fl-wb-active" : ""} ${n.done ? "fl-node-done" : ""}">
          <div class="fl-between">
            <div class="fl-row" style="gap:8px;min-width:0">
              ${btn("plot-done:" + n.id, icon(n.done ? "check" : "circle", 17, n.done), "fl-icon", n.done ? "\u6807\u8BB0\u672A\u5B8C\u6210" : "\u6807\u8BB0\u5B8C\u6210")}
              <div class="fl-col" style="gap:2px;min-width:0">
                <b>${esc(n.title)}</b>
                <small>${esc(n.detail)}</small>
              </div>
            </div>
            <span class="fl-line-val fl-row" style="gap:4px">
              ${!n.done ? btn("plot-guide:" + n.id, isActive ? "\u5F15\u5BFC\u4E2D" : "\u8BBE\u4E3A\u5F15\u5BFC", isActive ? "fl-primary" : "fl-soft") : ""}
              ${btn("plot-del:" + n.id, icon("x", 15), "fl-icon", "\u5220\u9664\u8282\u70B9")}
            </span>
          </div>
        </div>`;
    }).join("");
    const chatHtml = arc.sideMessages.slice(-20).map(
      (m) => `<div class="fl-plot-msg fl-plot-${m.role === "user" ? "user" : "ai"}">${esc(m.text)}</div>`
    ).join("");
    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px">
          <b>\u5267\u60C5\u7BA1\u5BB6 \xB7 \u5E55\u540E\u5BFC\u6F14</b>
          <small>\u72EC\u7ACB\u4FA7\u804A\u4E0E\u9636\u6BB5\u5F15\u5BFC\uFF0C\u7EDD\u4E0D\u5411\u4E3B\u5BF9\u8BDD\u697C\u5C42\u5199\u5165 OOC\u3002</small>
        </div>
        ${active ? btn("plot-pause", "\u6682\u505C\u5F15\u5BFC", "fl-soft") : ""}
      </div>
      <div class="fl-row fl-scroll" style="gap:6px;margin-top:8px">
        ${Object.entries(ARC_TEMPLATES).map(([k, t]) => btn("plot-tpl:" + k, `${t.label}\u6A21\u677F`, "fl-soft")).join("")}
      </div>
      <div class="fl-wb-list">${nodesHtml || '<p class="fl-muted">\u6682\u65E0\u5267\u60C5\u8282\u70B9\uFF0C\u53EF\u9009\u62E9\u4E0A\u65B9\u98CE\u683C\u6A21\u677F\u6216\u624B\u52A8\u65B0\u589E\u3002</p>'}</div>
      <div class="fl-row" style="gap:6px;margin-top:8px">
        <input type="text" id="fl-node-title" class="fl-field fl-grow" spellcheck="false" placeholder="\u65B0\u589E\u8282\u70B9\u6807\u9898">
        <input type="text" id="fl-node-detail" class="fl-field fl-grow" spellcheck="false" placeholder="\u63A8\u8FDB\u65B9\u5411\u8981\u70B9">
        ${btn("plot-add", "\u6DFB\u52A0", "fl-primary")}
      </div>
      <hr class="fl-hr">
      <b>\u5BFC\u6F14\u4FA7\u804A</b>
      <div class="fl-plot-chat">${chatHtml || '<p class="fl-muted">\u5728\u8FD9\u91CC\u5546\u91CF\u8D70\u5411\uFF0C\u4F8B\u5982\uFF1A\u201C\u5E2E\u6211\u628A\u51B2\u7A81\u63D0\u524D\uFF0C\u4F46\u522B\u592A\u8650\u201D\u3002</p>'}</div>
      <div class="fl-row" style="gap:6px;margin-top:8px">
        <input type="text" id="fl-plot-ask" class="fl-field fl-grow" spellcheck="false" placeholder="\u5411\u5267\u60C5\u7BA1\u5BB6\u63D0\u95EE\u2026">
        ${btn("plot-send", sending ? "\u601D\u8003\u4E2D\u2026" : "\u53D1\u9001", "fl-primary")}
      </div>
    </div>`;
    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, ...rest] = el.dataset.act.split(":");
      const val = rest.join(":");
      try {
        if (act === "plot-tpl") {
          currentArc = await store.saveArc(store.applyTemplate(arc, val));
          api?.notify?.("\u5DF2\u751F\u6210\u5267\u60C5\u7EBF\u8282\u70B9");
          await render(container, api);
        } else if (act === "plot-add") {
          const title = container.querySelector("#fl-node-title")?.value?.trim();
          const detail = container.querySelector("#fl-node-detail")?.value?.trim() || "";
          if (!title) return;
          const node = { id: `node_${Date.now().toString(36)}`, title, detail, done: false, style: "custom" };
          currentArc = await store.saveArc({
            ...arc,
            nodes: [...arc.nodes, node],
            activeNodeId: arc.activeNodeId || node.id
          });
          await render(container, api);
        } else if (act === "plot-done") {
          const nodes = arc.nodes.map((n) => n.id === val ? { ...n, done: !n.done } : n);
          let activeNodeId = arc.activeNodeId;
          if (activeNodeId === val && nodes.find((n) => n.id === val)?.done) {
            activeNodeId = nodes.find((n) => !n.done)?.id || "";
          }
          currentArc = await store.saveArc({ ...arc, nodes, activeNodeId });
          await render(container, api);
        } else if (act === "plot-guide") {
          currentArc = await store.saveArc({ ...arc, activeNodeId: val });
          api?.notify?.("\u5DF2\u5207\u6362\u5F53\u524D\u5267\u60C5\u5F15\u5BFC\u8282\u70B9");
          await render(container, api);
        } else if (act === "plot-pause") {
          currentArc = await store.saveArc({ ...arc, activeNodeId: "" });
          clearPlotPrompt(ctx);
          api?.notify?.("\u5DF2\u6682\u505C\u5267\u60C5\u5F15\u5BFC");
          await render(container, api);
        } else if (act === "plot-del") {
          const nodes = arc.nodes.filter((n) => n.id !== val);
          const activeNodeId = arc.activeNodeId === val ? "" : arc.activeNodeId;
          currentArc = await store.saveArc({ ...arc, nodes, activeNodeId });
          await render(container, api);
        } else if (act === "plot-send" && !sending) {
          const input = container.querySelector("#fl-plot-ask");
          const ask = input?.value?.trim();
          if (!ask) return;
          sending = true;
          const sideMessages = [...arc.sideMessages, { role: "user", text: ask, at: Date.now() }];
          currentArc = await store.saveArc({ ...arc, sideMessages });
          await render(container, api);
          let reply = "";
          try {
            if (typeof ctx.generateQuietPrompt === "function") {
              const prompt = buildSideChatContext(ctx, sideMessages, ask);
              reply = String(await ctx.generateQuietPrompt(prompt, false, true) || "").trim();
            } else {
              reply = "\u5F53\u524D\u9152\u9986\u672A\u63D0\u4F9B\u9759\u9ED8\u751F\u6210\u63A5\u53E3\uFF0C\u5DF2\u8BB0\u5F55\u4F60\u7684\u5BFC\u6F14\u5907\u5FD8\uFF0C\u5EFA\u8BAE\u624B\u52A8\u6DFB\u52A0\u5230\u4E0A\u65B9\u5267\u60C5\u8282\u70B9\u3002";
            }
          } catch (err) {
            reply = `\u751F\u6210\u6682\u4E0D\u53EF\u7528\uFF1A${err?.message || "\u8BF7\u68C0\u67E5 API \u8FDE\u63A5"}`;
          } finally {
            sending = false;
          }
          currentArc = await store.saveArc({
            ...currentArc,
            sideMessages: [...currentArc.sideMessages, { role: "assistant", text: reply, at: Date.now() }]
          });
          await render(container, api);
        }
      } catch (err) {
        api?.notify?.(err?.message || "\u5267\u60C5\u7BA1\u5BB6\u64CD\u4F5C\u5931\u8D25");
      }
    };
  }
  function releaseCache() {
    currentArc = null;
  }
  function destroy() {
    clearPlotPrompt(deps.context?.());
    releaseCache();
  }
  return {
    id: "plot-director",
    store,
    render,
    syncCurrent,
    getActiveNode: () => store.activeNode(currentArc),
    releaseCache,
    destroy
  };
}
export {
  createModule
};
