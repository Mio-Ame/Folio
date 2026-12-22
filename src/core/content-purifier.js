// Pure shared text purification pipeline for word counts, Hero excerpts,
// pure reading mode, novel export, and excerpt/redaction studio.
const WORD_RE =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|(?:(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])[\p{L}\p{M}\p{N}])+/gu;

const HIDDEN_TAG_RE =
  /<(think|thinking|cot|reasoning|analysis|style|script|iframe|details|status[-_]?bar|status|table|pre|code|svg|head|html|template|updatevariable|variableupdate)\b[^<>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi;

const STATUS_CONTAINER_RE =
  /<(div|section|aside)\b[^<>]*(?:class|id)\s*=\s*["'][^"']*status[-_]?bar[^"']*["'][^<>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi;

const STATUS_BLOCK_RE =
  /[【\[]\s*(?:状态栏?|面板|属性栏?|数值栏?)开始\s*[】\]][\s\S]*?(?:[【\[]\s*(?:状态栏?|面板|属性栏?|数值栏?)结束\s*[】\]]|$)/g;

const CODE_FENCE_RE =
  /(?:\x60{3}|~~~)\s*(?:html?|css|js|javascript|typescript|tsx?|jsx|vue|xml|svg|json)\b[\s\S]*?(?:\x60{3}|~~~|$)/gi;

const OOC_LINE_RE =
  /^(?:\s*\(\s*OOC\s*[:：][\s\S]*?\)\s*|\s*\[\s*OOC\s*[:：][\s\S]*?\]\s*|\s*OOC\s*[:：].*)$/gim;

const ANY_TAG_OR_META_RE =
  /<!--[\s\S]*?(?:-->|$)|<!doctype[^<>]*>|<\/?[a-z][^<>]*>|!\[[^\]]*\]\([^)]*\)|&(?:nbsp|ensp|emsp);/gi;

function isTruthyFlag(value) {
  return value === true || value === "true" || value === 1 || value === "1";
}

export function isCountableMessage(row) {
  if (!row || typeof row.mes !== "string") return false;
  return !(
    isTruthyFlag(row.is_system) ||
    isTruthyFlag(row.hidden) ||
    isTruthyFlag(row.is_hidden) ||
    isTruthyFlag(row.isHidden) ||
    isTruthyFlag(row.extra?.hidden) ||
    isTruthyFlag(row.extra?.is_hidden) ||
    isTruthyFlag(row.extra?.isHidden) ||
    isTruthyFlag(row.extra?.isSmallSys)
  );
}

export function purifyText(input, options = {}) {
  if (typeof input !== "string") return "";
  const {
    stripThink = true,
    stripStatusBlocks = true,
    stripCodeBlocks = true,
    stripOoc = false,
    stripMarkdown = false,
    keepParagraphs = false,
    customPatterns = [],
  } = options;

  let text = input;
  if (stripStatusBlocks) {
    text = text.replace(STATUS_BLOCK_RE, " ");
  }
  if (stripCodeBlocks) {
    text = text.replace(CODE_FENCE_RE, " ");
  }
  if (stripThink || stripStatusBlocks) {
    text = text.replace(HIDDEN_TAG_RE, (full, tag) => {
      const lower = String(tag).toLowerCase();
      const isThink =
        lower === "think" ||
        lower === "thinking" ||
        lower === "cot" ||
        lower === "reasoning" ||
        lower === "analysis";
      if (isThink) return stripThink ? (keepParagraphs ? "" : " ") : full;
      return stripStatusBlocks ? (keepParagraphs ? "" : " ") : full;
    });
  }
  if (stripStatusBlocks) {
    text = text.replace(STATUS_CONTAINER_RE, " ");
  }
  if (stripOoc) {
    text = text.replace(OOC_LINE_RE, "");
  }
  for (const pattern of customPatterns) {
    if (!pattern) continue;
    try {
      const re =
        pattern instanceof RegExp ? pattern : new RegExp(String(pattern), "gi");
      text = text.replace(re, " ");
    } catch {
      // Ignore invalid user-supplied regex patterns safely.
    }
  }
  // Apply Markdown stripping BEFORE collapsing newlines so line-anchored rules match.
  if (stripMarkdown) {
    text = text
      .replace(/^[ \t]*#{1,6}\s+/gm, "")
      .replace(/^[ \t]*(?:[-*_]\s*){3,}$/gm, "")
      .replace(/^[ \t]*>\s?/gm, "")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/\*([^*\n]+)\*/g, "$1")
      .replace(/`([^`\n]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  }
  text = text.replace(ANY_TAG_OR_META_RE, (tag) => {
    if (!keepParagraphs) return " ";
    return /^<\/?(?:p|div|br|li|tr|h[1-6]|section|article|blockquote)\b/i.test(tag) ? "\n" : "";
  });

  if (keepParagraphs) {
    return text
      .replace(/\r\n?/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .split("\n")
      .map((line) => line.trim())
      .join("\n")
      .trim();
  }
  return text.replace(/\s+/g, " ").trim();
}

export function countWords(text) {
  if (typeof text !== "string" || !text) return 0;
  return text.match(WORD_RE)?.length || 0;
}

function isNoiseQuoteLine(line) {
  const s = line.trim();
  if (!s) return true;
  if (/^#{1,6}\s/.test(s)) return true;
  if (/^(?:[-*_—─═=~]\s*){3,}$/.test(s)) return true;
  if (/^(?:时间|地点|章节|状态|当前|场景|日期|天气|好感度|HP|MP)\s*[:：]/i.test(s))
    return true;
  return false;
}

// Extracts 1-2 meaningful sentences from the tail of purified prose,
// skipping Markdown headings, dividers, status headers, and ultra-short quotes.
export function extractQuote(raw, maxLen = 140, { minSentenceLen = 22 } = {}) {
  if (typeof raw !== "string" || !raw.trim()) return "";
  const cleaned = purifyText(raw, {
    stripThink: true,
    stripStatusBlocks: true,
    stripCodeBlocks: true,
    stripOoc: true,
    stripMarkdown: false,
    keepParagraphs: true,
  });
  if (!cleaned) return "";

  const lines = cleaned
    .split("\n")
    .map((line) =>
      line
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/__([^_]+)__/g, "$1")
        .replace(/\*([^*\n]+)\*/g, "$1")
        .replace(/`([^`\n]+)`/g, "$1")
        .trim(),
    )
    .filter((line) => !isNoiseQuoteLine(line));

  if (!lines.length) {
    return purifyText(raw, { stripMarkdown: true }).slice(-maxLen).trim();
  }

  const joined = lines.join(" ").slice(-600);
  const sentences = joined.match(/[^。！？!?.\n]+[。！？!?.]*[”’」』"'）)]*/g) || [joined];
  const meaningful = sentences
    .map((s) => s.trim())
    .filter((s) => s && !isNoiseQuoteLine(s));

  if (!meaningful.length) return joined.slice(-maxLen).trim();

  // Prefer the last 1-2 complete sentences; avoid returning a tiny stub like "“嗯。”".
  let out = meaningful.at(-1) || "";
  if (minSentenceLen > 0 && out.length < minSentenceLen && meaningful.length >= 2) {
    out = `${meaningful.at(-2)} ${out}`.trim();
  }
  if (minSentenceLen > 0 && out.length < 8 && lines.length >= 2) {
    out = lines.slice(-2).join(" ").trim();
  }
  if (out.length > maxLen) {
    out = out.slice(0, maxLen).trim() + "…";
  }
  return out;
}
