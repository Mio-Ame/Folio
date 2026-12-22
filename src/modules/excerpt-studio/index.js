// Lazy-loaded Excerpt / Repo Redaction Studio, Pure Reading Mode, and Novel Export.
import { redactText, normalizeKeywords, createMaskStore } from "./redactor.js";
import { buildNovelData, exportTXT, exportMarkdown, exportEPUBBytes } from "./exporter.js";
import { POSTER_TEMPLATES, renderPosterCanvas, exportPosterPngBlob } from "./poster.js";
import { purifyText } from "../../core/content-purifier.js";
import { esc, btn } from "../../views/ui.js";

function triggerDownload(filename, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function createModule(deps = {}) {
  let state = {
    templateId: "quote",
    text: "",
    maskUser: true,
    keywordsRaw: "",
    stripOoc: true,
    alias: "【我】",
    previewUrl: "",
  };
  const masks = createMaskStore();

  function revokePreview() {
    if (state.previewUrl) {
      URL.revokeObjectURL(state.previewUrl);
      state.previewUrl = "";
    }
  }

  function getActiveCard() {
    const ctx = deps.context?.() || {};
    return { ctx, card: ctx.characters?.[ctx.characterId] };
  }

  function togglePureReading(force) {
    if (typeof document === "undefined" || !document.body) return false;
    const next = typeof force === "boolean" ? force : !document.body.classList.contains("fl-pure-reading");
    document.body.classList.toggle("fl-pure-reading", next);
    let chip = document.getElementById("fl-pure-exit");
    if (next) {
      if (!chip) {
        chip = document.createElement("button");
        chip.id = "fl-pure-exit";
        chip.type = "button";
        chip.textContent = "退出纯净阅读";
        chip.style.cssText =
          "position:fixed;top:max(12px,env(safe-area-inset-top));right:14px;z-index:1000003;" +
          "padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.5);" +
          "background:rgba(24,34,48,0.68);color:#fff;font:500 12px/1 sans-serif;cursor:pointer;backdrop-filter:blur(8px);";
        chip.onclick = () => togglePureReading(false);
        document.body.append(chip);
      }
    } else {
      chip?.remove();
    }
    return next;
  }

  function renderStudio(container, { initialText = "", api } = {}) {
    const { ctx, card } = getActiveCard();
    if (initialText) state.text = initialText;
    if (!state.text && Array.isArray(ctx.chat) && ctx.chat.length) {
      state.text = ctx.chat
        .slice(-3)
        .map((m) => purifyText(m?.mes || "", { stripOoc: state.stripOoc, keepParagraphs: true }))
        .filter(Boolean)
        .join("\n\n")
        .slice(0, 500);
    }

    const drawPreview = () => {
      const box = container.querySelector("#fl-poster-preview");
      if (!box) return;
      const redacted = redactText(state.text, {
        userName: ctx.name1 || "",
        maskUser: state.maskUser,
        alias: state.alias,
        keywords: normalizeKeywords(state.keywordsRaw),
      });
      const canvas = renderPosterCanvas({
        templateId: state.templateId,
        title: card?.name || "故事摘录",
        subtitle: card?.file ? `卷目 · ${card.file}` : "Folio · 书摘工坊",
        text: redacted,
        masks: masks.list(),
        scale: 1,
      });
      canvas.id = "fl-poster-canvas";
      canvas.style.cssText = "width:100%;max-width:340px;height:auto;border-radius:14px;display:block;margin:0 auto;cursor:crosshair;";
      box.replaceChildren(canvas);

      // Drag on preview canvas to add manual Repo redaction bar.
      let dragStart = null;
      canvas.onpointerdown = (e) => {
        const r = canvas.getBoundingClientRect();
        dragStart = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
      };
      canvas.onpointerup = (e) => {
        if (!dragStart) return;
        const r = canvas.getBoundingClientRect();
        const ex = (e.clientX - r.left) / r.width;
        const ey = (e.clientY - r.top) / r.height;
        const rect = {
          x: Math.min(dragStart.x, ex),
          y: Math.min(dragStart.y, ey),
          w: Math.abs(ex - dragStart.x),
          h: Math.abs(ey - dragStart.y),
        };
        dragStart = null;
        if (rect.w > 0.02 && rect.h > 0.012) {
          masks.addRect(rect);
          drawPreview();
        }
      };
    };

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px">
          <b>书摘 / Repo 打码与小说导出</b>
          <small>支持 6 套分享海报模板、敏感词脱敏、画布涂抹遮罩，以及纯净小说导出。</small>
        </div>
        ${btn("ex-pure", "纯净阅读", "fl-soft")}
      </div>
      <div class="fl-row fl-scroll" style="gap:6px;margin-top:10px">
        ${POSTER_TEMPLATES.map((t) => btn("ex-tpl:" + t.id, t.label, state.templateId === t.id ? "fl-primary" : "fl-soft")).join("")}
      </div>
      <div id="fl-poster-preview" style="margin:12px 0"></div>
      <small class="fl-muted">提示：直接在预览海报上拖拽框选，即可手动添加黑色打码遮罩。</small>
      <div class="fl-row" style="gap:6px;margin-top:6px">
        ${btn("ex-mask-undo", "撤销遮罩", "fl-soft")}
        ${btn("ex-mask-clear", "清空遮罩", "fl-soft")}
        ${btn("ex-export-png", "导出高清 PNG", "fl-primary")}
      </div>
      <textarea id="fl-ex-text" class="fl-field fl-area" spellcheck="false" rows="4" placeholder="粘贴或编辑摘录正文">${esc(state.text)}</textarea>
      <div class="fl-row" style="gap:8px;flex-wrap:wrap">
        <label class="fl-row" style="gap:6px"><input type="checkbox" id="fl-ex-mask-user" ${state.maskUser ? "checked" : ""}> 隐藏 User 名</label>
        <input type="text" id="fl-ex-alias" class="fl-field" style="width:100px" spellcheck="false" value="${esc(state.alias)}" placeholder="替换词">
        <input type="text" id="fl-ex-kw" class="fl-field fl-grow" spellcheck="false" value="${esc(state.keywordsRaw)}" placeholder="敏感词（逗号分隔）">
      </div>
      <hr class="fl-hr">
      <b>导出当前存档小说</b>
      <div class="fl-row" style="gap:8px;margin-top:8px;flex-wrap:wrap">
        ${btn("ex-novel:txt", "导出 TXT", "fl-soft")}
        ${btn("ex-novel:md", "导出 Markdown", "fl-soft")}
        ${btn("ex-novel:epub", "导出 EPUB", "fl-primary")}
      </div>
    </div>`;

    drawPreview();

    container.oninput = (e) => {
      if (e.target.id === "fl-ex-text") state.text = e.target.value;
      if (e.target.id === "fl-ex-alias") state.alias = e.target.value;
      if (e.target.id === "fl-ex-kw") state.keywordsRaw = e.target.value;
      drawPreview();
    };
    container.onchange = (e) => {
      if (e.target.id === "fl-ex-mask-user") {
        state.maskUser = e.target.checked;
        drawPreview();
      }
    };
    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, val] = el.dataset.act.split(":");
      try {
        if (act === "ex-tpl") {
          state.templateId = val;
          renderStudio(container, { api });
        } else if (act === "ex-pure") {
          const on = togglePureReading();
          api?.notify?.(on ? "已进入纯净阅读模式" : "已退出纯净阅读模式");
        } else if (act === "ex-mask-undo") {
          masks.undo();
          drawPreview();
        } else if (act === "ex-mask-clear") {
          masks.clear();
          drawPreview();
        } else if (act === "ex-export-png") {
          const redacted = redactText(state.text, {
            userName: ctx.name1 || "",
            maskUser: state.maskUser,
            alias: state.alias,
            keywords: normalizeKeywords(state.keywordsRaw),
          });
          const blob = await exportPosterPngBlob({
            templateId: state.templateId,
            title: card?.name || "故事摘录",
            subtitle: card?.file ? `卷目 · ${card.file}` : "Folio · 书摘工坊",
            text: redacted,
            masks: masks.list(),
          });
          triggerDownload(`folio-excerpt-${Date.now()}.png`, blob);
          api?.notify?.("已导出高清 PNG 海报");
        } else if (act === "ex-novel") {
          const data = buildNovelData({
            title: card?.name || "未命名故事",
            author: card?.data?.creator || "Folio",
            messages: ctx.chat || [],
            excludeGreeting: Boolean(deps.settings?.shelf?.excludeGreeting),
          });
          const safeName = (data.title || "novel").replace(/[\\/:*?"<>|]+/g, "_");
          if (val === "txt") {
            triggerDownload(`${safeName}.txt`, new Blob([exportTXT(data)], { type: "text/plain;charset=utf-8" }));
          } else if (val === "md") {
            triggerDownload(`${safeName}.md`, new Blob([exportMarkdown(data)], { type: "text/markdown;charset=utf-8" }));
          } else if (val === "epub") {
            triggerDownload(`${safeName}.epub`, new Blob([exportEPUBBytes(data)], { type: "application/epub+zip" }));
          }
          api?.notify?.(`已导出 ${val.toUpperCase()} 小说文件`);
        }
      } catch (err) {
        api?.notify?.(err?.message || "导出失败");
      }
    };
  }

  function releaseCache() {
    revokePreview();
    state.text = "";
    masks.clear();
  }

  function destroy() {
    togglePureReading(false);
    releaseCache();
  }

  return { id: "excerpt-studio", render: renderStudio, togglePureReading, releaseCache, destroy };
}
