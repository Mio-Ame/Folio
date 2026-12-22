// Pure Repo redaction utilities: hide User name, custom sensitive words, and store manual masks.
export function redactText(input, { userName = "", maskUser = true, alias = "【我】", keywords = [], maskToken = "██" } = {}) {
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
      // Skip invalid word entries.
    }
  }
  return text;
}

export function normalizeKeywords(input) {
  return String(input ?? "")
    .split(/[,，\n；;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 60);
}

export function createMaskStore() {
  const rects = []; // [{ x, y, w, h }] normalized 0..1 coordinates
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
    list: () => [...rects],
  };
}
