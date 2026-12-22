import {
  parseChapters,
  strToU8,
  zipSync
} from "./chunk-E4TJTHXO.js";
import {
  isCountableMessage,
  purifyText
} from "./chunk-AWOMSDRJ.js";
import {
  btn,
  esc
} from "./chunk-5BM6LYPD.js";

// src/modules/excerpt-studio/redactor.js
function redactText(input, { userName = "", maskUser = true, alias = "\u3010\u6211\u3011", keywords = [], maskToken = "\u2588\u2588" } = {}) {
  let text = String(input ?? "");
  if (maskUser && userName && userName.trim().length >= 1) {
    const escaped = userName.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text.replace(new RegExp(escaped, "gi"), alias || maskToken);
  }
  for (const raw of keywords || []) {
    const word = String(raw ?? "").trim();
    if (!word) continue;
    try {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      text = text.replace(new RegExp(escaped, "gi"), maskToken.repeat(Math.min(4, Math.max(1, Math.ceil(word.length / 2)))));
    } catch {
    }
  }
  return text;
}
function normalizeKeywords(input) {
  return String(input ?? "").split(/[,，\n；;]+/).map((s) => s.trim()).filter(Boolean).slice(0, 60);
}
function createMaskStore() {
  const rects = [];
  return {
    addRect(rect) {
      if (!rect || rect.w <= 0 || rect.h <= 0) return;
      rects.push({ x: rect.x, y: rect.y, w: rect.w, h: rect.h });
    },
    undo() {
      return rects.pop() || null;
    },
    clear() {
      rects.length = 0;
    },
    list: () => [...rects]
  };
}

