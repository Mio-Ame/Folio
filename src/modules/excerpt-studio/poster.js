// HiDPI share poster renderer supporting 6 templates + Repo redaction masks.
export const POSTER_TEMPLATES = [
  { id: "quote", label: "经典手札", bg: "#f7f3eb", card: "#fffdf8", ink: "#2a2520", sub: "#756a5c", accent: "#8c5c3c" },
  { id: "calendar", label: "日历签", bg: "#edf4fb", card: "#ffffff", ink: "#1d324c", sub: "#5a718d", accent: "#2f74b5" },
  { id: "note", label: "金句卡片", bg: "#171d26", card: "#222b38", ink: "#e8eff8", sub: "#9cb0c8", accent: "#74b3ee" },
  { id: "social", label: "社媒截图", bg: "#f2f4f7", card: "#ffffff", ink: "#1f2937", sub: "#6b7280", accent: "#2563eb" },
  { id: "list", label: "书单安利卡", bg: "#eef5f2", card: "#fbfdfc", ink: "#1f3a31", sub: "#56756b", accent: "#2e735c" },
  { id: "ledger", label: "Ledger 清单", bg: "#f9f6f1", card: "#ffffff", ink: "#2d2a26", sub: "#78716c", accent: "#6d5d4e" },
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

export function renderPosterCanvas({
  templateId = "quote",
  title = "",
  subtitle = "",
  text = "",
  dateStr = new Date().toLocaleDateString("zh-CN"),
  masks = [],
  scale = 2,
} = {}) {
  const tpl = POSTER_TEMPLATES.find((t) => t.id === templateId) || POSTER_TEMPLATES[0];
  const width = 540;
  const pad = 42;
  const innerW = width - pad * 2;
  const measureCanvas = document.createElement("canvas");
  const mctx = measureCanvas.getContext("2d");
  mctx.font = '400 18px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
  const lines = wrapLines(mctx, text || "（暂无摘录内容）", innerW - 48);
  const height = Math.max(360, 210 + lines.length * 30);

  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  // Outer background
  ctx.fillStyle = tpl.bg;
  ctx.fillRect(0, 0, width, height);

  // Card surface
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

  // Header
  ctx.fillStyle = tpl.accent;
  ctx.font = '700 13px -apple-system, "PingFang SC", sans-serif';
  const headerTag = templateId === "calendar" ? `📅 ${dateStr}` : templateId === "ledger" ? `LEDGER · ${dateStr}` : `${tpl.label} · ${dateStr}`;
  ctx.fillText(headerTag, cx + 28, cy + 40);

  ctx.fillStyle = tpl.ink;
  ctx.font = '700 22px Georgia, "PingFang SC", serif';
  ctx.fillText(String(title || "故事摘录").slice(0, 22), cx + 28, cy + 74);

  // Divider
  ctx.strokeStyle = tpl.accent + "28";
  ctx.beginPath();
  ctx.moveTo(cx + 28, cy + 92);
  ctx.lineTo(cx + cw - 28, cy + 92);
  ctx.stroke();

  // Body text
  ctx.fillStyle = tpl.ink;
  ctx.font = '400 18px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
  let y = cy + 128;
  for (const line of lines) {
    ctx.fillText(line, cx + 28, y);
    y += 30;
  }

  // Footer
  ctx.fillStyle = tpl.sub;
  ctx.font = '400 12px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText(String(subtitle || "由 Folio · 书架 导出").slice(0, 38), cx + 28, cy + ch - 24);

  // Manual redaction masks (normalized coordinates)
  ctx.fillStyle = "#111827";
  for (const m of masks || []) {
    ctx.fillRect(m.x * width, m.y * height, m.w * width, m.h * height);
  }

  measureCanvas.width = measureCanvas.height = 0;
  return canvas;
}

export async function exportPosterPngBlob(options) {
  const canvas = renderPosterCanvas(options);
  try {
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("海报生成失败");
    return blob;
  } finally {
    canvas.width = canvas.height = 0;
  }
}
