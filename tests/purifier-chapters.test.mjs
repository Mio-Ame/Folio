import test from "node:test";
import assert from "node:assert/strict";
import {
  purifyText,
  isCountableMessage,
  countWords,
  extractQuote,
} from "../src/core/content-purifier.js";
import { parseChapters } from "../src/core/chapter-parser.js";
import {
  locateSelectionInRaw,
  applyAnchoredReplace,
} from "../src/core/text-anchor.js";

test("content-purifier strips think, status bars, code fences, and OOC cleanly", () => {
  const raw =
    "<think>内部推理</think>### 第一章\n---\n【状态栏开始】HP:100【状态栏结束】\n(OOC: 请慢点)\n晚风吹过石桥，灯笼微微晃动。";
  const cleaned = purifyText(raw, {
    stripThink: true,
    stripStatusBlocks: true,
    stripCodeBlocks: true,
    stripOoc: true,
    stripMarkdown: true,
  });
  assert.doesNotMatch(cleaned, /内部推理|HP:100|请慢点|###|---/);
  assert.match(cleaned, /晚风吹过石桥/);
  assert.ok(countWords("晚风 hello 2026") === 4);
  assert.equal(isCountableMessage({ mes: "ok", is_system: true }), false);
  assert.equal(isCountableMessage({ mes: "ok", extra: { is_hidden: true } }), false);
  assert.equal(isCountableMessage({ mes: "ok" }), true);
});

test("extractQuote skips headings, dividers, status lines, and short stubs", () => {
  const raw =
    "### 第三章\n---\n时间：深夜\n地点：旧港\n雨水顺着屋檐滴落，石阶上泛起一圈圈冷冽的光。\n“嗯。”";
  const q = extractQuote(raw, 140);
  assert.doesNotMatch(q, /第三章|---|深夜|旧港/);
  assert.match(q, /雨水顺着屋檐滴落/);
  assert.match(q, /嗯/);
});

test("chapter-parser extracts status-bar and heading chapters anchored to true floorIndex", () => {
  const chat = [
    { chat_metadata: {} },
    { mes: "章节：雨夜重逢 | 时间：子时 | 地点：驿站\n他推门而入。" },
    { mes: "系统提示", is_system: true },
    { mes: "## 第二章 长安雪\n雪落无声。" },
  ];
  const chs = parseChapters(chat);
  assert.equal(chs.length, 2);
  assert.equal(chs[0].floorIndex, 1);
  assert.equal(chs[0].title, "雨夜重逢");
  assert.match(chs[0].subtitle, /子时/);
  assert.equal(chs[1].floorIndex, 3);
  assert.equal(chs[1].title, "第二章 长安雪");
});

test("text-anchor handles unique match, context disambiguation, protected spans, and fallback", () => {
  const raw =
    '<div style="color:red">微笑</div>他轻声说：“微笑”。后来她又看着他，也报以“微笑”。<think>微笑</think>';
  // Unique phrase
  const u = locateSelectionInRaw(raw, "轻声说", "", "");
  assert.equal(u.ok, true);
  assert.equal(u.strategy, "unique");
  const replaced = applyAnchoredReplace(raw, u, "低声道");
  assert.equal(replaced.ok, true);
  assert.match(replaced.nextMes, /<div style="color:red">微笑<\/div>/);
  assert.match(replaced.nextMes, /<think>微笑<\/think>/);

  // Repeated phrase disambiguated by before/after context
  const d = locateSelectionInRaw(raw, "微笑", "她也报以“", "”。");
  assert.equal(d.ok, true);
  assert.equal(d.strategy, "context-anchor");
  const d2 = applyAnchoredReplace(raw, d, "浅笑");
  assert.equal(d2.ok, true);
  assert.match(d2.nextMes, /“微笑”。后来/);
  assert.match(d2.nextMes, /报以“浅笑”/);

  // Ambiguous without context -> safe fallback
  const amb = locateSelectionInRaw(raw, "微笑", "", "");
  assert.equal(amb.ok, false);
  assert.equal(amb.fallback, true);

  // Protected-only text -> refused & fallback
  const prot = locateSelectionInRaw('<think>秘密推理</think>正文', "秘密推理", "", "");
  assert.equal(prot.ok, false);
  assert.equal(prot.fallback, true);
});