// src/modules/excerpt-studio/exporter.js
function xmlEsc(s) {
  return String(s ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}
function buildNovelData({ title = "\u672A\u547D\u540D\u6545\u4E8B", author = "Folio", messages = [], excludeGreeting = false, stripOoc = true } = {}) {
  const chaptersMeta = parseChapters(messages);
  const chapterStarts = new Map(chaptersMeta.map((c) => [c.floorIndex, c]));
  const chapters = [];
  let current = { title: "\u7B2C\u4E00\u7AE0", items: [] };
  let first = true;
  for (let i = 0; i < messages.length; i++) {
    const row = messages[i];
    if (typeof row?.mes !== "string") continue;
    const skip = first && excludeGreeting && !row.is_user;
    first = false;
    if (skip || !isCountableMessage(row)) continue;
    if (chapterStarts.has(i)) {
      if (current.items.length) chapters.push(current);
      current = { title: chapterStarts.get(i).title || `\u7B2C ${chapters.length + 1} \u7AE0`, items: [] };
    }
    const text = purifyText(row.mes, {
      stripThink: true,
      stripStatusBlocks: true,
      stripCodeBlocks: true,
      stripOoc,
      stripMarkdown: true,
      keepParagraphs: true
    });
    if (!text) continue;
    current.items.push({
      floor: i,
      speaker: row.is_user ? "\u6211" : row.name || title,
      text
    });
  }
  if (current.items.length) chapters.push(current);
  if (!chapters.length) chapters.push({ title: "\u6B63\u6587", items: [] });
  return { title, author, chapters, exportedAt: (/* @__PURE__ */ new Date()).toISOString() };
}
function exportTXT(data) {
  const lines = [`\u300A${data.title}\u300B`, `\u4F5C\u8005\uFF1A${data.author}`, ""];
  for (const ch of data.chapters) {
    lines.push(`=== ${ch.title} ===`, "");
    for (const item of ch.items) {
      lines.push(`[${item.speaker}]`, item.text, "");
    }
  }
  return lines.join("\n");
}
function exportMarkdown(data) {
  const lines = [`# ${data.title}`, "", `> \u4F5C\u8005\uFF1A${data.author}`, ""];
  for (const ch of data.chapters) {
    lines.push(`## ${ch.title}`, "");
    for (const item of ch.items) {
      lines.push(`**${item.speaker}**`, "", item.text, "");
    }
  }
  return lines.join("\n");
}
function exportEPUBBytes(data) {
  const bookId = `urn:uuid:st-folio-${Date.now().toString(16)}`;
  const files = {
    // EPUB spec requires mimetype to be stored uncompressed first.
    mimetype: [strToU8("application/epub+zip"), { level: 0 }],
    "META-INF/container.xml": strToU8(
      `<?xml version="1.0" encoding="UTF-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`
    ),
    "OEBPS/style.css": strToU8(
      `body{font-family:serif;line-height:1.75;padding:1em}h1,h2{page-break-after:avoid}.sp{font-weight:bold;margin-top:1em}`
    )
  };
  const manifestItems = [`<item id="css" href="style.css" media-type="text/css"/>`, `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`, `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`];
  const spineItems = [];
  const navLinks = [];
  const ncxPoints = [];
  data.chapters.forEach((ch, idx) => {
    const id = `ch${idx + 1}`;
    const href = `${id}.xhtml`;
    manifestItems.push(`<item id="${id}" href="${href}" media-type="application/xhtml+xml"/>`);
    spineItems.push(`<itemref idref="${id}"/>`);
    navLinks.push(`<li><a href="${href}">${xmlEsc(ch.title)}</a></li>`);
    ncxPoints.push(
      `<navPoint id="np${idx + 1}" playOrder="${idx + 1}"><navLabel><text>${xmlEsc(ch.title)}</text></navLabel><content src="${href}"/></navPoint>`
    );
    const body = ch.items.map(
      (it) => `<p class="sp">${xmlEsc(it.speaker)}</p>` + it.text.split(/\n+/).map((p) => `<p>${xmlEsc(p)}</p>`).join("")
    ).join("\n");
    files[`OEBPS/${href}`] = strToU8(
      `<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" xml:lang="zh-CN"><head><meta charset="utf-8"/><title>${xmlEsc(ch.title)}</title><link rel="stylesheet" href="style.css"/></head><body><h2>${xmlEsc(ch.title)}</h2>${body}</body></html>`
    );
  });
  files["OEBPS/nav.xhtml"] = strToU8(
    `<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="zh-CN"><head><meta charset="utf-8"/><title>\u76EE\u5F55</title></head><body><nav epub:type="toc"><h1>\u76EE\u5F55</h1><ol>${navLinks.join("")}</ol></nav></body></html>`
  );
  files["OEBPS/toc.ncx"] = strToU8(
    `<?xml version="1.0" encoding="UTF-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${bookId}"/></head><docTitle><text>${xmlEsc(data.title)}</text></docTitle><navMap>${ncxPoints.join("")}</navMap></ncx>`
  );
  files["OEBPS/content.opf"] = strToU8(
    `<?xml version="1.0" encoding="UTF-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">${bookId}</dc:identifier><dc:title>${xmlEsc(data.title)}</dc:title><dc:creator>${xmlEsc(data.author)}</dc:creator><dc:language>zh-CN</dc:language><meta property="dcterms:modified">${data.exportedAt.replace(/\.\d+Z$/, "Z")}</meta></metadata><manifest>${manifestItems.join("")}</manifest><spine toc="ncx">${spineItems.join("")}</spine></package>`
  );
  return zipSync(files);
}

// src/modules/excerpt-studio/poster.js
var POSTER_TEMPLATES = [
  { id: "quote", label: "\u7ECF\u5178\u624B\u672D", bg: "#f7f3eb", card: "#fffdf8", ink: "#2a2520", sub: "#756a5c", accent: "#8c5c3c" },
  { id: "calendar", label: "\u65E5\u5386\u7B7E", bg: "#edf4fb", card: "#ffffff", ink: "#1d324c", sub: "#5a718d", accent: "#2f74b5" },
  { id: "note", label: "\u91D1\u53E5\u5361\u7247", bg: "#171d26", card: "#222b38", ink: "#e8eff8", sub: "#9cb0c8", accent: "#74b3ee" },
  { id: "social", label: "\u793E\u5A92\u622A\u56FE", bg: "#f2f4f7", card: "#ffffff", ink: "#1f2937", sub: "#6b7280", accent: "#2563eb" },
  { id: "list", label: "\u4E66\u5355\u5B89\u5229\u5361", bg: "#eef5f2", card: "#fbfdfc", ink: "#1f3a31", sub: "#56756b", accent: "#2e735c" },
  { id: "ledger", label: "Ledger \u6E05\u5355", bg: "#f9f6f1", card: "#ffffff", ink: "#2d2a26", sub: "#78716c", accent: "#6d5d4e" }
];
function wrapLines(ctx, text, maxWidth) {
  const lines = [];
  for (const para of String(text || "").split(/\n+/)) {
    if (!para.trim()) {
      lines.push("");
      continue;
    }
    let line = "";
    for (const ch of Array.from(para)) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}
function renderPosterCanvas({
  templateId = "quote",
  title = "",
  subtitle = "",
  text = "",
  dateStr = (/* @__PURE__ */ new Date()).toLocaleDateString("zh-CN"),
  masks = [],
  scale = 2
} = {}) {
  const tpl = POSTER_TEMPLATES.find((t) => t.id === templateId) || POSTER_TEMPLATES[0];
  const width = 540;
  const pad = 42;
  const innerW = width - pad * 2;
  const measureCanvas = document.createElement("canvas");
  const mctx = measureCanvas.getContext("2d");
  mctx.font = '400 18px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
  const lines = wrapLines(mctx, text || "\uFF08\u6682\u65E0\u6458\u5F55\u5185\u5BB9\uFF09", innerW - 48);
  const height = Math.max(360, 210 + lines.length * 30);
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.fillStyle = tpl.bg;
  ctx.fillRect(0, 0, width, height);
  const cx = pad - 10;
  const cy = 34;
  const cw = width - (pad - 10) * 2;
  const ch = height - 68;
  ctx.fillStyle = tpl.card;
  ctx.beginPath();
  ctx.roundRect?.(cx, cy, cw, ch, 22);
  ctx.fill();
  ctx.strokeStyle = tpl.accent + "33";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = tpl.accent;
  ctx.font = '700 13px -apple-system, "PingFang SC", sans-serif';
  const headerTag = templateId === "calendar" ? `\u{1F4C5} ${dateStr}` : templateId === "ledger" ? `LEDGER \xB7 ${dateStr}` : `${tpl.label} \xB7 ${dateStr}`;
  ctx.fillText(headerTag, cx + 28, cy + 40);
  ctx.fillStyle = tpl.ink;
  ctx.font = '700 22px Georgia, "PingFang SC", serif';
  ctx.fillText(String(title || "\u6545\u4E8B\u6458\u5F55").slice(0, 22), cx + 28, cy + 74);
  ctx.strokeStyle = tpl.accent + "28";
  ctx.beginPath();
  ctx.moveTo(cx + 28, cy + 92);
  ctx.lineTo(cx + cw - 28, cy + 92);
  ctx.stroke();
  ctx.fillStyle = tpl.ink;
  ctx.font = '400 18px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
  let y = cy + 128;
  for (const line of lines) {
    ctx.fillText(line, cx + 28, y);
    y += 30;
  }
  ctx.fillStyle = tpl.sub;
  ctx.font = '400 12px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText(String(subtitle || "\u7531 Folio \xB7 \u4E66\u67B6 \u5BFC\u51FA").slice(0, 38), cx + 28, cy + ch - 24);
  ctx.fillStyle = "#111827";
  for (const m of masks || []) {
    ctx.fillRect(m.x * width, m.y * height, m.w * width, m.h * height);
  }
  measureCanvas.width = measureCanvas.height = 0;
  return canvas;
}
async function exportPosterPngBlob(options) {
  const canvas = renderPosterCanvas(options);
  try {
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("\u6D77\u62A5\u751F\u6210\u5931\u8D25");
    return blob;
  } finally {
    canvas.width = canvas.height = 0;
  }
}

// src/modules/excerpt-studio/index.js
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
function createModule(deps = {}) {
  let state = {
    templateId: "quote",
    text: "",
    maskUser: true,
    keywordsRaw: "",
    stripOoc: true,
    alias: "\u3010\u6211\u3011",
    previewUrl: ""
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
        chip.textContent = "\u9000\u51FA\u7EAF\u51C0\u9605\u8BFB";
        chip.style.cssText = "position:fixed;top:max(12px,env(safe-area-inset-top));right:14px;z-index:1000003;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.5);background:rgba(24,34,48,0.68);color:#fff;font:500 12px/1 sans-serif;cursor:pointer;backdrop-filter:blur(8px);";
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
      state.text = ctx.chat.slice(-3).map((m) => purifyText(m?.mes || "", { stripOoc: state.stripOoc, keepParagraphs: true })).filter(Boolean).join("\n\n").slice(0, 500);
    }
    const drawPreview = () => {
      const box = container.querySelector("#fl-poster-preview");
      if (!box) return;
      const redacted = redactText(state.text, {
        userName: ctx.name1 || "",
        maskUser: state.maskUser,
        alias: state.alias,
        keywords: normalizeKeywords(state.keywordsRaw)
      });
      const canvas = renderPosterCanvas({
        templateId: state.templateId,
        title: card?.name || "\u6545\u4E8B\u6458\u5F55",
        subtitle: card?.file ? `\u5377\u76EE \xB7 ${card.file}` : "Folio \xB7 \u4E66\u6458\u5DE5\u574A",
        text: redacted,
        masks: masks.list(),
        scale: 1
      });
      canvas.id = "fl-poster-canvas";
      canvas.style.cssText = "width:100%;max-width:340px;height:auto;border-radius:14px;display:block;margin:0 auto;cursor:crosshair;";
      box.replaceChildren(canvas);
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
          h: Math.abs(ey - dragStart.y)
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
          <b>\u4E66\u6458 / Repo \u6253\u7801\u4E0E\u5C0F\u8BF4\u5BFC\u51FA</b>
          <small>\u652F\u6301 6 \u5957\u5206\u4EAB\u6D77\u62A5\u6A21\u677F\u3001\u654F\u611F\u8BCD\u8131\u654F\u3001\u753B\u5E03\u6D82\u62B9\u906E\u7F69\uFF0C\u4EE5\u53CA\u7EAF\u51C0\u5C0F\u8BF4\u5BFC\u51FA\u3002</small>
        </div>
        ${btn("ex-pure", "\u7EAF\u51C0\u9605\u8BFB", "fl-soft")}
      </div>
      <div class="fl-row fl-scroll" style="gap:6px;margin-top:10px">
        ${POSTER_TEMPLATES.map((t) => btn("ex-tpl:" + t.id, t.label, state.templateId === t.id ? "fl-primary" : "fl-soft")).join("")}
      </div>
      <div id="fl-poster-preview" style="margin:12px 0"></div>
      <small class="fl-muted">\u63D0\u793A\uFF1A\u76F4\u63A5\u5728\u9884\u89C8\u6D77\u62A5\u4E0A\u62D6\u62FD\u6846\u9009\uFF0C\u5373\u53EF\u624B\u52A8\u6DFB\u52A0\u9ED1\u8272\u6253\u7801\u906E\u7F69\u3002</small>
      <div class="fl-row" style="gap:6px;margin-top:6px">
        ${btn("ex-mask-undo", "\u64A4\u9500\u906E\u7F69", "fl-soft")}
        ${btn("ex-mask-clear", "\u6E05\u7A7A\u906E\u7F69", "fl-soft")}
        ${btn("ex-export-png", "\u5BFC\u51FA\u9AD8\u6E05 PNG", "fl-primary")}
      </div>
      <textarea id="fl-ex-text" class="fl-field fl-area" spellcheck="false" rows="4" placeholder="\u7C98\u8D34\u6216\u7F16\u8F91\u6458\u5F55\u6B63\u6587">${esc(state.text)}</textarea>
      <div class="fl-row" style="gap:8px;flex-wrap:wrap">
        <label class="fl-row" style="gap:6px"><input type="checkbox" id="fl-ex-mask-user" ${state.maskUser ? "checked" : ""}> \u9690\u85CF User \u540D</label>
        <input type="text" id="fl-ex-alias" class="fl-field" style="width:100px" spellcheck="false" value="${esc(state.alias)}" placeholder="\u66FF\u6362\u8BCD">
        <input type="text" id="fl-ex-kw" class="fl-field fl-grow" spellcheck="false" value="${esc(state.keywordsRaw)}" placeholder="\u654F\u611F\u8BCD\uFF08\u9017\u53F7\u5206\u9694\uFF09">
      </div>
      <hr class="fl-hr">
      <b>\u5BFC\u51FA\u5F53\u524D\u5B58\u6863\u5C0F\u8BF4</b>
      <div class="fl-row" style="gap:8px;margin-top:8px;flex-wrap:wrap">
        ${btn("ex-novel:txt", "\u5BFC\u51FA TXT", "fl-soft")}
        ${btn("ex-novel:md", "\u5BFC\u51FA Markdown", "fl-soft")}
        ${btn("ex-novel:epub", "\u5BFC\u51FA EPUB", "fl-primary")}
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
          api?.notify?.(on ? "\u5DF2\u8FDB\u5165\u7EAF\u51C0\u9605\u8BFB\u6A21\u5F0F" : "\u5DF2\u9000\u51FA\u7EAF\u51C0\u9605\u8BFB\u6A21\u5F0F");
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
            keywords: normalizeKeywords(state.keywordsRaw)
          });
          const blob = await exportPosterPngBlob({
            templateId: state.templateId,
            title: card?.name || "\u6545\u4E8B\u6458\u5F55",
            subtitle: card?.file ? `\u5377\u76EE \xB7 ${card.file}` : "Folio \xB7 \u4E66\u6458\u5DE5\u574A",
            text: redacted,
            masks: masks.list()
          });
          triggerDownload(`folio-excerpt-${Date.now()}.png`, blob);
          api?.notify?.("\u5DF2\u5BFC\u51FA\u9AD8\u6E05 PNG \u6D77\u62A5");
        } else if (act === "ex-novel") {
          const data = buildNovelData({
            title: card?.name || "\u672A\u547D\u540D\u6545\u4E8B",
            author: card?.data?.creator || "Folio",
            messages: ctx.chat || [],
            excludeGreeting: Boolean(deps.settings?.shelf?.excludeGreeting)
          });
          const safeName = (data.title || "novel").replace(/[\\/:*?"<>|]+/g, "_");
          if (val === "txt") {
            triggerDownload(`${safeName}.txt`, new Blob([exportTXT(data)], { type: "text/plain;charset=utf-8" }));
          } else if (val === "md") {
            triggerDownload(`${safeName}.md`, new Blob([exportMarkdown(data)], { type: "text/markdown;charset=utf-8" }));
          } else if (val === "epub") {
            triggerDownload(`${safeName}.epub`, new Blob([exportEPUBBytes(data)], { type: "application/epub+zip" }));
          }
          api?.notify?.(`\u5DF2\u5BFC\u51FA ${val.toUpperCase()} \u5C0F\u8BF4\u6587\u4EF6`);
        }
      } catch (err) {
        api?.notify?.(err?.message || "\u5BFC\u51FA\u5931\u8D25");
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
export {
  createModule
};
