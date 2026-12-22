// Block-based User Persona Workbench UI: Core Base + Reusable Snippets + Per-Card Override.
import { assemblePersona, injectPersonaDelta } from "./assembler.js";
import { esc, btn, icon } from "../../ui.js";

export function createPersonaWorkbench(api) {
  let snippets = [];
  let loaded = false;

  async function loadSnippets() {
    const rows = (await api.db?.all("personaSnippets")) || [];
    snippets = rows.filter((r) => r && !r.deleted);
    loaded = true;
  }

  async function syncPrompt() {
    if (!loaded) await loadSnippets();
    const ctx = api.context?.() || {};
    const card = ctx.characters?.[ctx.characterId];
    const meta = card && api.db ? await api.db.get("charMeta", card.avatar) : null;
    const enabledIds = api.settings?.persona?.enabledIds || [];
    const baseText = api.settings?.persona?.baseText || "";
    const result = assemblePersona({
      baseText,
      snippets,
      enabledIds,
      cardOverride: meta?.personaOverride || "",
    });
    injectPersonaDelta(ctx, result.deltaText);
    return result;
  }

  async function render(container) {
    if (!loaded) await loadSnippets();
    const ctx = api.context?.() || {};
    const card = ctx.characters?.[ctx.characterId];
    const meta = card && api.db ? await api.db.get("charMeta", card.avatar) : null;
    const pCfg = (api.settings.persona ??= { baseText: "", enabledIds: [] });
    const enabledSet = new Set(pCfg.enabledIds || []);
    const assembled = assemblePersona({
      baseText: pCfg.baseText || "",
      snippets,
      enabledIds: pCfg.enabledIds || [],
      cardOverride: meta?.personaOverride || "",
    });
    injectPersonaDelta(ctx, assembled.deltaText);

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-col" style="gap:2px">
        <b>积木式人设工坊</b>
        <small>核心底稿 + 常用词条积木 + 单卡一句话覆写，不污染原底稿、不堆积冗余人设。</small>
      </div>
      <div class="fl-col" style="gap:6px;margin-top:10px">
        <label><small><b>1. 核心底稿</b>（当前称呼：${esc(ctx.name1 || "未设置")}）</small></label>
        <textarea id="fl-per-base" class="fl-field fl-area" spellcheck="false" rows="3" placeholder="写下少量稳定的基础身份设定">${esc(pCfg.baseText || "")}</textarea>
      </div>
      <div class="fl-col" style="gap:6px;margin-top:10px">
        <label><small><b>2. 常用词条积木库</b>（点击开关即时拼装）</small></label>
        <div class="fl-row" style="gap:6px">
          <input type="text" id="fl-snip-label" class="fl-field" style="width:120px" spellcheck="false" placeholder="词条名">
          <input type="text" id="fl-snip-text" class="fl-field fl-grow" spellcheck="false" placeholder="设定内容（如：微动作、饮食偏好、古风礼仪）">
          ${btn("per-add-snip", "添加", "fl-primary")}
        </div>
        <div class="fl-wb-list">${
          snippets
            .map((s) => {
              const on = enabledSet.has(s.id);
              return `<div class="fl-wb-card ${on ? "fl-wb-active" : ""}">
                <div class="fl-between">
                  <span class="fl-cut"><b>${esc(s.label)}</b> <small class="fl-muted">${esc(s.text)}</small></span>
                  <span class="fl-line-val fl-row" style="gap:4px">
                    ${btn("per-tog:" + s.id, on ? "已启用" : "停用", on ? "fl-primary" : "fl-soft")}
                    ${btn("per-del:" + s.id, icon("x", 15), "fl-icon", "删除词条")}
                  </span>
                </div>
              </div>`;
            })
            .join("") || '<p class="fl-muted">暂无常用词条，添加后可像搭积木一样自由开关组合。</p>'
        }</div>
      </div>
      <div class="fl-col" style="gap:6px;margin-top:10px">
        <label><small><b>3. 本卡一句话局部覆写</b>${card ? `（${esc(card.name)}）` : "（打开角色后自动绑卡）"}</small></label>
        <input type="text" id="fl-per-override" class="fl-field" spellcheck="false" value="${esc(meta?.personaOverride || "")}" placeholder="仅在本卡生效的一句话微调" ${card ? "" : "disabled"}>
      </div>
      <div class="fl-wb-card" style="margin-top:10px">
        <small><b>拼装预览</b>（已选 ${assembled.snippetCount} 条积木${assembled.hasOverride ? " + 单卡覆写" : ""}）</small>
        <p class="fl-muted" style="white-space:pre-wrap;margin-top:4px">${esc(assembled.fullText || "（为空）")}</p>
      </div>
    </div>`;

    container.onchange = async (e) => {
      if (e.target.id === "fl-per-base") {
        pCfg.baseText = e.target.value;
        api.save();
        await render(container);
      } else if (e.target.id === "fl-per-override" && card && api.db) {
        const prev = (await api.db.get("charMeta", card.avatar)) || { id: card.avatar };
        await api.db.put("charMeta", { ...prev, personaOverride: e.target.value, updatedAt: Date.now() });
        api.notify("已保存本卡人设覆写");
        await render(container);
      }
    };

    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, id] = el.dataset.act.split(":");
      if (act === "per-add-snip") {
        const label = container.querySelector("#fl-snip-label")?.value?.trim();
        const text = container.querySelector("#fl-snip-text")?.value?.trim();
        if (!label || !text) return api.notify("请填写词条名与内容");
        const rec = { id: `snip_${Date.now().toString(36)}`, label, text, updatedAt: Date.now() };
        await api.db?.put("personaSnippets", rec);
        snippets.push(rec);
        pCfg.enabledIds = [...new Set([...(pCfg.enabledIds || []), rec.id])];
        api.save();
        await render(container);
      } else if (act === "per-tog") {
        const set = new Set(pCfg.enabledIds || []);
        if (set.has(id)) set.delete(id);
        else set.add(id);
        pCfg.enabledIds = [...set];
        api.save();
        await render(container);
      } else if (act === "per-del") {
        snippets = snippets.filter((s) => s.id !== id);
        pCfg.enabledIds = (pCfg.enabledIds || []).filter((x) => x !== id);
        await api.db?.delete("personaSnippets", id);
        api.save();
        await render(container);
      }
    };
  }

  return { render, syncPrompt };
}
