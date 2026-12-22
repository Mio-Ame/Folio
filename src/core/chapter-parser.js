// Structured chapter extractor reading raw chat[i].mes directly.
// Never hooks SillyTavern's regex rendering pipeline; always anchors to real floorIndex.
import { isCountableMessage, purifyText } from "./content-purifier.js";

const DEFAULT_RULES = {
  chapterPattern: /(?:<chapter[^>]*>([^<]+)<\/chapter>|(?:章节|章名|Chapter)\s*[:：]\s*([^\n<|｜]{1,60}))/i,
  timePattern: /(?:时间|日期|Time|Date)\s*[:：]\s*([^\n<|｜]{1,40})/i,
  locationPattern: /(?:地点|场景|Location|Scene)\s*[:：]\s*([^\n<|｜]{1,40})/i,
  headingPattern: /^(#{1,3})\s+(.{1,60})$/m,
  cnChapterPattern: /^\s*(第[零一二三四五六七八九十百千万\d]+[章节卷回幕].{0,36})$/m,
};

function cleanField(val) {
  return String(val ?? "")
    .replace(/[*_`[\]]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractChapterMeta(rawMes, floorIndex, customRule = null) {
  if (typeof rawMes !== "string" || !rawMes.trim()) return null;

  if (customRule?.pattern) {
    try {
      const re = new RegExp(customRule.pattern, "im");
      const m = rawMes.match(re);
      if (m) {
        return {
          floorIndex,
          title: cleanField(m[1] || m[0]).slice(0, 60),
          subtitle: "",
          source: "custom",
        };
      }
    } catch {
      // Ignore malformed custom regex.
    }
  }

  const chapterMatch = rawMes.match(DEFAULT_RULES.chapterPattern);
  const timeMatch = rawMes.match(DEFAULT_RULES.timePattern);
  const locMatch = rawMes.match(DEFAULT_RULES.locationPattern);

  if (chapterMatch) {
    const title = cleanField(chapterMatch[1] || chapterMatch[2]);
    const parts = [cleanField(timeMatch?.[1]), cleanField(locMatch?.[1])].filter(Boolean);
    return {
      floorIndex,
      title,
      subtitle: parts.join(" · "),
      time: cleanField(timeMatch?.[1]),
      location: cleanField(locMatch?.[1]),
      source: "status-bar",
    };
  }

  const prose = purifyText(rawMes, {
    stripThink: true,
    stripStatusBlocks: true,
    stripCodeBlocks: true,
    keepParagraphs: true,
  });

  const mdHeading = prose.match(DEFAULT_RULES.headingPattern);
  if (mdHeading) {
    const title = cleanField(mdHeading[2]);
    if (title) {
      return {
        floorIndex,
        title,
        subtitle: cleanField([timeMatch?.[1], locMatch?.[1]].filter(Boolean).join(" · ")),
        source: "heading",
      };
    }
  }

  const cnHeading = prose.match(DEFAULT_RULES.cnChapterPattern);
  if (cnHeading) {
    return {
      floorIndex,
      title: cleanField(cnHeading[1]),
      subtitle: cleanField([timeMatch?.[1], locMatch?.[1]].filter(Boolean).join(" · ")),
      source: "cn-chapter",
    };
  }

  if (timeMatch && locMatch) {
    return {
      floorIndex,
      title: `${cleanField(locMatch[1])}`,
      subtitle: cleanField(timeMatch[1]),
      time: cleanField(timeMatch[1]),
      location: cleanField(locMatch[1]),
      source: "scene",
    };
  }

  return null;
}

export function parseChapters(messages = [], customRule = null) {
  const chapters = [];
  let lastTitle = "";
  for (let i = 0; i < messages.length; i++) {
    const row = messages[i];
    if (!isCountableMessage(row)) continue;
    const meta = extractChapterMeta(row.mes, i, customRule);
    if (!meta) continue;
    if (meta.source === "scene" && meta.title === lastTitle) continue;
    lastTitle = meta.title;
    chapters.push(meta);
  }
  return chapters;
}
