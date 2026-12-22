// Precision inline edit modal using context-anchored replacement with full-floor raw fallback.
import { locateSelectionInRaw, applyAnchoredReplace } from "../../core/text-anchor.js";
import { esc, btn } from "../ui.js";

function persistFloorEdit(api, floorIndex, nextMes) {
  const ctx = api.context?.();
  if (!ctx?.chat?.[floorIndex]) throw new Error("该楼层已变化，请重新选择");
  ctx.chat[floorIndex].mes = nextMes;
  ctx.saveChat?.();
  if (ctx.eventSource?.emit && ctx.eventTypes?.MESSAGE_EDITED) {
    ctx.eventSource.emit(ctx.eventTypes.MESSAGE_EDITED, floorIndex);
  }
  const mesText = document.querySelector(`#chat .mes[mesid="${floorIndex}"] .mes_text`);
  if (mesText && typeof ctx.messageFormatting === "function") {
    mesText.innerHTML = ctx.messageFormatting(
      nextMes,
      ctx.chat[floorIndex].name,
      ctx.chat[floorIndex].is_system,
      ctx.chat[floorIndex].is_user,
      floorIndex,
    );
  }
  api.bridge?.refreshCounts?.();
}

export function openInlineEdit(api, payload) {
  const ctx = api.context?.();
  const row = ctx?.chat?.[payload.floorIndex];
  if (!row || typeof row.mes !== "string") {
    return api.notify("未找到对应楼层原文");
  }
  const match = locateSelectionInRaw(
    row.mes,
    payload.selectedText,
    payload.beforeCtx,
    payload.afterCtx,
  );

  if (match.ok) {
    const beforePreview = row.mes.slice(Math.max(0, match.start - 36), match.start);
    const afterPreview = row.mes.slice(match.end, match.end + 36);
    api.sheet(
      `直接改字 · #${payload.floorIndex}`,
      `<div class="fl-col" style="gap:10px">
        <div class="fl-inline-ctx">
          <span class="fl-ctx-fade">${esc(beforePreview)}</span>
          <textarea id="fl-inline-val" class="fl-field fl-area" spellcheck="false" rows="3">${esc(payload.selectedText)}</textarea>
          <span class="fl-ctx-fade">${esc(afterPreview)}</span>
        </div>
        <small class="fl-muted">已通过原文锚点精确定位，保存时不会改动状态栏或隐藏标签。</small>
        <div class="fl-row" style="justify-content:flex-end;gap:8px">
          ${btn("inline-cancel", "取消", "fl-soft")}
          ${btn("inline-save", "保存修改", "fl-primary")}
        </div>
      </div>`,
    );
    const sheetEl = api.root.querySelector("#fl-modal .fl-sheet");
    sheetEl?.addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "inline-cancel") return api.close();
      if (act === "inline-save") {
        e.stopPropagation();
        const val = sheetEl.querySelector("#fl-inline-val")?.value ?? "";
        const applied = applyAnchoredReplace(row.mes, match, val);
        if (!applied.ok) return api.notify("原文已变化或命中保护区，请刷新后重试");
        persistFloorEdit(api, payload.floorIndex, applied.nextMes);
        api.close();
        api.notify("已精准保存局部修改");
      }
    });
    return;
  }

  // Safe fallback: full-floor raw editor scrolled near the approximate index.
  api.sheet(
    `整楼安全编辑 · #${payload.floorIndex}`,
    `<div class="fl-col" style="gap:10px">
      <div class="fl-wb-card"><small>选中文本经正则改写或存在多处重复，为防误改状态栏与隐藏标签，已切换为整楼安全编辑。</small></div>
      <textarea id="fl-full-raw" class="fl-field fl-area" spellcheck="false" rows="10">${esc(row.mes)}</textarea>
      <div class="fl-row" style="justify-content:flex-end;gap:8px">
        ${btn("inline-cancel", "取消", "fl-soft")}
        ${btn("inline-save-full", "保存整楼", "fl-primary")}
      </div>
    </div>`,
  );
  const sheetEl = api.root.querySelector("#fl-modal .fl-sheet");
  const ta = sheetEl?.querySelector("#fl-full-raw");
  if (ta && match.approximateIndex > 0) {
    try {
      ta.setSelectionRange(match.approximateIndex, match.approximateIndex + Math.min(payload.selectedText.length, 40));
    } catch {
      // Ignore selection error on hidden elements.
    }
  }
  sheetEl?.addEventListener("click", (e) => {
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act === "inline-cancel") return api.close();
    if (act === "inline-save-full") {
      e.stopPropagation();
      const next = ta?.value ?? row.mes;
      persistFloorEdit(api, payload.floorIndex, next);
      api.close();
      api.notify("已保存整楼原文");
    }
  });
}

export function openQuickNote(api, payload) {
  const ctx = api.context?.();
  const card = ctx?.characters?.[ctx?.characterId];
  api.sheet(
    "添加批注与书摘",
    `<div class="fl-col" style="gap:10px">
      <div class="fl-wb-card"><p>${esc(payload.selectedText.slice(0, 260))}</p></div>
      <textarea id="fl-note-text" class="fl-field fl-area" spellcheck="false" rows="3" placeholder="写下批注或感受（可选）"></textarea>
      <div class="fl-row" style="justify-content:flex-end;gap:8px">
        ${btn("note-cancel", "取消", "fl-soft")}
        ${btn("note-save", "保存到笔记", "fl-primary")}
      </div>
    </div>`,
  );
  const sheetEl = api.root.querySelector("#fl-modal .fl-sheet");
  sheetEl?.addEventListener("click", async (e) => {
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act === "note-cancel") return api.close();
    if (act === "note-save") {
      e.stopPropagation();
      const text = sheetEl.querySelector("#fl-note-text")?.value?.trim() || "";
      await api.db?.put("notes", {
        id: `note_${Date.now().toString(36)}`,
        charId: card?.avatar || "global",
        floorIndex: payload.floorIndex,
        quote: payload.selectedText,
        text,
        updatedAt: Date.now(),
      });
      api.close();
      api.notify("已保存至角色笔记");
    }
  });
}
