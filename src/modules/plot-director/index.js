// Lazy-loaded Plot Director module: independent side-chat + editable arc node cards.
import { createPlotStore, ARC_TEMPLATES } from "./store.js";
import { syncPlotPrompt, clearPlotPrompt, buildSideChatContext } from "./injector.js";
import { esc, btn, icon } from "../../views/ui.js";

export function createModule(deps = {}) {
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

    const nodesHtml = arc.nodes
      .map((n) => {
        const isActive = n.id === arc.activeNodeId && !n.done;
        return `<div class="fl-wb-card ${isActive ? "fl-wb-active" : ""} ${n.done ? "fl-node-done" : ""}">
          <div class="fl-between">
            <div class="fl-row" style="gap:8px;min-width:0">
              ${btn("plot-done:" + n.id, icon(n.done ? "check" : "circle", 17, n.done), "fl-icon", n.done ? "标记未完成" : "标记完成")}
              <div class="fl-col" style="gap:2px;min-width:0">
                <b>${esc(n.title)}</b>
                <small>${esc(n.detail)}</small>
              </div>
            </div>
            <span class="fl-line-val fl-row" style="gap:4px">
              ${!n.done ? btn("plot-guide:" + n.id, isActive ? "引导中" : "设为引导", isActive ? "fl-primary" : "fl-soft") : ""}
              ${btn("plot-del:" + n.id, icon("x", 15), "fl-icon", "删除节点")}
            </span>
          </div>
        </div>`;
      })
      .join("");

    const chatHtml = arc.sideMessages
      .slice(-20)
      .map(
        (m) =>
          `<div class="fl-plot-msg fl-plot-${m.role === "user" ? "user" : "ai"}">${esc(m.text)}</div>`,
      )
      .join("");

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px">
          <b>剧情管家 · 幕后导演</b>
          <small>独立侧聊与阶段引导，绝不向主对话楼层写入 OOC。</small>
        </div>
        ${active ? btn("plot-pause", "暂停引导", "fl-soft") : ""}
      </div>
      <div class="fl-row fl-scroll" style="gap:6px;margin-top:8px">
        ${Object.entries(ARC_TEMPLATES)
          .map(([k, t]) => btn("plot-tpl:" + k, `${t.label}模板`, "fl-soft"))
          .join("")}
      </div>
      <div class="fl-wb-list">${nodesHtml || '<p class="fl-muted">暂无剧情节点，可选择上方风格模板或手动新增。</p>'}</div>
      <div class="fl-row" style="gap:6px;margin-top:8px">
        <input type="text" id="fl-node-title" class="fl-field fl-grow" spellcheck="false" placeholder="新增节点标题">
        <input type="text" id="fl-node-detail" class="fl-field fl-grow" spellcheck="false" placeholder="推进方向要点">
        ${btn("plot-add", "添加", "fl-primary")}
      </div>
      <hr class="fl-hr">
      <b>导演侧聊</b>
      <div class="fl-plot-chat">${chatHtml || '<p class="fl-muted">在这里商量走向，例如：“帮我把冲突提前，但别太虐”。</p>'}</div>
      <div class="fl-row" style="gap:6px;margin-top:8px">
        <input type="text" id="fl-plot-ask" class="fl-field fl-grow" spellcheck="false" placeholder="向剧情管家提问…">
        ${btn("plot-send", sending ? "思考中…" : "发送", "fl-primary")}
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
          api?.notify?.("已生成剧情线节点");
          await render(container, api);
        } else if (act === "plot-add") {
          const title = container.querySelector("#fl-node-title")?.value?.trim();
          const detail = container.querySelector("#fl-node-detail")?.value?.trim() || "";
          if (!title) return;
          const node = { id: `node_${Date.now().toString(36)}`, title, detail, done: false, style: "custom" };
          currentArc = await store.saveArc({
            ...arc,
            nodes: [...arc.nodes, node],
            activeNodeId: arc.activeNodeId || node.id,
          });
          await render(container, api);
        } else if (act === "plot-done") {
          const nodes = arc.nodes.map((n) => (n.id === val ? { ...n, done: !n.done } : n));
          let activeNodeId = arc.activeNodeId;
          if (activeNodeId === val && nodes.find((n) => n.id === val)?.done) {
            activeNodeId = nodes.find((n) => !n.done)?.id || "";
          }
          currentArc = await store.saveArc({ ...arc, nodes, activeNodeId });
          await render(container, api);
        } else if (act === "plot-guide") {
          currentArc = await store.saveArc({ ...arc, activeNodeId: val });
          api?.notify?.("已切换当前剧情引导节点");
          await render(container, api);
        } else if (act === "plot-pause") {
          currentArc = await store.saveArc({ ...arc, activeNodeId: "" });
          clearPlotPrompt(ctx);
          api?.notify?.("已暂停剧情引导");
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
              reply = String((await ctx.generateQuietPrompt(prompt, false, true)) || "").trim();
            } else {
              reply = "当前酒馆未提供静默生成接口，已记录你的导演备忘，建议手动添加到上方剧情节点。";
            }
          } catch (err) {
            reply = `生成暂不可用：${err?.message || "请检查 API 连接"}`;
          } finally {
            sending = false;
          }
          currentArc = await store.saveArc({
            ...currentArc,
            sideMessages: [...currentArc.sideMessages, { role: "assistant", text: reply, at: Date.now() }],
          });
          await render(container, api);
        }
      } catch (err) {
        api?.notify?.(err?.message || "剧情管家操作失败");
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
    destroy,
  };
}
