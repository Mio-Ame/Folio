// Scoped prose & dialogue typography engine.
// Explicitly exempts custom status bars, iframes, details, tables, and [style] nodes
// unless the user enables independent status-bar font control.
const SAFE_FONT_RE = /^[\p{L}\p{N}\s"',._-]+$/u;

export function sanitizeFontFamily(raw) {
  const s = String(raw ?? "").trim();
  if (!s || s.length > 120) return "";
  return SAFE_FONT_RE.test(s) ? s : "";
}

function clamp(n, min, max, fallback) {
  const v = Number(n);
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
}

export function buildTypographyCSS(config = {}, quoteColor = "") {
  const family = sanitizeFontFamily(config.fontFamily);
  const size = clamp(config.size, 12, 24, 15);
  const lineHeight = clamp(config.lineHeight, 1.2, 2.4, 1.72);
  const letterSpacing = clamp(config.letterSpacing, -0.5, 4, 0);
  const paragraphGap = clamp(config.paragraphGap, 0, 28, 12);
  const statusFont = config.statusFontEnabled
    ? sanitizeFontFamily(config.statusFontFamily) || family
    : "";

  const proseSel =
    "body.fl-shell.fl-reading #sheld #chat .mes .mes_text :is(p, li, blockquote, q)" +
    ":not(iframe *, details *, table *, [style], [style] *, [class*='status'] *, [id*='status'] *)";

  const rules = [];
  const decls = [
    `font-size:${size}px`,
    `line-height:${lineHeight}`,
    `letter-spacing:${letterSpacing}px`,
    `margin-bottom:${paragraphGap}px`,
  ];
  if (family) decls.push(`font-family:${family}`);
  rules.push(`${proseSel}{${decls.join(";")}}`);

  if (quoteColor && /^#[0-9a-f]{3,8}$/i.test(quoteColor)) {
    rules.push(
      `body.fl-shell.fl-reading #sheld #chat .mes .mes_text q:not([style]){color:${quoteColor}}`,
    );
  }

  if (config.statusFontEnabled && statusFont) {
    rules.push(
      `body.fl-shell.fl-reading #sheld #chat .mes .mes_text :is(details, table, [class*='status'], [id*='status']){font-family:${statusFont}}`,
    );
  }

  return rules.join("\n");
}

export function applyTypography(config = {}, quoteColor = "") {
  if (typeof document === "undefined") return;
  let el = document.getElementById("fl-typography-style");
  if (!el) {
    el = document.createElement("style");
    el.id = "fl-typography-style";
    document.head.append(el);
  }
  el.textContent = buildTypographyCSS(config, quoteColor);
}

export function removeTypography() {
  if (typeof document === "undefined") return;
  document.getElementById("fl-typography-style")?.remove();
}
