// Safe Markdown renderer: escapes HTML first, then formats headings, bold, italic,
// code, blockquotes, lists, and horizontal rules without raw ### / --- leakage.
import { esc } from "../ui.js";

function formatInline(escaped) {
  return escaped
    .replace(/`([^`\n]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/__([^_]+)__/g, "<strong>$1</strong>")
    .replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
}

export function renderSafeMarkdown(raw) {
  if (!raw || typeof raw !== "string") return "";
  const lines = raw.replace(/\r\n?/g, "\n").split("\n");
  const out = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      out.push("</ul>");
      inList = false;
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      closeList();
      continue;
    }
    if (/^(?:[-*_]\s*){3,}$/.test(trimmed)) {
      closeList();
      out.push('<hr class="fl-hr">');
      continue;
    }
    const heading = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = Math.min(4, Math.max(3, heading[1].length + 1));
      out.push(`<h${level} class="fl-md-h">${formatInline(esc(heading[2]))}</h${level}>`);
      continue;
    }
    const quote = trimmed.match(/^>\s?(.*)$/);
    if (quote) {
      closeList();
      out.push(`<blockquote class="fl-md-q">${formatInline(esc(quote[1]))}</blockquote>`);
      continue;
    }
    const listItem = trimmed.match(/^(?:[-*+]|\d+\.)\s+(.+)$/);
    if (listItem) {
      if (!inList) {
        out.push('<ul class="fl-md-ul">');
        inList = true;
      }
      out.push(`<li>${formatInline(esc(listItem[1]))}</li>`);
      continue;
    }
    closeList();
    out.push(`<p class="fl-md-p">${formatInline(esc(trimmed))}</p>`);
  }
  closeList();
  return out.join("");
}
