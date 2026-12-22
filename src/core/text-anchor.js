// Pure context-anchored replacement engine for precision inline editing.
// Protects HTML tags, think/cot blocks, style/script/iframe/details, and status bars.
const PROTECTED_BLOCK_RE =
  /<(think|thinking|cot|reasoning|analysis|style|script|iframe|details|status[-_]?bar|status|pre|code|svg|template|updatevariable|variableupdate)\b[^<>]*>[\s\S]*?(?:<\/\1\s*>|$)|<!--[\s\S]*?(?:-->|$)|<[a-z][^<>]*\bstyle\s*=\s*["'][^"']*["'][^<>]*>[\s\S]*?<\/[a-z]+>|<(?:div|section|aside)\b[^<>]*(?:class|id)\s*=\s*["'][^"']*status[-_]?bar[^"']*["'][^<>]*>[\s\S]*?<\/(?:div|section|aside)>|<\/?[a-z][^<>]*>/gi;

export function getProtectedSpans(rawMes) {
  const spans = [];
  if (typeof rawMes !== "string") return spans;
  PROTECTED_BLOCK_RE.lastIndex = 0;
  let m;
  while ((m = PROTECTED_BLOCK_RE.exec(rawMes)) !== null) {
    spans.push([m.index, m.index + m[0].length]);
    if (m[0].length === 0) PROTECTED_BLOCK_RE.lastIndex++;
  }
  return spans;
}

function overlapsProtected(start, end, spans) {
  for (const [s, e] of spans) {
    if (start < e && end > s) return true;
    if (s >= end) break;
  }
  return false;
}

function normalize(str) {
  return String(str ?? "")
    .replace(/\s+/g, "")
    .toLowerCase();
}

function suffixMatchScore(rawBefore, ctxBefore) {
  const a = normalize(rawBefore);
  const b = normalize(ctxBefore);
  if (!b) return 0;
  let matched = 0;
  const max = Math.min(a.length, b.length, 25);
  for (let i = 1; i <= max; i++) {
    if (a[a.length - i] === b[b.length - i]) matched++;
    else break;
  }
  return matched / Math.min(b.length, 25);
}

function prefixMatchScore(rawAfter, ctxAfter) {
  const a = normalize(rawAfter);
  const b = normalize(ctxAfter);
  if (!b) return 0;
  let matched = 0;
  const max = Math.min(a.length, b.length, 25);
  for (let i = 0; i < max; i++) {
    if (a[i] === b[i]) matched++;
    else break;
  }
  return matched / Math.min(b.length, 25);
}

export function locateSelectionInRaw(
  rawMes,
  selectedText,
  beforeCtx = "",
  afterCtx = "",
) {
  if (typeof rawMes !== "string" || typeof selectedText !== "string") {
    return { ok: false, fallback: true, reason: "invalid_input", approximateIndex: 0 };
  }
  const needle = selectedText;
  if (!needle.length) {
    return { ok: false, fallback: true, reason: "empty_selection", approximateIndex: 0 };
  }

  const spans = getProtectedSpans(rawMes);
  const candidates = [];
  let from = 0;
  while (from <= rawMes.length - needle.length) {
    const idx = rawMes.indexOf(needle, from);
    if (idx === -1) break;
    const end = idx + needle.length;
    if (!overlapsProtected(idx, end, spans)) {
      candidates.push({ start: idx, end });
    }
    from = idx + 1;
  }

  if (candidates.length === 1) {
    return {
      ok: true,
      fallback: false,
      strategy: "unique",
      start: candidates[0].start,
      end: candidates[0].end,
      matchedText: needle,
    };
  }

  if (candidates.length > 1) {
    const before = String(beforeCtx || "").slice(-25);
    const after = String(afterCtx || "").slice(0, 25);
    if (!before && !after) {
      return {
        ok: false,
        fallback: true,
        reason: "ambiguous_no_context",
        approximateIndex: candidates[0].start,
        candidateCount: candidates.length,
      };
    }

    const scored = candidates
      .map((c) => {
        const bScore = suffixMatchScore(rawMes.slice(Math.max(0, c.start - 40), c.start), before);
        const aScore = prefixMatchScore(rawMes.slice(c.end, c.end + 40), after);
        const weight = (before ? bScore : 0) + (after ? aScore : 0);
        return { ...c, bScore, aScore, score: weight };
      })
      .sort((x, y) => y.score - x.score);

    const best = scored[0];
    const second = scored[1];
    const margin = best.score - (second?.score ?? 0);
    if (best.score >= 0.45 && margin >= 0.15) {
      return {
        ok: true,
        fallback: false,
        strategy: "context-anchor",
        start: best.start,
        end: best.end,
        score: best.score,
        matchedText: needle,
      };
    }
    return {
      ok: false,
      fallback: true,
      reason: "ambiguous_context",
      approximateIndex: best.start,
      candidateCount: candidates.length,
    };
  }

  // Fallback hint: try matching first 8 chars of needle in raw text to help highlight full-floor editor.
  const probe = needle.trim().slice(0, 8);
  const approx = probe.length >= 2 ? Math.max(0, rawMes.indexOf(probe)) : 0;
  return {
    ok: false,
    fallback: true,
    reason: "not_found_or_protected",
    approximateIndex: approx,
  };
}

export function applyAnchoredReplace(rawMes, match, replacement) {
  if (!match?.ok || typeof rawMes !== "string") {
    return { ok: false, nextMes: rawMes, reason: "no_match" };
  }
  const { start, end, matchedText } = match;
  if (
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end > rawMes.length ||
    end < start
  ) {
    return { ok: false, nextMes: rawMes, reason: "invalid_range" };
  }
  if (matchedText != null && rawMes.slice(start, end) !== matchedText) {
    return { ok: false, nextMes: rawMes, reason: "stale_match" };
  }
  const spans = getProtectedSpans(rawMes);
  if (overlapsProtected(start, end, spans)) {
    return { ok: false, nextMes: rawMes, reason: "protected_span" };
  }
  return {
    ok: true,
    nextMes: rawMes.slice(0, start) + String(replacement ?? "") + rawMes.slice(end),
  };
}
